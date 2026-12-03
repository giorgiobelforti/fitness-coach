// Scheda esercizio dalla Biblioteca: video dimostrativo, come si fa, errori comuni, consigli dei trainer.
import { useEffect, useRef, useState } from 'react';
import { call, serverReady } from '../server';
import { fileToDataUrl, saveFrame, useFrames, type Frame } from './myFrames';
import type { ExerciseSheet as Sheet } from '../../worker/src/library';

const CACHE_KEY = 'fitness-coach:sheets';
const TTL = 3 * 24 * 3600 * 1000;
type Cache = Record<string, { at: number; sheet: Sheet | null }>;

function readCache(): Cache {
  try {
    return JSON.parse(localStorage.getItem(CACHE_KEY) ?? '{}') as Cache;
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
    call<{ sheet: Sheet | null }>(`/library/sheet?${qs}`)
      .then((r) => {
        const c = readCache();
        c[id] = { at: Date.now(), sheet: r.sheet };
        writeCache(c);
        if (alive) setSheet(r.sheet);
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
export function FramePlayer({ frames, ms = 750 }: { frames: Frame[]; ms?: number }) {
  const [i, setI] = useState(0);
  const seq = frames.length > 2 ? [...frames.keys(), ...[...frames.keys()].slice(1, -1).reverse()] : [...frames.keys()];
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

function promptFor(sheet: Sheet, k: number): string {
  const kf = sheet.demo!.keyframes[k];
  const view = sheet.demo?.demo?.view;
  const viewText = view === 'side' ? 'side' : view === '45' ? '45-degree' : view === 'front' ? 'front' : view === 'back' ? 'back' : 'side';
  return [
    `Image 1 is me. Image 2 is a screenshot of a trainer doing the ${sheet.name} (${kf.label}).${k > 0 ? ' Image 3 is my previous picture for this exercise.' : ''}`,
    `Create a photorealistic full-body photo of ME (same face, hair, body shape and gym clothes as in image 1) in EXACTLY the same body position as the trainer in image 2.`,
    `Position: ${kf.pose}`,
    sheet.cues.length ? `The technique must be correct: ${sheet.cues.slice(0, 4).join('; ')}.` : '',
    `Same equipment as in image 2, held the same way. Camera: ${viewText} view, whole body and equipment in frame, camera at hip height, same framing as the trainer.`,
    k > 0
      ? 'Keep the same outfit, background, lighting and framing as image 3, so the pictures can be played as an animation.'
      : 'Background: plain light-grey wall and gym floor, soft even light.',
    'No text, no logos, no watermark. Vertical 3:4 image.',
  ]
    .filter(Boolean)
    .join('\n');
}

function tsLink(url: string, at: string | null) {
  const s = sec(at);
  return s == null ? url : `${url}&t=${s}s`;
}

/** Guida passo passo per creare le proprie immagini con Nano Banana (app Gemini, gratis). */
export function MyFramesMaker({ sheet, frames }: { sheet: Sheet; frames: Frame[] }) {
  const [msg, setMsg] = useState('');
  const [busy, setBusy] = useState<number | null>(null);
  const fileRefs = useRef<(HTMLInputElement | null)[]>([]);
  const kfs = sheet.demo?.keyframes ?? [];
  if (!sheet.demo || kfs.length < 2) return null;
  const byIdx = new Map(frames.map((f) => [f.idx, f]));

  const copy = async (k: number) => {
    try {
      await navigator.clipboard.writeText(promptFor(sheet, k));
      setMsg(`Prompt ${k + 1} copiato ✓`);
    } catch {
      setMsg('Non riesco a copiare: tieni premuto sul testo per copiarlo.');
    }
  };

  const upload = async (k: number, file: File | undefined) => {
    if (!file) return;
    setBusy(k);
    setMsg('');
    try {
      await saveFrame(sheet.key, k, kfs[k].label, await fileToDataUrl(file));
      setMsg('Immagine salvata ✓');
    } catch (e) {
      setMsg(`⚠️ ${(e as Error).message}`);
    } finally {
      setBusy(null);
    }
  };

  return (
    <details className="sheet-box frames-maker">
      <summary>
        <strong>📸 Le tue immagini</strong> <span className="small muted">({frames.length}/{kfs.length}) · Nano Banana, gratis</span>
      </summary>
      <ol className="small frames-howto">
        <li>Per ogni posizione apri il video del trainer al secondo indicato e fai uno screenshot.</li>
        <li>
          Apri{' '}
          <a className="link" href="https://gemini.google.com/app" target="_blank" rel="noreferrer">
            Gemini
          </a>
          , allega una tua foto a figura intera (e, dalla seconda posizione, la tua immagine precedente), poi lo screenshot, e incolla il prompt.
        </li>
        <li>Salva l'immagine e caricala qui. Se mani, attrezzo o postura sono sbagliati, rigenerala.</li>
      </ol>
      {kfs.map((kf, k) => {
        const f = byIdx.get(k);
        return (
          <div key={k} className="frame-row">
            {f ? <img src={f.data} alt={kf.label} className="frame-thumb" /> : <div className="frame-thumb empty">{k + 1}</div>}
            <div className="frame-info">
              <strong className="small">
                {k + 1}. {kf.label}
              </strong>
              <div className="row gap wrap">
                {kf.at && (
                  <a className="btn small ghost" href={tsLink(sheet.demo!.url, kf.at)} target="_blank" rel="noreferrer">
                    ▶ {kf.at}
                  </a>
                )}
                <button type="button" className="btn small ghost" onClick={() => void copy(k)}>
                  Copia prompt
                </button>
                <button type="button" className="btn small primary" disabled={busy === k} onClick={() => fileRefs.current[k]?.click()}>
                  {busy === k ? '…' : f ? 'Sostituisci' : 'Carica'}
                </button>
                {f && (
                  <button type="button" className="btn small ghost" onClick={() => void saveFrame(sheet.key, k, kf.label, '')}>
                    ✕
                  </button>
                )}
              </div>
              <input
                ref={(el) => {
                  fileRefs.current[k] = el;
                }}
                type="file"
                accept="image/*"
                hidden
                onChange={(e) => {
                  void upload(k, e.target.files?.[0]);
                  e.target.value = '';
                }}
              />
            </div>
          </div>
        );
      })}
      {msg && <p className="small">{msg}</p>}
    </details>
  );
}

/** In cima alla scheda: le tue immagini animate se ci sono, altrimenti il video del trainer. */
export function SheetMedia({ sheet }: { sheet: Sheet }) {
  const frames = useFrames(sheet.key);
  const [showTrainer, setShowTrainer] = useState(false);
  const mine = frames.length >= 2;
  return (
    <>
      {mine ? <FramePlayer frames={frames} /> : <DemoVideo sheet={sheet} />}
      {mine && bestDemo(sheet) && (
        <button type="button" className="link small" onClick={() => setShowTrainer((v) => !v)}>
          {showTrainer ? 'Nascondi il trainer ▴' : 'Guarda il trainer ▾'}
        </button>
      )}
      {mine && showTrainer && <DemoVideo sheet={sheet} />}
      <MyFramesMaker sheet={sheet} frames={frames} />
    </>
  );
}
