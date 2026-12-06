// Chiede il piano al server; se il server, la chiave o la rete mancano (o il piano non passa i controlli)
// usa il piano costruito sul telefono. Mai una schermata vuota.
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

/** Tempo massimo di attesa del server: oltre, si usa il piano locale. */
export const SERVER_TIMEOUT_MS = 120_000;

export async function generatePlan(a: Answers, opts: { timeoutMs?: number; signal?: AbortSignal } = {}): Promise<GeneratedPlan> {
  const local = (): GeneratedPlan => ({ plan: buildLocalPlan(a), source: 'local' });
  if (!BASE) return local();
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), opts.timeoutMs ?? SERVER_TIMEOUT_MS);
  opts.signal?.addEventListener('abort', () => ctrl.abort());
  try {
    const token = getState().serverToken;
    const res = await fetch(`${BASE}/onboarding/plan`, {
      method: 'POST',
      headers: { 'content-type': 'application/json', ...(token ? { authorization: `Bearer ${token}` } : {}) },
      body: JSON.stringify({ answers: a }),
      signal: ctrl.signal,
    });
    if (!res.ok) return local();
    const data = (await res.json()) as { plan?: unknown };
    const parsed = PlanSchema.safeParse(data.plan);
    if (!parsed.success) return local();
    const plan = normalizePlan(parsed.data);
    if (checkPlan(plan, a).length) return local();
    return { plan, source: 'server' };
  } catch {
    return local();
  } finally {
    clearTimeout(timer);
  }
}

/** "Va bene": il piano diventa quello attuale e il primo avvio è completato. */
export function acceptPlan(plan: Plan, a: Answers) {
  savePlan(plan);
  setState({ onboardingDone: true, profile: a });
}
