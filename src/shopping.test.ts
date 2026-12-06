import { describe, expect, it } from 'vitest';
import { buildShoppingList, formatAmount } from './shopping';
import { defaultPlan } from './defaultPlan';
import { PlanSchema, normalizePlan, validatePlan, type Plan } from './planSchema';
import { addDays, mealDayIndex, weekdayIndex } from './dates';

describe('default plan', () => {
  it('matches the schema and passes validation', () => {
    expect(() => PlanSchema.parse(defaultPlan)).not.toThrow();
    expect(validatePlan(defaultPlan)).toEqual([]);
  });
});

describe('dates', () => {
  it('rotates meal days from the plan start', () => {
    expect(mealDayIndex('2026-11-30', '2026-11-30', 4)).toBe(0);
    expect(mealDayIndex('2026-11-30', '2026-12-03', 4)).toBe(3);
    expect(mealDayIndex('2026-11-30', '2026-12-04', 4)).toBe(0);
    expect(mealDayIndex('2026-11-30', '2026-11-29', 4)).toBe(3);
  });
  it('maps Monday to index 0', () => {
    expect(weekdayIndex('2026-11-30')).toBe(0); // Monday
    expect(weekdayIndex('2026-12-06')).toBe(6); // Sunday
  });
  it('adds days across month boundaries', () => {
    expect(addDays('2026-11-30', 2)).toBe('2026-12-02');
  });
});

describe('shopping list', () => {
  const tiny: Plan = {
    ...defaultPlan,
    mealPlan: [
      {
        day: 1,
        meals: [
          {
            slot: 'lunch', name: 'A', kcal: 0, proteinG: 0, carbsG: 0, fatG: 0, prepMin: 0, steps: [],
            ingredients: [
              { name: 'Chicken Breast', qty: 200, unit: 'g', aisle: 'Meat & Fish' },
              { name: 'eggs', qty: 2, unit: 'pcs', aisle: 'Dairy & Eggs' },
            ],
          },
        ],
      },
      {
        day: 2,
        meals: [
          {
            slot: 'dinner', name: 'B', kcal: 0, proteinG: 0, carbsG: 0, fatG: 0, prepMin: 0, steps: [],
            ingredients: [
              { name: 'chicken breast', qty: 250, unit: 'g', aisle: 'Meat & Fish' },
              { name: 'tuna (tin)', qty: 0.5, unit: 'pcs', aisle: 'Tins & Jars' },
            ],
          },
        ],
      },
    ],
  };

  it('sums the same ingredient across the 4-day window with rotation', () => {
    // days: A, B, A, B
    const list = buildShoppingList(tiny, '2026-11-30', '2026-11-30', 4);
    const items = list.aisles.flatMap((a) => a.items);
    const chicken = items.find((i) => i.name === 'chicken breast')!;
    expect(chicken.qty).toBe(900);
    expect(chicken.amount).toBe('900 g');
    expect(items.find((i) => i.name === 'eggs')!.qty).toBe(4);
    expect(items.find((i) => i.name === 'tuna (tin)')!.amount).toBe('1');
    expect(list.days.map((d) => d.mealDay)).toEqual([0, 1, 0, 1]);
    expect(list.endDate).toBe('2026-12-03');
  });

  it('starts at the right rotation day when shopping mid-cycle', () => {
    const list = buildShoppingList(tiny, '2026-11-30', '2026-12-01', 1);
    expect(list.days[0].mealDay).toBe(1);
    expect(list.aisles.flatMap((a) => a.items).map((i) => i.name).sort()).toEqual(['chicken breast', 'tuna (tin)']);
  });

  it('groups by aisle in a fixed order and scales servings', () => {
    const list = buildShoppingList(tiny, '2026-11-30', '2026-11-30', 4, 2);
    expect(list.aisles.map((a) => a.aisle)).toEqual(['Meat & Fish', 'Dairy & Eggs', 'Tins & Jars']);
    expect(list.aisles[0].items[0].amount).toBe('1,8 kg');
  });

  it('covers every ingredient of the default plan', () => {
    const list = buildShoppingList(defaultPlan, '2026-11-30', '2026-11-30', 4);
    const names = new Set(list.aisles.flatMap((a) => a.items.map((i) => i.name)));
    for (const d of defaultPlan.mealPlan) for (const m of d.meals) for (const i of m.ingredients) expect(names.has(i.name.toLowerCase())).toBe(true);
  });
});

describe('formatAmount', () => {
  it('rounds sensibly', () => {
    expect(formatAmount(1234, 'g')).toBe('1,23 kg');
    expect(formatAmount(83, 'g')).toBe('90 g');
    expect(formatAmount(2.25, 'pcs')).toBe('3');
    expect(formatAmount(3, 'tbsp')).toBe('3 cucchiai');
  });
});

describe('normalizePlan', () => {
  it('reorders and fills missing days', () => {
    const p = normalizePlan({ ...defaultPlan, week: [defaultPlan.week[2], defaultPlan.week[0]] });
    expect(p.week.map((d) => d.weekday)).toEqual(['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']);
    expect(p.week[1].type).toBe('rest');
  });
});
