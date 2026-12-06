import { describe, expect, it } from 'vitest';
import { AVOID, DIETS, EQUIPMENT, GOALS, LEVELS, LIMITS, MINUTES, type Answers } from './answers';
import { buildLocalPlan, checkPlan } from './localPlan';
import { targetsFor } from './nutrition';
import { td } from '../i18n';
import { MEDIA_IDS } from '../exercises/library';

/** Profilo A: uomo, massa, palestra, 4 giorni da 60 min, onnivoro. */
export const PROFILE_A: Answers = { goal: 'muscle', level: 'novice', days: 4, minutes: 60, equipment: 'gym', limits: [], sex: 'm', age: 30, heightCm: 180, weightKg: 80, diet: 'omnivore', avoid: [] };
/** Profilo B: donna, dimagrimento, principiante, corpo libero, 2 giorni da 30 min, vegana senza glutine, ginocchia. */
export const PROFILE_B: Answers = { goal: 'fat_loss', level: 'beginner', days: 2, minutes: 30, equipment: 'bodyweight', limits: ['knees'], sex: 'f', age: 45, heightCm: 160, weightKg: 70, diet: 'vegan', avoid: ['gluten'] };

const SAME = /^(Plank|Leg curl|Hip thrust|Leg extension|Leg press|Goblet squat|Front squat|Step-up|Calf raise|Face pulls|Dead bug|Bird dog|Crunch|Cobra|Cardio|avocado|hummus|banana|skyr|granola|broccoli|quinoa|feta|tofu)$/;
const mainNames = (a: Answers) =>
  buildLocalPlan(a)
        .week.filter((d) => d.type === 'gym').flatMap((d) => d.exercises.filter((e) => e.section === 'main').map((e) => e.name));

describe('piano costruito sul telefono', () => {
  it('calorie Mifflin-St Jeor con obiettivo, proteine per kg', () => {
    // uomo 80 kg 180 cm 30 anni: BMR 1780; × 1,45 (4 giorni) = 2581; massa +10 % = 2839 → 2850
    expect(targetsFor(PROFILE_A)).toMatchObject({ bmr: 1780, calories: 2850, proteinG: 144 });
    // donna 70 kg 160 cm 45 anni: BMR 1314; × 1,375 = 1807; −20 % = 1445 → 1450 (sopra il minimo di 1,1 × BMR)
    expect(targetsFor(PROFILE_B)).toMatchObject({ bmr: 1314, calories: 1450, proteinG: 140 });
  });

  it('i due profili danno piani davvero diversi (giorni, esercizi, calorie, pasti)', () => {
    const a = buildLocalPlan(PROFILE_A);
    const b = buildLocalPlan(PROFILE_B);
    expect(a.week.filter((d) => d.type === 'gym').map((d) => d.weekday)).toEqual(['Mon', 'Tue', 'Thu', 'Fri']);
    expect(b.week.filter((d) => d.type === 'gym').map((d) => d.weekday)).toEqual(['Mon', 'Thu']);
    expect(a.nutrition.calories).toBeGreaterThan(b.nutrition.calories + 1000);
    const shared = mainNames(PROFILE_A).filter((n) => mainNames(PROFILE_B).includes(n));
    expect(shared.filter((n) => n !== 'Plank')).toEqual([]);
    expect(a.mealPlan[0].meals[0].name).not.toBe(b.mealPlan[0].meals[0].name);
  });

  it('durata → numero di esercizi principali; dimagrire aggiunge il finale cardio', () => {
    const count = (a: Answers) => buildLocalPlan(a).week.find((d) => d.type === 'gym')!.exercises.filter((e) => e.section === 'main').length;
    expect(count({ ...PROFILE_A, minutes: 30 })).toBe(3);
    expect(count({ ...PROFILE_A, minutes: 75 })).toBe(6);
    const fl = buildLocalPlan({ ...PROFILE_A, goal: 'fat_loss', minutes: 45 }).week[0].exercises.filter((e) => e.section === 'main');
    expect(fl).toHaveLength(4);
    expect(fl.at(-1)!.kind).toBe('cardio');
  });

  it('limiti e livello: niente squat/affondi con le ginocchia, niente bilanciere pesante per chi inizia o ha mal di schiena', () => {
    expect(mainNames({ ...PROFILE_A, limits: ['knees'] }).filter((n) => /squat|lunge|leg press|leg extension/i.test(n))).toEqual([]);
    expect(mainNames({ ...PROFILE_A, limits: ['back'] }).filter((n) => /^(Back squat|Deadlift|Barbell or Pendlay row|Overhead barbell press)/.test(n))).toEqual([]);
    expect(mainNames({ ...PROFILE_A, level: 'beginner' }).filter((n) => /^(Back squat|Deadlift|Barbell bench press)/.test(n))).toEqual([]);
    expect(mainNames({ ...PROFILE_A, limits: ['shoulders'] }).filter((n) => /Overhead|Dips|Barbell bench|Pike/.test(n))).toEqual([]);
    expect(mainNames({ ...PROFILE_A, equipment: 'bodyweight' }).filter((n) => /Barbell|Cable|Lat pulldown|Leg press|Dumbbell/i.test(n))).toEqual([]);
  });

  it('pasti: vegano senza prodotti animali, senza glutine e frutta a guscio; totali vicini al target', () => {
    const p = buildLocalPlan({ ...PROFILE_A, diet: 'vegan', avoid: ['gluten', 'nuts'] });
    const ings = p.mealPlan.flatMap((d) => d.meals.flatMap((m) => m.ingredients.map((i) => i.name)));
    expect(ings.filter((n) => /chicken|beef|turkey|salmon|tuna|cod|milk$|^milk|whey|yogurt$|^greek|skyr|egg|feta|cottage|parmesan|honey|pasta|bread|oats|granola|tortilla|walnut|almond|peanut/.test(n) && !/soy/.test(n))).toEqual([]);
    for (const d of p.mealPlan) {
      const kcal = d.meals.reduce((s, m) => s + m.kcal, 0);
      expect(Math.abs(kcal - p.nutrition.calories) / p.nutrition.calories).toBeLessThan(0.12);
    }
  });

  it('ogni combinazione di risposte dà un piano valido, tradotto e con figure esistenti', () => {
    let n = 0;
    for (const goal of GOALS)
      for (const level of LEVELS)
        for (const equipment of EQUIPMENT)
          for (const days of [2, 3, 4, 5, 6])
            for (const minutes of [MINUTES[0], MINUTES[3]])
              for (const [li, limits] of [[], ['knees'], ['back', 'shoulders'], [...LIMITS]].entries())
                for (const diet of DIETS) {
                  const avoid = [[], ['lactose'], [...AVOID]][(n + li) % 3] as Answers['avoid'];
                  const a: Answers = { ...PROFILE_A, goal, level, equipment, days, minutes, limits: limits as Answers['limits'], diet, avoid, sex: n % 2 ? 'f' : 'm' };
                  const p = buildLocalPlan(a);
                  expect(checkPlan(p, a), JSON.stringify(a)).toEqual([]);
                  for (const d of p.week) {
                    if (d.type === 'gym') expect(d.exercises.filter((e) => e.section === 'main').length, JSON.stringify(a)).toBeGreaterThanOrEqual(3);
                    for (const e of d.exercises) {
                      expect(e.media === 'none' || MEDIA_IDS.includes(e.media), e.media).toBe(true);
                      if (!SAME.test(e.name)) expect(td(e.name), e.name).not.toBe(e.name);
                    }
                  }
                  for (const md of p.mealPlan)
                    for (const m of md.meals) for (const i of m.ingredients) if (!SAME.test(i.name)) expect(td(i.name), i.name).not.toBe(i.name);
                  n++;
                }
    expect(n).toBeGreaterThan(1000);
  }, 60_000);
});
