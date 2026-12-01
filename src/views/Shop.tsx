import { useMemo, useState } from 'react';
import { addDays, isoDate, prettyDate } from '../dates';
import { buildShoppingList, type ShoppingItem, type ShoppingList } from '../shopping';
import { describePacks, fmtQty, packFor, type PackChoice } from '../shopping/packs';
import { WAITROSE, WAITROSE_CHECKED } from '../shopping/stores/waitrose';
import { getState, setState, useAppState } from '../store';
import { fitMealsToStorePacks } from './Coach';
import type { Tab } from '../App';

type Row = ShoppingItem & { pack: PackChoice | null };

// Pantry staples: one pack lasts many shops, so leftovers there are expected.
const PANTRY_AISLES = new Set(['Condiments & Spices', 'Nuts & Seeds', 'Grains & Pasta']);
const LONG_LIFE = new Set(['peanut butter', 'garlic', 'ginger', 'onion', 'potatoes', 'rolled oats', 'honey']);

/** Leftovers worth acting on: perishable things, at least a quarter of a pack. */
function isWasteRisk(r: Row): boolean {
  const p = r.pack;
  if (!p || p.product.notSold || p.product.loose) return false;
  if (PANTRY_AISLES.has(r.aisle) || LONG_LIFE.has(p.product.key)) return false;
  return p.leftover >= 0.25 * Math.min(...p.product.sizes);
}

function leftoverLabel(r: Row): string {
  const p = r.pack!;
  if (p.unit === 'pcs' && /\(tin\)/.test(p.product.key)) return `${p.leftover >= 0.75 ? 'most of a' : p.leftover >= 0.4 ? 'half a' : 'a bit of a'} tin of ${p.product.key.replace(' (tin)', '')}`;
  if (p.unit === 'pcs') return `${Math.round(p.leftover)} × ${r.name}`;
  return `${fmtQty(p.leftover, p.unit)} ${r.name}`;
}

function listToText(list: ShoppingList, rows: Row[], waitrose: boolean): string {
  const lines = [`Shopping list ${list.startDate} → ${list.endDate}${waitrose ? ' (Waitrose)' : ''}`];
  for (const a of list.aisles) {
    lines.push('', a.aisle.toUpperCase());
    for (const it of a.items) {
      const r = rows.find((x) => x.key === it.key)!;
      lines.push(r.pack && !r.pack.product.notSold ? `☐ ${r.pack.product.product} – ${describePacks(r.pack)}` : `☐ ${it.name} – ${it.amount}`);
    }
  }
  return lines.join('\n');
}

export function Shop({ go }: { go: (t: Tab) => void }) {
  const s = useAppState();
  const today = isoDate();
  const waitrose = s.shoppingStore === 'waitrose';
  const [startOffset, setStartOffset] = useState(0);
  const start = addDays(today, startOffset);
  const list = useMemo(() => buildShoppingList(s.plan, s.planStart, start, 4, s.servings), [s.plan, s.planStart, start, s.servings]);
  const rows: Row[] = useMemo(
    () =>
      list.aisles.flatMap((a) =>
        a.items.map((it) => ({ ...it, pack: waitrose ? packFor(it.name, it.qty, it.unit, WAITROSE, s.packOverrides) : null })),
      ),
    [list, waitrose, s.packOverrides],
  );
  const [copied, setCopied] = useState(false);
  const ck = (k: string) => `${list.startDate}|${k}`;
  const checkedCount = rows.filter((it) => s.shopChecked[ck(it.key)]).length;
  const toggle = (k: string) => setState((st) => ({ shopChecked: { ...st.shopChecked, [ck(k)]: !st.shopChecked[ck(k)] } }));

  const leftovers = rows.filter(isWasteRisk);

  const editPack = (r: Row) => {
    if (!r.pack) return;
    const p = r.pack.product;
    const answer = prompt(
      `Pack size(s) for "${p.product}" in ${p.unit}.\nSeparate several sizes with commas (e.g. 250, 500).`,
      p.sizes.join(', '),
    );
    if (answer === null) return;
    const sizes = answer
      .split(/[,;\s]+/)
      .map((x) => Number(x.replace(',', '.')))
      .filter((x) => x > 0);
    setState((st) => {
      const next = { ...st.packOverrides };
      if (sizes.length) next[p.key] = { sizes, unit: p.unit };
      else delete next[p.key];
      return { packOverrides: next };
    });
  };

  const share = async () => {
    const text = listToText(list, rows, waitrose);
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

  const fitMeals = () => {
    if (!getState().apiKey) {
      go('settings');
      return;
    }
    void fitMealsToStorePacks();
    go('coach');
  };

  return (
    <div className="view">
      <header className="page-head">
        <p className="muted">
          {prettyDate(list.startDate)} → {prettyDate(list.endDate)}
        </p>
        <h1>Shopping</h1>
      </header>

      <div className="card store-card row between">
        <div>
          <b>{waitrose ? '🛒 Waitrose' : '🛒 Any shop'}</b>
          <div className="muted small">{waitrose ? 'Whole packs · tap a size to correct it' : 'Plain quantities'}</div>
        </div>
        <div className="seg">
          <button type="button" className={!waitrose ? 'sel' : ''} onClick={() => setState({ shoppingStore: 'generic' })}>
            Any
          </button>
          <button type="button" className={waitrose ? 'sel' : ''} onClick={() => setState({ shoppingStore: 'waitrose' })}>
            Waitrose
          </button>
        </div>
      </div>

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

      {waitrose && leftovers.length > 0 && (
        <div className="card leftovers">
          <h3>♻️ Leftovers with whole packs</h3>
          <ul>
            {leftovers.map((r) => (
              <li key={r.key}>{leftoverLabel(r)}</li>
            ))}
          </ul>
          <p className="muted small">Freeze what keeps, or let the coach rework the meals so these packs are used up.</p>
          <button type="button" className="btn primary" onClick={fitMeals}>
            🛠️ Fit meals to Waitrose packs
          </button>
        </div>
      )}

      {list.aisles.map((a) => (
        <section key={a.aisle} className="card aisle">
          <h3>{a.aisle}</h3>
          {a.items.map((it) => {
            const r = rows.find((x) => x.key === it.key)!;
            const on = !!s.shopChecked[ck(it.key)];
            const p = r.pack;
            return (
              <div key={it.key} className={`shop-item ${on ? 'on' : ''}`}>
                <button type="button" className={`check small ${on ? 'on' : ''}`} onClick={() => toggle(it.key)} aria-label="In basket">
                  {on ? '✓' : ''}
                </button>
                <button type="button" className="shop-name" onClick={() => toggle(it.key)}>
                  {p && !p.product.notSold ? (
                    <>
                      <span className="shop-product">{p.product.product}</span>
                      <span className="muted small">
                        {' '}
                        need {fmtQty(p.need, p.unit)}
                        {p.leftover > 0.01 && !p.product.loose ? ` · ${fmtQty(p.leftover, p.unit)} left` : ''}
                        {PANTRY_AISLES.has(it.aisle) ? ' · pantry, lasts longer' : ''}
                      </span>
                    </>
                  ) : (
                    <>
                      {it.name}
                      <span className="muted small">
                        {' '}
                        · {it.usedIn.length} meal{it.usedIn.length > 1 ? 's' : ''}
                        {p?.product.notSold ? ` · ${p.product.notSold}` : waitrose ? ' · check size in store' : ''}
                      </span>
                    </>
                  )}
                </button>
                {p && !p.product.notSold ? (
                  <button type="button" className="shop-amt pack" onClick={() => editPack(r)} title="Correct the pack size">
                    {describePacks(p)}
                  </button>
                ) : (
                  <span className="shop-amt">{it.amount}</span>
                )}
              </div>
            );
          })}
        </section>
      ))}
      <p className="muted small center">
        {waitrose ? `Pack sizes: ${WAITROSE_CHECKED}. Tap a size to correct it — your corrections are kept.` : 'Tip: tins (pcs) and fruit are rounded up to whole items.'}
      </p>
    </div>
  );
}
