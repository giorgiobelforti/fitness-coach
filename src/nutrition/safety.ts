// Health guard-rails for nutrition. These are protections, NOT therapy:
// they only restrict what the app computes and tell the coach when to defer
// to a doctor/dietitian. Conservative on purpose.

import type { TargetRules } from './targets';

export const CONDITIONS = [
  'diabetes',
  'kidney_disease',
  'hypertension',
  'dyslipidemia',
  'celiac',
  'ibd_ibs',
  'pregnancy',
  'breastfeeding',
] as const;
export type Condition = (typeof CONDITIONS)[number];

export interface HealthProfile {
  /** Free text, one food per entry (e.g. "peanuts", "latte"). */
  allergies: string[];
  intolerances: string[];
  conditions: Condition[];
  /** Free text. */
  medications: string[];
  /** Under 18. */
  minor: boolean;
  eatingDisorderHistory: boolean;
}

export function emptyHealthProfile(): HealthProfile {
  return { allergies: [], intolerances: [], conditions: [], medications: [], minor: false, eatingDisorderHistory: false };
}

const cleanList = (x: unknown): string[] =>
  Array.isArray(x) ? [...new Set(x.filter((v): v is string => typeof v === 'string').map((v) => v.trim()).filter(Boolean))] : [];

/** Tolerant parser for saved/imported data: unknown or malformed fields fall back to "nothing declared". */
export function normalizeHealthProfile(x: unknown): HealthProfile {
  const o = (x && typeof x === 'object' ? x : {}) as Record<string, unknown>;
  return {
    allergies: cleanList(o.allergies),
    intolerances: cleanList(o.intolerances),
    conditions: cleanList(o.conditions).filter((c): c is Condition => (CONDITIONS as readonly string[]).includes(c)),
    medications: cleanList(o.medications),
    minor: o.minor === true,
    eatingDisorderHistory: o.eatingDisorderHistory === true,
  };
}

export function isEmptyHealthProfile(p: HealthProfile): boolean {
  return !p.allergies.length && !p.intolerances.length && !p.conditions.length && !p.medications.length && !p.minor && !p.eatingDisorderHistory;
}

/** Tunable limits of the safety rules, kept together like NUTRITION_CONSTANTS. */
export const SAFETY_CONSTANTS = {
  /** Kidney disease: do not raise protein above this without the doctor's indication (g/kg). */
  kidneyProteinMaxGPerKg: 0.8,
} as const;

export interface HealthRules extends TargetRules {
  noDeficit: boolean;
  proteinMaxGPerKg: number | null;
  /**
   * The adult maintenance formulas do not describe this person (pregnancy,
   * breastfeeding, under 18): computed energy must not be imposed as a target.
   */
  targetsUnreliable: boolean;
}

export interface HealthAssessment {
  rules: HealthRules;
  /** Foods to keep out of the meal plan (allergies, intolerances, gluten for celiac disease). */
  avoid: string[];
  /** English lines for the coach prompt ("talk to your doctor/dietitian" notices and hard rules). */
  warnings: string[];
}

const GLUTEN_TERMS = ['gluten'];

/** Pure: restrictive rules + coach notices derived from the health profile. */
export function assessHealth(profile: HealthProfile | undefined | null): HealthAssessment {
  const p = normalizeHealthProfile(profile);
  const has = (c: Condition) => p.conditions.includes(c);
  const rules: HealthRules = { noDeficit: false, proteinMaxGPerKg: null, targetsUnreliable: false };
  const warnings: string[] = [];
  const avoid = [...p.allergies, ...p.intolerances];

  if (p.allergies.length) warnings.push(`ALLERGIES (never include, also as hidden ingredients or traces): ${p.allergies.join(', ')}.`);
  if (p.intolerances.length) warnings.push(`Intolerances (avoid in meals): ${p.intolerances.join(', ')}.`);

  if (has('pregnancy') || has('breastfeeding')) {
    rules.noDeficit = true;
    rules.targetsUnreliable = true;
    warnings.push(
      `${has('pregnancy') ? 'Pregnant' : 'Breastfeeding'}: no calorie deficit or weight-loss dieting; energy and nutrient needs are higher than the standard formulas and must be set by the doctor/midwife/dietitian. Follow pregnancy food-safety advice and refer supplement questions to them.`,
    );
  }
  if (p.minor) {
    rules.noDeficit = true;
    rules.targetsUnreliable = true;
    warnings.push('Under 18: no calorie deficit, no calorie/macro targets from adult formulas, no weight-loss talk; any diet change goes through a parent/guardian and the paediatrician or dietitian.');
  }
  if (p.eatingDisorderHistory) {
    rules.noDeficit = true;
    warnings.push(
      'History of an eating disorder: no calorie deficit, no fasting or food-group elimination, do not push calorie counting or weigh-ins; talk about regular meals and performance. Nutrition changes should be agreed with their doctor/therapist/dietitian; if warning signs appear, encourage contacting them.',
    );
  }
  if (has('kidney_disease')) {
    rules.proteinMaxGPerKg = SAFETY_CONSTANTS.kidneyProteinMaxGPerKg;
    warnings.push(
      `Kidney disease: do not raise protein above ${SAFETY_CONSTANTS.kidneyProteinMaxGPerKg} g/kg and do not suggest protein supplements, creatine or potassium/phosphorus-rich changes unless the nephrologist/dietitian indicated them. Protein, sodium, potassium, phosphorus and fluids are decided by the clinician.`,
    );
  }
  if (has('diabetes')) {
    warnings.push(
      'Diabetes: do not change carbohydrate amounts/timing, start a deficit, fast or go low-carb without the diabetes team, especially with insulin or other glucose-lowering drugs (hypoglycaemia risk). Keep carbohydrates consistent and spread over meals.',
    );
  }
  if (has('hypertension')) warnings.push('Hypertension: keep meals low in salt and processed foods; medication and salt substitutes are the doctor\'s decision.');
  if (has('dyslipidemia')) warnings.push('Dyslipidemia: prefer unsaturated fats, fibre, fish and legumes; limit saturated fat. Lipid treatment targets are the doctor\'s decision.');
  if (has('celiac')) {
    avoid.push(...GLUTEN_TERMS);
    warnings.push('Celiac disease: strictly gluten-free (no wheat, barley, rye, spelt, regular oats; beware cross-contamination). Only certified gluten-free grains/oats.');
  }
  if (has('ibd_ibs')) warnings.push('IBD/IBS: do not prescribe elimination diets (e.g. low-FODMAP) or changes during a flare; respect the foods the user says they tolerate and refer to the gastroenterologist/dietitian.');
  if (p.medications.length) {
    warnings.push(`Takes medication (${p.medications.join(', ')}): do not advise on doses; before big diet changes or supplements, ask them to check food/supplement interactions with their doctor or pharmacist.`);
  }
  if (p.conditions.length || p.minor || p.eatingDisorderHistory) {
    warnings.push('For the points above give general healthy-eating guidance only (no diagnosis, no therapeutic diet) and tell the user to confirm the plan with their doctor or dietitian.');
  }
  const seen = new Set<string>();
  const unique = avoid.map((a) => a.trim()).filter((a) => a && !seen.has(a.toLowerCase()) && !!seen.add(a.toLowerCase()));
  return { rules, avoid: unique, warnings };
}

// ---- allergen matching -----------------------------------------------------

/** lowercase, no accents, letters/digits only, naive singular ("eggs" -> "egg", "tomatoes" -> "tomato"). */
export function normalizeFoodText(s: string): string {
  return s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim()
    .split(' ')
    .filter(Boolean)
    .map((w) => (w.length > 4 && w.endsWith('oes') ? w.slice(0, -2) : w.length > 3 && w.endsWith('s') && !w.endsWith('ss') ? w.slice(0, -1) : w))
    .join(' ');
}

/**
 * Common allergen families: what the user may type (English or Italian) and the
 * ingredient words that belong to it. Deliberately small and simple – it backs up
 * the coach, it does not replace reading labels. `except` lists look-alikes;
 * `clearedBy` marks the whole ingredient as safe (e.g. "gluten-free pasta").
 */
export const ALLERGEN_GROUPS: { aliases: string[]; terms: string[]; except?: string[]; clearedBy?: string[] }[] = [
  {
    aliases: ['milk', 'dairy', 'lactose', 'latte', 'latticini', 'lattosio'],
    terms: ['milk', 'yogurt', 'yoghurt', 'cheese', 'butter', 'cream', 'whey', 'casein', 'mozzarella', 'parmesan', 'ricotta', 'feta', 'halloumi', 'skyr', 'kefir', 'quark', 'ghee', 'custard'],
    except: ['peanut butter', 'almond butter', 'cashew butter', 'nut butter', 'cocoa butter', 'coconut milk', 'coconut cream', 'coconut yogurt', 'almond milk', 'oat milk', 'soy milk', 'soya milk', 'rice milk', 'butter bean', 'cream of tartar'],
  },
  { aliases: ['egg', 'eggs', 'uovo', 'uova'], terms: ['egg', 'mayonnaise', 'meringue'], except: ['eggplant'] },
  { aliases: ['peanut', 'peanuts', 'arachide', 'arachidi'], terms: ['peanut', 'satay'] },
  {
    aliases: ['nuts', 'tree nuts', 'nut', 'frutta a guscio', 'frutta secca', 'noci'],
    terms: ['nut', 'almond', 'walnut', 'hazelnut', 'cashew', 'pistachio', 'pecan', 'macadamia', 'praline', 'marzipan', 'pesto'],
    except: ['coconut', 'nutmeg', 'butternut', 'peanut', 'water chestnut'],
  },
  {
    aliases: ['gluten', 'wheat', 'glutine', 'grano', 'frumento'],
    terms: ['gluten', 'wheat', 'barley', 'rye', 'spelt', 'farro', 'semolina', 'couscous', 'bulgur', 'seitan', 'bread', 'pasta', 'spaghetti', 'penne', 'noodle', 'flour', 'tortilla', 'wrap', 'bagel', 'pitta', 'pita', 'cracker', 'breadcrumb', 'oat', 'granola', 'muesli', 'soy sauce'],
    clearedBy: ['gluten free', 'gf'],
    except: ['rice noodle', 'rice flour', 'corn tortilla', 'buckwheat', 'almond flour', 'chickpea flour', 'tamari'],
  },
  { aliases: ['fish', 'pesce'], terms: ['fish', 'salmon', 'tuna', 'cod', 'haddock', 'mackerel', 'sardine', 'anchovy', 'trout', 'sea bass', 'seabass', 'sea bream', 'hake', 'pollock', 'tilapia', 'worcestershire'], except: ['shellfish'] },
  {
    aliases: ['shellfish', 'crustaceans', 'molluscs', 'seafood', 'crostacei', 'molluschi', 'frutti di mare'],
    terms: ['shellfish', 'prawn', 'shrimp', 'crab', 'lobster', 'langoustine', 'mussel', 'clam', 'oyster', 'scallop', 'squid', 'calamari', 'octopus'],
  },
  { aliases: ['soy', 'soya', 'soia'], terms: ['soy', 'soya', 'tofu', 'tempeh', 'edamame', 'miso', 'tamari'] },
  { aliases: ['sesame', 'sesamo'], terms: ['sesame', 'tahini', 'hummus', 'houmous'] },
  { aliases: ['celery', 'sedano'], terms: ['celery', 'celeriac'] },
  { aliases: ['mustard', 'senape'], terms: ['mustard'] },
  { aliases: ['lupin', 'lupini'], terms: ['lupin'] },
];

const containsWords = (haystack: string, needle: string) => needle !== '' && ` ${haystack} `.includes(` ${needle} `);

/**
 * Does this ingredient name contain the declared allergen?
 * Normalised word match on the allergen itself, plus the family it belongs to.
 */
export function ingredientMatchesAllergen(ingredient: string, allergen: string): boolean {
  const ing = normalizeFoodText(ingredient);
  const al = normalizeFoodText(allergen);
  if (!ing || !al) return false;
  for (const g of ALLERGEN_GROUPS) {
    if (!g.aliases.some((a) => normalizeFoodText(a) === al)) continue;
    if ((g.clearedBy ?? []).some((c) => containsWords(ing, c))) return false;
    let rest = ing;
    for (const ex of g.except ?? []) rest = ` ${rest} `.split(` ${normalizeFoodText(ex)} `).join(' | ').trim();
    if (containsWords(rest, al) || g.terms.some((t) => containsWords(rest, normalizeFoodText(t)))) return true;
    // compound words such as "buttermilk" / "wholewheat" / "flatbread" (4+ letter terms only: "oat" would match "goat")
    return rest.split(' ').some((w) => g.terms.some((t) => !t.includes(' ') && t.length >= 4 && w.endsWith(t)));
  }
  return containsWords(ing, al);
}
