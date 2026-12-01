import { z } from 'zod/v4';
import { MEDIA_IDS } from './exercises/library';

// Keep this schema structured-outputs friendly: plain types and enums,
// every field required, no numeric/length constraints (validated in code instead).

export const WEEKDAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'] as const;
export const AISLES = [
  'Produce',
  'Meat & Fish',
  'Dairy & Eggs',
  'Bakery',
  'Grains & Pasta',
  'Tins & Jars',
  'Frozen',
  'Nuts & Seeds',
  'Condiments & Spices',
  'Other',
] as const;

export const ExerciseSchema = z.object({
  name: z.string(),
  section: z.enum(['warmup', 'main', 'cooldown']),
  kind: z.enum(['strength', 'mobility', 'yoga', 'cardio']),
  sets: z.int().describe('Number of sets/rounds (1 for a single timed hold or flow).'),
  reps: z.string().describe('Reps per set, e.g. "8-10", "12 each side", or "-" when timed.'),
  holdSec: z.int().describe('Seconds per set for timed holds/poses/intervals; 0 if rep-based.'),
  restSec: z.int().describe('Rest between sets in seconds; 0 for flows.'),
  cue: z.string().describe('One short coaching/form cue.'),
  media: z
    .enum(['none', ...MEDIA_IDS] as [string, ...string[]])
    .describe('Closest movement from the app\'s illustration library (shown as an animation/picture). Use "cardio" for bike/run/row/walk and "none" if nothing is close.'),
  howTo: z.array(z.string()).describe('3-4 very short steps explaining how to do the exercise, for someone who has never done it.'),
});

export const DaySchema = z.object({
  weekday: z.enum(WEEKDAYS),
  type: z.enum(['gym', 'yoga', 'mobility', 'cardio', 'rest']),
  title: z.string().describe('e.g. "Push – chest, shoulders, triceps"'),
  focus: z.string().describe('One-line purpose of the session.'),
  durationMin: z.int(),
  exercises: z.array(ExerciseSchema),
});

export const IngredientSchema = z.object({
  name: z.string().describe('Generic shopping name, singular, lowercase, e.g. "chicken breast", "rolled oats".'),
  qty: z.number().describe('Quantity for ONE serving of this meal.'),
  unit: z.enum(['g', 'ml', 'pcs', 'tbsp', 'tsp']),
  aisle: z.enum(AISLES),
});

export const MealSchema = z.object({
  slot: z.enum(['breakfast', 'lunch', 'dinner', 'snack']),
  name: z.string(),
  kcal: z.int(),
  proteinG: z.int(),
  carbsG: z.int(),
  fatG: z.int(),
  prepMin: z.int(),
  ingredients: z.array(IngredientSchema),
  steps: z.array(z.string()),
});

export const PlanSchema = z.object({
  title: z.string().describe('Short name for this training block.'),
  summary: z.string().describe('2-3 sentences: what this block is about and why.'),
  athleteProfile: z
    .string()
    .describe(
      'Concise running profile of the athlete (age, sex, height, weight, experience, goals, schedule, equipment, injuries, food preferences). Carried into future check-ins.',
    ),
  goals: z.array(z.string()).describe('3-5 concrete, measurable goals for this block.'),
  trainingDaysPerWeek: z.int(),
  week: z.array(DaySchema).describe('Exactly 7 days, Mon..Sun in order.'),
  dailyMobility: z
    .array(ExerciseSchema)
    .describe('A 8-12 minute mobility routine to do every day (e.g. morning).'),
  nutrition: z.object({
    calories: z.int(),
    proteinG: z.int(),
    carbsG: z.int(),
    fatG: z.int(),
    waterL: z.number(),
    guidelines: z.array(z.string()),
  }),
  mealPlan: z
    .array(z.object({ day: z.int(), meals: z.array(MealSchema) }))
    .describe('Exactly 4 days of meals that rotate. Ingredient quantities are per single serving.'),
  checkInDays: z.int().describe('Days until the next coach check-in, usually 14.'),
  coachNotes: z.string().describe('Short personal note from the coach about this block.'),
});

export type Exercise = z.infer<typeof ExerciseSchema>;
export type Day = z.infer<typeof DaySchema>;
export type Ingredient = z.infer<typeof IngredientSchema>;
export type Meal = z.infer<typeof MealSchema>;
export type Plan = z.infer<typeof PlanSchema>;
export type Weekday = (typeof WEEKDAYS)[number];

/** Extra sanity checks the JSON schema can't express. Returns a list of problems. */
export function validatePlan(plan: Plan): string[] {
  const problems: string[] = [];
  if (plan.week.length !== 7) problems.push(`week has ${plan.week.length} days, expected 7`);
  WEEKDAYS.forEach((d, i) => {
    if (plan.week[i] && plan.week[i].weekday !== d) problems.push(`week[${i}] is ${plan.week[i].weekday}, expected ${d}`);
  });
  if (plan.mealPlan.length < 1) problems.push('meal plan is empty');
  for (const md of plan.mealPlan) {
    if (md.meals.length === 0) problems.push(`meal day ${md.day} has no meals`);
  }
  return problems;
}

/** Sort/patch week into Mon..Sun order, filling missing days with rest. */
export function normalizePlan(plan: Plan): Plan {
  const week = WEEKDAYS.map(
    (d) =>
      plan.week.find((x) => x.weekday === d) ?? {
        weekday: d,
        type: 'rest' as const,
        title: 'Rest day',
        focus: 'Recover: walk, sleep, eat well.',
        durationMin: 0,
        exercises: [],
      },
  );
  return { ...plan, week };
}
