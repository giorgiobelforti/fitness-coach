// Trascrizioni integrali dei video di un creator (YouTube via URL, Instagram via Apify).
// Le trascrizioni restano nel Durable Object: il repo dell'app è pubblico e non le contiene.

/** Lunghezza di un segmento di video trascritto in una sola chiamata (secondi). */
export const SEGMENT_SEC = 15 * 60;

export interface TranscribeJob {
  /** id breve, es. "mattia-pieri" */
  id: string;
  name: string;
  youtube?: string; // handle "@..."
  instagram?: string; // handle senza @
}

export function normalizeJob(raw: Record<string, unknown> | null): TranscribeJob {
  const s = (v: unknown) => (typeof v === 'string' ? v.trim() : '');
  const name = s(raw?.name);
  const id = (s(raw?.id) || name)
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 60);
  if (!id || !name) throw new Error('Servono id e name');
  let youtube = s(raw?.youtube);
  if (youtube && !youtube.startsWith('@') && !youtube.startsWith('UC')) youtube = `@${youtube}`;
  const instagram = s(raw?.instagram).replace(/^@/, '') || undefined;
  if (!youtube && !instagram) throw new Error('Serve almeno un canale YouTube o un profilo Instagram');
  return { id, name, youtube: youtube || undefined, instagram };
}

/** Segmenti [inizio, fine) in secondi. Durata sconosciuta: un solo segmento senza fine. */
export function segments(durationSec: number | null | undefined): [number, number | null][] {
  if (!durationSec || durationSec <= SEGMENT_SEC + 120) return [[0, null]];
  const out: [number, number | null][] = [];
  for (let s = 0; s < durationSec; s += SEGMENT_SEC) {
    const end = s + SEGMENT_SEC;
    // l'ultimo pezzetto (< 2 minuti) si unisce al precedente
    if (durationSec - end < 120) {
      out.push([s, null]);
      break;
    }
    out.push([s, end]);
  }
  return out;
}

export const mmss = (sec: number) => {
  const h = Math.floor(sec / 3600);
  const m = Math.floor((sec % 3600) / 60);
  const s = Math.floor(sec % 60);
  const p = (n: number) => String(n).padStart(2, '0');
  return h ? `${h}:${p(m)}:${p(s)}` : `${p(m)}:${p(s)}`;
};

export const TRANSCRIPT_PROMPT = (ctx: { creator: string; title?: string; startSec?: number; endSec?: number | null }) => {
  const part =
    ctx.startSec || ctx.endSec
      ? `\nTrascrivi SOLO la parte del video da ${mmss(ctx.startSec ?? 0)} a ${ctx.endSec ? mmss(ctx.endSec) : 'fine'}. I timestamp sono quelli del video intero.`
      : '';
  return `Sei un trascrittore professionista. Il video è di ${ctx.creator}${ctx.title ? ` (titolo: "${ctx.title}")` : ''}.${part}

Scrivi la TRASCRIZIONE INTEGRALE E LETTERALE di tutto il parlato, nella lingua originale (di solito italiano).
Regole:
- Parola per parola: niente riassunti, niente parafrasi, niente tagli (nemmeno saluti, sponsor o ripetizioni).
- Metti un timestamp [mm:ss] (o [h:mm:ss]) all'inizio di ogni paragrafo, circa ogni 30-60 secondi.
- Se parla più di una persona, indica chi parla (es. "Mattia:", "Ospite:", "Intervistatore:").
- Se sullo schermo compaiono testi utili (grammature, tabelle, schede di allenamento, dosi, titoli), riportali tra parentesi quadre: [A schermo: ...].
- Se c'è musica senza parlato scrivi [musica]; se una parola non si capisce scrivi [incomprensibile].
- Nessuna introduzione o commento tuo: solo la trascrizione in testo semplice.
- Se il video non contiene parlato, scrivi solo: [nessun parlato] e descrivi in una riga cosa si vede.`;
};

/** Richiesta Gemini per la trascrizione: testo semplice, niente "thinking", eventuale segmento. */
export function transcriptRequest(
  video: { fileUri: string; mime?: string } | { base64: string; mime: string },
  prompt: string,
  opts: { startSec?: number; endSec?: number | null; lowRes?: boolean } = {},
) {
  const videoMetadata =
    opts.startSec || opts.endSec
      ? { videoMetadata: { startOffset: `${opts.startSec ?? 0}s`, ...(opts.endSec ? { endOffset: `${opts.endSec}s` } : {}) } }
      : {};
  const part =
    'base64' in video
      ? { inlineData: { mimeType: video.mime, data: video.base64 }, ...videoMetadata }
      : { fileData: { fileUri: video.fileUri, ...(video.mime ? { mimeType: video.mime } : {}) }, ...videoMetadata };
  return {
    contents: [{ role: 'user', parts: [part, { text: prompt }] }],
    generationConfig: {
      temperature: 0,
      maxOutputTokens: 60000,
      thinkingConfig: { thinkingBudget: 0 },
      ...(opts.lowRes === false ? {} : { mediaResolution: 'MEDIA_RESOLUTION_LOW' }),
    },
  };
}

/** Motivo di fine della risposta (MAX_TOKENS = troncata). */
export function finishReason(resp: unknown): string {
  return (resp as { candidates?: { finishReason?: string }[] }).candidates?.[0]?.finishReason ?? '';
}

/** Ripulisce il testo del modello (blocchi ``` e spazi). */
export function cleanTranscript(text: string): string {
  return text
    .replace(/^```[a-z]*\s*/i, '')
    .replace(/```\s*$/, '')
    .replace(/\r/g, '')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

export const wordCount = (t: string) => (t.match(/[\p{L}\p{N}']+/gu) ?? []).length;

// ---- elenco dei video senza chiave YouTube Data API (pagina pubblica della playlist "uploads") ----

export interface PlaylistPage {
  videos: { videoId: string; title: string; durationSec?: number }[];
  continuation: string | null;
}

/** Estrae un oggetto JSON assegnato in una pagina (es. `var ytInitialData = {...};`). */
export function extractJsonAfter(html: string, marker: string): unknown {
  const i = html.indexOf(marker);
  if (i < 0) return null;
  const start = html.indexOf('{', i + marker.length);
  if (start < 0) return null;
  let depth = 0;
  let inStr = false;
  for (let j = start; j < html.length; j++) {
    const c = html[j];
    if (inStr) {
      if (c === '\\') j++;
      else if (c === '"') inStr = false;
      continue;
    }
    if (c === '"') inStr = true;
    else if (c === '{') depth++;
    else if (c === '}' && --depth === 0) {
      try {
        return JSON.parse(html.slice(start, j + 1));
      } catch {
        return null;
      }
    }
  }
  return null;
}

/** Cerca ricorsivamente i video (playlistVideoRenderer) e il token di continuazione. */
export function parsePlaylistData(data: unknown): PlaylistPage {
  const videos: PlaylistPage['videos'] = [];
  let continuation: string | null = null;
  const walk = (o: unknown) => {
    if (!o || typeof o !== 'object') return;
    if (Array.isArray(o)) {
      for (const x of o) walk(x);
      return;
    }
    const r = o as Record<string, unknown>;
    const v = r.playlistVideoRenderer as Record<string, unknown> | undefined;
    if (v && typeof v.videoId === 'string') {
      const t = v.title as { runs?: { text?: string }[]; simpleText?: string } | undefined;
      const len = Number(v.lengthSeconds);
      videos.push({ videoId: v.videoId, title: t?.runs?.map((x) => x.text ?? '').join('') || t?.simpleText || '', ...(len > 0 ? { durationSec: len } : {}) });
      return;
    }
    // layout nuovo: lockupViewModel (video) con contentId e titolo nei metadati
    const l = r.lockupViewModel as { contentId?: string; contentType?: string; metadata?: { lockupMetadataViewModel?: { title?: { content?: string } } } } | undefined;
    if (l?.contentId && /^[\w-]{11}$/.test(l.contentId) && (!l.contentType || /VIDEO/.test(l.contentType))) {
      videos.push({ videoId: l.contentId, title: l.metadata?.lockupMetadataViewModel?.title?.content ?? '' });
      return;
    }
    const c = r.continuationCommand as { token?: string } | undefined;
    if (c?.token && !continuation) continuation = c.token;
    for (const k of Object.keys(r)) walk(r[k]);
  };
  walk(data);
  return { videos, continuation };
}

/** Chiave per riconoscere lo stesso video pubblicato come reel e come Short (titolo normalizzato). */
export function dupKey(title: string): string {
  return title
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/#\S+/g, '')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim()
    .slice(0, 50)
    .trim();
}
