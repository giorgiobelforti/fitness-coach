// Tools that let the coach manage reminders and notification settings.
// Pure and shared by the Worker (server-side tool loop) and the app (direct mode).
import { parseHM, type NotifPrefs, type Reminder } from './schedule';

export type ShoppingStore = 'waitrose' | 'generic';

export interface ToolState {
  reminders: Reminder[];
  prefs: NotifPrefs;
  /** where the user does their food shopping (affects pack sizes on the list) */
  store?: ShoppingStore;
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
  checkIn: 'Check-in con il coach',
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

  return err(state, `unknown tool ${name}`);
}

/**
 * Which copy of reminders/prefs wins when the phone syncs with the server.
 * The newer edit wins; ties go to the client (it is the one the user is looking at).
 */
export function clientWins(clientUpdatedAt: number | undefined, serverUpdatedAt: number | undefined): boolean {
  return (clientUpdatedAt ?? 0) >= (serverUpdatedAt ?? 0);
}
