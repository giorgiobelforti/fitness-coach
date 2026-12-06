// Trasloco dell'app dal vecchio indirizzo (GitHub Pages) al nuovo (Cloudflare, stesso indirizzo del server).
// localStorage e IndexedDB dipendono dall'origine: il vecchio indirizzo carica i dati sul server e apre
// il nuovo con un codice casuale; il nuovo li scarica prima che parta l'app.
// Le immagini e i video (IndexedDB) non si spostano: sono già sul server e si riscaricano da soli.
// Questo file NON importa lo store: receiveTransfer() deve girare prima che lo store legga il localStorage.

const BASE = (import.meta.env.VITE_API_URL as string | undefined)?.replace(/\/$/, '') ?? '';
const PREFIX = 'fitness-coach';
const STATE_KEY = 'fitness-coach:v1';
const DONE_KEY = 'fitness-coach:transfer'; // codice già importato in questo contesto
export const MOVED_KEY = 'fitness-coach:moved'; // "1" = da mostrare il benvenuto, "err" = codice scaduto
const CODE_RE = /^[a-f0-9]{32}$/;

/** Il nuovo indirizzo dell'app: la radice del Worker (app e server sullo stesso indirizzo). */
export const NEW_APP_URL = BASE ? `${BASE}/` : '';

/** Siamo sul vecchio indirizzo? (GitHub Pages, o comunque un'origine diversa dal server) */
export function isOldOrigin(loc: { hostname: string; origin: string } = location): boolean {
  if (!BASE) return false;
  return loc.origin !== new URL(BASE).origin && loc.hostname.endsWith('github.io');
}

export const isStandalone = () =>
  (navigator as Navigator & { standalone?: boolean }).standalone === true || window.matchMedia?.('(display-mode: standalone)').matches === true;

function localItems(): Record<string, string> {
  const out: Record<string, string> = {};
  for (let i = 0; i < localStorage.length; i++) {
    const k = localStorage.key(i);
    if (k && k.startsWith(PREFIX) && k !== DONE_KEY && k !== MOVED_KEY) out[k] = localStorage.getItem(k) ?? '';
  }
  return out;
}

/** Vecchio indirizzo: carica i dati sul server e restituisce il link del nuovo indirizzo. */
export async function sendTransfer(token: string): Promise<string> {
  const res = await fetch(`${BASE}/transfer`, {
    method: 'POST',
    headers: { 'content-type': 'application/json', authorization: `Bearer ${token}` },
    body: JSON.stringify({ items: localItems() }),
  });
  const data = (await res.json().catch(() => ({}))) as { code?: unknown; error?: unknown };
  if (!res.ok || typeof data.code !== 'string' || !CODE_RE.test(data.code)) throw new Error(typeof data.error === 'string' ? data.error : `Errore server ${res.status}`);
  return `${NEW_APP_URL}?c=${data.code}#today`;
}

/**
 * Nuovo indirizzo: se l'URL ha ?c=<codice>, scarica i dati e li scrive nel localStorage.
 * Una sola volta per contesto (Safari e l'app sulla schermata Home hanno spazi dati separati).
 */
export async function receiveTransfer(): Promise<void> {
  const params = new URLSearchParams(location.search);
  const code = params.get('c');
  if (!code || !CODE_RE.test(code) || !BASE) return;
  // il manifest con il codice: l'app aggiunta alla schermata Home ripete il trasloco al primo avvio
  document.querySelector<HTMLLinkElement>('link[rel="manifest"]')?.setAttribute('href', `/manifest.webmanifest?c=${code}`);
  if (localStorage.getItem(DONE_KEY) === code) return;
  try {
    const res = await fetch(`${BASE}/transfer?code=${code}`);
    if (res.status === 404) {
      localStorage.setItem(DONE_KEY, code);
      localStorage.setItem(MOVED_KEY, 'err');
      return;
    }
    const data = (await res.json()) as { items?: Record<string, unknown> };
    const items = data.items && typeof data.items === 'object' ? data.items : null;
    if (!res.ok || !items || typeof items[STATE_KEY] !== 'string') throw new Error(`trasloco: risposta ${res.status}`);
    const st = JSON.parse(items[STATE_KEY] as string) as Record<string, unknown>;
    for (const [k, v] of Object.entries(items)) if (k.startsWith(PREFIX) && typeof v === 'string') localStorage.setItem(k, v);
    // le notifiche vanno riattivate su questo indirizzo (permesso e iscrizione dipendono dall'origine)
    localStorage.setItem(STATE_KEY, JSON.stringify({ ...st, pushEnabled: false, pendingJob: null, activeWorkout: null }));
    localStorage.setItem(DONE_KEY, code);
    localStorage.setItem(MOVED_KEY, '1');
  } catch (e) {
    console.warn((e as Error).message); // rete assente: si riprova al prossimo avvio
  }
}
