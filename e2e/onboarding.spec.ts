// Primo avvio: 8 domande (con lo screening di salute) → "Il tuo piano" (allenamento + pasti + spesa) in ≤ 11 tocchi.
// Due profili diversi devono dare piani davvero diversi; senza server si usa il piano costruito sul telefono.
import type { Page } from '@playwright/test';
import { API, PAIRED, expect, test } from './fixtures';
import { buildLocalPlan } from '../src/onboarding/localPlan';
import type { Answers } from '../src/onboarding/answers';

const cors = { 'access-control-allow-origin': '*', 'access-control-allow-headers': '*' };

/** Telefono nuovo ma con il codice dell'app (l'unico utente di oggi): il server può rifinire il piano. */
const FRESH_PAIRED = { onboardingDone: false, serverToken: 'test-token' };

/**
 * Il server simulato risponde (dopo `delayMs`, come il modello vero) con un piano costruito dalle risposte ricevute,
 * con "(coach)" nel titolo del primo allenamento per riconoscerlo. Senza codice dell'app risponde 401, come in produzione.
 */
async function serverPlan(page: Page, received: Answers[], delayMs = 0) {
  await page.route(`${API}/onboarding/plan`, async (route) => {
    if (route.request().method() === 'OPTIONS') return route.fulfill({ status: 204, headers: cors });
    if (route.request().headers()['authorization'] !== 'Bearer test-token') return route.fulfill({ status: 401, headers: cors, body: '{"error":"unauthorized"}' });
    const { answers } = route.request().postDataJSON() as { answers: Answers };
    received.push(answers);
    const base = buildLocalPlan(answers);
    const first = base.week.findIndex((d) => d.type === 'gym');
    const plan = { ...base, title: 'Piano del coach', week: base.week.map((d, i) => (i === first ? { ...d, title: `${d.title} (coach)` } : d)) };
    if (delayMs) await new Promise((r) => setTimeout(r, delayMs));
    await route.fulfill({ status: 200, headers: { ...cors, 'content-type': 'application/json' }, body: JSON.stringify({ plan, meta: { costUsd: 0.07 } }) }).catch(() => {});
  });
}

/** Tocca e conta. */
function tapper(page: Page) {
  const c = { n: 0 };
  const tap = async (name: string | RegExp) => {
    c.n++;
    await page.getByRole('button', { name, exact: typeof name === 'string' }).first().click();
  };
  return { tap, count: () => c.n };
}

const rows = (page: Page) => page.locator('.ob-week li:not(.rest) .ob-wd').allTextContents();

test('profilo A (massa, palestra, 4 giorni) e profilo B (dimagrire, corpo libero, vegana, ginocchia): piani diversi in ≤ 11 tocchi', async ({ page, open, shot }) => {
  const received: Answers[] = [];
  await open(FRESH_PAIRED);
  await serverPlan(page, received);

  // ---- profilo A ----
  let { tap, count } = tapper(page);
  await expect(page.getByRole('heading', { name: 'Il tuo coach per allenamento, pasti e spesa' })).toBeVisible();
  await shot('ob-00-benvenuto');
  await tap('Iniziamo');
  await expect(page.getByText('Domanda 1 di 8')).toBeVisible();
  await shot('ob-01-obiettivo');
  await tap(/^Mettere muscoli/);
  await tap(/^Da meno di un anno/);
  await tap('4');
  await shot('ob-03-settimana');
  await tap('60 min');
  await tap(/^Palestra completa/);
  await shot('ob-05-limiti');
  await tap('Nessun limite');
  await shot('ob-06-salute');
  await tap('Nessuno di questi');
  await shot('ob-06b-corpo');
  await tap('Uomo');
  await shot('ob-07-cibo');
  await tap('Mangio di tutto');
  await expect(page.getByRole('heading', { name: 'Il tuo piano' })).toBeVisible();
  expect(count()).toBeLessThanOrEqual(11);
  await shot('ob-08-piano-A');

  const stats = page.locator('.ob-stats');
  await expect(stats).toContainText('4allenamenti da 60 min');
  await expect(stats).toContainText('da 60 min');
  await expect(stats).toContainText(/2\.?550/);
  await expect(stats).toContainText('126');
  expect(await rows(page)).toEqual(['Lun', 'Mar', 'Gio', 'Ven']);
  await expect(page.locator('.ob-week')).toContainText('Panca piana con bilanciere');
  await expect(page.locator('.ob-meals')).toContainText('Porridge proteico con frutti di bosco');
  await expect(page.getByText(/prodotti per 4 giorni/)).toBeVisible();
  await expect(page.getByText('✓ Piano rifinito dal coach')).toBeVisible(); // è quello del server
  await expect(page.getByText(/Piano preparato sul telefono/)).toHaveCount(0);
  expect(received[0]).toMatchObject({ goal: 'muscle', level: 'novice', days: 4, minutes: 60, equipment: 'gym', limits: [], sex: 'm', diet: 'omnivore', avoid: [], health: [] });
  const weekA = await page.locator('.ob-week').innerText();

  // ---- profilo B: "Cambia le risposte" riparte dalla prima domanda ----
  await page.getByRole('button', { name: 'Cambia le risposte' }).click();
  ({ tap, count } = tapper(page));
  await page.reload(); // telefono nuovo: niente risposte precedenti
  await tap('Iniziamo');
  await tap(/^Perdere grasso/);
  await tap(/^Sono all’inizio/);
  await tap('2');
  await tap('30 min');
  await tap(/^Corpo libero/);
  await tap(/^Ginocchia/);
  await tap('Continua');
  await tap('Nessuno di questi');
  await tap('Donna');
  await tap('Vegano');
  await expect(page.getByRole('heading', { name: 'Il tuo piano' })).toBeVisible();
  expect(count()).toBeLessThanOrEqual(11);
  await shot('ob-09-piano-B');

  await expect(stats).toContainText('2allenamenti da 30 min');
  await expect(stats).toContainText('da 30 min');
  await expect(stats).toContainText(/1\.?600/);
  await expect(stats).toContainText('140');
  expect(await rows(page)).toEqual(['Lun', 'Gio']);
  const weekB = await page.locator('.ob-week').innerText();
  expect(weekB).not.toContain('Panca piana');
  expect(weekB).not.toMatch(/affond|bulgar|squat a corpo libero/i); // ginocchia: niente squat profondo né affondi…
  expect(weekB).toContain('Box squat su panca alta'); // …ma i quadricipiti restano, con una variante tollerata (C1)
  expect(weekB).toContain('Piegamenti');
  expect(weekB).not.toBe(weekA);
  const mealsB = await page.locator('.ob-meals').innerText();
  expect(mealsB).not.toMatch(/pollo|salmone|uova|yogurt greco|latte\b/i);
  expect(received[1]).toMatchObject({ goal: 'fat_loss', level: 'beginner', days: 2, minutes: 30, equipment: 'bodyweight', limits: ['knees'], sex: 'f', diet: 'vegan' });

  // ---- "Va bene": si arriva su Oggi con il nuovo piano (lunedì = primo allenamento) ----
  await page.getByRole('button', { name: 'Va bene, iniziamo' }).click();
  await expect(page.locator('nav.tabbar')).toBeVisible();
  await expect(page.locator('main')).toContainText('Total body A');
  await page.reload();
  await expect(page.locator('nav.tabbar')).toBeVisible(); // il primo avvio non torna
  await page.locator('nav.tabbar').getByRole('button', { name: 'Pasti' }).click();
  await expect(page.locator('main')).toContainText(/1\.?600/);
});

test('senza server (rete assente): piano costruito sul telefono, mai una schermata vuota', async ({ page, open, shot }) => {
  await open(FRESH_PAIRED);
  await page.route(`${API}/onboarding/plan`, (route) => route.abort('internetdisconnected'));
  const { tap, count } = tapper(page);
  await tap('Iniziamo');
  await tap(/^Ricomposizione/);
  await tap(/^Da più di un anno/);
  await tap('5');
  await tap('75 min');
  await tap(/^Manubri a casa/);
  await tap(/^Schiena/);
  await tap('Continua');
  await tap('Nessuno di questi');
  await tap('Uomo');
  await tap('Vegetariano');
  await expect(page.getByRole('heading', { name: 'Il tuo piano' })).toBeVisible();
  expect(count()).toBeLessThanOrEqual(11);
  await expect(page.getByText(/Piano preparato sul telefono/)).toBeVisible();
  await expect(page.locator('.ob-stats')).toContainText('5allenamenti');
  expect(await rows(page)).toEqual(['Lun', 'Mar', 'Mer', 'Ven', 'Sab']);
  const week = await page.locator('.ob-week').innerText();
  expect(week).not.toMatch(/Stacco da terra|bilanciere/i); // schiena + manubri a casa
  await shot('ob-10-piano-senza-server');
  await page.getByRole('button', { name: 'Va bene, iniziamo' }).click();
  await expect(page.locator('main')).toContainText('Parte alta A');
});

test('server con piano non valido (vegano con il pollo): si usa il piano del telefono', async ({ page, open }) => {
  await open(FRESH_PAIRED);
  await page.route(`${API}/onboarding/plan`, async (route) => {
    const { answers } = route.request().postDataJSON() as { answers: Answers };
    const plan = buildLocalPlan({ ...answers, diet: 'omnivore' }); // contiene carne e pesce
    await route.fulfill({ status: 200, headers: { ...cors, 'content-type': 'application/json' }, body: JSON.stringify({ plan }) });
  });
  const { tap } = tapper(page);
  for (const b of ['Iniziamo', /^Stare in forma/, /^Sono all’inizio/, '3', '45 min', /^Corpo libero/, 'Nessun limite', 'Nessuno di questi', 'Donna', 'Vegano'] as const) await tap(b);
  await expect(page.getByText(/Piano preparato sul telefono/)).toBeVisible();
  expect(await page.locator('.ob-meals').innerText()).not.toMatch(/pollo|salmone|uova/i);
});

test('utente esistente: niente primo avvio all’improvviso; "Rifai il piano" nelle Impostazioni, con Annulla', async ({ page, open, shot }) => {
  await open(PAIRED);
  await expect(page.locator('nav.tabbar')).toBeVisible();
  await expect(page.getByRole('button', { name: 'Iniziamo' })).toHaveCount(0);
  await page.goto('/#settings');
  await page.getByRole('button', { name: 'Rifai il piano' }).click();
  await expect(page.getByRole('button', { name: 'Iniziamo' })).toBeVisible();
  await shot('ob-11-rifai');
  await page.getByRole('button', { name: 'Annulla' }).click();
  await expect(page.locator('nav.tabbar')).toBeVisible();
});

test('velocità: il piano del telefono appare subito, quello del coach lo sostituisce quando arriva', async ({ page, open, shot }) => {
  const received: Answers[] = [];
  await open(FRESH_PAIRED);
  await serverPlan(page, received, 5000); // il modello vero impiega ~58 s: qui 5 s
  const { tap } = tapper(page);
  for (const b of ['Iniziamo', /^Mettere muscoli/, /^Da meno di un anno/, '4', '60 min', /^Palestra completa/, 'Nessun limite', 'Nessuno di questi', 'Uomo'] as const) await tap(b);
  const t0 = Date.now();
  await tap('Mangio di tutto');
  await expect(page.getByRole('heading', { name: 'Il tuo piano' })).toBeVisible();
  const visibleMs = Date.now() - t0;
  await expect(page.getByRole('status').filter({ hasText: 'Il coach sta rifinendo il tuo piano…' })).toBeVisible();
  await expect(page.locator('.ob-week')).not.toContainText('(coach)');
  await expect(page.getByText(/Piano preparato sul telefono/)).toHaveCount(0); // niente messaggio "di riserva" mentre rifinisce
  await shot('ob-12-piano-in-rifinitura');
  await expect(page.getByText('✓ Piano rifinito dal coach')).toBeVisible({ timeout: 15_000 });
  const refinedMs = Date.now() - t0;
  await expect(page.locator('.ob-week')).toContainText('(coach)');
  await expect(page.getByText('Il coach sta rifinendo il tuo piano…')).toHaveCount(0);
  await shot('ob-13-piano-rifinito');
  console.log(`primo avvio: piano visibile dopo ${visibleMs} ms, rifinito dopo ${refinedMs} ms (server simulato a 5000 ms)`);
  expect(visibleMs).toBeLessThan(3000); // prima: quanto il server (58 s in produzione)
  expect(refinedMs).toBeGreaterThanOrEqual(4500);
  expect(received).toHaveLength(1);
});

test('"Va bene" prima della rifinitura: si parte col piano del telefono e il piano del coach lo sostituisce appena arriva', async ({ page, open }) => {
  await open(FRESH_PAIRED);
  await serverPlan(page, [], 3000);
  const { tap } = tapper(page);
  for (const b of ['Iniziamo', /^Mettere muscoli/, /^Da meno di un anno/, '4', '60 min', /^Palestra completa/, 'Nessun limite', 'Nessuno di questi', 'Uomo', 'Mangio di tutto'] as const) await tap(b);
  await expect(page.getByText('Il coach sta rifinendo il tuo piano…')).toBeVisible();
  await page.getByRole('button', { name: 'Va bene, iniziamo' }).click();
  await expect(page.locator('nav.tabbar')).toBeVisible();
  await expect(page.locator('main')).not.toContainText('(coach)');
  await expect(page.locator('main')).toContainText('(coach)', { timeout: 15_000 }); // lunedì = primo allenamento
  await page.reload();
  await expect(page.locator('main')).toContainText('(coach)'); // salvato
});

test('senza il codice dell’app il server non viene chiamato (la rotta spende con la chiave): piano del telefono subito', async ({ page, open, requests }) => {
  await open('fresh');
  const { tap } = tapper(page);
  for (const b of ['Iniziamo', /^Stare in forma/, /^Sono all’inizio/, '3', '45 min', /^Corpo libero/, 'Nessun limite', 'Nessuno di questi', 'Donna', 'Mangio di tutto'] as const) await tap(b);
  await expect(page.getByRole('heading', { name: 'Il tuo piano' })).toBeVisible();
  await expect(page.getByText(/Piano preparato sul telefono/)).toBeVisible();
  await expect(page.getByText('Il coach sta rifinendo il tuo piano…')).toHaveCount(0);
  expect(requests.filter((r) => r.includes('/onboarding/plan'))).toEqual([]);
});

test('screening di salute con un sì (disturbo alimentare): piano senza numeri, messaggio gentile e a chi rivolgersi', async ({ page, open, shot }) => {
  await open('fresh');
  const { tap } = tapper(page);
  for (const b of ['Iniziamo', /^Perdere grasso/, /^Da meno di un anno/, '3', '45 min', /^Manubri a casa/, 'Nessun limite'] as const) await tap(b);
  await expect(page.getByRole('heading', { name: 'Qualcosa da sapere sulla tua salute?' })).toBeVisible();
  await tap(/^Disturbo alimentare/);
  await expect(page.getByRole('button', { name: 'Continua' })).toBeVisible();
  await shot('ob-14-salute-si');
  await tap('Continua');
  await tap('Donna');
  await tap('Mangio di tutto');
  await expect(page.getByRole('heading', { name: 'Il tuo piano' })).toBeVisible();
  const care = page.locator('.ob-care');
  await expect(care).toContainText('Prima di iniziare');
  await expect(care).toContainText('dietista');
  await expect(care).toContainText('Beat');
  await expect(page.locator('.ob-stats')).not.toContainText('kcal');
  await expect(page.locator('.ob-meals')).not.toContainText('kcal');
  await shot('ob-15-piano-salute');
});

test('16 anni con "perdere grasso": calorie di mantenimento e invito al medico', async ({ page, open, shot }) => {
  await open('fresh');
  const { tap } = tapper(page);
  for (const b of ['Iniziamo', /^Perdere grasso/, /^Sono all’inizio/, '3', '45 min', /^Corpo libero/, 'Nessun limite', 'Nessuno di questi'] as const) await tap(b);
  const less = page.getByRole('button', { name: 'Età: Meno' });
  for (let i = 0; i < 16; i++) await less.click();
  await expect(page.locator('.ob-slider').first()).toContainText('16 anni');
  await tap('Donna');
  await tap('Mangio di tutto');
  await expect(page.locator('.ob-care')).toContainText('Sotto i 18 anni');
  // donna 16 anni, 170 cm, 70 kg, 3 giorni: mantenimento 2200 kcal (con il deficit sarebbero 1750)
  await expect(page.locator('.ob-stats')).toContainText(/2\.?200/);
  await shot('ob-16-piano-16-anni');
});
