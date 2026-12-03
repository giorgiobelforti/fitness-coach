import { describe, expect, it } from 'vitest';
import { applyPlanEdits, dayFor } from './planEdits';
import { defaultPlan } from './defaultPlan';
import { isoDate, addDays, weekdayIndex } from './dates';

const today = isoDate();
const session = {
  title: 'Back & arms', type: 'gym' as const, focus: 'Pull', durationMin: 50,
  exercises: [{ name: 'Lat pulldown', section: 'main' as const, kind: 'strength' as const, sets: 3, reps: '10-12', holdSec: 0, restSec: 90, cue: 'Chest up', howTo: ['x'] }],
};
const base = { plan: defaultPlan, sessionOverrides: {} };

describe('applyPlanEdits', () => {
  it('adds a one-off session for a date without touching the weekly plan', () => {
    const r = applyPlanEdits(base, [{ kind: 'date', date: today, fromWeekday: null, session }]);
    expect(dayFor(r, today).title).toBe('Back & arms');
    expect(dayFor(r, today).exercises[0].media).toBe('lat-pulldown');
    expect(r.plan).toBe(defaultPlan);
    expect(dayFor(r, addDays(today, 7)).title).toBe(defaultPlan.week[weekdayIndex(today)].title);
  });

  it('copies another weekday and can be reset', () => {
    const r = applyPlanEdits(base, [{ kind: 'date', date: today, fromWeekday: 'Sat', session: null }]);
    expect(dayFor(r, today).title).toBe(defaultPlan.week[5].title);
    const back = applyPlanEdits(r, [{ kind: 'reset', date: today }]);
    expect(dayFor(back, today).title).toBe(defaultPlan.week[weekdayIndex(today)].title);
  });

  it('changes one weekday permanently', () => {
    const r = applyPlanEdits(base, [{ kind: 'weekday', weekday: 'Thu', fromWeekday: null, session }]);
    expect(r.plan.week[3]).toMatchObject({ weekday: 'Thu', title: 'Back & arms' });
    expect(r.plan.week[0]).toBe(defaultPlan.week[0]);
  });

  it('drops one-off changes older than two weeks', () => {
    const old = addDays(today, -20);
    const r = applyPlanEdits({ plan: defaultPlan, sessionOverrides: { [old]: defaultPlan.week[0] } }, []);
    expect(r.sessionOverrides[old]).toBeUndefined();
  });
});
