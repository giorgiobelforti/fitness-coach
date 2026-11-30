import { useState } from 'react';
import { ExerciseCard } from '../components/ExerciseCard';
import { Session, TYPE_EMOJI } from '../components/Session';
import { addDays, isoDate, prettyDate, weekdayIndex } from '../dates';
import { WEEKDAYS } from '../planSchema';
import { useAppState } from '../store';

export function Train() {
  const s = useAppState();
  const today = isoDate();
  const todayIdx = weekdayIndex(today);
  const [sel, setSel] = useState<number | 'mobility'>(todayIdx);
  const monday = addDays(today, -todayIdx);

  return (
    <div className="view">
      <header className="page-head">
        <p className="muted">{s.plan.title}</p>
        <h1>Training</h1>
      </header>

      <div className="week-strip">
        {WEEKDAYS.map((d, i) => {
          const day = s.plan.week[i];
          return (
            <button
              type="button"
              key={d}
              className={`week-day ${sel === i ? 'sel' : ''} ${i === todayIdx ? 'today' : ''}`}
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
          {s.plan.dailyMobility.map((ex, i) => (
            <ExerciseCard key={`${today}-m${i}`} ex={ex} logKey={`${today}|m${i}`} date={today} dayTitle="Daily mobility" />
          ))}
        </div>
      ) : (
        <>
          <p className="muted small center">{prettyDate(addDays(monday, sel))}{sel === todayIdx ? ' · today' : ''}</p>
          <Session day={s.plan.week[sel]} date={addDays(monday, sel)} />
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
