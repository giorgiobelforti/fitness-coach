// Piano costruito sul telefono dalle risposte, con regole fisse: è il paracadute quando il server o la
// chiave non ci sono (mai una schermata vuota), ed è la bozza che il server fa rifinire al modello.
import { PlanSchema, normalizePlan, validatePlan, type Plan } from '../planSchema';
import type { Answers } from './answers';
import { targetsFor } from './nutrition';
import { buildMealPlan, forbiddenTags } from './meals';
import { buildMobility, buildWeek } from './training';
import { exerciseProblems } from './exerciseRules';
import { ALLERGY_NOTE, RED_FLAGS, safetyFor } from './safety';

const GOAL_IT = { fat_loss: 'perdere grasso', muscle: 'mettere muscoli', recomp: 'ricomposizione corporea', fitness: 'stare in forma e mobile' } as const;
const LEVEL_IT = { beginner: 'principiante', novice: 'si allena da meno di un anno', experienced: 'si allena da più di un anno' } as const;
const EQ_IT = { gym: 'palestra completa', dumbbells: 'manubri a casa', bodyweight: 'corpo libero' } as const;
const LIMIT_IT = { knees: 'ginocchia', back: 'schiena', shoulders: 'spalle' } as const;
const DIET_IT = { omnivore: 'onnivoro', vegetarian: 'vegetariano', vegan: 'vegano' } as const;
const AVOID_IT = { lactose: 'senza lattosio', gluten: 'senza glutine', nuts: 'senza frutta a guscio', fish: 'niente pesce' } as const;
const HEALTH_IT = { heart: 'cuore, pressione o diabete', chest: 'dolore al petto o svenimenti sotto sforzo', pregnancy: 'gravidanza o post-parto', eating: 'storia di disturbi alimentari', injury: 'intervento o infortunio recente', medical: 'malattia renale o farmaci per il peso' } as const;

/** Profilo in una riga, per il coach (resta sul telefono e sul server, mai nel repo). */
export function profileLine(a: Answers): string {
  const limits = a.limits.length ? `limiti: ${a.limits.map((l) => LIMIT_IT[l]).join(', ')}` : 'nessun limite fisico';
  const food = [DIET_IT[a.diet], ...a.avoid.map((x) => AVOID_IT[x])].join(', ');
  const health = a.health?.length ? ` Salute (screening): ${a.health.map((h) => HEALTH_IT[h]).join(', ')}; piano prudente, senza deficit né intensità alte finché un professionista non dà il via libera.` : '';
  return `${a.sex === 'm' ? 'Uomo' : 'Donna'}, ${a.age} anni, ${a.heightCm} cm, ${a.weightKg} kg. Obiettivo: ${GOAL_IT[a.goal]}. Livello: ${LEVEL_IT[a.level]}. ${a.days} giorni a settimana da ${a.minutes} minuti, ${EQ_IT[a.equipment]}; ${limits}. Alimentazione: ${food}.${health}`;
}

/** Note del coach: messaggi di sicurezza + segnali d'allarme sempre (A2). */
export function coachNotesFor(a: Answers): string {
  const safe = safetyFor(a);
  const first = safe.lightTraining
    ? 'Il piano resta leggero: camminate, mobilità e forza facile.'
    : a.limits.length > 0
      ? 'Ho tenuto il lavoro utile anche sulle zone che mi hai indicato, con varianti più leggere: va bene se il dolore resta al massimo 3 su 10 e il giorno dopo non peggiora.'
      : 'Parti con carichi che ti lasciano 3 ripetizioni di riserva: la prima settimana serve a trovare i pesi giusti.';
  return [first, ...safe.messages, RED_FLAGS].join(' ');
}

/**
 * Il server non si fida del modello: messaggi di sicurezza e segnali d'allarme vanno sempre nel piano
 * (note del coach e prime linee guida dell'alimentazione), anche se il modello li ha tolti o riscritti.
 */
export function withSafetyTexts(plan: Plan, a: Answers): Plan {
  const safe = safetyFor(a);
  const extra = [...safe.messages, RED_FLAGS].filter((m) => !plan.coachNotes.includes(m));
  return {
    ...plan,
    coachNotes: [plan.coachNotes, ...extra].filter(Boolean).join(' '),
    nutrition: { ...plan.nutrition, guidelines: [...safe.messages, ...plan.nutrition.guidelines.filter((g) => !safe.messages.includes(g))] },
  };
}

export function buildLocalPlan(a: Answers): Plan {
  const tg = targetsFor(a);
  const safe = safetyFor(a);
  const week = buildWeek(a);
  const gymDays = week.filter((d) => d.type === 'gym').length;
  const plan: Plan = {
    title: `Il tuo piano: ${GOAL_IT[a.goal]}`,
    summary: `${gymDays} allenamenti a settimana da ${a.minutes} minuti (${EQ_IT[a.equipment]}), più 10 minuti di mobilità al giorno. ${safe.hideNumbers ? 'Pasti equilibrati e regolari, senza conta delle calorie.' : `Calorie e pasti calcolati sui tuoi dati: ${tg.calories} kcal e ${tg.proteinG} g di proteine al giorno.`}`,
    athleteProfile: profileLine(a),
    goals: [
      `Fare ${gymDays} allenamenti a settimana per 4 settimane`,
      safe.lightTraining
        ? 'Restare su intensità leggere finché il medico non dà il via libera'
        : 'Aggiungere una ripetizione o un po’ di peso agli esercizi principali ogni settimana, con buona tecnica',
      safe.hideNumbers ? 'Fare 3-4 pasti regolari al giorno, con una fonte di proteine a ogni pasto' : `Arrivare a ${tg.proteinG} g di proteine almeno 6 giorni su 7`,
      'Fare la mobilità quotidiana almeno 5 giorni su 7',
    ],
    trainingDaysPerWeek: gymDays,
    week,
    dailyMobility: buildMobility(a),
    nutrition: {
      calories: tg.calories,
      proteinG: tg.proteinG,
      carbsG: tg.carbsG,
      fatG: tg.fatG,
      waterL: tg.waterL,
      guidelines: [
        ...safe.messages,
        'Proteine a ogni pasto (25-40 g).',
        'La maggior parte dei carboidrati prima e dopo l’allenamento.',
        'Metà piatto di verdure a pranzo e a cena.',
        safe.noDeficit
          ? 'Niente diete: le calorie sono quelle per mantenere il peso.'
          : a.goal === 'fat_loss'
          ? 'Se il peso non scende in 2 settimane, il coach riduce di 150 kcal. Fai 7-10 mila passi al giorno: la forza resta la priorità.'
          : a.goal === 'muscle'
            ? 'Se il peso non sale di 0,25-0,5 kg al mese, il coach aggiunge 150 kcal.'
            : 'Le calorie sono un punto di partenza: il coach le aggiusta sul tuo peso reale.',
        ALLERGY_NOTE,
      ],
    },
    mealPlan: buildMealPlan(a, tg.calories),
    checkInDays: 14,
    coachNotes: coachNotesFor(a),
  };
  return normalizePlan(PlanSchema.parse(plan));
}

// ---- controlli del piano rispetto alle risposte (usati anche dal server sul piano del modello) -------------

const BANNED_WORDS: Record<string, RegExp> = {
  meat: /\b(chicken|beef|turkey|pork|ham|bacon|lamb|mince|steak|sausage)\b/i,
  fish: /\b(salmon|tuna|cod|prawns?|shrimp|fish|mackerel|sardines?|anchov)/i,
  dairy: /\b(milk|yogh?urt|cheese|whey|skyr|feta|parmesan|mozzarella|ricotta|butter|cream)\b/i,
  egg: /\beggs?\b/i,
  gluten: /\b(pasta|bread|tortilla|wrap|oats|granola|couscous|noodles|flour|sourdough)\b/i,
  nuts: /\b(walnuts?|almonds?|peanuts?|cashews?|hazelnuts?|pistachios?|pecans?)\b/i,
};
/** Varianti ammesse anche se contengono una parola vietata ("soy milk", "gluten-free oats"). */
const ALLOWED_VARIANT = /\b(soy|oat|almond|peanut|cashew|rice|coconut|plant|vegan|dairy-free|lactose-free|gluten-free|gf)\b/i;

/**
 * Problemi del piano rispetto alle risposte: schema/forma, giorni di allenamento, ingredienti vietati, esercizi
 * (limiti, attrezzatura, livello, serie, ripetizioni, RIR, screening di salute: exerciseRules.ts).
 * Lista vuota = piano accettabile.
 */
export function checkPlan(plan: Plan, a: Answers): string[] {
  const problems = validatePlan(plan);
  const gym = plan.week.filter((d) => d.type === 'gym' || d.type === 'cardio').length;
  if (gym !== a.days) problems.push(`allenamenti: ${gym} invece di ${a.days}`);
  if (plan.week.every((d) => d.type !== 'rest')) problems.push('nessun giorno di riposo');
  const bad = forbiddenTags(a);
  for (const md of plan.mealPlan)
    for (const m of md.meals)
      for (const ing of m.ingredients)
        for (const tag of bad) {
          const re = BANNED_WORDS[tag];
          // "almond milk" è ammesso con i latticini vietati, non con la frutta a guscio vietata
          if (re?.test(ing.name) && !(tag !== 'nuts' && ALLOWED_VARIANT.test(ing.name))) problems.push(`giorno ${md.day}: "${ing.name}" non va bene (${tag})`);
        }
  problems.push(...exerciseProblems(plan, a));
  return problems;
}
