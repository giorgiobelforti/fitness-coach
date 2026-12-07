// Piano del primo avvio generato sul server con la chiave Anthropic già salvata qui (l'utente non ne ha una).
// Rotta protetta dal codice dell'app (APP_TOKEN, controllato in index.ts): senza codice l'app usa il piano del telefono.
// In più:
// - accetta SOLO le risposte validate (AnswersSchema): il prompt lo costruisce il server;
// - tetto di spesa giornaliero e mensile + limite di richieste per indirizzo IP al giorno;
// - il piano del modello passa la validazione dello schema (PlanSchema) e i controlli sulle risposte (checkPlan:
//   anche esercizi vietati per limiti, attrezzatura e livello, RIR, screening di salute),
//   altrimenti l'app usa il piano costruito sul telefono;
// - la spesa entra nel registro unico del mese (spend.ts), che ferma la chiamata prima del tetto di 25 $.
import { PlanSchema, normalizePlan, type Plan } from '../../src/planSchema';
import { parseAnswers } from '../../src/onboarding/answers';
import { checkPlan, withSafetyTexts } from '../../src/onboarding/localPlan';
import { targetsFor } from '../../src/onboarding/nutrition';
import { BudgetError, type Reservation, type SpendLedger } from './spend';
import { ONBOARDING_MAX_TOKENS, ONBOARDING_MODEL, costUsd, onboardingRequest } from '../../src/onboarding/serverRequest';

export interface Caps {
  dailyUsd: number;
  monthlyUsd: number;
  perIpPerDay: number;
}
export const DEFAULT_CAPS: Caps = { dailyUsd: 1, monthlyUsd: 10, perIpPerDay: 5 };

export interface SpendState {
  day: string;
  dayUsd: number;
  month: string;
  monthUsd: number;
  /** richieste di oggi per IP (hash) */
  ips: Record<string, number>;
  /** generazioni riuscite (totale) */
  count?: number;
}

export interface KV {
  get<T>(key: string): Promise<T | undefined>;
  put<T>(key: string, value: T): Promise<void>;
}

/** Il minimo del client Anthropic che serve qui (nei test è simulato). */
export interface MessagesClient {
  messages: {
    create(params: ReturnType<typeof onboardingRequest>, opts?: { timeout?: number }): Promise<{
      content: { type: string; text?: string }[];
      stop_reason: string | null;
      usage: { input_tokens: number; output_tokens: number; cache_read_input_tokens?: number | null; cache_creation_input_tokens?: number | null };
    }>;
  };
}

export interface Deps {
  apiKey: string | undefined;
  storage: KV;
  client: (apiKey: string) => MessagesClient;
  ip: string;
  now?: number;
  caps?: Caps;
  timeoutMs?: number;
  /** registro unico della spesa AI del mese (tutte le chiamate a pagamento) */
  ledger?: SpendLedger;
}

export interface Result {
  status: number;
  body: Record<string, unknown>;
}

const SPEND_KEY = 'onboarding:spend';
/** Costo massimo prenotato prima della chiamata (bozza in entrata ~15k token + tetto in uscita). */
export const WORST_CASE_USD = costUsd({ input_tokens: 15000, output_tokens: ONBOARDING_MAX_TOKENS });

async function ipKey(ip: string): Promise<string> {
  const d = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(`onb:${ip}`));
  return [...new Uint8Array(d)].slice(0, 8).map((b) => b.toString(16).padStart(2, '0')).join('');
}

export async function generateOnboardingPlan(body: unknown, deps: Deps): Promise<Result> {
  const answers = parseAnswers((body as { answers?: unknown } | null)?.answers);
  if (!answers) return { status: 400, body: { error: 'risposte non valide' } };
  if (!deps.apiKey) return { status: 503, body: { error: 'no-key' } };

  const caps = deps.caps ?? DEFAULT_CAPS;
  const now = deps.now ?? Date.now();
  const iso = new Date(now).toISOString();
  const day = iso.slice(0, 10);
  const month = iso.slice(0, 7);
  const prev = await deps.storage.get<SpendState>(SPEND_KEY);
  const st: SpendState = {
    day,
    month,
    dayUsd: prev?.day === day ? prev.dayUsd : 0,
    monthUsd: prev?.month === month ? prev.monthUsd : 0,
    ips: prev?.day === day ? { ...prev.ips } : {},
    count: prev?.count ?? 0,
  };
  const ik = await ipKey(deps.ip || 'unknown');
  if (st.dayUsd + WORST_CASE_USD > caps.dailyUsd || st.monthUsd + WORST_CASE_USD > caps.monthlyUsd) {
    console.log(`onboarding: tetto di spesa raggiunto (oggi ${st.dayUsd.toFixed(3)} $, mese ${st.monthUsd.toFixed(3)} $)`);
    return { status: 429, body: { error: 'cap' } };
  }
  if ((st.ips[ik] ?? 0) >= caps.perIpPerDay) return { status: 429, body: { error: 'too-many' } };
  let reservation: Reservation | undefined;
  try {
    reservation = deps.ledger?.charge('onboarding', WORST_CASE_USD);
  } catch (e) {
    if (e instanceof BudgetError) return { status: 429, body: { error: 'cap' } };
    throw e;
  }

  // prenota il caso peggiore (richieste in parallelo non sforano il tetto), poi si corregge col costo reale
  st.dayUsd += WORST_CASE_USD;
  st.monthUsd += WORST_CASE_USD;
  st.ips[ik] = (st.ips[ik] ?? 0) + 1;
  await deps.storage.put(SPEND_KEY, st);
  const settle = async (actual: number, ok: boolean) => {
    if (reservation) deps.ledger!.settle(reservation, actual);
    const cur = (await deps.storage.get<SpendState>(SPEND_KEY)) ?? st;
    const delta = actual - WORST_CASE_USD;
    await deps.storage.put(SPEND_KEY, {
      ...cur,
      dayUsd: Math.max(0, (cur.day === day ? cur.dayUsd : 0) + (cur.day === day ? delta : 0)),
      monthUsd: Math.max(0, (cur.month === month ? cur.monthUsd : 0) + (cur.month === month ? delta : 0)),
      count: (cur.count ?? 0) + (ok ? 1 : 0),
    });
  };

  const started = Date.now();
  let msg: Awaited<ReturnType<MessagesClient['messages']['create']>>;
  try {
    msg = await deps.client(deps.apiKey).messages.create(onboardingRequest(answers), { timeout: deps.timeoutMs ?? 110_000 });
  } catch (e) {
    await settle(0, false);
    console.log('onboarding: errore Anthropic', e instanceof Error ? e.message : String(e));
    return { status: 502, body: { error: 'model' } };
  }
  const cost = costUsd(msg.usage);
  const ms = Date.now() - started;
  const meta = { model: ONBOARDING_MODEL, inputTokens: msg.usage.input_tokens, outputTokens: msg.usage.output_tokens, costUsd: Math.round(cost * 10000) / 10000, ms };

  const fail = async (why: string, extra: Record<string, unknown> = {}): Promise<Result> => {
    await settle(cost, false);
    console.log(`onboarding: piano scartato (${why})`, JSON.stringify(meta));
    return { status: 502, body: { error: 'invalid', why, meta, ...extra } };
  };
  if (msg.stop_reason !== 'end_turn') return fail(`stop_reason ${msg.stop_reason}`);
  const text = msg.content.filter((b) => b.type === 'text').map((b) => b.text ?? '').join('');
  let raw: unknown;
  try {
    raw = JSON.parse(text);
  } catch {
    return fail('JSON non valido');
  }
  const parsed = PlanSchema.safeParse(raw);
  if (!parsed.success) return fail('schema', { issues: parsed.error.issues.slice(0, 5).map((i) => `${i.path.join('.')}: ${i.message}`) });
  // i target nutrizionali sono calcolati con regole fisse: il modello non li può cambiare
  const tg = targetsFor(answers);
  // (con le regole di sicurezza: niente deficit per minorenni, sottopeso, disturbi alimentari…), e i testi di sicurezza ci sono sempre
  const plan: Plan = withSafetyTexts(
    normalizePlan({
      ...parsed.data,
      nutrition: { ...parsed.data.nutrition, calories: tg.calories, proteinG: tg.proteinG, carbsG: tg.carbsG, fatG: tg.fatG, waterL: tg.waterL },
    }),
    answers,
  );
  const problems = checkPlan(plan, answers);
  if (problems.length) return fail('controlli', { problems: problems.slice(0, 8) });

  await settle(cost, true);
  console.log('onboarding: piano generato', JSON.stringify(meta));
  return { status: 200, body: { plan, meta } };
}
