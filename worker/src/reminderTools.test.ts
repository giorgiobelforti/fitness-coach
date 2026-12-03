import { describe, expect, it } from 'vitest';
import { COACH_TOOLS, applyToolCall, clientWins, describeDays, type ToolState } from './reminderTools';
import { defaultPrefs } from './schedule';

const empty = (): ToolState => ({ reminders: [], prefs: defaultPrefs() });
const id = () => 'abc123';

describe('manage_reminder', () => {
  it('adds a reminder with defaults', () => {
    const o = applyToolCall(empty(), 'manage_reminder', { action: 'add', id: null, title: '💊 Creatina', time: '8:00', days: null, enabled: null }, id);
    expect(o.isError).toBe(false);
    expect(o.state.reminders).toEqual([
      { id: 'abc123', title: '💊 Creatina', body: 'Tocca per confermare ✅', time: '08:00', days: [0, 1, 2, 3, 4, 5, 6], enabled: true },
    ]);
    expect(o.result).toContain('id=abc123');
    expect(o.summary).toBe('⏰ Promemoria creato: 💊 Creatina · 08:00 · tutti i giorni');
  });

  it('rejects bad input without changing state', () => {
    const s = empty();
    for (const input of [
      { action: 'add', id: null, title: '', time: '08:00', days: null, enabled: null },
      { action: 'add', id: null, title: 'x', time: '25:00', days: null, enabled: null },
      { action: 'add', id: null, title: 'x', time: '08:00', days: [7], enabled: null },
      { action: 'add', id: null, title: 'x', time: '08:00', days: [], enabled: null },
      { action: 'nope' },
    ]) {
      const o = applyToolCall(s, 'manage_reminder', input, id);
      expect(o.isError).toBe(true);
      expect(o.state).toBe(s);
      expect(o.summary).toBe('');
    }
  });

  it('updates only the given fields', () => {
    const s = applyToolCall(empty(), 'manage_reminder', { action: 'add', id: null, title: 'A', time: '08:00', days: null, enabled: null }, id).state;
    const o = applyToolCall(s, 'manage_reminder', { action: 'update', id: 'abc123', title: null, time: '09:30', days: [0, 1, 2, 3, 4], enabled: null });
    expect(o.state.reminders[0]).toMatchObject({ title: 'A', time: '09:30', days: [0, 1, 2, 3, 4], enabled: true });
    expect(o.summary).toBe('✏️ Promemoria aggiornato: A · 09:30 · lun–ven');
  });

  it('deletes and reports unknown ids with the existing list', () => {
    const s = applyToolCall(empty(), 'manage_reminder', { action: 'add', id: null, title: 'A', time: '08:00', days: null, enabled: null }, id).state;
    const bad = applyToolCall(s, 'manage_reminder', { action: 'delete', id: 'zzz', title: null, time: null, days: null, enabled: null });
    expect(bad.isError).toBe(true);
    expect(bad.result).toContain('abc123 (A)');
    const o = applyToolCall(s, 'manage_reminder', { action: 'delete', id: 'abc123', title: null, time: null, days: null, enabled: null });
    expect(o.state.reminders).toEqual([]);
    expect(o.summary).toContain('eliminato');
  });
});

describe('set_notification_prefs', () => {
  it('turns built-in types on with a time', () => {
    const o = applyToolCall(empty(), 'set_notification_prefs', { type: 'mobility', enabled: true, time: '21:30' });
    expect(o.state.prefs.mobility).toEqual({ enabled: true, time: '21:30' });
    expect(o.summary).toBe('🔔 Mobilità serale: attiva alle 21:30');
  });
  it('keeps the time when null and toggles coachReply', () => {
    const o = applyToolCall(empty(), 'set_notification_prefs', { type: 'workout', enabled: true, time: null });
    expect(o.state.prefs.workout).toEqual({ enabled: true, time: '07:30' });
    const r = applyToolCall(empty(), 'set_notification_prefs', { type: 'coachReply', enabled: false, time: null });
    expect(r.state.prefs.coachReply).toBe(false);
  });
  it('rejects unknown types and tools', () => {
    expect(applyToolCall(empty(), 'set_notification_prefs', { type: 'x', enabled: true, time: null }).isError).toBe(true);
    expect(applyToolCall(empty(), 'other', {}).isError).toBe(true);
  });
});

describe('helpers', () => {
  it('describes days', () => {
    expect(describeDays([5, 6])).toBe('weekend');
    expect(describeDays([0, 2, 4])).toBe('lun, mer, ven');
  });
  it('newer edit wins, ties go to the client', () => {
    expect(clientWins(10, 5)).toBe(true);
    expect(clientWins(5, 5)).toBe(true);
    expect(clientWins(4, 5)).toBe(false);
    expect(clientWins(undefined, undefined)).toBe(true);
    expect(clientWins(undefined, 1)).toBe(false);
  });
});

describe('set_shopping_store', () => {
  it('remembers the store', () => {
    const o = applyToolCall(empty(), 'set_shopping_store', { store: 'waitrose' });
    expect(o.state.store).toBe('waitrose');
    expect(o.summary).toContain('Waitrose');
    expect(applyToolCall(empty(), 'set_shopping_store', { store: 'tesco' }).isError).toBe(true);
  });
});

describe('training plan tools', () => {
  const session = {
    title: 'Back & arms', type: 'gym', focus: 'Pull + arms', durationMin: 55,
    exercises: [{ name: 'Lat pulldown', section: 'main', kind: 'strength', sets: 3, reps: '10-12', holdSec: 0, restSec: 90, cue: 'Chest up', howTo: ['a', 'b', 'c'] }],
  };
  it('schedules a one-off session for a date', () => {
    const o = applyToolCall(empty(), 'schedule_session', { date: '2026-12-03', fromWeekday: null, session });
    expect(o.isError).toBe(false);
    expect(o.state.planEdits).toEqual([{ kind: 'date', date: '2026-12-03', fromWeekday: null, session: expect.objectContaining({ title: 'Back & arms' }) }]);
    expect(o.summary).toContain('Back & arms');
  });
  it('copies another weekday and edits the weekly plan', () => {
    const a = applyToolCall(empty(), 'schedule_session', { date: '2026-12-03', fromWeekday: 'Sat', session: null });
    expect(a.state.planEdits?.[0]).toEqual({ kind: 'date', date: '2026-12-03', fromWeekday: 'Sat', session: null });
    const b = applyToolCall(a.state, 'edit_weekly_session', { weekday: 'Thu', fromWeekday: null, session });
    expect(b.state.planEdits).toHaveLength(2);
    expect(b.summary).toContain('giovedì');
  });
  it('resets and validates', () => {
    expect(applyToolCall(empty(), 'reset_session', { date: '2026-12-03' }).state.planEdits?.[0]).toEqual({ kind: 'reset', date: '2026-12-03' });
    expect(applyToolCall(empty(), 'schedule_session', { date: 'today', fromWeekday: 'Sat', session: null }).isError).toBe(true);
    expect(applyToolCall(empty(), 'schedule_session', { date: '2026-12-03', fromWeekday: null, session: { ...session, exercises: [] } }).isError).toBe(true);
    expect(applyToolCall(empty(), 'edit_weekly_session', { weekday: 'Funday', fromWeekday: 'Sat', session: null }).isError).toBe(true);
  });
  it('tool schemas are self-contained', () => {
    const t = COACH_TOOLS.find((x) => x.name === 'schedule_session')!;
    expect(JSON.stringify(t)).not.toContain('$ref');
    expect(JSON.stringify(t)).toContain('Lat pulldown'.slice(0, 0) + 'exercises');
  });
});
