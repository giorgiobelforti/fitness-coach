import { describe, expect, it } from 'vitest';
import {
  defaultSettings,
  dueNotifications,
  localParts,
  markAcked,
  markSent,
  markSnoozed,
  pruneState,
  type ServerSettings,
} from './schedule';

// 2026-12-01 is a Tuesday. Rome is UTC+1 in December.
const at = (hhmm: string, date = '2026-12-01') => Date.parse(`${date}T${hhmm}:00+01:00`);

const base = (): ServerSettings => ({
  ...defaultSettings(),
  tz: 'Europe/Rome',
  reminders: [{ id: 'crea', title: '💊 Creatina', body: '', time: '08:00', days: [0, 1, 2, 3, 4, 5, 6], enabled: true }],
});

describe('localParts', () => {
  it('converts to the user time zone', () => {
    expect(localParts(at('08:05'), 'Europe/Rome')).toEqual({ date: '2026-12-01', weekday: 1, minute: 485 });
    expect(localParts(at('00:30'), 'Europe/Rome').date).toBe('2026-12-01');
    expect(localParts(at('00:30'), 'UTC').date).toBe('2026-11-30');
  });
  it('falls back to UTC for an invalid zone', () => {
    expect(localParts(at('08:00'), 'Not/AZone').minute).toBe(7 * 60);
  });
});

describe('custom reminders', () => {
  it('is not due before its time', () => {
    expect(dueNotifications(base(), {}, at('07:59'))).toEqual([]);
  });

  it('is due at its time and links to the ack screen', () => {
    const due = dueNotifications(base(), {}, at('08:00'));
    expect(due).toHaveLength(1);
    expect(due[0]).toMatchObject({ id: 'r:crea', date: '2026-12-01', title: '💊 Creatina', url: './#ack=crea', repeat: true });
  });

  it('repeats every 15 minutes until acknowledged', () => {
    let st = markSent({}, '2026-12-01', 'r:crea', at('08:00'));
    expect(dueNotifications(base(), st, at('08:10'))).toEqual([]);
    expect(dueNotifications(base(), st, at('08:15'))).toHaveLength(1);
    st = markSent(st, '2026-12-01', 'r:crea', at('08:15'));
    expect(dueNotifications(base(), st, at('08:29'))).toHaveLength(0);
    expect(dueNotifications(base(), st, at('08:30'))).toHaveLength(1);
    st = markAcked(st, '2026-12-01', 'r:crea', at('08:31'));
    expect(dueNotifications(base(), st, at('09:00'))).toEqual([]);
  });

  it('gives up after 3 hours', () => {
    const st = markSent({}, '2026-12-01', 'r:crea', at('10:45'));
    expect(dueNotifications(base(), st, at('11:00'))).toHaveLength(1);
    expect(dueNotifications(base(), st, at('11:01'))).toHaveLength(0);
  });

  it('starts again the next day', () => {
    const st = markAcked({}, '2026-12-01', 'r:crea', at('08:01'));
    expect(dueNotifications(base(), st, at('08:00', '2026-12-02'))).toHaveLength(1);
  });

  it('snooze pushes the next repeat 15 minutes out', () => {
    let st = markSent({}, '2026-12-01', 'r:crea', at('08:00'));
    st = markSnoozed(st, '2026-12-01', 'r:crea', at('08:12'));
    expect(dueNotifications(base(), st, at('08:15'))).toHaveLength(0);
    expect(dueNotifications(base(), st, at('08:27'))).toHaveLength(1);
  });

  it('respects days and enabled flag', () => {
    const s = base();
    s.reminders[0].days = [0]; // Mondays only
    expect(dueNotifications(s, {}, at('08:00'))).toEqual([]);
    expect(dueNotifications(s, {}, at('08:00', '2026-11-30'))).toHaveLength(1);
    s.reminders[0].enabled = false;
    expect(dueNotifications(s, {}, at('08:00', '2026-11-30'))).toEqual([]);
  });

  it('ignores invalid times', () => {
    const s = base();
    s.reminders[0].time = '8am';
    expect(dueNotifications(s, {}, at('09:00'))).toEqual([]);
  });
});

describe('built-in notifications', () => {
  const s = (): ServerSettings => ({
    ...defaultSettings(),
    tz: 'Europe/Rome',
    week: [
      { type: 'gym', title: 'Push' },
      { type: 'gym', title: 'Pull – back & biceps' },
      { type: 'gym', title: 'Legs' },
      { type: 'yoga', title: 'Yoga' },
      { type: 'gym', title: 'Upper' },
      { type: 'gym', title: 'Lower' },
      { type: 'rest', title: 'Rest' },
    ],
    prefs: {
      coachReply: true,
      workout: { enabled: true, time: '07:30' },
      checkIn: { enabled: true, time: '09:00' },
      mobility: { enabled: true, time: '21:00' },
    },
    nextCheckIn: '2026-12-01',
  });

  it('sends the workout once with today’s session', () => {
    const due = dueNotifications(s(), {}, at('07:30'));
    expect(due.map((d) => d.id)).toEqual(['workout']);
    expect(due[0].body).toBe('Pull – back & biceps');
    const st = markSent({}, '2026-12-01', 'workout', at('07:30'));
    expect(dueNotifications(s(), st, at('08:00'))).toEqual([]);
  });

  it('uses a one-off session change for that date', () => {
    const due = dueNotifications({ ...s(), byDate: { '2026-12-06': { type: 'gym', title: 'Back & arms' } } }, {}, at('07:30', '2026-12-06'));
    expect(due.map((d) => d.body)).toEqual(['Back & arms']);
  });

  it('skips the workout on rest days', () => {
    expect(dueNotifications(s(), {}, at('07:30', '2026-12-06')).map((d) => d.id)).toEqual([]);
  });

  it('sends check-in only when due', () => {
    expect(dueNotifications(s(), {}, at('09:00')).map((d) => d.id)).toContain('checkin');
    const later = { ...s(), nextCheckIn: '2026-12-10' };
    expect(dueNotifications(later, {}, at('09:00')).map((d) => d.id)).not.toContain('checkin');
  });

  it('sends mobility only if not done today', () => {
    expect(dueNotifications(s(), {}, at('21:00')).map((d) => d.id)).toEqual(['mobility']);
    const done = { ...s(), mobilityDone: ['2026-12-01'] };
    expect(dueNotifications(done, {}, at('21:00'))).toEqual([]);
  });

  it('sends nothing when types are disabled', () => {
    expect(dueNotifications({ ...defaultSettings(), week: s().week, nextCheckIn: '2026-01-01' }, {}, at('21:00'))).toEqual([]);
  });
});

describe('pruneState', () => {
  it('drops old days', () => {
    const st = { '2026-11-25': { sent: {}, acked: {} }, '2026-12-01': { sent: {}, acked: {} } };
    expect(Object.keys(pruneState(st, '2026-11-28'))).toEqual(['2026-12-01']);
  });
});
