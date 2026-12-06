import { describe, expect, it } from 'vitest';
import { InvalidResponse, parseFrames, parseJob, parseLibrary, parseSheet, parseSheetResponse, parseSheetsIndex, parseVideoJobs } from './apiSchemas';

const BAD = [null, undefined, 'html', 42, []];

describe('validazione delle risposte del server', () => {
  it('struttura assente: errore gestibile, mai un TypeError', () => {
    for (const b of BAD) {
      for (const f of [parseFrames, parseSheetsIndex, parseSheetResponse, parseVideoJobs, parseLibrary, parseJob]) expect(() => f(b)).toThrow(InvalidResponse);
    }
  });

  it('oggetto vuoto: valori di default', () => {
    expect(parseFrames({})).toEqual([]);
    expect(parseSheetsIndex({})).toEqual({ frames: {}, videos: {} });
    expect(parseSheetResponse({})).toBeNull();
    expect(parseVideoJobs({})).toEqual([]);
    const lib = parseLibrary({});
    expect(lib.sources).toEqual([]);
    expect(lib.stats.tips).toBe(0);
    expect(lib.keys.gemini).toBe(false);
  });

  it('scarta gli elementi non validi e completa i campi mancanti', () => {
    expect(parseFrames({ frames: [{ idx: 0, data: 'data:x' }, { idx: 'a', data: 'y' }, null] })).toEqual([{ idx: 0, label: '', data: 'data:x', updatedAt: 0 }]);
    expect(parseSheetsIndex({ frames: { 'ex:a': 2, 'ex:b': 'x' }, videos: null })).toEqual({ frames: { 'ex:a': 2 }, videos: {} });
    expect(parseVideoJobs({ jobs: [{ ex_id: 'squat' }, { stage: 'done' }] })).toEqual([
      { ex_id: 'squat', stage: 'error', frame_tries: 0, video_tries: 0, cost: 0, error: null, updated_at: 0 },
    ]);
    const s = parseSheet({ name: 'Squat', mistakes: 'x', muscles: ['Glutei', 3], sources: [{ url: 'u', demo: { start: 5 } }], demo: { url: 'u', keyframes: [{ pose: 'giù' }] } });
    expect(s?.mistakes).toEqual([]);
    expect(s?.muscles).toEqual(['Glutei']);
    expect(s?.sources[0].demo).toBeNull();
    expect(s?.demo?.keyframes).toEqual([{ label: '', at: null, pose: 'giù' }]);
    expect(parseSheet({ name: 3 })).toBeNull();
    const lib = parseLibrary({ items: [{ id: 'v', status: 'boh' }], sources: [{ id: 's', enabled: false }, 3] });
    expect(lib.items[0].status).toBe('error');
    expect(lib.sources).toHaveLength(1);
    expect(lib.sources[0].enabled).toBe(false);
  });

  it('job del coach: stato obbligatorio, il resto ripulito', () => {
    expect(() => parseJob({ status: 'boh' })).toThrow(InvalidResponse);
    const j = parseJob({ status: 'done', text: 'ciao', planEdits: [{ kind: 'reset', date: '2026-12-07' }, { kind: 'x' }], reminders: 'x' });
    expect(j.text).toBe('ciao');
    expect(j.planEdits).toEqual([{ kind: 'reset', date: '2026-12-07' }]);
    expect(j.reminders).toBeNull();
  });
});
