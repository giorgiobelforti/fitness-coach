import { MealCard } from '../components/MealCard';
import { TYPE_EMOJI, sessionProgress } from '../components/Session';
import { daysBetween, isoDate, mealDayIndex, prettyDate, weekdayIndex } from '../dates';
import { setState, useAppState } from '../store';
import type { Tab } from '../App';
import { RemindersCard } from '../components/RemindersCard';
import { startWorkout } from '../workout/WorkoutMode';
import { getDailyMobility } from '../workout/routines';
import { dayFor } from '../planEdits';
import { Icon } from '../components/Icons';

export function Today({ go, highlight = null }: { go: (t: Tab) => void; highlight?: string | null }) {
  const s = useAppState();
  const today = isoDate();
  const day = dayFor(s, today);
  const { done, total } = sessionProgress(day, today, s.logs);
  const md = s.plan.mealPlan[mealDayIndex(s.planStart, today, s.plan.mealPlan.length)];
  const mobKey = `${today}|mobility`;
  const mobDone = !!s.mobilityDone[mobKey];
  const dueIn = daysBetween(today, s.nextCheckIn);
  const n = s.plan.nutrition;
  const rest = day.type === 'rest'; // giorno di riposo: presentato come un successo, senza pulsante né contatori

  return (
    <div className="view">
      <header className="page-head row between">
        <div>
          <p className="muted">{prettyDate(today)}</p>
          <h1>Today</h1>
        </div>
        <button type="button" className="head-action" aria-label="Impostazioni" onClick={() => go('settings')}>
          <Icon name="user" size={28} />
        </button>
      </header>

      {(s.isDefaultPlan || dueIn <= 0) && (
        <button type="button" className="banner" onClick={() => go('coach')}>
          <strong>{s.isDefaultPlan ? '👋 Meet your coach' : '📋 Check-in time'}</strong>
          <span>
            {s.isDefaultPlan
              ? 'Chat with your coach to set goals and get a plan built for you.'
              : 'Review the last block with your coach and adjust goals & schedule.'}
          </span>
        </button>
      )}
      {!s.isDefaultPlan && dueIn > 0 && dueIn <= 3 && (
        <p className="muted small center">Next coach check-in in {dueIn} day{dueIn > 1 ? 's' : ''}.</p>
      )}

      <RemindersCard highlight={highlight} />

      {rest ? (
        <div className="card rest-card">
          <span className="rest-icon">
            <Icon name="moon" size={26} />
          </span>
          <div>
            <h2>Oggi recuperi</h2>
            <p>Il riposo fa parte del piano: è adesso che i muscoli si ricostruiscono più forti.</p>
            {day.exercises.length > 0 && (
              <button type="button" className="link" onClick={() => go('train')}>
                Se ti va: camminata e allungamenti leggeri →
              </button>
            )}
          </div>
        </div>
      ) : (
        <>
          <button type="button" className="card session-card" onClick={() => go('train')}>
            <div className="row between">
              <span className="tag">{day.type}</span>
              {total > 0 && (
                <span className="muted small">
                  {done}/{total} done
                </span>
              )}
            </div>
            <h2>
              {TYPE_EMOJI[day.type]} {day.title}
            </h2>
            <p className="muted">{day.focus}</p>
            {total > 0 && (
              <div className="progress">
                <div style={{ width: `${(done / total) * 100}%` }} />
              </div>
            )}
            <span className="link">See all exercises →</span>
          </button>
          {day.exercises.length > 0 && (
            <button type="button" className="btn primary big" onClick={() => startWorkout({ kind: 'day', weekday: weekdayIndex(today) }, today)}>
              ▶ Start {done > 0 ? 'again' : 'workout'}
            </button>
          )}
        </>
      )}

      <div className={`card row between ${mobDone ? 'done' : ''}`}>
        <button type="button" className="mob-open" onClick={() => go('train-mobility')}>
          <h3>🤸 Daily mobility</h3>
          <p className="muted small">{getDailyMobility(s.plan).length} moves · ~10 min · see all →</p>
        </button>
        <div className="row gap">
          <button type="button" className="btn ghost" onClick={() => startWorkout({ kind: 'mobility' }, today)}>
            ▶ Start
          </button>
          <button
            type="button"
            className={`check ${mobDone ? 'on' : ''}`}
            onClick={() => setState((st) => ({ mobilityDone: { ...st.mobilityDone, [mobKey]: !mobDone } }))}
            aria-label="Mobility done"
          >
            {mobDone ? '✓' : ''}
          </button>
        </div>
      </div>

      <div className="card">
        <h3>🎯 Today’s targets</h3>
        <div className="targets">
          <div><b>{n.calories}</b><span>kcal</span></div>
          <div><b>{n.proteinG}g</b><span>protein</span></div>
          <div><b>{n.carbsG}g</b><span>carbs</span></div>
          <div><b>{n.fatG}g</b><span>fat</span></div>
          <div><b>{n.waterL}L</b><span>water</span></div>
        </div>
      </div>

      <h3 className="section-label">Meals · plan day {md?.day ?? 1}</h3>
      {md?.meals.map((m, i) => <MealCard key={i} meal={m} />)}
    </div>
  );
}
