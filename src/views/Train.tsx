import { useState } from 'react';
import { ExerciseCard } from '../components/ExerciseCard';
import { Session, TYPE_EMOJI } from '../components/Session';
import { addDays, isoDate, prettyDate, weekdayIndex } from '../dates';
import { WEEKDAYS } from '../planSchema';
import { setState, useAppState } from '../store';
import { dayFor, isOverridden } from '../planEdits';
import { startWorkout } from '../workout/WorkoutMode';
import { getDailyMobility } from '../workout/routines';

export function Train({ initial = null }: { initial?: 'mobility' | null }) {
  const s = useAppState();
  const today = isoDate();
  const todayIdx = weekdayIndex(today);
  const [sel, setSel] = useState<number | 'mobility'>(initial ?? todayIdx);
  const [weekOffset, setWeekOffset] = useState(0);
  const monday = addDays(today, -todayIdx + weekOffset * 7);
  const selDate = typeof sel === 'number' ? addDays(monday, sel) : today;
  const selDay = typeof sel === 'number' ? dayFor(s, selDate) : null;
  const changed = typeof sel === 'number' && isOverridden(s, selDate);

  return (
    <div className="view">
      <header className="page-head">
        <p className="muted">{s.plan.title}</p>
        <h1>Training</h1>
      </header>

      <div className="row between week-nav">
        <button type="button" className="btn ghost small" onClick={() => setWeekOffset((w) => w - 1)} aria-label="Previous week">‹</button>
        <span className="muted small">{weekOffset === 0 ? 'This week' : weekOffset === 1 ? 'Next week' : weekOffset === -1 ? 'Last week' : prettyDate(monday)}</span>
        <button type="button" className="btn ghost small" onClick={() => setWeekOffset((w) => w + 1)} aria-label="Next week">›</button>
      </div>

      <div className="week-strip">
        {WEEKDAYS.map((d, i) => {
          const date = addDays(monday, i);
          const day = dayFor(s, date);
          return (
            <button
              type="button"
              key={d}
              className={`week-day ${sel === i ? 'sel' : ''} ${date === today ? 'today' : ''} ${isOverridden(s, date) ? 'changed' : ''}`}
              onClick={() => setSel(i)}
            >
              <span>{d}</span>
              <span className="emoji">{TYPE_EMOJI[day.type]}</span>
            </button>
          );
        })}
        <button type="button" className={`week-day ${sel === 'mobility' ? 'sel' : ''}`} onClick={() => setSel('mobility')}>
          <span>Daily</span>
          <span className="emoji">🤸</span>
        </button>
      </div>

      {sel === 'mobility' ? (
        <div className="session">
          <div className="session-head">
            <h2>🤸 Daily mobility</h2>
            <p className="muted">Do this every day – morning or before bed. ~10 min.</p>
          </div>
          <button type="button" className="btn primary big" onClick={() => startWorkout({ kind: 'mobility' }, today)}>
            ▶ Start mobility
          </button>
          {getDailyMobility(s.plan).map((ex, i) => (
            <ExerciseCard key={`${today}-m${i}`} ex={ex} logKey={`${today}|m${i}`} date={today} dayTitle="Daily mobility" />
          ))}
        </div>
      ) : (
        <>
          <p className="muted small center">{prettyDate(selDate)}{selDate === today ? ' · today' : ''}</p>
          {changed && (
            <div className="card changed-note row between">
              <span className="small">📅 Changed for this date only (by your coach)</span>
              <button
                type="button"
                className="btn ghost small"
                onClick={() =>
                  setState((st) => {
                    const next = { ...st.sessionOverrides };
                    delete next[selDate];
                    return { sessionOverrides: next };
                  })
                }
              >
                Undo
              </button>
            </div>
          )}
          {selDay!.exercises.length > 0 && (
            <button
              type="button"
              className={selDay!.type === 'rest' ? 'btn big' : 'btn primary big'}
              onClick={() => startWorkout({ kind: 'day', weekday: sel }, selDate)}
            >
              {selDay!.type === 'rest' ? '▶ Recupero guidato (facoltativo)' : '▶ Start workout'}
            </button>
          )}
          <Session day={selDay!} date={selDate} />
        </>
      )}

      <details className="card">
        <summary>🎯 Goals for this block</summary>
        <ul>
          {s.plan.goals.map((g, i) => (
            <li key={i}>{g}</li>
          ))}
        </ul>
        <p className="muted small">{s.plan.coachNotes}</p>
      </details>
    </div>
  );
}
