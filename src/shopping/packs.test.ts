import { describe, expect, it } from 'vitest';
import { choosePacks, matchProduct, packFor, describePacks } from './packs';
import { WAITROSE } from './stores/waitrose';
import { defaultPlan } from '../defaultPlan';

describe('choosePacks', () => {
  it('buys the smallest whole-pack combination', () => {
    expect(choosePacks(150, [500])).toEqual([{ size: 500, count: 1 }]);
    expect(choosePacks(900, [500])).toEqual([{ size: 500, count: 2 }]);
    expect(choosePacks(620, [300, 650, 1000])).toEqual([{ size: 650, count: 1 }]);
    expect(choosePacks(600, [300, 650, 1000])).toEqual([{ size: 300, count: 2 }]);
    expect(choosePacks(4, [6, 12])).toEqual([{ size: 6, count: 1 }]);
    expect(choosePacks(0.5, [1])).toEqual([{ size: 1, count: 1 }]);
  });
});

describe('Waitrose packs', () => {
  it('rounds 150 g of mince up to one 500 g pack with 350 g left over', () => {
    const c = packFor('lean beef mince', 150, 'g', WAITROSE)!;
    expect(c.product.product).toContain('Mince');
    expect(c.packs).toEqual([{ size: 500, count: 1 }]);
    expect(c.leftover).toBe(350);
    expect(describePacks(c)).toBe('1 × 500 g');
  });

  it('converts spoons and pieces', () => {
    expect(packFor('olive oil', 5, 'tbsp', WAITROSE)!.need).toBe(75);
    expect(packFor('banana', 3, 'pcs', WAITROSE)!.packs).toEqual([{ size: 1, count: 3 }]);
    expect(packFor('eggs', 8, 'pcs', WAITROSE)!.packs).toEqual([{ size: 12, count: 1 }]);
  });

  it('respects user corrections', () => {
    const c = packFor('beef mince', 250, 'g', WAITROSE, { 'lean beef mince': { sizes: [250, 500], unit: 'g' } })!;
    expect(c.packs).toEqual([{ size: 250, count: 1 }]);
  });

  it('prefers the longest match and leaves unknown items alone', () => {
    expect(matchProduct('chicken thighs (boneless)', WAITROSE)?.key).toBe('chicken thighs (boneless)');
    expect(matchProduct('chicken breast', WAITROSE)?.key).toBe('chicken breast');
    expect(matchProduct('dragon fruit', WAITROSE)).toBeNull();
  });

  it('knows every ingredient of the default meal plan', () => {
    const names = new Set(defaultPlan.mealPlan.flatMap((d) => d.meals.flatMap((m) => m.ingredients.map((i) => i.name))));
    const missing = [...names].filter((n) => !matchProduct(n, WAITROSE));
    expect(missing).toEqual([]);
  });
});
