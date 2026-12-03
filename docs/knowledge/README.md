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

## Lezioni apprese
- Questo ambiente cloud ha rete limitata: YouTube, Instagram, TikTok, apify.com, supadata.ai, ai.google.dev sono bloccati. Per verificare prezzi o fare prove servono host aggiunti all'ambiente.
- Waitrose, YouTube e Instagram bloccano gli IP dei datacenter (Cloudflare, GitHub Actions, cloud). Le soluzioni: servizi che scaricano per conto nostro (Gemini per YouTube, Apify per i social) oppure il PC di casa.
- Log del server: `wrangler tail` dà 403 con il token attuale; funziona invece l'API Workers Logs (`POST /accounts/<id>/workers/observability/telemetry/query`, filtro su `$metadata.message` contiene "library").
