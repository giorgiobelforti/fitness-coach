// Studio immagini: un prompt Nano Banana per ogni esercizio, caricamento singolo o in blocco.
import { useCallback, useEffect, useRef, useState } from 'react';
import type { Tab } from '../App';
import { call, serverReady } from '../server';
import { NANO_SPECS, nanoFileName, nanoLabels, nanoPrompt, type NanoSpec } from '../exercises/nanoPrompts';
import { exFramesKey, saveExerciseImage, saveFrame, useFrames } from '../exercises/myFrames';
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

function Row({ spec, avatar, count, open, onToggle, onSaved }: { spec: NanoSpec; avatar: string; count: number; open: boolean; onToggle: () => void; onSaved: () => void }) {
  const frames = useFrames(open ? exFramesKey(spec.id) : null);
  const file = useRef<HTMLInputElement>(null);
  const [msg, setMsg] = useState('');
  const [busy, setBusy] = useState(false);
  const labels = nanoLabels(spec);
  const done = count >= labels.length;

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(nanoPrompt(spec, avatar));
      setMsg('Prompt copiato ✓ – incollalo in Gemini con le tue foto');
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
  const remove = async () => {
    for (let i = 0; i < 4; i++) await saveFrame(exFramesKey(spec.id), i, '', '').catch(() => undefined);
    onSaved();
  };

  return (
    <div className="studio-row">
      <button type="button" className="studio-head" onClick={onToggle}>
        <span className={`studio-dot ${done ? 'on' : ''}`}>{done ? '✓' : labels.length > 1 ? '4' : '1'}</span>
        <span className="studio-name">
          {spec.name}
          <span className="small muted"> · {nanoFileName(spec)}</span>
        </span>
        <span className="muted">{open ? '▴' : '▾'}</span>
      </button>
      {open && (
        <div className="studio-body">
          {frames.length > 0 && <FramePlayer frames={frames} loop />}
          <div className="row gap wrap">
            <button type="button" className="btn small ghost" onClick={() => void copy()}>
              Copia prompt
            </button>
            <button type="button" className="btn small primary" disabled={busy} onClick={() => file.current?.click()}>
              {busy ? '…' : done ? 'Sostituisci immagine' : 'Carica immagine'}
            </button>
            {count > 0 && (
              <button type="button" className="btn small ghost" onClick={() => void remove()}>
                Elimina
              </button>
            )}
          </div>
          {msg && <p className="small">{msg}</p>}
          <details>
            <summary className="small muted">Mostra il prompt</summary>
            <pre className="studio-prompt">{nanoPrompt(spec, avatar)}</pre>
          </details>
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

export function Studio({ go }: { go: (t: Tab) => void }) {
  const [counts, setCounts] = useState<Record<string, number>>({});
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
      const r = await call<{ frames: Record<string, number> }>('/library/sheets');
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
        await saveExerciseImage(spec.id, f, nanoLabels(spec));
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
  const done = NANO_SPECS.filter((s) => (counts[s.id] ?? 0) >= nanoLabels(s).length).length;
  const groups = [...GROUPS.map(([g]) => g), 'Mobilità e yoga'];

  return (
    <div className="view">
      <header className="page-head row between">
        <div>
          <p className="muted">
            I tuoi video degli esercizi · {done}/{total}
          </p>
          <h1>📸 Studio immagini</h1>
        </div>
        <button type="button" className="btn ghost small" onClick={() => go('library')}>
          ← Biblioteca
        </button>
      </header>

      {!serverReady() && <p className="error">Collega prima il server nelle Impostazioni.</p>}

      <div className="card">
        <h3>Come si fa (gratis, con Nano Banana)</h3>
        <ol className="small studio-howto">
          <li>
            Apri{' '}
            <a className="link" href="https://gemini.google.com/app" target="_blank" rel="noreferrer">
              Gemini
            </a>{' '}
            e scegli il modello immagini (Nano Banana).
          </li>
          <li>Allega 2 tue foto: una a figura intera di fronte e un primo piano del viso, con buona luce.</li>
          <li>Qui tocca un esercizio → <b>Copia prompt</b> → incollalo in Gemini e invia.</li>
          <li>
            Controlla l'immagine: posizione corretta, mani e attrezzo giusti, 4 riquadri uguali. Se qualcosa non va, chiedi «rigenera» o correggi
            («le ginocchia devono andare verso l'esterno»).
          </li>
          <li>
            Scaricala e caricala con <b>Carica immagine</b> nella riga dell'esercizio. Se la salvi col nome indicato (es. <code>back-squat.png</code>) puoi caricarne
            tante insieme qui sotto.
          </li>
          <li>Ogni 8–10 esercizi apri una chat nuova e riallega le foto: il viso resta più fedele.</li>
        </ol>
        <button type="button" className="btn primary" disabled={bulkBusy || !serverReady()} onClick={() => bulk.current?.click()}>
          {bulkBusy ? 'Carico…' : 'Carica più immagini insieme'}
        </button>
        <input
          ref={bulk}
          type="file"
          accept="image/*"
          multiple
          hidden
          onChange={(e) => {
            void uploadMany(e.target.files);
            e.target.value = '';
          }}
        />
        {bulkMsg && <p className="small">{bulkMsg}</p>}
      </div>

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
              <Row spec={s} avatar={avatar} count={counts[s.id] ?? 0} open={open === s.id} onToggle={() => setOpen(open === s.id ? null : s.id)} onSaved={() => void load()} />
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}
