import { describe, expect, it } from 'vitest';
import { serveApp, type AppFiles } from './appHost';

const FILES: AppFiles = {
  '/index.html': { type: 'text/html; charset=utf-8', text: '<!doctype html><title>Coach</title>' },
  '/assets/index-abc.js': { type: 'text/javascript; charset=utf-8', text: 'console.log(1)' },
  '/icons/icon-192.png': { type: 'image/png', b64: btoa('PNG') },
  '/manifest.webmanifest': { type: 'application/manifest+json', text: JSON.stringify({ name: 'Coach', start_url: '/', scope: '/' }) },
};
const nav = { 'sec-fetch-mode': 'navigate', accept: 'text/html' };
const get = (path: string, headers: Record<string, string> = {}, method = 'GET') => serveApp(new Request(`https://app.test${path}`, { method, headers }), FILES);

describe("l'app servita dal Worker", () => {
  it('serve index.html, gli asset con cache lunga e le icone in binario', async () => {
    const home = get('/', nav)!;
    expect(home.headers.get('content-type')).toContain('text/html');
    expect(home.headers.get('cache-control')).toBe('no-cache');
    expect(await home.text()).toContain('Coach');
    expect(get('/assets/index-abc.js')!.headers.get('cache-control')).toContain('immutable');
    expect(await get('/icons/icon-192.png')!.text()).toBe('PNG');
  });

  it('le API restano al server, anche come navigazione', () => {
    for (const p of ['/status', '/library', '/library/sheet', '/jobs/x', '/transfer', '/health']) expect(get(p, nav)).toBeNull();
    expect(get('/', {}, 'POST')).toBeNull();
  });

  it('SPA: una navigazione sconosciuta riceve index.html; un file mancante no', async () => {
    expect(await get('/today', nav)!.text()).toContain('Coach');
    expect(get('/assets/vecchio.js', nav)).toBeNull();
    expect(get('/qualcosa')).toBeNull(); // fetch non di navigazione
  });

  it('il manifest porta il codice del trasloco nello start_url', async () => {
    const code = 'ab'.repeat(16);
    const m = (await get(`/manifest.webmanifest?c=${code}`)!.json()) as { start_url: string; id: string };
    expect(m.start_url).toBe(`/?c=${code}`);
    expect(m.id).toBe('/');
    const plain = (await get('/manifest.webmanifest')!.json()) as { start_url: string };
    expect(plain.start_url).toBe('/');
  });
});
