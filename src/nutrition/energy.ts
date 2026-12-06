// Energy expenditure estimates. Pure functions, metric units only.
// Mifflin-St Jeor is an ADULT equation: inputs outside the ranges below are rejected.

export type Sex = 'male' | 'female';

export const ACTIVITY_LEVELS = ['sedentary', 'light', 'moderate', 'active', 'very_active'] as const;
export type ActivityLevel = (typeof ACTIVITY_LEVELS)[number];

/** Standard activity multipliers applied to BMR to estimate TDEE. */
export const ACTIVITY_FACTORS: Record<ActivityLevel, number> = {
  sedentary: 1.2, // desk job, little or no exercise
  light: 1.375, // light exercise 1-3 days/week
  moderate: 1.55, // moderate exercise 3-5 days/week
  active: 1.725, // hard exercise 6-7 days/week
  very_active: 1.9, // physical job or two sessions a day
};

/** Plausible input ranges; outside these the formulas are not meaningful. */
export const BODY_LIMITS = {
  ageYears: { min: 18, max: 100 },
  heightCm: { min: 120, max: 230 },
  weightKg: { min: 30, max: 300 },
} as const;

export interface BodyStats {
  sex: Sex;
  ageYears: number;
  heightCm: number;
  weightKg: number;
}

/** Returns a list of problems with the inputs (empty = usable). */
export function checkBodyStats(b: BodyStats): string[] {
  const problems: string[] = [];
  if (b.sex !== 'male' && b.sex !== 'female') problems.push('sex must be "male" or "female"');
  for (const key of ['ageYears', 'heightCm', 'weightKg'] as const) {
    const v = b[key];
    const { min, max } = BODY_LIMITS[key];
    if (typeof v !== 'number' || !Number.isFinite(v)) problems.push(`${key} is not a number`);
    else if (v < min || v > max) problems.push(`${key} ${v} is outside ${min}-${max}`);
  }
  return problems;
}

function assertBodyStats(b: BodyStats) {
  const problems = checkBodyStats(b);
  if (problems.length) throw new RangeError(`Invalid body stats: ${problems.join('; ')}`);
}

/** Basal metabolic rate in kcal/day (Mifflin-St Jeor, unrounded). Throws RangeError on implausible inputs. */
export function bmrMifflinStJeor(b: BodyStats): number {
  assertBodyStats(b);
  return 10 * b.weightKg + 6.25 * b.heightCm - 5 * b.ageYears + (b.sex === 'male' ? 5 : -161);
}

export function activityFactor(level: ActivityLevel): number {
  const f = ACTIVITY_FACTORS[level];
  if (f === undefined) throw new RangeError(`Unknown activity level: ${String(level)}`);
  return f;
}

/** Total daily energy expenditure in kcal/day (BMR x activity factor, unrounded). */
export function tdee(b: BodyStats, level: ActivityLevel): number {
  return bmrMifflinStJeor(b) * activityFactor(level);
}
