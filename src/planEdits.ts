// One-off and weekly session changes made by the coach (or the user), applied
// without rebuilding the whole plan.
import type { PlanEdit, SessionSpec } from '../worker/src/reminderTools';
import { findExercise } from './exercises/match';
import { addDays, isoDate, weekdayIndex } from './dates';
import { WEEKDAYS, type Day, type Plan, type Weekday } from './planSchema';
import type { AppState } from './store';

const idx = (w: Weekday) => WEEKDAYS.indexOf(w);

function toDay(spec: SessionSpec, weekday: Weekday): Day {
  return {
    weekday,
    type: spec.type,
    title: spec.title,
    focus: spec.focus,
    durationMin: spec.durationMin,
    exercises: spec.exercises.map((e) => ({
      name: e.name,
      section: e.section,
      kind: e.kind,
      sets: e.sets,
      reps: e.reps,
      holdSec: e.holdSec,
      restSec: e.restSec,
      cue: e.cue,
      media: e.media ?? findExercise({ name: e.name })?.id ?? 'none',
      howTo: e.howTo ?? [],
    })),
  };
}

/** The session to do on a date: a one-off change if there is one, else the weekly plan. */
export function dayFor(s: Pick<AppState, 'plan' | 'sessionOverrides'>, date: string): Day {
  const o = s.sessionOverrides?.[date];
  if (o) return o;
  return s.plan.week[weekdayIndex(date)];
}

export function isOverridden(s: Pick<AppState, 'sessionOverrides'>, date: string): boolean {
  return !!s.sessionOverrides?.[date];
}

/** Apply edits to plan + overrides. Pure; returns the fields to update. */
export function applyPlanEdits(
  s: Pick<AppState, 'plan' | 'sessionOverrides'>,
  edits: PlanEdit[],
): { plan: Plan; sessionOverrides: Record<string, Day> } {
  let plan = s.plan;
  const overrides = { ...(s.sessionOverrides ?? {}) };
  for (const e of edits) {
    if (e.kind === 'reset') {
      delete overrides[e.date];
      continue;
    }
    if (e.kind === 'date') {
      const wd = WEEKDAYS[weekdayIndex(e.date)];
      const source = e.fromWeekday ? plan.week[idx(e.fromWeekday)] : null;
      const day = e.session ? toDay(e.session, wd) : source ? { ...source, weekday: wd } : null;
      if (day) overrides[e.date] = day;
      continue;
    }
    // weekday: permanent change to the weekly plan
    const source = e.fromWeekday ? plan.week[idx(e.fromWeekday)] : null;
    const day = e.session ? toDay(e.session, e.weekday) : source ? { ...source, weekday: e.weekday } : null;
    if (day) plan = { ...plan, week: plan.week.map((d, i) => (i === idx(e.weekday) ? day : d)) };
  }
  // forget one-off changes older than two weeks
  const cutoff = addDays(isoDate(), -14);
  for (const d of Object.keys(overrides)) if (d < cutoff) delete overrides[d];
  return { plan, sessionOverrides: overrides };
}
