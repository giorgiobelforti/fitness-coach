---
tipo: fonte
aggiornato: 2026-12-06
fonti: [raw/ricerche-2026-12/README-knowledge-2026-12-04.md]
stato: attuale
---

# README della base di conoscenza (2026-12-04): lezioni apprese

## In breve
- Indice delle ricerche di dicembre 2026 (YouTube, social, nutrizione, Claude, video esercizi). Va letto prima di ogni nuova ricerca.
- Contiene 11 lezioni apprese: 3 sull'ambiente cloud e 8 dal primo avvio della Biblioteca (Gemini, YouTube, notifiche, quota).
- Principali: i modelli Gemini cambiano spesso e il Worker deve scegliere da solo; la chiave Gemini non funziona con la YouTube Data API; l'IP dei datacenter è bloccato da Waitrose, YouTube e Instagram.

## Dati chiave
| Dato | Valore | [V]/[NV] | Data |
|---|---|---|---|
| Host bloccati nell'ambiente cloud | YouTube, Instagram, TikTok, apify.com, supadata.ai, ai.google.dev | [V] osservato | 2026-12-04 |
| IP datacenter | bloccati da Waitrose, YouTube e Instagram (Cloudflare, GitHub Actions, cloud) | [NV] lezione | 2026-12-04 |
| Log Worker | `wrangler tail` dà 403 con il token attuale; funziona l'API Workers Logs | [V] osservato | 2026-12-04 |
| `gemini-2.5-flash` | 404 "no longer available to new users" per le chiavi nuove | [V] errore visto | dic 2026 |
| `gemini-3.8-flash` | 503 "high demand" spesso con chiave gratuita | [V] errore visto | dic 2026 |
| Modelli lite che funzionano | `gemini-3.5-flash-lite`, `gemini-3.1-flash-lite` | [V] osservato | dic 2026 |
| Chiave AI Studio con YouTube Data API | 401 "API keys are not supported" | [V] errore visto | dic 2026 |
| Quota Gemini gratuita | circa 1 video ogni pochi minuti esaurisce la quota; circa 40 video in 24 ore | [V] osservato | dic 2026 |
| Apple Web Push | `BadWebPushTopic`, risolto togliendo l'header Topic | [V] errore visto | dic 2026 |

## Lezioni apprese (tutte)
### Ambiente e infrastruttura
- L'ambiente cloud ha rete limitata: YouTube, Instagram, TikTok, apify.com, supadata.ai e ai.google.dev sono bloccati. Per verificare prezzi o fare prove servono host aggiunti all'ambiente.
- Waitrose, YouTube e Instagram bloccano gli IP dei datacenter. Soluzioni: servizi che scaricano per conto nostro (Gemini per YouTube, Apify per i social) oppure il PC di casa.
- Log del server: `wrangler tail` dà 403 con il token attuale. Funziona l'API Workers Logs (`POST /accounts/<id>/workers/observability/telemetry/query`, filtro su `$metadata.message` che contiene "library").

### Primo avvio della Biblioteca (dic 2026)
- `gemini-2.5-flash` non è più disponibile per le chiavi nuove (404). Il Worker, su 404, elenca i modelli (`GET /v1beta/models`) e sceglie il miglior `gemini-X-flash` (non-lite prima di lite, stabile prima di preview). Salva la scelta in `lib:model` e rimette in coda i video falliti.
- La chiave Gemini di AI Studio non funziona con la YouTube Data API (401). Senza una chiave YouTube vera si usa solo il feed RSS, che funziona dal Worker.
- Per i canali con solo l'handle (@nome) il Worker ricava l'ID `UC…` dalla pagina del canale (link canonical o `externalId`).
- Con chiave gratuita il modello flash più nuovo (`gemini-3.8-flash`) risponde spesso 503. Il Worker prova fino a 3 alternative, prima le "lite", che funzionano. Il 503 non consuma i tentativi del video.
- Il primo backfill prende anche video poco tecnici (vlog, classifiche di integratori). Gemini li segna "non pertinente" o ne estrae pochi consigli. Da migliorare: filtro sui titoli più severo.
- Gemini a volte restituisce JSON con virgole finali: si usa `parseJsonLoose`, che ripara virgole e commenti.
- Apple Web Push rifiutava le notifiche con `BadWebPushTopic`. Il Topic è stato rimosso: serviva solo a raggruppare le notifiche.
- Quota gratuita di Gemini: con circa 1 video ogni pochi minuti si esaurisce in giornata (429). Il Worker riprova ogni ora. In 24 ore si analizzano circa 40 video.

## Conclusioni e raccomandazioni della fonte
- Leggere le pagine dell'indice prima di fare nuove ricerche, e aggiungere ogni scoperta con data, numeri e fonti.
- Per verificare prezzi o fare prove servono host aggiunti all'ambiente.
- Il Worker deve elencare i modelli disponibili e non fissarne uno.

## Contraddizioni e dubbi
- Il dossier 63 dà `gemini-2.5-flash` come 404 dal 9/07/2026, ma la data è [NV]. Il README non dà data.
- La ricerca su YouTube (`youtube.md`) indica la Data API come via gratuita. Il README dice che serve una chiave YouTube vera, non quella di AI Studio.
- `youtube.md` dice che il feed RSS ha 404 intermittenti e lo considera riserva. Il README dice che funziona dal Worker.
- I link del README a `creator.md`, `costi.md` e `roadmap.md` puntano a file che non stanno in questa cartella: sono nella wiki.

## Pagine wiki collegate
- [Gemini](../entita/gemini.md), [YouTube](../entita/youtube.md), [Workers AI](../entita/workers-ai.md), [Apify](../entita/apify.md)
- [Instagram](../entita/instagram.md), [TikTok](../entita/tiktok.md), [GitHub Actions](../entita/github-actions.md)
- [Gemini free tier UE](../concetti/gemini-free-tier-ue.md), [Limiti dell'ambiente di ricerca](../concetti/limiti-ambiente-ricerca.md), [Blocco IP datacenter](../concetti/blocco-ip-datacenter.md)
- [Costi](../costi.md), [Creator](../creator.md), [Roadmap](../roadmap.md)

## Fonte grezza
[raw/ricerche-2026-12/README-knowledge-2026-12-04.md](../../raw/ricerche-2026-12/README-knowledge-2026-12-04.md)
