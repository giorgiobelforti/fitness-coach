// S0: trasloco dal vecchio indirizzo (GitHub Pages) al nuovo (Worker Cloudflare) senza perdere i dati del telefono.
import { readFile } from 'node:fs/promises';
import { extname, join } from 'node:path';
import { test as base, expect } from '@playwright/test';
import { API, FIXED_NOW, PAIRED, STATE_KEY, mockServer, seed } from './fixtures';

const DIST = join(import.meta.dirname, '..', 'dist-e2e');
const OLD = 'https://giorgiobelforti.github.io/fitness-coach/';
const CODE = '0123456789abcdef0123456789abcdef';
const TYPES: Record<string, string> = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.webmanifest': 'application/manifest+json', '.png': 'image/png', '.svg': 'image/svg+xml' };

const test = base.extend<{ errors: string[] }>({
  errors: async ({ page }, run) => {
    const errors: string[] = [];
    page.on('pageerror', (e) => errors.push(e.message));
    await page.clock.install({ time: FIXED_NOW });
    await run(errors);
    expect(errors, 'errori JS (pageerror) nella pagina').toEqual([]);
  },
});

test('vecchio indirizzo: un tocco carica i dati sul server e apre il nuovo indirizzo', async ({ page, errors }) => {
  void errors;
  await mockServer(page);
  // il vecchio indirizzo servito con la stessa build (asset con base "/")
  await page.route('https://giorgiobelforti.github.io/**', async (route) => {
    const path = new URL(route.request().url()).pathname.replace(/^\/fitness-coach\/?$/, '/index.html');
    const file = join(DIST, path === '/' ? 'index.html' : path);
    const body = await readFile(file).catch(() => null);
    return body ? route.fulfill({ body, contentType: TYPES[extname(file)] ?? 'application/octet-stream' }) : route.fulfill({ status: 404 });
  });
  let sent: Record<string, string> | null = null;
  let auth = '';
  await page.route(`${API}/transfer`, async (route) => {
    if (route.request().method() === 'OPTIONS') return route.fulfill({ status: 204, headers: { 'access-control-allow-origin': '*', 'access-control-allow-headers': '*', 'access-control-allow-methods': '*' } });
    sent = (route.request().postDataJSON() as { items: Record<string, string> }).items;
    auth = route.request().headers().authorization ?? '';
    return route.fulfill({ headers: { 'access-control-allow-origin': '*', 'content-type': 'application/json' }, body: JSON.stringify({ code: CODE }) });
  });
  await seed(page, { ...PAIRED, apiKey: 'sk-ant-test-key', pushEnabled: true });
  await page.goto(OLD);
  await expect(page.getByRole('heading', { name: 'Coach ha un nuovo indirizzo' })).toBeVisible();
  await page.getByRole('button', { name: 'Sposta Coach al nuovo indirizzo' }).click();
  const link = page.getByRole('link', { name: /Apri il nuovo Coach/ });
  await expect(link).toHaveAttribute('href', `${API}/?c=${CODE}#today`);
  await expect(link).toHaveAttribute('target', '_blank');
  expect(auth).toBe('Bearer test-token');
  expect(Object.keys(sent ?? {})).toContain(STATE_KEY);
  expect(JSON.parse(sent![STATE_KEY]).apiKey).toBe('sk-ant-test-key');
});

test('nuovo indirizzo: scarica i dati prima di avviare l’app, una sola volta', async ({ page, errors }) => {
  void errors;
  await mockServer(page);
  let calls = 0;
  const moved = { ...PAIRED, serverToken: 'moved-token', pushEnabled: true, mobilityDone: { '2026-12-06|mobility': true } };
  await page.route(`${API}/transfer?code=${CODE}`, (route) => {
    calls++;
    return route.fulfill({
      headers: { 'access-control-allow-origin': '*', 'content-type': 'application/json' },
      body: JSON.stringify({ items: { [STATE_KEY]: JSON.stringify(moved), 'fitness-coach:sheets': '{}' } }),
    });
  });
  await page.goto(`/?c=${CODE}#today`);
  await expect(page.getByRole('heading', { name: '✓ Dati spostati' })).toBeVisible();
  await expect(page.getByText('Aggiungi alla schermata Home')).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Oggi', level: 1 })).toBeVisible();
  const st = await page.evaluate((k) => JSON.parse(localStorage.getItem(k) ?? '{}'), STATE_KEY);
  expect(st.serverToken).toBe('moved-token');
  expect(st.pushEnabled).toBe(false); // da riattivare su questo indirizzo
  expect(st.mobilityDone['2026-12-06|mobility']).toBe(true);
  expect(await page.locator('link[rel="manifest"]').getAttribute('href')).toBe(`/manifest.webmanifest?c=${CODE}`);
  // la schermata Home riapre lo stesso URL: niente secondo download
  await page.reload();
  await expect(page.getByRole('heading', { name: 'Oggi', level: 1 })).toBeVisible();
  expect(calls).toBe(1);
});

test('nuovo indirizzo: codice scaduto, l’app parte comunque e lo spiega', async ({ page, errors }) => {
  void errors;
  await mockServer(page);
  await page.route(`${API}/transfer?code=${CODE}`, (route) =>
    route.fulfill({ status: 404, headers: { 'access-control-allow-origin': '*', 'content-type': 'application/json' }, body: '{"error":"codice scaduto o non valido"}' }),
  );
  await page.goto(`/?c=${CODE}`);
  await expect(page.getByRole('heading', { name: 'Collegamento scaduto' })).toBeVisible();
  // nessun dato su questo telefono: parte il primo avvio, con la spiegazione sopra
  await expect(page.getByRole('button', { name: 'Iniziamo' })).toBeVisible();
});
