import { describe, expect, it } from 'vitest';
import { buildSteps, isPerSide, nextWork, parseTargetReps } from './steps';
import { defaultPlan } from '../defaultPlan';
import type { Exercise } from '../planSchema';

const ex = (o: Partial<Exercise>): Exercise => ({
  name: 'X', section: 'main', kind: 'strength', sets: 1, reps: '-', holdSec: 0, restSec: 0, cue: '', ...o,
});

describe('parseTargetReps', () => {
  it('reads the top of a range or a single number', () => {
    expect(parseTargetReps('8-10')).toBe(10);
    expect(parseTargetReps('6–8')).toBe(8);
    expect(parseTargetReps('12 each side')).toBe(12);
    expect(parseTargetReps('15')).toBe(15);
    expect(parseTargetReps('-')).toBeNull();
  });

  it('reads "2 x 15" as 15 reps, and splits it into 2 sets of 15', () => {
    expect(parseTargetReps('2 x 15')).toBe(15);
    const steps = buildSteps([ex({ name: 'Band pull-aparts', sets: 1, reps: '2 x 15' })]);
    const work = steps.filter((s) => s.kind === 'work');
    expect(work).toHaveLength(2);
    expect(work[0].kind === 'work' && work[0].targetReps).toBe(15);
    expect(work[0].kind === 'work' && work[0].repsLabel).toBe('15');
  });

  it('the default plan shows Band pull-aparts as 2 sets of 15', () => {
    const all = [...defaultPlan.week.flatMap((d) => d.exercises), ...(defaultPlan.dailyMobility ?? [])];
    const b = all.find((e) => e.name === 'Band pull-aparts');
    expect(b && [b.sets, b.reps]).toEqual([2, '15']);
  });
});

describe('buildSteps', () => {
  it('expands sets with rests between them (not after the last)', () => {
    const steps = buildSteps([ex({ name: 'Bench', sets: 3, reps: '6-8', restSec: 120 })]);
    expect(steps.map((s) => s.kind)).toEqual(['work', 'rest', 'work', 'rest', 'work']);
    const w = steps[0];
    expect(w.kind === 'work' && w.mode).toBe('reps');
    expect(w.kind === 'work' && w.targetReps).toBe(8);
  });

  it('splits timed per-side holds into left and right', () => {
    const steps = buildSteps([ex({ name: 'Pigeon', kind: 'yoga', holdSec: 90, cue: 'Front shin parallel. Each side.' })]);
    expect(steps.map((s) => (s.kind === 'work' ? s.side : 'rest'))).toEqual(['left', 'right']);
    expect(steps.every((s) => s.kind === 'work' && s.mode === 'timed' && s.seconds === 90)).toBe(true);
  });

  it('keeps rep-based per-side work as one step', () => {
    expect(buildSteps([ex({ reps: '10 each leg', sets: 1 })])).toHaveLength(1);
    expect(isPerSide(ex({ reps: '10 each leg' }))).toBe(true);
    expect(isPerSide(ex({ reps: '8 per lato' }))).toBe(true);
    expect(isPerSide(ex({ reps: '10 per gamba' }))).toBe(true);
    expect(isPerSide(ex({ reps: '8-10' }))).toBe(false);
  });

  it('orders warm-up, main, cool-down and keeps original indexes', () => {
    const steps = buildSteps([ex({ name: 'C', section: 'cooldown', holdSec: 30 }), ex({ name: 'W', section: 'warmup', holdSec: 30 }), ex({ name: 'M' })]);
    expect(steps.map((s) => (s.kind === 'work' ? `${s.ex.name}${s.exIdx}` : '-'))).toEqual(['W1', 'M2', 'C0']);
  });

  it('builds the whole default push day', () => {
    const steps = buildSteps(defaultPlan.week[0].exercises);
    expect(steps.filter((s) => s.kind === 'work').length).toBeGreaterThan(15);
    expect(nextWork(steps, 0)).toBeGreaterThan(0);
  });
});

describe('daily mobility routine', () => {
  it('falls back to the starter routine when the plan has none', async () => {
    const { getDailyMobility } = await import('./routines');
    expect(getDailyMobility({ ...defaultPlan, dailyMobility: [] })).toBe(defaultPlan.dailyMobility);
    expect(getDailyMobility({ ...defaultPlan, dailyMobility: undefined as unknown as Exercise[] })).toBe(defaultPlan.dailyMobility);
    const own = [ex({ name: 'Cat-cow', holdSec: 30 })];
    expect(getDailyMobility({ ...defaultPlan, dailyMobility: own })).toBe(own);
    expect(buildSteps([])).toEqual([]);
  });
});
