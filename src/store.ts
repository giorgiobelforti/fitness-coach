import { useSyncExternalStore } from 'react';
import { defaultPlan } from './defaultPlan';
import { addDays, isoDate } from './dates';
import type { Plan } from './planSchema';
import { normalizeBodyProfile, type BodyProfile } from './nutrition/profile';
import { normalizeHealthProfile, type HealthProfile } from './nutrition/safety';
import { defaultPrefs, type NotifPrefs, type Reminder } from '../worker/src/schedule';

export type { BodyProfile, HealthProfile, NotifPrefs, Reminder };

export interface ActiveWorkout {
  source: { kind: 'day'; weekday: number } | { kind: 'mobility' };
  date: string;
  stepIdx: number;
  startedAt: number;
}

export interface PendingJob {
  id: string;
  kind: 'reply' | 'build';
  startedAt: string;
}

export interface SetLog {
  weight: string;
  reps: string;
  done: boolean;
}
export interface ExerciseLog {
  date: string;
  dayTitle: string;
  name: string;
  sets: SetLog[];
  done: boolean;
}
export interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
  at: string;
  /** marks a system-generated event shown in the chat, e.g. "New plan saved" */
  event?: boolean;
}

export interface AppState {
  version: 1;
  apiKey: string;
  units: 'kg' | 'lb';
  servings: number;
  plan: Plan;
  isDefaultPlan: boolean;
  planStart: string;
  nextCheckIn: string;
  planHistory: { savedAt: string; plan: Plan }[];
  /** key: `${date}|${exerciseIndex}` (exerciseIndex -1000.. for daily mobility) */
  logs: Record<string, ExerciseLog>;
  /** key: `${date}|mobility` */
  mobilityDone: Record<string, boolean>;
  /** key: `${listStart}|${itemKey}` */
  shopChecked: Record<string, boolean>;
  chat: ChatMessage[];
  /** Code that authorises this phone on the coach server */
  serverToken: string;
  pushEnabled: boolean;
  notifPrefs: NotifPrefs;
  reminders: Reminder[];
  /** ms timestamp of the last change to reminders/notifPrefs (here or by the coach on the server) */
  remindersUpdatedAt: number;
  /** key: `${date}|${reminderId}` -> 'done' */
  remindersDone: Record<string, 'done'>;
  /** coach request running on the server (survives lock / reload) */
  pendingJob: PendingJob | null;
  /** focused workout in progress (survives lock / reload) */
  activeWorkout: ActiveWorkout | null;
  workoutPrefs: { pace: boolean; tempo: number };
  /** where the user shops; 'waitrose' = whole Waitrose packs on the list */
  shoppingStore: 'waitrose' | 'generic';
  /** user corrections to store pack sizes, by catalog key */
  packOverrides: Record<string, { sizes: number[]; unit: 'g' | 'ml' | 'pcs' }>;
  /** one-off session changes by date (YYYY-MM-DD), e.g. "back & arms today instead of rest" */
  sessionOverrides: Record<string, Plan['week'][number]>;
  /** structured body data for the calorie/macro calculation (optional; absent in older saves) */
  body?: BodyProfile;
  /** allergies, conditions, medications... used for nutrition guard-rails (optional; absent in older saves) */
  health?: HealthProfile;
}

const KEY = 'fitness-coach:v1';

export function initialState(): AppState {
  const today = isoDate();
  return {
    version: 1,
    apiKey: '',
    units: 'kg',
    servings: 1,
    plan: defaultPlan,
    isDefaultPlan: true,
    planStart: today,
    nextCheckIn: today, // due immediately: first chat = onboarding
    planHistory: [],
    logs: {},
    mobilityDone: {},
    shopChecked: {},
    chat: [],
    serverToken: '',
    pushEnabled: false,
    notifPrefs: defaultPrefs(),
    reminders: [],
    remindersUpdatedAt: 0,
    remindersDone: {},
    pendingJob: null,
    activeWorkout: null,
    workoutPrefs: { pace: false, tempo: 3 },
    shoppingStore: 'generic',
    packOverrides: {},
    sessionOverrides: {},
  };
}

/** Merge saved/imported data over the defaults; optional profile fields are sanitised, or left out when absent. */
function hydrate(parsed: Partial<AppState>): AppState {
  const next: AppState = { ...initialState(), ...parsed };
  if (parsed.body == null) delete next.body;
  else next.body = normalizeBodyProfile(parsed.body);
  if (parsed.health == null) delete next.health;
  else next.health = normalizeHealthProfile(parsed.health);
  return next;
}

function load(): AppState {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return initialState();
    const parsed = JSON.parse(raw) as Partial<AppState>;
    return hydrate(parsed);
  } catch {
    return initialState();
  }
}

let state: AppState = load();
const listeners = new Set<() => void>();

function persist() {
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
  } catch {
    // storage full / unavailable – keep in memory
  }
}

export function getState(): AppState {
  return state;
}

export function setState(update: Partial<AppState> | ((s: AppState) => Partial<AppState>)) {
  const patch = typeof update === 'function' ? update(state) : update;
  state = { ...state, ...patch };
  persist();
  listeners.forEach((l) => l());
}

export function subscribe(l: () => void) {
  listeners.add(l);
  return () => listeners.delete(l);
}

export function useAppState(): AppState {
  return useSyncExternalStore(subscribe, getState, getState);
}

// ---- actions -------------------------------------------------------------

export function savePlan(plan: Plan) {
  const today = isoDate();
  setState((s) => ({
    planHistory: s.isDefaultPlan
      ? s.planHistory
      : [...s.planHistory, { savedAt: s.planStart, plan: s.plan }].slice(-12),
    plan,
    isDefaultPlan: false,
    planStart: today,
    nextCheckIn: addDays(today, Math.max(3, plan.checkInDays || 14)),
  }));
}

export function updateLog(key: string, fn: (prev: ExerciseLog | undefined) => ExerciseLog) {
  setState((s) => ({ logs: { ...s.logs, [key]: fn(s.logs[key]) } }));
}

export function exportData(): string {
  return JSON.stringify(state, null, 2);
}

export function importData(json: string) {
  const parsed = JSON.parse(json) as AppState;
  if (!parsed || parsed.version !== 1 || !parsed.plan) throw new Error('Not a valid backup file');
  state = hydrate(parsed);
  persist();
  listeners.forEach((l) => l());
}

export function resetAll(keepKey: boolean) {
  const { apiKey, serverToken, pushEnabled } = state;
  state = keepKey ? { ...initialState(), apiKey, serverToken, pushEnabled } : initialState();
  persist();
  listeners.forEach((l) => l());
}
