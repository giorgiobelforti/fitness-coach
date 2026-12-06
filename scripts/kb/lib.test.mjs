// Prove delle funzioni pure: node --test scripts/kb/
import assert from 'node:assert/strict'
import { test } from 'node:test'
import { claimHash, formatValue, ftsQuery, pageRefs, parseCurriculum, quoteHasNumber, validateCard } from './lib.mjs'

const card = () => ({
  slug: 'example-card',
  node: '1.01.02',
  claim: 'An example claim that is long enough to be accepted by the validator.',
  population: 'healthy adults',
  grade: 'moderate',
  tags: ['nutrient:protein'],
  values: [{ name: 'intake', low: 1.6, high: 2.2, unit: 'g/kg/d' }],
  sources: [{ pmid: '123', title: 'A real looking title', quote: 'intakes of 1.6 to 2.2 g/kg/day were effective' }],
})

test('una scheda completa è valida', () => {
  assert.deepEqual(validateCard(card()), [])
})

test('un numero assente dalle citazioni viene rifiutato', () => {
  const c = card()
  c.values[0].high = 3.1
  assert.match(validateCard(c).join('\n'), /3\.1: non compare/)
})

test('un numero non vale se è solo parte di un altro numero', () => {
  assert.equal(quoteHasNumber('a total of 13.1 g', 3.1), false)
  assert.equal(quoteHasNumber('about 21.6 g', 1.6), false)
  assert.equal(quoteHasNumber('about 1.65 g', 1.6), false)
  assert.equal(quoteHasNumber('circa 1,6 g/kg', 1.6), true)
  assert.equal(quoteHasNumber('(~1.6 g/kg/day).', 1.6), true)
  assert.equal(quoteHasNumber('2,000 mg per day', 2000), true)
})

test('servono fonte, citazione e campi obbligatori', () => {
  const c = card()
  c.sources = []
  c.grade = 'sure'
  const errors = validateCard(c).join('\n')
  assert.match(errors, /almeno una fonte/)
  assert.match(errors, /grade/)
})

test('la stessa affermazione ha la stessa impronta anche con punteggiatura diversa', () => {
  assert.equal(claimHash('Protein: 1.6 g/kg!'), claimHash('protein 1.6 g kg'))
  assert.notEqual(claimHash('Protein 1.6 g/kg'), claimHash('Protein 1.8 g/kg'))
})

test('il curriculum viene letto con livelli e genitori', () => {
  const nodes = parseCurriculum('## 1. Basi\n### 1.01 Proteine\n- 1.01.01 Fabbisogno\n## 2. Sport\n')
  assert.deepEqual(nodes.map((n) => [n.id, n.level, n.parent_id, n.priority]), [['1', 1, null, 1], ['1.01', 2, '1', 1], ['1.01.01', 3, '1.01', 1], ['2', 1, null, 2]])
  assert.throws(() => parseCurriculum('### 1.01 Orfano\n'), /senza genitore/)
  assert.throws(() => parseCurriculum('## 1. A\n## 1. B\n'), /doppio/)
})

test('riferimenti di pagina, query di ricerca e formato dei valori', () => {
  assert.deepEqual(pageRefs('x {card:a-b} y [[c-d]] {card:a-b}'), { cards: ['a-b'], links: ['c-d'] })
  assert.equal(ftsQuery('Proteine "AND" caffè!'), '"proteine" OR "and" OR "caffe"')
  assert.equal(formatValue({ low: 1.6, high: 2.2, unit: 'g/kg/d' }), '1.6–2.2 g/kg/d')
  assert.equal(formatValue({ low: null, high: 5, unit: 'g/d', basis: 'salt' }), '≤5 g/d (salt)')
  assert.equal(formatValue({ low: 400, high: null, unit: 'µg/d' }), '≥400 µg/d')
})
