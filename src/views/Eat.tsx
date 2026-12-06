import { useState } from 'react';
import { MealCard, Targets, macrosLine } from '../components/MealCard';
import { addDays, isoDate, mealDayIndex, prettyDate } from '../dates';
import { useAppState } from '../store';
import { t, td } from '../i18n';

export function Eat() {
  const s = useAppState();
  const today = isoDate();
  const n = s.plan.nutrition;
  const len = s.plan.mealPlan.length;
  const [offset, setOffset] = useState(0);
  const date = addDays(today, offset);
  const md = s.plan.mealPlan[mealDayIndex(s.planStart, date, len)];
  const totals = md?.meals.reduce(
    (a, m) => ({ kcal: a.kcal + m.kcal, p: a.p + m.proteinG, c: a.c + m.carbsG, f: a.f + m.fatG }),
    { kcal: 0, p: 0, c: 0, f: 0 },
  );

  return (
    <div className="view">
      <header className="page-head">
        <p className="muted">{t('eat.subtitle', { n: len })}</p>
        <h1>{t('eat.title')}</h1>
      </header>

      <div className="card">
        <Targets n={n} />
        <ul className="guidelines">
          {n.guidelines.map((g, i) => (
            <li key={i}>{td(g)}</li>
          ))}
        </ul>
      </div>

      <div className="week-strip">
        {[0, 1, 2, 3].map((o) => (
          <button type="button" key={o} className={`week-day wide ${offset === o ? 'sel' : ''}`} onClick={() => setOffset(o)}>
            <span>{o === 0 ? t('tabs.today') : o === 1 ? t('eat.tomorrow') : prettyDate(addDays(today, o)).split(' ').slice(0, 2).join(' ')}</span>
            <span className="small muted">{t('eat.day', { n: s.plan.mealPlan[mealDayIndex(s.planStart, addDays(today, o), len)]?.day ?? 1 })}</span>
          </button>
        ))}
      </div>

      {totals && (
        <p className="muted small center">
          {t('eat.dayTotal', { kcal: totals.kcal, macros: macrosLine(totals.p, totals.c, totals.f) })}
        </p>
      )}
      {md?.meals.map((m, i) => <MealCard key={`${offset}-${i}`} meal={m} />)}
    </div>
  );
}
