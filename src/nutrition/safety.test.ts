import { describe, expect, it } from 'vitest';
import { profileNutrition, targetDeviationWarnings } from './profile';
import { assessHealth, emptyHealthProfile, ingredientMatchesAllergen, isEmptyHealthProfile, normalizeFoodText, normalizeHealthProfile, type HealthProfile } from './safety';

const hp = (p: Partial<HealthProfile>): HealthProfile => ({ ...emptyHealthProfile(), ...p });
const body = { sex: 'female', ageYears: 30, heightCm: 165, weightKg: 60, activity: 'moderate', goal: 'fat_loss' } as const;

describe('assessHealth', () => {
  it('an empty or missing profile gives no restrictions and no notices', () => {
    for (const p of [undefined, null, emptyHealthProfile()]) {
      const a = assessHealth(p);
      expect(a.rules).toEqual({ noDeficit: false, proteinMaxGPerKg: null, targetsUnreliable: false });
      expect(a.warnings).toEqual([]);
      expect(a.avoid).toEqual([]);
    }
  });

  it('kidney disease caps protein at 0.8 g/kg', () => {
    const a = assessHealth(hp({ conditions: ['kidney_disease'] }));
    expect(a.rules.proteinMaxGPerKg).toBe(0.8);
    expect(a.rules.noDeficit).toBe(false);
    expect(a.warnings.join(' ')).toMatch(/nephrologist|dietitian/);
  });

  it('pregnancy, breastfeeding, minors and eating-disorder history forbid a deficit', () => {
    expect(assessHealth(hp({ conditions: ['pregnancy'] })).rules).toMatchObject({ noDeficit: true, targetsUnreliable: true });
    expect(assessHealth(hp({ conditions: ['breastfeeding'] })).rules).toMatchObject({ noDeficit: true, targetsUnreliable: true });
    expect(assessHealth(hp({ minor: true })).rules).toMatchObject({ noDeficit: true, targetsUnreliable: true });
    expect(assessHealth(hp({ eatingDisorderHistory: true })).rules).toMatchObject({ noDeficit: true, targetsUnreliable: false });
  });

  it('other conditions only add notices, each with a referral', () => {
    for (const c of ['diabetes', 'hypertension', 'dyslipidemia', 'ibd_ibs'] as const) {
      const a = assessHealth(hp({ conditions: [c] }));
      expect(a.rules).toEqual({ noDeficit: false, proteinMaxGPerKg: null, targetsUnreliable: false });
      expect(a.warnings.length).toBeGreaterThanOrEqual(2);
      expect(a.warnings.join(' ')).toMatch(/doctor|dietitian|diabetes team/);
    }
  });

  it('collects foods to avoid, including gluten for celiac disease', () => {
    const a = assessHealth(hp({ allergies: ['peanuts', 'Peanuts'], intolerances: ['lactose'], conditions: ['celiac'] }));
    expect(a.avoid).toEqual(['peanuts', 'lactose', 'gluten']);
    expect(a.warnings[0]).toMatch(/^ALLERGIES/);
  });

  it('mentions medications without advising on them', () => {
    expect(assessHealth(hp({ medications: ['example-drug'] })).warnings.join(' ')).toMatch(/example-drug.*pharmacist/);
  });

  it('combines rules', () => {
    const a = assessHealth(hp({ conditions: ['kidney_disease', 'pregnancy'], eatingDisorderHistory: true }));
    expect(a.rules).toEqual({ noDeficit: true, proteinMaxGPerKg: 0.8, targetsUnreliable: true });
  });
});

describe('normalizeHealthProfile', () => {
  it('survives garbage and unknown values', () => {
    expect(normalizeHealthProfile(undefined)).toEqual(emptyHealthProfile());
    expect(normalizeHealthProfile('nope')).toEqual(emptyHealthProfile());
    expect(normalizeHealthProfile({ allergies: 'nuts', conditions: ['diabetes', 'flu', 3], minor: 'yes', medications: [' a ', '', 'a'] })).toEqual(
      hp({ conditions: ['diabetes'], medications: ['a'] }),
    );
    expect(isEmptyHealthProfile(emptyHealthProfile())).toBe(true);
    expect(isEmptyHealthProfile(hp({ minor: true }))).toBe(false);
  });
});

describe('allergen matching', () => {
  it('normalises case, accents, punctuation and plurals', () => {
    expect(normalizeFoodText('  Crème-Fraîche, Eggs & Tomatoes ')).toBe('creme fraiche egg tomato');
  });
  it('matches the allergen word itself', () => {
    expect(ingredientMatchesAllergen('Kiwi fruit', 'kiwi')).toBe(true);
    expect(ingredientMatchesAllergen('eggs', 'Egg')).toBe(true);
    expect(ingredientMatchesAllergen('chicken breast', 'kiwi')).toBe(false);
    expect(ingredientMatchesAllergen('eggplant', 'egg')).toBe(false);
    expect(ingredientMatchesAllergen('anything', '  ')).toBe(false);
  });
  it('knows common allergen families, also from Italian input', () => {
    expect(ingredientMatchesAllergen('greek yogurt', 'milk')).toBe(true);
    expect(ingredientMatchesAllergen('greek yogurt', 'latte')).toBe(true);
    expect(ingredientMatchesAllergen('buttermilk', 'lactose')).toBe(true);
    expect(ingredientMatchesAllergen('almonds', 'frutta a guscio')).toBe(true);
    expect(ingredientMatchesAllergen('wholemeal bread', 'gluten')).toBe(true);
    expect(ingredientMatchesAllergen('rolled oats', 'gluten')).toBe(true);
    expect(ingredientMatchesAllergen('king prawns', 'crostacei')).toBe(true);
    expect(ingredientMatchesAllergen('tinned tuna', 'fish')).toBe(true);
    expect(ingredientMatchesAllergen('tofu', 'soia')).toBe(true);
    expect(ingredientMatchesAllergen('tahini', 'sesame')).toBe(true);
    expect(ingredientMatchesAllergen('peanut butter', 'arachidi')).toBe(true);
  });
  it('skips known look-alikes', () => {
    expect(ingredientMatchesAllergen('peanut butter', 'milk')).toBe(false);
    expect(ingredientMatchesAllergen('coconut milk', 'milk')).toBe(false);
    expect(ingredientMatchesAllergen('coconut', 'nuts')).toBe(false);
    expect(ingredientMatchesAllergen('butternut squash', 'nuts')).toBe(false);
    expect(ingredientMatchesAllergen('gluten-free pasta', 'gluten')).toBe(false);
    expect(ingredientMatchesAllergen('goat cheese', 'gluten')).toBe(false);
    expect(ingredientMatchesAllergen('buckwheat', 'wheat')).toBe(false);
    expect(ingredientMatchesAllergen('prawns', 'fish')).toBe(false);
  });
});

describe('profileNutrition', () => {
  it('needs every body field', () => {
    expect(profileNutrition(undefined, undefined)).toMatchObject({ targets: null, reason: 'incomplete' });
    expect(profileNutrition({ ...body, goal: undefined }, undefined).reason).toBe('incomplete');
  });
  it('computes targets and applies the health rules', () => {
    expect(profileNutrition(body, undefined).targets?.appliedGoal).toBe('fat_loss');
    const ed = profileNutrition(body, hp({ eatingDisorderHistory: true })).targets;
    expect(ed?.deficitBlocked).toBe(true);
    const kidney = profileNutrition(body, hp({ conditions: ['kidney_disease'] })).targets;
    expect(kidney?.proteinG).toBe(45); // 0.8 x 60 = 48 -> rounded down
  });
  it('reports implausible data instead of throwing', () => {
    const r = profileNutrition({ ...body, heightCm: 1.65 }, undefined);
    expect(r.targets).toBeNull();
    expect(r.reason).toBe('invalid');
    expect(r.problems).toHaveLength(1);
    expect(profileNutrition({ ...body, sex: 'x' as never, ageYears: 'old' as never }, undefined).reason).toBe('incomplete');
  });
  it('gives no adult-formula targets for pregnancy, breastfeeding or minors', () => {
    expect(profileNutrition(body, hp({ conditions: ['pregnancy'] }))).toMatchObject({ targets: null, reason: 'unreliable' });
    const minor = profileNutrition({ ...body, ageYears: 16 }, undefined);
    expect(minor).toMatchObject({ targets: null, reason: 'unreliable' });
    expect(minor.health.rules.noDeficit).toBe(true);
  });
  it('flags plans that ignore the computed targets', () => {
    const t = profileNutrition(body, hp({ conditions: ['kidney_disease'] })).targets!;
    expect(targetDeviationWarnings({ calories: t.calories, proteinG: t.proteinG }, t)).toEqual([]);
    expect(targetDeviationWarnings({ calories: 1000, proteinG: 120 }, t)).toHaveLength(2);
    expect(targetDeviationWarnings({ calories: t.calories + 400, proteinG: 40 }, t)).toHaveLength(1);
  });
});
