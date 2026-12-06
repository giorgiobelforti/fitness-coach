// Validazione delle risposte del server (Worker). Una risposta vuota, troncata o con campi del tipo
// sbagliato non deve mai rompere una schermata: i campi mancanti prendono un valore di default,
// gli elementi non validi di una lista vengono scartati, e se manca proprio la struttura
// si lancia un errore "gestibile" (che le schermate mostrano come messaggio, non come schermo bianco).
// Niente dipendenze: controlli scritti a mano, leggeri per il bundle.
import type { ExerciseSheet } from '../worker/src/library';
import type { PlanEdit } from '../worker/src/reminderTools';
import type { NotifPrefs, Reminder } from './store';

type U = unknown;
type Obj = Record<string, U>;

export class InvalidResponse extends Error {
  constructor(what: string) {
    super(`Risposta del server non valida (${what}).`);
  }
}

const isObj = (x: U): x is Obj => typeof x === 'object' && x !== null && !Array.isArray(x);
const str = (x: U, d = ''): string => (typeof x === 'string' ? x : d);
const strOrNull = (x: U): string | null => (typeof x === 'string' ? x : null);
const num = (x: U, d = 0): number => (typeof x === 'number' && Number.isFinite(x) ? x : d);
const bool = (x: U): boolean => x === true;
const strs = (x: U): string[] => (Array.isArray(x) ? x.filter((v): v is string => typeof v === 'string') : []);
function list<T>(x: U, f: (v: Obj) => T | null): T[] {
  if (!Array.isArray(x)) return [];
  return x.flatMap((v) => {
    if (!isObj(v)) return [];
    const r = f(v);
    return r === null ? [] : [r];
  });
}
const numRecord = (x: U): Record<string, number> =>
  isObj(x) ? Object.fromEntries(Object.entries(x).filter((e): e is [string, number] => typeof e[1] === 'number' && Number.isFinite(e[1]))) : {};

// ---- /library/frames -------------------------------------------------------------------------

export interface Frame {
  idx: number;
  label: string;
  data: string; // data URL
  updatedAt: number;
}

export function parseFrames(raw: U): Frame[] {
  if (!isObj(raw)) throw new InvalidResponse('frames');
  return list(raw.frames, (f) => (typeof f.data === 'string' && f.data && typeof f.idx === 'number' ? { idx: f.idx, label: str(f.label), data: f.data, updatedAt: num(f.updatedAt) } : null));
}

// ---- /library/sheets (indice di fotogrammi e video) -------------------------------------------

export function parseSheetsIndex(raw: U): { frames: Record<string, number>; videos: Record<string, number> } {
  if (!isObj(raw)) throw new InvalidResponse('sheets');
  return { frames: numRecord(raw.frames), videos: numRecord(raw.videos) };
}

// ---- /library/sheet ---------------------------------------------------------------------------

type Demo = ExerciseSheet['sources'][number]['demo'];
const demo = (x: U): Demo => (isObj(x) && typeof x.start === 'string' ? { start: x.start, end: strOrNull(x.end), view: str(x.view, 'mixed') } : null);
const source = (s: Obj) => (typeof s.url === 'string' ? { itemId: str(s.itemId), creator: str(s.creator), title: str(s.title), url: s.url, demo: demo(s.demo) } : null);

/** Una scheda esercizio, o null se non è riconoscibile. Accetta anche le schede salvate in cache. */
export function parseSheet(x: U): ExerciseSheet | null {
  if (!isObj(x) || typeof x.name !== 'string' || !x.name) return null;
  const d = isObj(x.demo) ? source(x.demo) : null;
  return {
    key: str(x.key, x.name.toLowerCase()),
    name: x.name,
    nameIt: str(x.nameIt),
    aliases: strs(x.aliases),
    muscles: strs(x.muscles),
    setup: strs(x.setup),
    steps: strs(x.steps),
    cues: strs(x.cues),
    rangeOfMotion: str(x.rangeOfMotion),
    mistakes: list(x.mistakes, (m) => (typeof m.mistake === 'string' ? { mistake: m.mistake, fix: str(m.fix) } : null)),
    safety: strs(x.safety),
    notes: list(x.notes, (n) => (typeof n.text === 'string' ? { text: n.text, source: str(n.source) } : null)),
    sources: list(x.sources, source),
    demo:
      d && isObj(x.demo)
        ? { ...d, keyframes: list(x.demo.keyframes, (k) => (typeof k.pose === 'string' ? { label: str(k.label), at: strOrNull(k.at), pose: k.pose } : null)) }
        : null,
    updatedAt: num(x.updatedAt),
  };
}

export function parseSheetResponse(raw: U): ExerciseSheet | null {
  if (!isObj(raw)) throw new InvalidResponse('sheet');
  return parseSheet(raw.sheet);
}

// ---- /library/videojobs -----------------------------------------------------------------------

export interface VideoJob {
  ex_id: string;
  stage: string;
  frame_tries: number;
  video_tries: number;
  cost: number;
  error: string | null;
  updated_at: number;
}

export function parseVideoJobs(raw: U): VideoJob[] {
  if (!isObj(raw)) throw new InvalidResponse('jobs');
  return list(raw.jobs, (j) =>
    typeof j.ex_id === 'string'
      ? { ex_id: j.ex_id, stage: str(j.stage, 'error'), frame_tries: num(j.frame_tries), video_tries: num(j.video_tries), cost: num(j.cost), error: strOrNull(j.error), updated_at: num(j.updated_at) }
      : null,
  );
}

// ---- /jobs/:id (coach in background) ------------------------------------------------------------

export interface JobStatus {
  id: string;
  kind: 'reply' | 'build';
  status: 'queued' | 'running' | 'done' | 'error';
  text: string;
  stopReason: string | null;
  error: string | null;
  changes?: string[];
  reminders?: Reminder[] | null;
  prefs?: NotifPrefs | null;
  remindersUpdatedAt?: number | null;
  store?: 'waitrose' | 'generic' | null;
  planEdits?: PlanEdit[];
}

const JOB_STATUS = ['queued', 'running', 'done', 'error'] as const;

/** Senza uno stato valido lancia un errore: chi aspetta il job riprova invece di fermarsi su dati falsi. */
export function parseJob(raw: U): JobStatus {
  if (!isObj(raw) || !(JOB_STATUS as readonly U[]).includes(raw.status)) throw new InvalidResponse('job');
  const editOk = (e: Obj) => (e.kind === 'reset' ? typeof e.date === 'string' : (e.kind === 'date' && typeof e.date === 'string') || (e.kind === 'weekday' && typeof e.weekday === 'string'));
  return {
    id: str(raw.id),
    kind: raw.kind === 'build' ? 'build' : 'reply',
    status: raw.status as JobStatus['status'],
    text: str(raw.text),
    stopReason: strOrNull(raw.stopReason),
    error: strOrNull(raw.error),
    changes: strs(raw.changes),
    reminders: Array.isArray(raw.reminders) ? (raw.reminders.filter((r) => isObj(r) && typeof r.id === 'string') as unknown as Reminder[]) : null,
    prefs: isObj(raw.prefs) ? (raw.prefs as unknown as NotifPrefs) : null,
    remindersUpdatedAt: typeof raw.remindersUpdatedAt === 'number' ? raw.remindersUpdatedAt : null,
    store: raw.store === 'waitrose' || raw.store === 'generic' ? raw.store : null,
    planEdits: list(raw.planEdits, (e) => (editOk(e) ? (e as unknown as PlanEdit) : null)),
  };
}

// ---- /library (Biblioteca) ----------------------------------------------------------------------

export interface LibSource {
  id: string;
  name: string;
  areas: string[];
  why?: string;
  lang?: string;
  youtubeChannelId?: string;
  youtubeHandle?: string;
  instagram?: string;
  tiktok?: string;
  enabled: boolean;
  lastChecked: number;
  checkError: string | null;
  items: number;
  tips: number;
}
export type ItemStatus = 'queued' | 'running' | 'done' | 'skipped' | 'error' | 'waiting';
export interface LibItem {
  id: string;
  platform: string;
  url: string;
  source_id: string | null;
  title: string;
  status: ItemStatus;
  error: string | null;
  summary: string | null;
  tips: number;
}
export interface Tip {
  id: number;
  kind: 'tip' | 'technique';
  area: string;
  text: string;
  exercise: string | null;
  timestamp: string | null;
  evidence: string | null;
  sourceName: string;
  title: string;
  url: string;
}
export interface LibraryData {
  stats: { byStatus: Record<string, number>; tips: number; creators: string[] };
  sources: LibSource[];
  items: LibItem[];
  keys: { gemini: boolean; youtube: boolean; apify: boolean; geminiModel: string };
}

const ITEM_STATUS: readonly U[] = ['queued', 'running', 'done', 'skipped', 'error', 'waiting'];
const optStr = (x: U) => (typeof x === 'string' ? x : undefined);

export function parseLibrary(raw: U): LibraryData {
  if (!isObj(raw)) throw new InvalidResponse('library');
  const stats = isObj(raw.stats) ? raw.stats : {};
  const keys = isObj(raw.keys) ? raw.keys : {};
  return {
    stats: { byStatus: numRecord(stats.byStatus), tips: num(stats.tips), creators: strs(stats.creators) },
    sources: list(raw.sources, (s) =>
      typeof s.id === 'string'
        ? {
            id: s.id,
            name: str(s.name, s.id),
            areas: strs(s.areas),
            why: optStr(s.why),
            lang: optStr(s.lang),
            youtubeChannelId: optStr(s.youtubeChannelId),
            youtubeHandle: optStr(s.youtubeHandle),
            instagram: optStr(s.instagram),
            tiktok: optStr(s.tiktok),
            enabled: s.enabled !== false,
            lastChecked: num(s.lastChecked),
            checkError: strOrNull(s.checkError),
            items: num(s.items),
            tips: num(s.tips),
          }
        : null,
    ),
    items: list(raw.items, (i) =>
      typeof i.id === 'string'
        ? {
            id: i.id,
            platform: str(i.platform),
            url: str(i.url),
            source_id: strOrNull(i.source_id),
            title: str(i.title),
            status: (ITEM_STATUS.includes(i.status) ? i.status : 'error') as ItemStatus,
            error: strOrNull(i.error),
            summary: strOrNull(i.summary),
            tips: num(i.tips),
          }
        : null,
    ),
    keys: { gemini: bool(keys.gemini), youtube: bool(keys.youtube), apify: bool(keys.apify), geminiModel: str(keys.geminiModel) },
  };
}

export function parseTips(raw: U): Tip[] {
  if (!isObj(raw)) throw new InvalidResponse('tips');
  return list(raw.tips, (t) =>
    typeof t.text === 'string'
      ? {
          id: num(t.id),
          kind: t.kind === 'technique' ? 'technique' : 'tip',
          area: str(t.area),
          text: t.text,
          exercise: strOrNull(t.exercise),
          timestamp: strOrNull(t.timestamp),
          evidence: strOrNull(t.evidence),
          sourceName: str(t.sourceName),
          title: str(t.title),
          url: str(t.url),
        }
      : null,
  );
}
