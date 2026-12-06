---
tipo: entita
aggiornato: 2026-12-06
fonti: [raw/ricerche-2026-12/claude-costi-ecosistema.md]
stato: da-verificare
---

# Claude (Anthropic)

## In breve
- Il coach dell'app è Claude. Il Worker lo chiama con la **chiave API** dell'utente: l'abbonamento (Pro, Max) non serve per il coach dentro l'app.
- Tre modelli: **Haiku 5.5** (economico, per parsing e calcoli), **Sonnet 5.5** (chat), **Opus 5.5** (solo per ricostruire il piano).
- Risparmi principali: prompt caching sul prefisso stabile, Batch API (−50%) per il lavoro non urgente, `effort: "low"` su Opus.
- Il piano Max include 100 $ al mese di crediti API, se l'utente lo ha. Da verificare.
- La memoria automatica non passa tra sessioni cloud: tutto quello che conta va committato nel repo.

## Dati chiave

| Dato | Valore | Fonte | [V]/[NV] | Data |
|---|---|---|---|---|
| Opus 5.5 | input 4 $/M; output 20 $/M; lettura cache 0,20 $/M; Batch 2–10 $/M | [fonte](../fonti/claude-costi-ecosistema.md) | [NV] da verificare sulla pagina prezzi | 2026-12-03 |
| Sonnet 5.5 | input 2 $/M; output 10 $/M; lettura cache 0,10 $/M; Batch 1–5 $/M | [fonte](../fonti/claude-costi-ecosistema.md) | [NV] | 2026-12-03 |
| Haiku 5.5 | input 0,10 $/M; output 0,50 $/M; cache 0,01 $/M; Batch 0,05–0,25 $/M. Sopra 100K token di prompt: 0,50 e 2,50 $/M | [fonte](../fonti/claude-costi-ecosistema.md) | [NV] | 2026-12-03 |
| Scrittura in cache | 1,25× (cache di 5 minuti) o 2× (1 ora) | [fonte](../fonti/claude-costi-ecosistema.md) | [NV] | 2026-12-03 |
| Batch API | −50%, cumulabile con la cache | [fonte](../fonti/claude-costi-ecosistema.md) | [NV] | 2026-12-03 |
| Effort predefinito di Opus 5.5 | `medium`; per spendere meno `effort: "low"` | [fonte](../fonti/claude-costi-ecosistema.md) | [NV] | 2026-12-03 |
| Crediti API nel piano Max | 100 $ al mese dal 2026-10-07 (Ultra 200 $); Pro nessuno. Vanno su un'organizzazione Console collegata | [fonte](../fonti/claude-costi-ecosistema.md) | [NV] support Anthropic citato | 2026-12-03 |
| Attività pianificate su claude.ai/code | consumano l'abbonamento, non l'API. Max: 100 esecuzioni all'ora, intervallo minimo 1 ora. Anteprima di ricerca | [fonte](../fonti/claude-costi-ecosistema.md) | [NV] | 2026-12-03 |
| Claude Code GitHub Action | con `CLAUDE_CODE_OAUTH_TOKEN` (`claude setup-token`), supportata sui piani a pagamento | [fonte](../fonti/claude-costi-ecosistema.md) | [NV] | 2026-12-03 |

## Per noi
- **Coach nell'app:** chiave API nel Worker, mai nel repo. Il login dell'abbonamento è per l'uso normale di Claude Code e delle app Anthropic, non per il Worker.
- **Scelta del modello per compito:** Haiku per il parsing dei dati (pasti, allenamenti), Sonnet per la chat, Opus solo per ricostruire il piano settimanale.
- **Prompt caching** sul system prompt, sul profilo e sul piano: riduce il costo delle chiamate ripetute.
- **Batch API** per la distillazione dei consigli dei creator (lavoro non urgente, metà prezzo).
- **Crediti del Max:** se l'utente ha il Max, i 100 $ mensili potrebbero pagare il Worker. Da verificare prima di contarli nel budget ([costi](../costi.md)).
- **Dati personali:** il coach tiene i dati di salute dell'utente nel Worker e sul telefono, come da [strategia](../analisi/strategia-social.md).
- **Memoria del progetto:** tutto ciò che conta va committato. Il file di istruzioni del progetto deve restare sotto 200 righe; regole per percorso in `.claude/rules/`; procedure in `.claude/skills/`.

## Contraddizioni e dubbi
- **Prezzi:** la ricerca del 2026-12-03 non li marca [V]. Va riletta la pagina prezzi ufficiale prima di usare i numeri nel budget.
- **Crediti Max:** data e importo arrivano da un articolo di supporto, non verificato.
- **Termini:** la lettura "il coach dentro l'app deve usare la chiave API" è una interpretazione della ricerca, da confermare con i termini attuali.
- **Nomi dei modelli:** "Haiku 5.5", "Sonnet 5.5", "Opus 5.5" compaiono solo in questa ricerca. Il codice deve usare l'ID esatto (`claude-haiku-5-5`).
- Nessuna contraddizione interna tra le fonti: una sola ricerca.

## Collegamenti
- Pagine wiki: [Gemini](gemini.md), [Workers AI](workers-ai.md), [MCP server](mcp-server.md), [GitHub Actions](github-actions.md)
- Analisi e operativi: [strategia-social](../analisi/strategia-social.md), [costi](../costi.md), [roadmap](../roadmap.md)
- Fonti: [claude-costi-ecosistema](../fonti/claude-costi-ecosistema.md)
- Grezzi: [raw/ricerche-2026-12/claude-costi-ecosistema.md](../../raw/ricerche-2026-12/claude-costi-ecosistema.md)
