// Glue between the saved profile (store) and the pure calculators.

import { ACTIVITY_LEVELS, checkBodyStats, type ActivityLevel, type Sex } from './energy';
import { assessHealth, normalizeHealthProfile, type HealthAssessment, type HealthProfile } from './safety';
import { GOALS, computeTargets, type Goal, type NutritionTargets } from './targets';

/** Structured body data entered in Settings. Every field optional; metric units. */
export interface BodyProfile {
  sex?: Sex;
  ageYears?: number;
  heightCm?: number;
  weightKg?: number;
  activity?: ActivityLevel;
  goal?: Goal;
}

const num = (x: unknown): number | undefined => (typeof x === 'number' && Number.isFinite(x) ? x : undefined);

/** Tolerant parser for saved/imported data. */
export function normalizeBodyProfile(x: unknown): BodyProfile {
  const o = (x && typeof x === 'object' ? x : {}) as Record<string, unknown>;
  return {
    sex: o.sex === 'male' || o.sex === 'female' ? o.sex : undefined,
    ageYears: num(o.ageYears),
    heightCm: num(o.heightCm),
    weightKg: num(o.weightKg),
    activity: (ACTIVITY_LEVELS as readonly unknown[]).includes(o.activity) ? (o.activity as ActivityLevel) : undefined,
    goal: (GOALS as readonly unknown[]).includes(o.goal) ? (o.goal as Goal) : undefined,
  };
}

export interface ProfileNutrition {
  health: HealthAssessment;
  /** null when data is missing/implausible, or when the adult formulas must not be used (see `reason`). */
  targets: NutritionTargets | null;
  reason?: 'incomplete' | 'invalid' | 'unreliable';
  /** Details for `invalid`. */
  problems: string[];
}

/** Everything the app can compute from the saved profile. Never throws. */
export function profileNutrition(body: BodyProfile | undefined, healthProfile: HealthProfile | undefined): ProfileNutrition {
  const b = normalizeBodyProfile(body);
  const minorByAge = b.ageYears !== undefined && b.ageYears < 18;
  const health = assessHealth(minorByAge ? { ...normalizeHealthProfile(healthProfile), minor: true } : healthProfile);
  const { sex, ageYears, heightCm, weightKg, activity, goal } = b;
  if (health.rules.targetsUnreliable) return { health, targets: null, reason: 'unreliable', problems: [] };
  if (!sex || ageYears === undefined || heightCm === undefined || weightKg === undefined || !activity || !goal) {
    return { health, targets: null, reason: 'incomplete', problems: [] };
  }
  const input = { sex, ageYears, heightCm, weightKg, activity, goal };
  const problems = checkBodyStats(input);
  if (problems.length) return { health, targets: null, reason: 'invalid', problems };
  return { health, targets: computeTargets(input, health.rules), problems: [] };
}

/** How far the plan's calories may be from the computed target before warning (fraction). */
export const TARGET_DEVIATION_TOLERANCE = 0.07;

/** Compare the plan's nutrition numbers (written by the coach) with the app-computed targets. Warnings only. */
export function targetDeviationWarnings(
  planNutrition: { calories: number; proteinG: number },
  targets: NutritionTargets,
): string[] {
  const out: string[] = [];
  if (planNutrition.calories < targets.calorieFloor) {
    out.push(`plan calories ${planNutrition.calories} are below the safety floor of ${targets.calorieFloor} kcal`);
  } else if (Math.abs(planNutrition.calories - targets.calories) / targets.calories > TARGET_DEVIATION_TOLERANCE) {
    out.push(`plan calories ${planNutrition.calories} differ from the computed target ${targets.calories} kcal`);
  }
  if (targets.proteinCapped && planNutrition.proteinG > targets.proteinG) {
    out.push(`plan protein ${planNutrition.proteinG} g is above the limit of ${targets.proteinG} g set by the health profile`);
  }
  return out;
}

const GOAL_TAG: Record<Goal, string> = { fat_loss: 'goal:cut', maintenance: 'goal:maintain', muscle_gain: 'goal:gain' };
const CONDITION_TAG: Record<string, string> = {
  diabetes: 'cond:diabetes',
  kidney_disease: 'cond:ckd',
  hypertension: 'cond:hypertension',
  dyslipidemia: 'cond:dyslipidemia',
  celiac: 'cond:celiac',
  ibd_ibs: 'cond:ibs',
  pregnancy: 'life:pregnancy',
  breastfeeding: 'life:lactation',
};

/**
 * Tags describing the profile, in the vocabulary of the nutrition knowledge base.
 * The server uses them to pick verified cards for plan building. No free text, no numbers.
 */
export function nutritionTags(body: BodyProfile | undefined, healthProfile: HealthProfile | undefined): string[] {
  const b = normalizeBodyProfile(body);
  const h = normalizeHealthProfile(healthProfile);
  const tags: string[] = [];
  if (b.goal) tags.push(GOAL_TAG[b.goal]);
  for (const c of h.conditions) if (CONDITION_TAG[c]) tags.push(CONDITION_TAG[c]);
  if (h.minor || (b.ageYears !== undefined && b.ageYears < 18)) tags.push('life:adolescent');
  if (b.ageYears !== undefined && b.ageYears >= 65) tags.push('life:older');
  if (h.eatingDisorderHistory) tags.push('cond:eating-disorder');
  return [...new Set(tags)];
}
