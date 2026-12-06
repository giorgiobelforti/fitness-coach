// Studio immagini: un prompt Nano Banana per ogni esercizio, caricamento singolo o in blocco.
import { useCallback, useEffect, useRef, useState } from 'react';
import type { Tab } from '../App';
import { call, serverReady } from '../server';
import { parseSheetsIndex, parseVideoJobs, type VideoJob } from '../apiSchemas';
import { NANO_SPECS, findSpec, nanoFileName, nanoLabels, nanoPrompt, videoPrompt, videoSpec, type NanoSpec } from '../exercises/nanoPrompts';
import { deleteVideo, saveVideo, useVideo } from '../exercises/myVideo';
import { exFramesKey, fileToDataUrl, saveExerciseImage, saveFrame, useFrames } from '../exercises/myFrames';
import { FramePlayer } from '../exercises/ExerciseSheet';

// La descrizione dell'avatar resta solo su questo telefono (dato personale: mai nel repo né sul server).
const AVATAR_KEY = 'fitness-coach:avatar';
const readAvatar = () => {
  try {
    return localStorage.getItem(AVATAR_KEY) ?? '';
  } catch {
    return '';
  }
};

const GROUPS: [string, string[]][] = [
  ['Gambe', ['back-squat', 'front-squat', 'goblet-squat', 'squat-hold', 'bodyweight-squat', 'leg-press', 'deadlift', 'rdl', 'kb-swing', 'hip-thrust', 'glute-bridge', 'lunge', 'split-squat', 'step-up', 'leg-curl', 'leg-extension', 'calf-raise']],
  ['Spinta', ['bench-press', 'db-bench', 'incline-press', 'ohp', 'seated-db-press', 'push-up', 'dips', 'chest-fly', 'triceps-pushdown', 'overhead-extension']],
  ['Tirata', ['pull-up', 'lat-pulldown', 'barbell-row', 'db-row', 'cable-row', 'face-pull', 'band-pull-apart', 'lateral-raise', 'front-raise', 'biceps-curl']],
  ['Core', ['plank', 'side-plank', 'dead-bug', 'bird-dog', 'hanging-knee-raise', 'crunch', 'farmer-carry']],
];

function groupOf(id: string) {
  return GROUPS.find(([, ids]) => ids.includes(id))?.[0] ?? 'Mobilità e yoga';
}

/** Riconosce l'esercizio dal nome del file (es. "back-squat.png", "back-squat (1).jpg", "Back_Squat.PNG"). */
export function specForFile(name: string): NanoSpec | undefined {
  const base = name
    .toLowerCase()
    .replace(/\.[a-z0-9]+$/, '')
    .replace(/\s*\(\d+\)$/, '')
    .replace(/[\s_]+/g, '-')
    .replace(/-?(copy|copia)$/, '');
  return NANO_SPECS.find((s) => s.id === base);
}

const isVideo = (f: File) => f.type.startsWith('video/') || /\.(mp4|mov|m4v)$/i.test(f.name);

function Row({ spec, avatar, count, hasVideo, open, onToggle, onSaved }: { spec: NanoSpec; avatar: string; count: number; hasVideo: boolean; open: boolean; onToggle: () => void; onSaved: () => void }) {
  const frames = useFrames(open ? exFramesKey(spec.id) : null);
  const video = useVideo(open ? exFramesKey(spec.id) : null);
  const file = useRef<HTMLInputElement>(null);
  const vfile = useRef<HTMLInputElement>(null);
  const [msg, setMsg] = useState('');
  const [busy, setBusy] = useState(false);
  const labels = nanoLabels(spec);
  const done = hasVideo;

  const copy = async (kind: 'video' | 'image') => {
    try {
      await navigator.clipboard.writeText(kind === 'video' ? videoPrompt(spec, avatar) : nanoPrompt(spec, avatar));
      setMsg(kind === 'video' ? 'Prompt video copiato ✓ – incollalo in Gemini (Video) o in Flow con le tue foto' : 'Prompt immagine copiato ✓ – incollalo in Gemini con le tue foto');
    } catch {
      setMsg('Non riesco a copiare: tieni premuto sul testo qui sotto.');
    }
  };
  const upload = async (f: File | undefined) => {
    if (!f) return;
    setBusy(true);
    setMsg('');
    try {
      await saveExerciseImage(spec.id, f, labels);
      setMsg('Salvata ✓');
      onSaved();
    } catch (e) {
      setMsg(`⚠️ ${(e as Error).message}`);
    } finally {
      setBusy(false);
    }
  };
  const uploadVideo = async (f: File | undefined) => {
    if (!f) return;
    setBusy(true);
    setMsg('Carico il video…');
    try {
      await saveVideo(exFramesKey(spec.id), f, (p) => setMsg(`Carico il video… ${Math.round(p * 100)}%`));
      setMsg('Video salvato ✓');
      onSaved();
    } catch (e) {
      setMsg(`⚠️ ${(e as Error).message}`);
    } finally {
      setBusy(false);
    }
  };
  const removeVideo = async () => {
    await deleteVideo(exFramesKey(spec.id)).catch(() => undefined);
    onSaved();
  };
  const remove = async () => {
    for (let i = 0; i < 4; i++) await saveFrame(exFramesKey(spec.id), i, '', '').catch(() => undefined);
    onSaved();
  };

  return (
    <div className="studio-row">
      <button type="button" className="studio-head" onClick={onToggle}>
        <span className={`studio-dot ${done ? 'on' : ''}`}>{done ? '✓' : count >= labels.length ? '🖼' : '·'}</span>
        <span className="studio-name">
          {spec.name}
          <span className="small muted"> · {spec.id}.mp4</span>
        </span>
        <span className="muted">{open ? '▴' : '▾'}</span>
      </button>
      {open && (
        <div className="studio-body">
          {video ? <video className="my-video" src={video} autoPlay loop muted playsInline /> : frames.length > 0 && <FramePlayer frames={frames} loop />}
          <p className="small muted">🎬 Video ({spec.id}.mp4)</p>
          <div className="row gap wrap">
            <button type="button" className="btn small ghost" onClick={() => void copy('video')}>
              Copia prompt video
            </button>
            <button type="button" className="btn small primary" disabled={busy} onClick={() => vfile.current?.click()}>
              {busy ? '…' : hasVideo ? 'Sostituisci video' : 'Carica video'}
            </button>
            {hasVideo && (
              <button type="button" className="btn small ghost" onClick={() => void removeVideo()}>
                Elimina video
              </button>
            )}
          </div>
          {msg && <p className="small">{msg}</p>}
          <details>
            <summary className="small muted">Mostra il prompt video</summary>
            <pre className="studio-prompt">{videoPrompt(spec, avatar)}</pre>
          </details>
          <details>
            <summary className="small muted">🖼 Immagine (facoltativa: fotogramma di partenza o riserva) · {nanoFileName(spec)}</summary>
            <div className="row gap wrap">
              <button type="button" className="btn small ghost" onClick={() => void copy('image')}>
                Copia prompt immagine
              </button>
              <button type="button" className="btn small ghost" disabled={busy} onClick={() => file.current?.click()}>
                {count >= labels.length ? 'Sostituisci immagine' : 'Carica immagine'}
              </button>
              {count > 0 && (
                <button type="button" className="btn small ghost" onClick={() => void remove()}>
                  Elimina immagine
                </button>
              )}
            </div>
            <pre className="studio-prompt">{nanoPrompt(spec, avatar)}</pre>
          </details>
          <input
            ref={vfile}
            type="file"
            accept="video/mp4,video/quicktime,video/*"
            hidden
            onChange={(e) => {
              void uploadVideo(e.target.files?.[0]);
              e.target.value = '';
            }}
          />
          <input
            ref={file}
            type="file"
            accept="image/*"
            hidden
            onChange={(e) => {
              void upload(e.target.files?.[0]);
              e.target.value = '';
            }}
          />
        </div>
      )}
    </div>
  );
}



const STAGE: Record<string, string> = {
  frame_a: 'creo il fotogramma di partenza',
  frame_b: 'creo il fotogramma del punto più basso',
  frames_qc: 'controllo i fotogrammi',
  video: 'avvio il video',
  video_poll: 'genero il video (qualche minuto)',
  video_qc: 'controllo il video',
  done: '✓ pronto',
  review: '⚠️ da rivedere',
  error: '⚠️ errore',
};

/** Generazione automatica sul server: foto una volta, poi fa tutto da solo. */
function AutoVideo({ onChange }: { onChange: () => unknown }) {
  const doneCount = useRef(-1);
  const [photos, setPhotos] = useState<number | null>(null);
  const [jobs, setJobs] = useState<VideoJob[]>([]);
  const [msg, setMsg] = useState('');
  const [busy, setBusy] = useState(false);
  const [frames, setFrames] = useState<{ a: string | null; b: string | null } | null>(null);
  const input = useRef<HTMLInputElement>(null);

  const refresh = useCallback(async () => {
    if (!serverReady()) return;
    try {
      const [p, raw] = await Promise.all([call<{ count?: unknown }>('/library/photos'), call<unknown>('/library/videojobs')]);
      const j = { jobs: parseVideoJobs(raw) };
      setPhotos(typeof p?.count === 'number' ? p.count : 0);
      setJobs(j.jobs);
      const d = j.jobs.filter((x) => x.stage === 'done').length;
      if (d !== doneCount.current) {
        if (doneCount.current >= 0) onChange();
        doneCount.current = d;
      }
    } catch {
      /* offline */
    }
  }, [onChange]);
  useEffect(() => {
    void refresh();
    const t = setInterval(() => void refresh(), 20_000);
    return () => clearInterval(t);
  }, [refresh]);

  const start = async (id: string) => {
    const spec = findSpec(id);
    if (!spec) return;
    await call('/library/videojobs', { method: 'POST', body: JSON.stringify({ spec: videoSpec(spec) }) });
    await refresh();
  };

  const upload = async (files: FileList | null) => {
    if (!files?.length) return;
    setBusy(true);
    try {
      const list = Array.from(files).slice(0, 6);
      for (let i = 0; i < list.length; i++) {
        setMsg(`Carico la foto ${i + 1}/${list.length}…`);
        await call('/library/photos', { method: 'PUT', body: JSON.stringify({ idx: i, data: await fileToDataUrl(list[i], 1024) }) });
      }
      for (let i = list.length; i < 6; i++) await call('/library/photos', { method: 'PUT', body: JSON.stringify({ idx: i, data: '' }) });
      setMsg('Foto salvate ✓');
      if (!jobs.some((j) => j.ex_id === 'back-squat')) {
        await start('back-squat');
        setMsg('Foto salvate ✓ – parte la prova con lo squat');
      }
      await refresh();
    } catch (e) {
      setMsg(`⚠️ ${(e as Error).message}`);
    } finally {
      setBusy(false);
    }
  };

  const showFrames = async (id: string) => {
    setFrames(
      await call<{ a?: unknown; b?: unknown }>(`/library/videojobs/frames?ex=${id}`)
        .then((r) => ({ a: typeof r?.a === 'string' ? r.a : null, b: typeof r?.b === 'string' ? r.b : null }))
        .catch(() => null),
    );
  };

  return (
    <div className="card">
      <h3>🤖 Video automatici</h3>
      <p className="small muted">
        Carica una volta 3–6 tue foto (viso di fronte, corpo intero di fronte, di lato e a 45°, buona luce, senza occhiali da sole). Il server crea il video di ogni esercizio, lo fa controllare
        all'AI e lo rifà se non va. Le foto restano solo sul tuo server.
      </p>
      <div className="row gap wrap">
        <button type="button" className="btn primary small" disabled={busy || !serverReady()} onClick={() => input.current?.click()}>
          {busy ? '…' : photos ? `Sostituisci le foto (${photos})` : 'Carica le tue foto'}
        </button>
        {!!photos && !jobs.some((j) => j.ex_id === 'back-squat') && (
          <button type="button" className="btn ghost small" onClick={() => void start('back-squat')}>
            Prova con lo squat
          </button>
        )}
      </div>
      {msg && <p className="small">{msg}</p>}
      {jobs.map((j) => (
        <div key={j.ex_id} className="small studio-job">
          <b>{findSpec(j.ex_id)?.name ?? j.ex_id}</b>: {STAGE[j.stage] ?? j.stage}
          {j.frame_tries > 1 ? ` · fotogrammi rifatti ${j.frame_tries - 1}×` : ''}
          {j.video_tries > 1 ? ` · video rifatto ${j.video_tries - 1}×` : ''} · ~{j.cost.toFixed(2)} $
          {j.error && <div className="muted">{j.error.slice(0, 200)}</div>}{' '}
          <button type="button" className="link small" onClick={() => void showFrames(j.ex_id)}>
            fotogrammi
          </button>
          {['done', 'review', 'error'].includes(j.stage) && (
            <>
              {' · '}
              <button type="button" className="link small" onClick={() => void start(j.ex_id)}>
                rifai
              </button>
            </>
          )}
        </div>
      ))}
      {frames && (frames.a || frames.b) && (
        <div className="row gap">
          {frames.a && <img src={frames.a} alt="partenza" style={{ width: '48%', borderRadius: 8 }} />}
          {frames.b && <img src={frames.b} alt="punto più basso" style={{ width: '48%', borderRadius: 8 }} />}
        </div>
      )}
      <input
        ref={input}
        type="file"
        accept="image/*"
        multiple
        hidden
        onChange={(e) => {
          void upload(e.target.files);
          e.target.value = '';
        }}
      />
    </div>
  );
}

export function Studio({ go }: { go: (t: Tab) => void }) {
  const [counts, setCounts] = useState<Record<string, number>>({});
  const [videos, setVideos] = useState<Record<string, number>>({});
  const [open, setOpen] = useState<string | null>(() => location.hash.split('/')[1] ?? null);
  const [bulkMsg, setBulkMsg] = useState('');
  const [avatar, setAvatar] = useState(readAvatar);
  const saveAvatar = (v: string) => {
    setAvatar(v);
    try {
      localStorage.setItem(AVATAR_KEY, v);
    } catch {
      /* privata */
    }
  };
  const [bulkBusy, setBulkBusy] = useState(false);
  const bulk = useRef<HTMLInputElement>(null);

  const load = useCallback(async () => {
    if (!serverReady()) return;
    try {
      const r = parseSheetsIndex(await call<unknown>('/library/sheets'));
      setVideos(Object.fromEntries(Object.entries(r.videos ?? {}).map(([k, n]) => [k.slice(3), n])));
      setCounts(Object.fromEntries(Object.entries(r.frames).filter(([k]) => k.startsWith('ex:')).map(([k, n]) => [k.slice(3), n])));
    } catch {
      /* offline */
    }
  }, []);
  useEffect(() => {
    void load();
  }, [load]);
  useEffect(() => {
    if (open) document.getElementById(`studio-${open}`)?.scrollIntoView({ block: 'start' });
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const uploadMany = async (files: FileList | null) => {
    if (!files?.length) return;
    setBulkBusy(true);
    const ok: string[] = [];
    const unknown: string[] = [];
    for (const f of Array.from(files)) {
      const spec = specForFile(f.name);
      if (!spec) {
        unknown.push(f.name);
        continue;
      }
      setBulkMsg(`Carico ${spec.name}… (${ok.length + 1}/${files.length})`);
      try {
        if (isVideo(f)) await saveVideo(exFramesKey(spec.id), f);
        else await saveExerciseImage(spec.id, f, nanoLabels(spec));
        ok.push(spec.name);
      } catch (e) {
        unknown.push(`${f.name} (${(e as Error).message})`);
      }
    }
    setBulkBusy(false);
    setBulkMsg(
      [ok.length ? `✓ Salvate ${ok.length}: ${ok.join(', ')}.` : '', unknown.length ? `⚠️ Non riconosciute: ${unknown.join(', ')}. Caricale dalla riga dell'esercizio.` : '']
        .filter(Boolean)
        .join(' '),
    );
    void load();
  };

  const total = NANO_SPECS.length;
  const done = NANO_SPECS.filter((s) => videos[s.id]).length;
  const groups = [...GROUPS.map(([g]) => g), 'Mobilità e yoga'];

  return (
    <div className="view">
      <header className="page-head row between">
        <div>
          <p className="muted">
            I tuoi video degli esercizi · {done}/{total}
          </p>
          <h1>🎬 Studio video</h1>
        </div>
        <button type="button" className="btn ghost small" onClick={() => go('library')}>
          ← Biblioteca
        </button>
      </header>

      {!serverReady() && <p className="error">Collega prima il server nelle Impostazioni.</p>}

      <div className="card">
        <h3>Come si fa</h3>
        <ol className="small studio-howto">
          <li>La prima volta incolla la descrizione di te nel riquadro «Il tuo avatar» qui sotto: finisce in ogni prompt.</li>
          <li>Tocca un esercizio → <b>Copia prompt video</b>.</li>
          <li>
            Apri{' '}
            <a className="link" href="https://gemini.google.com/app" target="_blank" rel="noreferrer">
              Gemini
            </a>{' '}
            → <b>Video</b>, oppure{' '}
            <a className="link" href="https://labs.google/fx/tools/flow" target="_blank" rel="noreferrer">
              Google Flow
            </a>{' '}
            (crediti gratuiti ogni giorno). Allega una tua foto a figura intera e una del viso, incolla il prompt e invia.
          </li>
          <li>Controlla: una ripetizione pulita, camera ferma, tecnica giusta. Se qualcosa non va, rigenera o correggi («ginocchia più verso l'esterno»).</li>
          <li>
            Scarica il video e toccalo su <b>Carica video</b>. Se lo salvi col nome indicato (es. <code>back-squat.mp4</code>) puoi caricarne tanti insieme qui sotto.
          </li>
        </ol>
        <button type="button" className="btn primary" disabled={bulkBusy || !serverReady()} onClick={() => bulk.current?.click()}>
          {bulkBusy ? 'Carico…' : 'Carica più video/immagini insieme'}
        </button>
        <input
          ref={bulk}
          type="file"
          accept="image/*,video/*"
          multiple
          hidden
          onChange={(e) => {
            void uploadMany(e.target.files);
            e.target.value = '';
          }}
        />
        {bulkMsg && <p className="small">{bulkMsg}</p>}
      </div>

      <AutoVideo onChange={load} />

      <div className="card">
        <h3>🧑 Il tuo avatar</h3>
        <p className="small muted">
          Incolla qui la descrizione dettagliata di te: verrà aggiunta a ogni prompt, così il viso e il fisico restano uguali in tutte le immagini. Resta solo su questo
          telefono.
        </p>
        <textarea className="studio-avatar" rows={6} value={avatar} onChange={(e) => saveAvatar(e.target.value)} placeholder="Descrizione dell'avatar…" />
      </div>

      {groups.map((g) => (
        <div className="card" key={g}>
          <h3>{g}</h3>
          {NANO_SPECS.filter((s) => groupOf(s.id) === g).map((s) => (
            <div id={`studio-${s.id}`} key={s.id}>
              <Row spec={s} avatar={avatar} hasVideo={!!videos[s.id]} count={counts[s.id] ?? 0} open={open === s.id} onToggle={() => setOpen(open === s.id ? null : s.id)} onSaved={() => void load()} />
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}
