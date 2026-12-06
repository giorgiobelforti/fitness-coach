import { describe, expect, it } from 'vitest';
import { SEGMENT_SEC, TRANSCRIPT_PROMPT, cleanTranscript, extractJsonAfter, finishReason, mmss, normalizeJob, parsePlaylistData, segments, transcriptRequest, wordCount } from './transcripts';

describe('normalizeJob', () => {
  it('builds id and handles', () => {
    expect(normalizeJob({ name: 'Mattia Pieri', youtube: 'nutrizionistamattiapieri', instagram: '@nutrizionistamattiapieri' })).toEqual({
      id: 'mattia-pieri',
      name: 'Mattia Pieri',
      youtube: '@nutrizionistamattiapieri',
      instagram: 'nutrizionistamattiapieri',
    });
    expect(normalizeJob({ id: 'x', name: 'X', youtube: 'UCabc' }).youtube).toBe('UCabc');
  });
  it('rejects incomplete jobs', () => {
    expect(() => normalizeJob({ name: 'Solo nome' })).toThrow();
    expect(() => normalizeJob(null)).toThrow();
  });
});

describe('segments', () => {
  it('keeps short or unknown videos whole', () => {
    expect(segments(undefined)).toEqual([[0, null]]);
    expect(segments(600)).toEqual([[0, null]]);
    expect(segments(SEGMENT_SEC + 60)).toEqual([[0, null]]);
  });
  it('splits long videos and merges a short tail', () => {
    expect(segments(3600)).toEqual([
      [0, 900],
      [900, 1800],
      [1800, 2700],
      [2700, null],
    ]);
    expect(segments(1860)).toEqual([
      [0, 900],
      [900, null],
    ]);
  });
});

describe('transcript request', () => {
  it('formats timestamps', () => {
    expect(mmss(65)).toBe('01:05');
    expect(mmss(3725)).toBe('1:02:05');
  });
  it('adds the clip window for segments', () => {
    const r = transcriptRequest({ fileUri: 'https://www.youtube.com/watch?v=abc' }, 'p', { startSec: 900, endSec: 1800 });
    expect(r.contents[0].parts[0]).toEqual({ fileData: { fileUri: 'https://www.youtube.com/watch?v=abc' }, videoMetadata: { startOffset: '900s', endOffset: '1800s' } });
    expect(r.generationConfig).toMatchObject({ temperature: 0, thinkingConfig: { thinkingBudget: 0 }, mediaResolution: 'MEDIA_RESOLUTION_LOW' });
    const whole = transcriptRequest({ base64: 'AAA', mime: 'video/mp4' }, 'p');
    expect(whole.contents[0].parts[0]).toEqual({ inlineData: { mimeType: 'video/mp4', data: 'AAA' } });
  });
  it('mentions the segment in the prompt', () => {
    expect(TRANSCRIPT_PROMPT({ creator: 'Mattia', startSec: 900, endSec: 1800 })).toContain('da 15:00 a 30:00');
    expect(TRANSCRIPT_PROMPT({ creator: 'Mattia' })).not.toContain('SOLO la parte');
  });
  it('cleans output and counts words', () => {
    expect(cleanTranscript('```text\n[00:00] Ciao a tutti!\n\n\n\n[00:30] Oggi parliamo di proteine.\n```')).toBe('[00:00] Ciao a tutti!\n\n[00:30] Oggi parliamo di proteine.');
    expect(wordCount("[00:00] Ciao, oggi parliamo dell'1,6 g/kg")).toBe(9);
    expect(finishReason({ candidates: [{ finishReason: 'MAX_TOKENS' }] })).toBe('MAX_TOKENS');
  });
});

describe('playlist page fallback', () => {
  it('extracts ytInitialData and videos with continuation', () => {
    const data = {
      contents: [
        { playlistVideoRenderer: { videoId: 'aaaaaaaaaaa', title: { runs: [{ text: 'Dieta ' }, { text: 'CrossFit {1}' }] }, lengthSeconds: '754' } },
        { playlistVideoRenderer: { videoId: 'bbbbbbbbbbb', title: { simpleText: 'Short "x"' } } },
        { continuationItemRenderer: { continuationEndpoint: { continuationCommand: { token: 'TOKEN1' } } } },
      ],
    };
    const html = `<script>var ytInitialData = ${JSON.stringify(data)};</script><script>other}</script>`;
    const parsed = parsePlaylistData(extractJsonAfter(html, 'var ytInitialData ='));
    expect(parsed.videos).toEqual([
      { videoId: 'aaaaaaaaaaa', title: 'Dieta CrossFit {1}', durationSec: 754 },
      { videoId: 'bbbbbbbbbbb', title: 'Short "x"' },
    ]);
    expect(parsed.continuation).toBe('TOKEN1');
    expect(extractJsonAfter('nothing', 'var ytInitialData =')).toBeNull();
  });
});

describe('dupKey', () => {
  it('matches the same video across platforms', async () => {
    const { dupKey } = await import('./transcripts');
    expect(dupKey('Caffè appena sveglio e cortisolo: il mito ☕️ #nutrizione #cortisolo')).toBe(dupKey('Caffè appena sveglio e cortisolo: il mito'));
    expect(dupKey('🔥')).toBe('');
  });
});
