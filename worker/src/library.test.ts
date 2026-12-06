import { describe, expect, it } from 'vitest';
import {
  isoDurationSec,
  linkAt,
  parseAnalysis,
  parseContentUrl,
  parseYoutubeRss,
  pickVideos,
  searchTips,
  geminiText,
  type StoredTip,
} from './library';

describe('parseContentUrl', () => {
  it('recognises YouTube links', () => {
    expect(parseContentUrl('https://youtu.be/dQw4w9WgXcQ?si=abc')?.id).toBe('yt:dQw4w9WgXcQ');
    expect(parseContentUrl('https://www.youtube.com/watch?v=dQw4w9WgXcQ&t=10')?.id).toBe('yt:dQw4w9WgXcQ');
    expect(parseContentUrl('https://m.youtube.com/shorts/dQw4w9WgXcQ')?.url).toBe('https://www.youtube.com/watch?v=dQw4w9WgXcQ');
  });
  it('recognises Instagram and TikTok', () => {
    expect(parseContentUrl('https://www.instagram.com/reel/C1a2B3c4D5e/?igsh=xyz')).toMatchObject({ platform: 'instagram', id: 'ig:C1a2B3c4D5e' });
    expect(parseContentUrl('https://www.instagram.com/jeffnippard/p/C1a2B3c4D5e/')?.id).toBe('ig:C1a2B3c4D5e');
    expect(parseContentUrl('https://www.tiktok.com/@someone/video/7312345678901234567?lang=en')).toMatchObject({
      platform: 'tiktok',
      id: 'tt:7312345678901234567',
    });
    expect(parseContentUrl('https://vm.tiktok.com/ZMabc123/')?.platform).toBe('tiktok');
  });
  it('rejects junk', () => {
    expect(parseContentUrl('not a url')).toBeNull();
    expect(parseContentUrl('javascript:alert(1)')).toBeNull();
  });
});

describe('youtube helpers', () => {
  it('parses the RSS feed', () => {
    const xml = `<feed><entry><yt:videoId>abcdefghijk</yt:videoId><title>How To Squat &amp; Not Hurt</title><published>2026-11-01T10:00:00+00:00</published><media:statistics views="12345"/></entry><entry><yt:videoId>bad</yt:videoId></entry></feed>`;
    expect(parseYoutubeRss(xml)).toEqual([{ videoId: 'abcdefghijk', title: 'How To Squat & Not Hurt', published: '2026-11-01T10:00:00+00:00', views: 12345 }]);
  });
  it('parses ISO durations', () => {
    expect(isoDurationSec('PT1H2M3S')).toBe(3723);
    expect(isoDurationSec('PT45S')).toBe(45);
    expect(isoDurationSec('P1DT1S')).toBe(86401);
  });
  it('prefers tutorials and skips podcasts and seen videos', () => {
    const vids = [
      { videoId: 'a'.repeat(11), title: 'Podcast episode 200', published: '', durationSec: 7200 },
      { videoId: 'b'.repeat(11), title: 'How to fix your deadlift form', published: '', durationSec: 600, views: 1e6 },
      { videoId: 'c'.repeat(11), title: 'My morning vlog', published: '', durationSec: 600 },
      { videoId: 'd'.repeat(11), title: 'Best stretch for tight hips', published: '', durationSec: 300 },
    ];
    const picked = pickVideos(vids, new Set([`yt:${'d'.repeat(11)}`]), 2);
    expect(picked.map((v) => v.videoId[0])).toEqual(['b', 'c']);
  });
  it('links to the timestamp', () => {
    expect(linkAt('https://www.youtube.com/watch?v=abcdefghijk', '1:05')).toBe('https://www.youtube.com/watch?v=abcdefghijk&t=65s');
    expect(linkAt('https://www.instagram.com/reel/x/', '0:05')).toBe('https://www.instagram.com/reel/x/');
  });
});

describe('analysis parsing', () => {
  it('normalises model output', () => {
    const a = parseAnalysis(
      '```json\n' +
        JSON.stringify({
          relevant: true,
          topic: 'strength',
          summary: 'Come fare lo stacco rumeno.',
          tips: [
            { kind: 'technique', area: 'strength', text: 'Spingi il bacino indietro mantenendo la schiena neutra.', exercise: 'Romanian deadlift', keywords: ['rdl', 'stacco rumeno'], timestamp: '2:10', evidence: 'strong' },
            { kind: 'weird', area: 'nope', text: 'short' },
            { text: 'Mangia 1,6-2,2 g/kg di proteine al giorno.', timestamp: 'later', exercise: 'null' },
          ],
        }) +
        '\n```',
    );
    expect(a.tips).toHaveLength(2);
    expect(a.tips[0]).toMatchObject({ kind: 'technique', timestamp: '2:10', evidence: 'strong' });
    expect(a.tips[1]).toMatchObject({ kind: 'tip', area: 'strength', exercise: null, timestamp: null, evidence: null });
  });
  it('reads Gemini responses, skipping thoughts', () => {
    expect(geminiText({ candidates: [{ content: { parts: [{ text: 'hmm', thought: true }, { text: '{"a":' }, { text: '1}' }] } }] })).toBe('{"a":1}');
  });
});

describe('searchTips', () => {
  const tip = (id: number, p: Partial<StoredTip>): StoredTip => ({
    id,
    itemId: `yt:${id}`,
    sourceName: 'X',
    url: 'https://www.youtube.com/watch?v=abcdefghijk',
    title: 't',
    kind: 'tip',
    area: 'strength',
    text: '',
    exercise: null,
    keywords: [],
    timestamp: null,
    evidence: null,
    ...p,
  });
  const tips = [
    tip(1, { text: 'Tieni i talloni a terra nello squat.', exercise: 'Back squat', keywords: ['squat', 'heels', 'talloni'] }),
    tip(2, { area: 'nutrition', text: 'Distribuisci le proteine su 3-4 pasti.', keywords: ['protein', 'proteine', 'pasti'] }),
    tip(3, { text: 'Hip hinge per lo stacco rumeno.', exercise: 'Romanian deadlift', keywords: ['rdl', 'hamstrings'] }),
  ];
  it('finds by exercise, keywords and Italian words', () => {
    expect(searchTips(tips, 'squats talloni')[0].id).toBe(1);
    expect(searchTips(tips, 'quante proteine a colazione?')[0].id).toBe(2);
    expect(searchTips(tips, 'romanian deadlift cues')[0].id).toBe(3);
  });
  it('filters by area and returns nothing for stopwords only', () => {
    expect(searchTips(tips, 'proteine', { area: 'strength' })).toEqual([]);
    expect(searchTips(tips, 'come il della')).toEqual([]);
  });
});

describe('exercise sheets', () => {
  it('parses techniques with demo clip and rankings', async () => {
    const { parseAnalysis, exerciseKey } = await import('./library');
    const a = parseAnalysis(
      JSON.stringify({
        relevant: true,
        topic: 'strength',
        summary: 's',
        exercises: [
          {
            name: 'Romanian Deadlifts',
            nameIt: 'Stacco rumeno',
            aliases: ['RDL'],
            setup: ['Piedi alla larghezza delle anche'],
            steps: ['Spingi indietro il bacino'],
            cues: ['Schiena neutra'],
            rangeOfMotion: 'Fino a metà tibia',
            mistakes: [{ mistake: 'Piegare troppo le ginocchia', fix: 'Ginocchia morbide ma ferme' }, { fix: 'orfano' }],
            safety: [],
            demo: { start: '1:05', end: '1:12', view: 'side' },
          },
          { name: '' },
        ],
        rankings: [{ target: 'femorali', best: ['RDL', 'Seated leg curl'], avoid: [], why: 'allungamento' }],
      }),
    );
    expect(a.exercises).toHaveLength(1);
    expect(a.exercises[0].mistakes).toHaveLength(1);
    expect(a.exercises[0].demo).toEqual({ start: '1:05', end: '1:12', view: 'side' });
    expect(a.rankings[0].best).toContain('RDL');
    expect(exerciseKey('Romanian Deadlifts')).toBe(exerciseKey('romanian deadlift'));
    expect(exerciseKey('Glass')).toBe('glass');
  });
  it('builds a sheet from one trainer and formats it for the coach', async () => {
    const { sheetFromSingle, formatSheetForCoach, parseTechnique } = await import('./library');
    const t = parseTechnique({ name: 'Back squat', nameIt: 'Squat', cues: ['Ginocchia sulle punte'], mistakes: [{ mistake: 'Talloni su', fix: 'Peso sul mesopiede' }] })!;
    const s = sheetFromSingle('back squat', { creator: 'Squat University', t }, [], 1);
    const txt = formatSheetForCoach({ ...s, sources: [{ itemId: 'yt:x', creator: 'Squat University', title: 't', url: 'u', demo: null }] });
    expect(txt).toContain('Squat University');
    expect(txt).toContain('Talloni su → Peso sul mesopiede');
    expect(txt.split('\n').length).toBeGreaterThan(3);
  });
});

describe('gemini model & channel helpers', () => {
  it('picks the newest non-lite flash model', async () => {
    const { chooseFlashModel } = await import('./library');
    const g = ['generateContent'];
    expect(
      chooseFlashModel([
        { name: 'models/gemini-2.5-flash', supportedGenerationMethods: g },
        { name: 'models/gemini-3.5-flash-lite', supportedGenerationMethods: g },
        { name: 'models/gemini-3.5-flash', supportedGenerationMethods: g },
        { name: 'models/gemini-3.5-pro', supportedGenerationMethods: g },
        { name: 'models/gemini-4-flash-preview-tts', supportedGenerationMethods: ['tts'] },
      ]),
    ).toBe('gemini-3.5-flash');
    expect(chooseFlashModel([{ name: 'models/gemini-3.5-flash-lite' }])).toBe('gemini-3.5-flash-lite');
    expect(chooseFlashModel([{ name: 'models/text-embedding-004' }])).toBeNull();
  });
  it('finds the channel id in a page', async () => {
    const { channelIdFromHtml } = await import('./library');
    const id = 'UC' + 'a'.repeat(22);
    expect(channelIdFromHtml(`<link rel="canonical" href="https://www.youtube.com/channel/${id}">`)).toBe(id);
    expect(channelIdFromHtml(`{"externalId":"${id}"}`)).toBe(id);
    expect(channelIdFromHtml('nothing')).toBeNull();
  });
});

describe('parseJsonLoose', () => {
  it('repairs trailing commas but keeps strings intact', async () => {
    const { parseJsonLoose } = await import('./library');
    expect(parseJsonLoose('{"a": [1, 2,], "b": "x, }",\n}')).toEqual({ a: [1, 2], b: 'x, }' });
    expect(parseJsonLoose('{"u": "http://x.y"} ')).toEqual({ u: 'http://x.y' });
    expect(() => parseJsonLoose('{nope')).toThrow();
  });
});

describe('instagram & tiktok via apify', () => {
  it('normalises actor output and picks tutorials', async () => {
    const { parseApifyPosts, pickSocial } = await import('./library');
    const ig = parseApifyPosts('instagram', [
      { shortCode: 'ABC123', type: 'Video', videoUrl: 'https://cdn/x.mp4', caption: 'How to fix your squat\nmore', ownerUsername: 'squat_university', videoDuration: 45, videoPlayCount: 1000 },
      { shortCode: 'IMG1', type: 'Image', caption: 'photo' },
      { error: 'not_found' },
    ]);
    expect(ig).toHaveLength(1);
    expect(ig[0]).toMatchObject({ id: 'ig:ABC123', url: 'https://www.instagram.com/reel/ABC123/', mediaUrl: 'https://cdn/x.mp4', durationSec: 45 });
    const tt = parseApifyPosts('tiktok', [
      { id: '7312345678901234567', text: 'Knee pain fix', webVideoUrl: 'https://www.tiktok.com/@squatuniversity/video/7312345678901234567', authorMeta: { name: 'squatuniversity' }, videoMeta: { duration: 30 }, mediaUrls: ['https://api.apify.com/v2/key-value-stores/k/records/video.mp4'], playCount: 5 },
    ]);
    expect(tt[0]).toMatchObject({ id: 'tt:7312345678901234567', handle: 'squatuniversity', mediaUrl: 'https://api.apify.com/v2/key-value-stores/k/records/video.mp4' });
    const many = [5, 700, 40, 40, 40].map((d, i) => ({ ...ig[0], id: `ig:${i}`, durationSec: d, caption: i === 4 ? 'How to deadlift' : 'vlog' }));
    const picked = pickSocial(many, new Set(['ig:2']), 1);
    expect(picked.map((p) => p.id)).toEqual(['ig:4']);
  });
});

describe('exercise research on YouTube', () => {
  it('parses search results and keeps trusted tutorials', async () => {
    const { parseYoutubeSearch, pickResearch, titleMatch } = await import('./library');
    const vr = (id: string, title: string, ch: string, len: string) => ({
      videoRenderer: { videoId: id, title: { runs: [{ text: title }] }, lengthText: { simpleText: len }, ownerText: { runs: [{ text: ch, navigationEndpoint: { browseEndpoint: { browseId: ch } } }] } },
    });
    const data = { contents: { list: [vr('aaaaaaaaaaa', 'How To Squat With Perfect Form', 'UCtrust', '12:30'), vr('bbbbbbbbbbb', 'Squat tips', 'UCrandom', '5:00'), vr('ccccccccccc', 'Best bench press', 'UCtrust', '8:00'), vr('ddddddddddd', 'High bar back squat fix', 'UCtrust', '1:05:00')] } };
    const html = `<script>var ytInitialData = ${JSON.stringify(data)};</script>`;
    const v = parseYoutubeSearch(html);
    expect(v).toHaveLength(4);
    expect(v[0]).toMatchObject({ videoId: 'aaaaaaaaaaa', channelId: 'UCtrust', durationSec: 750 });
    expect(titleMatch('Best bench press', 'Back squat')).toBe(0);
    expect(titleMatch('How To Squat With Perfect Form', 'Back squat')).toBeGreaterThan(0);
    expect(pickResearch(v, new Set(['UCtrust']), 'Back squat', new Set()).map((x) => x.videoId)).toEqual(['aaaaaaaaaaa']);
  });
});

describe('titleMatch variants', () => {
  it('rejects a different variant of the same movement', async () => {
    const { titleMatch } = await import('./library');
    expect(titleMatch("How to Set Up and Perform Spanish Squats Correctly", 'Back squat')).toBe(0);
    expect(titleMatch('Goblet Squat Tutorial', 'Back squat')).toBe(0);
    expect(titleMatch('Fix Your Squat Depth', 'Back squat')).toBeGreaterThan(0);
    expect(titleMatch('Sumo deadlift guide', 'Romanian deadlift')).toBe(0);
    expect(titleMatch('Romanian Deadlift: 5 cues', 'Romanian deadlift')).toBeGreaterThan(0);
  });
});
