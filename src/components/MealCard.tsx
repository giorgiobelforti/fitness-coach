import { useState } from 'react';
import type { Meal } from '../planSchema';

const SLOT_EMOJI: Record<Meal['slot'], string> = { breakfast: '🌅', lunch: '🥗', dinner: '🍽️', snack: '🍎' };

const fmtQty = (q: number, u: string) => (u === 'pcs' ? `${+q.toFixed(2)}` : `${+q.toFixed(1)} ${u}`);

export function MealCard({ meal }: { meal: Meal }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="meal-card">
      <button type="button" className="meal-head" onClick={() => setOpen(!open)}>
        <span className="meal-slot">
          {SLOT_EMOJI[meal.slot]} {meal.slot}
        </span>
        <span className="meal-name">{meal.name}</span>
        <span className="macros">
          {meal.kcal} kcal · P{meal.proteinG} C{meal.carbsG} F{meal.fatG} · {meal.prepMin} min
        </span>
      </button>
      {open && (
        <div className="meal-body">
          <ul className="ingredients">
            {meal.ingredients.map((ing, i) => (
              <li key={i}>
                <span>{ing.name}</span>
                <span className="muted">{fmtQty(ing.qty, ing.unit)}</span>
              </li>
            ))}
          </ul>
          <ol className="steps">
            {meal.steps.map((st, i) => (
              <li key={i}>{st}</li>
            ))}
          </ol>
        </div>
      )}
    </div>
  );
}
