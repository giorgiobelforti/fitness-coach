// Generazione automatica dei video degli esercizi con l'utente come protagonista.
// Pipeline (vedi docs/knowledge/wiki/analisi/strategia-video-ai.md):
//   1. Nano Banana: fotogramma A (partenza) dalle foto dell'utente, poi B (punto più basso) modificando A.
//   2. Controllo dei fotogrammi con Gemini (tecnica + somiglianza); se non va, si rifanno con le correzioni.
//   3. Omni (video): A → B → A in un'unica ripresa da 6 s, camera ferma, una ripetizione.
//   4. Polling, download, controllo del video con Gemini; se non va si rigenera (max 3 tentativi).
// Le foto e i fotogrammi dell'utente restano nel Durable Object (mai nel repo).

/** Interruttore della generazione automatica di immagini e video (decisione dell'utente, 7/12/2026: costa troppo,
 * rimandata a una fase successiva). Spento: nessuna chiamata a Nano Banana, Omni o al controllo video. Per riaccendere: true. */
export const VIDEO_GEN_ENABLED = false;

export const IMAGE_MODEL = 'gemini-nano-banana-2.1';
export const VIDEO_MODEL = 'gemini-omni-1.2-flash';
const INTERACTIONS = 'https://generativelanguage.googleapis.com/v1beta/interactions';

/** Costi stimati (fonti di terze parti, da verificare sulla fattura). */
export const COST = { image: 0.04, videoPerSec: 0.07, check: 0.01 };
export const BUDGET_PER_JOB = 3;

export interface VideoSpec {
  id: string;
  name: string;
  view: string;
  gear: string;
  phases: string[];
  form: string[];
  avoid: string[];
  outfit: string;
  mat?: boolean;
}

export type Stage = 'frame_a' | 'frame_b' | 'frames_qc' | 'video' | 'video_poll' | 'video_qc' | 'done' | 'review' | 'error';

export interface Job {
  ex_id: string;
  spec: string;
  stage: Stage;
  frame_tries: number;
  video_tries: number;
  /** V3: 0 = clip di discesa A→B, 1 = estensione B→A. */
  video_part?: number;
  frame_a: string | null;
  frame_b: string | null;
  frame_a_id: string | null;
  interaction_id: string | null;
  feedback: string;
  qc: string | null;
  cost: number;
  error: string | null;
  next_at: number;
  updated_at: number;
}

export interface Img {
  mime: string;
  data: string; // base64
}

/** Tipo dell'immagine dai primi byte in base64 (Nano Banana restituisce JPEG). */
export const b64Mime = (data: string) => (data.startsWith('/9j/') ? 'image/jpeg' : data.startsWith('UklGR') ? 'image/webp' : 'image/png');

export const dataUrlToImg = (u: string): Img | null => {
  const m = /^data:(image\/[a-z]+);base64,(.+)$/.exec(u);
  return m ? { mime: m[1], data: m[2] } : null;
};

// ---- prompt (brevi: i modelli video seguono male i testi lunghi) -------------------------

const moving = (s: VideoSpec) => s.phases.length > 1;

/** Senza foto dell'utente: un atleta inventato (mai una persona reale o famosa). */
export const FICTIONAL =
  'a fictional athletic man in his early 30s, not resembling any real or famous person: short dark curly hair, warm olive skin, clean-shaven, lean muscular build';

export function frameAPrompt(s: VideoSpec, feedback = '', withPhotos = true): string {
  return [
    withPhotos
      ? `Photorealistic photo of the person in the reference photos: keep exactly the same face, curly hair, skin tone and body build.`
      : `Photorealistic photo of ${FICTIONAL}.`,
    `${moving(s) ? `Start position of the ${s.name}` : `Holding the ${s.name}`}: ${s.phases[0]}`,
    `Equipment: ${s.gear}.`,
    `Camera: ${s.view}, about 3.5 m away, whole body and all equipment visible with a margin, subject centred. Wide 16:9 frame.`,
    /45/.test(s.view)
      ? `The camera is diagonal, NOT front-on and NOT side-on: the person's body and the equipment are turned about 45° away from the camera, so we see the front of the torso and one side of the body at the same time; he faces towards the LEFT edge of the frame.`
      : '',
    `All equipment realistic and symmetric (identical plates on both sides).`,
    `Outfit: ${s.outfit}. Setting: clean, bright minimalist gym, plain light-grey wall, dark rubber floor${s.mat ? ', plain grey mat' : ''}, even soft light. No other people, no text, no mirrors.`,
    feedback ? `Fix these problems from the previous attempt: ${feedback}` : '',
  ]
    .filter(Boolean)
    .join('\n');
}

export function frameBPrompt(s: VideoSpec, feedback = '', fromImage = false): string {
  return [
    fromImage
      ? `Photorealistic photo of the same person as in the reference image, in the same gym, with the same camera angle, framing, light, clothes and equipment. New body position:`
      : `Same photo, same person, same camera, same framing, same gym, same light, same clothes, same equipment. Change ONLY the body position:`,
    `the bottom of the ${s.name}: ${s.phases[2] ?? s.phases[s.phases.length - 1]}`,
    `This is the DEEPEST point of the movement: go all the way down exactly as described. A half or quarter position is wrong.`,
    /squat/i.test(s.name)
      ? `Like the bottom of a weightlifter's deep high-bar squat: hips sink clearly BELOW the knees. Geometry check: the hip joint is LOWER than the knee joint, so the thighs slope down from the knees towards the hips; the buttocks are well below knee height, close to the calves; shins lean forward, torso leans forward about 35-45° while the back stays straight.`
      : '',
    `Correct technique: ${s.form.slice(0, 5).join('; ')}.`,
    feedback ? `Fix these problems from the previous attempt: ${feedback}` : '',
  ]
    .filter(Boolean)
    .join('\n');
}

/** Con un manichino di posa (worker/src/poses.ts) si parte dal punto più basso, la posa difficile:
 * foto nuova che copia il manichino; poi A si ottiene modificando B ("alzati"), che riesce facilmente. */
export function frameBottomFirstPrompt(s: VideoSpec, feedback = '', withPhotos = true): string {
  return [
    withPhotos
      ? `Photorealistic photo of the person in the reference photos (same face, curly hair, skin tone and build).`
      : `Photorealistic photo of ${FICTIONAL}.`,
    `Copy EXACTLY the body pose of the grey mannequin in the pose image: the same joint angles, the same depth, the same torso lean and the same facing direction (towards the LEFT edge of the frame). The mannequin itself must not appear.`,
    `The pose: the bottom of the ${s.name}. ${s.phases[2] ?? s.phases[s.phases.length - 1]}`,
    /squat/i.test(s.name) ? `Full-depth squat: hips sink below the knees, chest leaning forward over the knees, heels flat.` : '',
    `Equipment: ${s.gear}.`,
    `Camera: ${s.view}, about 3.5 m away, whole body and all equipment visible with a margin, subject centred. Wide 16:9 frame. Diagonal view, not front-on and not side-on.`,
    `Outfit: ${s.outfit}. Setting: clean, bright minimalist gym, plain light-grey wall, dark rubber floor${s.mat ? ', plain grey mat' : ''}, even soft light. No other people, no text, no mirrors.`,
    feedback ? `Fix these problems from the previous attempt: ${feedback}` : '',
  ]
    .filter(Boolean)
    .join('\n');
}

/** A ottenuto modificando B: stessa foto, la persona torna nella posizione di partenza. */
export function frameStandFromBottomPrompt(s: VideoSpec, feedback = ''): string {
  return [
    `Same photo, same person, same camera, same framing, same gym, same light, same clothes, same equipment, same facing direction. Change ONLY the body position:`,
    `he is now in the start position of the ${s.name}: ${s.phases[0]}`,
    feedback ? `Fix these problems from the previous attempt: ${feedback}` : '',
  ]
    .filter(Boolean)
    .join('\n');
}

export function videoPromptOmni(s: VideoSpec, feedback = ''): string {
  if (!moving(s))
    return [
      `Use this image as both the starting frame and the final frame.`,
      `Single continuous locked-off shot, the camera never moves. The person holds the position, breathing calmly, otherwise still.`,
      `No cuts, no dialogue, no music, no text.`,
      feedback ? `Avoid: ${feedback}` : '',
    ]
      .filter(Boolean)
      .join('\n');
  return [
    `Use the first image as the starting frame and the third image as the final frame. The second image is the bottom position, reached at about 3 seconds.`,
    `Single continuous locked-off shot, the camera never moves, no cuts.`,
    `[0-1s] still in the start position. [1-3s] one slow, controlled ${s.name} all the way down to EXACTLY the depth of the second image (as deep as in that image, not higher). [3-3.5s] brief pause. [3.5-5.5s] back up at the same speed, ${s.phases[3] ?? 'hips and chest rising together'}. [5.5-6s] still, exactly like the first image.`,
    `Exactly one repetition. Rigid equipment, realistic body mechanics. No dialogue, no music, no text.`,
    feedback ? `Fix: ${feedback}` : '',
  ]
    .filter(Boolean)
    .join('\n');
}

/** V3, clip 1: discesa con B come ULTIMO fotogramma (l'unico modo in cui Omni raggiunge davvero la profondità:
 * un'immagine "in mezzo" non è un vincolo, vedi raw/video-ai/2026-12-06-profondita-squat.md). */
export function videoPromptDescent(s: VideoSpec, feedback = ''): string {
  return [
    `Use the first image as the starting frame and the second image as the final frame.`,
    `Single continuous locked-off shot, the camera never moves, no cuts.`,
    `[0-0.5s] still in the start position. [0.5-3s] one slow, controlled ${s.name} descent all the way down, ending EXACTLY in the position of the second image (same depth).`,
    `Rigid equipment, realistic body mechanics. No dialogue, no music, no text.`,
    feedback ? `Fix: ${feedback}` : '',
  ]
    .filter(Boolean)
    .join('\n');
}

/** V3, clip 2: estensione del video generato, la risalita fino alla posizione di partenza (immagine di riferimento). */
export function videoPromptAscent(s: VideoSpec, feedback = ''): string {
  return [
    `Extend this video: from the bottom position he stands back up at the same slow, controlled speed, ${s.phases[3] ?? 'hips and chest rising together'}, and finishes standing still exactly like the reference image (the start position).`,
    `Same locked-off camera, it never moves, no cuts. Rigid equipment, realistic body mechanics. No dialogue, no music, no text.`,
    feedback ? `Fix: ${feedback}` : '',
  ]
    .filter(Boolean)
    .join('\n');
}

const QC_SCHEMA = `{"samePerson": 0-1, "view": 0-1, "technique": 0-1, "anatomy": 0-1, "redo": "none" | "A" | "B" | "both", "issues": ["short English description of each problem, as an instruction to fix it"]}`;
const FRAMES_QC_SCHEMA = `{"samePerson": 0-1, "view": 0-1, "technique": 0-1, "anatomy": 0-1, "redo": "none" | "A" | "B" | "both", "issuesA": ["problems of image A only, each as a short English instruction to fix it"], "issuesB": ["problems of image B only, same format"]}`;

export function framesQcPrompt(s: VideoSpec, withPhotos = true): string {
  return `You are a strict strength coach and image reviewer. ${withPhotos ? 'The first images are reference photos of a real person. The last two images are generated' : 'There are no reference photos: samePerson means A and B clearly show the same person. The two images are generated'}: (A) the start position and (B) ${moving(s) ? 'the bottom position' : 'the same hold'} of the exercise "${s.name}".
Required camera: ${s.view}. Required A: ${s.phases[0]} Required B: ${s.phases[2] ?? s.phases[0]}
Required technique: ${s.form.join('; ')}. Mistakes that must NOT appear: ${s.avoid.join('; ')}.
Score from 0 to 1: samePerson (is it clearly the same person as the reference photos: face, hair, build), view (camera matches), technique (both A and B correct for a qualified coach), anatomy (no deformities, correct equipment, one person, whole body visible). redo: which generated image must be regenerated (B is made by editing A, so if A is wrong answer "both").
Depth of B: correct when the hip crease is at or below the top of the knee; judge it from the thigh angle and do not ask for more depth than that.
Reply ONLY with JSON: ${FRAMES_QC_SCHEMA}`;
}

export function videoQcPrompt(s: VideoSpec): string {
  // samePerson = identità stabile nel clip (e uguale alle foto, se allegate)
  return `You are a strict strength coach reviewing an AI-generated demo video of "${s.name}" for an app. It must show exactly ONE ${moving(s) ? 'slow repetition' : 'still hold'} with perfect technique, a fixed camera (${s.view}), and the same person throughout.
Phases: ${s.phases.join(' | ')}
Required technique: ${s.form.join('; ')}. Mistakes that must NOT appear: ${s.avoid.join('; ')}.
Score from 0 to 1: samePerson (identity stable through the whole clip), view (camera fixed and correct), technique (a qualified coach would accept it as a model demo, including depth and one single repetition), anatomy (no morphing, no deformed limbs or equipment, no cuts).
Reply ONLY with JSON: ${QC_SCHEMA}`;
}

export interface Qc {
  samePerson: number;
  view: number;
  technique: number;
  anatomy: number;
  issues: string[];
  /** Solo per i fotogrammi: quale rifare. */
  redo?: 'none' | 'A' | 'B' | 'both';
  issuesA?: string[];
  issuesB?: string[];
}

export function parseQc(text: string): Qc {
  const m = text.match(/\{[\s\S]*\}/);
  const o = (m ? JSON.parse(m[0]) : {}) as Partial<Qc>;
  const list = (v: unknown) => (Array.isArray(v) ? v.map(String).slice(0, 6) : []);
  const n = (v: unknown) => (typeof v === 'number' && Number.isFinite(v) ? Math.max(0, Math.min(1, v)) : 0);
  return {
    samePerson: n(o.samePerson),
    view: n(o.view),
    technique: n(o.technique),
    anatomy: n(o.anatomy),
    issues: o.issues ? list(o.issues) : [...list(o.issuesA).map((x) => `A: ${x}`), ...list(o.issuesB).map((x) => `B: ${x}`)],
    issuesA: list(o.issuesA),
    issuesB: list(o.issuesB),
    redo: o.redo === 'A' || o.redo === 'B' || o.redo === 'none' ? o.redo : 'both',
  };
}

/** Correzioni per un solo fotogramma: il campo feedback è JSON {a,b} dopo il controllo dei fotogrammi, testo semplice dopo il video. */
export function frameFeedback(feedback: string, which: 'a' | 'b'): string {
  if (!feedback.startsWith('{')) return feedback;
  try {
    return String((JSON.parse(feedback) as Record<string, unknown>)[which] ?? '');
  } catch {
    return '';
  }
}

export const qcPass = (q: Qc, min = 0.75) => q.samePerson >= min && q.view >= min - 0.1 && q.technique >= min && q.anatomy >= min;
export const qcScore = (q: Qc) => (q.samePerson + q.view + q.technique + q.anatomy) / 4;

// ---- Interactions API ---------------------------------------------------------------------

type Content = { type: 'image'; data: string; mime_type: string } | { type: 'text'; text: string };

export const imgContent = (i: Img): Content => ({ type: 'image', data: i.data, mime_type: i.mime });

/** Cerca ricorsivamente il primo contenuto del tipo dato (image/video) nella risposta. */
export function findOutput(resp: unknown, type: 'image' | 'video'): { data?: string; uri?: string; mime?: string } | null {
  const seen = new Set<unknown>();
  const walk = (v: unknown): { data?: string; uri?: string; mime?: string } | null => {
    if (!v || typeof v !== 'object' || seen.has(v)) return null;
    seen.add(v);
    const o = v as Record<string, unknown>;
    if (o.type === type && (typeof o.data === 'string' || typeof o.uri === 'string'))
      return { data: o.data as string | undefined, uri: o.uri as string | undefined, mime: (o.mime_type ?? o.mimeType) as string | undefined };
    // formato generateContent: inlineData
    const inline = (o.inlineData ?? o.inline_data) as { mimeType?: string; mime_type?: string; data?: string } | undefined;
    if (inline?.data && (inline.mimeType ?? inline.mime_type ?? '').startsWith(type)) return { data: inline.data, mime: inline.mimeType ?? inline.mime_type };
    for (const x of Array.isArray(v) ? v : Object.values(o)) {
      const r = walk(x);
      if (r) return r;
    }
    return null;
  };
  return walk(resp);
}

export function interactionStatus(resp: unknown): string {
  const o = (resp ?? {}) as { status?: string; state?: string };
  return String(o.status ?? o.state ?? '').toLowerCase();
}

/** Riassunto breve di una risposta per i log (niente base64). */
export function summarize(resp: unknown): string {
  return JSON.stringify(resp, (k, v) => (typeof v === 'string' && v.length > 200 ? `<${v.length} chars>` : v)).slice(0, 1500);
}

export async function interact(fetcher: typeof fetch, key: string, body: unknown, base = INTERACTIONS): Promise<Record<string, unknown>> {
  const res = await fetcher(base, {
    method: 'POST',
    headers: { 'content-type': 'application/json', 'x-goog-api-key': key },
    body: JSON.stringify(body),
  });
  const json = (await res.json().catch(() => ({}))) as Record<string, unknown> & { error?: { message?: string } };
  if (!res.ok) {
    const e = new Error(`Interactions ${res.status}: ${json.error?.message ?? summarize(json)}`) as Error & { status?: number };
    e.status = res.status;
    throw e;
  }
  return json;
}

export async function getInteraction(fetcher: typeof fetch, key: string, id: string, base = INTERACTIONS): Promise<Record<string, unknown>> {
  const res = await fetcher(`${base}/${encodeURIComponent(id)}`, { headers: { 'x-goog-api-key': key } });
  const json = (await res.json().catch(() => ({}))) as Record<string, unknown> & { error?: { message?: string } };
  if (!res.ok) {
    const e = new Error(`Interactions GET ${res.status}: ${json.error?.message ?? summarize(json)}`) as Error & { status?: number };
    e.status = res.status;
    throw e;
  }
  return json;
}
