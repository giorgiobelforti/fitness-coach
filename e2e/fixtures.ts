// Banco di prova e2e: fixture condivise (server simulato, stato iniziale, controlli di layout, screenshot).
import { test as base, expect, type Page } from '@playwright/test';
import { mkdirSync, appendFileSync } from 'node:fs';
import { join } from 'node:path';

export const API = 'https://api.example.test';
export const SHOTS = join(import.meta.dirname, 'screenshots');
mkdirSync(SHOTS, { recursive: true });

/** Lunedì 7 dicembre 2026, 09:00: giorno "Push" del piano di partenza (determinismo). */
export const FIXED_NOW = new Date('2026-12-07T09:00:00');

// ---- dati simulati (stesso formato del Worker) -------------------------------------------------

export const SHEET = {
  key: 'barbell bench press',
  name: 'Barbell bench press',
  nameIt: 'Panca piana con bilanciere',
  aliases: ['bench press', 'panca piana'],
  muscles: ['Petto', 'Tricipiti', 'Spalle anteriori'],
  setup: ['Sdraiati con gli occhi sotto il bilanciere', 'Piedi ben piantati a terra', 'Scapole addotte e depresse'],
  steps: ['Stacca il bilanciere dai supporti', 'Scendi controllato fino a sfiorare il petto', 'Spingi verso l’alto lungo una leggera diagonale'],
  cues: ['Scapole bloccate', 'Polsi neutri'],
  rangeOfMotion: 'Dal petto alla distensione completa dei gomiti.',
  mistakes: [
    { mistake: 'Glutei staccati dalla panca', fix: 'Tieni il bacino appoggiato per tutta la serie' },
    { mistake: 'Gomiti troppo aperti a 90°', fix: 'Gomiti a circa 45-60° dal busto' },
  ],
  safety: ['Usa sempre i fermi di sicurezza o un compagno quando carichi pesante.'],
  notes: [{ text: 'Il rimbalzo sul petto riduce la tensione e rischia lo sterno.', source: 'Test Trainer' }],
  sources: [
    {
      itemId: 'v1',
      creator: 'Test Trainer',
      title: 'Come fare la panca piana',
      url: 'https://www.youtube.com/watch?v=abc123DEF45',
      demo: { view: 'side', start: '0:30', end: '0:50' },
    },
  ],
  demo: null,
  updatedAt: 1_700_000_000_000,
};

export const LIBRARY = {
  stats: { byStatus: { done: 12, queued: 3, running: 1 }, tips: 148, creators: ['Test Trainer'] },
  sources: [
    { id: 's1', name: 'Test Trainer', areas: ['strength', 'technique'], why: 'Tecnica chiara e basata sulle evidenze', lang: 'it', youtubeHandle: '@testtrainer', enabled: true, lastChecked: 1_700_000_000_000, checkError: null, items: 5, tips: 40 },
    { id: 's2', name: 'Nutrizionista Prova', areas: ['nutrition'], lang: 'en', enabled: false, lastChecked: 0, checkError: null, items: 0, tips: 0 },
  ],
  items: [
    { id: 'v1', platform: 'youtube', url: 'https://www.youtube.com/watch?v=abc123DEF45', source_id: 's1', title: 'Come fare la panca piana', status: 'done', error: null, summary: 'Tecnica, errori e progressione.', tips: 7 },
    { id: 'v2', platform: 'youtube', url: 'https://www.youtube.com/watch?v=zzz', source_id: 's1', title: 'Video con errore', status: 'error', error: 'Quota Gemini esaurita', summary: null, tips: 0 },
  ],
  keys: { gemini: true, youtube: false, apify: false, geminiModel: 'gemini-2.5-flash' },
};

export const TIP = { id: 1, kind: 'tip', area: 'strength', text: 'Spingi i piedi nel pavimento durante la panca.', exercise: 'Barbell bench press', timestamp: '1:02', evidence: null, sourceName: 'Test Trainer', title: 'Come fare la panca piana', url: 'https://www.youtube.com/watch?v=abc123DEF45' };

/** Spesa AI del mese (GET /spend, registro unico del Worker). */
export const SPEND = { month: '2026-12', totalUsd: 21.4, capUsd: 25, remainingUsd: 3.6, byKind: { coach: 3.12, onboarding: 0.31, gemini: 1.97, video: 16 }, calls: 220, blocked: 2 };

const cors = {
  'access-control-allow-origin': '*',
  'access-control-allow-headers': '*',
  'access-control-allow-methods': 'GET,POST,PUT,DELETE,OPTIONS',
};

/** Simula tutto il Worker. `requests` raccoglie le chiamate per le verifiche. */
export async function mockServer(page: Page, requests: string[] = []) {
  await page.route(`${API}/**`, async (route) => {
    const req = route.request();
    const url = new URL(req.url());
    const path = url.pathname;
    requests.push(`${req.method()} ${path}${url.search}`);
    const json = (body: unknown, status = 200) =>
      route.fulfill({ status, headers: { ...cors, 'content-type': 'application/json' }, body: JSON.stringify(body) });
    if (req.method() === 'OPTIONS') return route.fulfill({ status: 204, headers: cors });
    if (path === '/settings') return json({ ok: true });
    if (path === '/status') return json({ ok: true, hasApiKey: true, subscriptions: 1, today: '2026-12-07', todayState: { sent: {}, acked: {} } });
    if (path === '/library/sheet') {
      const names = url.searchParams.getAll('name').join('|').toLowerCase();
      return json({ sheet: names.includes('bench press') ? SHEET : null });
    }
    if (path === '/library/sheets') return json({ frames: {}, videos: {} });
    if (path === '/library/frames') return json({ frames: [] });
    if (path === '/library/photos') return json({ count: 0 });
    if (path === '/library/videojobs') return json({ jobs: [] });
    if (path === '/library/item') return json({ tips: [TIP] });
    if (path === '/library/search') return json({ tips: url.searchParams.get('q') ? [TIP] : [] });
    if (path === '/library') return json(LIBRARY);
    if (path === '/onboarding/plan') return json({ error: 'no-key' }, 503); // sostituibile nei test del primo avvio
    if (path === '/spend') return json({ ok: true, ...SPEND });
    if (path.startsWith('/library')) return json({ ok: true, status: 'queued' });
    return json({ error: `non simulato: ${path}` }, 404);
  });
}

// ---- stato iniziale ----------------------------------------------------------------------------

export const STATE_KEY = 'fitness-coach:v1';

/** Pre-carica localStorage (merge con lo stato iniziale dell'app) prima che parta il codice della pagina. */
export async function seed(page: Page, patch: Record<string, unknown> | null) {
  if (!patch) return;
  await page.addInitScript(
    ([key, p]) => {
      try {
        if (window.top !== window || !location.protocol.startsWith('http')) return; // solo la pagina principale
        if (sessionStorage.getItem('e2e-seeded')) return; // non sovrascrivere dopo un reload
        sessionStorage.setItem('e2e-seeded', '1');
        localStorage.setItem(key as string, JSON.stringify(p));
      } catch {
        /* frame senza accesso allo storage */
      }
    },
    [STATE_KEY, patch] as const,
  );
}

/** Stato di un utente già configurato (piano di partenza ma server collegato, chiave Anthropic assente). */
export const PAIRED = { serverToken: 'test-token', isDefaultPlan: false, nextCheckIn: '2027-01-15' };
export const WITH_KEY = { ...PAIRED, apiKey: 'sk-ant-test-key' };

// ---- controlli di layout -----------------------------------------------------------------------

export interface LayoutIssue {
  kind: string;
  detail: string;
}

/** Controlli generici sulla schermata corrente: overflow orizzontale, testi tagliati, barra che copre i contenuti. */
export async function layoutIssues(page: Page): Promise<LayoutIssue[]> {
  return page.evaluate(async () => {
    const issues: { kind: string; detail: string }[] = [];
    const de = document.documentElement;
    if (de.scrollWidth > de.clientWidth + 1) issues.push({ kind: 'overflow-x', detail: `la pagina scorre in orizzontale (${de.scrollWidth}px > ${de.clientWidth}px)` });

    // testi tagliati: elementi con overflow nascosto il cui contenuto è più largo del contenitore
    const seen = new Set<string>();
    for (const el of Array.from(document.querySelectorAll<HTMLElement>('main *, .workout *'))) {
      const cs = getComputedStyle(el);
      if (!el.textContent?.trim() || el.children.length > 2) continue;
      const clipsX = cs.overflowX === 'hidden' || cs.overflowX === 'clip' || cs.textOverflow === 'ellipsis';
      if (clipsX && el.scrollWidth > el.clientWidth + 1) {
        const t = el.textContent.trim().slice(0, 50);
        if (!seen.has(t)) {
          seen.add(t);
          issues.push({ kind: 'testo-tagliato', detail: `«${t}» (${el.scrollWidth}px in ${el.clientWidth}px)` });
        }
      }
      const r = el.getBoundingClientRect();
      if (r.width > 0 && r.right > de.clientWidth + 1 && cs.position !== 'fixed' && !el.closest('.week-strip, .seg')) {
        const t = el.textContent.trim().slice(0, 40);
        if (!seen.has('r' + t)) {
          seen.add('r' + t);
          issues.push({ kind: 'fuori-schermo', detail: `«${t}» esce a destra (${Math.round(r.right)}px > ${de.clientWidth}px)` });
        }
      }
    }

    // barra di navigazione che copre i contenuti: in fondo alla pagina l'ultimo elemento deve stare sopra la barra
    const nav = document.querySelector<HTMLElement>('.tabbar');
    const main = document.querySelector<HTMLElement>('main');
    if (nav && main && getComputedStyle(nav).display !== 'none') {
      window.scrollTo(0, document.documentElement.scrollHeight);
      await new Promise((r) => setTimeout(r, 100));
      const navTop = nav.getBoundingClientRect().top;
      const last = Array.from(main.querySelectorAll<HTMLElement>('*'))
        .filter((e) => e.getBoundingClientRect().height > 0 && !e.closest('details:not([open]) > :not(summary)'))
        .reduce((a, e) => Math.max(a, e.getBoundingClientRect().bottom), 0);
      if (last > navTop + 1) issues.push({ kind: 'barra-copre', detail: `in fondo il contenuto arriva a ${Math.round(last)}px ma la barra inizia a ${Math.round(navTop)}px` });
      window.scrollTo(0, 0);
    }
    return issues;
  });
}

// ---- test esteso -------------------------------------------------------------------------------

interface Fx {
  /** richieste fatte al server simulato */
  requests: string[];
  /** screenshot della schermata (viewport + pagina intera) e controlli di layout */
  shot: (name: string) => Promise<void>;
  /**
   * Apre l'app con lo stato dato. null = utente senza piano personalizzato né server (stato A, primo avvio già
   * completato); 'fresh' = telefono vuoto: parte il primo avvio con le 7 domande.
   */
  open: (state: Record<string, unknown> | null | 'fresh', hash?: string) => Promise<void>;
}

const REPORT = join(SHOTS, 'layout-report.txt');

export const test = base.extend<Fx>({
  requests: async ({}, use) => use([]),
  open: async ({ page, requests }, use) => {
    const errors: string[] = [];
    page.on('pageerror', (e) => errors.push(e.message));
    await page.clock.install({ time: FIXED_NOW });
    await mockServer(page, requests);
    page.on('dialog', (d) => void d.accept());
    await use(async (state, hash = '') => {
      if (state !== 'fresh') await seed(page, state ?? { onboardingDone: true });
      await page.goto(`/${hash ? '#' + hash : ''}`);
    });
    // Ogni errore JS non gestito fa fallire il test.
    expect(errors, 'errori JS (pageerror) nella pagina').toEqual([]);
  },
  shot: async ({ page }, use, info) => {
    await use(async (name: string) => {
      await page.waitForTimeout(300); // animazioni
      await page.screenshot({ path: join(SHOTS, `${name}.png`) });
      await page.screenshot({ path: join(SHOTS, `${name}-full.png`), fullPage: true });
      const issues = await layoutIssues(page);
      for (const i of issues) appendFileSync(REPORT, `${name}\t${i.kind}\t${i.detail}\n`);
      info.annotations.push(...issues.map((i) => ({ type: `layout:${i.kind}`, description: `${name}: ${i.detail}` })));
    });
  },
});

export { expect };
