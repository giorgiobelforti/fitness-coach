import { describe, expect, it } from 'vitest';
import type { Day, Meal } from './planSchema';
import { nextMeal, pickHero } from './today';

const day = (type: Day['type']) => ({ type, title: 'x', focus: '', durationMin: 45, exercises: [] }) as unknown as Day;
const meal = (slot: Meal['slot']) => ({ slot, name: slot }) as unknown as Meal;
const meals = [meal('breakfast'), meal('lunch'), meal('snack'), meal('dinner')];
const base = { day: day('gym'), done: 0, total: 8, meals, hour: 9, weekday: 0, shopLeft: 0 };

describe('prossimo passo di Oggi', () => {
  it('riposo: sempre "Oggi recuperi"', () => {
    expect(pickHero({ ...base, day: day('rest'), total: 0 })).toEqual({ kind: 'rest' });
  });
  it('allenamento da fare o da riprendere', () => {
    expect(pickHero(base)).toEqual({ kind: 'workout', resume: false });
    expect(pickHero({ ...base, done: 3 })).toEqual({ kind: 'workout', resume: true });
  });
  it('allenamento fatto: il prossimo pasto secondo l’ora', () => {
    const d = { ...base, done: 8 };
    expect(pickHero({ ...d, hour: 9 })).toMatchObject({ kind: 'meal', meal: { slot: 'breakfast' } });
    expect(pickHero({ ...d, hour: 12 })).toMatchObject({ kind: 'meal', meal: { slot: 'lunch' } });
    expect(pickHero({ ...d, hour: 19 })).toMatchObject({ kind: 'meal', meal: { slot: 'dinner' } });
  });
  it('a fine giornata: spesa nel fine settimana, altrimenti giornata completata', () => {
    const d = { ...base, done: 8, hour: 23 };
    expect(pickHero(d)).toEqual({ kind: 'allDone' });
    expect(pickHero({ ...d, weekday: 4, shopLeft: 12 })).toEqual({ kind: 'shop', left: 12 });
    expect(pickHero({ ...d, weekday: 1, shopLeft: 12 })).toEqual({ kind: 'allDone' });
  });
  it('sabato la spesa viene prima del pasto', () => {
    expect(pickHero({ ...base, done: 8, weekday: 5, shopLeft: 5 })).toEqual({ kind: 'shop', left: 5 });
  });
  it('nextMeal senza pasti', () => expect(nextMeal([], 9)).toBeUndefined());
});
