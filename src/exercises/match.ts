import type { Exercise } from '../planSchema';
import { LIBRARY, LIBRARY_BY_ID, type ExerciseInfo } from './library';

const norm = (s: string) =>
  s
    .toLowerCase()
    .replace(/[’`]/g, "'")
    .replace(/\s+/g, ' ')
    .trim();

const escape = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

const INDEX = LIBRARY.flatMap((e) =>
  [e.name, ...e.aliases].map((a) => {
    const n = norm(a);
    // allow plurals: "lunge" matches "lunges", "pull-up" matches "pull-ups"
    return { e, n, re: new RegExp(`(^|[^a-z])${escape(n)}(e?s)?($|[^a-z])`) };
  }),
).sort((a, b) => b.n.length - a.n.length);

/** Find the media/how-to entry for an exercise from the plan. */
export function findExercise(ex: Pick<Exercise, 'name'> & { media?: string }): ExerciseInfo | null {
  if (ex.media && ex.media !== 'none' && LIBRARY_BY_ID[ex.media]) return LIBRARY_BY_ID[ex.media];
  if (ex.media === 'none') return LIBRARY_BY_ID.cardio;
  const name = norm(ex.name);
  for (const { e, re } of INDEX) if (re.test(name)) return e;
  return null;
}

/** How-to steps: the plan's own (from the coach), else the library's. */
export function howToFor(ex: Pick<Exercise, 'name'> & { media?: string; howTo?: string[] }): string[] {
  if (ex.howTo?.length) return ex.howTo;
  return findExercise(ex)?.howTo ?? [];
}
