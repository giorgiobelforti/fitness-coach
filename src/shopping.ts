import { AISLES, type Ingredient, type Plan } from './planSchema';
import { addDays, mealDayIndex, prettyDate } from './dates';
import { fmtNum, t, td } from './i18n';

export interface ShoppingItem {
  key: string;
  name: string;
  qty: number;
  unit: Ingredient['unit'];
  aisle: Ingredient['aisle'];
  /** Human readable amount, e.g. "1,2 kg", "3", "750 ml" */
  amount: string;
  usedIn: string[];
}

export interface ShoppingList {
  startDate: string;
  endDate: string;
  days: { date: string; mealDay: number }[];
  aisles: { aisle: Ingredient['aisle']; items: ShoppingItem[] }[];
  totalItems: number;
}

const normName = (s: string) => s.trim().toLowerCase().replace(/\s+/g, ' ');

/** Round to a sensible shopping amount. */
export function formatAmount(qty: number, unit: Ingredient['unit']): string {
  switch (unit) {
    case 'g':
      return qty >= 1000 ? `${fmtNum(round(qty / 1000, 2))} kg` : `${roundUp(qty, 10)} g`;
    case 'ml':
      return qty >= 1000 ? `${fmtNum(round(qty / 1000, 2))} L` : `${roundUp(qty, 10)} ml`;
    case 'pcs':
      return `${Math.ceil(qty - 1e-9)}`;
    case 'tbsp':
      return `${fmtNum(round(qty, 1))} ${round(qty, 1) === 1 ? t('unit.tbsp_one') : t('unit.tbsp')}`;
    case 'tsp':
      return `${fmtNum(round(qty, 1))} ${round(qty, 1) === 1 ? t('unit.tsp_one') : t('unit.tsp')}`;
  }
}

const round = (n: number, dp: number) => Number(n.toFixed(dp));
const roundUp = (n: number, step: number) => Math.max(step, Math.ceil(n / step) * step);

/**
 * Build the shopping list for `days` consecutive days starting at `startDate`,
 * using the rotating meal plan anchored at `planStart`. Quantities in the plan are
 * per serving; `servings` scales everything (e.g. 2 if cooking for two).
 */
export function buildShoppingList(
  plan: Plan,
  planStart: string,
  startDate: string,
  days = 4,
  servings = 1,
): ShoppingList {
  const n = plan.mealPlan.length;
  const map = new Map<string, ShoppingItem>();
  const dayList: ShoppingList['days'] = [];

  for (let d = 0; d < days; d++) {
    const date = addDays(startDate, d);
    const idx = n ? mealDayIndex(planStart, date, n) : 0;
    dayList.push({ date, mealDay: idx });
    const mealDay = plan.mealPlan[idx];
    if (!mealDay) continue;
    for (const meal of mealDay.meals) {
      for (const ing of meal.ingredients) {
        const name = normName(ing.name);
        const key = `${name}|${ing.unit}`;
        const existing = map.get(key);
        if (existing) {
          existing.qty += ing.qty * servings;
          if (!existing.usedIn.includes(meal.name)) existing.usedIn.push(meal.name);
        } else {
          map.set(key, {
            key,
            name,
            qty: ing.qty * servings,
            unit: ing.unit,
            aisle: ing.aisle,
            amount: '',
            usedIn: [meal.name],
          });
        }
      }
    }
  }

  const items = [...map.values()].map((it) => ({ ...it, amount: formatAmount(it.qty, it.unit) }));
  const aisles = AISLES.map((aisle) => ({
    aisle,
    items: items.filter((it) => it.aisle === aisle).sort((a, b) => td(a.name).localeCompare(td(b.name), 'it')),
  })).filter((a) => a.items.length > 0);

  return {
    startDate,
    endDate: addDays(startDate, days - 1),
    days: dayList,
    aisles,
    totalItems: items.length,
  };
}

export function shoppingListToText(list: ShoppingList): string {
  const lines = [`${t('shop.listTitle')} ${prettyDate(list.startDate)} → ${prettyDate(list.endDate)}`];
  for (const a of list.aisles) {
    lines.push('', td(a.aisle).toUpperCase());
    for (const it of a.items) lines.push(`☐ ${td(it.name)} – ${it.amount}`);
  }
  return lines.join('\n');
}
