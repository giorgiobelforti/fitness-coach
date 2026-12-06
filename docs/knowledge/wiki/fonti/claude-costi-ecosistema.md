---
tipo: fonte
aggiornato: 2026-12-06
fonti: [raw/ricerche-2026-12/claude-costi-ecosistema.md]
stato: attuale
---

# Ecosistema Claude, costi AI e MCP (ricerca del 2026-12-03)

## In breve
- Prezzi di Claude API per tre modelli, con cache e Batch API. Opus 5.5 ha effort predefinito `medium`.
- Abbonamento contro API: il coach dentro l'app deve usare la chiave API, non l'abbonamento.
- Modelli gratuiti o economici da affiancare: Gemini free, Workers AI, Vectorize.
- Idee prioritarie: Haiku per i compiti semplici, cache sul prefisso stabile, Batch per il non urgente, Apple Health verso il Worker.
- La memoria automatica non passa tra sessioni cloud: tutto ciò che conta va committato.

## Dati chiave
| Dato | Valore | [V]/[NV] | Data |
|---|---|---|---|
| Opus 5.5 | input 4 $/M; output 20 $/M; cache in lettura 0,20 $/M; Batch 2–10 $/M | [NV] fonte ufficiale citata, non marcata [V] | 2026-12-03 |
| Sonnet 5.5 | input 2 $/M; output 10 $/M; cache in lettura 0,10 $/M; Batch 1–5 $/M | [NV] | 2026-12-03 |
| Haiku 5.5 | input 0,10 $/M; output 0,50 $/M; cache 0,01 $/M; Batch 0,05–0,25 $/M (oltre 100K token di prompt: 0,50 e 2,50 $/M) | [NV] | 2026-12-03 |
| Scrittura in cache | 1,25× (5 min) o 2× (1 h) | [NV] | 2026-12-03 |
| Max, crediti API | 100 $/mese dal 2026-10-07 (Ultra 200 $); Pro nessuno | [NV] | 2026-12-03 |
| Attività pianificate | Max: 100 esecuzioni/ora, intervallo minimo 1 ora; anteprima di ricerca | [NV] | 2026-12-03 |
| Workers AI | 10.000 neuroni/giorno gratis, poi 0,011 $/1000 | [NV] | 2026-12-03 |
| Gemini free | fino a 8 ore di video YouTube al giorno; solo video pubblici | [NV] | 2026-12-03 |
| Vectorize free | 30M di dimensioni interrogate al mese; 5M memorizzate | [NV] | 2026-12-03 |
| Cloudflare AI Search | GA dal 2026-10-01; free circa 500 pagine/giorno | [NV] non verificato | 2026-12-03 |

## Conclusioni e raccomandazioni della fonte
- Modello per compito: Haiku per parsing e calcoli, Sonnet per la chat, Opus solo per ricostruire il piano. Per spendere meno con Opus: `effort: "low"`.
- Prompt caching sul prefisso stabile (system prompt, profilo, piano).
- Se l'utente ha Max, usare i 100 $ mensili di crediti API per il Worker (il credito va su un'organizzazione Console collegata).
- Lavori pesanti ricorrenti (la revisione settimanale) come attività pianificate, con l'abbonamento.
- Batch API per ciò che non è urgente, ad esempio la distillazione dei contenuti dei creator.
- Apple Health via Health Auto Export verso il Worker.
- Workers AI con Vectorize per cercare nella base di conoscenza.
- Gemini free per i video, e solo testo a Claude.
- Valori nutrizionali da CoFID, Open Food Facts o USDA, non dalla memoria del modello.
- Skill nel repo per le procedure ricorrenti. CLAUDE.md sotto 200 righe; regole per percorso in `.claude/rules/`.

## MCP e repo della community (da controllare prima dell'uso)
- Nutrizione: `cyanheads/usda-mcp-server`, `FelipeAdachi/mcp-food-data-central` (chiave USDA gratuita).
- Spesa UK: `jbeshir/supermarkets-uk-mcp`, `uk-grocery-cli`, `tesco-grocery-mcp`, Basketeer. Gli ultimi riusano la sessione del browser: rischio per i ToS.
- Apple Health: Health Auto Export, `neiltron/apple-health-mcp`, `HealthyApps/health-auto-export-mcp-server`.
- YouTube: `kimtaeyoon83/mcp-server-youtube-transcript`, `jkawamoto/mcp-youtube-transcript`. Scaricano da sé: funzionano solo dal PC di casa.
- Instagram e TikTok: attori Apify via `mcp.apify.com`.
- Fitness: `hevy-coach` (storico Hevy).

## Contraddizioni e dubbi
- Nessuna contraddizione interna. Le cifre dei prezzi sono di una sola ricerca e non sono marcate [V]: va riletta la pagina prezzi ufficiale prima di usarle.
- Il dossier [63](63-revisione-brief-v4.md) segnala che il Worker riceve 400 da Gemini in alcuni data center: il free tier di Gemini non è quindi una via sicura per l'app.

## Pagine wiki collegate
- [Claude](../entita/claude.md), [Gemini](../entita/gemini.md), [Workers AI](../entita/workers-ai.md), [MCP server](../entita/mcp-server.md)
- [Nutrizione: banche dati](../concetti/nutrizione-banche-dati.md)
- [Costi](../costi.md), [Roadmap](../roadmap.md)

## Fonte grezza
[raw/ricerche-2026-12/claude-costi-ecosistema.md](../../raw/ricerche-2026-12/claude-costi-ecosistema.md)
