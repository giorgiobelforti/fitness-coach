// Il "prossimo passo" di Oggi: una sola azione giusta per il momento.
import type { Day, Meal } from './planSchema';

export type Hero =
  | { kind: 'rest' }
  | { kind: 'workout'; resume: boolean }
  | { kind: 'meal'; meal: Meal }
  | { kind: 'shop'; left: number }
  | { kind: 'allDone' };

/** Ora (0-23) entro cui il pasto è "il prossimo". */
const SLOT_UNTIL: Record<Meal['slot'], number> = { breakfast: 10, lunch: 14, snack: 17, dinner: 22 };
const SLOT_ORDER: Meal['slot'][] = ['breakfast', 'lunch', 'snack', 'dinner'];

export function nextMeal(meals: Meal[], hour: number): Meal | undefined {
  return [...meals]
    .sort((a, b) => SLOT_ORDER.indexOf(a.slot) - SLOT_ORDER.indexOf(b.slot))
    .find((m) => hour < SLOT_UNTIL[m.slot]);
}

export interface HeroInput {
  day: Day;
  done: number; // esercizi fatti
  total: number;
  meals: Meal[];
  hour: number;
  weekday: number; // lun=0 … dom=6
  shopLeft: number; // voci della lista di spesa non ancora spuntate
}

export function pickHero(i: HeroInput): Hero {
  if (i.day.type === 'rest') return { kind: 'rest' };
  const workoutDone = i.total > 0 && i.done >= i.total;
  if (i.total > 0 && !workoutDone) return { kind: 'workout', resume: i.done > 0 };
  if (i.weekday === 5 && i.shopLeft > 0) return { kind: 'shop', left: i.shopLeft }; // sabato: la spesa viene prima
  const meal = nextMeal(i.meals, i.hour);
  if (meal) return { kind: 'meal', meal };
  if (i.shopLeft > 0 && i.weekday >= 4) return { kind: 'shop', left: i.shopLeft };
  return { kind: 'allDone' };
}
