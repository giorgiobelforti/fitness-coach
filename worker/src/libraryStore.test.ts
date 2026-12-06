import { describe, expect, it, vi } from 'vitest';
import { DatabaseSync } from 'node:sqlite';
import { DEFAULT_GEMINI_MODEL, Library, withTimeout } from './libraryStore';

/** Storage finto del Durable Object: SQLite vero (node:sqlite) più una mappa chiave/valore. */
function fakeStorage(db = new DatabaseSync(':memory:')) {
  const kv = new Map<string, unknown>();
  const sql = {
    exec(query: string, ...params: unknown[]) {
      const stmt = db.prepare(query);
      const rows = /^\s*(SELECT|WITH|PRAGMA)/i.test(query) || /RETURNING/i.test(query)
        ? (stmt.all(...(params as never[])) as Record<string, unknown>[])
        : (stmt.run(...(params as never[])), []);
      return {
        toArray: () => rows,
        one: () => {
          if (rows.length !== 1) throw new Error(`attesa una riga, trovate ${rows.length}`);
          return rows[0];
        },
        [Symbol.iterator]: () => rows[Symbol.iterator](),
      };
    },
  };
  const storage = {
    sql,
    get: async (k: string) => kv.get(k),
    put: async (k: string, v: unknown) => void kv.set(k, v),
    delete: async (k: string) => kv.delete(k),
  };
  return { storage: storage as unknown as DurableObjectStorage, db };
}

describe('Library su un database nuovo', () => {
  it('la migrazione funziona su un Durable Object vuoto e si può ripetere', () => {
    const { storage, db } = fakeStorage();
    expect(() => new Library(storage, {})).not.toThrow();
    // secondo risveglio dello stesso Durable Object: idempotente
    expect(() => new Library(storage, {})).not.toThrow();
    const tables = (db.prepare("SELECT name FROM sqlite_master WHERE type = 'table'").all() as { name: string }[]).map((r) => r.name);
    expect(tables).toEqual(expect.arrayContaining(['lib_sources', 'lib_items', 'lib_sheets', 'lib_research', 'tr_items']));
  });

  it('il modello Gemini di default non è quello ritirato', async () => {
    const { storage } = fakeStorage();
    const lib = new Library(storage, {});
    expect(DEFAULT_GEMINI_MODEL).not.toBe('gemini-2.5-flash');
    expect((await lib.keys()).geminiModel).toBe(DEFAULT_GEMINI_MODEL);
  });
});

describe('withTimeout', () => {
  it('aggiunge un segnale di timeout se manca e rispetta quello esistente', async () => {
    const inner = vi.fn(async (_i: RequestInfo | URL, _init?: RequestInit) => new Response('ok'));
    const f = withTimeout(inner as unknown as typeof fetch, 50);
    await f('https://generativelanguage.googleapis.com/v1beta/models');
    expect(inner.mock.calls[0][1]?.signal).toBeInstanceOf(AbortSignal);
    const own = new AbortController().signal;
    await f('https://x.test', { signal: own });
    expect(inner.mock.calls[1][1]?.signal).toBe(own);
  });

  it('interrompe una chiamata bloccata', async () => {
    const hang = (_i: RequestInfo | URL, init?: RequestInit) =>
      new Promise<Response>((_, reject) => init?.signal?.addEventListener('abort', () => reject(init.signal!.reason)));
    const f = withTimeout(hang as typeof fetch, 30);
    await expect(f('https://generativelanguage.googleapis.com/x')).rejects.toThrow();
  });
});
