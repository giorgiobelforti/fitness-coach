// Le immagini dell'utente per ogni esercizio (create con Nano Banana nell'app Gemini, gratis).
// Salvate sul server (backup) e in IndexedDB sul telefono (per l'uso offline).
import { useEffect, useState } from 'react';
import { call, serverReady } from '../server';
import { parseFrames, type Frame } from '../apiSchemas';

export type { Frame };


const DB = 'fitness-coach-frames';
const STORE = 'frames';

function db(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const r = indexedDB.open(DB, 1);
    r.onupgradeneeded = () => r.result.createObjectStore(STORE);
    r.onsuccess = () => resolve(r.result);
    r.onerror = () => reject(r.error);
  });
}

async function idbGet(key: string): Promise<Frame[] | undefined> {
  try {
    const d = await db();
    return await new Promise((res) => {
      const q = d.transaction(STORE).objectStore(STORE).get(key);
      q.onsuccess = () => res(q.result as Frame[] | undefined);
      q.onerror = () => res(undefined);
    });
  } catch {
    return undefined;
  }
}

async function idbSet(key: string, frames: Frame[]) {
  try {
    const d = await db();
    d.transaction(STORE, 'readwrite').objectStore(STORE).put(frames, key);
  } catch {
    /* niente cache: si ricarica dal server */
  }
}

const listeners = new Set<(key: string) => void>();

export function useFrames(key: string | null): Frame[] {
  const [frames, setFrames] = useState<Frame[]>([]);
  useEffect(() => {
    if (!key) return;
    let alive = true;
    const load = async (fromServer: boolean) => {
      const local = await idbGet(key);
      if (alive && Array.isArray(local)) setFrames(parseFrames({ frames: local }));
      if (!fromServer || !serverReady()) return;
      try {
        const frames = parseFrames(await call<unknown>(`/library/frames?key=${encodeURIComponent(key)}`));
        await idbSet(key, frames);
        if (alive) setFrames(frames);
      } catch {
        /* offline */
      }
    };
    void load(true);
    const onChange = (k: string) => k === key && void load(false);
    listeners.add(onChange);
    return () => {
      alive = false;
      listeners.delete(onChange);
    };
  }, [key]);
  return frames;
}

/** Ridimensiona a max 768 px (lato lungo) e comprime in JPEG. */
export async function fileToDataUrl(file: File, max = 768): Promise<string> {
  const url = URL.createObjectURL(file);
  try {
    const img = await new Promise<HTMLImageElement>((res, rej) => {
      const i = new Image();
      i.onload = () => res(i);
      i.onerror = () => rej(new Error('Immagine non leggibile'));
      i.src = url;
    });
    const scale = Math.min(1, max / Math.max(img.naturalWidth, img.naturalHeight));
    const c = document.createElement('canvas');
    c.width = Math.round(img.naturalWidth * scale);
    c.height = Math.round(img.naturalHeight * scale);
    c.getContext('2d')!.drawImage(img, 0, 0, c.width, c.height);
    return c.toDataURL('image/jpeg', 0.85);
  } finally {
    URL.revokeObjectURL(url);
  }
}

export async function saveFrame(key: string, idx: number, label: string, data: string) {
  await call('/library/frames', { method: 'PUT', body: JSON.stringify({ key, idx, label, data }) });
  const local = ((await idbGet(key)) ?? []).filter((f) => f.idx !== idx);
  if (data) local.push({ idx, label, data, updatedAt: Date.now() });
  local.sort((a, b) => a.idx - b.idx);
  await idbSet(key, local);
  for (const l of listeners) l(key);
}

// ---- immagini Nano Banana per esercizio del catalogo ---------------------------------

/** Chiave delle immagini di un esercizio del catalogo. */
export const exFramesKey = (id: string) => `ex:${id}`;

async function loadImage(file: Blob): Promise<HTMLImageElement> {
  const url = URL.createObjectURL(file);
  try {
    return await new Promise<HTMLImageElement>((res, rej) => {
      const i = new Image();
      i.onload = () => res(i);
      i.onerror = () => rej(new Error('Immagine non leggibile'));
      i.src = url;
    });
  } finally {
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
}

/** Ritaglia un'area dell'immagine (in frazioni 0-1) e la comprime in JPEG. */
function crop(img: HTMLImageElement, x: number, y: number, w: number, h: number, max = 768): string {
  const sw = img.naturalWidth * w;
  const sh = img.naturalHeight * h;
  const scale = Math.min(1, max / Math.max(sw, sh));
  const c = document.createElement('canvas');
  c.width = Math.round(sw * scale);
  c.height = Math.round(sh * scale);
  c.getContext('2d')!.drawImage(img, img.naturalWidth * x, img.naturalHeight * y, sw, sh, 0, 0, c.width, c.height);
  return c.toDataURL('image/jpeg', 0.85);
}

/**
 * Divide la griglia 2×2 di Nano Banana nei 4 fotogrammi (sinistra→destra, alto→basso),
 * togliendo un piccolo margine per eliminare le linee bianche di separazione.
 */
export async function splitGrid(file: Blob, panels: number): Promise<string[]> {
  const img = await loadImage(file);
  if (panels <= 1) return [crop(img, 0, 0, 1, 1)];
  const m = 0.012; // margine interno di ogni pannello
  const out: string[] = [];
  for (let r = 0; r < 2; r++) for (let c = 0; c < 2; c++) out.push(crop(img, c / 2 + m, r / 2 + m, 0.5 - 2 * m, 0.5 - 2 * m));
  return out;
}

/** Salva l'immagine Nano Banana di un esercizio (griglia o foto singola) come fotogrammi. */
export async function saveExerciseImage(id: string, file: Blob, labels: string[]) {
  const frames = await splitGrid(file, labels.length);
  for (let i = 0; i < frames.length; i++) await saveFrame(exFramesKey(id), i, labels[i] ?? '', frames[i]);
  // toglie eventuali fotogrammi in più di una versione precedente
  for (let i = frames.length; i < 4; i++) await saveFrame(exFramesKey(id), i, '', '').catch(() => undefined);
}
