// "L'ultima volta" e record personali, calcolati dai diari già salvati (nessun dato nuovo, nessuna migrazione).
import type { ExerciseLog, SetLog } from '../store';

type Logs = Record<string, ExerciseLog>;

export interface SetResult {
  weight: string; // come scritto dall'utente ("62.5"), '' = corpo libero
  reps: string;
}

/** "62,5" o "62.5" → 62.5; testo non numerico → 0. */
export function num(s: string): number {
  const n = parseFloat(String(s).replace(',', '.'));
  return Number.isFinite(n) ? n : 0;
}

/** Esercizi a corpo libero: il peso non è un carico da proporre né da confrontare nei record. */
const BODYWEIGHT = /trazion|pull[- ]?up|chin[- ]?up|flession|push[- ]?up|\bdip|parallele|corpo libero|air squat|affond|lunge|crunch|sit[- ]?up|burpee|plank|ponte|bridge|hollow|australian|muscle[- ]?up/i;
export const isBodyweight = (name: string): boolean => BODYWEIGHT.test(name);

const hasResult = (x: SetLog) => x.done && (num(x.weight) > 0 || num(x.reps) > 0);

/** Ultima seduta dello stesso esercizio prima di `beforeDate` (con almeno una serie fatta). */
export function lastSession(logs: Logs, name: string, beforeDate: string): ExerciseLog | undefined {
  return Object.values(logs)
    .filter((l) => l.name === name && l.date < beforeDate && l.sets.some(hasResult))
    .sort((a, b) => b.date.localeCompare(a.date))[0];
}

/** Risultato della stessa serie (o dell'ultima fatta, se allora ne aveva meno) nell'ultima seduta. */
export function lastTimeFor(logs: Logs, name: string, beforeDate: string, setNo: number): SetResult | null {
  const prev = lastSession(logs, name, beforeDate);
  if (!prev) return null;
  const done = prev.sets.filter(hasResult);
  const same = prev.sets[setNo - 1];
  const pick = same && hasResult(same) ? same : done.at(-1);
  return pick ? { weight: num(pick.weight) > 0 && !isBodyweight(name) ? pick.weight : '', reps: pick.reps } : null;
}

/** Peso da proporre: quello della serie prima di oggi, altrimenti quello dell'ultima volta. */
export function suggestedWeight(logs: Logs, name: string, date: string, setNo: number, todayKey: string): string {
  const today = logs[todayKey];
  // Corpo libero: si propone una zavorra solo se l'hai appena aggiunta oggi; mai quella di sedute passate.
  const fromToday = today?.sets.filter((x) => x.done && num(x.weight) > 0).at(-1)?.weight;
  if (fromToday) return fromToday;
  return isBodyweight(name) ? '' : (lastTimeFor(logs, name, date, setNo)?.weight ?? '');
}

export interface RecordBeaten {
  name: string;
  weight: string;
  reps: string;
  prevWeight: string;
  prevReps: string;
}

/** Stima del massimale (Epley): confronta serie con pesi e ripetizioni diversi. */
const score = (s: SetLog) => num(s.weight) * (1 + num(s.reps) / 30);

/**
 * Record personali battuti nelle sedute del giorno `date`: la serie migliore di oggi supera la migliore di sempre
 * (solo con almeno una seduta precedente e un peso: la prima volta non è un record).
 */
export function recordsBeaten(logs: Logs, date: string): RecordBeaten[] {
  const out: RecordBeaten[] = [];
  const todayLogs = Object.entries(logs).filter(([k, l]) => l.date === date && !k.includes('|m'));
  const names = [...new Set(todayLogs.map(([, l]) => l.name))];
  for (const name of names) {
    if (isBodyweight(name)) continue; // niente record sul "peso" di un esercizio a corpo libero
    const today = todayLogs.filter(([, l]) => l.name === name).flatMap(([, l]) => l.sets).filter((x) => x.done && num(x.weight) > 0);
    const before = Object.values(logs)
      .filter((l) => l.name === name && l.date < date)
      .flatMap((l) => l.sets)
      .filter((x) => x.done && num(x.weight) > 0);
    if (!today.length || !before.length) continue;
    const best = today.reduce((a, b) => (score(b) > score(a) ? b : a));
    const prev = before.reduce((a, b) => (score(b) > score(a) ? b : a));
    if (score(best) > score(prev) + 1e-9) {
      out.push({ name, weight: best.weight, reps: best.reps, prevWeight: prev.weight, prevReps: prev.reps });
    }
  }
  return out;
}
