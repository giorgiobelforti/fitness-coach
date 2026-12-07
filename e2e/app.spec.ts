import { test, expect, PAIRED, WITH_KEY, SHEET, API, SHOTS } from './fixtures';

const nav = (page: import('@playwright/test').Page, label: string) => page.locator('.tabbar').getByRole('button', { name: label });

test.describe('Primo avvio', () => {
  test('senza dati: Oggi con banner di benvenuto e piano di partenza', async ({ page, open, shot }) => {
    await open(null);
    await expect(page.getByRole('heading', { name: 'Oggi', level: 1 })).toBeVisible();
    await expect(page.getByText('Conosci il tuo coach')).toBeVisible();
    await expect(page.getByText('Spinta – petto, spalle, tricipiti').first()).toBeVisible();
    await expect(page.locator('.tabbar button')).toHaveCount(5);
    await shot('01-primo-avvio');
    // il banner porta al Coach
    await page.getByRole('button', { name: /Conosci il tuo coach/ }).click();
    await expect(page.getByRole('heading', { name: 'Coach', level: 1 })).toBeVisible();
  });
});

test.describe('Oggi', () => {
  test('sessione del giorno, obiettivi, mobilità e pasti', async ({ page, open, shot }) => {
    await open(PAIRED);
    await expect(page.getByText('Spinta – petto, spalle, tricipiti').first()).toBeVisible();
    await expect(page.getByRole('button', { name: /Inizia allenamento/ })).toBeVisible();
    await expect(page.getByRole('heading', { name: /Mobilità quotidiana/ })).toBeVisible();
    await expect(page.getByRole('heading', { name: /Obiettivi di oggi/ })).toBeVisible();
    await expect(page.locator('.targets b').first()).toHaveText(/\d+/);
    await expect(page.getByText(/Pasti · giorno 1 del piano/)).toBeVisible();
    await expect(page.locator('.meal, [class*="meal"]').first()).toBeVisible();
    await shot('02-oggi');
    // spunta la mobilità
    await page.getByRole('button', { name: 'Mobilità fatta' }).click();
    await expect(page.getByRole('button', { name: 'Mobilità fatta' })).toHaveText('✓');
    // la scheda sessione apre Allenamento
    await page.getByText('Vedi tutti gli esercizi').click();
    await expect(page.getByRole('heading', { name: 'Allenamento', level: 1 })).toBeVisible();
  });
});

test.describe('Allenamento', () => {
  test('scelta del giorno e card esercizio con scheda dal server', async ({ page, open, shot, requests }) => {
    await open(PAIRED, 'train');
    await expect(page.getByRole('heading', { name: 'Allenamento', level: 1 })).toBeVisible();
    await expect(page.getByText('Spinta – petto, spalle, tricipiti').first()).toBeVisible();
    // scelgo martedì
    await page.locator('.week-day', { hasText: 'Mar' }).click();
    await expect(page.getByText('Tirata – schiena e bicipiti').first()).toBeVisible();
    await shot('03-allenamento-martedi');
    // torno a lunedì e apro la panca
    await page.locator('.week-day', { hasText: 'Lun' }).click();
    await expect(page.getByText('Spinta – petto, spalle, tricipiti').first()).toBeVisible();
    await page.locator('.ex-title', { hasText: 'Panca piana con bilanciere' }).click();
    await expect(page.getByText('Serie 1', { exact: true })).toBeVisible();
    await expect(page.getByText('Posizione di partenza')).toBeVisible();
    await expect(page.getByText('Glutei staccati dalla panca')).toBeVisible();
    await expect(page.getByText('Muscoli: Petto, Tricipiti, Spalle anteriori')).toBeVisible();
    expect(requests.some((r) => r.startsWith('GET /library/sheet?'))).toBe(true);
    // registra un set
    const row = page.locator('.set-row').first();
    await row.locator('input').nth(0).fill('60');
    await row.locator('input').nth(1).fill('8');
    await row.locator('.check').click();
    await expect(row.locator('.check')).toHaveText('✓');
    await page.locator('.ex-card', { hasText: 'Panca piana con bilanciere' }).scrollIntoViewIfNeeded();
    await shot('04-allenamento-card-esercizio');
  });

  test('modalità allenamento: avvio, serie, pausa e completamento', async ({ page, open, shot }) => {
    await open(PAIRED, 'train');
    await page.getByRole('button', { name: '▶ Inizia allenamento' }).click();
    // primo passo: riscaldamento a tempo (lead-in)
    await expect(page.locator('.wo-name')).toHaveText('Cyclette o vogatore leggero');
    await expect(page.getByText('preparati')).toBeVisible();
    await expect(page.getByRole('button', { name: '⏸ Pausa' })).toBeVisible();
    await shot('05-workout-timer-lead');
    // il timer parte e scende
    await page.clock.runFor(4_000);
    await expect(page.locator('.ring-label')).not.toHaveText('preparati');
    await page.getByRole('button', { name: '⏸ Pausa' }).click();
    await expect(page.locator('.ring-label')).toHaveText('in pausa');
    await expect(page.getByRole('button', { name: '▶ Riprendi' })).toBeVisible();
    await page.getByRole('button', { name: '▶ Riprendi' }).click();
    await expect(page.getByRole('button', { name: '⏸ Pausa' })).toBeVisible();
    // salto fino alla panca (serie a ripetizioni)
    for (let n = 0; n < 20 && !(await page.locator('.wo-name').filter({ hasText: 'Panca piana con bilanciere' }).count()); n++) {
      await page.getByRole('button', { name: 'Avanti ▶' }).click();
    }
    await expect(page.locator('.wo-name')).toHaveText('Panca piana con bilanciere');
    await expect(page.getByText(/Serie 1 di 4/)).toBeVisible();
    await expect(page.locator('.rep-tap')).toHaveCount(0); // niente conteggio a tocchi
    await expect(page.locator('.stepper-num')).toHaveText('8'); // ripetizioni già pronte (obiettivo)
    await page.getByRole('button', { name: 'Una ripetizione in meno' }).click();
    await page.getByRole('button', { name: 'Una ripetizione in meno' }).click();
    await expect(page.locator('.stepper-num')).toHaveText('6');
    await shot('06-workout-ripetizioni');
    await page.getByLabel('Peso (kg)').fill('62.5');
    await shot('07-workout-registra-serie');
    await page.getByRole('button', { name: '✓ Serie fatta' }).click();
    await expect(page.getByText('Respira e recupera')).toBeVisible(); // il recupero parte da solo
    await expect(page.locator('.wo-saved')).toContainText('Serie 1: 62,5 kg × 6');
    await shot('08-workout-riposo');
    await page.getByRole('button', { name: 'Salta il recupero' }).click();
    await expect(page.getByText(/Serie 2 di 4/)).toBeVisible();
    // il peso della serie prima è già nel campo
    await expect(page.getByLabel('Peso (kg)')).toHaveValue('62.5');
    // vado alla fine
    for (let n = 0; n < 80 && !(await page.getByText('Allenamento completato').count()); n++) {
      await page.getByRole('button', { name: 'Avanti ▶' }).click();
    }
    await expect(page.getByRole('heading', { name: 'Allenamento completato' })).toBeVisible();
    await expect(page.locator('.wo-summary .targets b').first()).toHaveText(/\d+/);
    await shot('09-workout-completato');
    await page.getByRole('button', { name: 'Fatto', exact: true }).click();
    await expect(page.getByRole('heading', { name: 'Allenamento', level: 1 })).toBeVisible();
    // la serie salvata compare nel diario (peso 62.5)
    const saved = await page.evaluate(() => localStorage.getItem('fitness-coach:v1'));
    expect(saved).toContain('62.5');
  });

  test('timer di una card esercizio (tenuta)', async ({ page, open, shot }) => {
    await open(PAIRED, 'train');
    await page.locator('.ex-title', { hasText: 'Gatto-mucca' }).first().click();
    const timer = page.locator('.timer').first();
    await expect(timer).toHaveText(/▶ (Tieni|Via) 45 s/);
    await timer.click();
    await expect(timer).toContainText('⏸');
    await page.clock.runFor(5_000);
    await expect(timer).toContainText(/⏸ 4[0-1] s/);
    await shot('10-allenamento-timer-card');
    await page.clock.fastForward(50_000);
    await page.clock.runFor(1_000);
    await expect(timer).toHaveText('↻ Di nuovo');
  });

  test('Aperture con elastico (band pull-aparts): 2 serie da 15 e obiettivo 15 ripetizioni', async ({ page, open, shot }) => {
    await open(PAIRED, 'train');
    await page.getByRole('button', { name: '▶ Inizia allenamento' }).click();
    const titolo = page.getByRole('heading', { name: 'Aperture con elastico', level: 1 });
    for (let n = 0; n < 40 && !(await titolo.count()); n++) {
      await page.getByRole('button', { name: 'Avanti ▶' }).click();
    }
    await expect(titolo).toBeVisible();
    await expect(page.getByText('Serie 1 di 2').first()).toBeVisible();
    await expect(page.locator('.wo-target')).toContainText('15 ripetizioni');
    await expect(page.locator('.stepper-num')).toHaveText('15');
    await shot('s4-pull-aparts');
  });

  test('mobilità giornaliera', async ({ page, open, shot }) => {
    await open(PAIRED, 'train-mobility');
    await expect(page.getByRole('heading', { name: /Mobilità quotidiana/ }).first()).toBeVisible();
    await expect(page.getByRole('button', { name: '▶ Inizia mobilità' })).toBeVisible();
    await shot('11-mobilita');
  });
});

test.describe('Alimentazione', () => {
  test('target, giorni a rotazione e totali', async ({ page, open, shot }) => {
    await open(PAIRED, 'eat');
    await expect(page.getByRole('heading', { name: 'Alimentazione', level: 1 })).toBeVisible();
    await expect(page.getByText('Piano pasti a rotazione di 4 giorni')).toBeVisible();
    await expect(page.getByText(/Totale del giorno: \d+ kcal/)).toBeVisible();
    const first = await page.getByText(/Totale del giorno/).innerText();
    await shot('12-alimentazione');
    await page.locator('.week-day', { hasText: 'Domani' }).click();
    await expect(page.getByText(/Totale del giorno/)).not.toHaveText(first);
    await shot('13-alimentazione-domani');
  });
});

test.describe('Spesa', () => {
  test('spunta elementi, cambia negozio e condividi', async ({ page, open, shot, context }) => {
    await context.grantPermissions(['clipboard-read', 'clipboard-write']);
    await open(PAIRED, 'shop');
    await expect(page.getByRole('heading', { name: 'Spesa', level: 1 })).toBeVisible();
    await expect(page.getByText(/0 di \d+ nel carrello/)).toBeVisible();
    const items = page.locator('.shop-name');
    expect(await items.count()).toBeGreaterThan(10);
    await items.nth(0).click();
    await items.nth(1).click();
    await expect(page.getByText(/2 di \d+ nel carrello/)).toBeVisible();
    await shot('14-spesa');
    // negozio Waitrose
    await page.getByRole('button', { name: 'Waitrose', exact: true }).click();
    await expect(page.getByText('Confezioni intere · tocca una misura per correggerla')).toBeVisible();
    await shot('15-spesa-waitrose');
    // condividi (senza navigator.share ricade sulla copia)
    await page.evaluate(() => Object.defineProperty(navigator, 'share', { value: undefined, configurable: true }));
    await page.getByRole('button', { name: 'Condividi / copia' }).click();
    await expect(page.getByRole('button', { name: 'Copiata ✓' })).toBeVisible();
    const text = await page.evaluate(() => navigator.clipboard.readText());
    expect(text).toContain('Lista della spesa lun 7 dic → gio 10 dic');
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
    await expect(page.getByRole('heading', { name: 'Impostazioni', level: 1 })).toBeVisible();
  });

  test('con chiave: chat vuota con pulsanti di partenza', async ({ page, open, shot }) => {
    await open(WITH_KEY, 'coach');
    await expect(page.getByPlaceholder('Scrivi al tuo coach…')).toBeVisible();
    await expect(page.getByRole('button', { name: /Biblioteca/ })).toHaveCount(0); // ora in Impostazioni › Avanzate
    await shot('17-coach-con-chiave');
  });
});

test.describe('Impostazioni', () => {
  test('chiave, unità, porzioni, piano, backup', async ({ page, open, shot }) => {
    await open(PAIRED, 'settings');
    await expect(page.getByRole('heading', { name: 'Impostazioni', level: 1 })).toBeVisible();
    // la chiave sta in Avanzate, chiusa di default
    await expect(page.getByPlaceholder('sk-ant-…')).toBeHidden();
    await page.getByText('Avanzate', { exact: true }).click();
    await expect(page.getByPlaceholder('sk-ant-…')).toBeVisible();
    await page.getByPlaceholder('sk-ant-…').fill('sk-ant-test-123');
    await page.getByRole('button', { name: /Salva la chiave/ }).first().click();
    await expect(page.getByText(/Chiave salvata/)).toBeVisible();
    await page.getByRole('button', { name: 'lb', exact: true }).click();
    await expect(page.getByRole('button', { name: 'lb', exact: true })).toHaveClass(/sel/);
    await expect(page.getByRole('heading', { name: /Piano attuale/ })).toBeVisible();
    await expect(page.getByRole('heading', { name: /Copia di sicurezza/ })).toBeVisible();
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
    await expect(page.getByRole('heading', { name: 'Impostazioni', level: 1 })).toBeVisible();
  });
});

test('navigazione: le 5 schede della barra portano alla vista giusta', async ({ page, open }) => {
  await open(PAIRED);
  const map: [string, string][] = [['Allenamento', 'Allenamento'], ['Pasti', 'Alimentazione'], ['Spesa', 'Spesa'], ['Coach', 'Coach'], ['Oggi', 'Oggi']];
  for (const [tab, h1] of map) {
    await nav(page, tab).click();
    await expect(page.getByRole('heading', { name: h1, level: 1 })).toBeVisible();
  }
  // impostazioni dall'intestazione di Oggi, "Indietro" riporta a Oggi
  await page.getByRole('button', { name: 'Impostazioni', exact: true }).click();
  await expect(page.getByRole('heading', { name: 'Impostazioni', level: 1 })).toBeVisible();
  await page.getByRole('button', { name: 'Indietro' }).click();
  await expect(page.getByRole('heading', { name: 'Oggi', level: 1 })).toBeVisible();
  void SHEET;
  void API;
});

// ---- Bug reali trovati (vedi docs/azienda/audit-qa.md): test.fixme finché non sono corretti ----------

test('il riepilogo allenamento conta le serie previste, non quelle fatte, e scrive "1 minuto"', async ({ page, open }) => {
  await open(PAIRED, 'train');
  await page.getByRole('button', { name: '▶ Inizia allenamento' }).click();
  for (let n = 0; n < 80 && !(await page.getByText('Allenamento completato').count()); n++) {
    await page.getByRole('button', { name: 'Avanti ▶' }).click();
  }
  await page.screenshot({ path: `${SHOTS}/s4-riepilogo.png` });
  // nessuna serie è stata fatta: dovrebbe dire 0 serie e "1 minuto"
  await expect(page.locator('.wo-summary .targets div').nth(2).locator('b')).toHaveText('0');
  await expect(page.locator('.wo-summary .targets div').first().locator('span')).toHaveText('minuto');
});

test('Impostazioni › Avanzate mostra la spesa AI del mese (tutte le fonti) rispetto al tetto di 25 $', async ({ page, open, shot, requests }) => {
  await open(WITH_KEY, 'settings');
  await page.getByText('Avanzate', { exact: true }).click();
  const card = page.locator('.card.spend');
  await expect(card.getByRole('heading', { name: 'Spesa AI del mese' })).toBeVisible();
  await expect(card).toContainText('21,40 $ su 25 $');
  await expect(card).toContainText('Coach');
  await expect(card).toContainText('3,12 $');
  await expect(card).toContainText('Immagini e video');
  await expect(card).toContainText('16,00 $');
  await expect(card).toContainText('2 chiamate fermate dal tetto questo mese');
  await expect(card.getByRole('progressbar')).toHaveAttribute('aria-valuenow', '21.4');
  await expect(card.locator('.spend-bar.warn')).toHaveCount(1); // oltre l'80 %
  expect(requests).toContain('GET /spend');
  await card.scrollIntoViewIfNeeded();
  await shot('26-avanzate-spesa');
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
  await expect(page.getByRole('heading', { name: 'Impostazioni', level: 1 })).toBeVisible();
  await page.getByRole('button', { name: 'Indietro' }).click();
  await expect(page.getByRole('heading', { name: 'Oggi', level: 1 })).toBeVisible();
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

test('giorno di riposo: presentato come un successo, senza "Inizia allenamento" né contatori', async ({ page, open, shot }) => {
  await page.clock.setSystemTime(new Date('2026-12-13T09:00:00')); // domenica
  await open(PAIRED);
  await expect(page.getByRole('heading', { name: 'Oggi recuperi' })).toBeVisible();
  await expect(page.getByRole('button', { name: /Inizia allenamento/ })).toHaveCount(0);
  await expect(page.locator('main')).not.toContainText(/\d+ di \d+ fatti/);
  await shot('25-oggi-riposo');
  await page.getByRole('button', { name: /camminata e allungamenti/ }).click();
  await expect(page.getByRole('button', { name: /Recupero guidato/ })).toBeVisible();
  await expect(page.getByRole('button', { name: '▶ Inizia allenamento' })).toHaveCount(0);
});

// ---- Lingua: nessuna parola del glossario inglese (docs/azienda/audit-design.md, D2/D3) ----------

/** Parole inglesi vietate: glossario + etichette che c'erano prima (S6). */
const INGLESE =
  /\b(workouts?|sets?|reps?|rest|warm-?up|cool-?down|check-?in|meal ?plan|meals?|shopping( list)?|bodyweight|skip|done|today|tomorrow|train(ing)?|nutrition|breakfast|lunch|dinner|protein|carbs|fat|water|start|next|back|pause|paused|resume|hold|settings|goals?|daily|mobility|left|right|of|each|per side)\b/i;

/** Testo visibile + segnaposto, etichette per VoiceOver e suggerimenti della schermata. */
async function testiVisibili(page: import('@playwright/test').Page): Promise<string> {
  return page.evaluate(() => {
    const attrs = Array.from(document.querySelectorAll<HTMLElement>('[placeholder], [aria-label], [title]'))
      .filter((el) => el.getClientRects().length > 0)
      .flatMap((el) => ['placeholder', 'aria-label', 'title'].map((a) => el.getAttribute(a) ?? ''));
    return [document.body.innerText, ...attrs].join('\n');
  });
}

async function nessunInglese(page: import('@playwright/test').Page, dove: string) {
  const testo = await testiVisibili(page);
  const righe = testo.split('\n').filter((r) => INGLESE.test(r));
  expect(righe, `parole inglesi in ${dove}`).toEqual([]);
}

test('lingua: nessuna parola inglese nelle schermate principali', async ({ page, open }) => {
  await open(WITH_KEY);
  for (const hash of ['today', 'train', 'train-mobility', 'eat', 'shop', 'coach', 'settings']) {
    await page.evaluate((h) => (location.hash = h), hash);
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
    await nessunInglese(page, hash);
  }
  // card esercizio aperta (serie, recupero, ultima volta) e mobilità
  await page.evaluate(() => (location.hash = 'train'));
  await page.locator('.ex-title', { hasText: 'Panca piana con bilanciere' }).click();
  await expect(page.getByText('Serie 1', { exact: true })).toBeVisible();
  await nessunInglese(page, 'card esercizio');
  // pasti aperti: ingredienti e passaggi
  await page.evaluate(() => (location.hash = 'eat'));
  await page.locator('.meal-head').first().click();
  await expect(page.locator('.ingredients li').first()).toBeVisible();
  await nessunInglese(page, 'pasto aperto');
  // primo avvio e giorno di riposo
  await page.evaluate(() => {
    localStorage.clear();
    location.hash = 'today';
  });
  await page.reload();
  await expect(page.getByRole('button', { name: 'Iniziamo' })).toBeVisible();
  await nessunInglese(page, 'primo avvio');
  // le 7 domande e "Il tuo piano" (senza server: piano costruito sul telefono)
  const passi = ['Iniziamo', 'Perdere grasso', 'Sono all’inizio', '3', '45 min', 'Manubri a casa', 'Nessun limite', 'Nessuno di questi', 'Donna', 'Vegetariano'];
  for (const [i, nome] of passi.entries()) {
    await page.getByRole('button', { name: nome, exact: nome.length < 3 || nome.endsWith('min') || nome === 'Iniziamo' }).first().click();
    await nessunInglese(page, `primo avvio, passo ${i + 1}`);
  }
  await expect(page.getByRole('heading', { name: 'Il tuo piano' })).toBeVisible();
  await nessunInglese(page, 'il tuo piano');
});

test('lingua: nessuna parola inglese nel giorno di riposo', async ({ page, open }) => {
  await page.clock.setSystemTime(new Date('2026-12-13T09:00:00')); // domenica
  await open(PAIRED);
  await expect(page.getByRole('heading', { name: 'Oggi recuperi' })).toBeVisible();
  await expect(page.locator('main')).toContainText('dom 13 dic');
  await nessunInglese(page, 'riposo');
});

test('lingua: nessuna parola inglese nella modalità allenamento', async ({ page, open }) => {
  await open(PAIRED, 'train');
  await page.getByRole('button', { name: '▶ Inizia allenamento' }).click();
  await expect(page.locator('.wo-name')).toBeVisible();
  await nessunInglese(page, 'allenamento: preparazione');
  const visti = new Set<string>();
  for (let n = 0; n < 80 && !(await page.getByText('Allenamento completato').count()); n++) {
    const nome = await page.locator('.wo-name').innerText();
    if (!visti.has(nome)) {
      visti.add(nome);
      await nessunInglese(page, `allenamento: ${nome}`);
    }
    if (nome === 'Panca piana con bilanciere' && !visti.has('registra')) {
      visti.add('registra');
      await nessunInglese(page, 'allenamento: registra la serie');
      await page.getByRole('button', { name: '✓ Serie fatta' }).click();
      await expect(page.getByText('Respira e recupera')).toBeVisible();
      await nessunInglese(page, 'allenamento: recupero');
      continue;
    }
    await page.getByRole('button', { name: 'Avanti ▶' }).click();
  }
  await expect(page.getByRole('heading', { name: 'Allenamento completato' })).toBeVisible();
  await nessunInglese(page, 'riepilogo allenamento');
});

// ---- Oggi con un solo prossimo passo (S10) ------------------------------------------------------

test('Oggi: un solo pulsante principale con l’allenamento, il resto sotto e compatto', async ({ page, open, shot }) => {
  await open(PAIRED);
  const hero = page.locator('.hero');
  await expect(hero).toHaveCount(1);
  await expect(hero.getByText('Il tuo prossimo passo')).toBeVisible();
  await expect(hero.getByRole('button', { name: '▶ Inizia allenamento' })).toBeVisible();
  await expect(page.locator('main .btn.primary')).toHaveCount(1); // un solo pulsante pieno nella schermata
  // l'azione principale sta sopra la piega (390x844)
  const box = await hero.getByRole('button', { name: '▶ Inizia allenamento' }).boundingBox();
  expect(box!.y + box!.height).toBeLessThan(844 - 100);
  // la riga della mobilità sta su una riga sola
  const mob = page.locator('.mob-open');
  await expect(mob).toContainText('esercizi · ~10 min');
  await expect(mob).not.toContainText('vedi tutti');
  const lines = await mob.locator(".small").evaluate((el) => Math.round(el.getBoundingClientRect().height));
  expect(lines).toBeLessThanOrEqual(20); // una sola riga di 13 px
  await shot('26-oggi-prossimo-passo');
});

test('Oggi: finito l’allenamento il prossimo passo è il pasto giusto per l’ora', async ({ page, open, shot }) => {
  const logs: Record<string, unknown> = {};
  for (let k = 0; k < 30; k++) logs[`2026-12-07|${k}`] = { date: '2026-12-07', dayTitle: 'Push', name: `E${k}`, done: true, sets: [] };
  await page.clock.setSystemTime(new Date('2026-12-07T12:30:00')); // dopo le 10 e prima delle 14: pranzo
  await open({ ...PAIRED, logs });
  const hero = page.locator('.hero');
  await expect(hero.getByText('Prossimo pasto')).toBeVisible();
  await expect(hero.getByRole('heading')).toContainText('Pranzo');
  await expect(page.getByRole('button', { name: '▶ Inizia allenamento' })).toHaveCount(0);
  await shot('27-oggi-prossimo-pasto');
  await hero.getByRole('button', { name: 'Vedi la ricetta' }).click();
  await expect(page.getByRole('heading', { name: 'Alimentazione', level: 1 })).toBeVisible();
});

test('Oggi: sabato con la spesa da fare, la spesa è il prossimo passo', async ({ page, open }) => {
  await page.clock.setSystemTime(new Date('2026-12-12T10:00:00')); // sabato (piano: giorno di riposo? no, si controlla il tipo)
  await open({ ...PAIRED, sessionOverrides: { '2026-12-12': { weekday: 'Sat', type: 'mobility', title: 'x', focus: 'y', durationMin: 10, exercises: [] } } });
  const hero = page.locator('.hero');
  await expect(hero.getByRole('heading')).toContainText('Spesa da fare');
  await hero.getByRole('button', { name: 'Apri la lista' }).click();
  await expect(page.getByRole('heading', { name: 'Spesa', level: 1 })).toBeVisible();
});

// ---- Modalità allenamento: ultima volta, recupero automatico, record (S12) ----------------------

const prevBench = {
  '2026-11-30|0': {
    date: '2026-11-30',
    dayTitle: 'Push',
    name: 'Barbell bench press',
    done: true,
    sets: [
      { weight: '60', reps: '8', done: true },
      { weight: '60', reps: '7', done: true },
    ],
  },
};

async function toBench(page: import('@playwright/test').Page) {
  for (let n = 0; n < 20 && !(await page.locator('.wo-name').filter({ hasText: 'Panca piana con bilanciere' }).count()); n++) {
    await page.getByRole('button', { name: 'Avanti ▶' }).click();
  }
}

test('allenamento: "l’ultima volta" accanto alla serie, peso proposto, recupero che parte da solo', async ({ page, open, shot }) => {
  await open({ ...PAIRED, logs: prevBench }, 'train');
  await page.getByRole('button', { name: '▶ Inizia allenamento' }).click();
  await toBench(page);
  await expect(page.locator('.wo-last')).toHaveText('L’ultima volta: 60 kg × 8');
  await expect(page.getByLabel('Peso (kg)')).toHaveValue('60');
  await shot('28-workout-ultima-volta');
  await page.getByLabel('Peso (kg)').fill('62,5');
  await page.getByRole('button', { name: '✓ Serie fatta' }).click(); // un solo tocco: registra e parte il recupero
  await expect(page.getByText('Respira e recupera')).toBeVisible();
  await expect(page.locator('.ring-num')).toBeVisible();
  await expect(page.locator('.wo-saved')).toContainText('Serie 1: 62,5 kg × 8'); // ripetizioni = obiettivo
  // correzione dopo il fatto
  await page.locator('.wo-saved').getByRole('button', { name: 'Correggi' }).click();
  await page.locator('.wo-saved input').first().fill('65');
  await page.locator('.wo-saved').getByRole('button', { name: 'Salva' }).click();
  await expect(page.locator('.wo-saved')).toContainText('Serie 1: 65 kg × 8');
  await page.getByRole('button', { name: 'Salta il recupero' }).click();
  // serie 2: l'ultima volta della serie 2, peso della serie appena fatta
  await expect(page.locator('.wo-last')).toHaveText('L’ultima volta: 60 kg × 7');
  await expect(page.getByLabel('Peso (kg)')).toHaveValue('65');
});

test('allenamento: a fine seduta compaiono i record personali battuti', async ({ page, open, shot }) => {
  await open({ ...PAIRED, logs: prevBench }, 'train');
  await page.getByRole('button', { name: '▶ Inizia allenamento' }).click();
  await toBench(page);
  await page.getByLabel('Peso (kg)').fill('62,5');
  await page.getByRole('button', { name: '✓ Serie fatta' }).click();
  for (let n = 0; n < 80 && !(await page.getByText('Allenamento completato').count()); n++) {
    await page.getByRole('button', { name: 'Avanti ▶' }).click();
  }
  const rec = page.locator('.wo-records');
  await expect(rec).toContainText('Nuovo record personale');
  await expect(rec).toContainText('Panca piana con bilanciere');
  await expect(rec).toContainText('62,5 kg × 8');
  await expect(rec).toContainText('prima: 60 kg × 8');
  await shot('29-workout-record');
});

test('allenamento: senza storia non ci sono record e il testo invita a scegliere un peso', async ({ page, open }) => {
  await open(PAIRED, 'train');
  await page.getByRole('button', { name: '▶ Inizia allenamento' }).click();
  await toBench(page);
  await expect(page.locator('.wo-last')).toContainText('Prima volta');
  await page.getByLabel('Peso (kg)').fill('40');
  await page.getByRole('button', { name: '✓ Serie fatta' }).click();
  for (let n = 0; n < 80 && !(await page.getByText('Allenamento completato').count()); n++) {
    await page.getByRole('button', { name: 'Avanti ▶' }).click();
  }
  await expect(page.locator('.wo-records')).toHaveCount(0);
});

// ---- Serie intera: ripetizioni con −/+, corpo libero senza peso, esercizi a tempo ------------------

const pullDay = (exercises: unknown[]) => ({
  '2026-12-07': { weekday: 'Mon', type: 'strength', title: 'Schiena', focus: 'trazioni', durationMin: 30, exercises },
});

test('allenamento: trazioni a corpo libero, serie intera con −/+ e zavorra facoltativa', async ({ page, open, shot }) => {
  await page.clock.setSystemTime(new Date('2026-12-07T10:00:00'));
  await open(
    {
      ...PAIRED,
      sessionOverrides: pullDay([{ name: 'Trazioni alla sbarra', section: 'main', sets: 3, reps: '6-8', restSec: 90, holdSec: 0, cue: 'Petto verso la sbarra.', kind: 'strength' }]),
    },
    'train',
  );
  await page.getByRole('button', { name: '▶ Inizia allenamento' }).click();
  await expect(page.locator('.wo-name')).toHaveText('Trazioni alla sbarra');
  await expect(page.locator('.rep-tap')).toHaveCount(0);
  await expect(page.locator('.wo-target')).toContainText('8 ripetizioni');
  await expect(page.locator('.stepper-num')).toHaveText('8');
  await expect(page.getByLabel('Peso (kg)')).toHaveCount(0); // corpo libero
  await shot('30-workout-trazioni');
  await page.getByRole('button', { name: 'Una ripetizione in meno' }).click();
  await page.getByRole('button', { name: '✓ Serie fatta' }).click();
  await expect(page.locator('.wo-saved')).toContainText('Serie 1: 7 rip.');
  // correzione dal recupero
  await page.locator('.wo-saved').getByRole('button', { name: 'Correggi' }).click();
  await page.locator('.wo-saved input').nth(1).fill('9');
  await page.locator('.wo-saved').getByRole('button', { name: 'Salva' }).click();
  await expect(page.locator('.wo-saved')).toContainText('Serie 1: 9 rip.');
  await page.getByRole('button', { name: 'Salta il recupero' }).click();
  await expect(page.getByText(/Serie 2 di 3/)).toBeVisible();
  await page.getByRole('button', { name: '+ zavorra' }).click();
  await page.getByLabel('Peso (kg)').fill('5');
  await page.getByRole('button', { name: '✓ Serie fatta' }).click();
  await expect(page.locator('.wo-saved')).toContainText('Serie 2: 5 kg × 8');
});

test('allenamento: esercizio a tempo con timer e senza selettore', async ({ page, open, shot }) => {
  await page.clock.setSystemTime(new Date('2026-12-07T10:00:00'));
  await open(
    {
      ...PAIRED,
      sessionOverrides: pullDay([{ name: 'Plank', section: 'main', sets: 2, reps: '-', restSec: 30, holdSec: 30, cue: 'Corpo in linea.', kind: 'strength' }]),
    },
    'train',
  );
  await page.getByRole('button', { name: '▶ Inizia allenamento' }).click();
  await expect(page.locator('.wo-name')).toHaveText('Plank');
  await expect(page.locator('.ring')).toBeVisible();
  await expect(page.locator('.stepper')).toHaveCount(0);
  await shot('31-workout-a-tempo');
});

const scapular = (extra: object = {}) => ({
  ...PAIRED,
  ...extra,
  sessionOverrides: pullDay([{ name: 'Scapular pull-up', section: 'warmup', sets: 2, reps: '8', restSec: 45, holdSec: 0, cue: 'Spalle lontane dalle orecchie.', kind: 'strength' }]),
});

test('allenamento: oltre l’obiettivo è chiaro ("+2 sull’obiettivo") e c’è un massimo', async ({ page, open }) => {
  await page.clock.setSystemTime(new Date('2026-12-07T10:00:00'));
  await open(scapular(), 'train');
  await page.getByRole('button', { name: '▶ Inizia allenamento' }).click();
  await expect(page.locator('.stepper-diff')).toHaveText('come da obiettivo');
  await page.getByRole('button', { name: 'Una ripetizione in più' }).click();
  await page.getByRole('button', { name: 'Una ripetizione in più' }).click();
  await expect(page.locator('.stepper-num')).toHaveText('10');
  await expect(page.locator('.stepper-diff')).toHaveText('+2 sull’obiettivo');
  for (let n = 0; n < 30; n++) if (await page.getByRole('button', { name: 'Una ripetizione in più' }).isEnabled()) await page.getByRole('button', { name: 'Una ripetizione in più' }).click();
  await expect(page.locator('.stepper-num')).toHaveText('20');
  await expect(page.getByRole('button', { name: 'Una ripetizione in più' })).toBeDisabled();
});

test('allenamento: corpo libero senza peso precompilato (anche con 80 kg nei dati vecchi) e senza record', async ({ page, open }) => {
  await page.clock.setSystemTime(new Date('2026-12-07T10:00:00'));
  const old = { '2026-12-01|0': { date: '2026-12-01', dayTitle: 'Schiena', name: 'Scapular pull-up', done: true, sets: [{ weight: '80', reps: '8', done: true }, { weight: '80', reps: '8', done: true }] } };
  await open(scapular({ logs: old }), 'train');
  await page.getByRole('button', { name: '▶ Inizia allenamento' }).click();
  await expect(page.locator('.wo-name')).toHaveText('Scapular pull-up');
  await expect(page.getByLabel('Peso (kg)')).toHaveCount(0);
  await expect(page.locator('.wo-last')).toHaveText('L’ultima volta: 8 ripetizioni');
  await page.getByRole('button', { name: '✓ Serie fatta' }).click();
  await expect(page.locator('.wo-saved')).toContainText('Serie 1: 8 rip.');
  await page.getByRole('button', { name: 'Salta il recupero' }).click();
  await page.getByRole('button', { name: '✓ Serie fatta' }).click();
  for (let n = 0; n < 10 && !(await page.getByText('Allenamento completato').count()); n++) {
    await page.getByRole('button', { name: 'Avanti ▶' }).click();
  }
  await expect(page.locator('.wo-records')).toHaveCount(0);
});

test('allenamento: "Serie fatta" sempre sullo schermo, anche su iPhone 393×852 e con testi lunghi', async ({ page, open, shot }) => {
  await page.setViewportSize({ width: 393, height: 852 });
  await page.clock.setSystemTime(new Date('2026-12-07T10:00:00'));
  await open(scapular(), 'train');
  await page.getByRole('button', { name: '▶ Inizia allenamento' }).click();
  const btn = page.getByRole('button', { name: '✓ Serie fatta' });
  await expect(btn).toBeInViewport({ ratio: 1 });
  await shot('32-workout-serie-fatta-in-vista');
  await page.setViewportSize({ width: 375, height: 667 }); // iPhone più piccolo
  await expect(btn).toBeInViewport({ ratio: 1 });
});
