import { useState } from 'react';
import type { Ingredient, Meal, Plan } from '../planSchema';
import { fmtNum, t, td } from '../i18n';

const SLOT_EMOJI: Record<Meal['slot'], string> = { breakfast: '🌅', lunch: '🥗', dinner: '🍽️', snack: '🍎' };

/** Unità in italiano: "1 cucchiaio", "2 cucchiai", "150 g", pezzi senza unità. */
export function unitLabel(q: number, u: Ingredient['unit']): string {
  if (u === 'tbsp') return q === 1 ? t('unit.tbsp_one') : t('unit.tbsp');
  if (u === 'tsp') return q === 1 ? t('unit.tsp_one') : t('unit.tsp');
  return t(`unit.${u}`);
}

const fmtQty = (q: number, u: Ingredient['unit']) => `${fmtNum(q, u === 'pcs' ? 2 : 1)} ${unitLabel(q, u)}`.trim();

/** Riga di macronutrienti: "P 42 · C 80 · G 14". */
export const macrosLine = (p: number, c: number, f: number) => t('macros.short', { p, c, f });

/** Obiettivi del giorno: kcal, proteine, carboidrati, grassi, acqua. */
export function Targets({ n }: { n: Plan['nutrition'] }) {
  return (
    <div className="targets">
      <div><b>{n.calories}</b><span>{t('macros.kcal')}</span></div>
      <div><b>{n.proteinG} g</b><span>{t('macros.protein')}</span></div>
      <div><b>{n.carbsG} g</b><span>{t('macros.carbs')}</span></div>
      <div><b>{n.fatG} g</b><span>{t('macros.fat')}</span></div>
      <div><b>{fmtNum(n.waterL, 1)} L</b><span>{t('macros.water')}</span></div>
    </div>
  );
}

export function MealCard({ meal }: { meal: Meal }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="meal-card">
      <button type="button" className="meal-head" onClick={() => setOpen(!open)}>
        <span className="meal-slot">
          {SLOT_EMOJI[meal.slot]} {t(`meal.${meal.slot}`)}
        </span>
        <span className="meal-name">{td(meal.name)}</span>
        <span className="macros">
          {meal.kcal} kcal · {macrosLine(meal.proteinG, meal.carbsG, meal.fatG)} · {meal.prepMin} min
        </span>
      </button>
      {open && (
        <div className="meal-body">
          <ul className="ingredients">
            {meal.ingredients.map((ing, i) => (
              <li key={i}>
                <span>{td(ing.name)}</span>
                <span className="muted">{fmtQty(ing.qty, ing.unit)}</span>
              </li>
            ))}
          </ul>
          <ol className="steps">
            {meal.steps.map((st, i) => (
              <li key={i}>{td(st)}</li>
            ))}
          </ol>
        </div>
      )}
    </div>
  );
}
