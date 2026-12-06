// Pure scheduling logic: decides which notifications are due. Unit-tested.

export interface Reminder {
  id: string;
  title: string;
  body: string;
  /** "HH:MM" in the user's local time */
  time: string;
  /** 0=Mon .. 6=Sun */
  days: number[];
  enabled: boolean;
}

export interface TimedPref {
  enabled: boolean;
  time: string;
}

export interface NotifPrefs {
  coachReply: boolean;
  workout: TimedPref;
  checkIn: TimedPref;
  mobility: TimedPref;
}

export interface ServerSettings {
  tz: string;
  reminders: Reminder[];
  prefs: NotifPrefs;
  /** 7 entries Mon..Sun: { type, title } of the planned session */
  week: { type: string; title: string }[];
  /** one-off session changes by local date (YYYY-MM-DD) */
  byDate?: Record<string, { type: string; title: string }>;
  /** YYYY-MM-DD */
  nextCheckIn: string;
  /** local dates (YYYY-MM-DD) on which daily mobility was marked done */
  mobilityDone: string[];
  /** ms timestamp of the last change to reminders/prefs (phone or coach) */
  remindersUpdatedAt?: number;
  /** where the user shops (synced from the phone, changed by the coach) */
  shoppingStore?: 'waitrose' | 'generic';
}

export interface SentInfo {
  first: number;
  last: number;
  count: number;
}

export interface DayState {
  sent: Record<string, SentInfo>;
  acked: Record<string, number>;
}

/** Per local date */
export type ScheduleState = Record<string, DayState>;

export interface DueNotification {
  id: string;
  date: string;
  title: string;
  body: string;
  url: string;
  tag: string;
  repeat: boolean;
}

export const REPEAT_EVERY_MS = 15 * 60 * 1000;
export const GIVE_UP_AFTER_MIN = 180;
const TOLERANCE_MS = 30 * 1000;

export const defaultPrefs = (): NotifPrefs => ({
  coachReply: true,
  workout: { enabled: false, time: '07:30' },
  checkIn: { enabled: false, time: '09:00' },
  mobility: { enabled: false, time: '21:00' },
});

export const defaultSettings = (): ServerSettings => ({
  tz: 'Europe/Rome',
  reminders: [],
  prefs: defaultPrefs(),
  week: [],
  nextCheckIn: '9999-12-31',
  mobilityDone: [],
});

/** Local date, weekday (Mon=0) and minute-of-day for `now` in time zone `tz`. */
export function localParts(now: number, tz: string): { date: string; weekday: number; minute: number } {
  let fmt: Intl.DateTimeFormat;
  try {
    fmt = new Intl.DateTimeFormat('en-US', {
      timeZone: tz,
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      weekday: 'short',
      hourCycle: 'h23',
    });
  } catch {
    return localParts(now, 'UTC');
  }
  const p: Record<string, string> = {};
  for (const part of fmt.formatToParts(new Date(now))) p[part.type] = part.value;
  const weekday = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].indexOf(p.weekday);
  return {
    date: `${p.year}-${p.month}-${p.day}`,
    weekday,
    minute: Number(p.hour) * 60 + Number(p.minute),
  };
}

export function parseHM(t: string): number {
  const m = /^(\d{1,2}):(\d{2})$/.exec(t.trim());
  if (!m) return -1;
  const h = Number(m[1]);
  const min = Number(m[2]);
  if (h > 23 || min > 59) return -1;
  return h * 60 + min;
}

interface Candidate {
  id: string;
  time: string;
  title: string;
  body: string;
  url: string;
  repeat: boolean;
}

function candidates(s: ServerSettings, date: string, weekday: number): Candidate[] {
  const out: Candidate[] = [];
  for (const r of s.reminders) {
    if (!r.enabled || !r.days.includes(weekday)) continue;
    out.push({
      id: `r:${r.id}`,
      time: r.time,
      title: r.title,
      body: r.body || 'Tocca per confermare ✅',
      url: `./#ack=${encodeURIComponent(r.id)}`,
      repeat: true,
    });
  }
  const p = s.prefs;
  const day = s.byDate?.[date] ?? s.week[weekday];
  if (p.workout.enabled && day && day.type !== 'rest') {
    out.push({
      id: 'workout',
      time: p.workout.time,
      title: 'Allenamento di oggi',
      body: day.title,
      url: './#train',
      repeat: false,
    });
  }
  if (p.checkIn.enabled && date >= s.nextCheckIn) {
    out.push({
      id: 'checkin',
      time: p.checkIn.time,
      title: 'Revisione con il coach',
      body: 'È ora di fare il punto e aggiornare il piano.',
      url: './#coach',
      repeat: false,
    });
  }
  if (p.mobility.enabled && !s.mobilityDone.includes(date)) {
    out.push({
      id: 'mobility',
      time: p.mobility.time,
      title: 'Mobilità quotidiana',
      body: 'Non hai ancora fatto i 10 minuti di mobilità oggi 🤸',
      url: './#train',
      repeat: false,
    });
  }
  return out;
}

/**
 * Which notifications to send right now. Does not mutate state; call
 * `markSent` for each one actually sent.
 */
export function dueNotifications(s: ServerSettings, state: ScheduleState, now: number): DueNotification[] {
  const { date, weekday, minute } = localParts(now, s.tz);
  const day = state[date] ?? { sent: {}, acked: {} };
  const due: DueNotification[] = [];
  for (const c of candidates(s, date, weekday)) {
    const start = parseHM(c.time);
    if (start < 0 || minute < start) continue;
    if (minute - start > GIVE_UP_AFTER_MIN) continue;
    if (day.acked[c.id]) continue;
    const sent = day.sent[c.id];
    if (sent) {
      if (!c.repeat) continue;
      if (now - sent.last < REPEAT_EVERY_MS - TOLERANCE_MS) continue;
    }
    due.push({ id: c.id, date, title: c.title, body: c.body, url: c.url, tag: c.id, repeat: c.repeat });
  }
  return due;
}

export function markSent(state: ScheduleState, date: string, id: string, now: number): ScheduleState {
  const day = state[date] ?? { sent: {}, acked: {} };
  const prev = day.sent[id];
  return {
    ...state,
    [date]: {
      ...day,
      sent: { ...day.sent, [id]: { first: prev?.first ?? now, last: now, count: (prev?.count ?? 0) + 1 } },
    },
  };
}

export function markAcked(state: ScheduleState, date: string, id: string, now: number): ScheduleState {
  const day = state[date] ?? { sent: {}, acked: {} };
  return { ...state, [date]: { ...day, acked: { ...day.acked, [id]: now } } };
}

/** Snooze = pretend it was just sent, so the next repeat comes 15 min from now. */
export function markSnoozed(state: ScheduleState, date: string, id: string, now: number): ScheduleState {
  return markSent(state, date, id, now);
}

/** Keep only the last few days of state. */
export function pruneState(state: ScheduleState, keepFrom: string): ScheduleState {
  return Object.fromEntries(Object.entries(state).filter(([d]) => d >= keepFrom));
}
