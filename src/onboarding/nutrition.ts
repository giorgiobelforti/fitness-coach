// Calorie e macro dal primo avvio. Regole del nutrizionista (brevi e verificabili, vedi
// docs/knowledge/wiki/analisi/primo-avvio.md):
// N1 Metabolismo basale Mifflin-St Jeor: 10·kg + 6,25·cm − 5·anni + 5 (uomo) / − 161 (donna).
// N2 Fattore attività dai giorni di allenamento: 2 → 1,375; 3–4 → 1,45; 5–6 → 1,55.
// N3 Obiettivo: dimagrire −20 %; ricomposizione −10 %; massa +10 %; forma = mantenimento.
//    Mai sotto il basale × 1,1, né sotto 1500 kcal (uomo) / 1200 kcal (donna). Arrotondato a 50 kcal.
// N4 Proteine (g/kg): dimagrire 2,0 · ricomposizione 2,0 · massa 1,8 · forma 1,6. Con BMI ≥ 30 si usa
//    il peso di riferimento a BMI 25 (evita obiettivi proteici irrealistici).
// N5 Grassi: il maggiore tra 0,8 g/kg (peso di riferimento) e il 25 % delle calorie. Carboidrati: il resto.
// S  Sicurezza (safety.ts, S1-S3 di nutrizione.md): minorenni, sottopeso (BMI < 18,5), gravidanza, disturbi alimentari e
//    patologie → niente deficit (mantenimento); minorenni, gravidanza e patologie anche niente surplus.
// N6 Acqua: 35 ml/kg, arrotondata a 0,5 L, tra 2 e 4 L.
import type { Answers } from './answers';
import { safetyFor } from './safety';

export interface Targets {
  bmr: number;
  tdee: number;
  calories: number;
  proteinG: number;
  carbsG: number;
  fatG: number;
  waterL: number;
}

export const ACTIVITY = (days: number) => (days <= 2 ? 1.375 : days <= 4 ? 1.45 : 1.55);
export const GOAL_FACTOR = { fat_loss: 0.8, recomp: 0.9, muscle: 1.1, fitness: 1 } as const;
export const PROTEIN_PER_KG = { fat_loss: 2.0, recomp: 2.0, muscle: 1.8, fitness: 1.6 } as const;

export function referenceWeight(a: Pick<Answers, 'heightCm' | 'weightKg'>): number {
  const h = a.heightCm / 100;
  const bmi = a.weightKg / (h * h);
  return bmi >= 30 ? Math.round(25 * h * h) : a.weightKg;
}

export function targetsFor(a: Answers): Targets {
  const bmr = 10 * a.weightKg + 6.25 * a.heightCm - 5 * a.age + (a.sex === 'm' ? 5 : -161);
  const tdee = bmr * ACTIVITY(a.days);
  const floor = Math.max(bmr * 1.1, a.sex === 'm' ? 1500 : 1200);
  const safe = safetyFor(a);
  let factor: number = GOAL_FACTOR[a.goal];
  if (safe.noDeficit) factor = Math.max(factor, 1);
  if (safe.noSurplus) factor = Math.min(factor, 1);
  const calories = Math.round(Math.max(floor, tdee * factor) / 50) * 50;
  const refKg = referenceWeight(a);
  const proteinG = Math.round(refKg * PROTEIN_PER_KG[a.goal]);
  const fatG = Math.round(Math.max(0.8 * refKg, (calories * 0.25) / 9));
  const carbsG = Math.max(50, Math.round((calories - proteinG * 4 - fatG * 9) / 4));
  const waterL = Math.min(4, Math.max(2, Math.round((a.weightKg * 0.035) * 2) / 2));
  return { bmr: Math.round(bmr), tdee: Math.round(tdee), calories, proteinG, carbsG, fatG, waterL };
}
