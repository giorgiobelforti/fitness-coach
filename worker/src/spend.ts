// Registro unico della spesa AI del mese: TUTTE le chiamate a pagamento (coach Anthropic, piano del primo avvio,
// Gemini per Biblioteca/trascrizioni/controlli, immagini e video) passano da qui.
// - prima di ogni chiamata: `charge(kind, stima del caso peggiore)`; se il totale del mese più la stima supera il tetto
//   la chiamata NON parte (BudgetError);
// - dopo la chiamata: `settle(prenotazione, costo reale)` corregge la cifra (anche 0 se la chiamata è fallita).
// Tabella SQL del Durable Object (sincrona e atomica: niente corse tra richieste in parallelo).
// I prezzi sono stime da listino (docs/knowledge/wiki/costi.md): la fattura vera resta la fonte di verità.

export type SpendKind = 'coach' | 'onboarding' | 'gemini' | 'video';
export const SPEND_KINDS: SpendKind[] = ['coach', 'onboarding', 'gemini', 'video'];

/** Tetto mensile di tutti i costi AI (budget aziendale: 25 $/mese per tutti i costi esterni). */
export const MONTHLY_CAP_USD = 25;

export interface SqlLike {
  exec(query: string, ...params: unknown[]): { toArray(): Record<string, unknown>[] };
}

export class BudgetError extends Error {
  constructor(public totalUsd: number, public capUsd: number) {
    super(`Tetto mensile della spesa AI raggiunto (${totalUsd.toFixed(2)} $ su ${capUsd} $)`);
    this.name = 'BudgetError';
  }
}

export interface SpendSummary {
  month: string;
  totalUsd: number;
  capUsd: number;
  remainingUsd: number;
  byKind: Record<SpendKind, number>;
  calls: number;
  blocked: number;
}

export interface Reservation {
  kind: SpendKind;
  month: string;
  usd: number;
}

const monthOf = (now: number) => new Date(now).toISOString().slice(0, 7);
const round = (n: number) => Math.round(n * 10000) / 10000;

export class SpendLedger {
  constructor(
    private sql: SqlLike,
    public capUsd = MONTHLY_CAP_USD,
    private clock: () => number = () => Date.now(),
  ) {
    this.sql.exec(`CREATE TABLE IF NOT EXISTS ai_spend (
      month TEXT NOT NULL, kind TEXT NOT NULL, usd REAL NOT NULL DEFAULT 0, calls INTEGER NOT NULL DEFAULT 0,
      blocked INTEGER NOT NULL DEFAULT 0, PRIMARY KEY (month, kind))`);
  }

  total(month = monthOf(this.clock())): number {
    const r = this.sql.exec('SELECT COALESCE(SUM(usd), 0) AS t FROM ai_spend WHERE month = ?', month).toArray()[0];
    return Number(r?.t ?? 0);
  }

  /** Vero se una spesa di `usd` sta ancora sotto il tetto del mese. */
  canSpend(usd: number): boolean {
    return this.total() + usd <= this.capUsd + 1e-9;
  }

  /** Prenota il caso peggiore prima della chiamata. Lancia BudgetError se si sforerebbe il tetto. */
  charge(kind: SpendKind, estUsd: number): Reservation {
    const month = monthOf(this.clock());
    const total = this.total(month);
    if (total + estUsd > this.capUsd + 1e-9) {
      this.bump(month, kind, 0, 0, 1);
      console.log(`spesa AI: bloccata ${kind} (${total.toFixed(3)} $ + ${estUsd.toFixed(3)} $ > ${this.capUsd} $)`);
      throw new BudgetError(total, this.capUsd);
    }
    this.bump(month, kind, estUsd, 1, 0);
    return { kind, month, usd: estUsd };
  }

  /** Sostituisce la prenotazione con il costo reale (0 se la chiamata è fallita prima di essere fatturata). */
  settle(r: Reservation, actualUsd: number) {
    this.bump(r.month, r.kind, actualUsd - r.usd, 0, 0);
  }

  /** Spesa già avvenuta (costo noto dopo la chiamata). */
  add(kind: SpendKind, usd: number) {
    if (usd > 0) this.bump(monthOf(this.clock()), kind, usd, 1, 0);
  }

  summary(): SpendSummary {
    const month = monthOf(this.clock());
    const rows = this.sql.exec('SELECT kind, usd, calls, blocked FROM ai_spend WHERE month = ?', month).toArray();
    const byKind = Object.fromEntries(SPEND_KINDS.map((k) => [k, 0])) as Record<SpendKind, number>;
    let calls = 0;
    let blocked = 0;
    for (const r of rows) {
      byKind[r.kind as SpendKind] = round(Number(r.usd));
      calls += Number(r.calls);
      blocked += Number(r.blocked);
    }
    const totalUsd = round(this.total(month));
    return { month, totalUsd, capUsd: this.capUsd, remainingUsd: round(Math.max(0, this.capUsd - totalUsd)), byKind, calls, blocked };
  }

  private bump(month: string, kind: SpendKind, usd: number, calls: number, blocked: number) {
    this.sql.exec(
      `INSERT INTO ai_spend (month, kind, usd, calls, blocked) VALUES (?, ?, MAX(0, ?), ?, ?)
       ON CONFLICT (month, kind) DO UPDATE SET usd = MAX(0, ai_spend.usd + ?), calls = ai_spend.calls + ?, blocked = ai_spend.blocked + ?`,
      month,
      kind,
      usd,
      calls,
      blocked,
      usd,
      calls,
      blocked,
    );
  }
}

// ---- prezzi (dollari per milione di token, stime da listino: vedi costi.md) ---------------------------------

/** Anthropic per famiglia di modello: Opus 4/20, Sonnet 2/10, Haiku 0,10/0,50 (cache: lettura 0,1×, scrittura 1,25×). */
export function anthropicPrice(model: string): { in: number; out: number } {
  if (/haiku/i.test(model)) return { in: 0.1, out: 0.5 };
  if (/sonnet/i.test(model)) return { in: 2, out: 10 };
  return { in: 4, out: 20 }; // Opus o sconosciuto: il più caro
}

export function anthropicCost(
  model: string,
  u: { input_tokens?: number | null; output_tokens?: number | null; cache_read_input_tokens?: number | null; cache_creation_input_tokens?: number | null },
): number {
  const p = anthropicPrice(model);
  const inp = (u.input_tokens ?? 0) + (u.cache_creation_input_tokens ?? 0) * 1.25 + (u.cache_read_input_tokens ?? 0) * 0.1;
  return (inp * p.in + (u.output_tokens ?? 0) * p.out) / 1e6;
}

/** Caso peggiore di una chiamata Anthropic: entrata stimata dalla lunghezza della richiesta (3 caratteri ≈ 1 token, per eccesso) + tetto di uscita. */
export function anthropicWorstCase(model: string, requestChars: number, maxTokens: number): number {
  return anthropicCost(model, { input_tokens: Math.ceil(requestChars / 3), output_tokens: maxTokens });
}

/** Gemini Flash a pagamento: 0,50 $ in entrata (anche video), 3 $ in uscita per milione [NV]. */
export const GEMINI_PRICE = { in: 0.5, out: 3 };
export function geminiCost(u: { promptTokenCount?: number; candidatesTokenCount?: number; thoughtsTokenCount?: number } | undefined): number {
  return (((u?.promptTokenCount ?? 0) * GEMINI_PRICE.in) + ((u?.candidatesTokenCount ?? 0) + (u?.thoughtsTokenCount ?? 0)) * GEMINI_PRICE.out) / 1e6;
}
/** Prenotazione per una chiamata Gemini (video lunghi a bassa risoluzione ≈ 100 token/s: 30 min ≈ 0,1 $). */
export const GEMINI_WORST_CASE_USD = 0.15;
