#!/usr/bin/env node
// Riga di comando della base di conoscenza di nutrizione. Uso: node scripts/kb/kb.mjs <comando> [argomenti]
// Elenco dei comandi: node scripts/kb/kb.mjs help
import { readFileSync, writeFileSync } from 'node:fs'
import { randomUUID } from 'node:crypto'
import { spawnSync } from 'node:child_process'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import {
  CARD_STATUS, CLAIM_TTL, CURRICULUM, LIMITS, NODE_STATUS,
  claimHash, formatValue, ftsQuery, migrateLocal, now, pageRefs, parseCurriculum, q, validateCard, wordCount,
} from './lib.mjs'

const HERE = dirname(fileURLToPath(import.meta.url))

const HELP = `Lettura (poche centinaia di token per risposta):
  map                               aree e moduli con lo stato di copertura
  search "<testo>" [--area N] [--limit 6] [--all]   schede e pagine (solo verificate, salvo --all)
  card <slug> [<slug>…]             schede complete con cautele e fonti
  page <slug>                       pagina wiki con i numeri risolti dalle schede
  node <id>                         un nodo del curriculum, con le sue schede
  source <pmid|doi>                 schede che citano già una fonte (per non rifarle)
  coverage                          conteggi per area e stato
Scrittura:
  seed                              carica o aggiorna il curriculum da curriculum.md
  claim <N> <run-id> [--area N]     prenota i prossimi N argomenti (di un'area o di un modulo, es. --area 1 o --area 1.05)
  put-cards <file.json> [--revise "<motivo>"]   inserisce schede (o le rivede, con storico)
  verify <slug> <V|disputed|retired> [--months 12]
  put-page <file.json> [--reason "<motivo>"]
  verify-page <slug> <V|retired>
  set-node <id> <stato> [--reason "<testo>"] [--summary "<testo>"]
  run-start <study|monthly|lint|manual>
  run-end <run-id> [--nodes N] [--cards N] [--rejected N] [--notes "<testo>"]
  fail <host> <url> [<node-id>]     registra una fonte non raggiungibile
Manutenzione:
  lint                              orfane, collegamenti rotti, schede ritirate citate, pagine vecchie
  export <file.json>                copia di sicurezza (da conservare fuori dal repo)
  sql "<SELECT …>"                  interrogazione libera in sola lettura
  migrate                           solo con KB_LOCAL: applica lo schema`

const argv = process.argv.slice(2)
const cmd = argv[0]
const flags = {}
const args = []
for (let i = 1; i < argv.length; i++) {
  if (argv[i].startsWith('--')) {
    const next = argv[i + 1]
    flags[argv[i].slice(2)] = next === undefined || next.startsWith('--') ? true : argv[++i]
  } else args.push(argv[i])
}
const out = (x) => console.log(typeof x === 'string' ? x : JSON.stringify(x, null, 1))
const fail = (msg) => {
  console.error(msg)
  process.exit(1)
}

async function valuesFor(cardIds) {
  if (!cardIds.length) return new Map()
  const rows = await q(`SELECT * FROM card_values WHERE card_id IN (${cardIds.map(() => '?').join(',')})`, cardIds)
  const map = new Map()
  for (const r of rows) map.set(r.card_id, [...(map.get(r.card_id) ?? []), r])
  return map
}

const cardLine = (c, values) =>
  `[${c.slug}] ${c.claim}${values?.length ? ` | ${values.map(formatValue).join('; ')}` : ''} | ${c.grade} | ${c.population}${c.status === 'V' ? '' : ` | ${c.status}`}${c.red_flag ? ' | RED FLAG' : ''}`

async function fullCard(slug) {
  const [c] = await q('SELECT * FROM cards WHERE slug = ?', [slug])
  if (!c) return null
  const values = await q('SELECT name, low, high, unit, basis FROM card_values WHERE card_id = ?', [c.id])
  const sources = await q(
    `SELECT s.pmid, s.doi, s.url, s.title, s.year, s.kind, s.org, s.checked_at, cs.locator, cs.quote
     FROM card_sources cs JOIN sources s ON s.id = cs.source_id WHERE cs.card_id = ? ORDER BY cs.source_id, cs.seq`,
    [c.id],
  )
  return { ...c, values, sources }
}

function printCard(c) {
  const lines = [cardLine(c, c.values)]
  if (c.detail) lines.push(`  ${c.detail}`)
  if (c.cautions) lines.push(`  Cautions: ${c.cautions}`)
  for (const s of c.sources) {
    const id = s.pmid ? `PMID ${s.pmid}` : s.doi ? `doi:${s.doi}` : s.url
    lines.push(`  Source: ${s.org ? `${s.org}, ` : ''}${s.title} (${s.year ?? 'n.d.'}, ${s.kind ?? 'other'}; ${id}${s.checked_at ? '' : '; not checked'})${s.locator ? ` – ${s.locator}` : ''}`)
    lines.push(`    "${s.quote}"`)
  }
  lines.push(`  node ${c.node_id} · v${c.version} · tags: ${c.tags ?? ''}`)
  return lines.join('\n')
}

async function upsertSource(s) {
  const pmid = s.pmid ? String(s.pmid) : null
  const doi = s.doi ? s.doi.toLowerCase() : null
  const found = pmid
    ? await q('SELECT id FROM sources WHERE pmid = ?', [pmid])
    : doi
      ? await q('SELECT id FROM sources WHERE doi = ?', [doi])
      : await q('SELECT id FROM sources WHERE url = ? AND pmid IS NULL AND doi IS NULL', [s.url])
  if (found[0]) return found[0].id
  // Una fonte nota per PMID può arrivare una seconda volta con il solo DOI (o viceversa).
  if (pmid && doi) {
    const byDoi = await q('SELECT id FROM sources WHERE doi = ?', [doi])
    if (byDoi[0]) {
      await q('UPDATE sources SET pmid = ? WHERE id = ? AND pmid IS NULL', [pmid, byDoi[0].id])
      return byDoi[0].id
    }
  }
  const [row] = await q(
    'INSERT INTO sources (pmid, doi, url, title, year, kind, org, license, checked_at) VALUES (?,?,?,?,?,?,?,?,?) RETURNING id',
    [pmid, doi, s.url ?? null, s.title, s.year ?? null, s.kind ?? 'other', s.org ?? null, s.license ?? null, s.checked ? now() : null],
  )
  return row.id
}

async function writeCardParts(cardId, card) {
  await q('DELETE FROM card_values WHERE card_id = ?', [cardId])
  await q('DELETE FROM card_sources WHERE card_id = ?', [cardId])
  for (const v of card.values ?? []) {
    await q('INSERT INTO card_values (card_id, name, low, high, unit, basis) VALUES (?,?,?,?,?,?)', [cardId, v.name, v.low ?? null, v.high ?? null, v.unit, v.basis ?? null])
  }
  // Più citazioni della stessa fonte restano tutte: il progressivo le distingue.
  const seen = new Map()
  for (const s of card.sources) {
    const sourceId = await upsertSource(s)
    const seq = seen.get(sourceId) ?? 0
    seen.set(sourceId, seq + 1)
    await q('INSERT INTO card_sources (card_id, source_id, seq, locator, quote) VALUES (?,?,?,?,?)', [cardId, sourceId, seq, s.locator ?? null, s.quote])
  }
}

const cardColumns = (card) => [
  card.node, card.claim.trim(), card.detail?.trim() || null, card.population.trim(), card.grade,
  card.cautions?.trim() || null, card.red_flag ? 1 : 0, (card.aliases ?? []).join('; ') || null, (card.tags ?? []).join(' ') || null,
  claimHash(card.claim),
]

async function putCards(file, reviseReason) {
  const input = JSON.parse(readFileSync(file, 'utf8'))
  const cards = Array.isArray(input) ? input : [input]
  const accepted = []
  const rejected = []
  for (const card of cards) {
    const errors = validateCard(card)
    if (!errors.length) {
      const [node] = await q('SELECT level FROM nodes WHERE id = ?', [card.node])
      if (!node || node.level !== 3) errors.push(`node ${card.node}: non è un argomento del curriculum`)
    }
    if (errors.length) {
      rejected.push({ slug: card.slug, errors })
      continue
    }
    const hash = claimHash(card.claim)
    const [existing] = await q('SELECT * FROM cards WHERE slug = ?', [card.slug])
    const [sameClaim] = await q('SELECT slug FROM cards WHERE claim_hash = ? AND slug != ?', [hash, card.slug])
    if (sameClaim) {
      rejected.push({ slug: card.slug, errors: [`doppione: stessa affermazione della scheda ${sameClaim.slug}`] })
      continue
    }
    if (existing && !reviseReason) {
      rejected.push({ slug: card.slug, errors: ['slug già presente: per modificarla usa --revise "<motivo>"'] })
      continue
    }
    if (!existing && reviseReason) {
      rejected.push({ slug: card.slug, errors: ['--revise: scheda inesistente'] })
      continue
    }
    if (existing) {
      const snapshot = await fullCard(card.slug)
      await q('INSERT INTO card_versions (card_id, version, snapshot, reason, changed_at) VALUES (?,?,?,?,?)', [existing.id, existing.version, JSON.stringify(snapshot), reviseReason, now()])
      await q(
        `UPDATE cards SET node_id=?, claim=?, detail=?, population=?, grade=?, cautions=?, red_flag=?, aliases=?, tags=?, claim_hash=?,
         status='NV', version=version+1, reviewed_at=NULL WHERE id=?`,
        [...cardColumns(card), existing.id],
      )
      await writeCardParts(existing.id, card)
      accepted.push({ slug: card.slug, version: existing.version + 1 })
    } else {
      const [row] = await q(
        `INSERT INTO cards (node_id, claim, detail, population, grade, cautions, red_flag, aliases, tags, claim_hash, slug, created_at)
         VALUES (?,?,?,?,?,?,?,?,?,?,?,?) RETURNING id`,
        [...cardColumns(card), card.slug, now()],
      )
      await writeCardParts(row.id, card)
      accepted.push({ slug: card.slug, version: 1 })
    }
    await q("UPDATE nodes SET card_count = (SELECT COUNT(*) FROM cards WHERE node_id = ? AND status != 'retired'), updated_at = ? WHERE id = ?", [card.node, now(), card.node])
  }
  out({ accepted, rejected })
  if (rejected.length) process.exitCode = 2
}

async function putPage(file, reason) {
  const page = JSON.parse(readFileSync(file, 'utf8'))
  const errors = []
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(page.slug ?? '')) errors.push('slug non valido')
  if (!page.title) errors.push('title obbligatorio')
  if (!page.summary || page.summary.length > LIMITS.summary) errors.push(`summary obbligatorio, max ${LIMITS.summary} caratteri`)
  if (!page.body || wordCount(page.body) > LIMITS.pageWords) errors.push(`body obbligatorio, max ${LIMITS.pageWords} parole`)
  if (!['module', 'concept', 'answer'].includes(page.kind ?? 'module')) errors.push('kind: module|concept|answer')
  const refs = pageRefs(page.body ?? '')
  for (const slug of refs.cards) {
    const [c] = await q('SELECT status FROM cards WHERE slug = ?', [slug])
    if (!c) errors.push(`{card:${slug}}: scheda inesistente`)
    else if (c.status === 'retired') errors.push(`{card:${slug}}: scheda ritirata`)
  }
  // I numeri vivono nelle schede: una pagina con cifre ma senza riferimenti le sta riscrivendo.
  if (!refs.cards.length && /\d/.test(page.body ?? '')) errors.push('la pagina contiene numeri ma nessun {card:slug}')
  if (errors.length) fail(JSON.stringify({ slug: page.slug, errors }, null, 1))

  const [existing] = await q('SELECT * FROM pages WHERE slug = ?', [page.slug])
  if (existing) {
    await q('INSERT INTO page_versions (page_id, version, snapshot, reason, changed_at) VALUES (?,?,?,?,?)', [existing.id, existing.version, JSON.stringify(existing), reason ?? null, now()])
    await q("UPDATE pages SET node_id=?, kind=?, title=?, summary=?, body=?, status='NV', version=version+1, reviewed_at=NULL WHERE id=?", [page.node ?? null, page.kind ?? 'module', page.title, page.summary, page.body, existing.id])
  } else {
    await q('INSERT INTO pages (slug, node_id, kind, title, summary, body, created_at) VALUES (?,?,?,?,?,?,?)', [page.slug, page.node ?? null, page.kind ?? 'module', page.title, page.summary, page.body, now()])
  }
  await q('DELETE FROM page_links WHERE from_slug = ?', [page.slug])
  await q('DELETE FROM page_cards WHERE page_slug = ?', [page.slug])
  for (const to of refs.links) await q('INSERT OR IGNORE INTO page_links (from_slug, to_slug) VALUES (?,?)', [page.slug, to])
  for (const c of refs.cards) await q('INSERT OR IGNORE INTO page_cards (page_slug, card_slug) VALUES (?,?)', [page.slug, c])
  out({ slug: page.slug, version: existing ? existing.version + 1 : 1, cards: refs.cards.length, links: refs.links.length })
}

async function showPage(slug) {
  const [page] = await q('SELECT * FROM pages WHERE slug = ?', [slug])
  if (!page) fail(`Pagina inesistente: ${slug}`)
  const refs = pageRefs(page.body)
  const resolved = new Map()
  for (const cardSlug of refs.cards) {
    const c = await fullCard(cardSlug)
    if (!c) resolved.set(cardSlug, `[scheda mancante: ${cardSlug}]`)
    else {
      const text = c.values.length ? c.values.map(formatValue).join('; ') : c.claim
      const mark = c.status === 'V' ? '' : `, ${c.status}`
      resolved.set(cardSlug, `${text} [${cardSlug}, ${c.grade}${mark}]`)
    }
  }
  const body = page.body.replace(/\{card:([a-z0-9-]+)\}/g, (_, s) => resolved.get(s))
  const back = await q('SELECT from_slug FROM page_links WHERE to_slug = ?', [slug])
  out(`# ${page.title} (${page.status}, v${page.version})\n${page.summary}\n\n${body}${back.length ? `\n\nCitata da: ${back.map((b) => b.from_slug).join(', ')}` : ''}`)
}

async function search(text) {
  const match = ftsQuery(text)
  if (!match) fail('Testo di ricerca vuoto')
  const limit = Math.min(Number(flags.limit) || 6, 20)
  const statuses = flags.all ? CARD_STATUS.filter((s) => s !== 'retired') : ['V']
  const area = flags.area ? `${String(flags.area).replace(/[^0-9.]/g, '')}.%` : '%'
  const cards = await q(
    `SELECT c.*, bm25(cards_fts, 5.0, 1.0, 4.0, 2.0, 1.0) AS rank
     FROM cards_fts JOIN cards c ON c.id = cards_fts.rowid
     WHERE cards_fts MATCH ? AND c.status IN (${statuses.map(() => '?').join(',')}) AND c.node_id LIKE ?
     ORDER BY rank LIMIT ?`,
    [match, ...statuses, area, limit],
  )
  const values = await valuesFor(cards.map((c) => c.id))
  const pages = await q(
    `SELECT p.slug, p.title, p.summary, p.status FROM pages_fts JOIN pages p ON p.id = pages_fts.rowid
     WHERE pages_fts MATCH ? AND p.status IN (${flags.all ? "'V','NV'" : "'V'"})
     ORDER BY bm25(pages_fts, 6.0, 3.0, 1.0) LIMIT 3`,
    [match],
  )
  const lines = cards.map((c) => cardLine(c, values.get(c.id)))
  for (const p of pages) lines.push(`[[${p.slug}]] ${p.title}: ${p.summary}${p.status === 'V' ? '' : ' | NV'}`)
  out(lines.length ? lines.join('\n') : 'Nessun risultato.')
}

async function seed() {
  const nodes = parseCurriculum(readFileSync(CURRICULUM, 'utf8'))
  const size = 12
  for (let i = 0; i < nodes.length; i += size) {
    const chunk = nodes.slice(i, i + size)
    await q(
      `INSERT INTO nodes (id, parent_id, level, title, ord, priority, updated_at) VALUES ${chunk.map(() => '(?,?,?,?,?,?,?)').join(',')}
       ON CONFLICT(id) DO UPDATE SET parent_id=excluded.parent_id, level=excluded.level, title=excluded.title, ord=excluded.ord, priority=excluded.priority`,
      chunk.flatMap((n) => [n.id, n.parent_id, n.level, n.title, n.ord, n.priority, now()]),
    )
  }
  const inDb = await q('SELECT id FROM nodes')
  const known = new Set(nodes.map((n) => n.id))
  const stale = inDb.map((r) => r.id).filter((id) => !known.has(id))
  out({ loaded: nodes.length, areas: nodes.filter((n) => n.level === 1).length, modules: nodes.filter((n) => n.level === 2).length, topics: nodes.filter((n) => n.level === 3).length, notInCurriculum: stale })
}

async function claim(count, runId) {
  if (!runId) fail('Uso: claim <N> <run-id> [--area N]')
  const areaLike = flags.area ? `${String(flags.area).replace(/[^0-9.]/g, '')}.%` : '%'
  await q("UPDATE nodes SET status='todo', claimed_by=NULL, claimed_at=NULL WHERE status='claimed' AND claimed_at < ?", [now() - CLAIM_TTL])
  const rows = await q(
    `UPDATE nodes SET status='claimed', claimed_by=?, claimed_at=?, attempts=attempts+1
     WHERE id IN (SELECT id FROM nodes WHERE level=3 AND status='todo' AND id LIKE ? ORDER BY priority, ord LIMIT ?) AND status='todo'
     RETURNING id, title, parent_id, ord`,
    [runId, now(), areaLike, Math.min(Number(count) || 8, 24)],
  )
  rows.sort((a, b) => a.ord - b.ord)
  const parents = new Map()
  for (const id of new Set(rows.map((r) => r.parent_id))) {
    const [p] = await q('SELECT title FROM nodes WHERE id = ?', [id])
    parents.set(id, p?.title)
  }
  const [left] = await q("SELECT COUNT(*) AS n FROM nodes WHERE level=3 AND status='todo' AND id LIKE ?", [areaLike])
  out({ run: runId, claimed: rows.map((r) => ({ id: r.id, title: r.title, module: parents.get(r.parent_id) })), todoLeft: left.n })
}

async function coverage() {
  const rows = await q("SELECT substr(id, 1, instr(id, '.') - 1) AS area, status, COUNT(*) AS n FROM nodes WHERE level=3 GROUP BY area, status ORDER BY area")
  const areas = await q('SELECT id, title FROM nodes WHERE level=1 ORDER BY ord')
  const lines = areas.map((a) => {
    const mine = rows.filter((r) => r.area === a.id)
    const total = mine.reduce((s, r) => s + r.n, 0)
    return `${a.id} ${a.title}: ${total} argomenti – ${NODE_STATUS.map((s) => `${s} ${mine.find((r) => r.status === s)?.n ?? 0}`).join(', ')}`
  })
  const cards = await q('SELECT status, COUNT(*) AS n FROM cards GROUP BY status')
  const pages = await q('SELECT status, COUNT(*) AS n FROM pages GROUP BY status')
  const [sources] = await q('SELECT COUNT(*) AS n, SUM(checked_at IS NOT NULL) AS checked FROM sources')
  lines.push(`Schede: ${cards.map((c) => `${c.status} ${c.n}`).join(', ') || '0'}`)
  lines.push(`Pagine: ${pages.map((p) => `${p.status} ${p.n}`).join(', ') || '0'}`)
  lines.push(`Fonti: ${sources.n} (${sources.checked ?? 0} controllate)`)
  out(lines.join('\n'))
}

async function lint() {
  const report = {
    orphanPages: await q("SELECT slug FROM pages WHERE status != 'retired' AND kind != 'module' AND slug NOT IN (SELECT to_slug FROM page_links)"),
    brokenLinks: await q('SELECT from_slug, to_slug FROM page_links WHERE to_slug NOT IN (SELECT slug FROM pages)'),
    pagesCitingBadCards: await q("SELECT pc.page_slug, pc.card_slug, c.status FROM page_cards pc LEFT JOIN cards c ON c.slug = pc.card_slug WHERE c.id IS NULL OR c.status IN ('retired','disputed')"),
    modulesWithoutPage: await q("SELECT id, title FROM nodes n WHERE level=2 AND NOT EXISTS (SELECT 1 FROM pages p WHERE p.node_id = n.id AND p.status != 'retired') AND EXISTS (SELECT 1 FROM nodes t WHERE t.parent_id = n.id AND t.status IN ('drafted','verified'))"),
    topicsDoneWithoutCards: await q("SELECT id, title FROM nodes WHERE level=3 AND status IN ('drafted','verified') AND card_count = 0"),
    cardsDueForReview: await q("SELECT slug FROM cards WHERE status='V' AND next_review IS NOT NULL AND next_review < ? LIMIT 200", [now()]),
    stalePages: await q("SELECT slug FROM pages WHERE status='V' AND reviewed_at < ?", [now() - 365 * 86400]),
    cardsWithUncheckedSources: await q("SELECT DISTINCT c.slug FROM cards c JOIN card_sources cs ON cs.card_id = c.id JOIN sources s ON s.id = cs.source_id WHERE c.status='V' AND s.checked_at IS NULL LIMIT 200"),
    blockedTopics: await q("SELECT id, title, blocked_reason FROM nodes WHERE status='blocked'"),
  }
  const counts = Object.fromEntries(Object.entries(report).map(([k, v]) => [k, v.length]))
  out(flags.full ? report : { counts, hint: 'aggiungi --full per i dettagli' })
}

async function exportAll(file) {
  if (!file) fail('Uso: export <file.json>')
  const tables = ['nodes', 'cards', 'card_values', 'sources', 'card_sources', 'card_versions', 'pages', 'page_links', 'page_cards', 'page_versions', 'runs', 'fetch_failures']
  const dump = { exported_at: now() }
  for (const t of tables) {
    dump[t] = []
    for (let offset = 0; ; offset += 2000) {
      const rows = await q(`SELECT * FROM ${t} LIMIT 2000 OFFSET ${offset}`)
      dump[t].push(...rows)
      if (rows.length < 2000) break
    }
  }
  writeFileSync(file, JSON.stringify(dump))
  out(Object.fromEntries(tables.map((t) => [t, dump[t].length])))
}

const commands = {
  help: async () => out(HELP),
  migrate: async () => {
    if (!process.env.KB_LOCAL) fail('migrate funziona solo con KB_LOCAL; in remoto: npx wrangler d1 execute fitness-coach-kb --remote --file migrations/kb/<file>.sql')
    await migrateLocal()
    out('Migrazioni applicate.')
  },
  seed,
  claim: () => claim(args[0], args[1]),
  'put-cards': () => putCards(args[0], flags.revise === true ? fail('--revise richiede un motivo') : flags.revise),
  'put-page': () => putPage(args[0], flags.reason),
  page: () => showPage(args[0]),
  search: () => search(args.join(' ')),
  coverage,
  lint,
  export: () => exportAll(args[0]),
  card: async () => {
    for (const slug of args) {
      const c = await fullCard(slug)
      out(c ? printCard(c) : `Scheda inesistente: ${slug}`)
    }
  },
  map: async () => {
    const nodes = await q('SELECT id, level, title FROM nodes WHERE level < 3 ORDER BY ord')
    const stats = await q("SELECT parent_id, COUNT(*) AS n, SUM(status IN ('drafted','verified')) AS done FROM nodes WHERE level=3 GROUP BY parent_id")
    const by = new Map(stats.map((s) => [s.parent_id, s]))
    out(nodes.map((n) => (n.level === 1 ? `\n${n.id}. ${n.title}` : `  ${n.id} ${n.title} (${by.get(n.id)?.done ?? 0}/${by.get(n.id)?.n ?? 0})`)).join('\n').trim())
  },
  node: async () => {
    const [n] = await q('SELECT * FROM nodes WHERE id = ?', [args[0]])
    if (!n) fail(`Nodo inesistente: ${args[0]}`)
    const cards = await q("SELECT * FROM cards WHERE node_id = ? AND status != 'retired' ORDER BY id", [n.id])
    const values = await valuesFor(cards.map((c) => c.id))
    const children = n.level < 3 ? await q('SELECT id, title, status, card_count FROM nodes WHERE parent_id = ? ORDER BY ord', [n.id]) : []
    out([`${n.id} ${n.title} [${n.status}]${n.blocked_reason ? ` – ${n.blocked_reason}` : ''}`, n.summary ?? '', ...children.map((c) => `  ${c.id} ${c.title} [${c.status}, ${c.card_count} schede]`), ...cards.map((c) => cardLine(c, values.get(c.id)))].filter(Boolean).join('\n'))
  },
  verify: async () => {
    const [slug, status] = args
    if (!CARD_STATUS.includes(status) || status === 'NV') fail('Uso: verify <slug> <V|disputed|retired>')
    const months = Number(flags.months) || 12
    if (status === 'V') {
      // Una scheda diventa verificata solo se le sue fonti esistono davvero e il titolo combacia.
      const pending = await q('SELECT s.* FROM sources s JOIN card_sources cs ON cs.source_id = s.id JOIN cards c ON c.id = cs.card_id WHERE c.slug = ? AND s.checked_at IS NULL', [slug])
      for (const s of pending) {
        if (!s.pmid && !s.doi) continue
        const run = () => spawnSync(process.execPath, [join(HERE, 'check-source.mjs'), ...(s.pmid ? ['--pmid', s.pmid] : ['--doi', s.doi]), '--title', s.title], { encoding: 'utf8' })
        let check = run()
        // PubMed senza chiave limita a 3 richieste al secondo: un rifiuto può essere solo temporaneo.
        if (check.status !== 0) {
          await new Promise((r) => setTimeout(r, 3000))
          check = run()
        }
        if (check.status !== 0) fail(`Fonte non confermata (${s.pmid ? `PMID ${s.pmid}` : `doi:${s.doi}`}), la scheda resta NV:\n${check.stdout}`)
      }
    }
    const rows = await q('UPDATE cards SET status=?, reviewed_at=?, next_review=? WHERE slug=? RETURNING id, node_id', [status, now(), now() + months * 30 * 86400, slug])
    if (!rows[0]) fail(`Scheda inesistente: ${slug}`)
    if (status === 'V') await q('UPDATE sources SET checked_at = COALESCE(checked_at, ?) WHERE id IN (SELECT source_id FROM card_sources WHERE card_id = ?)', [now(), rows[0].id])
    await q("UPDATE nodes SET card_count = (SELECT COUNT(*) FROM cards WHERE node_id = ? AND status != 'retired') WHERE id = ?", [rows[0].node_id, rows[0].node_id])
    out({ slug, status })
  },
  'verify-page': async () => {
    const [slug, status] = args
    if (!['V', 'retired'].includes(status)) fail('Uso: verify-page <slug> <V|retired>')
    const rows = await q('UPDATE pages SET status=?, reviewed_at=? WHERE slug=? RETURNING id', [status, now(), slug])
    if (!rows[0]) fail(`Pagina inesistente: ${slug}`)
    out({ slug, status })
  },
  'set-node': async () => {
    const [id, status] = args
    if (!NODE_STATUS.includes(status)) fail(`Stato non valido. Uno tra: ${NODE_STATUS.join(', ')}`)
    if (typeof flags.summary === 'string' && flags.summary.length > LIMITS.nodeSummary) fail(`summary: max ${LIMITS.nodeSummary} caratteri`)
    if (status === 'blocked' && typeof flags.reason !== 'string') fail('blocked richiede --reason')
    const rows = await q(
      "UPDATE nodes SET status=?, blocked_reason=?, summary=COALESCE(?, summary), claimed_by=CASE WHEN ?='todo' THEN NULL ELSE claimed_by END, updated_at=? WHERE id=? RETURNING id",
      [status, status === 'blocked' ? flags.reason : null, typeof flags.summary === 'string' ? flags.summary : null, status, now(), id],
    )
    if (!rows[0]) fail(`Nodo inesistente: ${id}`)
    out({ id, status })
  },
  'run-start': async () => {
    const id = `${new Date().toISOString().slice(0, 16).replace(/[-:T]/g, '')}-${randomUUID().slice(0, 6)}`
    await q('INSERT INTO runs (id, kind, started_at) VALUES (?,?,?)', [id, args[0] ?? 'manual', now()])
    out(id)
  },
  'run-end': async () => {
    const rows = await q('UPDATE runs SET ended_at=?, nodes_done=?, cards_new=?, cards_rejected=?, notes=? WHERE id=? RETURNING id', [now(), Number(flags.nodes) || 0, Number(flags.cards) || 0, Number(flags.rejected) || 0, typeof flags.notes === 'string' ? flags.notes : null, args[0]])
    if (!rows[0]) fail(`Esecuzione inesistente: ${args[0]}`)
    out({ run: args[0], ended: true })
  },
  fail: async () => {
    await q('INSERT INTO fetch_failures (host, url, node_id, at) VALUES (?,?,?,?)', [args[0], args[1] ?? null, args[2] ?? null, now()])
    out({ recorded: args[0] })
  },
  source: async () => {
    const id = String(args[0] ?? '').toLowerCase()
    const cards = await q(
      `SELECT DISTINCT c.* FROM cards c JOIN card_sources cs ON cs.card_id = c.id JOIN sources s ON s.id = cs.source_id
       WHERE (s.pmid = ? OR s.doi = ?) AND c.status != 'retired' ORDER BY c.id`,
      [id, id],
    )
    const values = await valuesFor(cards.map((c) => c.id))
    out(cards.length ? cards.map((c) => `${c.node_id} ${cardLine(c, values.get(c.id))}`).join('\n') : 'Nessuna scheda cita questa fonte.')
  },
  sql: async () => {
    if (!/^\s*(select|with|pragma table_info)/i.test(args[0] ?? '')) fail('Solo SELECT.')
    out(await q(args[0]))
  },
}

if (!commands[cmd]) {
  out(HELP)
  process.exit(cmd ? 1 : 0)
}
commands[cmd]().catch((e) => fail(e.message))
