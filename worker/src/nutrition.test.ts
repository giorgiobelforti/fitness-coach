import { readFileSync } from 'node:fs';
// @ts-ignore -- node:sqlite has no types in the Workers type set; tests run on Node
import { DatabaseSync } from 'node:sqlite';
import { beforeAll, describe, expect, it } from 'vitest';
import { NutritionKb, cardLine, formatValue, ftsQuery, runNutritionTool, tagPhrase, type CardRow, type KbDb } from './nutrition';

const MIGRATIONS = ['0001_init.sql', '0002_card_sources_seq.sql'].map((f) => new URL(`../migrations/kb/${f}`, import.meta.url));

type Sqlite = { exec(sql: string): void; prepare(sql: string): { all(...params: unknown[]): unknown[] } };

function localKb(): { db: Sqlite; kb: KbDb } {
  const db: Sqlite = new DatabaseSync(':memory:');
  for (const file of MIGRATIONS) db.exec(readFileSync(file, 'utf8'));
  return { db, kb: { all: async <T>(sql: string, params: unknown[] = []) => db.prepare(sql).all(...params) as T[] } };
}

/** Invented example data: this only checks the plumbing, it is not nutrition content. */
function seed(db: Sqlite) {
  db.exec(`
    INSERT INTO nodes (id, parent_id, level, title, ord, priority) VALUES
      ('1', NULL, 1, 'Basics', 0, 1), ('1.01', '1', 2, 'Example nutrient', 1, 1), ('1.01.01', '1.01', 3, 'Topic', 2, 1),
      ('4', NULL, 1, 'Clinical', 3, 4), ('4.01', '4', 2, 'Example condition', 4, 4), ('4.01.01', '4.01', 3, 'Topic', 5, 4);
    INSERT INTO cards (id, slug, node_id, claim, detail, population, grade, cautions, red_flag, aliases, tags, status, claim_hash) VALUES
      (1, 'example-verified', '1.01.01', 'Example nutrient intake supports the example outcome.', 'Detail text.', 'healthy adults', 'moderate', NULL, 0, 'nutriente di esempio; apporto', 'nutrient:example goal:gain', 'V', 'h1'),
      (2, 'example-unverified', '1.01.01', 'A second example nutrient statement, not yet checked.', NULL, 'healthy adults', 'low', NULL, 0, NULL, 'nutrient:example', 'NV', 'h2'),
      (3, 'example-clinical-unverified', '4.01.01', 'Example nutrient limit in the example condition.', NULL, 'people with the example condition', 'high', 'Needs a clinician.', 1, NULL, 'cond:ckd nutrient:example', 'NV', 'h3'),
      (4, 'example-clinical-verified', '4.01.01', 'Verified example nutrient limit in the example condition.', NULL, 'people with the example condition', 'high', 'Needs a clinician.', 1, NULL, 'cond:ckd', 'V', 'h4'),
      (5, 'example-disputed', '1.01.01', 'A disputed example nutrient statement.', NULL, 'healthy adults', 'low', NULL, 0, NULL, 'nutrient:example goal:gain', 'disputed', 'h5');
    INSERT INTO card_values (card_id, name, low, high, unit, basis) VALUES (1, 'intake', 1, 2, 'g/kg/d', 'body weight');
    INSERT INTO sources (id, pmid, title, year, kind, org) VALUES (1, '1', 'Example source title', 2020, 'meta', NULL);
    INSERT INTO card_sources (card_id, source_id, seq, locator, quote) VALUES (1, 1, 0, 'abstract', 'an example quote with 1'), (1, 1, 1, 'abstract', 'and a second quote with 2');
    INSERT INTO pages (slug, node_id, title, summary, body, status) VALUES
      ('example-page', '1.01', 'Example page', 'How the example nutrient works.', 'Use {card:example-verified}; never {card:example-disputed}.', 'V'),
      ('draft-page', '1.01', 'Draft page', 'Not checked.', 'Example nutrient draft.', 'NV');
  `);
}

describe('pure helpers', () => {
  it('builds a safe FTS query', () => {
    expect(ftsQuery('Proteine "OR" caffè; DROP')).toBe('"proteine" OR "or" OR "caffe" OR "drop"');
    expect(ftsQuery(' ! ')).toBe('');
  });
  it('turns a tag into a phrase and rejects junk', () => {
    expect(tagPhrase('cond:ckd')).toBe('"cond ckd"');
    expect(tagPhrase('cond:eating-disorder')).toBe('"cond eating disorder"');
    expect(tagPhrase('nonsense')).toBeNull();
  });
  it('formats values and marks unverified and safety cards', () => {
    expect(formatValue({ low: 1, high: 2, unit: 'g', basis: null })).toBe('1–2 g');
    expect(formatValue({ low: null, high: 5, unit: 'g/d', basis: 'salt' })).toBe('≤5 g/d (salt)');
    const c = { slug: 's', claim: 'C.', grade: 'low', population: 'adults', status: 'NV', red_flag: 1 } as CardRow;
    expect(cardLine(c)).toBe('[s] C. | evidence: low | adults | UNVERIFIED | SAFETY');
  });
});

describe('NutritionKb on a local database', () => {
  let kb: NutritionKb;
  beforeAll(() => {
    const local = localKb();
    seed(local.db);
    kb = new NutritionKb(local.kb);
  });

  it('counts only cards the coach may see and lists their modules', async () => {
    const stats = await kb.stats();
    expect(stats.cards).toBe(3); // verified ×2 + unverified outside the clinical area
    expect(stats.modules).toEqual(['1.01 Example nutrient', '4.01 Example condition']);
  });

  it('search shows verified cards, marks unverified ones, hides disputed and unverified clinical ones', async () => {
    const out = await kb.search('example nutrient');
    expect(out).toContain('[example-verified]');
    expect(out).toContain('1–2 g/kg/d (body weight)');
    expect(out).toMatch(/\[example-unverified\].*UNVERIFIED/);
    expect(out).toContain('[example-clinical-verified]');
    expect(out).not.toContain('example-clinical-unverified');
    expect(out).not.toContain('example-disputed');
    expect(out).toContain('[[example-page]]');
    expect(out).not.toContain('draft-page');
  });

  it('search finds Italian aliases and respects the area filter', async () => {
    expect(await kb.search('nutriente di esempio')).toContain('[example-verified]');
    const clinical = await kb.search('example nutrient', '4');
    expect(clinical).toContain('example-clinical-verified');
    expect(clinical).not.toContain('[example-verified]');
    expect(await kb.search('zzzz')).toMatch(/^No results/);
  });

  it('reads full cards with sources and refuses hidden ones', async () => {
    const out = await kb.cards(['example-verified', 'example-disputed', "x'; DROP TABLE cards;--"]);
    expect(out).toContain('Source: Example source title (2020, meta; PMID 1)');
    expect(out).not.toContain('disputed');
    expect(await kb.cards(['example-disputed'])).toBe('Cards not found.');
  });

  it('resolves card references in a page and never shows a hidden card', async () => {
    const out = await kb.page('example-page');
    expect(out).toContain('Use 1–2 g/kg/d (body weight) [example-verified, evidence: moderate]');
    expect(out).toContain('never [not available]');
    expect(await kb.page('draft-page')).toBe('Page not found.');
  });

  it('picks cards by profile tags, safety first, within the budget', async () => {
    const out = await kb.forTags(['goal:gain', 'cond:ckd']);
    const lines = out.split('\n');
    expect(lines[0]).toContain('[example-clinical-verified]');
    expect(lines[0]).toContain('Cautions: Needs a clinician.');
    expect(out).toContain('[example-verified]');
    expect(out).not.toContain('example-clinical-unverified');
    expect(out).not.toContain('example-disputed');
    expect(await kb.forTags(['goal:cut'])).toBe('');
    expect(await kb.forTags([])).toBe('');
    expect((await kb.forTags(['goal:gain', 'cond:ckd'], 150)).split('\n')).toHaveLength(1);
  });

  it('tool runner never throws', async () => {
    expect((await runNutritionTool(kb, 'search_nutrition', { query: 'example' })).isError).toBe(false);
    expect((await runNutritionTool(kb, 'nope', {})).isError).toBe(true);
    const broken = new NutritionKb({ all: async () => { throw new Error('down'); } });
    const r = await runNutritionTool(broken, 'search_nutrition', { query: 'example' });
    expect(r.isError).toBe(true);
    expect(r.content).toContain('unavailable');
  });
});
