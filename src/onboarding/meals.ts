// Pasti del piano costruito sul telefono (quando il server non risponde). Regole del nutrizionista:
// N7 4 pasti al giorno (colazione, pranzo, spuntino, cena), 4 giorni a rotazione; porzioni scalate perché
//    il totale del giorno stia vicino al target (±10 %); se servono più di 1,35× si aggiunge un secondo spuntino.
// N8 Vincoli: vegetariano = niente carne e pesce; vegano = niente prodotti animali; senza lattosio = niente
//    latticini; senza glutine = niente pasta, pane, avena, granola; senza frutta a guscio = niente noci e arachidi;
//    "niente pesce" = niente pesce. Ogni fascia ha almeno un pasto senza nessuno di questi ingredienti.
// N9 Pochi ingredienti che ritornano (riso, patate, spinaci, pomodorini…) per una spesa corta.
// Nomi degli ingredienti in inglese generico (servono alla lista della spesa e ai negozi; l'app li traduce).
import type { Ingredient, Meal } from '../planSchema';
import type { Answers } from './answers';

type Tag = 'meat' | 'fish' | 'dairy' | 'egg' | 'gluten' | 'nuts';
interface Recipe {
  id: string;
  meal: Meal;
  tags: Tag[];
}

const i = (name: string, qty: number, unit: Ingredient['unit'], aisle: Ingredient['aisle']): Ingredient => ({ name, qty, unit, aisle });
const r = (id: string, slot: Meal['slot'], name: string, m: [number, number, number, number], prepMin: number, tags: Tag[], ingredients: Ingredient[], steps: string[]): Recipe => ({
  id,
  tags,
  meal: { slot, name, kcal: m[0], proteinG: m[1], carbsG: m[2], fatG: m[3], prepMin, ingredients, steps },
});

const OIL = (n = 1) => i('olive oil', n, 'tbsp', 'Condiments & Spices');

export const RECIPES: Recipe[] = [
  // colazioni
  r('b-porridge', 'breakfast', 'Porridge proteico con frutti di bosco', [670, 42, 70, 24], 8, ['dairy', 'gluten', 'nuts'],
    [i('rolled oats', 70, 'g', 'Grains & Pasta'), i('milk', 250, 'ml', 'Dairy & Eggs'), i('whey protein', 25, 'g', 'Other'), i('mixed berries', 100, 'g', 'Produce'), i('peanut butter', 1, 'tbsp', 'Tins & Jars')],
    ['Cuoci l’avena nel latte per 3-4 minuti.', 'Togli dal fuoco e mescola le proteine.', 'Completa con frutti di bosco e burro di arachidi.']),
  r('b-eggs', 'breakfast', 'Uova strapazzate con pane integrale e pomodorini', [480, 28, 40, 22], 10, ['egg', 'gluten'],
    [i('eggs', 3, 'pcs', 'Dairy & Eggs'), i('wholemeal bread', 2, 'pcs', 'Bakery'), i('cherry tomatoes', 100, 'g', 'Produce'), i('olive oil', 1, 'tsp', 'Condiments & Spices')],
    ['Strapazza le uova in padella con l’olio.', 'Tosta il pane.', 'Servi con i pomodorini.']),
  r('b-skyr', 'breakfast', 'Skyr con granola e banana', [510, 33, 75, 10], 3, ['dairy', 'gluten', 'nuts'],
    [i('skyr', 250, 'g', 'Dairy & Eggs'), i('granola', 50, 'g', 'Grains & Pasta'), i('banana', 1, 'pcs', 'Produce'), i('honey', 1, 'tsp', 'Condiments & Spices')],
    ['Metti lo skyr in una ciotola.', 'Aggiungi granola, banana a rondelle e miele.']),
  r('b-tofu', 'breakfast', 'Tofu strapazzato con patate e spinaci', [615, 37, 49, 31], 15, [],
    [i('tofu', 200, 'g', 'Other'), i('potatoes', 250, 'g', 'Produce'), i('spinach', 60, 'g', 'Produce'), OIL(), i('paprika', 1, 'tsp', 'Condiments & Spices')],
    ['Taglia le patate a cubetti e cuocile in padella con l’olio per 10 minuti.', 'Sbriciola il tofu, aggiungi paprica e cuoci 3 minuti.', 'Unisci gli spinaci finché appassiscono.']),
  r('b-soy-porridge', 'breakfast', 'Porridge con latte di soia, banana e semi di chia', [650, 42, 78, 17], 8, ['gluten'],
    [i('rolled oats', 70, 'g', 'Grains & Pasta'), i('soy milk', 300, 'ml', 'Dairy & Eggs'), i('pea protein', 25, 'g', 'Other'), i('banana', 1, 'pcs', 'Produce'), i('chia seeds', 1, 'tbsp', 'Nuts & Seeds')],
    ['Cuoci l’avena nel latte di soia per 3-4 minuti.', 'Togli dal fuoco e mescola le proteine.', 'Completa con banana e semi di chia.']),
  r('b-soy-yogurt', 'breakfast', 'Yogurt di soia con frutti di bosco, semi di zucca e gallette', [490, 40, 38, 19], 3, [],
    [i('soy yogurt', 250, 'g', 'Dairy & Eggs'), i('pea protein', 25, 'g', 'Other'), i('mixed berries', 120, 'g', 'Produce'), i('pumpkin seeds', 25, 'g', 'Nuts & Seeds'), i('rice cakes', 2, 'pcs', 'Grains & Pasta')],
    ['Mescola le proteine nello yogurt.', 'Aggiungi frutti di bosco e semi di zucca.', 'Accompagna con le gallette.']),
  // pranzi
  r('l-chicken-bowl', 'lunch', 'Bowl di pollo, riso e verdure arrosto', [670, 49, 75, 17], 25, ['meat'],
    [i('chicken breast', 180, 'g', 'Meat & Fish'), i('basmati rice', 80, 'g', 'Grains & Pasta'), i('bell pepper', 1, 'pcs', 'Produce'), i('courgette', 1, 'pcs', 'Produce'), OIL(), i('paprika', 1, 'tsp', 'Condiments & Spices')],
    ['Arrostisci le verdure a pezzi con olio e paprica a 200 °C per 20 minuti.', 'Cuoci il riso.', 'Cuoci il pollo in padella 6 minuti per lato.', 'Componi la bowl.']),
  r('l-tuna-pasta', 'lunch', 'Insalata di pasta integrale con tonno', [620, 42, 70, 17], 15, ['fish', 'gluten'],
    [i('wholewheat pasta', 90, 'g', 'Grains & Pasta'), i('tuna (tin)', 1, 'pcs', 'Tins & Jars'), i('cherry tomatoes', 100, 'g', 'Produce'), i('sweetcorn (tin)', 0.25, 'pcs', 'Tins & Jars'), i('spinach', 40, 'g', 'Produce'), OIL()],
    ['Cuoci la pasta e falla raffreddare.', 'Unisci tonno, mais, pomodorini, spinaci e olio.']),
  r('l-turkey-wrap', 'lunch', 'Piadina integrale con tacchino e hummus', [680, 49, 66, 22], 10, ['meat', 'gluten'],
    [i('wholewheat tortilla', 2, 'pcs', 'Bakery'), i('turkey slices', 150, 'g', 'Meat & Fish'), i('hummus', 60, 'g', 'Dairy & Eggs'), i('spinach', 40, 'g', 'Produce'), i('cucumber', 0.5, 'pcs', 'Produce')],
    ['Spalma l’hummus sulle piadine.', 'Farcisci con tacchino, spinaci e cetriolo e arrotola.']),
  r('l-quinoa-feta', 'lunch', 'Insalata di quinoa, ceci e feta', [700, 30, 75, 30], 20, ['dairy'],
    [i('quinoa', 70, 'g', 'Grains & Pasta'), i('chickpeas', 120, 'g', 'Tins & Jars'), i('feta', 50, 'g', 'Dairy & Eggs'), i('cucumber', 0.5, 'pcs', 'Produce'), i('cherry tomatoes', 100, 'g', 'Produce'), OIL()],
    ['Cuoci la quinoa per 15 minuti e falla raffreddare.', 'Unisci ceci sciacquati, verdure a pezzi e feta.', 'Condisci con olio.']),
  r('l-dal', 'lunch', 'Riso con lenticchie e spinaci (dal)', [700, 27, 100, 15], 30, [],
    [i('lentils', 80, 'g', 'Grains & Pasta'), i('basmati rice', 60, 'g', 'Grains & Pasta'), i('spinach', 80, 'g', 'Produce'), i('chopped tomatoes (tin)', 0.5, 'pcs', 'Tins & Jars'), i('onion', 0.5, 'pcs', 'Produce'), i('ginger', 10, 'g', 'Produce'), OIL()],
    ['Soffriggi cipolla e zenzero nell’olio.', 'Aggiungi lenticchie, pomodoro e due bicchieri d’acqua; cuoci 20 minuti.', 'Unisci gli spinaci e servi con il riso.']),
  r('l-quinoa-tofu', 'lunch', 'Bowl di quinoa, ceci e tofu', [790, 43, 75, 33], 20, [],
    [i('quinoa', 70, 'g', 'Grains & Pasta'), i('chickpeas', 120, 'g', 'Tins & Jars'), i('tofu', 150, 'g', 'Other'), i('cucumber', 0.5, 'pcs', 'Produce'), i('cherry tomatoes', 100, 'g', 'Produce'), OIL(), i('lemon', 0.5, 'pcs', 'Produce')],
    ['Cuoci la quinoa per 15 minuti.', 'Rosola il tofu a cubetti finché è dorato.', 'Unisci ceci, verdure, olio e limone.']),
  // spuntini
  r('s-yogurt-walnuts', 'snack', 'Yogurt greco, miele e noci', [345, 23, 28, 17], 2, ['dairy', 'nuts'],
    [i('greek yogurt', 200, 'g', 'Dairy & Eggs'), i('honey', 1, 'tbsp', 'Condiments & Spices'), i('walnuts', 20, 'g', 'Nuts & Seeds')],
    ['Unisci e mangia.']),
  r('s-shake', 'snack', 'Frullato proteico con banana', [385, 33, 42, 11], 2, ['dairy'],
    [i('whey protein', 30, 'g', 'Other'), i('milk', 250, 'ml', 'Dairy & Eggs'), i('banana', 1, 'pcs', 'Produce')],
    ['Frulla proteine, latte e banana.']),
  r('s-cottage', 'snack', 'Fiocchi di latte con mela', [290, 25, 32, 9], 2, ['dairy'],
    [i('cottage cheese', 200, 'g', 'Dairy & Eggs'), i('apple', 1, 'pcs', 'Produce')],
    ['Taglia la mela e mangiala con i fiocchi di latte.']),
  r('s-soy-yogurt', 'snack', 'Yogurt di soia proteico con frutti di bosco', [310, 30, 18, 13], 2, [],
    [i('soy yogurt', 200, 'g', 'Dairy & Eggs'), i('pea protein', 20, 'g', 'Other'), i('mixed berries', 100, 'g', 'Produce'), i('pumpkin seeds', 15, 'g', 'Nuts & Seeds')],
    ['Mescola le proteine nello yogurt.', 'Aggiungi frutti di bosco e semi.']),
  r('s-hummus', 'snack', 'Hummus con carote e gallette di riso', [375, 9, 47, 17], 3, [],
    [i('hummus', 80, 'g', 'Dairy & Eggs'), i('carrots', 150, 'g', 'Produce'), i('rice cakes', 3, 'pcs', 'Grains & Pasta')],
    ['Taglia le carote a bastoncini e intingile nell’hummus.']),
  // cene
  r('d-salmon', 'dinner', 'Salmone, patate e fagiolini', [650, 41, 60, 26], 25, ['fish'],
    [i('salmon fillet', 160, 'g', 'Meat & Fish'), i('potatoes', 300, 'g', 'Produce'), i('green beans', 150, 'g', 'Produce'), i('olive oil', 1, 'tsp', 'Condiments & Spices'), i('lemon', 0.5, 'pcs', 'Produce')],
    ['Lessa le patate per 15 minuti.', 'Cuoci il salmone in forno a 200 °C per 12-15 minuti con il limone.', 'Cuoci i fagiolini al vapore 5 minuti e condisci con l’olio.']),
  r('d-chilli', 'dinner', 'Chili di manzo magro con riso', [665, 53, 85, 11], 30, ['meat'],
    [i('lean beef mince', 180, 'g', 'Meat & Fish'), i('kidney beans (tin)', 0.5, 'pcs', 'Tins & Jars'), i('chopped tomatoes (tin)', 0.5, 'pcs', 'Tins & Jars'), i('onion', 0.5, 'pcs', 'Produce'), i('basmati rice', 70, 'g', 'Grains & Pasta'), i('chilli powder', 1, 'tsp', 'Condiments & Spices')],
    ['Rosola il macinato con la cipolla tritata.', 'Aggiungi pomodoro, fagioli e spezie; cuoci 20 minuti.', 'Servi sul riso.']),
  r('d-chicken-stirfry', 'dinner', 'Pollo saltato con riso e broccoli', [670, 45, 70, 23], 20, ['meat'],
    [i('chicken thighs (boneless)', 180, 'g', 'Meat & Fish'), i('basmati rice', 70, 'g', 'Grains & Pasta'), i('broccoli', 150, 'g', 'Produce'), i('bell pepper', 1, 'pcs', 'Produce'), i('garlic', 2, 'pcs', 'Produce'), i('ginger', 10, 'g', 'Produce'), OIL()],
    ['Cuoci il riso.', 'Salta il pollo a strisce nell’olio per 6-7 minuti.', 'Aggiungi verdure, aglio e zenzero per 4 minuti e servi con il riso.']),
  r('d-cod', 'dinner', 'Merluzzo, patata dolce e broccoli', [600, 44, 68, 15], 30, ['fish'],
    [i('cod fillet', 200, 'g', 'Meat & Fish'), i('sweet potato', 300, 'g', 'Produce'), i('broccoli', 150, 'g', 'Produce'), OIL(), i('lemon', 0.5, 'pcs', 'Produce')],
    ['Cuoci la patata dolce a spicchi in forno a 200 °C per 25 minuti.', 'Aggiungi il merluzzo con il limone negli ultimi 12 minuti.', 'Cuoci i broccoli al vapore.']),
  r('d-frittata', 'dinner', 'Frittata di verdure con patate', [710, 37, 55, 38], 25, ['egg', 'dairy'],
    [i('eggs', 4, 'pcs', 'Dairy & Eggs'), i('potatoes', 250, 'g', 'Produce'), i('courgette', 1, 'pcs', 'Produce'), i('onion', 0.5, 'pcs', 'Produce'), i('parmesan', 15, 'g', 'Dairy & Eggs'), OIL()],
    ['Cuoci patate a fettine, zucchina e cipolla in padella per 12 minuti.', 'Versa le uova sbattute con il parmigiano.', 'Cuoci coperto a fuoco basso per 8 minuti.']),
  r('d-curry', 'dinner', 'Curry di ceci e tofu con riso', [830, 40, 95, 30], 25, [],
    [i('tofu', 150, 'g', 'Other'), i('chickpeas', 120, 'g', 'Tins & Jars'), i('chopped tomatoes (tin)', 0.5, 'pcs', 'Tins & Jars'), i('spinach', 60, 'g', 'Produce'), i('basmati rice', 70, 'g', 'Grains & Pasta'), i('onion', 0.5, 'pcs', 'Produce'), i('ginger', 10, 'g', 'Produce'), OIL()],
    ['Soffriggi cipolla e zenzero nell’olio.', 'Aggiungi tofu a cubetti, ceci e pomodoro; cuoci 15 minuti.', 'Unisci gli spinaci e servi con il riso.']),
  r('d-lentil-pasta', 'dinner', 'Pasta integrale al ragù di lenticchie', [725, 28, 100, 18], 30, ['gluten'],
    [i('wholewheat pasta', 90, 'g', 'Grains & Pasta'), i('lentils', 60, 'g', 'Grains & Pasta'), i('chopped tomatoes (tin)', 0.5, 'pcs', 'Tins & Jars'), i('onion', 0.5, 'pcs', 'Produce'), i('carrot', 1, 'pcs', 'Produce'), OIL()],
    ['Soffriggi cipolla e carota tritate.', 'Aggiungi lenticchie, pomodoro e un bicchiere d’acqua; cuoci 25 minuti.', 'Condisci la pasta con il ragù.']),
];

/** Ordine di preferenza per fascia (varietà di fonti proteiche). */
const ORDER: Record<Meal['slot'], string[]> = {
  breakfast: ['b-porridge', 'b-eggs', 'b-skyr', 'b-tofu', 'b-soy-porridge', 'b-soy-yogurt'],
  lunch: ['l-chicken-bowl', 'l-tuna-pasta', 'l-turkey-wrap', 'l-quinoa-feta', 'l-dal', 'l-quinoa-tofu'],
  snack: ['s-yogurt-walnuts', 's-shake', 's-cottage', 's-soy-yogurt', 's-hummus'],
  dinner: ['d-salmon', 'd-chilli', 'd-chicken-stirfry', 'd-cod', 'd-frittata', 'd-curry', 'd-lentil-pasta'],
};

/** Ingredienti proibiti dalle risposte (N8). */
export function forbiddenTags(a: Pick<Answers, 'diet' | 'avoid'>): Set<Tag> {
  const out = new Set<Tag>();
  if (a.diet !== 'omnivore') out.add('meat').add('fish');
  if (a.diet === 'vegan') out.add('dairy').add('egg');
  if (a.avoid.includes('lactose')) out.add('dairy');
  if (a.avoid.includes('gluten')) out.add('gluten');
  if (a.avoid.includes('nuts')) out.add('nuts');
  if (a.avoid.includes('fish')) out.add('fish');
  return out;
}

export function allowedRecipes(a: Pick<Answers, 'diet' | 'avoid'>, slot: Meal['slot']): Recipe[] {
  const bad = forbiddenTags(a);
  const byId = new Map(RECIPES.map((x) => [x.id, x]));
  return ORDER[slot].map((id) => byId.get(id)!).filter((x) => !x.tags.some((t) => bad.has(t)));
}

const roundQty = (q: number, unit: Ingredient['unit'], name: string): number => {
  if (unit === 'g' || unit === 'ml') return q >= 50 ? Math.round(q / 10) * 10 : Math.max(5, Math.round(q / 5) * 5);
  if (name === 'eggs') return Math.max(1, Math.round(q));
  return Math.max(0.25, Math.round(q * 2) / 2);
};

export function scaleMeal(m: Meal, f: number): Meal {
  if (Math.abs(f - 1) < 0.03) return m;
  return {
    ...m,
    kcal: Math.round(m.kcal * f),
    proteinG: Math.round(m.proteinG * f),
    carbsG: Math.round(m.carbsG * f),
    fatG: Math.round(m.fatG * f),
    ingredients: m.ingredients.map((x) => ({ ...x, qty: x.unit === 'tsp' || x.name === 'lemon' ? x.qty : roundQty(x.qty * f, x.unit, x.name) })),
  };
}

const kcalOf = (ms: Meal[]) => ms.reduce((s, m) => s + m.kcal, 0);

/** 4 giorni di pasti che rispettano i vincoli, con porzioni scalate sulle calorie del giorno. */
export function buildMealPlan(a: Pick<Answers, 'diet' | 'avoid'>, calories: number): { day: number; meals: Meal[] }[] {
  const pick = (slot: Meal['slot'], day: number, offset = 0) => {
    const list = allowedRecipes(a, slot);
    return list[(day + offset) % list.length].meal;
  };
  return [0, 1, 2, 3].map((d) => {
    let meals = [pick('breakfast', d), pick('lunch', d), pick('snack', d), pick('dinner', d)];
    if (calories / kcalOf(meals) > 1.35) {
      // secondo spuntino diverso dal primo, se possibile
      const snacks = allowedRecipes(a, 'snack');
      const second = snacks.length > 1 ? snacks[(d + 1) % snacks.length].meal : snacks[0].meal;
      meals = [meals[0], meals[1], meals[2], meals[3], second];
    }
    const f = Math.min(1.8, Math.max(0.6, calories / kcalOf(meals)));
    return { day: d + 1, meals: meals.map((m) => scaleMeal(m, f)) };
  });
}
