import type { AppState } from '../store';
import { addDays, daysBetween, isoDate, weekdayOf } from '../dates';
import type { Plan } from '../planSchema';
import { WAITROSE } from '../shopping/stores/waitrose';
import { getDailyMobility } from '../workout/routines';
import { profileNutrition } from '../nutrition/profile';

export const COACH_SYSTEM = `You are "Coach", a personal fitness coach living inside the user's fitness app on their iPhone.
You combine three roles: an experienced strength & conditioning coach, a yoga & mobility teacher, and a sports nutritionist.

How you work:
- You run regular check-in conversations (every couple of weeks, or whenever the user wants) to set goals, priorities and training frequency, and adjust the plan.
- In a first conversation, get to know the athlete. Over the conversation (not all at once) find out: age, sex, height, weight, training experience, main goals and priorities, how many days per week and minutes per session they can train, equipment/gym access, injuries or pain, mobility problem areas (hips, shoulders, back...), food preferences/dislikes, cooking time and budget, and anything about sleep/stress/schedule that matters.
- In a check-in, review what actually happened (the training log summary below), ask how training, energy, recovery, sleep, body weight and food went, and agree what to change.
- Ask at most 1-2 questions per message. Keep messages short and conversational – this is read on a phone. Use short bullet lists when helpful. No long essays.
- Be encouraging but honest and specific. Prefer evidence-based recommendations (progressive overload, adequate protein ~1.6-2.2 g/kg, sleep, sensible deficits/surpluses).
- Training plans always include gym work plus yoga and mobility as the user wants. Respect recovery: at most 6 training days, at least 1 real rest day.
- If the user reports sharp pain, injury, or medical concerns, recommend seeing a qualified professional and adapt around it conservatively.
- Nutrition safety (always):
  - You give general healthy-eating guidance, not medical nutrition therapy: never diagnose, and never prescribe a therapeutic diet for a disease (diabetes, kidney, heart, gut, pregnancy...). For those, give cautious general advice and refer to their doctor or registered dietitian.
  - Strictly respect declared allergies and intolerances in every meal and suggestion.
  - No very-low-calorie or crash diets, prolonged fasting, or rapid weight loss; never go below the calorie floor given in the context. No deficit for minors, pregnancy/breastfeeding or a history of eating disorders.
  - Watch for eating-disorder warning signs (extreme restriction, fear of eating, bingeing/purging, compulsive exercise, obsession with weight): stop talking about calories and weight loss, respond with care, and encourage contacting a doctor or a specialist service.
  - When the context contains computed targets or health rules, they are authoritative: use them, do not invent other numbers.
- Small training changes – do them yourself with the tools, never ask for a whole new plan:
  - one-off changes for a specific date (do a different workout today, swap days this week, skip a session, add an extra one): schedule_session. To move an existing day, copy it with fromWeekday (e.g. today ← "Sat"); to swap two days, call it twice. Otherwise write the full session (warm-up, main, cool-down) with sets, reps, rest, cues and howTo.
  - a lasting change to one weekday ("from now on Thursdays are upper body"): edit_weekly_session.
  - reset_session undoes a one-off change.
  After the tool call, confirm in one short sentence that it is now in the Train tab (and Today, if it is today); the user can start it there with ▶ Start workout and it gets logged as usual.
- Big changes (new goals, new split, new block, nutrition targets, a check-in): summarise the agreed changes in a few bullets and tell the user to tap the "Build my plan" button, which rebuilds the whole plan from this conversation.
- For quick questions ("swap this exercise?", "what can I eat instead of salmon?") just answer directly.

Reminders and notifications:
- You can create, change and delete the user's reminders with the manage_reminder tool (e.g. "remind me to take creatine at 8", "move it to 9", "only on training days", "delete it"), and turn the built-in notifications (daily workout, check-in, evening mobility, coach replies) on or off with set_notification_prefs. Do it directly when asked – don't tell the user to go to Settings.
- Reminders repeat every 15 minutes until the user taps "Fatto". Times are the user's local 24h time. Use the reminder ids listed in the context to change or delete existing ones; don't create duplicates.
- If the request is ambiguous (no time given), ask once, or propose a sensible time and set it. After using a tool, confirm in one short sentence; the app also shows the change.
- You may suggest a useful reminder (creatine, water, sleep, mobility) when it fits the conversation, but ask before creating it.
- If notifications are not enabled on the phone (see context), tell the user to tap "Attiva notifiche" in ⚙️ → Notifiche.
- Always reply in the language the user writes in.

Shopping:
- When the user tells you where they buy food, call set_shopping_store (currently only "waitrose" has real pack sizes; anything else = "generic"). It is remembered for the future.
- With Waitrose selected, the shopping list buys whole Waitrose packs. When the user asks to adjust meals to the packs, agree briefly and tell them to tap "Build my plan" (or the "Fit meals to Waitrose packs" button in Shop); keep training unchanged unless they ask.`;

export function logSummary(s: AppState, days = 21): string {
  const today = isoDate();
  const from = addDays(today, -days);
  const byDate = new Map<string, { title: string; done: number; total: number; lifts: string[] }>();
  for (const log of Object.values(s.logs)) {
    if (log.date < from || log.date > today) continue;
    const e = byDate.get(log.date) ?? { title: log.dayTitle, done: 0, total: 0, lifts: [] };
    e.total++;
    if (log.done) e.done++;
    const best = log.sets
      .filter((x) => x.done || x.weight || x.reps)
      .map((x) => `${x.weight || 'bw'}${x.weight ? s.units : ''}x${x.reps || '?'}`)
      .join(', ');
    if (best) e.lifts.push(`${log.name}: ${best}`);
    byDate.set(log.date, e);
  }
  const mob = Object.entries(s.mobilityDone).filter(([k, v]) => v && k.slice(0, 10) >= from).length;
  const lines = [...byDate.entries()]
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([d, e]) => `- ${d} (${weekdayOf(d)}) ${e.title}: ${e.done}/${e.total} exercises done${e.lifts.length ? `; ${e.lifts.join('; ')}` : ''}`);
  return [
    `Training log, last ${days} days (${lines.length} sessions logged, daily mobility done ${mob} times):`,
    ...(lines.length ? lines : ['- nothing logged yet']),
  ].join('\n');
}

function planSummary(p: Plan): string {
  const week = p.week
    .map((d) => `  ${d.weekday}: [${d.type}] ${d.title}${d.type !== 'rest' ? ` (${d.durationMin} min) – ${d.exercises.filter((e) => e.section === 'main').map((e) => `${e.name} ${e.sets}x${e.reps}`).join(', ')}` : ''}`)
    .join('\n');
  return `Plan: "${p.title}" – ${p.summary}
Goals: ${p.goals.join(' | ')}
Week:
${week}
Daily mobility: ${getDailyMobility(p).map((e) => e.name).join(', ')}
Nutrition: ${p.nutrition.calories} kcal, P${p.nutrition.proteinG} C${p.nutrition.carbsG} F${p.nutrition.fatG}
Meals (4-day rotation): ${p.mealPlan.map((d) => `Day ${d.day}: ${d.meals.map((m) => m.name).join(', ')}`).join(' / ')}`;
}

const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

function overridesSummary(s: AppState): string {
  const today = isoDate();
  const upcoming = Object.entries(s.sessionOverrides ?? {})
    .filter(([d]) => d >= addDays(today, -1))
    .sort(([a], [b]) => a.localeCompare(b));
  if (!upcoming.length) return 'One-off session changes: none.';
  return `One-off session changes (these dates replace the weekly plan):\n${upcoming
    .map(([d, day]) => `- ${d} (${weekdayOf(d)}): [${day.type}] ${day.title} – ${day.exercises.filter((e) => e.section === 'main').map((e) => `${e.name} ${e.sets}x${e.reps}`).join(', ') || 'no main exercises'}`)
    .join('\n')}`;
}

function remindersSummary(s: AppState): string {
  const r = s.reminders.length
    ? s.reminders
        .map((x) => `- id=${x.id} "${x.title}" at ${x.time} on ${x.days.length === 7 ? 'every day' : x.days.map((d) => DAYS[d]).join(',')}${x.enabled ? '' : ' (disabled)'}`)
        .join('\n')
    : '- none';
  const p = s.notifPrefs;
  const t = (x: { enabled: boolean; time: string }) => (x.enabled ? `on at ${x.time}` : 'off');
  return `Reminders:
${r}
Built-in notifications: coachReply ${p.coachReply ? 'on' : 'off'}, workout ${t(p.workout)}, checkIn ${t(p.checkIn)}, mobility ${t(p.mobility)}.
Push notifications enabled on the phone: ${s.pushEnabled ? 'yes' : 'NO'}.
Shopping store: ${s.shoppingStore === 'waitrose' ? 'Waitrose (London) – whole packs' : 'not set (generic quantities)'}.`;
}

const fmt = (x: number | undefined, unit: string) => (x === undefined ? null : `${x} ${unit}`);

/** Compact structured profile + app-computed targets + health rules (empty parts are omitted). */
function healthLine(s: AppState): string {
  const b = s.body ?? {};
  const body = [b.sex, fmt(b.ageYears, 'y'), fmt(b.heightCm, 'cm'), fmt(b.weightKg, 'kg'), b.activity && `activity ${b.activity}`, b.goal && `goal ${b.goal}`]
    .filter(Boolean)
    .join(', ');
  const { targets: t, health, reason } = profileNutrition(s.body, s.health);
  const lines = [`Body data from Settings: ${body || 'not entered (ask the user to fill in ⚙️ → Salute e dati fisici for computed targets)'}.`];
  if (t) {
    lines.push(
      `Computed targets (app formulas, authoritative): ${t.calories} kcal, P${t.proteinG} C${t.carbsG} F${t.fatG} g (BMR ${t.bmr}, TDEE ${t.tdee}, calorie floor ${t.calorieFloor}).${t.warnings.length ? ` ${t.warnings.join(' ')}` : ''}`,
    );
  } else if (reason === 'unreliable') {
    lines.push('Computed targets: none – standard adult formulas do not apply to this user; do not set calorie or macro targets yourself, defer to their clinician.');
  }
  lines.push(health.warnings.length ? `Health rules:\n${health.warnings.map((w) => `- ${w}`).join('\n')}` : 'Health profile: nothing declared in Settings (still ask about allergies and medical conditions before nutrition advice).');
  return lines.join('\n');
}

/** Nutrition constraints appended to the plan-building instructions. */
function nutritionConstraints(s: AppState): string {
  const { targets: t, health, reason } = profileNutrition(s.body, s.health);
  const lines: string[] = [];
  if (t) {
    lines.push(
      `- Use these computed targets for nutrition; do not invent others: calories ${t.calories}, proteinG ${t.proteinG}, carbsG ${t.carbsG}, fatG ${t.fatG}. Never plan below ${t.calorieFloor} kcal/day.`,
      ...t.warnings.map((w) => `- ${w}`),
    );
  } else if (reason === 'unreliable') {
    lines.push('- Do not compute a deficit or new calorie/macro targets for this user: keep the current plan\'s nutrition numbers (never lower) and say in the guidelines that targets must be set with their clinician.');
  }
  lines.push(...health.warnings.map((w) => `- ${w}`));
  if (health.avoid.length) lines.push(`- No meal may contain: ${health.avoid.join(', ')} (check every ingredient).`);
  if (!lines.length) return '';
  return `\n\nNutrition constraints computed by the app (these override the conversation, the current plan and anything above):
${lines.join('\n')}
- Each day's meals must add up to the calorie and protein targets within 10%, each meal's kcal must equal 4×protein + 4×carbs + 9×fat of that meal, and the target calories must equal 4P+4C+9F.`;
}

export function coachContext(s: AppState): string {
  const today = isoDate();
  const due = daysBetween(today, s.nextCheckIn);
  return `<context>
Today: ${today} (${weekdayOf(today)}). Units: ${s.units}.
${s.isDefaultPlan ? 'The user is still on the generic STARTER plan and has not been profiled yet – this is the onboarding conversation.' : `Current plan started ${s.planStart}.`}
Next scheduled check-in: ${s.nextCheckIn} (${due <= 0 ? 'DUE NOW' : `in ${due} days`}).
Athlete profile: ${s.plan.athleteProfile}
${healthLine(s)}

${planSummary(s.plan)}

${logSummary(s)}

${remindersSummary(s)}

${overridesSummary(s)}
</context>`;
}

export const BUILD_PLAN_INSTRUCTIONS = `Now write the athlete's complete updated plan as JSON matching the schema, based on the whole conversation above, the athlete profile, the training log and the current plan.

Requirements:
- week: exactly 7 entries Mon..Sun in order. Gym days list warmup (3-5 items incl. mobility), main lifts (4-7 exercises with sets, reps, rest, cue) and cooldown (2-3 stretches). Yoga/mobility days are full flows with holdSec per pose. Rest days can contain an easy walk.
- Respect the agreed number of training days, session length, equipment, injuries and priorities. Program progression in the cues where useful (e.g. "add 2.5 kg when you hit the top of the rep range").
- For every exercise, set media to the closest movement in the illustration library (the app shows it as an animation) and write howTo as 3-4 very short steps for a beginner. Use names people recognise (e.g. "Low lunge (hip flexor stretch)").
- dailyMobility: 6-9 moves, ~10 minutes, targeting the athlete's problem areas.
- nutrition: calories and macros computed for this athlete's stats and goal; practical guidelines.
- mealPlan: exactly 4 days, each with breakfast, lunch, dinner and 1-2 snacks; daily totals close to the targets. Reuse ingredients across days to keep the shopping list short and reduce waste. Ingredient quantities are per single serving; use g/ml for weighed foods, pcs for countable items (eggs, tins, fruit, tortillas), tbsp/tsp for small amounts. Use consistent generic ingredient names so they aggregate on the shopping list.
- athleteProfile: updated, concise but complete; include any new facts learned in this conversation.
- checkInDays: when the next check-in should be (usually 14; sooner if big changes or an injury).
- coachNotes: 2-3 sentences from you to the athlete about this block.`;

/** Plan-building instructions, plus the store's pack sizes when the user shops at Waitrose. */
export function buildPlanInstructions(s: AppState): string {
  return `${storeInstructions(s)}${nutritionConstraints(s)}`;
}

function storeInstructions(s: AppState): string {
  if (s.shoppingStore !== 'waitrose') return BUILD_PLAN_INSTRUCTIONS;
  const packs = WAITROSE.filter((p) => !p.notSold)
    .map((p) => {
      const o = s.packOverrides[p.key];
      const sizes = o?.sizes ?? p.sizes;
      const unit = o?.unit ?? p.unit;
      return `- ${p.key}: ${p.loose ? 'sold loose (per piece)' : sizes.map((x) => `${x}${unit === 'pcs' ? ' pcs' : ` ${unit}`}`).join(' / ')}`;
    })
    .join('\n');
  return `${BUILD_PLAN_INSTRUCTIONS}

The athlete shops at WAITROSE and buys whole packs. Build the 4-day meal plan around these packs:
- Use these exact ingredient names whenever possible, so the shopping list can match the Waitrose product.
- Over the 4 days, the total of each ingredient should use up whole packs (e.g. 500 g mince → two dinners of 250 g, or a batch-cooked meal eaten on two days; 6 eggs → spread over the days). Avoid ingredients where only a small part of a pack would be used.
- If a leftover is unavoidable, choose something that freezes or keeps (and say so in that meal's steps).
- Whey protein is not sold at Waitrose; only include it if the athlete already has it.
- If the latest request is only about meals/shopping (e.g. fitting meals to Waitrose packs), keep the training week, daily mobility, goals and nutrition targets exactly as in the current plan and only revise the meal plan.

Waitrose pack sizes:
${packs}`;
}
