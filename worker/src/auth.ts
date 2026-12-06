// Chi può chiamare cosa (separato da index.ts per poterlo provare senza il runtime di Cloudflare).
// Tutte le rotte che spendono (coach, piano del primo avvio, Biblioteca) richiedono il codice dell'app (APP_TOKEN).

export interface Tokens {
  APP_TOKEN?: string;
  ADMIN_TOKEN?: string;
  EXPORT_TOKEN?: string;
}

export type Access = 'public' | 'ok' | 'unauthorized';

export function timingSafeEqual(a: string, b: string): boolean {
  if (!a || !b || a.length !== b.length) return false;
  let r = 0;
  for (let i = 0; i < a.length; i++) r |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return r === 0;
}

export function access(path: string, method: string, authorization: string | null, env: Tokens): Access {
  if (path === '/health') return 'public';
  // il codice casuale (128 bit, 24 ore) del trasloco è la chiave
  if (path === '/transfer' && method === 'GET') return 'public';
  const token = (authorization ?? '').replace(/^Bearer\s+/i, '');
  if (timingSafeEqual(token, env.APP_TOKEN ?? '')) return 'ok';
  // ADMIN_TOKEN (facoltativo) vale solo per la Biblioteca: niente accesso ai dati personali né alle rotte che spendono per l'utente
  if (env.ADMIN_TOKEN && path.startsWith('/library') && timingSafeEqual(token, env.ADMIN_TOKEN)) return 'ok';
  // EXPORT_TOKEN (facoltativo) vale solo per le trascrizioni dei creator
  if (env.EXPORT_TOKEN && path.startsWith('/library/transcri') && timingSafeEqual(token, env.EXPORT_TOKEN)) return 'ok';
  return 'unauthorized';
}
