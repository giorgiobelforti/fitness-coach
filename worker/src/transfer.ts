// Trasloco dei dati del telefono dal vecchio indirizzo dell'app (GitHub Pages) al nuovo (Cloudflare).
// localStorage e IndexedDB dipendono dall'origine: il vecchio indirizzo carica qui i suoi dati
// (con il codice del server) e riceve un codice casuale monouso-per-contesto; il nuovo indirizzo
// li scarica con quel codice. Il codice vale 24 ore, poi i dati vengono cancellati.

export const TRANSFER_TTL_MS = 24 * 3600 * 1000;
export const TRANSFER_MAX_BYTES = 8 * 1024 * 1024;
const PART = 1_000_000; // una riga SQLite del Durable Object sta sotto i 2 MB
export const CODE_RE = /^[a-f0-9]{32}$/;

/** Solo le chiavi dell'app: niente altro dal localStorage. */
export function cleanItems(raw: unknown): Record<string, string> | null {
  if (typeof raw !== 'object' || raw === null || Array.isArray(raw)) return null;
  const out: Record<string, string> = {};
  for (const [k, v] of Object.entries(raw)) if (k.startsWith('fitness-coach') && typeof v === 'string') out[k] = v;
  return Object.keys(out).length ? out : null;
}

export function newCode(): string {
  const b = crypto.getRandomValues(new Uint8Array(16));
  return Array.from(b, (x) => x.toString(16).padStart(2, '0')).join('');
}

interface Sql {
  exec<T extends Record<string, SqlStorageValue>>(query: string, ...bindings: unknown[]): { toArray(): T[] };
}

function ensure(sql: Sql) {
  sql.exec(`CREATE TABLE IF NOT EXISTS transfers (
    code TEXT NOT NULL, part INTEGER NOT NULL, data TEXT NOT NULL, expires INTEGER NOT NULL, PRIMARY KEY (code, part))`);
}

/** Salva i dati e restituisce il codice; null se i dati non sono validi o troppo grandi. */
export function putTransfer(sql: Sql, items: unknown, now = Date.now()): { code: string } | { error: string } {
  const clean = cleanItems(items);
  if (!clean) return { error: 'nessun dato da spostare' };
  const text = JSON.stringify(clean);
  if (text.length > TRANSFER_MAX_BYTES) return { error: 'dati troppo grandi' };
  ensure(sql);
  sql.exec('DELETE FROM transfers WHERE expires < ?', now);
  const code = newCode();
  for (let i = 0; i * PART < text.length; i++) sql.exec('INSERT INTO transfers (code, part, data, expires) VALUES (?, ?, ?, ?)', code, i, text.slice(i * PART, (i + 1) * PART), now + TRANSFER_TTL_MS);
  return { code };
}

/** I dati del codice, o null se il codice non esiste o è scaduto. */
export function getTransfer(sql: Sql, code: string, now = Date.now()): Record<string, string> | null {
  if (!CODE_RE.test(code)) return null;
  ensure(sql);
  const rows = sql.exec<{ data: string; expires: number }>('SELECT data, expires FROM transfers WHERE code = ? ORDER BY part', code).toArray();
  if (!rows.length || rows[0].expires < now) return null;
  try {
    return cleanItems(JSON.parse(rows.map((r) => r.data).join('')));
  } catch {
    return null;
  }
}

/**
 * Manifest della PWA con il codice del trasloco nello start_url: su iPhone l'app aggiunta alla
 * schermata Home ha uno spazio dati separato da Safari e parte dallo start_url, così al primo avvio
 * scarica da sola i dati (nessun codice da copiare a mano).
 */
export function manifestWithCode(manifest: Record<string, unknown>, code: string | null): Record<string, unknown> {
  if (!code || !CODE_RE.test(code)) return manifest;
  const start = typeof manifest.start_url === 'string' ? manifest.start_url : '/';
  const u = new URL(start, 'https://x.invalid');
  u.searchParams.set('c', code);
  return { ...manifest, id: start, start_url: `${u.pathname}${u.search}${u.hash}` };
}

/** Il codice dalla richiesta del manifest: dal suo ?c= oppure dalla pagina che lo chiede (Referer). */
export function codeFromManifestRequest(req: Request): string | null {
  const own = new URL(req.url).searchParams.get('c');
  if (own && CODE_RE.test(own)) return own;
  try {
    const ref = req.headers.get('referer');
    const c = ref ? new URL(ref).searchParams.get('c') : null;
    return c && CODE_RE.test(c) ? c : null;
  } catch {
    return null;
  }
}
