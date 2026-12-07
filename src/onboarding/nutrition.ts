// Calorie e macro dal primo avvio. Regole del nutrizionista (docs/knowledge/wiki/analisi/nutrizione.md, sezioni S, E, M):
// S  Sicurezza prima di tutto (safety.ts): minorenni, sottopeso, gravidanza, disturbi alimentari e patologie → niente deficit.
// E1 Metabolismo basale Mifflin-St Jeor: 10·kg + 6,25·cm − 5·anni + 5 (uomo) / − 161 (donna).
// E2 Fattore attività dai giorni di allenamento: 2 → 1,375; 3–4 → 1,45; 5–6 → 1,55.
// E3 Perdere grasso: −20 % con BMI ≥ 25, −15 % con BMI 20-25, −10 % con BMI 18,5-20.
// E4 Ricomposizione −10 %; forma 0; massa +10 % (esperti +5 %). Sottopeso (S2): niente deficit, massa resta possibile.
// E5 Mai sotto il più alto tra 1,1 × basale e 1200 kcal (donna) / 1500 kcal (uomo); arrotondato a 50, verso l'alto
//    quando il minimo è attivo.
// M1 Peso di riferimento: il peso reale con BMI ≤ 25, altrimenti il peso a BMI 25.
// M2 Proteine (g/kg di riferimento): dimagrire 2,0 · ricomposizione 2,0 · massa 1,8 · forma 1,6; mai oltre il 35 % delle
//    kcal (si scende fino a 1,6 g/kg).
// M4 Grassi: il maggiore tra il 25 % delle kcal e 0,6 g/kg, tra il 20 % e il 35 % delle kcal.
// M5 Carboidrati: il resto, senza minimi artificiali (proteine × 4 + grassi × 9 + carboidrati × 4 = kcal ± 2 %).
// M7 Acqua dalle bevande: circa 2 L (donna) / 2,5 L (uomo), più 0,5 L per ogni ora di allenamento.
import type { Answers } from './answers';
import { bmiOf, safetyFor } from './safety';

export interface Targets {
  bmr: number;
  tdee: number;
  calories: number;
  /** minimo assoluto E5 */
  floor: number;
  proteinG: number;
  carbsG: number;
  fatG: number;
  waterL: number;
}

export const ACTIVITY = (days: number) => (days <= 2 ? 1.375 : days <= 4 ? 1.45 : 1.55);
export const PROTEIN_PER_KG = { fat_loss: 2.0, recomp: 2.0, muscle: 1.8, fitness: 1.6 } as const;

export function referenceWeight(a: Pick<Answers, 'heightCm' | 'weightKg'>): number {
  const h = a.heightCm / 100;
  return bmiOf(a) > 25 ? Math.round(25 * h * h) : a.weightKg;
}

/** E3/E4 + sicurezza: fattore sul mantenimento. */
export function goalFactor(a: Answers): number {
  const bmi = bmiOf(a);
  const safe = safetyFor(a);
  let f = a.goal === 'fat_loss' ? (bmi >= 25 ? 0.8 : bmi >= 20 ? 0.85 : 0.9) : a.goal === 'recomp' ? 0.9 : a.goal === 'muscle' ? (a.level === 'experienced' ? 1.05 : 1.1) : 1;
  if (safe.underweight) f = Math.min(f, 1.05); // S2: mantenimento o +5 %
  if (safe.noDeficit) f = Math.max(f, 1);
  if (safe.noSurplus) f = Math.min(f, 1);
  return f;
}

export function targetsFor(a: Answers): Targets {
  const bmr = 10 * a.weightKg + 6.25 * a.heightCm - 5 * a.age + (a.sex === 'm' ? 5 : -161);
  const tdee = bmr * ACTIVITY(a.days);
  const floor = Math.max(bmr * 1.1, a.sex === 'm' ? 1500 : 1200);
  let calories = Math.round((tdee * goalFactor(a)) / 50) * 50;
  if (calories < floor) calories = Math.ceil(floor / 50) * 50;
  const refKg = referenceWeight(a);
  const maxP = Math.floor((calories * 0.35) / 4);
  const proteinG = Math.round(Math.max(Math.min(refKg * PROTEIN_PER_KG[a.goal], maxP), refKg * 1.6));
  const fatG = Math.round(Math.min((calories * 0.35) / 9, Math.max((calories * 0.25) / 9, 0.6 * refKg)));
  const carbsG = Math.round((calories - proteinG * 4 - fatG * 9) / 4);
  const waterL = a.sex === 'm' ? 2.5 : 2;
  return { bmr: Math.round(bmr), tdee: Math.round(tdee), calories, floor: Math.round(floor), proteinG, carbsG, fatG, waterL };
}
