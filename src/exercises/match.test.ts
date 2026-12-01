import { describe, expect, it } from 'vitest';
import { defaultPlan } from '../defaultPlan';
import { findExercise } from './match';
import { LIBRARY } from './library';

const all = [...defaultPlan.week.flatMap((d) => d.exercises), ...defaultPlan.dailyMobility];

describe('findExercise', () => {
  it('finds media for every exercise in the default plan', () => {
    const missing = all.filter((e) => !findExercise(e)).map((e) => e.name);
    expect(missing).toEqual([]);
  });

  it('maps names to the right movement', () => {
    const cases: Record<string, string> = {
      'Barbell bench press': 'bench-press',
      'Incline dumbbell press': 'incline-press',
      'Seated dumbbell shoulder press': 'seated-db-press',
      'Overhead barbell press': 'ohp',
      'Walking lunges': 'lunge',
      'Bulgarian split squat': 'split-squat',
      'Goblet squat hold': 'squat-hold',
      'Back squat': 'back-squat',
      'Low lunge (anjaneyasana)': 'low-lunge',
      'Half-kneeling hip flexor stretch': 'hip-flexor-stretch',
      'Downward dog with pedaling': 'down-dog-pedal',
      'Child’s pose with side reach': 'childs-pose',
      'Bike or incline walk intervals': 'cardio',
      'Easy bike or rower': 'cardio',
      'Easy walk': 'cardio',
      'Single-arm cable row': 'cable-row',
      'Chest-supported dumbbell row': 'db-row',
      'Bridge pose': 'bridge-pose',
      'Box breathing (4-4-4-4)': 'seated-breath',
      'Crunch': 'crunch',
    };
    for (const [name, id] of Object.entries(cases)) expect(findExercise({ name })?.id, name).toBe(id);
  });

  it('prefers the media id chosen by the coach', () => {
    expect(findExercise({ name: 'Something odd', media: 'pigeon' })?.id).toBe('pigeon');
    expect(findExercise({ name: 'Back squat', media: 'none' })?.id).toBe('cardio');
    expect(findExercise({ name: 'Unknown thing' })).toBeNull();
  });

  it('every library entry is well formed', () => {
    for (const e of LIBRARY) {
      if (e.kind === 'none') continue;
      expect(e.frames?.length, e.id).toBeGreaterThan(0);
      if (e.kind === 'animated') expect(e.frames!.length, e.id).toBeGreaterThan(1);
      expect(e.howTo.length, e.id).toBeGreaterThanOrEqual(3);
    }
    expect(new Set(LIBRARY.map((e) => e.id)).size).toBe(LIBRARY.length);
  });
});
