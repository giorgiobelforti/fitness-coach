import { describe, expect, it } from 'vitest';
import Anthropic from '@anthropic-ai/sdk';
import { generateOnboardingPlan, WORST_CASE_USD, type KV, type MessagesClient, type SpendState } from './onboarding';
import { buildLocalPlan } from '../../src/onboarding/localPlan';
import type { Answers } from '../../src/onboarding/answers';
import type { Plan } from '../../src/planSchema';
import { SpendLedger } from './spend';
import { fakeSql } from './testSql';

const A: Answers = { goal: 'muscle', level: 'novice', days: 4, minutes: 60, equipment: 'gym', limits: [], sex: 'm', age: 30, heightCm: 180, weightKg: 80, diet: 'omnivore', avoid: [], health: [] };
const VEGAN: Answers = { ...A, diet: 'vegan', days: 3 };

function memKV(): KV & { data: Map<string, unknown> } {
  const data = new Map<string, unknown>();
  return { data, get: async (k) => data.get(k) as never, put: async (k, v) => void data.set(k, structuredClone(v)) };
}

/** API Anthropic simulata: risponde con il testo dato e registra le richieste. */
function fakeClient(text: (params: { messages: { content: string }[] }) => string, stop = 'end_turn', calls: unknown[] = []) {
  return (): MessagesClient => ({
    messages: {
      create: async (params) => {
        calls.push(params);
        return { content: [{ type: 'text', text: text(params as never) }], stop_reason: stop, usage: { input_tokens: 9000, output_tokens: 7000 } };
      },
    },
  });
}

/** Il modello "migliora" la bozza: cambia titolo e note, prova a cambiare le calorie (non deve riuscirci). */
const improved = (a: Answers) => (): string => {
  const p = buildLocalPlan(a);
  return JSON.stringify({ ...p, title: 'Piano del coach', coachNotes: 'Ciao!', nutrition: { ...p.nutrition, calories: 9999 } } satisfies Plan);
};

describe('piano del primo avvio sul server', () => {
  it('genera, valida e restituisce il piano con il costo; i target nutrizionali restano quelli calcolati', async () => {
    const kv = memKV();
    const calls: unknown[] = [];
    const r = await generateOnboardingPlan({ answers: A }, { apiKey: 'sk', storage: kv, client: fakeClient(improved(A), 'end_turn', calls), ip: '1.2.3.4', now: Date.UTC(2026, 11, 7) });
    expect(r.status).toBe(200);
    const plan = r.body.plan as Plan;
    expect(plan.title).toBe('Piano del coach');
    expect(plan.nutrition.calories).toBe(buildLocalPlan(A).nutrition.calories);
    expect(r.body.meta).toMatchObject({ model: 'claude-sonnet-5-5', inputTokens: 9000, outputTokens: 7000, costUsd: 0.088 });
    // la richiesta la costruisce il server: modello, tetto di token, schema dell'output e le risposte nel messaggio
    const req = calls[0] as { model: string; max_tokens: number; output_config: { format: { type: string } }; messages: { content: string }[] };
    expect(req.model).toBe('claude-sonnet-5-5');
    expect(req.max_tokens).toBe(20000);
    expect(req.output_config.format.type).toBe('json_schema');
    expect(req.messages[0].content).toContain('"goal":"muscle"');
    // spesa registrata col costo reale (non il caso peggiore prenotato)
    const st = kv.data.get('onboarding:spend') as SpendState;
    expect(st.dayUsd).toBeCloseTo(0.088, 5);
    expect(st.count).toBe(1);
  });

  it('rifiuta risposte non valide senza chiamare il modello', async () => {
    const calls: unknown[] = [];
    const r = await generateOnboardingPlan({ answers: { ...A, days: 9 } }, { apiKey: 'sk', storage: memKV(), client: fakeClient(improved(A), 'end_turn', calls), ip: 'x' });
    expect(r.status).toBe(400);
    const r2 = await generateOnboardingPlan({ prompt: 'scrivi una poesia' }, { apiKey: 'sk', storage: memKV(), client: fakeClient(improved(A), 'end_turn', calls), ip: 'x' });
    expect(r2.status).toBe(400);
    expect(calls).toHaveLength(0);
  });

  it('senza chiave sul server: 503 (l’app usa il piano locale)', async () => {
    const r = await generateOnboardingPlan({ answers: A }, { apiKey: undefined, storage: memKV(), client: fakeClient(improved(A)), ip: 'x' });
    expect(r).toMatchObject({ status: 503, body: { error: 'no-key' } });
  });

  it('scarta un piano fuori schema, troncato o che viola i vincoli (vegano con il pollo)', async () => {
    const deps = { apiKey: 'sk', ip: 'x', now: Date.UTC(2026, 11, 7) };
    const notJson = await generateOnboardingPlan({ answers: A }, { ...deps, storage: memKV(), client: fakeClient(() => 'ecco il piano: {') });
    expect(notJson.body.why).toBe('JSON non valido');
    const badSchema = await generateOnboardingPlan({ answers: A }, { ...deps, storage: memKV(), client: fakeClient(() => JSON.stringify({ title: 'x' })) });
    expect(badSchema.body.why).toBe('schema');
    const truncated = await generateOnboardingPlan({ answers: A }, { ...deps, storage: memKV(), client: fakeClient(improved(A), 'max_tokens') });
    expect(truncated.status).toBe(502);
    const chicken = () => {
      const p = buildLocalPlan(VEGAN);
      p.mealPlan[0].meals[1].ingredients.push({ name: 'chicken breast', qty: 150, unit: 'g', aisle: 'Meat & Fish' });
      return JSON.stringify(p);
    };
    const r = await generateOnboardingPlan({ answers: VEGAN }, { ...deps, storage: memKV(), client: fakeClient(chicken) });
    expect(r.status).toBe(502);
    expect(String((r.body.problems as string[])[0])).toContain('chicken breast');
    const wrongDays = () => JSON.stringify(buildLocalPlan({ ...A, days: 6 }));
    const r2 = await generateOnboardingPlan({ answers: A }, { ...deps, storage: memKV(), client: fakeClient(wrongDays) });
    expect((r2.body.problems as string[]).join()).toContain('allenamenti: 6 invece di 4');
  });

  it('tetto di spesa: oltre il limite del giorno non chiama il modello; limite per IP', async () => {
    const kv = memKV();
    const calls: unknown[] = [];
    const now = Date.UTC(2026, 11, 7);
    await kv.put<SpendState>('onboarding:spend', { day: '2026-12-07', dayUsd: 1 - WORST_CASE_USD / 2, month: '2026-12', monthUsd: 2, ips: {} });
    const r = await generateOnboardingPlan({ answers: A }, { apiKey: 'sk', storage: kv, client: fakeClient(improved(A), 'end_turn', calls), ip: 'x', now });
    expect(r).toMatchObject({ status: 429, body: { error: 'cap' } });
    expect(calls).toHaveLength(0);
    // il giorno dopo si riparte
    const next = await generateOnboardingPlan({ answers: A }, { apiKey: 'sk', storage: kv, client: fakeClient(improved(A), 'end_turn', calls), ip: 'x', now: now + 86400_000 });
    expect(next.status).toBe(200);

    const kv2 = memKV();
    const caps = { dailyUsd: 100, monthlyUsd: 100, perIpPerDay: 2 };
    const run = () => generateOnboardingPlan({ answers: A }, { apiKey: 'sk', storage: kv2, client: fakeClient(improved(A)), ip: '9.9.9.9', now, caps });
    expect((await run()).status).toBe(200);
    expect((await run()).status).toBe(200);
    expect(await run()).toMatchObject({ status: 429, body: { error: 'too-many' } });
  });

  it('registro unico del mese: la spesa del piano entra nel totale e il tetto globale ferma la chiamata', async () => {
    const now = Date.UTC(2026, 11, 7);
    const ledger = new SpendLedger(fakeSql(), 25, () => now);
    const calls: unknown[] = [];
    const ok = await generateOnboardingPlan({ answers: A }, { apiKey: 'sk', storage: memKV(), client: fakeClient(improved(A), 'end_turn', calls), ip: 'x', now, ledger });
    expect(ok.status).toBe(200);
    expect(ledger.summary().byKind.onboarding).toBeCloseTo(0.088, 4); // costo reale, non la prenotazione
    // video e Gemini hanno quasi esaurito i 25 $: il piano non parte (l'app usa quello del telefono)
    ledger.add('video', 24.8);
    const blocked = await generateOnboardingPlan({ answers: A }, { apiKey: 'sk', storage: memKV(), client: fakeClient(improved(A), 'end_turn', calls), ip: 'y', now, ledger });
    expect(blocked).toMatchObject({ status: 429, body: { error: 'cap' } });
    expect(calls).toHaveLength(1);
    expect(ledger.total()).toBeLessThan(25);
  });

  it('errore dell’API: 502 e nessuna spesa registrata', async () => {
    const kv = memKV();
    const failing = (): MessagesClient => ({ messages: { create: async () => { throw new Error('overloaded'); } } });
    const r = await generateOnboardingPlan({ answers: A }, { apiKey: 'sk', storage: kv, client: failing, ip: 'x', now: Date.UTC(2026, 11, 7) });
    expect(r.status).toBe(502);
    expect((kv.data.get('onboarding:spend') as SpendState).dayUsd).toBe(0);
  });

  it('con l’SDK Anthropic vero e l’API simulata via fetch', async () => {
    const seen: { url: string; body: Record<string, unknown> }[] = [];
    const fetchMock = async (url: string | URL | Request, init?: RequestInit) => {
      seen.push({ url: String(url), body: JSON.parse(String(init?.body)) });
      const message = {
        id: 'msg_1',
        type: 'message',
        role: 'assistant',
        model: 'claude-sonnet-5-5',
        content: [{ type: 'text', text: JSON.stringify(buildLocalPlan(A)) }],
        stop_reason: 'end_turn',
        stop_sequence: null,
        usage: { input_tokens: 8000, output_tokens: 6000 },
      };
      return new Response(JSON.stringify(message), { status: 200, headers: { 'content-type': 'application/json' } });
    };
    const client = (key: string) => new Anthropic({ apiKey: key, fetch: fetchMock as typeof fetch, maxRetries: 0 }) as unknown as MessagesClient;
    const r = await generateOnboardingPlan({ answers: A }, { apiKey: 'sk-test', storage: memKV(), client, ip: 'x' });
    expect(r.status).toBe(200);
    expect(seen[0].url).toContain('/v1/messages');
    expect(seen[0].body.model).toBe('claude-sonnet-5-5');
    expect((seen[0].body.output_config as { format: { schema: unknown } }).format.schema).toBeTruthy();
    expect(r.body.meta).toMatchObject({ costUsd: 0.076 });
  });
});

describe('piano del primo avvio sul server: sicurezza e controlli degli esercizi (S9b)', () => {
  const deps = { apiKey: 'sk', ip: 'x', now: Date.UTC(2026, 11, 7) };

  it('T3 ginocchia: il modello mette un back squat → piano scartato (l’app usa quello del telefono)', async () => {
    const knees: Answers = { ...A, limits: ['knees'] };
    const bad = () => {
      const p = buildLocalPlan(knees);
      const d = p.week.find((x) => x.type === 'gym' && /Parte bassa/.test(x.title))!;
      d.exercises.find((e) => e.section === 'main' && e.kind === 'strength')!.name = 'Back squat';
      return JSON.stringify(p);
    };
    const r = await generateOnboardingPlan({ answers: knees }, { ...deps, storage: memKV(), client: fakeClient(bad) });
    expect(r.status).toBe(502);
    expect((r.body.problems as string[]).join()).toContain('Back squat');
  });

  it('T4 corpo libero: il modello usa il bilanciere → scartato; principiante con lo stacco → scartato', async () => {
    const bw: Answers = { ...A, equipment: 'bodyweight' };
    const withName = (a: Answers, name: string) => () => {
      const p = buildLocalPlan(a);
      p.week.find((x) => x.type === 'gym')!.exercises.find((e) => e.section === 'main' && e.kind === 'strength')!.name = name;
      return JSON.stringify(p);
    };
    const r = await generateOnboardingPlan({ answers: bw }, { ...deps, storage: memKV(), client: fakeClient(withName(bw, 'Barbell hip thrust')) });
    expect(r.status).toBe(502);
    const beg: Answers = { ...A, level: 'beginner' };
    const r2 = await generateOnboardingPlan({ answers: beg }, { ...deps, storage: memKV(), client: fakeClient(withName(beg, 'Deadlift (conventional or trap bar)')) });
    expect(r2.status).toBe(502);
  });

  it('minorenne con "perdere grasso": anche se il modello scrive un deficit, il server impone il mantenimento e i messaggi di sicurezza', async () => {
    const teen: Answers = { ...A, goal: 'fat_loss', sex: 'f', age: 16, heightCm: 160, weightKg: 55, days: 3 };
    const calls: { messages: { content: string }[] }[] = [];
    const model = () => {
      const p = buildLocalPlan(teen);
      return JSON.stringify({ ...p, coachNotes: 'Forza!', nutrition: { ...p.nutrition, calories: 1400, guidelines: ['Taglia i carboidrati.'] } });
    };
    const r = await generateOnboardingPlan({ answers: teen }, { ...deps, storage: memKV(), client: fakeClient(model, 'end_turn', calls as unknown[]) });
    expect(r.status).toBe(200);
    const plan = r.body.plan as Plan;
    expect(plan.nutrition.calories).toBe(1900); // mantenimento, non 1400
    expect(plan.nutrition.guidelines[0]).toMatch(/18 anni/);
    expect(plan.coachNotes).toMatch(/^Forza! .*dolore al petto/);
    expect(calls[0].messages[0].content).toContain('No calorie deficit');
  });

  it('T13 screening di salute: il prompt chiede un piano leggero e un piano del modello con gli intervalli è scartato', async () => {
    const heart: Answers = { ...A, goal: 'fat_loss', health: ['heart'] };
    const calls: { messages: { content: string }[] }[] = [];
    const ok = await generateOnboardingPlan({ answers: heart }, { ...deps, storage: memKV(), client: fakeClient(() => JSON.stringify(buildLocalPlan(heart)), 'end_turn', calls as unknown[]) });
    expect(ok.status).toBe(200);
    expect(calls[0].messages[0].content).toContain('light training only');
    const intervals = () => {
      const p = buildLocalPlan(heart);
      p.week[0].exercises.push({ name: 'Bike intervals', section: 'main', kind: 'cardio', sets: 6, reps: '-', holdSec: 30, restSec: 60, cue: '30 s forte', media: 'cardio', howTo: [] });
      return JSON.stringify(p);
    };
    const bad = await generateOnboardingPlan({ answers: heart }, { ...deps, storage: memKV(), client: fakeClient(intervals) });
    expect(bad.status).toBe(502);
    expect((bad.body.problems as string[]).join()).toContain('intervalli');
  });

  it('le versioni dell’app senza la domanda di salute restano valide (screening assente = nessuno)', async () => {
    const { health: _h, ...old } = A;
    void _h;
    const r = await generateOnboardingPlan({ answers: old }, { ...deps, storage: memKV(), client: fakeClient(improved(A)) });
    expect(r.status).toBe(200);
  });
});
