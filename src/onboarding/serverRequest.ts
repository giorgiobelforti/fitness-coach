// Richiesta al modello per il piano del primo avvio. La costruisce il SERVER (worker/src/onboarding.ts)
// dalle sole risposte validate: il telefono non può mandare prompt o parametri liberi.
import { zodOutputFormat } from '@anthropic-ai/sdk/helpers/zod';
import { PlanSchema } from '../planSchema';
import type { Answers } from './answers';
import { buildLocalPlan, profileLine } from './localPlan';
import { targetsFor } from './nutrition';
import { safetyFor } from './safety';

export const ONBOARDING_MODEL = 'claude-sonnet-5-5';
/** Tetto di token in uscita per una generazione (misurato: 12k per 4 giorni da 60 min; sotto 21.333 l'SDK accetta la chiamata senza streaming). */
export const ONBOARDING_MAX_TOKENS = 20000;
/** Prezzi Sonnet 5.5 in dollari per milione di token (docs/knowledge/wiki/costi.md). */
export const PRICE_IN = 2;
export const PRICE_OUT = 10;

export function costUsd(usage: { input_tokens?: number | null; output_tokens?: number | null; cache_read_input_tokens?: number | null; cache_creation_input_tokens?: number | null }): number {
  const inp = (usage.input_tokens ?? 0) + (usage.cache_creation_input_tokens ?? 0) * 1.25 + (usage.cache_read_input_tokens ?? 0) * 0.1;
  return (inp * PRICE_IN + (usage.output_tokens ?? 0) * PRICE_OUT) / 1e6;
}

const SYSTEM = `You are "Coach", an expert strength & conditioning coach and sports nutritionist inside an Italian fitness app.
A new user has just answered 7 onboarding questions. Write their first 4-week plan as JSON matching the schema.

You receive a DRAFT plan built by the app's rule engine from the answers. The draft is already safe and correct:
keep its structure (same weekdays and number of training sessions, same session length, same nutrition targets)
and improve it:
- pick the best exercises for the goal, level, equipment and limits (only equipment the user has);
- cues: one short, specific technique cue each, with double progression on the main lifts, and ALWAYS the effort as RIR (reps in reserve) in every main strength cue, in Italian (e.g. "Settimana 1: RIR 3, poi RIR 2; mai fino al cedimento");
- howTo: 3 very short steps for each MAIN exercise; [] for warm-up and cool-down items;
- media: the closest movement id from the illustration library ("none" if nothing is close);
- meals: 4 days, breakfast, lunch, snack, dinner (a 2nd snack only if needed for the calories); daily totals within ±10% of the calorie target and protein close to the target; respect diet and exclusions strictly; reuse ingredients across days so the shopping list stays short; quantities per single serving;
- coachNotes: 2 sentences to the user, warm and concrete. The app appends the safety messages itself.

Training rules (from the app's coach; checked by code):
- Limits keep useful work on the area, they only remove heavy loading and painful positions; pain rule: OK if pain stays at most 3/10 during the exercise and is not worse the next day.
  Knees: NO squats except box squat to a high bench / wall sit, NO lunges, split squats, jumps, leg extension, full leg press (reduced-range leg press is OK); keep at least one tolerated quad exercise per leg session (box squat to a high bench, reduced-range leg press, low step-up, wall sit).
  Back: NO deadlifts of any kind, barbell squats, barbell rows, standing presses, sit-ups/crunches. Shoulders: NO overhead work, dips, barbell bench, pike push-ups, upright rows.
- Equipment: dumbbells = no barbell, cables, machines, pull-up bar; bodyweight = also no dumbbells or kettlebells.
- Beginner: no barbell lifts, no deadlifts except dumbbell Romanian deadlift, no diamond/pike push-ups, Bulgarian split squats or pull-ups.
- Sets 1-5 per exercise; reps between 5 and 20; RIR in every main strength cue (week 1 RIR 3, then RIR 2 on compounds and 1-2 on isolation; never to failure on barbell compounds); at most one barbell deadlift-type hinge per session.
- Fat loss: cardio never replaces a strength exercise (strength preserves muscle in a deficit); isolation rest at least 60 s.
- If the health screening has any answer: light plan only, 2 sets, RIR 4 or more in every cue, NO intervals (only easy walking/cycling and mobility).

Rules that must hold (they are checked by code, a plan that breaks them is thrown away):
- week: exactly 7 days Mon..Sun; training days (type "gym") exactly as in the draft; at least one "rest" day.
- nutrition.calories/proteinG/carbsG/fatG/waterL: exactly the given targets.
- No ingredient forbidden by the diet or exclusions (e.g. vegan: no meat, fish, dairy, eggs, honey; lactose-free: no milk/yogurt/cheese/whey unless soy/oat/lactose-free; gluten-free: no pasta/bread/oats/granola/couscous unless gluten-free; nut-free: no nuts or peanut butter).
- Keep it short: no extra text outside the JSON.

Language: every text the user reads is in Italian (title, summary, goals, day titles and focus, cues, howTo, meal names, steps, guidelines, coachNotes, athleteProfile).
Exercise names: keep the draft's English names when you keep an exercise (the app translates them and matches the illustration); new exercises may be named in Italian.
Ingredient names: generic English shopping names, singular/plural as in the draft (they match the store catalogue; the app translates them).`;

/** Parametri completi della richiesta (model, system, messages, output_config). */
export function onboardingRequest(a: Answers) {
  const tg = targetsFor(a);
  const draft = buildLocalPlan(a);
  // la bozza senza i testi ovvi (meno token in entrata)
  const safe = safetyFor(a);
  const safety = [
    safe.lightTraining ? 'Health screening positive: light training only (RIR 4+, no intervals).' : '',
    safe.noDeficit ? 'No calorie deficit for this user (minor, underweight, pregnancy, eating disorder history or medical condition): the targets are maintenance, never suggest dieting.' : '',
    safe.hideNumbers ? 'Do not mention calories or grams in any text: balanced regular meals only.' : '',
  ].filter(Boolean).join('\n');
  const user = `Onboarding answers (validated):
${JSON.stringify(a)}

Athlete profile (Italian): ${profileLine(a)}

Nutrition targets (computed, use exactly): ${JSON.stringify({ calories: tg.calories, proteinG: tg.proteinG, carbsG: tg.carbsG, fatG: tg.fatG, waterL: tg.waterL })}

${safety ? `Safety (mandatory):\n${safety}\n\n` : ''}DRAFT plan:
${JSON.stringify(draft)}`;
  const { parse: _parse, ...format } = zodOutputFormat(PlanSchema);
  void _parse;
  return {
    model: ONBOARDING_MODEL,
    max_tokens: ONBOARDING_MAX_TOKENS,
    system: [{ type: 'text' as const, text: SYSTEM, cache_control: { type: 'ephemeral' as const } }],
    messages: [{ role: 'user' as const, content: user }],
    output_config: { effort: 'low' as const, format },
  };
}
