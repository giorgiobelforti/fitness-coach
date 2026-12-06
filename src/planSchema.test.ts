import { describe, expect, it } from 'vitest';
import { defaultPlan } from './defaultPlan';
import { emptyHealthProfile } from './nutrition/safety';
import { checkPlan, planWarnings, validatePlan, type Meal, type Plan } from './planSchema';

const meal = (p: Partial<Meal> = {}): Meal => ({
  slot: 'lunch', name: 'Meal', kcal: 500, proteinG: 40, carbsG: 49, fatG: 16, prepMin: 10, steps: [], // 160 + 196 + 144 = 500
  ingredients: [{ name: 'chicken breast', qty: 150, unit: 'g', aisle: 'Meat & Fish' }],
  ...p,
});
/** 4 identical meals = 2000 kcal, 160 P, 196 C, 64 F */
const plan = (meals: Meal[] = [meal(), meal(), meal(), meal()], nutrition: Partial<Plan['nutrition']> = {}): Plan => ({
  ...defaultPlan,
  nutrition: { ...defaultPlan.nutrition, calories: 2000, proteinG: 160, carbsG: 196, fatG: 64, ...nutrition },
  mealPlan: [{ day: 1, meals }],
});

describe('validatePlan (blocking problems, unchanged contract)', () => {
  it('still returns a plain list and ignores nutrition inconsistencies', () => {
    expect(validatePlan(plan())).toEqual([]);
    expect(validatePlan(plan(undefined, { calories: 5000 }))).toEqual([]);
    expect(validatePlan({ ...plan(), week: plan().week.slice(0, 6) })).toEqual(['week has 6 days, expected 7']);
    expect(validatePlan({ ...plan(), mealPlan: [{ day: 1, meals: [] }] })).toEqual(['meal day 1 has no meals']);
  });
});

describe('planWarnings', () => {
  it('is quiet for a consistent plan and for the default plan', () => {
    expect(planWarnings(plan())).toEqual([]);
    expect(planWarnings(defaultPlan)).toEqual([]);
    expect(checkPlan(plan())).toEqual({ problems: [], warnings: [] });
  });

  it('target kcal vs macros: ±7%', () => {
    expect(planWarnings(plan(undefined, { calories: 2000, carbsG: 196 + 34 }))).toEqual([]); // +6.8%
    const w = planWarnings(plan(undefined, { carbsG: 196 + 40 })); // +8%
    expect(w).toHaveLength(1);
    expect(w[0]).toMatch(/target 2000 kcal does not match its macros/);
    expect(planWarnings(plan(undefined, { fatG: 40 }))).toHaveLength(1); // -10.8%
  });

  it('day totals vs target: ±10% on kcal and protein', () => {
    // 2000 kcal of meals vs target 2200 kcal (-9.1%) / 2260 (-11.5%); macros kept consistent with the target
    expect(planWarnings(plan(undefined, { calories: 2200, carbsG: 246 }))).toEqual([]);
    const kcal = planWarnings(plan(undefined, { calories: 2260, carbsG: 261 }));
    expect(kcal).toHaveLength(1);
    expect(kcal[0]).toMatch(/meal day 1: meals total 2000 kcal vs target 2260 \(-12%\)/);
    // protein 160 vs target 180 (-11%); carbs lowered to keep the target arithmetic right
    const protein = planWarnings(plan(undefined, { proteinG: 180, carbsG: 176 }));
    expect(protein).toHaveLength(1);
    expect(protein[0]).toMatch(/160 g protein vs target 180/);
    expect(planWarnings(plan(undefined, { proteinG: 176, carbsG: 180 }))).toEqual([]); // -9.1%
  });

  it('checks every meal day separately', () => {
    const p = plan();
    p.mealPlan = [{ day: 1, meals: p.mealPlan[0].meals }, { day: 2, meals: [meal(), meal()] }];
    const w = planWarnings(p);
    expect(w).toHaveLength(2);
    expect(w.every((x) => x.startsWith('meal day 2'))).toBe(true);
  });

  it('meal kcal vs its own macros: ±10%, skipped when the meal has no macros', () => {
    const bad = meal({ kcal: 560 }); // macros give 500 -> +12%
    const w = planWarnings(plan([bad, meal({ kcal: 440 }), meal(), meal()]));
    expect(w.filter((x) => x.includes('declared but its macros'))).toHaveLength(2);
    expect(planWarnings(plan([meal({ kcal: 545 }), meal({ kcal: 455 }), meal(), meal()]))).toEqual([]); // ±9%
    const noMacros = meal({ proteinG: 0, carbsG: 0, fatG: 0 });
    expect(planWarnings(plan([noMacros, meal(), meal(), meal()])).some((x) => x.includes('declared but'))).toBe(false);
  });

  it('does not divide by zero on an empty target or empty day', () => {
    expect(planWarnings(plan(undefined, { calories: 0, proteinG: 0, carbsG: 0, fatG: 0 }))).toEqual(['nutrition target has no calories']);
    expect(planWarnings({ ...plan(), mealPlan: [{ day: 1, meals: [] }] })).toEqual([]);
  });

  it('flags allergens only when a health profile is passed', () => {
    const yogurt = meal({ name: 'Yogurt bowl', ingredients: [{ name: 'Greek Yogurt', qty: 200, unit: 'g', aisle: 'Dairy & Eggs' }, { name: 'peanut butter', qty: 1, unit: 'tbsp', aisle: 'Nuts & Seeds' }] });
    const p = plan([yogurt, meal(), meal(), meal()]);
    expect(planWarnings(p)).toEqual([]);
    expect(planWarnings(p, { health: emptyHealthProfile() })).toEqual([]);
    const milk = planWarnings(p, { health: { ...emptyHealthProfile(), intolerances: ['latte'] } });
    expect(milk).toEqual(['ALLERGEN: meal day 1 "Yogurt bowl" contains "Greek Yogurt" (declared: latte)']);
    const both = planWarnings(p, { health: { ...emptyHealthProfile(), allergies: ['peanuts', 'milk'] } });
    expect(both).toHaveLength(2);
    expect(checkPlan(p, { health: { ...emptyHealthProfile(), allergies: ['peanuts'] } }).problems).toEqual([]);
  });

  it('checks gluten for celiac disease', () => {
    const pasta = meal({ name: 'Pasta', ingredients: [{ name: 'wholewheat pasta', qty: 80, unit: 'g', aisle: 'Grains & Pasta' }] });
    const w = planWarnings(plan([pasta, meal(), meal(), meal()]), { health: { ...emptyHealthProfile(), conditions: ['celiac'] } });
    expect(w).toHaveLength(1);
    expect(w[0]).toMatch(/wholewheat pasta/);
  });
});
