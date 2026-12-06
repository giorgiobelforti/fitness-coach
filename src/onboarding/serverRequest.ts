// Richiesta al modello per il piano del primo avvio. La costruisce il SERVER (worker/src/onboarding.ts)
// dalle sole risposte validate: il telefono non può mandare prompt o parametri liberi.
import { zodOutputFormat } from '@anthropic-ai/sdk/helpers/zod';
import { PlanSchema } from '../planSchema';
import type { Answers } from './answers';
import { buildLocalPlan, profileLine } from './localPlan';
import { targetsFor } from './nutrition';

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
- pick the best exercises for the goal, level, equipment and limits (only equipment the user has; never exercises that load an indicated painful area);
- cues: one short, specific technique cue each, with double progression on the main lifts;
- howTo: 3 very short steps for each MAIN exercise; [] for warm-up and cool-down items;
- media: the closest movement id from the illustration library ("none" if nothing is close);
- meals: 4 days, breakfast, lunch, snack, dinner (a 2nd snack only if needed for the calories); daily totals within ±10% of the calorie target and protein close to the target; respect diet and exclusions strictly; reuse ingredients across days so the shopping list stays short; quantities per single serving;
- coachNotes: 2 sentences to the user, warm and concrete; if they indicated a limit, tell them to stop and see a physiotherapist or doctor in case of sharp pain.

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
  const user = `Onboarding answers (validated):
${JSON.stringify(a)}

Athlete profile (Italian): ${profileLine(a)}

Nutrition targets (computed, use exactly): ${JSON.stringify({ calories: tg.calories, proteinG: tg.proteinG, carbsG: tg.carbsG, fatG: tg.fatG, waterL: tg.waterL })}

DRAFT plan:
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
