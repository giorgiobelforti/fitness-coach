// Il video dell'utente per ogni esercizio (generato con Veo/Flow o simili): mp4 salvato sul server
// a pezzi e in IndexedDB sul telefono, così si vede anche offline.
import { useEffect, useState } from 'react';
import { call, rawFetch, serverReady } from '../server';
import { parseSheetsIndex } from '../apiSchemas';

const DB = 'fitness-coach-videos';
const STORE = 'videos';
const PART = 1_400_000;
export const MAX_VIDEO = 28_000_000;

interface Cached {
  blob: Blob;
  at: number;
}

function db(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const r = indexedDB.open(DB, 1);
    r.onupgradeneeded = () => r.result.createObjectStore(STORE);
    r.onsuccess = () => resolve(r.result);
    r.onerror = () => reject(r.error);
  });
}

async function idb<T>(mode: IDBTransactionMode, fn: (s: IDBObjectStore) => IDBRequest): Promise<T | undefined> {
  try {
    const d = await db();
    return await new Promise((res) => {
      const q = fn(d.transaction(STORE, mode).objectStore(STORE));
      q.onsuccess = () => res(q.result as T);
      q.onerror = () => res(undefined);
    });
  } catch {
    return undefined;
  }
}

// Quali esercizi hanno un video sul server (una sola richiesta per sessione).
let index: Promise<Record<string, number> | null> | null = null;
function serverIndex(): Promise<Record<string, number> | null> {
  if (!index)
    index = serverReady()
      ? call<unknown>('/library/sheets')
          .then((r) => parseSheetsIndex(r).videos)
          .catch(() => {
            index = null;
            return null;
          })
      : Promise.resolve(null);
  return index;
}

const listeners = new Set<(key: string) => void>();

/** URL locale (blob:) del video dell'esercizio, o null. */
export function useVideo(key: string | null): string | null {
  const [url, setUrl] = useState<string | null>(null);
  useEffect(() => {
    if (!key) return;
    let alive = true;
    let current: string | null = null;
    const show = (blob: Blob | null) => {
      if (!alive) return;
      if (current) URL.revokeObjectURL(current);
      current = blob ? URL.createObjectURL(blob) : null;
      setUrl(current);
    };
    const load = async () => {
      const local = await idb<Cached>('readonly', (s) => s.get(key));
      show(local?.blob ?? null);
      const remote = await serverIndex();
      if (!alive || !remote) return;
      const at = remote[key];
      if (!at) {
        if (local) {
          await idb('readwrite', (s) => s.delete(key));
          show(null);
        }
        return;
      }
      if (local && local.at >= at) return;
      try {
        const res = await rawFetch(`/library/video?key=${encodeURIComponent(key)}`);
        if (!res.ok) return;
        const blob = new Blob([await res.arrayBuffer()], { type: 'video/mp4' });
        await idb('readwrite', (s) => s.put({ blob, at } satisfies Cached, key));
        show(blob);
      } catch {
        /* offline */
      }
    };
    void load();
    const onChange = (k: string) => k === key && void load();
    listeners.add(onChange);
    return () => {
      alive = false;
      listeners.delete(onChange);
      if (current) URL.revokeObjectURL(current);
    };
  }, [key]);
  return url;
}

/** Carica un video (mp4/mov) per l'esercizio, a pezzi. */
export async function saveVideo(key: string, file: File, onProgress?: (p: number) => void) {
  if (file.size > MAX_VIDEO) throw new Error(`Video troppo grande (max ${Math.round(MAX_VIDEO / 1e6)} MB): accorcialo o riduci la qualità`);
  const buf = await file.arrayBuffer();
  const parts = Math.ceil(buf.byteLength / PART);
  for (let i = 0; i < parts; i++) {
    const res = await rawFetch(`/library/video?key=${encodeURIComponent(key)}&part=${i}`, { method: 'PUT', body: buf.slice(i * PART, (i + 1) * PART) });
    if (!res.ok) throw new Error(((await res.json().catch(() => ({}))) as { error?: string }).error ?? `Errore server ${res.status}`);
    onProgress?.((i + 1) / parts);
  }
  const at = Date.now();
  await idb('readwrite', (s) => s.put({ blob: new Blob([buf], { type: 'video/mp4' }), at } satisfies Cached, key));
  index = null;
  for (const l of listeners) l(key);
}

export async function deleteVideo(key: string) {
  await rawFetch(`/library/video?key=${encodeURIComponent(key)}`, { method: 'DELETE' });
  await idb('readwrite', (s) => s.delete(key));
  index = null;
  for (const l of listeners) l(key);
}
