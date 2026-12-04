import { describe, expect, it } from 'vitest';
import { NANO_SPECS, nanoPrompt } from './nanoPrompts';
import { LIBRARY } from './library';

describe('Nano Banana prompts', () => {
  it('cover every catalog exercise with media, with the right number of phases', () => {
    const ids = new Set(NANO_SPECS.map((s) => s.id));
    expect(LIBRARY.filter((e) => e.kind !== 'none' && !ids.has(e.id)).map((e) => e.id)).toEqual([]);
    expect([...ids].filter((i) => !LIBRARY.some((e) => e.id === i))).toEqual([]);
    expect(NANO_SPECS.filter((s) => (LIBRARY.find((e) => e.id === s.id)!.kind === 'still') !== (s.phases.length === 1)).map((s) => s.id)).toEqual([]);
    expect(NANO_SPECS.filter((s) => s.phases.length !== 1 && s.phases.length !== 4)).toEqual([]);
  });
  it('builds a self-contained grid prompt', () => {
    const p = nanoPrompt(NANO_SPECS[0]);
    expect(p).toContain('2×2 grid');
    expect(p).toContain('Panel 4 (bottom-right)');
  });
});
