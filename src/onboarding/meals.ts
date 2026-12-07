// Pasti del piano costruito sul telefono. Regole del nutrizionista (wiki/analisi/nutrizione.md, sezioni V e P):
// P1 Ogni giorno: kcal entro ±10 % del target e mai sotto il minimo; proteine ≥ 90 % del target; grassi entro ±20 %.
// P2 Le porzioni non si scalano tutte uguali: fonte proteica, carboidrati e grassi hanno fattori diversi (calcolati per
//    avvicinare proteine, grassi e kcal), la verdura resta fissa; tetti per pasto (4 uova, 250 g di carne o pesce);
//    se non basta si toglie o si aggiunge uno spuntino.
// P5 kcal e macro dei pasti si calcolano dagli ingredienti (foods.ts), non si dichiarano.
// V1-V5 Vincoli: vegetariano senza carne, pesce e formaggi con caglio animale; vegano anche senza latticini, uova e miele;
//    senza lattosio = prodotti delattosati; senza glutine = versioni "gluten-free" (anche l'avena); senza frutta a guscio.
// N7/N9 4 pasti (colazione, pranzo, spuntino, cena), 4 giorni a rotazione, ingredienti che ritornano.
// Nomi degli ingredienti in inglese generico (servono alla lista della spesa e ai negozi; l'app li traduce).
import type { Ingredient, Meal } from '../planSchema';
import type { Answers } from './answers';
import { FOODS, SWAPS, macrosOf, type FoodTag } from './foods';

export interface Recipe {
  id: string;
  slot: Meal['slot'];
  name: string;
  prepMin: number;
  ingredients: Ingredient[];
  steps: string[];
}

const i = (name: string, qty: number, unit: Ingredient['unit'], aisle: Ingredient['aisle']): Ingredient => ({ name, qty, unit, aisle });
const r = (id: string, slot: Meal['slot'], name: string, prepMin: number, ingredients: Ingredient[], steps: string[]): Recipe => ({ id, slot, name, prepMin, ingredients, steps });
const OIL = (n = 1) => i('olive oil', n, 'tbsp', 'Condiments & Spices');

export const RECIPES: Recipe[] = [
  // colazioni
  r('b-porridge', 'breakfast', 'Porridge proteico con frutti di bosco', 8,
    [i('rolled oats', 60, 'g', 'Grains & Pasta'), i('milk', 250, 'ml', 'Dairy & Eggs'), i('whey protein', 25, 'g', 'Other'), i('mixed berries', 100, 'g', 'Frozen'), i('peanut butter', 1, 'tbsp', 'Tins & Jars')],
    ['Cuoci l’avena nel latte per 3-4 minuti.', 'Togli dal fuoco e mescola le proteine.', 'Completa con frutti di bosco e burro di arachidi.']),
  r('b-eggs', 'breakfast', 'Uova strapazzate con pane integrale e pomodorini', 10,
    [i('eggs', 3, 'pcs', 'Dairy & Eggs'), i('wholemeal bread', 2, 'pcs', 'Bakery'), i('cherry tomatoes', 100, 'g', 'Produce'), i('olive oil', 1, 'tsp', 'Condiments & Spices')],
    ['Strapazza le uova in padella con l’olio.', 'Tosta il pane.', 'Servi con i pomodorini.']),
  r('b-skyr', 'breakfast', 'Skyr con granola e banana', 3,
    [i('skyr', 250, 'g', 'Dairy & Eggs'), i('granola', 40, 'g', 'Grains & Pasta'), i('banana', 1, 'pcs', 'Produce'), i('honey', 1, 'tsp', 'Condiments & Spices')],
    ['Metti lo skyr in una ciotola.', 'Aggiungi granola, banana a rondelle e un filo di miele.']),
  r('b-tofu', 'breakfast', 'Tofu strapazzato con patate e spinaci', 15,
    [i('tofu', 150, 'g', 'Other'), i('potatoes', 200, 'g', 'Produce'), i('spinach', 60, 'g', 'Produce'), i('olive oil', 1, 'tsp', 'Condiments & Spices'), i('paprika', 1, 'tsp', 'Condiments & Spices')],
    ['Taglia le patate a cubetti e cuocile in padella con l’olio per 10 minuti.', 'Sbriciola il tofu, aggiungi paprica e cuoci 3 minuti.', 'Unisci gli spinaci finché appassiscono.']),
  r('b-soy-porridge', 'breakfast', 'Porridge con latte di soia, banana e semi di chia', 8,
    [i('rolled oats', 60, 'g', 'Grains & Pasta'), i('soy milk', 300, 'ml', 'Dairy & Eggs'), i('vegan protein powder', 25, 'g', 'Other'), i('banana', 1, 'pcs', 'Produce'), i('chia seeds', 1, 'tbsp', 'Nuts & Seeds')],
    ['Cuoci l’avena nel latte di soia per 3-4 minuti.', 'Togli dal fuoco e mescola le proteine.', 'Completa con banana e semi di chia.']),
  r('b-soy-yogurt', 'breakfast', 'Yogurt di soia proteico con frutti di bosco e semi di zucca', 3,
    [i('soy yogurt', 250, 'g', 'Dairy & Eggs'), i('vegan protein powder', 25, 'g', 'Other'), i('mixed berries', 120, 'g', 'Frozen'), i('pumpkin seeds', 20, 'g', 'Nuts & Seeds'), i('rice cakes', 2, 'pcs', 'Grains & Pasta')],
    ['Mescola le proteine nello yogurt.', 'Aggiungi frutti di bosco e semi di zucca.', 'Accompagna con le gallette.']),
  // pranzi
  r('l-chicken-bowl', 'lunch', 'Bowl di pollo, riso e verdure arrosto', 25,
    [i('chicken breast', 160, 'g', 'Meat & Fish'), i('basmati rice', 80, 'g', 'Grains & Pasta'), i('bell pepper', 1, 'pcs', 'Produce'), i('courgette', 1, 'pcs', 'Produce'), OIL(), i('paprika', 1, 'tsp', 'Condiments & Spices')],
    ['Arrostisci le verdure a pezzi con olio e paprica a 200 °C per 20 minuti.', 'Cuoci il riso.', 'Cuoci il pollo in padella 6 minuti per lato.', 'Componi la bowl.']),
  r('l-tuna-pasta', 'lunch', 'Insalata di pasta integrale con tonno', 15,
    [i('wholewheat pasta', 80, 'g', 'Grains & Pasta'), i('tuna (tin)', 1, 'pcs', 'Tins & Jars'), i('cherry tomatoes', 100, 'g', 'Produce'), i('sweetcorn (tin)', 0.25, 'pcs', 'Tins & Jars'), i('spinach', 40, 'g', 'Produce'), OIL()],
    ['Cuoci la pasta e falla raffreddare.', 'Unisci tonno, mais, pomodorini, spinaci e olio.']),
  r('l-chicken-wrap', 'lunch', 'Piadina integrale con pollo e hummus', 10,
    [i('wholewheat tortilla', 2, 'pcs', 'Bakery'), i('cooked chicken breast', 120, 'g', 'Meat & Fish'), i('hummus', 30, 'g', 'Dairy & Eggs'), i('spinach', 40, 'g', 'Produce'), i('cucumber', 0.5, 'pcs', 'Produce')],
    ['Spalma l’hummus sulle piadine.', 'Farcisci con pollo, spinaci e cetriolo e arrotola.']),
  r('l-quinoa-feta', 'lunch', 'Insalata di quinoa, ceci e feta', 20,
    [i('quinoa', 70, 'g', 'Grains & Pasta'), i('chickpeas', 120, 'g', 'Tins & Jars'), i('feta', 30, 'g', 'Dairy & Eggs'), i('cucumber', 0.5, 'pcs', 'Produce'), i('cherry tomatoes', 100, 'g', 'Produce'), OIL()],
    ['Cuoci la quinoa per 15 minuti e falla raffreddare.', 'Unisci ceci sciacquati, verdure a pezzi e feta.', 'Condisci con olio.']),
  r('l-tempeh-bowl', 'lunch', 'Bowl di tempeh, edamame e riso', 20,
    [i('tempeh', 150, 'g', 'Other'), i('edamame', 100, 'g', 'Frozen'), i('basmati rice', 60, 'g', 'Grains & Pasta'), i('broccoli', 120, 'g', 'Produce'), i('soy sauce (tamari)', 1, 'tbsp', 'Condiments & Spices'), i('olive oil', 1, 'tsp', 'Condiments & Spices')],
    ['Cuoci il riso.', 'Rosola il tempeh a fette nell’olio, 3 minuti per lato, con il tamari.', 'Cuoci edamame e broccoli al vapore 5 minuti e componi la bowl.']),
  r('l-dal', 'lunch', 'Riso con lenticchie e spinaci (dal)', 30,
    [i('lentils', 80, 'g', 'Grains & Pasta'), i('basmati rice', 50, 'g', 'Grains & Pasta'), i('spinach', 80, 'g', 'Produce'), i('chopped tomatoes (tin)', 0.5, 'pcs', 'Tins & Jars'), i('onion', 0.5, 'pcs', 'Produce'), i('ginger', 10, 'g', 'Produce'), i('olive oil', 1, 'tsp', 'Condiments & Spices')],
    ['Soffriggi cipolla e zenzero nell’olio.', 'Aggiungi lenticchie, pomodoro e due bicchieri d’acqua; cuoci 20 minuti.', 'Unisci gli spinaci e servi con il riso.']),
  r('l-quinoa-tofu', 'lunch', 'Bowl di quinoa, ceci e tofu', 20,
    [i('quinoa', 60, 'g', 'Grains & Pasta'), i('chickpeas', 100, 'g', 'Tins & Jars'), i('tofu', 150, 'g', 'Other'), i('cucumber', 0.5, 'pcs', 'Produce'), i('cherry tomatoes', 100, 'g', 'Produce'), OIL(), i('lemon', 0.5, 'pcs', 'Produce')],
    ['Cuoci la quinoa per 15 minuti.', 'Rosola il tofu a cubetti finché è dorato.', 'Unisci ceci, verdure, olio e limone.']),
  // spuntini
  r('s-yogurt-walnuts', 'snack', 'Yogurt greco, miele e noci', 2,
    [i('greek yogurt', 200, 'g', 'Dairy & Eggs'), i('honey', 1, 'tsp', 'Condiments & Spices'), i('walnuts', 15, 'g', 'Nuts & Seeds')],
    ['Unisci e mangia.']),
  r('s-shake', 'snack', 'Frullato proteico con banana', 2,
    [i('whey protein', 30, 'g', 'Other'), i('milk', 250, 'ml', 'Dairy & Eggs'), i('banana', 1, 'pcs', 'Produce')],
    ['Frulla proteine, latte e banana.']),
  r('s-cottage', 'snack', 'Fiocchi di latte con mela', 2,
    [i('cottage cheese', 200, 'g', 'Dairy & Eggs'), i('apple', 1, 'pcs', 'Produce')],
    ['Taglia la mela e mangiala con i fiocchi di latte.']),
  r('s-soy-shake', 'snack', 'Frullato proteico vegetale con banana', 2,
    [i('vegan protein powder', 30, 'g', 'Other'), i('soy milk', 250, 'ml', 'Dairy & Eggs'), i('banana', 1, 'pcs', 'Produce')],
    ['Frulla proteine, bevanda di soia e banana.']),
  r('s-soy-yogurt', 'snack', 'Yogurt di soia proteico con frutti di bosco', 2,
    [i('soy yogurt', 200, 'g', 'Dairy & Eggs'), i('vegan protein powder', 20, 'g', 'Other'), i('mixed berries', 100, 'g', 'Frozen'), i('pumpkin seeds', 10, 'g', 'Nuts & Seeds')],
    ['Mescola le proteine nello yogurt.', 'Aggiungi frutti di bosco e semi.']),
  r('s-edamame', 'snack', 'Edamame con carote e hummus', 5,
    [i('edamame', 150, 'g', 'Frozen'), i('carrots', 120, 'g', 'Produce'), i('hummus', 30, 'g', 'Dairy & Eggs')],
    ['Cuoci gli edamame 4 minuti e scolali.', 'Taglia le carote a bastoncini e intingile nell’hummus.']),
  // cene
  r('d-salmon', 'dinner', 'Salmone, patate e fagiolini', 25,
    [i('salmon fillet', 140, 'g', 'Meat & Fish'), i('potatoes', 250, 'g', 'Produce'), i('green beans', 150, 'g', 'Produce'), i('olive oil', 1, 'tsp', 'Condiments & Spices'), i('lemon', 0.5, 'pcs', 'Produce')],
    ['Lessa le patate per 15 minuti.', 'Cuoci il salmone in forno a 200 °C per 12-15 minuti con il limone.', 'Cuoci i fagiolini al vapore 5 minuti e condisci con l’olio.']),
  r('d-chilli', 'dinner', 'Chili di manzo magro con riso', 30,
    [i('lean beef mince', 150, 'g', 'Meat & Fish'), i('kidney beans (tin)', 0.5, 'pcs', 'Tins & Jars'), i('chopped tomatoes (tin)', 0.5, 'pcs', 'Tins & Jars'), i('onion', 0.5, 'pcs', 'Produce'), i('basmati rice', 70, 'g', 'Grains & Pasta'), i('chilli powder', 1, 'tsp', 'Condiments & Spices')],
    ['Rosola il macinato con la cipolla tritata.', 'Aggiungi pomodoro, fagioli e spezie; cuoci 20 minuti.', 'Servi sul riso.']),
  r('d-chicken-stirfry', 'dinner', 'Pollo saltato con riso e broccoli', 20,
    [i('chicken thighs (boneless)', 160, 'g', 'Meat & Fish'), i('basmati rice', 70, 'g', 'Grains & Pasta'), i('broccoli', 150, 'g', 'Produce'), i('bell pepper', 1, 'pcs', 'Produce'), i('garlic', 2, 'pcs', 'Produce'), i('ginger', 10, 'g', 'Produce'), OIL()],
    ['Cuoci il riso.', 'Salta il pollo a strisce nell’olio per 6-7 minuti.', 'Aggiungi verdure, aglio e zenzero per 4 minuti e servi con il riso.']),
  r('d-cod', 'dinner', 'Merluzzo, patata dolce e broccoli', 30,
    [i('cod fillet', 180, 'g', 'Meat & Fish'), i('sweet potato', 250, 'g', 'Produce'), i('broccoli', 150, 'g', 'Produce'), OIL(), i('lemon', 0.5, 'pcs', 'Produce')],
    ['Cuoci la patata dolce a spicchi in forno a 200 °C per 25 minuti.', 'Aggiungi il merluzzo con il limone negli ultimi 12 minuti.', 'Cuoci i broccoli al vapore.']),
  r('d-frittata', 'dinner', 'Frittata di verdure con patate', 25,
    [i('eggs', 2, 'pcs', 'Dairy & Eggs'), i('egg whites', 150, 'ml', 'Dairy & Eggs'), i('potatoes', 200, 'g', 'Produce'), i('courgette', 1, 'pcs', 'Produce'), i('onion', 0.5, 'pcs', 'Produce'), i('parmesan', 10, 'g', 'Dairy & Eggs'), i('olive oil', 1, 'tsp', 'Condiments & Spices')],
    ['Cuoci patate a fettine, zucchina e cipolla in padella per 12 minuti.', 'Versa le uova sbattute con gli albumi e il formaggio grattugiato.', 'Cuoci coperto a fuoco basso per 8 minuti.']),
  r('d-curry', 'dinner', 'Curry di ceci e tofu con riso', 25,
    [i('tofu', 150, 'g', 'Other'), i('chickpeas', 100, 'g', 'Tins & Jars'), i('chopped tomatoes (tin)', 0.5, 'pcs', 'Tins & Jars'), i('spinach', 60, 'g', 'Produce'), i('basmati rice', 60, 'g', 'Grains & Pasta'), i('onion', 0.5, 'pcs', 'Produce'), i('ginger', 10, 'g', 'Produce'), i('olive oil', 1, 'tsp', 'Condiments & Spices')],
    ['Soffriggi cipolla e zenzero nell’olio.', 'Aggiungi tofu a cubetti, ceci e pomodoro; cuoci 15 minuti.', 'Unisci gli spinaci e servi con il riso.']),
  r('d-tofu-stirfry', 'dinner', 'Tofu ed edamame saltati con riso e broccoli', 20,
    [i('tofu', 150, 'g', 'Other'), i('edamame', 80, 'g', 'Frozen'), i('basmati rice', 60, 'g', 'Grains & Pasta'), i('broccoli', 150, 'g', 'Produce'), i('garlic', 2, 'pcs', 'Produce'), i('soy sauce (tamari)', 1, 'tbsp', 'Condiments & Spices'), i('olive oil', 1, 'tsp', 'Condiments & Spices')],
    ['Cuoci il riso.', 'Rosola il tofu a cubetti nell’olio finché è dorato.', 'Aggiungi broccoli, edamame, aglio e tamari per 4 minuti e servi con il riso.']),
  r('d-lentil-pasta', 'dinner', 'Pasta integrale al ragù di lenticchie', 30,
    [i('wholewheat pasta', 80, 'g', 'Grains & Pasta'), i('lentils', 60, 'g', 'Grains & Pasta'), i('chopped tomatoes (tin)', 0.5, 'pcs', 'Tins & Jars'), i('onion', 0.5, 'pcs', 'Produce'), i('carrots', 80, 'g', 'Produce'), OIL()],
    ['Soffriggi cipolla e carota tritate.', 'Aggiungi lenticchie, pomodoro e un bicchiere d’acqua; cuoci 25 minuti.', 'Condisci la pasta con il ragù.']),
];

/** Ordine di preferenza per fascia (varietà di fonti proteiche). */
const ORDER: Record<Meal['slot'], string[]> = {
  breakfast: ['b-porridge', 'b-eggs', 'b-skyr', 'b-tofu', 'b-soy-porridge', 'b-soy-yogurt'],
  lunch: ['l-chicken-bowl', 'l-tuna-pasta', 'l-chicken-wrap', 'l-quinoa-feta', 'l-tempeh-bowl', 'l-quinoa-tofu', 'l-dal'],
  snack: ['s-yogurt-walnuts', 's-shake', 's-cottage', 's-soy-shake', 's-soy-yogurt', 's-edamame'],
  dinner: ['d-salmon', 'd-chilli', 'd-chicken-stirfry', 'd-cod', 'd-frittata', 'd-curry', 'd-tofu-stirfry', 'd-lentil-pasta'],
};

/** Ingredienti proibiti dalle risposte (V1-V5). */
export function forbiddenTags(a: Pick<Answers, 'diet' | 'avoid'>): Set<FoodTag> {
  const out = new Set<FoodTag>();
  if (a.diet !== 'omnivore') out.add('meat').add('fish').add('rennet');
  if (a.diet === 'vegan') out.add('dairy').add('lactose').add('egg').add('honey');
  if (a.avoid.includes('lactose')) out.add('lactose');
  if (a.avoid.includes('gluten')) out.add('gluten');
  if (a.avoid.includes('nuts')) out.add('nuts');
  if (a.avoid.includes('fish')) out.add('fish');
  return out;
}

const banned = (name: string, bad: Set<FoodTag>) => (FOODS[name]?.tags ?? []).some((t) => bad.has(t));

/** La ricetta adattata ai vincoli (ingredienti sostituiti), o null se non si può. */
function adapt(rec: Recipe, bad: Set<FoodTag>): Recipe | null {
  const ingredients: Ingredient[] = [];
  for (const ing of rec.ingredients) {
    if (!banned(ing.name, bad)) {
      ingredients.push(ing);
      continue;
    }
    const swap = Object.values(SWAPS[ing.name] ?? {}).find((n) => n && !banned(n, bad));
    if (!swap) return null;
    ingredients.push({ ...ing, name: swap });
  }
  return { ...rec, ingredients };
}

export function allowedRecipes(a: Pick<Answers, 'diet' | 'avoid'>, slot: Meal['slot']): Recipe[] {
  const bad = forbiddenTags(a);
  const byId = new Map(RECIPES.map((x) => [x.id, x]));
  return ORDER[slot].map((id) => adapt(byId.get(id)!, bad)).filter((x): x is Recipe => !!x);
}

// ---- porzioni ----------------------------------------------------------------------------------

const roundQty = (q: number, unit: Ingredient['unit'], name: string): number => {
  if (unit === 'g' || unit === 'ml') return q >= 50 ? Math.round(q / 10) * 10 : Math.max(5, Math.round(q / 5) * 5);
  if (name === 'eggs' || /bread|wrap|tortilla|rice cakes/.test(name)) return Math.max(1, Math.round(q));
  return Math.max(0.5, Math.round(q * 2) / 2);
};

export type Scale = Record<'p' | 'c' | 'f', number>;

/** Pasto con le porzioni scalate per ruolo e i valori calcolati dagli ingredienti. */
export function mealFrom(rec: Recipe, s: Scale = { p: 1, c: 1, f: 1 }): Meal {
  const ingredients = rec.ingredients.map((x) => {
    const food = FOODS[x.name];
    const role = food?.role ?? 'x';
    if (role === 'x' || x.unit === 'tsp') return x;
    let qty = roundQty(x.qty * s[role], x.unit, x.name);
    if (food.max !== undefined) qty = Math.min(qty, food.max);
    return { ...x, qty };
  });
  const tot = [0, 0, 0, 0];
  for (const x of ingredients) macrosOf(x.name, x.qty, x.unit).forEach((v, k) => (tot[k] += v));
  return {
    slot: rec.slot,
    name: rec.name,
    kcal: Math.round(tot[0]),
    proteinG: Math.round(tot[1]),
    carbsG: Math.round(tot[2]),
    fatG: Math.round(tot[3]),
    prepMin: rec.prepMin,
    ingredients,
    steps: rec.steps,
  };
}

export interface DayTargets {
  calories: number;
  proteinG: number;
  fatG: number;
  /** minimo assoluto di kcal (E5) */
  floor: number;
}

type RoleKey = 'p' | 'c' | 'f' | 'x';

/** Contributi [kcal, P, C, F] per ruolo di un insieme di ricette (porzioni base). */
function roleTotals(recs: Recipe[]): Record<RoleKey, number[]> {
  const t: Record<RoleKey, number[]> = { p: [0, 0, 0, 0], c: [0, 0, 0, 0], f: [0, 0, 0, 0], x: [0, 0, 0, 0] };
  for (const rec of recs)
    for (const x of rec.ingredients) {
      const role: RoleKey = x.unit === 'tsp' ? 'x' : FOODS[x.name].role;
      macrosOf(x.name, x.qty, x.unit).forEach((v, k) => (t[role][k] += v));
    }
  return t;
}

/**
 * Fattori per proteine, carboidrati e grassi: ricerca su una griglia (sul modello lineare, senza arrotondamenti)
 * del punto che porta kcal, proteine e grassi dentro le finestre P1, con un margine per gli arrotondamenti.
 */
export function solveScale(recs: Recipe[], tg: DayTargets): Scale {
  const t = roleTotals(recs);
  const kLo = Math.max(tg.calories * 0.93, tg.floor * 1.02);
  const kHi = Math.max(tg.calories * 1.07, kLo * 1.03);
  const out = (x: number, lo: number, hi: number) => (x < lo ? (lo - x) / lo : x > hi ? (x - hi) / hi : 0);
  let best: Scale = { p: 1, c: 1, f: 1 };
  let bestErr = Infinity;
  for (let p = 0.5; p <= 2.5001; p += 0.1)
    for (let f = 0.25; f <= 3.0001; f += 0.25)
      for (let c = 0.3; c <= 3.0001; c += 0.1) {
        const v = (k: number) => t.x[k] + p * t.p[k] + c * t.c[k] + f * t.f[k];
        const kcal = v(0);
        const prot = v(1);
        const fat = v(3);
        const e =
          3 * out(kcal, kLo, kHi) +
          3 * out(prot, tg.proteinG * 0.95, Infinity) + out(prot, 0, tg.proteinG * 1.25) +
          out(fat, tg.fatG * 0.85, tg.fatG * 1.15) * 0.5 + out(fat, tg.fatG * 0.85, fatMax(tg) * 0.95) +
          0.02 * (Math.abs(p - 1) + Math.abs(c - 1) + Math.abs(f - 1));
        if (e < bestErr) {
          bestErr = e;
          best = { p, c, f };
        }
      }
  return best;
}

const sum = (ms: Meal[], k: 'kcal' | 'proteinG' | 'fatG') => ms.reduce((s, m) => s + m[k], 0);

/** Grassi massimi del giorno: +20 % sul target, fino al 35 % delle kcal (M4) per le diete vegetali. */
export const fatMax = (tg: DayTargets) => Math.max(tg.fatG * 1.2, (tg.calories * 0.35) / 9);

/** Quanto un giorno di pasti è lontano dalle regole P1 (0 = tutto dentro, più un piccolo termine di vicinanza). */
export function dayError(ms: Meal[], tg: DayTargets): number {
  const kcal = sum(ms, 'kcal');
  const p = sum(ms, 'proteinG');
  const f = sum(ms, 'fatG');
  const out = (x: number, lo: number, hi: number) => (x < lo ? (lo - x) / lo : x > hi ? (x - hi) / hi : 0);
  return (
    3 * out(kcal, Math.max(tg.calories * 0.9, tg.floor), tg.calories * 1.1) +
    3 * out(p, tg.proteinG * 0.9, Infinity) + out(p, 0, tg.proteinG * 1.3) +
    out(f, tg.fatG * 0.8, fatMax(tg)) +
    0.1 * (Math.abs(kcal - tg.calories) / tg.calories + Math.abs(p - tg.proteinG) / tg.proteinG + Math.abs(f - tg.fatG) / tg.fatG)
  );
}

/** 4 giorni di pasti che rispettano i vincoli, con porzioni calcolate su kcal, proteine e grassi del giorno. */
export function buildMealPlan(a: Pick<Answers, 'diet' | 'avoid'>, tg: DayTargets): { day: number; meals: Meal[] }[] {
  const list = (slot: Meal['slot']) => allowedRecipes(a, slot);
  const [B, L, S, D] = [list('breakfast'), list('lunch'), list('snack'), list('dinner')];
  // spuntini dal più proteico (per kcal): servono quando le proteine non bastano
  const density = (x: Recipe) => {
    const m = mealFrom(x);
    return m.proteinG / Math.max(1, m.kcal);
  };
  const snacksByProtein = [...S].sort((x, y) => density(y) - density(x));
  return [0, 1, 2, 3].map((d) => {
    const b = B[d % B.length];
    const l = L[d % L.length];
    const s1 = S[d % S.length];
    const d1 = D[d % D.length];
    const s2 = snacksByProtein.find((x) => x.id !== s1.id) ?? s1;
    const options: Recipe[][] = [[b, l, s1, d1], [b, l, snacksByProtein[0], d1], [b, l, d1], [b, l, s1, d1, s2], [b, l, s1, d1, snacksByProtein[0]]];
    let best: Meal[] = [];
    let bestErr = Infinity;
    options.forEach((recs, k) => {
      const ms = recs.map((x) => mealFrom(x, solveScale(recs, tg)));
      // a parità si preferisce la rotazione prevista
      const e = dayError(ms, tg) + k * 0.002;
      if (e < bestErr) {
        bestErr = e;
        best = ms;
      }
    });
    return { day: d + 1, meals: best };
  });
}
