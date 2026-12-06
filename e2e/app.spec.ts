import { test, expect, PAIRED, WITH_KEY, SHEET, API, SHOTS } from './fixtures';

const nav = (page: import('@playwright/test').Page, label: string) => page.locator('.tabbar').getByRole('button', { name: label });

test.describe('Primo avvio', () => {
  test('senza dati: Today con banner di benvenuto e piano di partenza', async ({ page, open, shot }) => {
    await open(null);
    await expect(page.getByRole('heading', { name: 'Today', level: 1 })).toBeVisible();
    await expect(page.getByText('Meet your coach')).toBeVisible();
    await expect(page.getByText('Push – chest, shoulders, triceps').first()).toBeVisible();
    await expect(page.locator('.tabbar button')).toHaveCount(5);
    await shot('01-primo-avvio');
    // il banner porta al Coach
    await page.getByRole('button', { name: /Meet your coach/ }).click();
    await expect(page.getByRole('heading', { name: 'Coach', level: 1 })).toBeVisible();
  });
});

test.describe('Oggi', () => {
  test('sessione del giorno, obiettivi, mobilità e pasti', async ({ page, open, shot }) => {
    await open(PAIRED);
    await expect(page.getByText('Push – chest, shoulders, triceps').first()).toBeVisible();
    await expect(page.getByRole('button', { name: /Start workout/ })).toBeVisible();
    await expect(page.getByRole('heading', { name: /Daily mobility/ })).toBeVisible();
    await expect(page.getByRole('heading', { name: /Today’s targets/ })).toBeVisible();
    await expect(page.locator('.targets b').first()).toHaveText(/\d+/);
    await expect(page.getByText(/Meals · plan day 1/)).toBeVisible();
    await expect(page.locator('.meal, [class*="meal"]').first()).toBeVisible();
    await shot('02-oggi');
    // spunta la mobilità
    await page.getByRole('button', { name: 'Mobility done' }).click();
    await expect(page.getByRole('button', { name: 'Mobility done' })).toHaveText('✓');
    // la scheda sessione apre Allenamento
    await page.getByText('See all exercises').click();
    await expect(page.getByRole('heading', { name: 'Training', level: 1 })).toBeVisible();
  });
});

test.describe('Allenamento', () => {
  test('scelta del giorno e card esercizio con scheda dal server', async ({ page, open, shot, requests }) => {
    await open(PAIRED, 'train');
    await expect(page.getByRole('heading', { name: 'Training', level: 1 })).toBeVisible();
    await expect(page.getByText('Push – chest, shoulders, triceps').first()).toBeVisible();
    // scelgo martedì
    await page.locator('.week-day', { hasText: 'Tue' }).click();
    await expect(page.getByText('Pull – back & biceps').first()).toBeVisible();
    await shot('03-allenamento-martedi');
    // torno a lunedì e apro la panca
    await page.locator('.week-day', { hasText: 'Mon' }).click();
    await expect(page.getByText('Push – chest, shoulders, triceps').first()).toBeVisible();
    await page.locator('.ex-title', { hasText: 'Barbell bench press' }).click();
    await expect(page.getByText('Set 1')).toBeVisible();
    await expect(page.getByText('Panca piana con bilanciere').or(page.getByText('Posizione di partenza'))).toBeVisible();
    await expect(page.getByText('Glutei staccati dalla panca')).toBeVisible();
    await expect(page.getByText('Muscoli: Petto, Tricipiti, Spalle anteriori')).toBeVisible();
    expect(requests.some((r) => r.startsWith('GET /library/sheet?'))).toBe(true);
    // registra un set
    const row = page.locator('.set-row').first();
    await row.locator('input').nth(0).fill('60');
    await row.locator('input').nth(1).fill('8');
    await row.locator('.check').click();
    await expect(row.locator('.check')).toHaveText('✓');
    await page.locator('.ex-card', { hasText: 'Barbell bench press' }).scrollIntoViewIfNeeded();
    await shot('04-allenamento-card-esercizio');
  });

  test('modalità allenamento: avvio, serie, pausa e completamento', async ({ page, open, shot }) => {
    await open(PAIRED, 'train');
    await page.getByRole('button', { name: '▶ Start workout' }).click();
    // primo passo: riscaldamento a tempo (lead-in)
    await expect(page.locator('.wo-name')).toHaveText('Easy bike or rower');
    await expect(page.getByText('get ready')).toBeVisible();
    await expect(page.getByRole('button', { name: '⏸ Pause' })).toBeVisible();
    await shot('05-workout-timer-lead');
    // il timer parte e scende
    await page.clock.runFor(4_000);
    await expect(page.locator('.ring-label')).not.toHaveText('get ready');
    await page.getByRole('button', { name: '⏸ Pause' }).click();
    await expect(page.locator('.ring-label')).toHaveText('paused');
    await expect(page.getByRole('button', { name: '▶ Resume' })).toBeVisible();
    await page.getByRole('button', { name: '▶ Resume' }).click();
    await expect(page.getByRole('button', { name: '⏸ Pause' })).toBeVisible();
    // salto fino alla panca (serie a ripetizioni)
    for (let n = 0; n < 20 && !(await page.locator('.wo-name').filter({ hasText: 'Barbell bench press' }).count()); n++) {
      await page.getByRole('button', { name: 'Next ▶' }).click();
    }
    await expect(page.locator('.wo-name')).toHaveText('Barbell bench press');
    await expect(page.getByText(/Set 1 of 4/)).toBeVisible();
    await page.locator('.rep-tap').click();
    await page.locator('.rep-tap').click();
    await expect(page.locator('.rep-num')).toHaveText('2');
    await shot('06-workout-ripetizioni');
    await page.getByRole('button', { name: '✓ Set done' }).click();
    await expect(page.getByText('Log set 1')).toBeVisible();
    await page.getByPlaceholder('bodyweight').fill('62.5');
    await shot('07-workout-registra-serie');
    await page.getByRole('button', { name: 'Save & rest' }).click();
    await expect(page.getByText('Breathe & recover')).toBeVisible();
    await shot('08-workout-riposo');
    await page.getByRole('button', { name: 'Skip rest' }).click();
    await expect(page.getByText(/Set 2 of 4/)).toBeVisible();
    // vado alla fine
    for (let n = 0; n < 80 && !(await page.getByText('Workout complete').count()); n++) {
      await page.getByRole('button', { name: 'Next ▶' }).click();
    }
    await expect(page.getByRole('heading', { name: 'Workout complete' })).toBeVisible();
    await expect(page.locator('.wo-summary .targets b').first()).toHaveText(/\d+/);
    await shot('09-workout-completato');
    await page.getByRole('button', { name: 'Done' }).click();
    await expect(page.getByRole('heading', { name: 'Training', level: 1 })).toBeVisible();
    // la serie salvata compare nel diario (peso 62.5)
    const saved = await page.evaluate(() => localStorage.getItem('fitness-coach:v1'));
    expect(saved).toContain('62.5');
  });

  test('timer di una card esercizio (tenuta)', async ({ page, open, shot }) => {
    await open(PAIRED, 'train');
    await page.locator('.ex-title', { hasText: 'Cat-cow' }).first().click();
    const timer = page.locator('.timer').first();
    await expect(timer).toHaveText(/▶ (Hold|Go) 45s/);
    await timer.click();
    await expect(timer).toContainText('⏸');
    await page.clock.runFor(5_000);
    await expect(timer).toContainText(/⏸ 4[0-1]s|⏸ 40s/);
    await shot('10-allenamento-timer-card');
    await page.clock.fastForward(50_000);
    await page.clock.runFor(1_000);
    await expect(timer).toHaveText('↻ Again');
  });

  test('Band pull-aparts: 2 serie da 15 e contatore "0 di 15"', async ({ page, open, shot }) => {
    await open(PAIRED, 'train');
    await page.getByRole('button', { name: '▶ Start workout' }).click();
    const titolo = page.getByRole('heading', { name: 'Band pull-aparts', level: 1 });
    for (let n = 0; n < 40 && !(await titolo.count()); n++) {
      await page.getByRole('button', { name: 'Next ▶' }).click();
    }
    await expect(titolo).toBeVisible();
    await expect(page.getByText('Set 1 of 2').first()).toBeVisible();
    await expect(page.locator('.rep-of')).toHaveText('of 15');
    await shot('s4-pull-aparts');
  });

  test('mobilità giornaliera', async ({ page, open, shot }) => {
    await open(PAIRED, 'train-mobility');
    await expect(page.getByRole('heading', { name: /Daily mobility/ }).first()).toBeVisible();
    await expect(page.getByRole('button', { name: '▶ Start mobility' })).toBeVisible();
    await shot('11-mobilita');
  });
});

test.describe('Alimentazione', () => {
  test('target, giorni a rotazione e totali', async ({ page, open, shot }) => {
    await open(PAIRED, 'eat');
    await expect(page.getByRole('heading', { name: 'Nutrition', level: 1 })).toBeVisible();
    await expect(page.getByText('4-day rotating plan')).toBeVisible();
    await expect(page.getByText(/Day total: \d+ kcal/)).toBeVisible();
    const first = await page.getByText(/Day total/).innerText();
    await shot('12-alimentazione');
    await page.locator('.week-day', { hasText: 'Tomorrow' }).click();
    await expect(page.getByText(/Day total/)).not.toHaveText(first);
    await shot('13-alimentazione-domani');
  });
});

test.describe('Spesa', () => {
  test('spunta elementi, cambia negozio e condividi', async ({ page, open, shot, context }) => {
    await context.grantPermissions(['clipboard-read', 'clipboard-write']);
    await open(PAIRED, 'shop');
    await expect(page.getByRole('heading', { name: 'Shopping', level: 1 })).toBeVisible();
    await expect(page.getByText(/0\/\d+ in the basket/)).toBeVisible();
    const items = page.locator('.shop-name');
    expect(await items.count()).toBeGreaterThan(10);
    await items.nth(0).click();
    await items.nth(1).click();
    await expect(page.getByText(/2\/\d+ in the basket/)).toBeVisible();
    await shot('14-spesa');
    // negozio Waitrose
    await page.getByRole('button', { name: 'Waitrose', exact: true }).click();
    await expect(page.getByText('Whole packs · tap a size to correct it')).toBeVisible();
    await shot('15-spesa-waitrose');
    // condividi (senza navigator.share ricade sulla copia)
    await page.evaluate(() => Object.defineProperty(navigator, 'share', { value: undefined, configurable: true }));
    await page.getByRole('button', { name: 'Share / copy' }).click();
    await expect(page.getByRole('button', { name: 'Copied ✓' })).toBeVisible();
    const text = await page.evaluate(() => navigator.clipboard.readText());
    expect(text).toContain('Shopping list 2026-12-07');
    expect(text).toContain('☐');
  });
});

test.describe('Coach', () => {
  test('senza chiave: spiega come collegarla e porta alle impostazioni', async ({ page, open, shot }) => {
    await open(PAIRED, 'coach');
    await expect(page.getByRole('heading', { name: 'Coach', level: 1 })).toBeVisible();
    await expect(page.getByText('Il coach non è ancora attivo')).toBeVisible();
    await expect(page.locator('main')).not.toContainText(/API|anthropic/i);
    await shot('16-coach-senza-chiave');
    await page.getByRole('button', { name: 'Apri Impostazioni' }).click();
    await expect(page.getByRole('heading', { name: 'Settings', level: 1 })).toBeVisible();
  });

  test('con chiave: chat vuota con pulsanti di partenza', async ({ page, open, shot }) => {
    await open(WITH_KEY, 'coach');
    await expect(page.getByPlaceholder('Message your coach…')).toBeVisible();
    await expect(page.getByRole('button', { name: /Biblioteca/ })).toHaveCount(0); // ora in Impostazioni › Avanzate
    await shot('17-coach-con-chiave');
  });
});

test.describe('Impostazioni', () => {
  test('chiave, unità, porzioni, piano, backup', async ({ page, open, shot }) => {
    await open(PAIRED, 'settings');
    await expect(page.getByRole('heading', { name: 'Settings', level: 1 })).toBeVisible();
    // la chiave sta in Avanzate, chiusa di default
    await expect(page.getByPlaceholder('sk-ant-…')).toBeHidden();
    await page.getByText('Avanzate', { exact: true }).click();
    await expect(page.getByPlaceholder('sk-ant-…')).toBeVisible();
    await page.getByPlaceholder('sk-ant-…').fill('sk-ant-test-123');
    await page.getByRole('button', { name: /Save/ }).first().click();
    await expect(page.getByText(/Key saved/)).toBeVisible();
    await page.getByRole('button', { name: 'lb', exact: true }).click();
    await expect(page.getByRole('button', { name: 'lb', exact: true })).toHaveClass(/sel/);
    await expect(page.getByRole('heading', { name: /Current plan/ })).toBeVisible();
    await expect(page.getByRole('heading', { name: /Backup/ })).toBeVisible();
    await shot('18-impostazioni');
    await page.locator('.app').evaluate((el) => el.scrollIntoView());
    await page.mouse.wheel(0, 2000);
    await shot('19-impostazioni-fondo');
  });
});

test.describe('Biblioteca', () => {
  test('senza server collegato: invita a collegarlo', async ({ page, open, shot }) => {
    await open({ isDefaultPlan: false, nextCheckIn: '2027-01-15' }, 'library');
    await expect(page.getByText('La Biblioteca vive sul server del coach.')).toBeVisible();
    await shot('20-biblioteca-senza-server');
  });

  test('con server: statistiche, ricerca, creator, video e chiavi', async ({ page, open, shot }) => {
    await open(WITH_KEY, 'library');
    await expect(page.getByRole('heading', { name: /Biblioteca/ })).toBeVisible();
    await expect(page.locator('.targets strong').first()).toHaveText('148');
    await expect(page.getByText('Come fare la panca piana')).toBeVisible();
    await expect(page.getByText('Quota Gemini esaurita')).toBeVisible();
    await page.getByPlaceholder('es. stacco rumeno, spalle, proteine').fill('panca');
    await page.getByRole('button', { name: 'Cerca' }).click();
    await expect(page.getByText('Spingi i piedi nel pavimento durante la panca.')).toBeVisible();
    await shot('21-biblioteca');
    await page.getByRole('button', { name: /Creator seguiti/ }).click();
    await expect(page.getByText('Nutrizionista Prova')).toBeVisible();
    await page.getByRole('button', { name: /Chiavi/ }).click();
    await expect(page.getByPlaceholder('Chiave Gemini (AIza…)')).toBeVisible();
    await shot('22-biblioteca-creator-chiavi');
    // aggiungi un video
    await page.getByPlaceholder('https://youtu.be/…').fill('https://youtu.be/xyz');
    await page.getByRole('button', { name: 'Aggiungi' }).click();
    await expect(page.getByText('Aggiunto ✓')).toBeVisible();
  });
});

test.describe('Studio', () => {
  test('istruzioni, avatar ed elenco esercizi', async ({ page, open, shot }) => {
    await open(WITH_KEY, 'studio');
    await expect(page.getByRole('heading', { name: /Studio video/ })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Come si fa' })).toBeVisible();
    await expect(page.getByRole('heading', { name: /Video automatici/ })).toBeVisible();
    await expect(page.getByRole('heading', { name: /Il tuo avatar/ })).toBeVisible();
    await page.getByPlaceholder("Descrizione dell'avatar…").fill('Uomo, 35 anni, atletico');
    await expect(page.getByPlaceholder("Descrizione dell'avatar…")).toHaveValue('Uomo, 35 anni, atletico');
    await shot('23-studio');
    // aperto da link diretto: "Indietro" porta alle Impostazioni
    await page.getByRole('button', { name: 'Indietro' }).click();
    await expect(page.getByRole('heading', { name: 'Settings', level: 1 })).toBeVisible();
  });
});

test('navigazione: le 5 schede della barra portano alla vista giusta', async ({ page, open }) => {
  await open(PAIRED);
  const map: [string, string][] = [['Train', 'Training'], ['Eat', 'Nutrition'], ['Shop', 'Shopping'], ['Coach', 'Coach'], ['Today', 'Today']];
  for (const [tab, h1] of map) {
    await nav(page, tab).click();
    await expect(page.getByRole('heading', { name: h1, level: 1 })).toBeVisible();
  }
  // impostazioni dall'intestazione di Oggi, "Indietro" riporta a Oggi
  await page.getByRole('button', { name: 'Impostazioni', exact: true }).click();
  await expect(page.getByRole('heading', { name: 'Settings', level: 1 })).toBeVisible();
  await page.getByRole('button', { name: 'Indietro' }).click();
  await expect(page.getByRole('heading', { name: 'Today', level: 1 })).toBeVisible();
  void SHEET;
  void API;
});

// ---- Bug reali trovati (vedi docs/azienda/audit-qa.md): test.fixme finché non sono corretti ----------

test('il riepilogo allenamento conta le serie previste, non quelle fatte, e scrive "1 minuto"', async ({ page, open }) => {
  await open(PAIRED, 'train');
  await page.getByRole('button', { name: '▶ Start workout' }).click();
  for (let n = 0; n < 80 && !(await page.getByText('Workout complete').count()); n++) {
    await page.getByRole('button', { name: 'Next ▶' }).click();
  }
  await page.screenshot({ path: `${SHOTS}/s4-riepilogo.png` });
  // nessuna serie è stata fatta: dovrebbe dire 0 serie e "1 minuto"
  await expect(page.locator('.wo-summary .targets div').nth(2).locator('b')).toHaveText('0');
  await expect(page.locator('.wo-summary .targets div').first().locator('span')).toHaveText('minuto');
});

test('Impostazioni › Avanzate porta a Biblioteca e Studio, con "Indietro" e nessuna sovrapposizione', async ({ page, open, shot }) => {
  await open(WITH_KEY);
  await expect(page.locator('.gear')).toHaveCount(0);
  await page.getByRole('button', { name: 'Impostazioni', exact: true }).click();
  await page.getByText('Avanzate', { exact: true }).click();
  await page.getByRole('button', { name: /Biblioteca/ }).click();
  await expect(page.getByRole('heading', { name: /Biblioteca/, level: 1 })).toBeVisible();
  await page.getByRole('button', { name: 'Indietro' }).click();
  await expect(page.getByPlaceholder('sk-ant-…')).toBeVisible(); // Avanzate resta aperta
  await page.getByRole('button', { name: /Studio video/ }).click();
  await expect(page.getByRole('heading', { name: /Studio video/, level: 1 })).toBeVisible();
  // la barra in alto non copre nulla: il titolo sta sotto la barra
  const bar = (await page.locator('.topbar').boundingBox())!;
  const h1 = (await page.getByRole('heading', { level: 1 }).boundingBox())!;
  expect(h1.y).toBeGreaterThanOrEqual(bar.y + bar.height);
  await page.getByRole('button', { name: 'Indietro' }).click();
  await expect(page.getByRole('heading', { name: 'Settings', level: 1 })).toBeVisible();
  await page.getByRole('button', { name: 'Indietro' }).click();
  await expect(page.getByRole('heading', { name: 'Today', level: 1 })).toBeVisible();
  await shot('24-oggi-intestazione');
});

test('nessun testo tecnico per l’utente normale (Oggi, Coach, Impostazioni senza Avanzate)', async ({ page, open }) => {
  await open(PAIRED);
  for (const hash of ['today', 'coach', 'settings']) {
    await page.evaluate((h) => (location.hash = h), hash);
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
    const text = await page.locator('main').innerText();
    expect(text, `testo tecnico in ${hash}`).not.toMatch(/\bAPI\b|server|prompt|modello|sk-ant/i);
  }
});

test('giorno di riposo: presentato come un successo, senza "Start workout" né contatori', async ({ page, open, shot }) => {
  await page.clock.setSystemTime(new Date('2026-12-13T09:00:00')); // domenica
  await open(PAIRED);
  await expect(page.getByRole('heading', { name: 'Oggi recuperi' })).toBeVisible();
  await expect(page.getByRole('button', { name: /Start/ }).filter({ hasText: 'workout' })).toHaveCount(0);
  await expect(page.locator('main')).not.toContainText(/\d+\/\d+ done/);
  await expect(page.locator('main .session-card')).toHaveCount(0);
  await shot('25-oggi-riposo');
  await page.getByRole('button', { name: /camminata e allungamenti/ }).click();
  await expect(page.getByRole('button', { name: /Recupero guidato/ })).toBeVisible();
  await expect(page.getByRole('button', { name: '▶ Start workout' })).toHaveCount(0);
});
