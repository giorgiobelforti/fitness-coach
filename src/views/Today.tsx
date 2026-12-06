import { MealCard, Targets } from '../components/MealCard';
import { TYPE_EMOJI, sessionProgress } from '../components/Session';
import { daysBetween, isoDate, mealDayIndex, prettyDate, weekdayIndex } from '../dates';
import { setState, useAppState } from '../store';
import type { Tab } from '../App';
import { RemindersCard } from '../components/RemindersCard';
import { startWorkout } from '../workout/WorkoutMode';
import { getDailyMobility } from '../workout/routines';
import { dayFor } from '../planEdits';
import { Icon } from '../components/Icons';
import { t, td, tn } from '../i18n';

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
          <h1>{t('today.title')}</h1>
        </div>
        <button type="button" className="head-action" aria-label={t('common.settings')} onClick={() => go('settings')}>
          <Icon name="user" size={28} />
        </button>
      </header>

      {(s.isDefaultPlan || dueIn <= 0) && (
        <button type="button" className="banner" onClick={() => go('coach')}>
          <strong>{s.isDefaultPlan ? t('today.meetCoachTitle') : t('today.reviewTitle')}</strong>
          <span>{s.isDefaultPlan ? t('today.meetCoachText') : t('today.reviewText')}</span>
        </button>
      )}
      {!s.isDefaultPlan && dueIn > 0 && dueIn <= 3 && (
        <p className="muted small center">{tn(dueIn, 'today.reviewIn_one', 'today.reviewIn_other')}</p>
      )}

      <RemindersCard highlight={highlight} />

      {rest ? (
        <div className="card rest-card">
          <span className="rest-icon">
            <Icon name="moon" size={26} />
          </span>
          <div>
            <h2>{t('today.restTitle')}</h2>
            <p>{t('today.restText')}</p>
            {day.exercises.length > 0 && (
              <button type="button" className="link" onClick={() => go('train')}>
                {t('today.restLink')}
              </button>
            )}
          </div>
        </div>
      ) : (
        <>
          <button type="button" className="card session-card" onClick={() => go('train')}>
            <div className="row between">
              <span className="tag">{t(`dayType.${day.type}`)}</span>
              {total > 0 && (
                <span className="muted small">
                  {t('today.progress', { done, total })}
                </span>
              )}
            </div>
            <h2>
              {TYPE_EMOJI[day.type]} {td(day.title)}
            </h2>
            <p className="muted">{td(day.focus)}</p>
            {total > 0 && (
              <div className="progress">
                <div style={{ width: `${(done / total) * 100}%` }} />
              </div>
            )}
            <span className="link">{t('today.seeAll')}</span>
          </button>
          {day.exercises.length > 0 && (
            <button type="button" className="btn primary big" onClick={() => startWorkout({ kind: 'day', weekday: weekdayIndex(today) }, today)}>
              {done > 0 ? t('today.startAgain') : t('today.startWorkout')}
            </button>
          )}
        </>
      )}

      <div className={`card row between ${mobDone ? 'done' : ''}`}>
        <button type="button" className="mob-open" onClick={() => go('train-mobility')}>
          <h3>{t('today.mobilityTitle')}</h3>
          <p className="muted small">{t('today.mobilityInfo', { n: getDailyMobility(s.plan).length })}</p>
        </button>
        <div className="row gap">
          <button type="button" className="btn ghost" onClick={() => startWorkout({ kind: 'mobility' }, today)}>
            {t('today.mobilityStart')}
          </button>
          <button
            type="button"
            className={`check ${mobDone ? 'on' : ''}`}
            onClick={() => setState((st) => ({ mobilityDone: { ...st.mobilityDone, [mobKey]: !mobDone } }))}
            aria-label={t('today.mobilityDone')}
          >
            {mobDone ? '✓' : ''}
          </button>
        </div>
      </div>

      <div className="card">
        <h3>{t('today.targets')}</h3>
        <Targets n={n} />
      </div>

      <h3 className="section-label">{t('today.meals', { n: md?.day ?? 1 })}</h3>
      {md?.meals.map((m, i) => <MealCard key={i} meal={m} />)}
    </div>
  );
}
