// Scheda esercizio dalla Biblioteca: video dimostrativo, come si fa, errori comuni, consigli dei trainer.
import { useEffect, useState } from 'react';
import { call, serverReady } from '../server';
import { parseSheet, parseSheetResponse } from '../apiSchemas';
import { exFramesKey, useFrames, type Frame } from './myFrames';
import { useVideo } from './myVideo';
import { ExerciseFigure } from './ExerciseFigure';
import type { ExerciseInfo } from './library';
import type { ExerciseSheet as Sheet } from '../../worker/src/library';

const CACHE_KEY = 'fitness-coach:sheets';
const TTL = 3 * 24 * 3600 * 1000;
type Cache = Record<string, { at: number; sheet: Sheet | null }>;

function readCache(): Cache {
  try {
    const raw: unknown = JSON.parse(localStorage.getItem(CACHE_KEY) ?? '{}');
    if (typeof raw !== 'object' || raw === null || Array.isArray(raw)) return {};
    // cache scritta da versioni precedenti o rovinata: si tengono solo le voci valide
    const out: Cache = {};
    for (const [k, v] of Object.entries(raw as Record<string, { at?: unknown; sheet?: unknown }>)) {
      if (v && typeof v === 'object' && typeof v.at === 'number') out[k] = { at: v.at, sheet: parseSheet(v.sheet) };
    }
    return out;
  } catch {
    return {};
  }
}

function writeCache(c: Cache) {
  try {
    localStorage.setItem(CACHE_KEY, JSON.stringify(c));
  } catch {
    /* storage pieno: pazienza */
  }
}

const cacheId = (names: string[]) => names.map((n) => n.toLowerCase().trim()).join('|');

/** Scheda per l'esercizio (nome del piano + nome/alias della libreria figure). Funziona anche offline, dalla cache. */
export function useSheet(names: string[]): Sheet | null {
  const id = cacheId(names.filter(Boolean));
  const [sheet, setSheet] = useState<Sheet | null>(() => readCache()[id]?.sheet ?? null);
  useEffect(() => {
    if (!id) return;
    const cached = readCache()[id];
    setSheet(cached?.sheet ?? null);
    if (!serverReady() || (cached && Date.now() - cached.at < TTL && cached.sheet)) return;
    const qs = id
      .split('|')
      .map((n) => `name=${encodeURIComponent(n)}`)
      .join('&');
    let alive = true;
    call<unknown>(`/library/sheet?${qs}`)
      .then((raw) => {
        const sheet = parseSheetResponse(raw);
        const c = readCache();
        c[id] = { at: Date.now(), sheet };
        writeCache(c);
        if (alive) setSheet(sheet);
      })
      .catch(() => {});
    return () => {
      alive = false;
    };
  }, [id]);
  return sheet;
}

const sec = (ts: string | null | undefined) => {
  const m = ts && /^(?:(\d+):)?(\d{1,2}):(\d{2})$/.exec(ts);
  return m ? Number(m[1] ?? 0) * 3600 + Number(m[2]) * 60 + Number(m[3]) : null;
};

/** La dimostrazione migliore: vista laterale se c'è. */
export function bestDemo(s: Sheet) {
  if (s.demo?.demo && s.demo.url.includes('youtube.com/watch')) {
    const id = new URL(s.demo.url).searchParams.get('v');
    const start = sec(s.demo.demo.start) ?? 0;
    const end = sec(s.demo.demo.end);
    return {
      creator: s.demo.creator,
      title: s.demo.title,
      embed: `https://www.youtube-nocookie.com/embed/${id}?start=${start}${end && end > start ? `&end=${end}` : ''}&playsinline=1&rel=0&modestbranding=1`,
      link: `${s.demo.url}&t=${start}s`,
    };
  }
  const withDemo = s.sources.filter((x) => x.demo && x.url.includes('youtube.com/watch'));
  const order = ['side', '45', 'front', 'back', 'mixed'];
  withDemo.sort((a, b) => order.indexOf(a.demo!.view) - order.indexOf(b.demo!.view));
  const d = withDemo[0];
  if (!d) return null;
  const id = new URL(d.url).searchParams.get('v');
  const start = sec(d.demo!.start) ?? 0;
  const end = sec(d.demo!.end);
  return {
    creator: d.creator,
    title: d.title,
    embed: `https://www.youtube-nocookie.com/embed/${id}?start=${start}${end && end > start ? `&end=${end}` : ''}&playsinline=1&rel=0&modestbranding=1`,
    link: `${d.url}&t=${start}s`,
  };
}

export function DemoVideo({ sheet }: { sheet: Sheet }) {
  const demo = bestDemo(sheet);
  if (!demo) return null;
  return (
    <div className="sheet-video">
      <iframe src={demo.embed} title={`${sheet.nameIt} – ${demo.creator}`} allow="encrypted-media; picture-in-picture" allowFullScreen loading="lazy" />
      <p className="small muted">
        Dimostrazione: {demo.creator} ·{' '}
        <a className="link" href={demo.link} target="_blank" rel="noreferrer">
          apri su YouTube
        </a>
      </p>
    </div>
  );
}

/** Box errori comuni + attenzione (usato anche nella modalità allenamento). */
export function MistakesBox({ sheet, compact }: { sheet: Sheet; compact?: boolean }) {
  if (!sheet.mistakes.length && !sheet.safety.length) return null;
  return (
    <div className="sheet-box warn">
      <h4>⚠️ Errori comuni</h4>
      <ul>
        {sheet.mistakes.slice(0, compact ? 4 : 10).map((m, i) => (
          <li key={i}>
            <strong>{m.mistake}</strong>
            {m.fix && <> → {m.fix}</>}
          </li>
        ))}
      </ul>
      {!compact && sheet.safety.length > 0 && (
        <>
          <h4>🛑 Attenzione</h4>
          <ul>
            {sheet.safety.map((x, i) => (
              <li key={i}>{x}</li>
            ))}
          </ul>
        </>
      )}
    </div>
  );
}

export function SheetBody({ sheet }: { sheet: Sheet }) {
  const creators = [...new Set(sheet.sources.map((s) => s.creator))];
  const list = (xs: string[]) => (
    <ul>
      {xs.map((x, i) => (
        <li key={i}>{x}</li>
      ))}
    </ul>
  );
  return (
    <div className="sheet">
      {sheet.muscles.length > 0 && <p className="small muted">Muscoli: {sheet.muscles.join(', ')}</p>}
      {sheet.setup.length > 0 && (
        <div>
          <h4>Posizione di partenza</h4>
          {list(sheet.setup)}
        </div>
      )}
      {sheet.steps.length > 0 && (
        <div>
          <h4>Esecuzione</h4>
          <ol className="steps">
            {sheet.steps.map((x, i) => (
              <li key={i}>{x}</li>
            ))}
          </ol>
        </div>
      )}
      {sheet.cues.length > 0 && (
        <div className="sheet-box">
          <h4>🎯 Punti chiave</h4>
          {list(sheet.cues)}
          {sheet.rangeOfMotion && (
            <p className="small">
              <strong>Quanto scendere / ampiezza:</strong> {sheet.rangeOfMotion}
            </p>
          )}
        </div>
      )}
      <MistakesBox sheet={sheet} />
      {sheet.notes.length > 0 && (
        <div>
          <h4>📝 Consigli dei trainer</h4>
          <ul>
            {sheet.notes.map((n, i) => (
              <li key={i}>
                {n.text}
                {n.source && <span className="muted"> – {n.source}</span>}
              </li>
            ))}
          </ul>
        </div>
      )}
      <p className="small muted">
        Fonti: {creators.join(', ')} ·{' '}
        {sheet.sources.slice(0, 4).map((s, i) => (
          <a key={i} className="link" href={s.url} target="_blank" rel="noreferrer" style={{ marginRight: 8 }}>
            ▶{i + 1}
          </a>
        ))}
      </p>
    </div>
  );
}

// ---- le tue immagini (Nano Banana) ----------------------------------------------------

/** Anima i fotogrammi avanti e indietro, come una GIF (1→2→3→2→1…). */
export function FramePlayer({ frames, ms = 750, loop }: { frames: Frame[]; ms?: number; loop?: boolean }) {
  const [i, setI] = useState(0);
  // loop: 1→2→3→4→1 (le 4 fasi di una ripetizione); altrimenti avanti e indietro
  const seq = frames.length > 2 && !loop ? [...frames.keys(), ...[...frames.keys()].slice(1, -1).reverse()] : [...frames.keys()];
  useEffect(() => {
    if (frames.length < 2) return;
    const t = setInterval(() => setI((x) => (x + 1) % seq.length), ms);
    return () => clearInterval(t);
  }, [frames.length, seq.length, ms]);
  const cur = seq[i % seq.length] ?? 0;
  return (
    <div className="frame-player">
      {frames.map((f, k) => (
        <img key={f.idx} src={f.data} alt={f.label} className={k === cur ? 'on' : ''} />
      ))}
      <span className="frame-label">{frames[cur]?.label}</span>
    </div>
  );
}

/**
 * In cima all'esercizio, dentro l'app:
 * 1) il tuo video (immagini Nano Banana animate), 2) la dimostrazione del trainer al secondo giusto,
 * 3) la figura animata. Mai una ricerca su YouTube.
 */
export function ExerciseMedia({ info, sheet, size = 'md', playing = true }: { info: ExerciseInfo | null; sheet: Sheet | null; size?: 'sm' | 'md' | 'lg'; playing?: boolean }) {
  const key = info && info.kind !== 'none' ? exFramesKey(info.id) : null;
  const video = useVideo(key);
  const frames = useFrames(key);
  const [showTrainer, setShowTrainer] = useState(false);
  const demo = sheet ? bestDemo(sheet) : null;
  const mine = !!video || frames.length > 0;
  return (
    <div className="ex-media">
      {video ? (
        <video className="my-video" src={video} autoPlay={playing} loop muted playsInline controls={false} />
      ) : frames.length > 0 ? (
        <FramePlayer frames={frames} loop ms={650} />
      ) : demo && sheet ? (
        <DemoVideo sheet={sheet} />
      ) : info && info.kind !== 'none' ? (
        <ExerciseFigure info={info} size={size} playing={playing} />
      ) : null}
      <div className="row gap wrap">
        {mine && demo && (
          <button type="button" className="link small" onClick={() => setShowTrainer((v) => !v)}>
            {showTrainer ? 'Nascondi il trainer ▴' : '▶ Guarda il trainer'}
          </button>
        )}
        {info && info.kind !== 'none' && !video && (
          <a className="link small" href={`#studio/${info.id}`}>
            🎬 Crea il tuo video
          </a>
        )}
      </div>
      {mine && showTrainer && sheet && <DemoVideo sheet={sheet} />}
    </div>
  );
}
