// Typical Waitrose (UK) products and pack sizes for common ingredients.
//
// waitrose.com blocks automated access, so these are the usual pack sizes of the
// Essential Waitrose / Waitrose ranges as best known — they are marked approximate
// and can be corrected in the app (Shop → tap the pack size). Corrections are kept.

export type PackUnit = 'g' | 'ml' | 'pcs';

export interface StoreProduct {
  /** canonical ingredient name the coach should use */
  key: string;
  aliases: string[];
  product: string;
  /** available pack sizes, in `unit` */
  sizes: number[];
  unit: PackUnit;
  /** grams per piece, to convert between g and pcs (e.g. one avocado ≈ 170 g) */
  pcsWeight?: number;
  /** loose items are sold by the piece */
  loose?: boolean;
  /** not normally sold at Waitrose */
  notSold?: string;
}

export const WAITROSE_CHECKED = 'approx · typical Waitrose packs (Dec 2026)';

const P = (
  key: string,
  product: string,
  sizes: number[],
  unit: PackUnit,
  aliases: string[] = [],
  extra: Partial<StoreProduct> = {},
): StoreProduct => ({ key, product, sizes, unit, aliases, ...extra });

export const WAITROSE: StoreProduct[] = [
  // ---- Meat & fish ----
  P('lean beef mince', 'Essential Waitrose British Beef Mince 5% Fat', [500], 'g', ['beef mince', 'lean beef mince', 'mince', 'steak mince', 'ground beef']),
  P('chicken breast', 'Essential Waitrose British Chicken Breast Fillets', [300, 650, 1000], 'g', ['chicken breast', 'chicken breasts', 'chicken breast fillets']),
  P('chicken thighs (boneless)', 'Essential Waitrose British Chicken Thigh Fillets', [500], 'g', ['chicken thigh', 'chicken thighs', 'chicken thigh fillets', 'boneless chicken thighs']),
  P('turkey breast mince', 'Waitrose British Turkey Breast Mince 2% Fat', [500], 'g', ['turkey mince']),
  P('turkey slices', 'Waitrose Cooked British Turkey Breast Slices', [120], 'g', ['turkey slices', 'sliced turkey', 'turkey breast slices', 'wafer thin turkey']),
  P('salmon fillet', 'Essential Waitrose Scottish Salmon Fillets (2)', [240, 480], 'g', ['salmon', 'salmon fillet', 'salmon fillets']),
  P('cod fillet', 'Essential Waitrose Skinless Cod Fillets (2)', [260], 'g', ['cod', 'cod fillet', 'cod fillets', 'white fish']),
  P('prawns', 'Essential Waitrose Cooked & Peeled King Prawns', [150, 300], 'g', ['prawns', 'king prawns', 'shrimp']),
  P('lean pork mince', 'Essential Waitrose British Pork Mince 5% Fat', [500], 'g', ['pork mince']),
  P('beef steak', 'Essential Waitrose British Beef Sirloin Steak', [227], 'g', ['steak', 'sirloin']),
  P('bacon medallions', 'Waitrose Unsmoked Bacon Medallions', [180], 'g', ['bacon']),

  // ---- Dairy & eggs ----
  P('eggs', 'Essential Waitrose Free Range Large Eggs', [6, 12], 'pcs', ['egg', 'eggs', 'free range eggs'], { pcsWeight: 60 }),
  P('milk', 'Essential Waitrose British Semi-Skimmed Milk', [568, 1136, 2272], 'ml', ['milk', 'semi-skimmed milk', 'skimmed milk', 'whole milk']),
  P('greek yogurt', 'Essential Waitrose Greek Style Natural Yogurt 0% Fat', [500], 'g', ['greek yogurt', 'greek yoghurt', 'greek style yogurt', 'natural yogurt']),
  P('skyr', 'Arla Skyr Natural Icelandic Style Yogurt', [450], 'g', ['skyr']),
  P('cottage cheese', 'Essential Waitrose Cottage Cheese', [300], 'g', ['cottage cheese']),
  P('feta', 'Essential Waitrose Greek Feta', [200], 'g', ['feta', 'feta cheese']),
  P('mozzarella', 'Essential Waitrose Mozzarella', [125], 'g', ['mozzarella']),
  P('cheddar', 'Essential Waitrose Mature Cheddar', [350], 'g', ['cheddar', 'cheese']),
  P('butter', 'Essential Waitrose Salted Butter', [250], 'g', ['butter']),
  P('hummus', 'Essential Waitrose Houmous', [200], 'g', ['hummus', 'houmous']),
  P('quark', 'Golden Acre Quark', [250], 'g', ['quark']),

  // ---- Bakery ----
  P('sourdough bread', 'Waitrose Sourdough Bloomer (≈10 slices)', [10], 'pcs', ['sourdough', 'sourdough bread', 'bread', 'wholemeal bread'], { pcsWeight: 40 }),
  P('wholewheat tortilla', 'Essential Waitrose Wholemeal Tortilla Wraps (8)', [8], 'pcs', ['tortilla', 'wholewheat tortilla', 'wholemeal tortilla', 'wraps', 'tortilla wraps']),
  P('bagels', 'Waitrose Plain Bagels (4)', [4], 'pcs', ['bagel', 'bagels']),

  // ---- Grains & pasta ----
  P('rolled oats', 'Essential Waitrose Porridge Oats', [1000], 'g', ['oats', 'rolled oats', 'porridge oats']),
  P('basmati rice', 'Essential Waitrose Basmati Rice', [500, 1000], 'g', ['rice', 'basmati', 'basmati rice', 'white rice']),
  P('brown rice', 'Essential Waitrose Brown Rice', [500], 'g', ['brown rice']),
  P('wholewheat pasta', 'Essential Waitrose Wholewheat Fusilli', [500], 'g', ['pasta', 'wholewheat pasta', 'wholemeal pasta', 'penne', 'fusilli', 'spaghetti']),
  P('quinoa', 'Waitrose Quinoa', [300], 'g', ['quinoa']),
  P('egg noodles', 'Essential Waitrose Medium Egg Noodles', [250], 'g', ['egg noodles', 'noodles']),
  P('granola', 'Essential Waitrose Granola', [500], 'g', ['granola']),
  P('rice cakes', 'Kallo Lightly Salted Rice Cakes (≈20)', [20], 'pcs', ['rice cakes', 'rice cake'], { pcsWeight: 7 }),
  P('couscous', 'Essential Waitrose Couscous', [500], 'g', ['couscous']),

  // ---- Produce ----
  P('blueberries', 'Essential Waitrose Blueberries', [150, 300], 'g', ['blueberries', 'berries']),
  P('strawberries', 'Essential Waitrose Strawberries', [400], 'g', ['strawberries']),
  P('banana', 'Waitrose Bananas (loose)', [1], 'pcs', ['banana', 'bananas'], { loose: true, pcsWeight: 120 }),
  P('apple', 'Waitrose Gala Apples (loose)', [1], 'pcs', ['apple', 'apples'], { loose: true, pcsWeight: 150 }),
  P('avocado', 'Waitrose Ripe & Ready Avocado (loose)', [1], 'pcs', ['avocado', 'avocados'], { loose: true, pcsWeight: 170 }),
  P('lemon', 'Waitrose Lemon (loose)', [1], 'pcs', ['lemon', 'lemons'], { loose: true }),
  P('lime', 'Waitrose Lime (loose)', [1], 'pcs', ['lime', 'limes'], { loose: true }),
  P('bell pepper', 'Waitrose Peppers (loose)', [1, 3], 'pcs', ['pepper', 'peppers', 'bell pepper', 'red pepper'], { loose: true, pcsWeight: 160 }),
  P('courgette', 'Waitrose Courgette (loose)', [1], 'pcs', ['courgette', 'zucchini'], { loose: true, pcsWeight: 220 }),
  P('onion', 'Waitrose Brown Onion (loose)', [1], 'pcs', ['onion', 'onions', 'brown onion', 'red onion'], { loose: true, pcsWeight: 150 }),
  P('garlic', 'Waitrose Garlic Bulb (≈10 cloves)', [10], 'pcs', ['garlic', 'garlic clove', 'garlic cloves']),
  P('ginger', 'Waitrose Root Ginger (loose)', [50], 'g', ['ginger', 'fresh ginger']),
  P('cucumber', 'Waitrose Cucumber (whole)', [1], 'pcs', ['cucumber'], { pcsWeight: 350 }),
  P('cherry tomatoes', 'Essential Waitrose Cherry Tomatoes', [250], 'g', ['cherry tomatoes', 'tomatoes', 'tomato']),
  P('spinach', 'Essential Waitrose Baby Leaf Spinach', [200], 'g', ['spinach', 'baby spinach']),
  P('mixed salad', 'Essential Waitrose Mixed Leaf Salad', [120], 'g', ['salad', 'mixed leaves', 'salad leaves', 'rocket']),
  P('green beans', 'Essential Waitrose Fine Green Beans', [220], 'g', ['green beans', 'fine beans']),
  P('broccoli', 'Waitrose Broccoli (head ≈350 g)', [350], 'g', ['broccoli', 'tenderstem']),
  P('potatoes', 'Essential Waitrose Baby Potatoes', [1000], 'g', ['potato', 'potatoes', 'baby potatoes', 'new potatoes']),
  P('sweet potato', 'Waitrose Sweet Potato (loose ≈300 g)', [300, 1000], 'g', ['sweet potato', 'sweet potatoes']),
  P('carrots', 'Essential Waitrose Carrots', [1000], 'g', ['carrot', 'carrots']),
  P('mushrooms', 'Essential Waitrose Closed Cup Mushrooms', [250], 'g', ['mushroom', 'mushrooms']),
  P('frozen peas', 'Essential Waitrose Garden Peas (frozen)', [1000], 'g', ['peas', 'frozen peas']),
  P('frozen berries', 'Essential Waitrose Frozen Mixed Berries', [500], 'g', ['frozen berries', 'mixed berries']),

  // ---- Tins & jars ----
  P('chopped tomatoes (tin)', 'Essential Waitrose Chopped Tomatoes 400 g', [1], 'pcs', ['chopped tomatoes', 'tinned tomatoes', 'canned tomatoes']),
  P('kidney beans (tin)', 'Essential Waitrose Red Kidney Beans 400 g', [1], 'pcs', ['kidney beans']),
  P('chickpeas (tin)', 'Essential Waitrose Chickpeas 400 g', [1], 'pcs', ['chickpeas']),
  P('black beans (tin)', 'Waitrose Black Beans 400 g', [1], 'pcs', ['black beans']),
  P('sweetcorn (tin)', 'Essential Waitrose Sweetcorn 198 g', [1], 'pcs', ['sweetcorn', 'corn']),
  P('tuna (tin)', 'Essential Waitrose Tuna Chunks in Spring Water 145 g', [1, 4], 'pcs', ['tuna', 'tinned tuna']),
  P('peanut butter', 'Essential Waitrose Smooth Peanut Butter', [340], 'g', ['peanut butter']),

  // ---- Nuts & seeds ----
  P('walnuts', 'Essential Waitrose Walnut Halves', [150], 'g', ['walnuts', 'walnut']),
  P('almonds', 'Essential Waitrose Whole Almonds', [200], 'g', ['almonds', 'almond']),
  P('chia seeds', 'Waitrose Chia Seeds', [250], 'g', ['chia', 'chia seeds']),
  P('mixed seeds', 'Waitrose Mixed Seeds', [200], 'g', ['seeds', 'mixed seeds', 'pumpkin seeds']),

  // ---- Condiments & spices (pantry: one pack lasts many shops) ----
  P('olive oil', 'Essential Waitrose Extra Virgin Olive Oil', [500], 'ml', ['olive oil', 'oil', 'extra virgin olive oil']),
  P('honey', 'Essential Waitrose Clear Honey', [340], 'g', ['honey']),
  P('maple syrup', 'Waitrose Maple Syrup', [250], 'ml', ['maple syrup']),
  P('soy sauce', 'Kikkoman Soy Sauce', [150], 'ml', ['soy sauce', 'soy']),
  P('paprika', 'Cooks’ Ingredients Paprika', [42], 'g', ['paprika', 'smoked paprika']),
  P('chilli powder', 'Cooks’ Ingredients Chilli Powder', [40], 'g', ['chilli powder', 'chili powder']),
  P('cumin', 'Cooks’ Ingredients Ground Cumin', [36], 'g', ['cumin']),

  // ---- Other ----
  P('whey protein', 'Whey protein powder', [1000], 'g', ['whey', 'whey protein', 'protein powder'], {
    notSold: 'Not usually stocked at Waitrose – buy online (e.g. 1 kg bag)',
  }),
];
