import { describe, expect, it } from 'vitest';
import { fmtDate, fmtNum, repsTarget, t, td, tdReps, tn } from '.';
import { defaultPlan } from '../defaultPlan';
import { AISLES } from '../planSchema';
import { LIBRARY } from '../exercises/library';

// Parole uguali in italiano (si usano così in palestra o in cucina).
const SAME = /^(Plank|Leg curl|Hip thrust|Leg extension|Front squat|Step-up|Calf raise|Face pull|Dead bug|Bird dog|Crunch|Cobra|Cardio|avocado|hummus|banana|skyr|granola|broccoli|quinoa|feta)$/;

describe('i18n', () => {
  it('date e numeri in formato it-IT', () => {
    expect(fmtDate(new Date(2026, 11, 13))).toBe('dom 13 dic');
    expect(fmtDate(new Date(2026, 11, 7))).toBe('lun 7 dic');
    expect(fmtNum(62.5)).toBe('62,5');
  });

  it('t() inserisce i valori e tn() sceglie singolare o plurale', () => {
    expect(t('today.progress', { done: 1, total: 3 })).toBe('1 di 3 fatti');
    expect(tn(1, 'shop.meals_one', 'shop.meals_other')).toBe('1 pasto');
    expect(tn(3, 'shop.meals_one', 'shop.meals_other')).toBe('3 pasti');
  });

  it('ripetizioni in italiano', () => {
    expect(tdReps('8 each side')).toBe('8 per lato');
    expect(tdReps('12 each leg')).toBe('12 per gamba');
    expect(tdReps('8-10')).toBe('8-10');
    expect(repsTarget('8-10')).toBe('8-10 ripetizioni');
    expect(repsTarget('10 each leg')).toBe('10 per gamba');
  });

  it('tutto il piano di partenza è tradotto (esercizi, consigli, pasti, ingredienti, passaggi, corsie)', () => {
    const texts: string[] = [defaultPlan.title, defaultPlan.summary, defaultPlan.athleteProfile, defaultPlan.coachNotes, ...defaultPlan.goals, ...defaultPlan.nutrition.guidelines];
    for (const d of defaultPlan.week) {
      texts.push(d.title, d.focus);
      for (const e of d.exercises) texts.push(e.name, e.cue);
    }
    for (const e of defaultPlan.dailyMobility) texts.push(e.name, e.cue);
    for (const md of defaultPlan.mealPlan) for (const m of md.meals) texts.push(m.name, ...m.steps, ...m.ingredients.map((i) => i.name));
    texts.push(...AISLES);
    const missing = [...new Set(texts)].filter((x) => td(x) === x && !SAME.test(x));
    expect(missing).toEqual([]);
  });

  it('i nomi della libreria delle figure sono tradotti', () => {
    expect(LIBRARY.map((e) => e.name).filter((n) => td(n) === n && !SAME.test(n))).toEqual([]);
  });

  it('un testo sconosciuto (es. scritto dal coach in italiano) resta com’è', () => {
    expect(td('')).toBe('');
    expect(td('Panca con fermo')).toBe('Panca con fermo');
  });
});
