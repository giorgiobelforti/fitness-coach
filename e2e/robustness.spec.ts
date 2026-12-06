// Rete di sicurezza (S1): risposte del server vuote o malformate non devono rompere nessuna schermata,
// e un errore imprevisto mostra "Qualcosa è andato storto" con Riprova / Torna a Oggi.
import type { Page } from '@playwright/test';
import { test, expect, API, PAIRED, WITH_KEY } from './fixtures';

const CRASH = 'Qualcosa è andato storto';

/** Risposte malformate: corpo non JSON, null, lista, oggetto vuoto, campi del tipo sbagliato. */
const VARIANTS: Record<string, (path: string) => unknown> = {
  'corpo non JSON': () => '<html>502 Bad Gateway</html>',
  null: () => null,
  lista: () => [],
  'oggetto vuoto': () => ({}),
  'tipi sbagliati': (path) => {
    if (path === '/library/sheet')
      return { sheet: { name: 'Panca piana con bilanciere', aliases: 'x', muscles: [1, null], steps: null, mistakes: 'boh', notes: [{}], sources: [{ url: 5 }], demo: { url: 'x' } } };
    if (path === '/library/frames') return { frames: [{ idx: 'a' }, null, 'x'] };
    if (path === '/library/sheets') return { frames: null, videos: 'x' };
    if (path === '/library/videojobs') return { jobs: [{ stage: 3 }, null] };
    if (path === '/library/photos') return { count: 'tre' };
    if (path === '/library') return { stats: null, sources: [{ id: 's1', areas: 'x' }, 7], items: [{ id: 'v1', status: 'boh' }], keys: 'x' };
    if (path.startsWith('/jobs/')) return { status: 42 };
    return { tips: 'x' };
  },
};

async function malformed(page: Page, make: (path: string) => unknown, seen: string[]) {
  await page.route(`${API}/**`, async (route) => {
    const req = route.request();
    const path = new URL(req.url()).pathname;
    const isData = path.startsWith('/library') || path.startsWith('/jobs/');
    if (req.method() !== 'GET' || !isData) return route.fallback();
    seen.push(path);
    const body = make(path);
    await route.fulfill({
      status: 200,
      headers: { 'access-control-allow-origin': '*', 'content-type': typeof body === 'string' ? 'text/html' : 'application/json' },
      body: typeof body === 'string' ? body : JSON.stringify(body),
    });
  });
}

for (const [name, make] of Object.entries(VARIANTS)) {
  test(`risposte malformate (${name}): nessuna schermata si rompe`, async ({ page, open }) => {
    const seen: string[] = [];
    await malformed(page, make, seen);
    // un job del coach in sospeso: anche /jobs/:id riceve la risposta malformata
    await open({ ...WITH_KEY, pendingJob: { id: 'job-1', kind: 'reply', startedAt: '2026-12-07T08:59:00.000Z' } }, 'train');

    // Allenamento: scheda della panca (sheet, frames, indice dei video)
    await expect(page.getByRole('heading', { name: 'Allenamento', level: 1 })).toBeVisible();
    await page.locator('.ex-title', { hasText: 'Panca piana con bilanciere' }).click();
    await expect(page.getByText('Serie 1', { exact: true })).toBeVisible();
    await expect(page.getByText(CRASH)).toHaveCount(0);

    // Modalità allenamento fino alla panca
    await page.getByRole('button', { name: '▶ Inizia allenamento' }).click();
    for (let n = 0; n < 20 && !(await page.locator('.wo-name').filter({ hasText: 'Panca piana con bilanciere' }).count()); n++) {
      await page.getByRole('button', { name: 'Avanti ▶' }).click();
    }
    await expect(page.locator('.wo-name')).toHaveText('Panca piana con bilanciere');
    await expect(page.getByText(CRASH)).toHaveCount(0);
    await page.locator('.workout').getByRole('button').first().click(); // esci
    await expect(page.getByRole('heading', { name: 'Allenamento', level: 1 })).toBeVisible();

    // Biblioteca e Studio (library, videojobs, photos, sheets)
    await page.goto('/#library');
    await expect(page.getByRole('heading', { name: /Biblioteca/ })).toBeVisible();
    await page.goto('/#studio');
    await expect(page.getByRole('heading', { name: /Studio video/ })).toBeVisible();
    await page.waitForTimeout(300);
    await expect(page.getByText(CRASH)).toHaveCount(0);

    for (const p of ['/library/sheet', '/library/frames', '/library/sheets', '/library', '/library/videojobs']) expect(seen, `chiamata ${p}`).toContain(p);
    expect(seen.some((p) => p.startsWith('/jobs/'))).toBe(true);
  });
}

test('errore imprevisto: "Qualcosa è andato storto", Riprova e Torna a Oggi', async ({ page, open, shot }) => {
  // stato rovinato sul telefono: l'allenamento attivo non ha più la sua sorgente
  await open({ ...PAIRED, activeWorkout: { source: null, date: '2026-12-07', stepIdx: 0, startedAt: 0 } });
  await expect(page.getByRole('heading', { name: CRASH })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Riprova' })).toBeVisible();
  await shot('30-errore-generico');
  // Riprova: l'errore si ripete, il messaggio resta (niente schermo bianco)
  await page.getByRole('button', { name: 'Riprova' }).click();
  await expect(page.getByRole('heading', { name: CRASH })).toBeVisible();
  // Torna a Oggi: esce dall'allenamento rovinato e l'app funziona
  await page.getByRole('button', { name: 'Torna a Oggi' }).click();
  await expect(page.getByRole('heading', { name: 'Oggi', level: 1 })).toBeVisible();
  await expect(page.locator('.tabbar button')).toHaveCount(5);
  const saved = await page.evaluate(() => JSON.parse(localStorage.getItem('fitness-coach:v1') ?? '{}').activeWorkout);
  expect(saved).toBeNull();
});
