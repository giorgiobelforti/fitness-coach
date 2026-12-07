// Chat del coach su iPhone: intestazione ferma, messaggi che scorrono, campo sopra la tastiera, barra nascosta.
// La tastiera iOS non si può emulare: si simula con un visual viewport più basso del layout viewport
// (come fa Safari) e, a parte, riducendo la finestra (come Android con interactive-widget=resizes-content).
import { join } from 'node:path';
import { test, expect, WITH_KEY, SHOTS } from './fixtures';
import type { Page } from '@playwright/test';

const many = Array.from({ length: 30 }, (_, i) => ({
  role: i % 2 ? 'assistant' : 'user',
  content: i % 2 ? `Risposta del coach numero ${i}: consigli su **allenamento** e alimentazione.\n- punto uno\n- punto due` : `Domanda ${i}`,
  at: '2026-12-07T08:00:00.000Z',
}));
const LAST = 'Ultimo messaggio del coach: ci vediamo domani.';
const CHAT = [...many, { role: 'assistant', content: LAST, at: '2026-12-07T08:30:00.000Z' }];
const KB = 336; // altezza tipica della tastiera iPhone 390×844
const SCHEME = process.env.E2E_SCHEME === 'dark' ? '-scuro' : '';

/** Simula la tastiera iOS: il visual viewport si accorcia e (Safari) si sposta in basso di `offset`. */
async function iosKeyboard(page: Page, open: boolean, offset = 0) {
  await page.evaluate(
    ([open, kb, offset]) => {
      const vv = window.visualViewport!;
      const real = Object.getOwnPropertyDescriptor(VisualViewport.prototype, 'height')!;
      const realTop = Object.getOwnPropertyDescriptor(VisualViewport.prototype, 'offsetTop')!;
      if (open) {
        Object.defineProperty(vv, 'height', { configurable: true, get: () => (real.get!.call(vv) as number) - (kb as number) });
        Object.defineProperty(vv, 'offsetTop', { configurable: true, get: () => offset as number });
      } else {
        Object.defineProperty(vv, 'height', { configurable: true, get: () => real.get!.call(vv) });
        Object.defineProperty(vv, 'offsetTop', { configurable: true, get: () => realTop.get!.call(vv) });
      }
      vv.dispatchEvent(new Event('resize'));
    },
    [open, KB, offset] as const,
  );
  await page.waitForTimeout(150);
}

/** Intestazione: bordi, pulsante Cancella e sottotitolo (non deve essere troncato). */
async function header(page: Page) {
  return page.evaluate(() => {
    const head = document.querySelector('.coach > .page-head')!.getBoundingClientRect();
    const btn = document.querySelector('.coach > .page-head .btn')!.getBoundingClientRect();
    const p = document.querySelector<HTMLElement>('.coach > .page-head p')!;
    return { left: head.left, right: head.right, width: head.width, btnRight: Math.round(btn.right), cut: p.scrollWidth > p.clientWidth + 1 };
  });
}

async function geometry(page: Page) {
  return page.evaluate(() => {
    const r = (sel: string) => document.querySelector(sel)?.getBoundingClientRect() ?? null;
    const nav = document.querySelector<HTMLElement>('.tabbar')!;
    const bubbles = document.querySelectorAll('.chat .bubble');
    const last = bubbles[bubbles.length - 1]?.getBoundingClientRect() ?? null;
    return {
      h1: r('.coach h1'),
      list: r('.coach .chat'),
      composer: r('.composer'),
      nav: getComputedStyle(nav).display === 'none' ? null : nav.getBoundingClientRect(),
      last,
      scrollY: window.scrollY,
      docScrollable: document.documentElement.scrollHeight > window.innerHeight + 1,
      fontSize: parseFloat(getComputedStyle(document.querySelector('.composer textarea')!).fontSize),
    };
  });
}

test.describe('Chat del coach: layout tipo iMessage', () => {
  test('chat vuota: tutto dentro lo schermo, campo sopra la barra, font ≥ 16px', async ({ page, open, shot }) => {
    await open(WITH_KEY, 'coach');
    await expect(page.getByPlaceholder('Scrivi al tuo coach…')).toBeVisible();
    const g = await geometry(page);
    expect(g.fontSize).toBeGreaterThanOrEqual(16);
    expect(g.nav).not.toBeNull();
    expect(g.composer!.bottom).toBeLessThanOrEqual(g.nav!.top); // la barra non copre il campo
    expect(g.h1!.top).toBeGreaterThanOrEqual(0);
    expect(g.docScrollable).toBe(false);
    await shot(`chat-01-vuota${SCHEME}`);
  });

  test('molti messaggi: intestazione ferma, scorre solo la lista, ultimo messaggio visibile', async ({ page, open, shot }) => {
    await open({ ...WITH_KEY, chat: CHAT }, 'coach');
    await expect(page.getByText(LAST)).toBeVisible();
    await page.waitForTimeout(200);
    const g = await geometry(page);
    expect(g.last!.bottom).toBeLessThanOrEqual(g.list!.bottom + 1);
    expect(g.last!.top).toBeGreaterThanOrEqual(g.list!.top);
    expect(g.composer!.bottom).toBeLessThanOrEqual(g.nav!.top);
    expect(g.docScrollable).toBe(false);
    const h1Top = g.h1!.top;
    // si scorre la lista: l'intestazione non si muove, il documento nemmeno
    await page.locator('.coach .chat').evaluate((el) => (el.scrollTop = 0));
    await page.waitForTimeout(100);
    const g2 = await geometry(page);
    expect(g2.h1!.top).toBe(h1Top);
    expect(g2.scrollY).toBe(0);
    await page.locator('.coach .chat').evaluate((el) => (el.scrollTop = el.scrollHeight));
    await shot(`chat-02-molti-messaggi${SCHEME}`);
  });

  test('tastiera iOS (visual viewport): campo appena sopra, barra nascosta, intestazione in alto, ultimo messaggio visibile', async ({ page, open }) => {
    await open({ ...WITH_KEY, chat: CHAT }, 'coach');
    await expect(page.getByText(LAST)).toBeVisible();
    const headClosed = await header(page);
    expect(headClosed.cut).toBe(false);
    expect(headClosed.right - headClosed.btnRight).toBeLessThan(4); // Cancella allineato al bordo destro
    await page.getByPlaceholder('Scrivi al tuo coach…').focus();
    await iosKeyboard(page, true, 0);
    // stessa larghezza, stessi margini e stesso pulsante con la tastiera aperta
    expect(await header(page)).toEqual(headClosed);
    const g = await geometry(page);
    const kbTop = 844 - KB;
    expect(g.nav).toBeNull();
    expect(g.composer!.bottom).toBeLessThanOrEqual(kbTop);
    expect(g.composer!.bottom).toBeGreaterThan(kbTop - 24); // appena sopra, non a metà schermo
    expect(g.h1!.top).toBeGreaterThanOrEqual(0);
    expect(g.h1!.bottom).toBeLessThan(120);
    expect(g.last!.bottom).toBeLessThanOrEqual(g.list!.bottom + 1);
    expect(g.last!.bottom).toBeGreaterThan(g.list!.top);
    await page.getByPlaceholder('Scrivi al tuo coach…').fill('Ciao coach');
    // la parte sotto kbTop è dove starebbe la tastiera: si fotografa solo la parte visibile
    await page.screenshot({ path: join(SHOTS, `chat-03-tastiera${SCHEME}.png`), clip: { x: 0, y: 0, width: 390, height: kbTop } });
    // Safari sposta il visual viewport (offsetTop > 0) per mostrare il campo: la colonna lo segue
    await iosKeyboard(page, true, 120);
    expect(await page.evaluate(() => getComputedStyle(document.querySelector('main')!).top)).toBe('120px');
    // tastiera chiusa: la barra torna, il campo è sopra la barra
    await iosKeyboard(page, false);
    await page.getByPlaceholder('Scrivi al tuo coach…').blur();
    await page.waitForTimeout(150);
    const g3 = await geometry(page);
    expect(g3.nav).not.toBeNull();
    expect(g3.composer!.bottom).toBeLessThanOrEqual(g3.nav!.top);
  });

  test('tastiera Android (finestra ridotta): stesso risultato', async ({ page, open }) => {
    await open({ ...WITH_KEY, chat: CHAT }, 'coach');
    await page.getByPlaceholder('Scrivi al tuo coach…').focus();
    await page.setViewportSize({ width: 390, height: 844 - KB });
    await page.waitForTimeout(200);
    const g = await geometry(page);
    expect(g.nav).toBeNull();
    expect(g.composer!.bottom).toBeLessThanOrEqual(844 - KB);
    expect(g.h1!.top).toBeGreaterThanOrEqual(0);
    expect(g.last!.bottom).toBeLessThanOrEqual(g.list!.bottom + 1);
  });

  test('le altre schermate scorrono ancora normalmente', async ({ page, open }) => {
    await open({ ...WITH_KEY, chat: CHAT }, 'coach');
    await page.getByRole('button', { name: 'Oggi' }).click();
    const st = await page.evaluate(() => ({
      lock: document.documentElement.classList.contains('chat-lock'),
      pos: getComputedStyle(document.querySelector('main')!).position,
    }));
    expect(st).toEqual({ lock: false, pos: 'static' });
  });
});
