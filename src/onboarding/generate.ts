// Primo avvio: il piano costruito sul telefono si mostra SUBITO; se l'app ha il codice del server, il coach lo rifinisce
// in background (≈ 1 minuto) e la versione del server lo sostituisce appena arriva e passa i controlli.
// Senza codice, senza rete o con un piano non valido resta quello del telefono. Mai una schermata vuota.
import { PlanSchema, normalizePlan, type Plan } from '../planSchema';
import { getState, savePlan, setState } from '../store';
import type { Answers } from './answers';
import { buildLocalPlan, checkPlan } from './localPlan';

const BASE = (import.meta.env.VITE_API_URL as string | undefined)?.replace(/\/$/, '') ?? '';

export type PlanSource = 'server' | 'local';
export interface GeneratedPlan {
  plan: Plan;
  source: PlanSource;
}

/** Tempo massimo di attesa del server: oltre, resta il piano locale. */
export const SERVER_TIMEOUT_MS = 120_000;

/** Il piano rifinito dal server, o null (niente codice, rete, tetto di spesa, piano non valido). */
export async function refinePlan(a: Answers, opts: { timeoutMs?: number; signal?: AbortSignal } = {}): Promise<GeneratedPlan | null> {
  const token = getState().serverToken;
  // la rotta spende con la chiave Anthropic: senza il codice dell'app non si chiama nemmeno
  if (!BASE || !token) return null;
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), opts.timeoutMs ?? SERVER_TIMEOUT_MS);
  opts.signal?.addEventListener('abort', () => ctrl.abort());
  try {
    const res = await fetch(`${BASE}/onboarding/plan`, {
      method: 'POST',
      headers: { 'content-type': 'application/json', authorization: `Bearer ${token}` },
      body: JSON.stringify({ answers: a }),
      signal: ctrl.signal,
    });
    if (!res.ok) return null;
    const data = (await res.json()) as { plan?: unknown };
    const parsed = PlanSchema.safeParse(data.plan);
    if (!parsed.success) return null;
    const plan = normalizePlan(parsed.data);
    if (checkPlan(plan, a).length) return null;
    return { plan, source: 'server' };
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

/** Piano locale subito + rifinitura del server in arrivo (se possibile). */
export function startPlan(a: Answers, opts: { timeoutMs?: number; signal?: AbortSignal } = {}): { local: GeneratedPlan; refined: Promise<GeneratedPlan | null>; refining: boolean } {
  const local: GeneratedPlan = { plan: buildLocalPlan(a), source: 'local' };
  const refining = !!BASE && !!getState().serverToken;
  return { local, refined: refining ? refinePlan(a, opts) : Promise.resolve(null), refining };
}

/**
 * "Va bene": il piano diventa quello attuale e il primo avvio è completato.
 * Se la rifinitura del server è ancora in corso, arriva dopo e sostituisce il piano solo se nel frattempo
 * non è stato cambiato (stessi giorni di allenamento: il server li mantiene).
 */
export function acceptPlan(plan: Plan, a: Answers, refined?: Promise<GeneratedPlan | null>) {
  savePlan(plan);
  setState({ onboardingDone: true, profile: a });
  const accepted = getState().plan;
  void refined?.then((r) => {
    if (r && getState().plan === accepted) setState({ plan: r.plan });
  });
}
