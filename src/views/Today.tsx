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
import { buildShoppingList } from '../shopping';
import { pickHero, type Hero } from '../today';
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

  // Voci della spesa ancora da spuntare (stessa lista e stesse chiavi della scheda Spesa).
  const shop = buildShoppingList(s.plan, s.planStart, today, 4, s.servings);
  const shopLeft = shop.aisles.flatMap((a) => a.items).filter((it) => !s.shopChecked[`${shop.startDate}|${it.key}`]).length;
  const hero = pickHero({ day, done, total, meals: md?.meals ?? [], hour: new Date().getHours(), weekday: weekdayIndex(today), shopLeft });
  const start = () => startWorkout({ kind: 'day', weekday: weekdayIndex(today) }, today);
  const rest = hero.kind === 'rest';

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

      <HeroCard hero={hero} dayTitle={td(day.title)} dayFocus={td(day.focus)} dayEmoji={TYPE_EMOJI[day.type]} dayTag={t(`dayType.${day.type}`)} count={day.exercises.length} minutes={day.durationMin} done={done} total={total} go={go} start={start} />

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

      <h3 className="section-label">{t('today.laterTitle')}</h3>

      {!rest && hero.kind !== 'workout' && day.exercises.length > 0 && (
        <button type="button" className={`card today-row ${total > 0 && done >= total ? 'done' : ''}`} onClick={() => go('train')}>
          <span className="today-ico">{TYPE_EMOJI[day.type]}</span>
          <span className="today-txt">
            <b>{td(day.title)}</b>
            <span className="muted small">{total > 0 && done >= total ? t('today.progress', { done, total }) : td(day.focus)}</span>
          </span>
          <span className={`check ${total > 0 && done >= total ? 'on' : ''}`} aria-hidden="true">{total > 0 && done >= total ? '✓' : ''}</span>
        </button>
      )}

      <div className={`card today-row ${mobDone ? 'done' : ''}`}>
        <button type="button" className="mob-open today-txt" onClick={() => go('train-mobility')}>
          <h3>{t('today.mobilityTitle')}</h3>
          <span className="muted small">{t('today.mobilityInfo', { n: getDailyMobility(s.plan).length })}</span>
        </button>
        <button type="button" className="btn ghost small" onClick={() => startWorkout({ kind: 'mobility' }, today)}>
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

      <div className="card targets-card">
        <h3>{t('today.targets')}</h3>
        <Targets n={n} />
      </div>

      <h3 className="section-label">{t('today.meals', { n: md?.day ?? 1 })}</h3>
      {md?.meals.map((m, i) => <MealCard key={i} meal={m} />)}
    </div>
  );
}

function HeroCard(p: {
  hero: Hero;
  dayTitle: string;
  dayFocus: string;
  dayEmoji: string;
  dayTag: string;
  count: number;
  minutes: number;
  done: number;
  total: number;
  go: (t: Tab) => void;
  start: () => void;
}) {
  const { hero, go } = p;
  if (hero.kind === 'rest') {
    return (
      <div className="card rest-card hero">
        <span className="rest-icon">
          <Icon name="moon" size={26} />
        </span>
        <div>
          <h2>{t('today.restTitle')}</h2>
          <p>{t('today.restText')}</p>
          {p.count > 0 && (
            <button type="button" className="link" onClick={() => go('train')}>
              {t('today.restLink')}
            </button>
          )}
        </div>
      </div>
    );
  }
  if (hero.kind === 'workout') {
    return (
      <div className="card hero hero-workout">
        <div className="row between">
          <span className="tag">{p.dayTag}</span>
          <span className="hero-label">{t('today.nextStep')}</span>
        </div>
        <h2>
          {p.dayEmoji} {p.dayTitle}
        </h2>
        <p className="muted">{p.dayFocus}</p>
        <p className="hero-meta">
          {p.minutes > 0 ? t('today.workoutMeta', { n: p.count, min: p.minutes }) : t('today.workoutMetaNoTime', { n: p.count })}
          {hero.resume ? ` · ${t('today.progress', { done: p.done, total: p.total })}` : ''}
        </p>
        {hero.resume && (
          <div className="progress">
            <div style={{ width: `${(p.done / p.total) * 100}%` }} />
          </div>
        )}
        <button type="button" className="btn primary big" onClick={p.start}>
          {hero.resume ? t('today.startAgain') : t('today.startWorkout')}
        </button>
        <button type="button" className="link" onClick={() => go('train')}>
          {t('today.seeAll')}
        </button>
      </div>
    );
  }
  if (hero.kind === 'meal') {
    return (
      <div className="card hero">
        <span className="hero-label">{t('today.mealNext')}</span>
        <h2>
          {t(`meal.${hero.meal.slot}`)}: {td(hero.meal.name)}
        </h2>
        <p className="hero-meta">{t('today.mealMeta', { kcal: hero.meal.kcal, min: hero.meal.prepMin })}</p>
        <button type="button" className="btn primary big" onClick={() => go('eat')}>
          {t('today.mealOpen')}
        </button>
      </div>
    );
  }
  if (hero.kind === 'shop') {
    return (
      <div className="card hero">
        <span className="hero-label">{t('today.nextStep')}</span>
        <h2>🛒 {t('today.shopTitle')}</h2>
        <p className="muted">{t('today.shopText', { n: hero.left })}</p>
        <button type="button" className="btn primary big" onClick={() => go('shop')}>
          {t('today.shopOpen')}
        </button>
      </div>
    );
  }
  return (
    <div className="card rest-card hero">
      <span className="rest-icon">
        <Icon name="moon" size={26} />
      </span>
      <div>
        <h2>{t('today.allDoneTitle')}</h2>
        <p>{t('today.allDoneText')}</p>
      </div>
    </div>
  );
}
