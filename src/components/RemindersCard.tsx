import { useEffect, useState } from 'react';
import { isoDate, weekdayIndex } from '../dates';
import { ackReminder, getStatus, serverReady, snoozeReminder, type ServerStatus } from '../server';
import { useAppState } from '../store';
import { t } from '../i18n';

export function RemindersCard({ highlight }: { highlight: string | null }) {
  const s = useAppState();
  const today = isoDate();
  const wd = weekdayIndex(today);
  const [status, setStatus] = useState<ServerStatus | null>(null);
  const [msg, setMsg] = useState('');

  useEffect(() => {
    if (serverReady()) getStatus().then(setStatus, () => {});
  }, []);

  const todays = s.reminders
    .filter((r) => r.enabled && r.days.includes(wd))
    .sort((a, b) => a.time.localeCompare(b.time));
  if (!todays.length) return null;

  return (
    <div className="card">
      <h3>{t('reminders.title')}</h3>
      {todays.map((r) => {
        const done = !!s.remindersDone[`${today}|${r.id}`] || !!status?.todayState.acked[`r:${r.id}`];
        const sent = status?.todayState.sent[`r:${r.id}`];
        return (
          <div key={r.id} className={`reminder-row ${highlight === r.id && !done ? 'highlight' : ''} ${done ? 'done' : ''}`}>
            <div className="reminder-info">
              <span className="reminder-title">{r.title}</span>
              <span className="muted small">
                {r.time}
                {done ? ' · fatto ✓' : sent ? ` · avvisato ${sent.count}×` : ''}
              </span>
            </div>
            {!done && (
              <div className="row gap">
                {sent && (
                  <button
                    type="button"
                    className="btn ghost small"
                    onClick={() => snoozeReminder(r.id).then(() => setMsg('Ok, te lo ricordo tra 15 minuti.'), (e) => setMsg(e.message))}
                  >
                    ⏰ +15
                  </button>
                )}
                <button
                  type="button"
                  className="btn primary small"
                  onClick={() => ackReminder(r.id).then(() => setMsg(''), (e) => setMsg(e.message))}
                >
                  ✅ Fatto
                </button>
              </div>
            )}
          </div>
        );
      })}
      {msg && <p className="muted small">{msg}</p>}
    </div>
  );
}
