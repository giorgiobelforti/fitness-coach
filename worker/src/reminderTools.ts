// Tools that let the coach manage reminders and notification settings.
// Pure and shared by the Worker (server-side tool loop) and the app (direct mode).
import { parseHM, type NotifPrefs, type Reminder } from './schedule';

export type ShoppingStore = 'waitrose' | 'generic';

/** A training session as the coach writes it (same shape as a plan day, minus the weekday). */
export interface SessionSpec {
  title: string;
  type: 'gym' | 'yoga' | 'mobility' | 'cardio' | 'rest';
  focus: string;
  durationMin: number;
  exercises: {
    name: string;
    section: 'warmup' | 'main' | 'cooldown';
    kind: 'strength' | 'mobility' | 'yoga' | 'cardio';
    sets: number;
    reps: string;
    holdSec: number;
    restSec: number;
    cue: string;
    media?: string;
    howTo?: string[];
  }[];
}

/**
 * Changes to the training plan requested by the coach. The plan lives on the
 * phone, so the server only validates and records them; the app applies them.
 */
export type PlanEdit =
  | { kind: 'date'; date: string; session: SessionSpec | null; fromWeekday: Weekday | null } // one-off for a date
  | { kind: 'weekday'; weekday: Weekday; session: SessionSpec | null; fromWeekday: Weekday | null } // permanent weekly change
  | { kind: 'reset'; date: string }; // remove a one-off change

export const WEEKDAY_NAMES = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'] as const;
export type Weekday = (typeof WEEKDAY_NAMES)[number];

export interface ToolState {
  reminders: Reminder[];
  prefs: NotifPrefs;
  /** where the user does their food shopping (affects pack sizes on the list) */
  store?: ShoppingStore;
  /** training-plan edits made in this conversation turn, applied by the app */
  planEdits?: PlanEdit[];
}

export interface ToolOutcome {
  state: ToolState;
  /** Sent back to the model as the tool_result */
  result: string;
  isError: boolean;
  /** Short human-readable line for the chat, empty when nothing changed */
  summary: string;
}

const nullable = (type: string | string[]) => ({ type: [...(Array.isArray(type) ? type : [type]), 'null'] });

export const COACH_TOOLS = [
  {
    name: 'manage_reminder',
    description:
      'Create, change or delete one of the user\'s personal reminders (push notifications that repeat every 15 minutes until the user taps "Fatto", e.g. taking creatine, supplements, water, stretching). ' +
      'Times are in the user\'s local time. Use the reminder ids from the context for update/delete. ' +
      'For "add", give title and time; days defaults to every day. For "update", only pass the fields to change (others null).',
    strict: true,
    input_schema: {
      type: 'object',
      additionalProperties: false,
      required: ['action', 'id', 'title', 'time', 'days', 'enabled'],
      properties: {
        action: { type: 'string', enum: ['add', 'update', 'delete'] },
        id: { ...nullable('string'), description: 'Reminder id (required for update/delete, null for add).' },
        title: { ...nullable('string'), description: 'Short title with an emoji, e.g. "💊 Creatina".' },
        time: { ...nullable('string'), description: '24h local time "HH:MM".' },
        days: {
          ...nullable('array'),
          items: { type: 'integer', enum: [0, 1, 2, 3, 4, 5, 6] },
          description: 'Weekdays, 0=Monday … 6=Sunday. null = every day (on add) or unchanged (on update).',
        },
        enabled: { ...nullable('boolean'), description: 'Turn the reminder on/off. null = on (add) or unchanged (update).' },
      },
    },
  },
  {
    name: 'set_notification_prefs',
    description:
      'Turn the app\'s built-in notifications on or off and set their time: "workout" (morning message with today\'s session), ' +
      '"checkIn" (when a coach check-in is due), "mobility" (evening nudge if daily mobility isn\'t done yet), "coachReply" (when the coach has answered; no time).',
    strict: true,
    input_schema: {
      type: 'object',
      additionalProperties: false,
      required: ['type', 'enabled', 'time'],
      properties: {
        type: { type: 'string', enum: ['workout', 'checkIn', 'mobility', 'coachReply'] },
        enabled: { type: 'boolean' },
        time: { ...nullable('string'), description: '24h local time "HH:MM", or null to keep the current time.' },
      },
    },
  },
  {
    name: 'schedule_session',
    description:
      'Change the training session for ONE specific date only (a one-off), without touching the weekly plan. Use it when the user wants to do a different workout today/tomorrow, swap days this week, skip a session (type "rest") or do an extra one. ' +
      'Either copy an existing day of the weekly plan with fromWeekday (e.g. move Saturday\'s workout to today), or write the full session. It shows up in the Train and Today tabs for that date and the workout can be started there.',
    input_schema: {
      type: 'object',
      additionalProperties: false,
      required: ['date', 'fromWeekday', 'session'],
      properties: {
        date: { type: 'string', description: 'Local date "YYYY-MM-DD" (see "Today" in the context).' },
        fromWeekday: { anyOf: [{ type: 'string', enum: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'] }, { type: 'null' }], description: 'Copy that weekday\'s planned session; null when writing `session`.' },
        session: { anyOf: [{ type: 'null' }] as unknown[] },
      },
      $defs: { session: null as unknown },
    },
  },
  {
    name: 'edit_weekly_session',
    description:
      'Permanently change the session on one weekday of the weekly plan (every week from now on), keeping the rest of the plan. Use only when the user wants a lasting change (e.g. "make Thursdays upper body from now on"). Copy another weekday with fromWeekday or write the full session.',
    input_schema: {
      type: 'object',
      additionalProperties: false,
      required: ['weekday', 'fromWeekday', 'session'],
      properties: {
        weekday: { type: 'string', enum: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'] },
        fromWeekday: { anyOf: [{ type: 'string', enum: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'] }, { type: 'null' }] },
        session: { anyOf: [{ type: 'null' }] as unknown[] },
      },
      $defs: { session: null as unknown },
    },
  },
  {
    name: 'reset_session',
    description: 'Undo a one-off change made with schedule_session, so that date goes back to the weekly plan.',
    input_schema: {
      type: 'object',
      additionalProperties: false,
      required: ['date'],
      properties: { date: { type: 'string', description: 'Local date "YYYY-MM-DD".' } },
    },
  },
  {
    name: 'set_shopping_store',
    description:
      'Remember where the user buys their food. "waitrose" makes the shopping list use real Waitrose products and pack sizes (whole packs) and future meal plans are built around those packs; "generic" uses plain quantities. Call it when the user says where they shop.',
    strict: true,
    input_schema: {
      type: 'object',
      additionalProperties: false,
      required: ['store'],
      properties: { store: { type: 'string', enum: ['waitrose', 'generic'] } },
    },
  },
] as const;

const DAY_NAMES = ['lun', 'mar', 'mer', 'gio', 'ven', 'sab', 'dom'];
const PREF_NAMES: Record<string, string> = {
  workout: 'Allenamento del giorno',
  checkIn: 'Revisione con il coach',
  mobility: 'Mobilità serale',
  coachReply: 'Risposta del coach',
};

export function describeDays(days: number[]): string {
  const d = [...new Set(days)].sort();
  if (d.length === 7) return 'tutti i giorni';
  if (d.join() === '0,1,2,3,4') return 'lun–ven';
  if (d.join() === '5,6') return 'weekend';
  return d.map((x) => DAY_NAMES[x]).join(', ');
}

export function describeReminder(r: Reminder): string {
  return `${r.title} · ${r.time} · ${describeDays(r.days)}${r.enabled ? '' : ' (disattivato)'}`;
}

function normTime(t: unknown): string | null {
  if (typeof t !== 'string') return null;
  const m = parseHM(t);
  if (m < 0) return null;
  return `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`;
}

function normDays(d: unknown): number[] | null {
  if (!Array.isArray(d)) return null;
  if (d.some((x) => !Number.isInteger(x) || x < 0 || x > 6)) return null;
  return [...new Set(d as number[])].sort();
}

const err = (state: ToolState, msg: string): ToolOutcome => ({ state, result: `Error: ${msg}`, isError: true, summary: '' });

export function newReminderId(): string {
  return Math.random().toString(36).slice(2, 10);
}

export function applyToolCall(
  state: ToolState,
  name: string,
  rawInput: unknown,
  makeId: () => string = newReminderId,
): ToolOutcome {
  const input = (rawInput ?? {}) as Record<string, unknown>;

  if (name === 'manage_reminder') {
    const action = input.action;
    if (action === 'add') {
      const title = typeof input.title === 'string' ? input.title.trim() : '';
      const time = normTime(input.time);
      if (!title) return err(state, 'title is required to add a reminder');
      if (!time) return err(state, 'time must be "HH:MM" (24h)');
      const days = input.days == null ? [0, 1, 2, 3, 4, 5, 6] : normDays(input.days);
      if (!days || !days.length) return err(state, 'days must be weekday numbers 0 (Mon) to 6 (Sun)');
      const r: Reminder = {
        id: makeId(),
        title: title.slice(0, 60),
        body: 'Tocca per confermare ✅',
        time,
        days,
        enabled: input.enabled !== false,
      };
      return {
        state: { ...state, reminders: [...state.reminders, r] },
        result: `Created reminder id=${r.id}: ${describeReminder(r)}`,
        isError: false,
        summary: `⏰ Promemoria creato: ${describeReminder(r)}`,
      };
    }
    if (action === 'update' || action === 'delete') {
      const id = typeof input.id === 'string' ? input.id : '';
      const existing = state.reminders.find((r) => r.id === id);
      if (!existing) {
        const ids = state.reminders.map((r) => `${r.id} (${r.title})`).join(', ') || 'none';
        return err(state, `no reminder with id "${id}". Existing: ${ids}`);
      }
      if (action === 'delete') {
        return {
          state: { ...state, reminders: state.reminders.filter((r) => r.id !== id) },
          result: `Deleted reminder ${id} (${existing.title})`,
          isError: false,
          summary: `🗑️ Promemoria eliminato: ${existing.title}`,
        };
      }
      const next: Reminder = { ...existing };
      if (input.title != null) {
        if (typeof input.title !== 'string' || !input.title.trim()) return err(state, 'title must be a non-empty string');
        next.title = input.title.trim().slice(0, 60);
      }
      if (input.time != null) {
        const t = normTime(input.time);
        if (!t) return err(state, 'time must be "HH:MM" (24h)');
        next.time = t;
      }
      if (input.days != null) {
        const d = normDays(input.days);
        if (!d || !d.length) return err(state, 'days must be weekday numbers 0 (Mon) to 6 (Sun)');
        next.days = d;
      }
      if (input.enabled != null) next.enabled = input.enabled === true;
      return {
        state: { ...state, reminders: state.reminders.map((r) => (r.id === id ? next : r)) },
        result: `Updated reminder ${id}: ${describeReminder(next)}`,
        isError: false,
        summary: `✏️ Promemoria aggiornato: ${describeReminder(next)}`,
      };
    }
    return err(state, 'action must be add, update or delete');
  }

  if (name === 'set_notification_prefs') {
    const type = input.type;
    if (type === 'coachReply') {
      const enabled = input.enabled === true;
      return {
        state: { ...state, prefs: { ...state.prefs, coachReply: enabled } },
        result: `coachReply notifications ${enabled ? 'on' : 'off'}`,
        isError: false,
        summary: `🔔 ${PREF_NAMES.coachReply}: ${enabled ? 'attiva' : 'disattivata'}`,
      };
    }
    if (type === 'workout' || type === 'checkIn' || type === 'mobility') {
      const enabled = input.enabled === true;
      let time = state.prefs[type].time;
      if (input.time != null) {
        const t = normTime(input.time);
        if (!t) return err(state, 'time must be "HH:MM" (24h)');
        time = t;
      }
      return {
        state: { ...state, prefs: { ...state.prefs, [type]: { enabled, time } } },
        result: `${type} notifications ${enabled ? `on at ${time}` : 'off'}`,
        isError: false,
        summary: `🔔 ${PREF_NAMES[type]}: ${enabled ? `attiva alle ${time}` : 'disattivata'}`,
      };
    }
    return err(state, 'type must be workout, checkIn, mobility or coachReply');
  }

  if (name === 'set_shopping_store') {
    const store = input.store;
    if (store !== 'waitrose' && store !== 'generic') return err(state, 'store must be waitrose or generic');
    return {
      state: { ...state, store },
      result: `Shopping store set to ${store}`,
      isError: false,
      summary: store === 'waitrose' ? '🛒 Spesa da Waitrose: lista con confezioni Waitrose' : '🛒 Spesa: quantità generiche',
    };
  }

  if (name === 'schedule_session' || name === 'edit_weekly_session' || name === 'reset_session') {
    return applyPlanTool(state, name, input);
  }

  return err(state, `unknown tool ${name}`);
}

/**
 * Which copy of reminders/prefs wins when the phone syncs with the server.
 * The newer edit wins; ties go to the client (it is the one the user is looking at).
 */
export function clientWins(clientUpdatedAt: number | undefined, serverUpdatedAt: number | undefined): boolean {
  return (clientUpdatedAt ?? 0) >= (serverUpdatedAt ?? 0);
}


// ---- training-plan tools ---------------------------------------------------------

const SESSION_SCHEMA = {
  type: 'object',
  additionalProperties: false,
  required: ['title', 'type', 'focus', 'durationMin', 'exercises'],
  properties: {
    title: { type: 'string', description: 'e.g. "Back & arms"' },
    type: { type: 'string', enum: ['gym', 'yoga', 'mobility', 'cardio', 'rest'] },
    focus: { type: 'string', description: 'One-line purpose of the session.' },
    durationMin: { type: 'integer' },
    exercises: {
      type: 'array',
      description: 'Warm-up, main and cool-down exercises in order (empty for a rest day).',
      items: {
        type: 'object',
        additionalProperties: false,
        required: ['name', 'section', 'kind', 'sets', 'reps', 'holdSec', 'restSec', 'cue', 'howTo'],
        properties: {
          name: { type: 'string' },
          section: { type: 'string', enum: ['warmup', 'main', 'cooldown'] },
          kind: { type: 'string', enum: ['strength', 'mobility', 'yoga', 'cardio'] },
          sets: { type: 'integer' },
          reps: { type: 'string', description: '"8-10", "12 each side", or "-" when timed' },
          holdSec: { type: 'integer', description: 'Seconds per set for timed holds; 0 if rep-based' },
          restSec: { type: 'integer' },
          cue: { type: 'string' },
          howTo: { type: 'array', items: { type: 'string' }, description: '3-4 short beginner steps' },
        },
      },
    },
  },
};

/** Inline the shared session schema into each plan tool (written once, no $ref). */
function fillSessionDefs() {
  type Schema = { $defs?: unknown; properties: Record<string, { anyOf?: unknown[] }> };
  for (const t of COACH_TOOLS as unknown as { input_schema: Schema }[]) {
    const sch = t.input_schema;
    if (!sch.$defs) continue;
    delete sch.$defs;
    sch.properties.session.anyOf = [SESSION_SCHEMA, { type: 'null' }];
  }
}

const isDate = (v: unknown): v is string => typeof v === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(v) && !Number.isNaN(Date.parse(v));
const isWeekday = (v: unknown): v is Weekday => typeof v === 'string' && (WEEKDAY_NAMES as readonly string[]).includes(v);

const IT_DAYS: Record<Weekday, string> = { Mon: 'lunedì', Tue: 'martedì', Wed: 'mercoledì', Thu: 'giovedì', Fri: 'venerdì', Sat: 'sabato', Sun: 'domenica' };

function checkSession(v: unknown): SessionSpec | string {
  const s = v as SessionSpec;
  if (!s || typeof s !== 'object') return 'session must be an object';
  if (typeof s.title !== 'string' || !s.title.trim()) return 'session.title is required';
  if (!['gym', 'yoga', 'mobility', 'cardio', 'rest'].includes(s.type)) return 'session.type is invalid';
  if (!Array.isArray(s.exercises)) return 'session.exercises must be an array';
  if (s.type !== 'rest' && s.exercises.length === 0) return 'a non-rest session needs exercises';
  for (const [i, e] of s.exercises.entries()) {
    if (!e || typeof e.name !== 'string' || !e.name.trim()) return `exercise ${i + 1} needs a name`;
    if (!['warmup', 'main', 'cooldown'].includes(e.section)) return `exercise ${i + 1}: bad section`;
    if (!Number.isFinite(e.sets) || !Number.isFinite(e.holdSec) || !Number.isFinite(e.restSec)) return `exercise ${i + 1}: sets/holdSec/restSec must be numbers`;
  }
  return {
    title: s.title.trim(),
    type: s.type,
    focus: typeof s.focus === 'string' ? s.focus : '',
    durationMin: Number.isFinite(s.durationMin) ? Math.round(s.durationMin) : 45,
    exercises: s.exercises.map((e) => ({
      name: e.name.trim(),
      section: e.section,
      kind: ['strength', 'mobility', 'yoga', 'cardio'].includes(e.kind) ? e.kind : 'strength',
      sets: Math.max(1, Math.round(e.sets)),
      reps: typeof e.reps === 'string' && e.reps ? e.reps : '-',
      holdSec: Math.max(0, Math.round(e.holdSec)),
      restSec: Math.max(0, Math.round(e.restSec)),
      cue: typeof e.cue === 'string' ? e.cue : '',
      howTo: Array.isArray(e.howTo) ? e.howTo.filter((x) => typeof x === 'string') : [],
    })),
  };
}

function applyPlanTool(state: ToolState, name: string, input: Record<string, unknown>): ToolOutcome {
  const edits = state.planEdits ?? [];
  const add = (edit: PlanEdit, result: string, summary: string): ToolOutcome => ({
    state: { ...state, planEdits: [...edits, edit] },
    result,
    isError: false,
    summary,
  });

  if (name === 'reset_session') {
    if (!isDate(input.date)) return err(state, 'date must be "YYYY-MM-DD"');
    return add({ kind: 'reset', date: input.date }, `The session on ${input.date} is back to the weekly plan.`, `↩️ ${input.date}: torna al piano settimanale`);
  }

  const from = input.fromWeekday == null ? null : input.fromWeekday;
  if (from !== null && !isWeekday(from)) return err(state, 'fromWeekday must be Mon..Sun or null');
  let session: SessionSpec | null = null;
  if (from === null) {
    const checked = checkSession(input.session);
    if (typeof checked === 'string') return err(state, checked);
    session = checked;
  }
  const label = session ? `${session.title} (${session.exercises.length} exercises)` : `the ${from} session`;

  if (name === 'schedule_session') {
    if (!isDate(input.date)) return err(state, 'date must be "YYYY-MM-DD"');
    return add(
      { kind: 'date', date: input.date, session, fromWeekday: from },
      `Saved: on ${input.date} the athlete will see ${label} in the Train and Today tabs (one-off; the weekly plan is unchanged).`,
      `📅 ${input.date}: ${session ? session.title : `allenamento di ${IT_DAYS[from as Weekday]}`} – aggiunto in Train`,
    );
  }
  // edit_weekly_session
  if (!isWeekday(input.weekday)) return err(state, 'weekday must be Mon..Sun');
  return add(
    { kind: 'weekday', weekday: input.weekday, session, fromWeekday: from },
    `Saved: every ${input.weekday} is now ${label}.`,
    `🗓️ Ogni ${IT_DAYS[input.weekday]}: ${session ? session.title : `come ${IT_DAYS[from as Weekday]}`}`,
  );
}

fillSessionDefs();
