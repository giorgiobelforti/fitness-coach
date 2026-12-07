import { describe, expect, it } from 'vitest';
import type { ExerciseLog } from '../store';
import { lastTimeFor, num, recordsBeaten, suggestedWeight } from './history';

const log = (date: string, name: string, sets: [string, string][]): ExerciseLog => ({
  date,
  dayTitle: 'Push',
  name,
  done: true,
  sets: sets.map(([weight, reps]) => ({ weight, reps, done: true })),
});

describe('ultima volta', () => {
  const logs = {
    '2026-11-23|0': log('2026-11-23', 'Bench', [['57.5', '8'], ['57.5', '7']]),
    '2026-11-30|0': log('2026-11-30', 'Bench', [['60', '8'], ['60', '7'], ['62,5', '5']]),
    '2026-11-30|1': log('2026-11-30', 'Squat', [['80', '5']]),
  };
  it('prende la stessa serie dell’ultima seduta', () => {
    expect(lastTimeFor(logs, 'Bench', '2026-12-07', 1)).toEqual({ weight: '60', reps: '8' });
    expect(lastTimeFor(logs, 'Bench', '2026-12-07', 3)).toEqual({ weight: '62,5', reps: '5' });
  });
  it('se allora c’erano meno serie usa l’ultima fatta', () => {
    expect(lastTimeFor(logs, 'Squat', '2026-12-07', 3)).toEqual({ weight: '80', reps: '5' });
  });
  it('nessuna storia, nessuna seduta futura', () => {
    expect(lastTimeFor(logs, 'Row', '2026-12-07', 1)).toBeNull();
    expect(lastTimeFor(logs, 'Bench', '2026-11-30', 1)).toEqual({ weight: '57.5', reps: '8' });
  });
  it('peso proposto: serie di oggi, poi ultima volta, poi vuoto', () => {
    const today = { ...logs, '2026-12-07|0': log('2026-12-07', 'Bench', [['65', '5']]) };
    expect(suggestedWeight(today, 'Bench', '2026-12-07', 2, '2026-12-07|0')).toBe('65');
    expect(suggestedWeight(logs, 'Bench', '2026-12-07', 2, '2026-12-07|0')).toBe('60');
    expect(suggestedWeight(logs, 'Row', '2026-12-07', 1, '2026-12-07|3')).toBe('');
  });
  it('num legge la virgola', () => expect(num('62,5')).toBe(62.5));
});

describe('record personali', () => {
  const before = { '2026-11-30|0': log('2026-11-30', 'Bench', [['60', '8']]) };
  it('peso maggiore = record, con il confronto', () => {
    const r = recordsBeaten({ ...before, '2026-12-07|0': log('2026-12-07', 'Bench', [['62,5', '8']]) }, '2026-12-07');
    expect(r).toEqual([{ name: 'Bench', weight: '62,5', reps: '8', prevWeight: '60', prevReps: '8' }]);
  });
  it('più ripetizioni con lo stesso peso = record', () => {
    expect(recordsBeaten({ ...before, '2026-12-07|0': log('2026-12-07', 'Bench', [['60', '10']]) }, '2026-12-07')).toHaveLength(1);
  });
  it('uguale o peggio, o prima volta, o mobilità: nessun record', () => {
    expect(recordsBeaten({ ...before, '2026-12-07|0': log('2026-12-07', 'Bench', [['60', '8']]) }, '2026-12-07')).toHaveLength(0);
    expect(recordsBeaten({ '2026-12-07|0': log('2026-12-07', 'Bench', [['60', '8']]) }, '2026-12-07')).toHaveLength(0);
    expect(recordsBeaten({ ...before, '2026-12-07|m0': log('2026-12-07', 'Bench', [['90', '8']]) }, '2026-12-07')).toHaveLength(0);
  });
});
