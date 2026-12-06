// Lingua dell'app: un oggetto di testi per lingua (oggi solo `it`) e la funzione `t()`.
// Per aggiungere l'inglese (lancio nel Regno Unito): creare `en.ts` con `export const en: Messages = { ... }`
// e i dati in `data-en.ts` (identità: il piano è già scritto in inglese), poi scegliere qui la lingua.
import { it, type Messages } from './it';
import { DATA_IT } from './data-it';

export type { Messages };

export const LOCALE = 'it-IT';
const messages: Messages = it;
const data: Record<string, string> = DATA_IT;

type Leaves<T, P extends string = ''> = {
  [K in keyof T & string]: T[K] extends string ? `${P}${K}` : Leaves<T[K], `${P}${K}.`>;
}[keyof T & string];

/** Chiave di un testo, es. `'today.title'`. */
export type Key = Leaves<Messages>;

const lookup = (key: string): string => {
  let cur: unknown = messages;
  for (const part of key.split('.')) cur = (cur as Record<string, unknown>)?.[part];
  return typeof cur === 'string' ? cur : key;
};

/** Testo dell'interfaccia. `{nome}` nel testo è sostituito con `params.nome` (i numeri in formato it-IT). */
export function t(key: Key, params?: Record<string, string | number>): string {
  const s = lookup(key);
  if (!params) return s;
  return s.replace(/\{(\w+)\}/g, (m, k: string) => (k in params ? (typeof params[k] === 'number' ? fmtNum(params[k] as number) : String(params[k])) : m));
}

/** Singolare o plurale: `tn(n, 'x.one', 'x.other')`; `{n}` è il numero. */
export function tn(n: number, one: Key, other: Key, params: Record<string, string | number> = {}): string {
  return t(n === 1 ? one : other, { n, ...params });
}

/** Numero in formato it-IT: 62.5 → "62,5". */
export function fmtNum(n: number, maxDecimals = 2): string {
  return n.toLocaleString(LOCALE, { maximumFractionDigits: maxDecimals });
}

/** Data breve: "dom 13 dic". */
export function fmtDate(d: Date): string {
  return d.toLocaleDateString(LOCALE, { weekday: 'short', day: 'numeric', month: 'short' }).replace(/,/g, '');
}

// ---- dati del piano -------------------------------------------------------------------------
// Il piano resta salvato com'è (in inglese per il piano di partenza e gli ingredienti, che servono
// per abbinare i prodotti del supermercato e le figure). La traduzione avviene solo in visualizzazione,
// così anche i piani già salvati sul telefono appaiono in italiano, senza migrazioni.

const norm = (s: string) => s.trim().replace(/[’`]/g, "'").replace(/\s+/g, ' ').toLowerCase();
const DATA = new Map(Object.entries(data).map(([k, v]) => [norm(k), v]));

const REPS_RULES: [RegExp, string][] = [
  [/\beach side\b/gi, 'per lato'],
  [/\beach leg\b/gi, 'per gamba'],
  [/\beach arm\b/gi, 'per braccio'],
  [/\beach\b/gi, 'per lato'],
  [/\bslow reps?\b/gi, 'ripetizioni lente'],
  [/\breps?\b/gi, 'ripetizioni'],
  [/\brounds?\b/gi, 'giri'],
];

/** Traduce un testo del piano (nome di esercizio, pasto, ingrediente, consiglio…). Se non è noto lo lascia com'è. */
export function td(s: string | null | undefined): string {
  if (!s) return s ?? '';
  const hit = DATA.get(norm(s));
  if (hit) return hit;
  // Ingredienti al plurale/singolare ("bananas" → "banana") e varianti con maiuscola.
  const sing = DATA.get(norm(s).replace(/(e?s)$/, ''));
  if (sing && /^[a-z ()]+$/i.test(s)) return sing;
  return s;
}

/** Ripetizioni del piano: "8 each side" → "8 per lato", "8 slow reps" → "8 ripetizioni lente". */
export function tdReps(reps: string): string {
  if (!reps || reps === '-') return reps;
  const hit = DATA.get(norm(reps));
  if (hit) return hit;
  return REPS_RULES.reduce((acc, [re, to]) => acc.replace(re, to), reps).replace(/\s+/g, ' ').trim();
}

/** Bersaglio di una serie con "ripetizioni" solo se manca: "8-10" → "8-10 ripetizioni", "8 per lato" resta. */
export function repsTarget(reps: string): string {
  const r = tdReps(reps);
  return /^[\d\s\-–+]+$/.test(r) ? `${r} ${t('workout.repsWord')}` : r;
}
