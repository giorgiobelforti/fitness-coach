import { describe, expect, it } from 'vitest';
import { ACTIVITY_FACTORS, BODY_LIMITS, bmrMifflinStJeor, checkBodyStats, tdee, type BodyStats } from './energy';

const man: BodyStats = { sex: 'male', ageYears: 30, heightCm: 180, weightKg: 80 };
const woman: BodyStats = { sex: 'female', ageYears: 30, heightCm: 165, weightKg: 60 };

describe('BMR (Mifflin-St Jeor)', () => {
  it('matches the formula for men and women', () => {
    expect(bmrMifflinStJeor(man)).toBe(10 * 80 + 6.25 * 180 - 5 * 30 + 5); // 1780
    expect(bmrMifflinStJeor(woman)).toBe(10 * 60 + 6.25 * 165 - 5 * 30 - 161); // 1320.25
  });
  it('differs by exactly 166 kcal between sexes for the same body', () => {
    expect(bmrMifflinStJeor(man) - bmrMifflinStJeor({ ...man, sex: 'female' })).toBe(166);
  });
  it('accepts the range boundaries', () => {
    expect(() => bmrMifflinStJeor({ ...man, ageYears: BODY_LIMITS.ageYears.min })).not.toThrow();
    expect(() => bmrMifflinStJeor({ ...man, weightKg: BODY_LIMITS.weightKg.max })).not.toThrow();
  });
  it('rejects implausible or non-numeric inputs', () => {
    expect(() => bmrMifflinStJeor({ ...man, ageYears: 17 })).toThrow(RangeError);
    expect(() => bmrMifflinStJeor({ ...man, heightCm: 1.8 })).toThrow(RangeError); // metres instead of cm
    expect(() => bmrMifflinStJeor({ ...man, weightKg: 0 })).toThrow(RangeError);
    expect(() => bmrMifflinStJeor({ ...man, weightKg: Number.NaN })).toThrow(RangeError);
    expect(() => bmrMifflinStJeor({ ...man, sex: 'other' as never })).toThrow(RangeError);
    expect(checkBodyStats({ ...man, ageYears: 120, heightCm: 500 })).toHaveLength(2);
    expect(checkBodyStats(man)).toEqual([]);
  });
});

describe('TDEE', () => {
  it('uses the standard activity factors', () => {
    expect(ACTIVITY_FACTORS).toEqual({ sedentary: 1.2, light: 1.375, moderate: 1.55, active: 1.725, very_active: 1.9 });
    expect(tdee(man, 'sedentary')).toBeCloseTo(1780 * 1.2);
    expect(tdee(man, 'moderate')).toBeCloseTo(2759);
    expect(tdee(woman, 'very_active')).toBeCloseTo(1320.25 * 1.9);
  });
  it('rejects an unknown activity level', () => {
    expect(() => tdee(man, 'extreme' as never)).toThrow(RangeError);
  });
});
