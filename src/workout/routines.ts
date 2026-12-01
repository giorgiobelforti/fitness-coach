import { defaultPlan } from '../defaultPlan';
import type { Exercise, Plan } from '../planSchema';

/** The plan's daily mobility routine, or the starter routine if the plan has none. */
export function getDailyMobility(plan: Plan): Exercise[] {
  return Array.isArray(plan.dailyMobility) && plan.dailyMobility.length > 0 ? plan.dailyMobility : defaultPlan.dailyMobility;
}
