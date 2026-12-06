import { describe, expect, it, vi } from 'vitest';
import { DatabaseSync } from 'node:sqlite';
import { BudgetError, SpendLedger, anthropicCost, anthropicWorstCase, geminiCost } from './spend';
import { access } from './auth';
import { Library } from './libraryStore';
import { fakeSql } from './testSql';

const DEC = Date.UTC(2026, 11, 7);

describe('registro unico della spesa AI', () => {
  it('somma tutte le fonti nel totale del mese e corregge la prenotazione col costo reale', () => {
    const l = new SpendLedger(fakeSql(), 25, () => DEC);
    const r = l.charge('onboarding', 0.23);
    expect(l.total()).toBeCloseTo(0.23, 6);
    l.settle(r, 0.157);
    l.add('video', 0.42);
    const g = l.charge('gemini', 0.15);
    l.settle(g, geminiCost({ promptTokenCount: 3000, candidatesTokenCount: 150 }));
    const c = l.charge('coach', 0.5);
    l.settle(c, 0); // chiamata fallita: niente spesa
    const s = l.summary();
    expect(s.month).toBe('2026-12');
    expect(s.byKind).toEqual({ coach: 0, onboarding: 0.157, gemini: 0.002, video: 0.42 });
    expect(s.totalUsd).toBeCloseTo(0.157 + 0.00195 + 0.42, 3);
    expect(s.capUsd).toBe(25);
    expect(s.calls).toBe(4);
  });

  it('ferma la chiamata PRIMA del tetto (anche se la spesa arriva da fonti diverse) e conta i blocchi', () => {
    const l = new SpendLedger(fakeSql(), 25, () => DEC);
    l.add('video', 20);
    l.add('gemini', 4.8);
    expect(l.canSpend(0.2)).toBe(true);
    expect(l.canSpend(0.23)).toBe(false);
    expect(() => l.charge('onboarding', 0.23)).toThrow(BudgetError);
    expect(() => l.charge('coach', 0.3)).toThrow(/Tetto mensile della spesa AI raggiunto/);
    expect(l.total()).toBeCloseTo(24.8, 6); // nessuna spesa aggiunta dai tentativi bloccati
    expect(l.summary().blocked).toBe(2);
    expect(l.summary().remainingUsd).toBeCloseTo(0.2, 6);
  });

  it('riparte da zero il mese dopo', () => {
    let now = DEC;
    const db = new DatabaseSync(':memory:');
    const l = new SpendLedger(fakeSql(db), 25, () => now);
    l.add('video', 24.9);
    expect(l.canSpend(0.5)).toBe(false);
    now = Date.UTC(2027, 0, 1, 0, 0, 1);
    expect(l.canSpend(0.5)).toBe(true);
    expect(l.summary()).toMatchObject({ month: '2027-01', totalUsd: 0 });
    // lo stesso database riaperto (nuovo risveglio del Durable Object) conserva i dati
    expect(new SpendLedger(fakeSql(db), 25, () => DEC).total()).toBeCloseTo(24.9, 6);
  });

  it('prezzi Anthropic per modello e caso peggiore', () => {
    expect(anthropicCost('claude-sonnet-5-5', { input_tokens: 12225, output_tokens: 12029 })).toBeCloseTo(0.1447, 3);
    expect(anthropicCost('claude-haiku-5-5', { input_tokens: 1e6, output_tokens: 1e6 })).toBeCloseTo(0.6, 6);
    expect(anthropicCost('claude-opus-5-5', { input_tokens: 0, output_tokens: 1e6, cache_read_input_tokens: 1e6 })).toBeCloseTo(20.4, 6);
    expect(anthropicWorstCase('claude-opus-5-5', 30000, 8000)).toBeCloseTo((10000 * 4 + 8000 * 20) / 1e6, 6);
  });
});

describe('chi può chiamare /onboarding/plan (spende con la chiave Anthropic)', () => {
  const env = { APP_TOKEN: 'app-secret-123', ADMIN_TOKEN: 'admin-secret-1', EXPORT_TOKEN: 'export-secret' };
  it('senza codice, con un codice sbagliato o con i codici della Biblioteca: rifiutato', () => {
    expect(access('/onboarding/plan', 'POST', null, env)).toBe('unauthorized');
    expect(access('/onboarding/plan', 'POST', 'Bearer ', env)).toBe('unauthorized');
    expect(access('/onboarding/plan', 'POST', 'Bearer app-secret-124', env)).toBe('unauthorized');
    expect(access('/onboarding/plan', 'POST', 'Bearer admin-secret-1', env)).toBe('unauthorized');
    expect(access('/onboarding/plan', 'POST', 'Bearer export-secret', env)).toBe('unauthorized');
    expect(access('/spend', 'GET', null, env)).toBe('unauthorized');
    // server senza APP_TOKEN configurato: niente accesso
    expect(access('/onboarding/plan', 'POST', 'Bearer ', {})).toBe('unauthorized');
  });
  it('con il codice dell\'app: ammesso; restano pubblici solo /health e il ritiro del trasloco', () => {
    expect(access('/onboarding/plan', 'POST', 'Bearer app-secret-123', env)).toBe('ok');
    expect(access('/spend', 'GET', 'Bearer app-secret-123', env)).toBe('ok');
    expect(access('/health', 'GET', null, env)).toBe('public');
    expect(access('/transfer', 'GET', null, env)).toBe('public');
    expect(access('/transfer', 'POST', null, env)).toBe('unauthorized');
    expect(access('/library', 'GET', 'Bearer admin-secret-1', env)).toBe('ok');
  });
});

describe('Biblioteca e trascrizioni col tetto mensile raggiunto', () => {
  it('si mettono in pausa senza chiamare Gemini', async () => {
    const db = new DatabaseSync(':memory:');
    const sql = fakeSql(db);
    const kv = new Map<string, unknown>();
    const storage = { sql, get: async (k: string) => kv.get(k), put: async (k: string, v: unknown) => void kv.set(k, v), delete: async (k: string) => kv.delete(k) };
    const fetcher = vi.fn(async () => new Response('{}'));
    const lib = new Library(storage as unknown as DurableObjectStorage, { geminiKey: 'g' }, fetcher as unknown as typeof fetch);
    lib.spend = new SpendLedger(sql, 25);
    lib.spend.add('coach', 24.95);
    expect(await lib.tick()).toEqual([expect.stringContaining('tetto mensile')]);
    expect(await lib.transcribeTick()).toEqual([expect.stringContaining('tetto mensile')]);
    expect(fetcher).not.toHaveBeenCalled();
  });
});
