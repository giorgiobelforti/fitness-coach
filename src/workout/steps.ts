import type { Exercise } from '../planSchema';

export interface WorkStep {
  kind: 'work';
  exIdx: number;
  ex: Exercise;
  set: number; // 1-based
  sets: number;
  side: 'left' | 'right' | null;
  mode: 'timed' | 'reps';
  seconds: number; // timed only
  targetReps: number | null; // reps only (upper end of a range)
  repsLabel: string;
}

export interface RestStep {
  kind: 'rest';
  seconds: number;
  exIdx: number; // the exercise just done
}

export type Step = WorkStep | RestStep;

// Inglese (piano di partenza) e italiano (piani del coach): "8 each side", "8 per lato", "10 per gamba".
const EACH_SIDE = /\b(each|per|every)\s+(side|leg|arm)\b|\beach\b|\b(per|ogni)\s+(lato|gamba|braccio)\b/i;

/** "8-10" → 10, "12 each side" → 12, "5-8" → 8, "-" → null */
export function parseTargetReps(reps: string): number | null {
  const times = /^\s*(\d+)\s*[x×]\s*(\d+)/i.exec(reps); // "2 x 15": 2 serie da 15
  if (times && Number(times[2]) > 0) return Number(times[2]);
  const nums = (reps.match(/\d+/g) ?? []).map(Number).filter((n) => n > 0 && n < 200);
  if (!nums.length) return null;
  const range = /(\d+)\s*[-–]\s*(\d+)/.exec(reps);
  return range ? Number(range[2]) : nums[0];
}

/** Timed holds done one side at a time are split into left/right halves. */
export function isPerSide(ex: Exercise): boolean {
  return EACH_SIDE.test(ex.reps) || /\beach side\b|\bper lato\b/i.test(ex.cue);
}

export function buildSteps(exercises: Exercise[]): Step[] {
  const order = { warmup: 0, main: 1, cooldown: 2 } as const;
  const indexed = exercises.map((ex, exIdx) => ({ ex, exIdx })).sort((a, b) => order[a.ex.section] - order[b.ex.section] || a.exIdx - b.exIdx);
  const steps: Step[] = [];
  for (const { ex, exIdx } of indexed) {
    // Piani salvati con "2 x 15" nel campo ripetizioni: serie e ripetizioni vanno separate.
    const times = /^\s*(\d+)\s*[x×]\s*(\d+)\s*$/i.exec(ex.reps);
    const sets = Math.max(1, (times && (ex.sets || 1) === 1 ? Number(times[1]) : ex.sets) || 1);
    const repsLabel = times ? times[2] : ex.reps;
    const timed = ex.holdSec > 0;
    const sides: (WorkStep['side'])[] = timed && isPerSide(ex) ? ['left', 'right'] : [null];
    for (let set = 1; set <= sets; set++) {
      for (const side of sides) {
        steps.push({
          kind: 'work',
          exIdx,
          ex,
          set,
          sets,
          side,
          mode: timed ? 'timed' : 'reps',
          seconds: timed ? ex.holdSec : 0,
          targetReps: timed ? null : parseTargetReps(ex.reps),
          repsLabel,
        });
      }
      if (ex.restSec > 0 && set < sets) steps.push({ kind: 'rest', seconds: ex.restSec, exIdx });
    }
  }
  return steps;
}

/** Index of the next work step after `i` (or steps.length). */
export function nextWork(steps: Step[], i: number): number {
  for (let j = i + 1; j < steps.length; j++) if (steps[j].kind === 'work') return j;
  return steps.length;
}
