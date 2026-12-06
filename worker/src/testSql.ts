// Solo per i test: SQL del Durable Object simulato con SQLite vero (node:sqlite).
import { DatabaseSync } from 'node:sqlite';
import type { SqlLike } from './spend';

export function fakeSql(db = new DatabaseSync(':memory:')): SqlLike {
  return {
    exec(query: string, ...params: unknown[]) {
      const stmt = db.prepare(query);
      const rows = /^\s*(SELECT|WITH|PRAGMA)/i.test(query) ? (stmt.all(...(params as never[])) as Record<string, unknown>[]) : (stmt.run(...(params as never[])), []);
      return { toArray: () => rows, one: () => rows[0], [Symbol.iterator]: () => rows[Symbol.iterator]() };
    },
  };
}
