// Client for the coach server (Cloudflare Worker). Runs coach requests in the
// background and sends push notifications / reminders.
import { addDays, isoDate } from './dates';
import { getState, setState, subscribe, type NotifPrefs, type Reminder } from './store';
import type { PlanEdit } from '../worker/src/reminderTools';
import { dayFor } from './planEdits';

const BASE = (import.meta.env.VITE_API_URL as string | undefined)?.replace(/\/$/, '') ?? '';
const VAPID = (import.meta.env.VITE_VAPID_PUBLIC_KEY as string | undefined) ?? '';

export const serverConfigured = () => !!BASE;
export const serverReady = () => !!BASE && !!getState().serverToken;

export class ServerError extends Error {
  status: number;
  constructor(message: string, status = 0) {
    super(message);
    this.status = status;
  }
}

export async function call<T>(path: string, init: RequestInit = {}, token = getState().serverToken): Promise<T> {
  let res: Response;
  try {
    res = await fetch(`${BASE}${path}`, {
      ...init,
      headers: { 'content-type': 'application/json', authorization: `Bearer ${token}`, ...init.headers },
    });
  } catch {
    throw new ServerError('Server non raggiungibile. Sei online?');
  }
  if (res.status === 401) throw new ServerError('Codice server non valido.', 401);
  const data = (await res.json().catch(() => ({}))) as T & { error?: string };
  if (!res.ok) throw new ServerError(data.error ?? `Errore server ${res.status}`, res.status);
  return data;
}

/** Richiesta "grezza" (binari: video) con il codice del server. */
export async function rawFetch(path: string, init: RequestInit = {}): Promise<Response> {
  const res = await fetch(`${BASE}${path}`, { ...init, headers: { authorization: `Bearer ${getState().serverToken}`, ...init.headers } });
  if (res.status === 401) throw new ServerError('Codice server non valido.', 401);
  return res;
}

const post = <T>(path: string, body: unknown, token?: string) =>
  call<T>(path, { method: 'POST', body: JSON.stringify(body) }, token);

// ---- settings sync ---------------------------------------------------------

function settingsPayload() {
  const s = getState();
  const today = isoDate();
  const mobilityDone = Array.from({ length: 7 }, (_, i) => addDays(today, -i)).filter((d) => s.mobilityDone[`${d}|mobility`]);
  return {
    tz: Intl.DateTimeFormat().resolvedOptions().timeZone || 'Europe/Rome',
    reminders: s.reminders,
    prefs: s.notifPrefs,
    week: s.plan.week.map((d) => ({ type: d.type, title: d.title })),
    // one-off session changes for the next two weeks (for the morning workout notification)
    byDate: Object.fromEntries(
      Array.from({ length: 14 }, (_, i) => addDays(today, i))
        .filter((d) => s.sessionOverrides?.[d])
        .map((d) => [d, { type: dayFor(s, d).type, title: dayFor(s, d).title }]),
    ),
    nextCheckIn: s.isDefaultPlan ? '9999-12-31' : s.nextCheckIn,
    mobilityDone,
    remindersUpdatedAt: s.remindersUpdatedAt,
    shoppingStore: s.shoppingStore,
  };
}

interface SettingsResponse {
  ok: boolean;
  reminders?: Reminder[];
  prefs?: NotifPrefs;
  remindersUpdatedAt?: number;
}

/** Adopt the server's reminders/prefs if they are newer (e.g. the coach changed them). */
export function adoptServerReminders(r: { reminders?: Reminder[] | null; prefs?: NotifPrefs | null; remindersUpdatedAt?: number | null }) {
  const at = r.remindersUpdatedAt ?? 0;
  if (!r.reminders || at <= getState().remindersUpdatedAt) return;
  setState((s) => ({ reminders: r.reminders!, notifPrefs: r.prefs ?? s.notifPrefs, remindersUpdatedAt: at }));
}

let lastSent = '';
let timer: ReturnType<typeof setTimeout> | undefined;

export async function syncSettings(force = false) {
  if (!serverReady()) return;
  const payload = settingsPayload();
  const key = JSON.stringify(payload);
  if (!force && key === lastSent) return;
  const res = await call<SettingsResponse>('/settings', { method: 'PUT', body: key });
  lastSent = key;
  adoptServerReminders(res);
}

/** Keep the server in sync whenever relevant state changes. */
export function startSync() {
  subscribe(() => {
    clearTimeout(timer);
    timer = setTimeout(() => void syncSettings().catch(() => {}), 1500);
  });
  void syncSettings().catch(() => {});
}

/** Pair this phone with the server and hand it the Anthropic key. */
export async function pairServer(code: string) {
  const token = code.trim();
  const s = getState();
  const res = await call<SettingsResponse>(
    '/settings',
    { method: 'PUT', body: JSON.stringify({ ...settingsPayload(), apiKey: s.apiKey }) },
    token,
  );
  setState({ serverToken: token });
  lastSent = '';
  adoptServerReminders(res);
}

export async function sendApiKeyToServer(apiKey: string) {
  if (!serverReady()) return;
  await call('/settings', { method: 'PUT', body: JSON.stringify({ apiKey }) });
}

export interface ServerStatus {
  ok: boolean;
  hasApiKey: boolean;
  subscriptions: number;
  today: string;
  todayState: { sent: Record<string, { count: number; last: number }>; acked: Record<string, number> };
}
export const getStatus = () => call<ServerStatus>('/status');

// ---- push ------------------------------------------------------------------

function b64urlToBytes(s: string): Uint8Array<ArrayBuffer> {
  const pad = '='.repeat((4 - (s.length % 4)) % 4);
  const bin = atob((s + pad).replace(/-/g, '+').replace(/_/g, '/'));
  const out = new Uint8Array(new ArrayBuffer(bin.length));
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
  return out;
}

export function pushSupported(): boolean {
  return 'serviceWorker' in navigator && 'PushManager' in window && 'Notification' in window;
}

export function isStandalone(): boolean {
  return (
    window.matchMedia?.('(display-mode: standalone)').matches ||
    (navigator as Navigator & { standalone?: boolean }).standalone === true
  );
}

/** Must be called from a tap (iOS requirement). */
export async function enablePush(): Promise<void> {
  if (!pushSupported()) {
    throw new ServerError(
      isStandalone()
        ? 'Questo dispositivo non supporta le notifiche (serve iOS 16.4 o successivo).'
        : 'Apri l’app dall’icona nella schermata Home per attivare le notifiche.',
    );
  }
  const perm = await Notification.requestPermission();
  if (perm !== 'granted') throw new ServerError('Permesso negato. Puoi riattivarlo in Impostazioni iPhone → Notifiche → Coach.');
  const reg = await navigator.serviceWorker.ready;
  let sub = await reg.pushManager.getSubscription();
  if (!sub) sub = await reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: b64urlToBytes(VAPID) });
  await post('/push/subscribe', { subscription: sub.toJSON() });
  setState({ pushEnabled: true });
  await syncSettings(true);
}

export const testPush = () => post<{ ok: boolean; sent: number }>('/test-push', {});

// ---- reminders -------------------------------------------------------------

export async function ackReminder(id: string, date = isoDate()) {
  setState((s) => ({ remindersDone: { ...s.remindersDone, [`${date}|${id}`]: 'done' } }));
  if (serverReady()) await post('/ack', { id: `r:${id}`, date });
}

export async function snoozeReminder(id: string, date = isoDate()) {
  if (serverReady()) await post('/snooze', { id: `r:${id}`, date });
}

// ---- background coach jobs -------------------------------------------------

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

export const submitJob = (id: string, kind: 'reply' | 'build', params: unknown) => post('/jobs', { id, kind, params });
export const getJob = (id: string) => call<JobStatus>(`/jobs/${id}`);

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

/**
 * Poll a job until it finishes. Survives the app being suspended: network errors
 * are retried, and the loop simply continues when iOS resumes the app.
 */
export async function waitForJob(id: string, onText: (t: string) => void, signal?: AbortSignal): Promise<JobStatus> {
  let failures = 0;
  for (;;) {
    if (signal?.aborted) throw new ServerError('aborted');
    try {
      const j = await getJob(id);
      failures = 0;
      if (j.text) onText(j.text);
      if (j.status === 'done' || j.status === 'error') return j;
    } catch (e) {
      if (e instanceof ServerError && (e.status === 404 || e.status === 401)) throw e;
      if (++failures > 60) throw e;
    }
    await sleep(document.visibilityState === 'visible' ? 1000 : 3000);
  }
}

export function newJobId(): string {
  return crypto.randomUUID?.() ?? `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 12)}`;
}
