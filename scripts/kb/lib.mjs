// Funzioni condivise dagli script della base di conoscenza di nutrizione.
// Archivio: Cloudflare D1 via API REST (il proxy della sessione cloud autentica le richieste),
// oppure un file SQLite locale se KB_LOCAL è impostata (prove e test).
import { execFileSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import { readFileSync, readdirSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const HERE = dirname(fileURLToPath(import.meta.url))
export const REPO = join(HERE, '..', '..')
export const MIGRATIONS = join(REPO, 'worker', 'migrations', 'kb')
export const CURRICULUM = process.env.KB_CURRICULUM || join(REPO, 'docs', 'knowledge', 'divisione-nutrizione', 'curriculum.md')

export const LIMITS = { claim: 280, detail: 700, quote: 200, summary: 200, nodeSummary: 900, pageWords: 700 }
export const GRADES = ['high', 'moderate', 'low', 'very_low', 'consensus', 'opinion']
export const KINDS = ['guideline', 'meta', 'sr', 'rct', 'cohort', 'position', 'db', 'textbook', 'other']
export const CARD_STATUS = ['NV', 'V', 'disputed', 'retired']
export const NODE_STATUS = ['todo', 'claimed', 'drafted', 'verified', 'blocked']
export const CLAIM_TTL = 3 * 3600

export const now = () => Math.floor(Date.now() / 1000)

function config() {
  let file = {}
  try {
    file = JSON.parse(readFileSync(join(HERE, 'config.json'), 'utf8'))
  } catch {
    // config.json esiste solo dopo la creazione del database
  }
  return {
    account: process.env.CLOUDFLARE_ACCOUNT_ID || file.accountId,
    database: process.env.KB_DB_ID || file.databaseId,
  }
}

let local
async function localDb() {
  if (!local) {
    const { DatabaseSync } = await import('node:sqlite')
    local = new DatabaseSync(process.env.KB_LOCAL)
  }
  return local
}

/** Esegue una istruzione SQL con parametri e restituisce le righe. */
export async function q(sql, params = []) {
  if (process.env.KB_LOCAL) {
    const db = await localDb()
    return db.prepare(sql).all(...params).map((r) => ({ ...r }))
  }
  const { account, database } = config()
  if (!account || !database) {
    throw new Error('Database non configurato: manca scripts/kb/config.json (accountId, databaseId) o KB_DB_ID.')
  }
  const url = `https://api.cloudflare.com/client/v4/accounts/${account}/d1/database/${database}/query`
  const out = execFileSync(
    'curl',
    ['-sS', '-m', '60', '-X', 'POST', url, '-H', 'Authorization: Bearer proxy-injected', '-H', 'Content-Type: application/json', '--data-binary', '@-'],
    { input: JSON.stringify({ sql, params }), encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 },
  )
  let json
  try {
    json = JSON.parse(out)
  } catch {
    throw new Error(`Risposta non JSON da D1: ${out.slice(0, 200)}`)
  }
  if (!json.success) throw new Error(`D1: ${JSON.stringify(json.errors)}`)
  return json.result?.[0]?.results ?? []
}

/** Solo locale: applica le migrazioni mancanti (in remoto si usa `wrangler d1 execute --file`, un file alla volta). */
export async function migrateLocal() {
  const db = await localDb()
  db.exec('CREATE TABLE IF NOT EXISTS _migrations (name TEXT PRIMARY KEY)')
  const done = new Set(db.prepare('SELECT name FROM _migrations').all().map((r) => r.name))
  for (const name of readdirSync(MIGRATIONS).filter((f) => f.endsWith('.sql')).sort()) {
    if (done.has(name)) continue
    db.exec(readFileSync(join(MIGRATIONS, name), 'utf8'))
    db.prepare('INSERT INTO _migrations (name) VALUES (?)').run(name)
  }
}

export function normalize(text) {
  return String(text ?? '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim()
}

export const claimHash = (claim) => createHash('sha256').update(normalize(claim)).digest('hex').slice(0, 32)

const SLUG = /^[a-z0-9]+(-[a-z0-9]+)*$/

function numberForms(n) {
  const s = String(n)
  const forms = new Set([s, s.replace('.', ',')])
  if (Number.isInteger(n) && Math.abs(n) >= 1000) {
    forms.add(n.toLocaleString('en-US'))
    forms.add(n.toLocaleString('en-US').replace(/,/g, ' '))
    forms.add(n.toLocaleString('it-IT'))
  }
  return [...forms]
}

/** Un numero è "retto" da una citazione se compare come numero intero, non dentro un altro numero. */
export function quoteHasNumber(quote, n) {
  return numberForms(n).some((form) => {
    const escaped = form.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
    return new RegExp(`(^|[^0-9.,])${escaped}(?![0-9])(?![.,][0-9])`).test(quote)
  })
}

/** Controlli meccanici di una scheda. Restituisce l'elenco degli errori (vuoto = valida). */
export function validateCard(card) {
  const errors = []
  const need = (cond, msg) => {
    if (!cond) errors.push(msg)
  }
  need(typeof card.slug === 'string' && SLUG.test(card.slug) && card.slug.length <= 80, 'slug: minuscole, cifre e trattini, max 80')
  need(/^\d+\.\d+\.\d+$/.test(card.node ?? ''), 'node: id di un argomento, es. "1.03.02"')
  need(typeof card.claim === 'string' && card.claim.trim().length >= 20, 'claim: troppo corta')
  need((card.claim ?? '').length <= LIMITS.claim, `claim: max ${LIMITS.claim} caratteri`)
  need((card.detail ?? '').length <= LIMITS.detail, `detail: max ${LIMITS.detail} caratteri`)
  need(typeof card.population === 'string' && card.population.trim().length > 2, 'population: obbligatoria')
  need(GRADES.includes(card.grade), `grade: uno tra ${GRADES.join(', ')}`)
  need(card.aliases === undefined || Array.isArray(card.aliases), 'aliases: lista')
  need(card.tags === undefined || (Array.isArray(card.tags) && card.tags.every((t) => /^[a-z]+:[a-z0-9_-]+$/.test(t))), 'tags: lista di "tipo:valore"')

  const sources = Array.isArray(card.sources) ? card.sources : []
  need(sources.length >= 1, 'sources: serve almeno una fonte')
  sources.forEach((s, i) => {
    need(s.pmid || s.doi || s.url, `sources[${i}]: serve pmid, doi o url`)
    need(!s.pmid || /^\d{1,9}$/.test(String(s.pmid)), `sources[${i}].pmid: solo cifre`)
    need(!s.doi || /^10\.\d{4,9}\/\S+$/.test(s.doi), `sources[${i}].doi: formato 10.xxxx/…`)
    need(typeof s.title === 'string' && s.title.length > 5, `sources[${i}].title: obbligatorio`)
    need(!s.kind || KINDS.includes(s.kind), `sources[${i}].kind: uno tra ${KINDS.join(', ')}`)
    need(typeof s.quote === 'string' && s.quote.trim().length >= 10, `sources[${i}].quote: citazione testuale obbligatoria`)
    need((s.quote ?? '').length <= LIMITS.quote, `sources[${i}].quote: max ${LIMITS.quote} caratteri`)
  })

  const quotes = sources.map((s) => s.quote ?? '')
  const values = Array.isArray(card.values) ? card.values : []
  values.forEach((v, i) => {
    need(typeof v.name === 'string' && /^[a-z0-9_]+$/.test(v.name), `values[${i}].name: minuscole e trattini bassi`)
    need(typeof v.unit === 'string' && v.unit.length > 0, `values[${i}].unit: obbligatoria`)
    need(v.low != null || v.high != null, `values[${i}]: serve low o high`)
    for (const key of ['low', 'high']) {
      const n = v[key]
      if (n == null) continue
      need(typeof n === 'number' && Number.isFinite(n), `values[${i}].${key}: numero`)
      // Protezione contro i numeri inventati: ogni valore deve comparire in una citazione.
      need(quotes.some((quote) => quoteHasNumber(quote, n)), `values[${i}].${key}=${n}: non compare in nessuna citazione delle fonti`)
    }
    need(v.low == null || v.high == null || v.low <= v.high, `values[${i}]: low > high`)
  })
  return errors
}

/** Legge lo scheletro del curriculum: "## 1. Area", "### 1.01 Modulo", "- 1.01.01 Argomento". */
export function parseCurriculum(markdown) {
  const nodes = []
  let ord = 0
  for (const line of markdown.split('\n')) {
    const area = line.match(/^## (\d+)\.? +(.+)$/)
    const module = line.match(/^### (\d+\.\d+) +(.+)$/)
    const topic = line.match(/^- (\d+\.\d+\.\d+) +(.+)$/)
    const hit = area ? [area, 1] : module ? [module, 2] : topic ? [topic, 3] : null
    if (!hit) continue
    const [m, level] = hit
    const id = m[1]
    nodes.push({
      id,
      parent_id: level === 1 ? null : id.split('.').slice(0, -1).join('.'),
      level,
      title: m[2].trim(),
      ord: ord++,
      priority: Number(id.split('.')[0]),
    })
  }
  const ids = new Set()
  for (const n of nodes) {
    if (ids.has(n.id)) throw new Error(`Curriculum: id doppio ${n.id}`)
    ids.add(n.id)
    if (n.parent_id && !ids.has(n.parent_id)) throw new Error(`Curriculum: ${n.id} senza genitore ${n.parent_id}`)
  }
  return nodes
}

/** Riferimenti dentro una pagina wiki: {card:slug} e [[slug-pagina]]. */
export function pageRefs(body) {
  const cards = [...body.matchAll(/\{card:([a-z0-9-]+)\}/g)].map((m) => m[1])
  const links = [...body.matchAll(/\[\[([a-z0-9-]+)\]\]/g)].map((m) => m[1])
  return { cards: [...new Set(cards)], links: [...new Set(links)] }
}

export const wordCount = (text) => String(text).trim().split(/\s+/).filter(Boolean).length

/** Query FTS5 sicura: ogni termine tra virgolette, uniti da OR. */
export function ftsQuery(text) {
  const terms = [...new Set(normalize(text).split(' ').filter((t) => t.length > 1))].slice(0, 12)
  return terms.map((t) => `"${t}"`).join(' OR ')
}

export function formatValue(v) {
  const range =
    v.low != null && v.high != null ? (v.low === v.high ? `${v.low}` : `${v.low}–${v.high}`) : v.low != null ? `≥${v.low}` : `≤${v.high}`
  return `${range} ${v.unit}${v.basis ? ` (${v.basis})` : ''}`
}
