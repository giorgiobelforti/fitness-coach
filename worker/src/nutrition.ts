// Evidence-based nutrition knowledge base (Cloudflare D1, see docs/knowledge/divisione-nutrizione/00-metodo.md).
// Read-only access for the coach: compact search, full cards, wiki pages, and cards picked by profile tags.
// Everything here is pure or goes through the tiny `KbDb` interface, so it runs in tests on a local SQLite.

/** Minimal database interface: one statement with positional parameters, returns rows. */
export interface KbDb {
  all<T = Record<string, unknown>>(sql: string, params?: unknown[]): Promise<T[]>;
}

/** Adapter for a D1 binding. */
export function d1Kb(db: D1Database): KbDb {
  return {
    async all<T>(sql: string, params: unknown[] = []) {
      const res = await db
        .prepare(sql)
        .bind(...params)
        .all<T>();
      return res.results ?? [];
    },
  };
}

export interface CardRow {
  id: number;
  slug: string;
  node_id: string;
  claim: string;
  detail: string | null;
  population: string;
  grade: string;
  cautions: string | null;
  red_flag: number;
  tags: string | null;
  status: string;
}
interface ValueRow {
  card_id: number;
  name: string;
  low: number | null;
  high: number | null;
  unit: string;
  basis: string | null;
}
interface SourceRow {
  card_id: number;
  pmid: string | null;
  doi: string | null;
  url: string | null;
  title: string;
  year: number | null;
  kind: string | null;
  org: string | null;
}

export const SEARCH_LIMIT = 6;
export const CARDS_LIMIT = 3;
/** Rough budget for the cards injected in the plan-building request (characters, ~4 per token). */
export const PLAN_CARDS_CHARS = 6000;
const CLINICAL_AREA = '4';

/**
 * Which cards the coach may see: verified ones, plus unverified ones (marked) outside the clinical area.
 * Disputed and retired cards never reach the coach.
 */
const VISIBLE = `(c.status = 'V' OR (c.status = 'NV' AND c.node_id NOT LIKE '${CLINICAL_AREA}.%'))`;

export function normalize(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
}

/** Safe FTS5 query: every term quoted, joined with OR. Empty string when there is nothing to search. */
export function ftsQuery(text: string): string {
  const terms = [...new Set(normalize(text).split(' ').filter((t) => t.length > 1))].slice(0, 12);
  return terms.map((t) => `"${t}"`).join(' OR ');
}

/** FTS5 phrase for one tag ("cond:ckd" is indexed as the tokens "cond" "ckd"). */
export function tagPhrase(tag: string): string | null {
  const t = normalize(tag);
  return /^[a-z]+ [a-z0-9 ]+$/.test(t) ? `"${t}"` : null;
}

export function formatValue(v: Pick<ValueRow, 'low' | 'high' | 'unit' | 'basis'>): string {
  const range =
    v.low != null && v.high != null ? (v.low === v.high ? `${v.low}` : `${v.low}–${v.high}`) : v.low != null ? `≥${v.low}` : `≤${v.high}`;
  return `${range} ${v.unit}${v.basis ? ` (${v.basis})` : ''}`;
}

export function cardLine(c: CardRow, values: ValueRow[] = []): string {
  const parts = [`[${c.slug}] ${c.claim}`];
  if (values.length) parts.push(values.map(formatValue).join('; '));
  parts.push(`evidence: ${c.grade}`, c.population);
  if (c.status !== 'V') parts.push('UNVERIFIED');
  if (c.red_flag) parts.push('SAFETY');
  return parts.join(' | ');
}

function sourceLine(s: SourceRow): string {
  const id = s.pmid ? `PMID ${s.pmid}` : s.doi ? `doi:${s.doi}` : (s.url ?? '');
  return `${s.org ? `${s.org}, ` : ''}${s.title} (${s.year ?? 'n.d.'}${s.kind ? `, ${s.kind}` : ''}; ${id})`;
}

export function formatCard(c: CardRow, values: ValueRow[], sources: SourceRow[]): string {
  const lines = [cardLine(c, values)];
  if (c.detail) lines.push(`  ${c.detail}`);
  if (c.cautions) lines.push(`  Cautions: ${c.cautions}`);
  for (const s of sources) lines.push(`  Source: ${sourceLine(s)}`);
  return lines.join('\n');
}

const placeholders = (n: number) => Array.from({ length: n }, () => '?').join(',');

function groupBy<T extends { card_id: number }>(rows: T[]): Map<number, T[]> {
  const map = new Map<number, T[]>();
  for (const r of rows) map.set(r.card_id, [...(map.get(r.card_id) ?? []), r]);
  return map;
}

export class NutritionKb {
  constructor(private db: KbDb) {}

  private async values(ids: number[]): Promise<Map<number, ValueRow[]>> {
    if (!ids.length) return new Map();
    return groupBy(await this.db.all<ValueRow>(`SELECT * FROM card_values WHERE card_id IN (${placeholders(ids.length)})`, ids));
  }

  /** How many cards the coach can use, and the module map for the prompt note. */
  async stats(): Promise<{ cards: number; modules: string[] }> {
    const [count] = await this.db.all<{ n: number }>(`SELECT COUNT(*) AS n FROM cards c WHERE ${VISIBLE}`);
    if (!count?.n) return { cards: 0, modules: [] };
    const modules = await this.db.all<{ id: string; title: string }>(
      `SELECT n.id, n.title FROM nodes n WHERE n.level = 2
         AND EXISTS (SELECT 1 FROM cards c WHERE c.node_id LIKE n.id || '.%' AND ${VISIBLE})
       ORDER BY n.ord`,
    );
    return { cards: count.n, modules: modules.map((m) => `${m.id} ${m.title}`) };
  }

  /** One line per card, then up to three wiki pages. */
  async search(query: string, area?: string, limit = SEARCH_LIMIT): Promise<string> {
    const match = ftsQuery(query);
    if (!match) return 'Empty query.';
    const areaLike = area && /^[1-9]$/.test(area) ? `${area}.%` : '%';
    const cards = await this.db.all<CardRow>(
      `SELECT c.* FROM cards_fts JOIN cards c ON c.id = cards_fts.rowid
       WHERE cards_fts MATCH ? AND ${VISIBLE} AND c.node_id LIKE ?
       ORDER BY bm25(cards_fts, 5.0, 1.0, 4.0, 2.0, 1.0) LIMIT ?`,
      [match, areaLike, Math.min(Math.max(limit, 1), SEARCH_LIMIT)],
    );
    const values = await this.values(cards.map((c) => c.id));
    const pages = await this.db.all<{ slug: string; title: string; summary: string }>(
      `SELECT p.slug, p.title, p.summary FROM pages_fts JOIN pages p ON p.id = pages_fts.rowid
       WHERE pages_fts MATCH ? AND p.status = 'V' ORDER BY bm25(pages_fts, 6.0, 3.0, 1.0) LIMIT 3`,
      [match],
    );
    const lines = cards.map((c) => cardLine(c, values.get(c.id)));
    for (const p of pages) lines.push(`[[${p.slug}]] ${p.title}: ${p.summary}`);
    return lines.length
      ? lines.join('\n')
      : 'No results in the nutrition knowledge base. Say that this point is not covered by verified sources yet, and answer cautiously.';
  }

  /** Full cards with cautions and sources. */
  async cards(slugs: string[]): Promise<string> {
    const wanted = [...new Set(slugs.filter((s) => /^[a-z0-9-]{1,80}$/.test(s)))].slice(0, CARDS_LIMIT);
    if (!wanted.length) return 'No valid card ids.';
    const cards = await this.db.all<CardRow>(`SELECT c.* FROM cards c WHERE c.slug IN (${placeholders(wanted.length)}) AND ${VISIBLE}`, wanted);
    if (!cards.length) return 'Cards not found.';
    const ids = cards.map((c) => c.id);
    const values = await this.values(ids);
    const sources = groupBy(
      await this.db.all<SourceRow>(
        `SELECT DISTINCT cs.card_id, s.pmid, s.doi, s.url, s.title, s.year, s.kind, s.org
         FROM card_sources cs JOIN sources s ON s.id = cs.source_id WHERE cs.card_id IN (${placeholders(ids.length)})`,
        ids,
      ),
    );
    return cards.map((c) => formatCard(c, values.get(c.id) ?? [], sources.get(c.id) ?? [])).join('\n\n');
  }

  /** A wiki page with every {card:slug} replaced by the card's current numbers. */
  async page(slug: string): Promise<string> {
    if (!/^[a-z0-9-]{1,80}$/.test(slug)) return 'Invalid page id.';
    const [page] = await this.db.all<{ title: string; summary: string; body: string }>(
      "SELECT title, summary, body FROM pages WHERE slug = ? AND status = 'V'",
      [slug],
    );
    if (!page) return 'Page not found.';
    const refs = [...new Set([...page.body.matchAll(/\{card:([a-z0-9-]+)\}/g)].map((m) => m[1]))];
    const cards = refs.length ? await this.db.all<CardRow>(`SELECT c.* FROM cards c WHERE c.slug IN (${placeholders(refs.length)}) AND ${VISIBLE}`, refs) : [];
    const values = await this.values(cards.map((c) => c.id));
    const bySlug = new Map(cards.map((c) => [c.slug, c]));
    const body = page.body.replace(/\{card:([a-z0-9-]+)\}/g, (_, s: string) => {
      const c = bySlug.get(s);
      if (!c) return '[not available]';
      const v = values.get(c.id);
      return `${v?.length ? v.map(formatValue).join('; ') : c.claim} [${s}, evidence: ${c.grade}${c.status === 'V' ? '' : ', UNVERIFIED'}]`;
    });
    return `# ${page.title}\n${page.summary}\n\n${body}`;
  }

  /** Cards for the plan builder, picked by profile tags (safety cards first), within a size budget. */
  async forTags(tags: string[], maxChars = PLAN_CARDS_CHARS): Promise<string> {
    const phrases = [...new Set(tags.map(tagPhrase).filter((p): p is string => !!p))].slice(0, 12);
    if (!phrases.length) return '';
    const cards = await this.db.all<CardRow>(
      `SELECT c.* FROM cards_fts JOIN cards c ON c.id = cards_fts.rowid
       WHERE cards_fts MATCH ? AND ${VISIBLE}
       ORDER BY c.red_flag DESC, CASE c.grade WHEN 'high' THEN 0 WHEN 'moderate' THEN 1 WHEN 'consensus' THEN 2 ELSE 3 END, c.id
       LIMIT 40`,
      [`tags : (${phrases.join(' OR ')})`],
    );
    const values = await this.values(cards.map((c) => c.id));
    const lines: string[] = [];
    let size = 0;
    for (const c of cards) {
      const line = cardLine(c, values.get(c.id)) + (c.cautions ? ` | Cautions: ${c.cautions}` : '');
      if (size + line.length > maxChars) break;
      lines.push(line);
      size += line.length + 1;
    }
    return lines.join('\n');
  }
}

export const NUTRITION_TOOLS = [
  {
    name: 'search_nutrition',
    description:
      'Search the evidence-based nutrition knowledge base (reference values, guidelines, position stands, meta-analyses; each card checked against its source). Use it before stating any nutrition number or recommendation: intakes, doses, limits, timing, supplements, diets, conditions. Query with concrete English or Italian words (nutrient, food, goal, condition). Returns one line per card: [id] claim | values | evidence grade | population.',
    input_schema: {
      type: 'object' as const,
      properties: {
        query: { type: 'string', description: 'Search words, e.g. "protein intake muscle gain" or "ferro assorbimento vitamina C"' },
        area: { type: 'string', enum: ['1', '2', '3', '4'], description: 'Optional: 1 basics and general health, 2 sport, 3 behaviour, 4 clinical' },
      },
      required: ['query'],
    },
  },
  {
    name: 'get_nutrition_cards',
    description: `Read up to ${CARDS_LIMIT} knowledge-base cards in full (detail, cautions, sources) by the ids returned from search_nutrition. Use it when you need the cautions or want to cite the source.`,
    input_schema: {
      type: 'object' as const,
      properties: { ids: { type: 'array', items: { type: 'string' }, description: 'Card ids, e.g. ["protein-supplementation-plateau-rt"]' } },
      required: ['ids'],
    },
  },
  {
    name: 'get_nutrition_page',
    description:
      'Read one synthesis page of the knowledge base (shown by search_nutrition as [[page-id]]). Use it for questions that need reasoning across several facts rather than one number.',
    input_schema: {
      type: 'object' as const,
      properties: { id: { type: 'string', description: 'Page id, e.g. "protein-and-hypertrophy"' } },
      required: ['id'],
    },
  },
];

export const NUTRITION_TOOL_NAMES = new Set(NUTRITION_TOOLS.map((t) => t.name));

/** Runs one of the nutrition tools. Never throws: a database error becomes an error result. */
export async function runNutritionTool(kb: NutritionKb, name: string, input: unknown): Promise<{ content: string; isError: boolean }> {
  const inp = (input ?? {}) as { query?: unknown; area?: unknown; ids?: unknown; id?: unknown };
  try {
    if (name === 'search_nutrition') return { content: await kb.search(String(inp.query ?? ''), typeof inp.area === 'string' ? inp.area : undefined), isError: false };
    if (name === 'get_nutrition_cards') return { content: await kb.cards(Array.isArray(inp.ids) ? inp.ids.map(String) : []), isError: false };
    if (name === 'get_nutrition_page') return { content: await kb.page(String(inp.id ?? '')), isError: false };
    return { content: `Error: unknown tool ${name}`, isError: true };
  } catch (e) {
    return { content: `Error: nutrition knowledge base unavailable (${e instanceof Error ? e.message : 'unknown'}). Answer cautiously and say the number is not verified.`, isError: true };
  }
}

export function nutritionPromptNote(stats: { cards: number; modules: string[] }): string {
  return `\n\nNutrition knowledge base: ${stats.cards} cards checked against primary sources (guidelines, reference values, position stands, meta-analyses). Covered modules: ${stats.modules.join('; ')}.
- Before giving any nutrition number or recommendation, call search_nutrition and use what it returns instead of your memory; when the user wants the reasoning or the source, read the card or page and cite it briefly (organisation or first author, year).
- Say how strong the evidence is when it is low, and for whom the number holds. Cards marked UNVERIFIED are provisional: say so. Cards marked SAFETY carry cautions you must respect.
- If the base has nothing on a point, say it is not covered by verified sources yet and answer cautiously. The app's computed targets and health rules still take precedence over anything retrieved.`;
}

/** Note appended to the plan-building request, which has no tools. */
export function planCardsNote(cards: string): string {
  return `\n\nVerified nutrition facts selected for this user's goal and health profile (knowledge base; SAFETY lines are binding, the app's computed targets and health rules still take precedence):\n${cards}`;
}
