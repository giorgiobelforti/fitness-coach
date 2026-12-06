import type { Ingredient } from '../planSchema';
import type { PackUnit, StoreProduct } from './stores/waitrose';
import { fmtNum, t } from '../i18n';

export interface PackOverride {
  sizes: number[];
  unit: PackUnit;
}

export interface PackChoice {
  product: StoreProduct;
  /** e.g. [{size: 500, count: 1}] */
  packs: { size: number; count: number }[];
  unit: PackUnit;
  need: number; // in pack unit
  buy: number; // total bought, in pack unit
  leftover: number; // buy - need
}

const norm = (s: string) => s.toLowerCase().replace(/[’`]/g, "'").replace(/\s+/g, ' ').trim();
const esc = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

/** Find the store product for an ingredient name (longest alias wins, plurals allowed). */
export function matchProduct(name: string, catalog: StoreProduct[]): StoreProduct | null {
  const n = norm(name);
  let best: { p: StoreProduct; len: number } | null = null;
  for (const p of catalog) {
    for (const a of [p.key, ...p.aliases]) {
      const an = norm(a);
      if (an.length <= (best?.len ?? 0)) continue;
      if (new RegExp(`(^|[^a-z])${esc(an)}(e?s)?($|[^a-z])`).test(n)) best = { p, len: an.length };
    }
  }
  return best?.p ?? null;
}

/** Convert an ingredient quantity into the product's pack unit, or null if not possible. */
export function toPackUnit(qty: number, unit: Ingredient['unit'], p: StoreProduct): number | null {
  if (unit === p.unit) return qty;
  if (unit === 'tbsp' || unit === 'tsp') {
    const v = qty * (unit === 'tbsp' ? 15 : 5);
    if (p.unit === 'g' || p.unit === 'ml') return v;
    return null;
  }
  if (unit === 'g' && p.unit === 'pcs' && p.pcsWeight) return qty / p.pcsWeight;
  if (unit === 'pcs' && p.unit === 'g' && p.pcsWeight) return qty * p.pcsWeight;
  if ((unit === 'g' && p.unit === 'ml') || (unit === 'ml' && p.unit === 'g')) return qty; // ~1 g/ml
  return null;
}

/**
 * Cheapest-in-waste combination of whole packs covering `need`.
 * Minimises leftover, then the number of packs.
 */
export function choosePacks(need: number, sizes: number[]): { size: number; count: number }[] {
  const s = [...new Set(sizes.filter((x) => x > 0))].sort((a, b) => b - a).slice(0, 3);
  if (!s.length) return [];
  const target = need - 1e-9;
  let best: { counts: number[]; total: number; n: number } | null = null;
  const max = s.map((x) => Math.ceil(Math.max(need, 0.0001) / x));
  const counts = new Array(s.length).fill(0);
  const rec = (i: number) => {
    if (i === s.length) {
      const total = counts.reduce((acc, c, k) => acc + c * s[k], 0);
      const n = counts.reduce((a, c) => a + c, 0);
      if (total >= target && n > 0 && (!best || total < best.total - 1e-9 || (Math.abs(total - best.total) < 1e-9 && n < best.n))) {
        best = { counts: [...counts], total, n };
      }
      return;
    }
    for (let c = 0; c <= max[i]; c++) {
      counts[i] = c;
      rec(i + 1);
    }
    counts[i] = 0;
  };
  rec(0);
  const b = best as { counts: number[] } | null;
  return b ? s.map((size, k) => ({ size, count: b.counts[k] })).filter((x) => x.count > 0) : [];
}

export function packFor(
  name: string,
  qty: number,
  unit: Ingredient['unit'],
  catalog: StoreProduct[],
  overrides: Record<string, PackOverride> = {},
): PackChoice | null {
  const matched = matchProduct(name, catalog);
  if (!matched) return null;
  const o = overrides[matched.key];
  const product: StoreProduct = o ? { ...matched, sizes: o.sizes, unit: o.unit } : matched;
  const need = toPackUnit(qty, unit, product);
  if (need === null) return null;
  const packs = choosePacks(need, product.sizes);
  const buy = packs.reduce((a, p) => a + p.size * p.count, 0);
  return { product, packs, unit: product.unit, need, buy, leftover: Math.max(0, buy - need) };
}

export function fmtQty(v: number, unit: PackUnit): string {
  const r = (n: number) => fmtNum(Number(n.toFixed(n < 10 ? 1 : 0)));
  if (unit === 'g') return v >= 1000 ? `${r(v / 1000)} kg` : `${Math.round(v)} g`;
  if (unit === 'ml') return v >= 1000 ? `${r(v / 1000)} L` : `${Math.round(v)} ml`;
  return r(v);
}

export function describePacks(c: PackChoice): string {
  if (c.product.loose) return `× ${c.packs.reduce((a, p) => a + p.count, 0)}`;
  return c.packs.map((p) => `${p.count} × ${fmtQty(p.size, c.unit)}${c.unit === 'pcs' ? ` ${t('unit.pack')}` : ''}`).join(' + ');
}
