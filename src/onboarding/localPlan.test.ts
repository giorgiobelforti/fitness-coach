import { describe, expect, it } from 'vitest';
import { AVOID, DIETS, EQUIPMENT, GOALS, LEVELS, LIMITS, MINUTES, type Answers } from './answers';
import { buildLocalPlan, checkPlan } from './localPlan';
import { targetsFor } from './nutrition';
import { td } from '../i18n';
import { MEDIA_IDS } from '../exercises/library';
import { safetyFor } from './safety';
import type { Plan } from '../planSchema';

/** Profilo A: uomo, massa, palestra, 4 giorni da 60 min, onnivoro. */
export const PROFILE_A: Answers = { goal: 'muscle', level: 'novice', days: 4, minutes: 60, equipment: 'gym', limits: [], sex: 'm', age: 30, heightCm: 180, weightKg: 80, diet: 'omnivore', avoid: [], health: [] };
/** Profilo B: donna, dimagrimento, principiante, corpo libero, 2 giorni da 30 min, vegana senza glutine, ginocchia. */
export const PROFILE_B: Answers = { goal: 'fat_loss', level: 'beginner', days: 2, minutes: 30, equipment: 'bodyweight', limits: ['knees'], sex: 'f', age: 45, heightCm: 160, weightKg: 70, diet: 'vegan', avoid: ['gluten'], health: [] };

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

  it('durata → numero di esercizi principali; dimagrire aggiunge il cardio senza togliere forza (C5, T6)', () => {
    const count = (a: Answers) => buildLocalPlan(a).week.find((d) => d.type === 'gym')!.exercises.filter((e) => e.section === 'main').length;
    expect(count({ ...PROFILE_A, minutes: 30 })).toBe(3);
    expect(count({ ...PROFILE_A, minutes: 75 })).toBe(6);
    for (const minutes of MINUTES) {
      const main = (goal: Answers['goal']) => buildLocalPlan({ ...PROFILE_A, goal, minutes }).week[0].exercises.filter((e) => e.section === 'main');
      const strength = (goal: Answers['goal']) => main(goal).filter((e) => e.kind === 'strength');
      expect(strength('fat_loss').length, `${minutes} min`).toBe(strength('muscle').length);
      // nessun recupero sotto i 60 s sugli esercizi a ripetizioni (Singer 2024)
      expect(strength('fat_loss').filter((e) => e.holdSec === 0 && e.restSec < 60)).toEqual([]);
    }
    const fl = buildLocalPlan({ ...PROFILE_A, goal: 'fat_loss', minutes: 60 }).week[0].exercises.filter((e) => e.section === 'main');
    expect(fl.at(-1)!.kind).toBe('cardio');
    expect(fl.filter((e) => e.kind === 'strength')).toHaveLength(5);
    // per chi inizia niente intervalli: cardio moderato
    const beg = buildLocalPlan({ ...PROFILE_A, goal: 'fat_loss', level: 'beginner', minutes: 60 }).week[0].exercises.filter((e) => e.kind === 'cardio' && e.section === 'main');
    expect(beg.map((e) => e.sets)).toEqual([1]);
  });

  it('limiti e livello: niente squat/affondi con le ginocchia, niente bilanciere pesante per chi inizia o ha mal di schiena', () => {
    expect(mainNames({ ...PROFILE_A, limits: ['knees'] }).filter((n) => /lunge|leg extension|back squat|goblet|air squat|bulgarian|^leg press$/i.test(n))).toEqual([]);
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

// ---- revisione coach-allenamento e sicurezza (S9b, casi di test di wiki/analisi/primo-avvio.md) ----------------------
const gymDays = (p: Plan) => p.week.filter((d) => d.type === 'gym');
const mains = (d: Plan['week'][number]) => d.exercises.filter((e) => e.section === 'main' && e.kind === 'strength');
const QUADS_OK = /^(Box squat to a high bench|Leg press \(reduced range\)|Low step-up|Wall sit)$/;
/** piano del modello simulato: la bozza con un esercizio cambiato */
const withExercise = (a: Answers, name: string, patch: Partial<Plan['week'][number]['exercises'][number]> = {}) => {
  const p = buildLocalPlan(a);
  const d = p.week.find((x) => x.type === 'gym')!;
  const i = d.exercises.findIndex((e) => e.section === 'main' && e.kind === 'strength');
  d.exercises[i] = { ...d.exercises[i], name, ...patch };
  return p;
};

describe('allenamento: limiti, livello, RIR, sicurezza', () => {
  it('T1 ginocchia in palestra: ogni seduta di gambe ha un esercizio di quadricipiti tollerato, niente salti, affondi o back squat', () => {
    for (const days of [4, 5, 6]) {
      const a: Answers = { ...PROFILE_A, days, limits: ['knees'] };
      for (const d of gymDays(buildLocalPlan(a)).filter((x) => /Parte bassa|Gambe/.test(x.title))) {
        const names = mains(d).map((e) => e.name);
        expect(names.some((n) => QUADS_OK.test(n)), `${days} giorni ${d.title}: ${names}`).toBe(true);
        expect(names.filter((n) => /jump|lunge|back squat/i.test(n))).toEqual([]);
      }
    }
  });

  it('T2 ginocchia, corpo libero, principiante: ogni seduta ha wall sit, box squat o step-up basso (non solo glute bridge)', () => {
    for (const a of [PROFILE_B, { ...PROFILE_B, days: 3, minutes: 45 }] as Answers[])
      for (const d of gymDays(buildLocalPlan(a))) expect(mains(d).some((e) => QUADS_OK.test(e.name)), d.title).toBe(true);
  });

  it('T3/T4 checkPlan scarta il back squat con le ginocchia, bilanciere e cavi a corpo libero, il bilanciere ai principianti', () => {
    const knees: Answers = { ...PROFILE_A, limits: ['knees'] };
    expect(checkPlan(withExercise(knees, 'Back squat'), knees).join()).toContain('knees');
    expect(checkPlan(withExercise(knees, 'Affondi camminati'), knees)).not.toEqual([]);
    expect(checkPlan(withExercise(knees, 'Box squat to a high bench'), knees)).toEqual([]);
    const bw: Answers = { ...PROFILE_A, equipment: 'bodyweight' };
    expect(checkPlan(withExercise(bw, 'Barbell hip thrust'), bw).join()).toContain('attrezzi');
    expect(checkPlan(withExercise(bw, 'Cable fly'), bw)).not.toEqual([]);
    const db: Answers = { ...PROFILE_A, equipment: 'dumbbells' };
    expect(checkPlan(withExercise(db, 'Lat pulldown'), db)).not.toEqual([]);
    const back: Answers = { ...PROFILE_A, limits: ['back'] };
    expect(checkPlan(withExercise(back, 'Stacco rumeno con manubri'), back)).not.toEqual([]);
    const sh: Answers = { ...PROFILE_A, limits: ['shoulders'] };
    expect(checkPlan(withExercise(sh, 'Military press'), sh)).not.toEqual([]);
    const beg: Answers = { ...PROFILE_A, level: 'beginner' };
    expect(checkPlan(withExercise(beg, 'Deadlift (conventional or trap bar)'), beg).join()).toContain('chi inizia');
    expect(checkPlan(withExercise(beg, 'Dumbbell Romanian deadlift'), beg)).toEqual([]);
  });

  it('C2 checkPlan: serie 1-5, ripetizioni 5-20, RIR nel consiglio, un solo stacco pesante per seduta', () => {
    expect(checkPlan(withExercise(PROFILE_A, 'Dumbbell bench press', { sets: 8 }), PROFILE_A).join()).toContain('serie');
    expect(checkPlan(withExercise(PROFILE_A, 'Dumbbell bench press', { reps: '3-5' }), PROFILE_A).join()).toContain('ripetizioni');
    expect(checkPlan(withExercise(PROFILE_A, 'Dumbbell bench press', { cue: 'Scendi piano.' }), PROFILE_A).join()).toContain('RIR');
    const p = buildLocalPlan(PROFILE_A);
    const lower = p.week.find((d) => /Parte bassa A/.test(d.title))!;
    const two = mains(lower).slice(0, 2);
    two[0].name = 'Deadlift (conventional or trap bar)';
    two[1].name = 'Romanian deadlift';
    expect(checkPlan(p, PROFILE_A).join()).toContain('stacco');
  });

  it('T9 principiante: niente diamond/pike push-up, back squat, stacco; tutti gli esercizi principali hanno il RIR', () => {
    for (const equipment of ['gym', 'dumbbells', 'bodyweight'] as const) {
      const all = gymDays(buildLocalPlan({ ...PROFILE_A, level: 'beginner', equipment })).flatMap(mains);
      expect(all.filter((e) => /Diamond|Pike|Back squat|^Deadlift|^Romanian|Bulgarian/.test(e.name))).toEqual([]);
      expect(all.filter((e) => !/RIR/.test(e.cue))).toEqual([]);
    }
    // settimana 1 RIR 3, poi 2; serie di avvicinamento sul primo multiarticolare con carico
    const first = mains(gymDays(buildLocalPlan(PROFILE_A))[0])[0];
    expect(first.cue).toMatch(/RIR 3\), poi RIR 2/);
    expect(first.cue).toMatch(/avvicinamento/);
  });

  it('T10 palestra senza limiti: mai stacco e stacco rumeno insieme; la leg extension è un esercizio di quadricipiti', () => {
    for (const days of [2, 3, 4, 5, 6])
      for (const level of ['novice', 'experienced'] as const)
        for (const d of gymDays(buildLocalPlan({ ...PROFILE_A, days, level }))) {
          const names = mains(d).map((e) => e.name);
          expect(names.filter((n) => /^(Deadlift|Romanian deadlift)/.test(n)).length, names.join()).toBeLessThanOrEqual(1);
        }
    const lowerB = buildLocalPlan({ ...PROFILE_A, minutes: 75 }).week.find((d) => /catena posteriore/.test(d.title))!;
    expect(mains(lowerB).map((e) => e.name)).toContain('Leg extension');
  });

  it('T12 sempre, anche senza limiti: le note del coach dicono di fermarsi e chiamare il medico per dolore al petto o svenimento', () => {
    for (const a of [PROFILE_A, PROFILE_B]) expect(buildLocalPlan(a).coachNotes).toMatch(/dolore al petto.*svenimento/);
  });

  it('T13 screening di salute con un sì: niente intervalli, 2 serie a RIR 4, messaggio di sentire il medico', () => {
    for (const health of [['heart'], ['chest'], ['pregnancy'], ['injury']] as Answers['health'][]) {
      const a: Answers = { ...PROFILE_A, goal: 'fat_loss', minutes: 75, health };
      const p = buildLocalPlan(a);
      expect(checkPlan(p, a)).toEqual([]);
      const main = p.week.flatMap((d) => d.exercises.filter((e) => e.section === 'main'));
      expect(main.filter((e) => e.kind === 'cardio' && e.sets > 1)).toEqual([]);
      expect(main.filter((e) => e.kind === 'strength' && !/RIR 4/.test(e.cue))).toEqual([]);
      expect(main.filter((e) => e.kind === 'strength').every((e) => e.sets <= 2)).toBe(true);
      expect(p.coachNotes).toMatch(/medico/);
    }
    // il server scarta un piano del modello con gli intervalli per chi ha risposto sì
    const a: Answers = { ...PROFILE_A, health: ['heart'] };
    const p = buildLocalPlan(a);
    p.week[0].exercises.push({ name: 'Bike intervals', section: 'main', kind: 'cardio', sets: 6, reps: '-', holdSec: 30, restSec: 60, cue: '30 s forte', media: 'cardio', howTo: [] });
    expect(checkPlan(p, a).join()).toContain('intervalli');
  });
});

describe('nutrizione: niente deficit a chi non deve averlo (S1-S3)', () => {
  const W: Answers = { ...PROFILE_A, level: 'novice', days: 3, limits: [], goal: 'fat_loss', diet: 'omnivore', avoid: [] };
  it('N-T1 16 anni: mantenimento (≈1900 kcal) e messaggio per il medico di base', () => {
    const a: Answers = { ...W, sex: 'f', age: 16, heightCm: 160, weightKg: 55 };
    const tg = targetsFor(a);
    expect(tg.calories).toBe(1900);
    expect(tg.calories).toBe(Math.round(tg.tdee / 50) * 50);
    expect(safetyFor(a).messages.join()).toMatch(/18 anni.*medico/);
    expect(buildLocalPlan(a).nutrition.guidelines[0]).toMatch(/niente diete/);
  });
  it('N-T2 BMI 17: nessun deficit anche con "perdere grasso", messaggio gentile', () => {
    const a: Answers = { ...W, sex: 'f', age: 19, heightCm: 168, weightKg: 48, diet: 'vegetarian' };
    const tg = targetsFor(a);
    expect(tg.calories).toBe(Math.round(tg.tdee / 50) * 50);
    expect(safetyFor(a).messages.join()).toMatch(/BMI sotto 18,5/);
  });
  it('N-T13 storia di disturbi alimentari o gravidanza: nessun deficit, nessun numero nei testi, invito al professionista', () => {
    for (const health of [['eating'], ['pregnancy']] as Answers['health'][]) {
      const a: Answers = { ...W, sex: 'f', age: 30, heightCm: 165, weightKg: 75, health };
      const tg = targetsFor(a);
      expect(tg.calories).toBe(Math.round(tg.tdee / 50) * 50);
      const s = safetyFor(a);
      expect(s.hideNumbers).toBe(true);
      expect(s.messages.join()).toMatch(/medico|ostetrica|dietista/);
      const p = buildLocalPlan(a);
      expect(`${p.summary} ${p.goals.join(' ')}`).not.toMatch(/kcal|\d+ g di proteine/);
    }
    expect(safetyFor({ ...W, health: ['eating'] }).messages.join()).toMatch(/Beat/);
  });
  it('adulto normopeso senza screening: il deficit resta', () => {
    const tg = targetsFor({ ...W, sex: 'm', age: 30, heightCm: 180, weightKg: 85 });
    expect(tg.calories).toBeLessThan(tg.tdee * 0.85);
  });
});
