#!/usr/bin/env node
// Controlla che una fonte esista davvero e che il titolo dichiarato combaci.
// Uso: node scripts/kb/check-source.mjs (--pmid <n> | --doi <doi>) [--title "<titolo>"] [--abstract]
// Uscita: 0 esiste (e il titolo combacia), 2 non esiste o titolo diverso, 3 servizio non raggiungibile.
import { execFileSync } from 'node:child_process'
import { normalize } from './lib.mjs'

const argv = process.argv.slice(2)
const flag = (name) => {
  const i = argv.indexOf(`--${name}`)
  return i === -1 ? undefined : argv[i + 1] && !argv[i + 1].startsWith('--') ? argv[i + 1] : true
}

function get(url) {
  try {
    return execFileSync('curl', ['-sS', '-L', '-m', '30', '-A', 'kb-source-check/1.0', url], { encoding: 'utf8', maxBuffer: 16 * 1024 * 1024 })
  } catch (e) {
    console.log(JSON.stringify({ reachable: false, url, error: String(e.stderr || e.message).trim().slice(0, 200) }))
    process.exit(3)
  }
}

/** Quota di parole del titolo dichiarato che compaiono nel titolo reale (e viceversa): il minimo dei due. */
export function titleMatch(a, b) {
  const wa = new Set(normalize(a).split(' ').filter((w) => w.length > 2))
  const wb = new Set(normalize(b).split(' ').filter((w) => w.length > 2))
  if (!wa.size || !wb.size) return 0
  const common = [...wa].filter((w) => wb.has(w)).length
  return Math.min(common / wa.size, common / wb.size)
}

const pmid = flag('pmid')
const doi = flag('doi')
const title = flag('title')
if (!pmid && !doi) {
  console.error('Uso: check-source.mjs (--pmid <n> | --doi <doi>) [--title "<titolo>"] [--abstract]')
  process.exit(1)
}

const result = { reachable: true, exists: false }
if (pmid) {
  const json = JSON.parse(get(`https://eutils.ncbi.nlm.nih.gov/entrez/eutils/esummary.fcgi?db=pubmed&id=${encodeURIComponent(pmid)}&retmode=json`))
  const rec = json.result?.[pmid]
  if (rec && !rec.error) {
    Object.assign(result, {
      exists: true,
      pmid: String(pmid),
      title: rec.title,
      year: Number(String(rec.pubdate).slice(0, 4)) || null,
      journal: rec.source,
      doi: rec.articleids?.find((a) => a.idtype === 'doi')?.value ?? null,
      types: rec.pubtype,
    })
    if (flag('abstract')) {
      result.abstract = get(`https://eutils.ncbi.nlm.nih.gov/entrez/eutils/efetch.fcgi?db=pubmed&id=${encodeURIComponent(pmid)}&rettype=abstract&retmode=text`).trim()
    }
  }
} else {
  const raw = get(`https://api.crossref.org/works/${encodeURIComponent(doi)}`)
  let json
  try {
    json = JSON.parse(raw)
  } catch {
    json = null // Crossref risponde con testo semplice se il DOI non esiste
  }
  const rec = json?.message
  if (rec) {
    Object.assign(result, {
      exists: true,
      doi: rec.DOI,
      title: rec.title?.[0] ?? null,
      year: rec.issued?.['date-parts']?.[0]?.[0] ?? null,
      journal: rec['container-title']?.[0] ?? null,
      types: [rec.type],
    })
    if (flag('abstract') && rec.abstract) result.abstract = rec.abstract.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim()
  }
}

if (result.exists && typeof title === 'string') {
  result.titleMatch = Number(titleMatch(title, result.title ?? '').toFixed(2))
  result.titleOk = result.titleMatch >= 0.6
}
console.log(JSON.stringify(result, null, 1))
process.exit(result.exists && result.titleOk !== false ? 0 : 2)
