// L'app (PWA) servita dal Worker stesso: stesso indirizzo del server, niente CORS.
// I file arrivano da dist-cf/app-files.json (scripts/pack-app.mjs), inclusi nel bundle del Worker.
import { codeFromManifestRequest, manifestWithCode } from './transfer';

export type AppFiles = Record<string, { type: string; text?: string; b64?: string }>;

/** Percorsi del server: mai sostituiti dall'app, nemmeno per una navigazione. */
const API_PREFIXES = ['/library', '/jobs', '/status', '/transfer', '/health', '/settings', '/push', '/ack', '/snooze', '/test-push'];

const isApi = (path: string) => API_PREFIXES.some((p) => path === p || path.startsWith(`${p}/`));

function cacheFor(path: string): string {
  if (path.startsWith('/assets/')) return 'public, max-age=31536000, immutable'; // nomi con hash
  if (path.startsWith('/icons/')) return 'public, max-age=86400';
  return 'no-cache'; // index.html, sw.js, manifest: sempre l'ultima versione
}

function body(f: AppFiles[string]): BodyInit {
  if (f.text !== undefined) return f.text;
  const bin = atob(f.b64 ?? '');
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
  return out;
}

/** La risposta con un file dell'app, oppure null se la richiesta è per il server. */
export function serveApp(req: Request, files: AppFiles): Response | null {
  if (req.method !== 'GET' && req.method !== 'HEAD') return null;
  const url = new URL(req.url);
  let path = url.pathname === '/' ? '/index.html' : url.pathname;
  if (isApi(path)) return null;
  let f = files[path];
  if (!f) {
    // navigazione verso una pagina dell'app (SPA): index.html
    const nav = req.headers.get('sec-fetch-mode') === 'navigate' || (req.headers.get('accept') ?? '').includes('text/html');
    if (!nav || /\.[a-z0-9]+$/i.test(path)) return null;
    path = '/index.html';
    f = files[path];
    if (!f) return null;
  }
  const headers = { 'content-type': f.type, 'cache-control': cacheFor(path), 'x-content-type-options': 'nosniff' };
  if (path === '/manifest.webmanifest' && f.text) {
    try {
      const m = manifestWithCode(JSON.parse(f.text) as Record<string, unknown>, codeFromManifestRequest(req));
      return new Response(req.method === 'HEAD' ? null : JSON.stringify(m), { headers: { ...headers, 'cache-control': 'no-store' } });
    } catch {
      /* manifest non valido: si serve com'è */
    }
  }
  return new Response(req.method === 'HEAD' ? null : body(f), { headers });
}
