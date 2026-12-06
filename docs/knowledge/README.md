# Base di conoscenza del progetto

Leggi questi file **prima** di fare nuove ricerche. Aggiungi qui ogni nuova scoperta (con data, numeri e fonti).

| File | Contenuto |
|---|---|
| [youtube.md](youtube.md) | Come leggere i video YouTube (Gemini con URL, Data API, API di trascrizioni) |
| [social-instagram-tiktok.md](social-instagram-tiktok.md) | Instagram e TikTok (Comando Rapido, Apify, Whisper su Cloudflare) |
| [nutrizione-spesa.md](nutrizione-spesa.md) | Banche dati nutrizionali, prezzi supermercati, Waitrose, barcode, Apple Health |
| [claude-costi-ecosistema.md](claude-costi-ecosistema.md) | Prezzi Claude, abbonamento vs API, MCP utili, memoria tra sessioni |
| [creator.md](creator.md) | Creator scelti, riserve, da evitare |
| [video-esercizi.md](video-esercizi.md) | Video degli esercizi con l'utente (trasferimento di movimento, costi, controllo qualità) |
| [costi.md](costi.md) | Costo mensile di ogni servizio usato |
| [roadmap.md](roadmap.md) | Piano di lavoro e decisioni prese |
| [divisione-social/](divisione-social/README.md) | AI × Instagram/TikTok: brief, dossier, fonti da monitorare |
| [divisione-nutrizione/](divisione-nutrizione/README.md) | Nutrizione basata su prove: metodo, curriculum, fonti da monitorare. I contenuti stanno su Cloudflare D1, non qui |

## Lezioni apprese
- Questo ambiente cloud ha rete limitata: YouTube, Instagram, TikTok, apify.com, supadata.ai, ai.google.dev sono bloccati. Per verificare prezzi o fare prove servono host aggiunti all'ambiente.
- Waitrose, YouTube e Instagram bloccano gli IP dei datacenter (Cloudflare, GitHub Actions, cloud). Le soluzioni: servizi che scaricano per conto nostro (Gemini per YouTube, Apify per i social) oppure il PC di casa.
- Log del server: `wrangler tail` dà 403 con il token attuale; funziona invece l'API Workers Logs (`POST /accounts/<id>/workers/observability/telemetry/query`, filtro su `$metadata.message` contiene "library").

### Lezioni dal primo avvio della Biblioteca (dic 2026)
- `gemini-2.5-flash` non è più disponibile per le chiavi nuove (404 "no longer available to new users"). Il Worker ora, su 404, elenca i modelli (`GET /v1beta/models`) e sceglie da solo il miglior `gemini-X-flash` (non-lite > lite, stabile > preview), lo salva in `lib:model` e rimette in coda i video falliti.
- La chiave Gemini di AI Studio **non** funziona con la YouTube Data API (401 "API keys are not supported"). Senza una chiave YouTube vera si usa solo il feed RSS, che funziona dal Worker.
- Per i canali con solo l'handle (@nome) il Worker ricava l'ID `UC…` dalla pagina del canale (link canonical / `externalId`).
- Con chiave gratuita il modello flash più nuovo (`gemini-3.8-flash`, dic 2026) risponde spesso 503 "high demand". Il Worker allora prova fino a 3 alternative, prima le "lite" (`gemini-3.5-flash-lite`, `gemini-3.1-flash-lite`), che funzionano. Il 503 non consuma i tentativi del video.
- Il primo backfill prende anche video poco tecnici (vlog, ranking di integratori): Gemini li segna "non pertinente" o ne estrae pochi consigli. Da migliorare: filtro titoli più severo.
- Gemini a volte restituisce JSON con virgole finali: si usa `parseJsonLoose` (ripara virgole e commenti).
- Apple Web Push rifiutava le notifiche con `BadWebPushTopic` (header Topic non conforme): il Topic è stato rimosso (serviva solo a raggruppare le notifiche).
- Quota gratuita Gemini: con ~1 video ogni pochi minuti si esaurisce in giornata (429), poi il Worker riprova ogni ora. In 24 ore ~40 video analizzati.
