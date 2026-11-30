import { useState } from 'react';
import { MealCard } from '../components/MealCard';
import { addDays, isoDate, mealDayIndex, prettyDate } from '../dates';
import { useAppState } from '../store';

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
        <p className="muted">4-day rotating plan</p>
        <h1>Nutrition</h1>
      </header>

      <div className="card">
        <div className="targets">
          <div><b>{n.calories}</b><span>kcal</span></div>
          <div><b>{n.proteinG}g</b><span>protein</span></div>
          <div><b>{n.carbsG}g</b><span>carbs</span></div>
          <div><b>{n.fatG}g</b><span>fat</span></div>
          <div><b>{n.waterL}L</b><span>water</span></div>
        </div>
        <ul className="guidelines">
          {n.guidelines.map((g, i) => (
            <li key={i}>{g}</li>
          ))}
        </ul>
      </div>

      <div className="week-strip">
        {[0, 1, 2, 3].map((o) => (
          <button type="button" key={o} className={`week-day wide ${offset === o ? 'sel' : ''}`} onClick={() => setOffset(o)}>
            <span>{o === 0 ? 'Today' : o === 1 ? 'Tomorrow' : prettyDate(addDays(today, o)).split(',')[0]}</span>
            <span className="small muted">Day {s.plan.mealPlan[mealDayIndex(s.planStart, addDays(today, o), len)]?.day}</span>
          </button>
        ))}
      </div>

      {totals && (
        <p className="muted small center">
          Day total: {totals.kcal} kcal · P{totals.p} C{totals.c} F{totals.f}
        </p>
      )}
      {md?.meals.map((m, i) => <MealCard key={`${offset}-${i}`} meal={m} />)}
    </div>
  );
}
