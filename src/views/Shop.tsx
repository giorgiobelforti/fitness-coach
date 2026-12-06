import { useMemo, useState } from 'react';
import { addDays, isoDate, prettyDate } from '../dates';
import { buildShoppingList, type ShoppingItem, type ShoppingList } from '../shopping';
import { describePacks, fmtQty, packFor, type PackChoice } from '../shopping/packs';
import { WAITROSE, WAITROSE_CHECKED } from '../shopping/stores/waitrose';
import { getState, setState, useAppState } from '../store';
import { fitMealsToStorePacks } from './Coach';
import type { Tab } from '../App';
import { t, td, tn } from '../i18n';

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
  if (p.unit === 'pcs' && /\(tin\)/.test(p.product.key)) {
    const what = td(r.name).replace(/\s*\((scatola|scatoletta)\)/, '');
    return t(p.leftover >= 0.75 ? 'shop.leftTinMost' : p.leftover >= 0.4 ? 'shop.leftTinHalf' : 'shop.leftTinBit', { what });
  }
  if (p.unit === 'pcs') return `${Math.round(p.leftover)} × ${td(r.name)}`;
  return `${fmtQty(p.leftover, p.unit)} ${td(r.name)}`;
}

function listToText(list: ShoppingList, rows: Row[], waitrose: boolean): string {
  const lines = [`${t('shop.listTitle')} ${prettyDate(list.startDate)} → ${prettyDate(list.endDate)}${waitrose ? ' (Waitrose)' : ''}`];
  for (const a of list.aisles) {
    lines.push('', td(a.aisle).toUpperCase());
    for (const it of a.items) {
      const r = rows.find((x) => x.key === it.key)!;
      lines.push(r.pack && !r.pack.product.notSold ? `☐ ${r.pack.product.product} – ${describePacks(r.pack)}` : `☐ ${td(it.name)} – ${it.amount}`);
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
      t('shop.packPrompt', { product: p.product, unit: p.unit === 'pcs' ? 'pezzi' : p.unit }),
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
        await navigator.share({ title: t('shop.listTitle'), text });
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
        <h1>{t('shop.title')}</h1>
      </header>

      <div className="card store-card row between">
        <div>
          <b>{waitrose ? '🛒 Waitrose' : t('shop.anyShop')}</b>
          <div className="muted small">{waitrose ? t('shop.waitroseHint') : t('shop.plainHint')}</div>
        </div>
        <div className="seg">
          <button type="button" className={!waitrose ? 'sel' : ''} onClick={() => setState({ shoppingStore: 'generic' })}>
            {t('shop.any')}
          </button>
          <button type="button" className={waitrose ? 'sel' : ''} onClick={() => setState({ shoppingStore: 'waitrose' })}>
            Waitrose
          </button>
        </div>
      </div>

      <div className="row gap wrap">
        <div className="seg">
          <button type="button" className={startOffset === 0 ? 'sel' : ''} onClick={() => setStartOffset(0)}>
            {t('shop.fromToday')}
          </button>
          <button type="button" className={startOffset === 1 ? 'sel' : ''} onClick={() => setStartOffset(1)}>
            {t('shop.fromTomorrow')}
          </button>
        </div>
        <button type="button" className="btn" onClick={share}>
          {copied ? t('shop.copied') : t('shop.share')}
        </button>
      </div>

      <p className="muted small">
        {t('shop.summary', {
          days: list.days.map((d) => s.plan.mealPlan[d.mealDay]?.day).join(', '),
          servings: s.servings > 1 ? t('shop.servings', { n: s.servings }) : '',
          checked: checkedCount,
          total: list.totalItems,
        })}
      </p>

      {waitrose && leftovers.length > 0 && (
        <div className="card leftovers">
          <h3>{t('shop.leftoversTitle')}</h3>
          <ul>
            {leftovers.map((r) => (
              <li key={r.key}>{leftoverLabel(r)}</li>
            ))}
          </ul>
          <p className="muted small">{t('shop.leftoversText')}</p>
          <button type="button" className="btn primary" onClick={fitMeals}>
            {t('shop.fitMeals')}
          </button>
        </div>
      )}

      {list.aisles.map((a) => (
        <section key={a.aisle} className="card aisle">
          <h3>{td(a.aisle)}</h3>
          {a.items.map((it) => {
            const r = rows.find((x) => x.key === it.key)!;
            const on = !!s.shopChecked[ck(it.key)];
            const p = r.pack;
            return (
              <div key={it.key} className={`shop-item ${on ? 'on' : ''}`}>
                <button type="button" className={`check small ${on ? 'on' : ''}`} onClick={() => toggle(it.key)} aria-label={t('shop.inBasket')}>
                  {on ? '✓' : ''}
                </button>
                <button type="button" className="shop-name" onClick={() => toggle(it.key)}>
                  {p && !p.product.notSold ? (
                    <>
                      <span className="shop-product">{p.product.product}</span>
                      <span className="muted small">
                        {' '}
                        {t('shop.need', { q: fmtQty(p.need, p.unit) })}
                        {p.leftover > 0.01 && !p.product.loose ? t('shop.left', { q: fmtQty(p.leftover, p.unit) }) : ''}
                        {PANTRY_AISLES.has(it.aisle) ? t('shop.pantry') : ''}
                      </span>
                    </>
                  ) : (
                    <>
                      {td(it.name)}
                      <span className="muted small">
                        {' '}
                        · {tn(it.usedIn.length, 'shop.meals_one', 'shop.meals_other')}
                        {p?.product.notSold ? ` · ${p.product.notSold}` : waitrose ? t('shop.checkInStore') : ''}
                      </span>
                    </>
                  )}
                </button>
                {p && !p.product.notSold ? (
                  <button type="button" className="shop-amt pack" onClick={() => editPack(r)} title={t('shop.correctPack')}>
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
        {waitrose ? t('shop.footerWaitrose', { checked: WAITROSE_CHECKED }) : t('shop.footerPlain')}
      </p>
    </div>
  );
}
