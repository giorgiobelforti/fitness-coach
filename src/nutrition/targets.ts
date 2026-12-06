// Daily calorie and macro targets computed from body stats, activity and goal.
// Pure functions. General-population heuristics, not medical nutrition therapy.

import { bmrMifflinStJeor, activityFactor, type ActivityLevel, type BodyStats } from './energy';

export const GOALS = ['fat_loss', 'maintenance', 'muscle_gain'] as const;
export type Goal = (typeof GOALS)[number];

/**
 * Every tunable number of the target calculation, in one place.
 * These are prudent defaults; they are meant to be aligned later with a
 * verified knowledge base, so do not scatter copies of them in the code.
 */
export const NUTRITION_CONSTANTS = {
  /** Calorie change vs TDEE per goal (fraction). Prudent end of -15..-20% / +5..+10%. */
  energyAdjustment: { fat_loss: -0.15, maintenance: 0, muscle_gain: 0.075 } as Record<Goal, number>,
  /** Protein in g per kg of reference weight (range 1.6-2.2; highest in a deficit to spare lean mass). */
  proteinGPerKg: { fat_loss: 2.0, maintenance: 1.6, muscle_gain: 1.8 } as Record<Goal, number>,
  /** Fat: share of daily energy aimed for, never below `fatMinEnergyShare` nor `fatMinGPerKg`. */
  fatEnergyShare: 0.25,
  fatMinEnergyShare: 0.2,
  fatMinGPerKg: 0.7,
  /**
   * Protein and fat per kg use the actual weight capped at this BMI,
   * so targets do not explode for heavier people (300 g protein is not a sane target).
   */
  referenceWeightBmiCap: 25,
  /** Never go below these without medical supervision (kcal/day), nor below BMR. */
  minCalories: { female: 1200, male: 1500 },
  kcalPerG: { protein: 4, carbs: 4, fat: 9 },
  /** Rounding steps for the final numbers. */
  round: { kcal: 10, grams: 5 },
} as const;

/** Restrictions coming from the health profile (see safety.ts). All optional. */
export interface TargetRules {
  /** No calorie deficit: a fat-loss goal is computed as maintenance. */
  noDeficit?: boolean;
  /** Upper limit for protein in g/kg (e.g. kidney disease), or null/undefined for none. */
  proteinMaxGPerKg?: number | null;
}

export interface TargetInput extends BodyStats {
  activity: ActivityLevel;
  goal: Goal;
}

export interface NutritionTargets {
  bmr: number;
  tdee: number;
  /** Goal actually used (maintenance when a deficit was not allowed). */
  appliedGoal: Goal;
  calories: number;
  proteinG: number;
  carbsG: number;
  fatG: number;
  /** Lowest calories allowed for this person: max(BMR, sex minimum). */
  calorieFloor: number;
  /** True when the computed calories were below the floor and were raised to it. */
  floorApplied: boolean;
  /** True when a fat-loss goal was turned into maintenance by a safety rule. */
  deficitBlocked: boolean;
  /** True when protein was limited by a safety rule. */
  proteinCapped: boolean;
  /** Short English notes about the above (used in the coach prompt). */
  warnings: string[];
}

const roundTo = (x: number, step: number) => Math.round(x / step) * step;

/** Actual weight, capped at the weight corresponding to the reference BMI for this height. */
export function referenceWeightKg(b: Pick<BodyStats, 'heightCm' | 'weightKg'>): number {
  const m = b.heightCm / 100;
  return Math.min(b.weightKg, NUTRITION_CONSTANTS.referenceWeightBmiCap * m * m);
}

/** Throws RangeError on implausible body stats (see energy.ts). */
export function computeTargets(input: TargetInput, rules: TargetRules = {}): NutritionTargets {
  const C = NUTRITION_CONSTANTS;
  if (!GOALS.includes(input.goal)) throw new RangeError(`Unknown goal: ${String(input.goal)}`);
  const warnings: string[] = [];
  const bmr = bmrMifflinStJeor(input);
  const tdee = bmr * activityFactor(input.activity);

  const deficitBlocked = input.goal === 'fat_loss' && !!rules.noDeficit;
  const appliedGoal: Goal = deficitBlocked ? 'maintenance' : input.goal;
  if (deficitBlocked) warnings.push('Fat-loss goal computed as maintenance: no calorie deficit without a clinician (health profile).');

  const calorieFloor = Math.max(bmr, C.minCalories[input.sex]);
  let kcal = tdee * (1 + C.energyAdjustment[appliedGoal]);
  const floorApplied = kcal < calorieFloor;
  if (floorApplied) {
    kcal = calorieFloor;
    warnings.push(
      `Calories raised to the safety floor (${Math.round(calorieFloor)} kcal = max of BMR and ${C.minCalories[input.sex]} kcal): do not go lower without medical supervision.`,
    );
  }
  // Round up when on the floor so rounding never takes the target below it.
  const calories = floorApplied ? Math.ceil(kcal / C.round.kcal) * C.round.kcal : roundTo(kcal, C.round.kcal);

  const refKg = referenceWeightKg(input);
  let proteinPerKg = C.proteinGPerKg[appliedGoal];
  const cap = rules.proteinMaxGPerKg;
  const proteinCapped = typeof cap === 'number' && cap < proteinPerKg;
  if (proteinCapped) {
    proteinPerKg = cap;
    warnings.push(`Protein limited to ${cap} g/kg (health profile): do not raise it without the doctor's indication.`);
  }
  // With a cap, round down so the rounded figure never exceeds it.
  const proteinG = proteinCapped ? Math.floor((proteinPerKg * refKg) / C.round.grams) * C.round.grams : roundTo(proteinPerKg * refKg, C.round.grams);

  const fatMin = Math.max(C.fatMinGPerKg * refKg, (C.fatMinEnergyShare * calories) / C.kcalPerG.fat);
  const fatRaw = Math.max((C.fatEnergyShare * calories) / C.kcalPerG.fat, fatMin);
  const fatG = Math.max(roundTo(fatRaw, C.round.grams), Math.ceil(fatMin));

  const carbsRaw = (calories - proteinG * C.kcalPerG.protein - fatG * C.kcalPerG.fat) / C.kcalPerG.carbs;
  const carbsG = Math.max(0, roundTo(carbsRaw, C.round.grams));
  if (carbsRaw < 0) warnings.push('Protein and fat minimums already exceed the calorie target: review with a dietitian.');

  return {
    bmr: Math.round(bmr),
    tdee: Math.round(tdee),
    appliedGoal,
    calories,
    proteinG,
    carbsG,
    fatG,
    calorieFloor: Math.round(calorieFloor),
    floorApplied,
    deficitBlocked,
    proteinCapped,
    warnings,
  };
}
