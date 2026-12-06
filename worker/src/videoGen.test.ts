import { describe, expect, it } from 'vitest';
import { findOutput, frameAPrompt, frameFeedback, parseQc, qcPass, videoPromptOmni, type VideoSpec } from './videoGen';

const spec: VideoSpec = {
  id: 'back-squat',
  name: 'Barbell back squat',
  view: '45-degree front-side view',
  gear: 'barbell',
  phases: ['stand', 'quarter', 'bottom', 'up'],
  form: ['knees out'],
  avoid: ['knees in'],
  outfit: 'black t-shirt',
};

describe('videoGen', () => {
  it('trova immagini e video nelle risposte', () => {
    expect(findOutput({ steps: [{ model_output: { content: [{ type: 'text', text: 'x' }, { type: 'image', data: 'AAA', mime_type: 'image/png' }] } }] }, 'image')?.data).toBe('AAA');
    expect(findOutput({ outputs: [{ type: 'video', uri: 'https://x/v.mp4' }] }, 'video')?.uri).toBe('https://x/v.mp4');
    expect(findOutput({ candidates: [{ content: { parts: [{ inlineData: { mimeType: 'image/png', data: 'B' } }] } }] }, 'image')?.data).toBe('B');
    expect(findOutput({ steps: [] }, 'video')).toBeNull();
  });
  it('legge il giudizio di qualità', () => {
    const q = parseQc('```json\n{"samePerson":0.9,"view":0.8,"technique":0.85,"anatomy":0.9,"issues":[]}\n```');
    expect(qcPass(q)).toBe(true);
    expect(qcPass(parseQc('{"samePerson":0.3,"view":1,"technique":1,"anatomy":1}'))).toBe(false);
    expect(parseQc('niente').technique).toBe(0);
  });
  it('correzioni separate per i due fotogrammi', () => {
    const q = parseQc('{"samePerson":1,"view":1,"technique":0.4,"anatomy":1,"redo":"B","issuesA":[],"issuesB":["go deeper"]}');
    expect(q.redo).toBe('B');
    expect(q.issues).toEqual(['B: go deeper']);
    const fb = JSON.stringify({ a: '', b: q.issuesB!.join('; ') });
    expect(frameFeedback(fb, 'a')).toBe('');
    expect(frameFeedback(fb, 'b')).toBe('go deeper');
    expect(frameFeedback('camera moved', 'a')).toBe('camera moved');
  });
  it('prompt brevi, con le correzioni', () => {
    expect(frameAPrompt(spec, 'face differs').split(/\s+/).length).toBeLessThan(150);
    expect(videoPromptOmni(spec)).toContain('Exactly one repetition');
    expect(videoPromptOmni({ ...spec, phases: ['hold'] })).toContain('both the starting frame and the final frame');
  });
});
