import { describe, expect, it } from 'vitest';
import { NUTRITION_CONSTANTS as C, computeTargets, referenceWeightKg, type TargetInput } from './targets';

const man: TargetInput = { sex: 'male', ageYears: 30, heightCm: 180, weightKg: 80, activity: 'moderate', goal: 'maintenance' };
const kcalOf = (t: { proteinG: number; carbsG: number; fatG: number }) => 4 * t.proteinG + 4 * t.carbsG + 9 * t.fatG;

describe('computeTargets', () => {
  it('maintenance = TDEE, protein 1.6 g/kg, carbs by difference', () => {
    const t = computeTargets(man);
    expect(t.bmr).toBe(1780);
    expect(t.tdee).toBe(2759);
    expect(t.calories).toBe(2760);
    expect(t.proteinG).toBe(130); // 1.6 x 80 = 128 -> 130
    expect(t.fatG).toBe(75); // 25% of 2760 / 9 = 76.7 -> 75
    expect(t.carbsG).toBe(390); // (2760 - 520 - 675) / 4 = 391 -> 390
    expect(t.warnings).toEqual([]);
    expect(t.floorApplied).toBe(false);
  });

  it('fat loss: prudent deficit and the highest protein', () => {
    const t = computeTargets({ ...man, goal: 'fat_loss' });
    expect(t.calories).toBe(2350); // 2759 x 0.85 = 2345
    expect(t.proteinG).toBe(160);
    expect(t.calories).toBeGreaterThanOrEqual(t.calorieFloor);
  });

  it('muscle gain: small surplus', () => {
    const t = computeTargets({ ...man, goal: 'muscle_gain' });
    expect(t.calories).toBe(2970); // 2759 x 1.075 = 2966
    expect(t.proteinG).toBe(145); // 1.8 x 80 = 144
  });

  it('keeps the constants inside the documented ranges', () => {
    expect(C.energyAdjustment.fat_loss).toBeGreaterThanOrEqual(-0.2);
    expect(C.energyAdjustment.fat_loss).toBeLessThanOrEqual(-0.15);
    expect(C.energyAdjustment.muscle_gain).toBeGreaterThanOrEqual(0.05);
    expect(C.energyAdjustment.muscle_gain).toBeLessThanOrEqual(0.1);
    for (const g of Object.values(C.proteinGPerKg)) {
      expect(g).toBeGreaterThanOrEqual(1.6);
      expect(g).toBeLessThanOrEqual(2.2);
    }
    expect(C.proteinGPerKg.fat_loss).toBe(Math.max(...Object.values(C.proteinGPerKg)));
  });

  it('macros always add up to the calories within 7% and fat stays above its minimums', () => {
    for (const sex of ['male', 'female'] as const)
      for (const weightKg of [45, 60, 80, 110, 160])
        for (const heightCm of [150, 170, 195])
          for (const activity of ['sedentary', 'moderate', 'very_active'] as const)
            for (const goal of ['fat_loss', 'maintenance', 'muscle_gain'] as const) {
              const t = computeTargets({ sex, ageYears: 40, heightCm, weightKg, activity, goal });
              expect(Math.abs(kcalOf(t) - t.calories) / t.calories).toBeLessThan(0.07);
              expect(t.calories).toBeGreaterThanOrEqual(t.calorieFloor);
              expect(t.fatG * 9).toBeGreaterThanOrEqual(C.fatMinEnergyShare * t.calories - 1);
              expect(t.fatG).toBeGreaterThanOrEqual(C.fatMinGPerKg * referenceWeightKg({ heightCm, weightKg }) - 1);
              expect(t.carbsG).toBeGreaterThan(0);
            }
  });

  it('never goes below 1200 kcal for a small sedentary woman and flags it', () => {
    const t = computeTargets({ sex: 'female', ageYears: 60, heightCm: 150, weightKg: 45, activity: 'sedentary', goal: 'fat_loss' });
    // BMR 926.5, TDEE 1112 -> deficit would be 945
    expect(t.calories).toBe(1200);
    expect(t.floorApplied).toBe(true);
    expect(t.warnings.join(' ')).toMatch(/medical supervision/);
  });

  it('uses 1500 kcal as the floor for men', () => {
    const t = computeTargets({ sex: 'male', ageYears: 70, heightCm: 160, weightKg: 50, activity: 'sedentary', goal: 'fat_loss' });
    expect(t.calorieFloor).toBe(1500);
    expect(t.calories).toBe(1500);
    expect(t.floorApplied).toBe(true);
  });

  it('uses BMR as the floor when it is higher than the sex minimum', () => {
    // The -15% default cannot reach BMR (1.2 x 0.85 > 1), so check the floor value itself.
    const t = computeTargets({ ...man, weightKg: 120, activity: 'sedentary', goal: 'fat_loss' });
    expect(t.calorieFloor).toBe(t.bmr);
    expect(t.calories).toBeGreaterThanOrEqual(t.bmr);
    expect(t.floorApplied).toBe(false);
  });

  it('caps the weight used for protein/fat at BMI 25', () => {
    expect(referenceWeightKg({ heightCm: 180, weightKg: 80 })).toBe(80);
    expect(referenceWeightKg({ heightCm: 180, weightKg: 150 })).toBeCloseTo(81);
    const t = computeTargets({ ...man, weightKg: 150, goal: 'fat_loss' });
    expect(t.proteinG).toBe(160); // 2.0 x 81, not 300
  });

  it('noDeficit rule turns fat loss into maintenance', () => {
    const t = computeTargets({ ...man, goal: 'fat_loss' }, { noDeficit: true });
    expect(t.calories).toBe(2760);
    expect(t.appliedGoal).toBe('maintenance');
    expect(t.deficitBlocked).toBe(true);
    expect(computeTargets({ ...man, goal: 'muscle_gain' }, { noDeficit: true }).deficitBlocked).toBe(false);
  });

  it('protein cap rule limits protein and never rounds above the cap', () => {
    const t = computeTargets({ ...man, weightKg: 78, goal: 'fat_loss' }, { proteinMaxGPerKg: 0.8 });
    expect(t.proteinG).toBe(60); // 0.8 x 78 = 62.4 -> rounded DOWN
    expect(t.proteinCapped).toBe(true);
    expect(Math.abs(kcalOf(t) - t.calories) / t.calories).toBeLessThan(0.07);
    expect(computeTargets(man, { proteinMaxGPerKg: 3 }).proteinCapped).toBe(false);
  });

  it('rejects invalid input', () => {
    expect(() => computeTargets({ ...man, weightKg: 500 })).toThrow(RangeError);
    expect(() => computeTargets({ ...man, goal: 'shred' as never })).toThrow(RangeError);
  });
});
