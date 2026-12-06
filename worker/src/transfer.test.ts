import { describe, expect, it } from 'vitest';
import { DatabaseSync } from 'node:sqlite';
import { CODE_RE, TRANSFER_TTL_MS, cleanItems, codeFromManifestRequest, getTransfer, manifestWithCode, putTransfer } from './transfer';

function sql() {
  const db = new DatabaseSync(':memory:');
  return {
    exec(query: string, ...params: unknown[]) {
      const st = db.prepare(query);
      const rows = /^\s*SELECT/i.test(query) ? st.all(...(params as never[])) : (st.run(...(params as never[])), []);
      return { toArray: () => rows as never[] };
    },
  };
}

describe('trasloco dei dati', () => {
  it('salva e restituisce solo le chiavi dell’app, anche oltre 1 MB (più parti)', () => {
    const s = sql();
    const big = 'x'.repeat(2_500_000);
    const r = putTransfer(s, { 'fitness-coach:v1': big, 'fitness-coach:sheets': '{}', altro: 'no', 'fitness-coach:n': 3 }, 1000);
    expect('code' in r && CODE_RE.test(r.code)).toBe(true);
    const code = (r as { code: string }).code;
    expect(getTransfer(s, code, 2000)).toEqual({ 'fitness-coach:v1': big, 'fitness-coach:sheets': '{}' });
    // riusabile nelle 24 ore (Safari e poi l'app sulla schermata Home)
    expect(getTransfer(s, code, 3000)).not.toBeNull();
  });

  it('codice scaduto, inesistente o malformato: null', () => {
    const s = sql();
    const { code } = putTransfer(s, { 'fitness-coach:v1': '{}' }, 0) as { code: string };
    expect(getTransfer(s, code, TRANSFER_TTL_MS + 1)).toBeNull();
    expect(getTransfer(s, 'a'.repeat(32))).toBeNull();
    expect(getTransfer(s, "' OR 1=1 --")).toBeNull();
  });

  it('rifiuta dati vuoti o non validi', () => {
    expect(putTransfer(sql(), null)).toEqual({ error: 'nessun dato da spostare' });
    expect(putTransfer(sql(), { altro: 'x' })).toEqual({ error: 'nessun dato da spostare' });
    expect(cleanItems([])).toBeNull();
    expect(putTransfer(sql(), { 'fitness-coach:v1': 'x'.repeat(9 * 1024 * 1024) })).toEqual({ error: 'dati troppo grandi' });
  });

  it('manifest: il codice va nello start_url, l’id resta stabile', () => {
    const m = { name: 'Coach', start_url: '/', scope: '/' };
    const code = 'ab'.repeat(16);
    expect(manifestWithCode(m, code)).toEqual({ name: 'Coach', start_url: `/?c=${code}`, scope: '/', id: '/' });
    expect(manifestWithCode(m, null)).toBe(m);
    expect(manifestWithCode(m, '<script>')).toBe(m);
  });

  it('il codice arriva dal ?c= del manifest o dal Referer della pagina', () => {
    const code = 'cd'.repeat(16);
    expect(codeFromManifestRequest(new Request(`https://app.test/manifest.webmanifest?c=${code}`))).toBe(code);
    expect(codeFromManifestRequest(new Request('https://app.test/manifest.webmanifest', { headers: { referer: `https://app.test/?c=${code}#today` } }))).toBe(code);
    expect(codeFromManifestRequest(new Request('https://app.test/manifest.webmanifest', { headers: { referer: 'https://app.test/?c=nope' } }))).toBeNull();
  });
});
