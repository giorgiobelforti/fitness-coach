// Valori nutrizionali degli ingredienti dei pasti del telefono (per 100 g o 100 ml, crudi/secchi: regola P4).
// I valori dei pasti si CALCOLANO da qui (regola P5), non si dichiarano a mano.
// Valori medi da etichette UK e CoFID, arrotondati [NV: da sostituire con CoFID puntuale, vedi wiki/concetti/nutrizione-banche-dati.md].
// role: p = fonte proteica (si scala per prima), c = carboidrati, f = grassi, x = fissa (verdura, frutta, spezie).

export type FoodTag = 'meat' | 'fish' | 'dairy' | 'lactose' | 'egg' | 'gluten' | 'nuts' | 'honey' | 'rennet';
export type Role = 'p' | 'c' | 'f' | 'x';

export interface Food {
  /** kcal, proteine, carboidrati, grassi per 100 g (o 100 ml) */
  per100: [number, number, number, number];
  role: Role;
  tags?: FoodTag[];
  /** grammi di un pezzo (pcs) */
  pcsG?: number;
  /** grammi di un cucchiaio (tbsp); un cucchiaino è un terzo */
  tbspG?: number;
  /** tetto per pasto nell'unità dell'ingrediente (P2: max 4 uova, 250 g di carne o pesce) */
  max?: number;
}

const F = (per100: Food['per100'], role: Role, extra: Omit<Food, 'per100' | 'role'> = {}): Food => ({ per100, role, ...extra });
const MEAT = { tags: ['meat'] as FoodTag[], max: 250 };
const FISH = { tags: ['fish'] as FoodTag[], max: 250 };

export const FOODS: Record<string, Food> = {
  // cereali e amidi
  'rolled oats': F([375, 11, 60, 8], 'c', { tags: ['gluten'] }),
  'gluten-free oats': F([375, 11, 60, 8], 'c'),
  'wholemeal bread': F([225, 10, 38, 3], 'c', { tags: ['gluten'], pcsG: 40 }),
  'gluten-free bread': F([240, 4, 42, 6], 'c', { pcsG: 35 }),
  'wholewheat pasta': F([340, 13, 62, 2.5], 'c', { tags: ['gluten'] }),
  'gluten-free pasta': F([355, 7, 78, 1.5], 'c'),
  'wholewheat tortilla': F([290, 9, 45, 7], 'c', { tags: ['gluten'], pcsG: 62 }),
  'gluten-free wrap': F([290, 4, 50, 7], 'c', { pcsG: 45 }),
  granola: F([450, 9, 60, 18], 'c', { tags: ['gluten', 'nuts'] }),
  'gluten-free granola': F([450, 8, 62, 17], 'c', { tags: ['nuts'] }),
  'basmati rice': F([355, 8, 78, 1], 'c'),
  quinoa: F([370, 14, 64, 6], 'c'),
  potatoes: F([77, 2, 17, 0.1], 'c'),
  'sweet potato': F([86, 1.6, 20, 0.1], 'c'),
  'rice cakes': F([385, 8, 80, 3], 'c', { pcsG: 8 }),
  // proteine animali
  'chicken breast': F([106, 24, 0, 1.1], 'p', MEAT),
  'cooked chicken breast': F([150, 30, 0, 3], 'p', MEAT),
  'chicken thighs (boneless)': F([120, 19.5, 0, 4.6], 'p', MEAT),
  'lean beef mince': F([125, 21, 0, 5], 'p', MEAT),
  'salmon fillet': F([200, 20, 0, 13], 'p', FISH),
  'cod fillet': F([80, 18, 0, 0.7], 'p', FISH),
  'tuna (tin)': F([110, 25, 0, 1], 'p', { ...FISH, pcsG: 112, max: 2 }),
  eggs: F([131, 12.6, 0.5, 9.5], 'p', { tags: ['egg'], pcsG: 55, max: 4 }),
  'egg whites': F([48, 11, 0.7, 0.2], 'p', { tags: ['egg'], max: 300 }),
  // latticini
  milk: F([47, 3.5, 4.8, 1.7], 'c', { tags: ['dairy', 'lactose'] }),
  'lactose-free milk': F([47, 3.5, 4.8, 1.7], 'c', { tags: ['dairy'] }),
  'whey protein': F([380, 78, 6, 6], 'p', { tags: ['dairy', 'lactose'], max: 40 }),
  skyr: F([64, 11, 4, 0.2], 'p', { tags: ['dairy', 'lactose'] }),
  'greek yogurt': F([57, 10, 3.6, 0.2], 'p', { tags: ['dairy', 'lactose'] }),
  'lactose-free greek yogurt': F([60, 9, 4, 0.5], 'p', { tags: ['dairy'] }),
  'cottage cheese': F([80, 11, 3.5, 2.5], 'p', { tags: ['dairy', 'lactose'] }),
  feta: F([280, 16.5, 0.7, 23], 'f', { tags: ['dairy', 'lactose'] }),
  parmesan: F([390, 33, 0, 29], 'x', { tags: ['dairy', 'rennet'] }),
  'vegetarian hard cheese': F([390, 32, 0, 29], 'x', { tags: ['dairy'] }),
  // proteine vegetali
  tofu: F([130, 14, 1, 8], 'p'),
  tempeh: F([195, 20, 9, 9], 'p'),
  edamame: F([125, 12, 4.5, 6], 'p'),
  'vegan protein powder': F([370, 75, 6, 6], 'p', { max: 40 }),
  'soy milk': F([33, 3.3, 0.2, 1.8], 'c'),
  'soy yogurt': F([55, 4, 2.5, 2.8], 'c'),
  lentils: F([330, 24, 49, 1.5], 'p'),
  chickpeas: F([115, 7.2, 13, 2.9], 'c'),
  'kidney beans (tin)': F([100, 7, 15, 0.5], 'x', { pcsG: 240 }),
  hummus: F([290, 7, 11, 23], 'f'),
  // grassi
  'olive oil': F([900, 0, 0, 100], 'f', { tbspG: 14 }),
  'peanut butter': F([600, 25, 12, 50], 'f', { tags: ['nuts'], tbspG: 16 }),
  walnuts: F([690, 15, 3.3, 69], 'f', { tags: ['nuts'] }),
  'pumpkin seeds': F([560, 30, 10, 46], 'f'),
  'chia seeds': F([490, 17, 8, 31], 'f', { tbspG: 12 }),
  // frutta, verdura, spezie (fisse)
  'mixed berries': F([40, 1, 7, 0.3], 'x'),
  banana: F([90, 1.1, 20, 0.3], 'x', { pcsG: 100 }),
  apple: F([52, 0.3, 12, 0.2], 'x', { pcsG: 150 }),
  honey: F([304, 0.3, 82, 0], 'x', { tags: ['honey'], tbspG: 21 }),
  'maple syrup': F([260, 0, 67, 0], 'x', { tbspG: 20 }),
  'cherry tomatoes': F([20, 0.7, 3, 0.3], 'x'),
  spinach: F([25, 2.8, 1.6, 0.8], 'x'),
  'bell pepper': F([25, 1, 5, 0.3], 'x', { pcsG: 160 }),
  courgette: F([18, 1.8, 1.8, 0.4], 'x', { pcsG: 200 }),
  'sweetcorn (tin)': F([80, 2.7, 15, 1.2], 'x', { pcsG: 200 }),
  cucumber: F([12, 0.6, 2, 0.1], 'x', { pcsG: 300 }),
  'chopped tomatoes (tin)': F([22, 1.1, 3.5, 0.2], 'x', { pcsG: 400 }),
  onion: F([40, 1.2, 8, 0.2], 'x', { pcsG: 150 }),
  carrots: F([34, 0.6, 7.9, 0.3], 'x'),
  'green beans': F([31, 1.8, 4.7, 0.2], 'x'),
  broccoli: F([34, 2.8, 4.4, 0.4], 'x'),
  garlic: F([140, 6, 30, 0.5], 'x', { pcsG: 4 }),
  ginger: F([80, 1.8, 15, 0.8], 'x'),
  lemon: F([20, 0.4, 3, 0.2], 'x', { pcsG: 60 }),
  paprika: F([290, 14, 54, 13], 'x', { tbspG: 7 }),
  'chilli powder': F([290, 13, 50, 14], 'x', { tbspG: 7 }),
  'soy sauce (tamari)': F([60, 10, 5, 0], 'x', { tbspG: 15 }),
};

/**
 * Sostituzioni per i vincoli (V1, V3, V4, V5): con il glutine vietato l'avena diventa "gluten-free oats" e così via.
 * Una ricetta è ammessa se ogni ingrediente vietato ha un sostituto ammesso.
 */
export const SWAPS: Record<string, Partial<Record<FoodTag, string>>> = {
  'rolled oats': { gluten: 'gluten-free oats' },
  'wholemeal bread': { gluten: 'gluten-free bread' },
  'wholewheat pasta': { gluten: 'gluten-free pasta' },
  'wholewheat tortilla': { gluten: 'gluten-free wrap' },
  granola: { gluten: 'gluten-free granola' },
  milk: { lactose: 'lactose-free milk' },
  'greek yogurt': { lactose: 'lactose-free greek yogurt' },
  skyr: { lactose: 'lactose-free greek yogurt' },
  'whey protein': { lactose: 'vegan protein powder' },
  parmesan: { rennet: 'vegetarian hard cheese' },
  honey: { honey: 'maple syrup' },
  'peanut butter': { nuts: 'chia seeds' },
  walnuts: { nuts: 'pumpkin seeds' },
};

/** Grammi (o ml) di un ingrediente. */
export function gramsOf(name: string, qty: number, unit: 'g' | 'ml' | 'pcs' | 'tbsp' | 'tsp'): number {
  const f = FOODS[name];
  if (!f) throw new Error(`ingrediente senza valori nutrizionali: ${name}`);
  if (unit === 'g' || unit === 'ml') return qty;
  if (unit === 'pcs') return qty * (f.pcsG ?? 100);
  const tbsp = f.tbspG ?? 15;
  return qty * (unit === 'tbsp' ? tbsp : tbsp / 3);
}

/** [kcal, proteine, carboidrati, grassi] di una quantità. */
export function macrosOf(name: string, qty: number, unit: 'g' | 'ml' | 'pcs' | 'tbsp' | 'tsp'): [number, number, number, number] {
  const g = gramsOf(name, qty, unit) / 100;
  const [k, p, c, f] = FOODS[name].per100;
  return [k * g, p * g, c * g, f * g];
}
