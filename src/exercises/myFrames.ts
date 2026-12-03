// Le immagini dell'utente per ogni esercizio (create con Nano Banana nell'app Gemini, gratis).
// Salvate sul server (backup) e in IndexedDB sul telefono (per l'uso offline).
import { useEffect, useState } from 'react';
import { call, serverReady } from '../server';

export interface Frame {
  idx: number;
  label: string;
  data: string; // data URL
  updatedAt: number;
}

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
      if (alive && local) setFrames(local);
      if (!fromServer || !serverReady()) return;
      try {
        const r = await call<{ frames: Frame[] }>(`/library/frames?key=${encodeURIComponent(key)}`);
        await idbSet(key, r.frames);
        if (alive) setFrames(r.frames);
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
