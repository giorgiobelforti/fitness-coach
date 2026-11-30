import { useMemo, useState } from 'react';
import { addDays, isoDate, prettyDate } from '../dates';
import { buildShoppingList, shoppingListToText } from '../shopping';
import { setState, useAppState } from '../store';

export function Shop() {
  const s = useAppState();
  const today = isoDate();
  const [startOffset, setStartOffset] = useState(0);
  const start = addDays(today, startOffset);
  const list = useMemo(
    () => buildShoppingList(s.plan, s.planStart, start, 4, s.servings),
    [s.plan, s.planStart, start, s.servings],
  );
  const [copied, setCopied] = useState(false);
  const ck = (k: string) => `${list.startDate}|${k}`;
  const checkedCount = list.aisles.flatMap((a) => a.items).filter((it) => s.shopChecked[ck(it.key)]).length;

  const toggle = (k: string) => setState((st) => ({ shopChecked: { ...st.shopChecked, [ck(k)]: !st.shopChecked[ck(k)] } }));

  const share = async () => {
    const text = shoppingListToText(list);
    try {
      if (navigator.share) {
        await navigator.share({ title: 'Shopping list', text });
        return;
      }
    } catch {
      /* cancelled – fall back to copy */
    }
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* ignore */
    }
  };

  return (
    <div className="view">
      <header className="page-head">
        <p className="muted">
          {prettyDate(list.startDate)} → {prettyDate(list.endDate)}
        </p>
        <h1>Shopping</h1>
      </header>

      <div className="row gap wrap">
        <div className="seg">
          <button type="button" className={startOffset === 0 ? 'sel' : ''} onClick={() => setStartOffset(0)}>
            From today
          </button>
          <button type="button" className={startOffset === 1 ? 'sel' : ''} onClick={() => setStartOffset(1)}>
            From tomorrow
          </button>
        </div>
        <button type="button" className="btn" onClick={share}>
          {copied ? 'Copied ✓' : 'Share / copy'}
        </button>
      </div>

      <p className="muted small">
        Everything for 4 days of meals (plan days {list.days.map((d) => s.plan.mealPlan[d.mealDay]?.day).join(', ')})
        {s.servings > 1 ? `, ×${s.servings} servings` : ''}. {checkedCount}/{list.totalItems} in the basket.
      </p>

      {list.aisles.map((a) => (
        <section key={a.aisle} className="card aisle">
          <h3>{a.aisle}</h3>
          {a.items.map((it) => {
            const on = !!s.shopChecked[ck(it.key)];
            return (
              <button type="button" key={it.key} className={`shop-item ${on ? 'on' : ''}`} onClick={() => toggle(it.key)}>
                <span className={`check small ${on ? 'on' : ''}`}>{on ? '✓' : ''}</span>
                <span className="shop-name">
                  {it.name}
                  <span className="muted small"> · {it.usedIn.length} meal{it.usedIn.length > 1 ? 's' : ''}</span>
                </span>
                <span className="shop-amt">{it.amount}</span>
              </button>
            );
          })}
        </section>
      ))}
      <p className="muted small center">Tip: tins (pcs) and fruit are rounded up to whole items.</p>
    </div>
  );
}
