---
tipo: concetto
aggiornato: 2026-12-06
fonti: [raw/divisione-social/19-crediti-gratuiti.md, raw/divisione-social/03-api-commerciali.md, raw/divisione-social/10-verifica-incrociata.md, raw/divisione-social/45-apify-attori-confronto.md, raw/divisione-social/60-proposta-watchlist.md, raw/divisione-social/64-verifica-brief-v5.md, raw/ricerche-2026-12/social-instagram-tiktok.md]
stato: da-verificare
---

# Crediti gratuiti

## In breve
- Obiettivo: far girare l'accesso ai video e alle trascrizioni di Instagram e TikTok a costo zero, o quasi.
- Il credito gratuito più utile è **Apify**: 5 $ al mese, senza carta, sufficienti per circa 300 video al mese con un tetto per run.
- **Nessuna combinazione gratuita** copre 300 video con trascrizione completa ogni mese: restano circa 200 trascrizioni da fare in locale o da pagare.
- La trascrizione gratuita vera è **Workers AI (Whisper)**, a 0 € fino a circa 214 minuti al giorno, non i crediti dei fornitori.
- I crediti dei fornitori (ScrapeCreators, Supadata, TranscriptFetch) sono **riserve**, con conteggi incerti e prezzi in conflitto.

## Dati chiave

| Dato | Valore | [V]/[NV] | Data |
|---|---|---|---|
| Apify, credito mensile | 5 $ al mese, senza carta, non riportati | V (due fonti) | 2026-12-04 |
| Apify, video coperti (stima) | circa 300 video IG e TikTok | NV | 2026-12-04 |
| Supadata, piano Free | 100 crediti al mese; unità non chiara | V per il numero; NV per l'unità | 2026-12-04 |
| ScrapeCreators, iscrizione | 100 crediti una tantum, non scadono | V (più fonti) | 2026-12-04 |
| ScrapeCreators, piano mensile | 5.000 al mese (fonte terza, non confermata) | NV | 2026-12-04 |
| TranscriptFetch, piano Free | 50 o 100 crediti al mese (il README dice 50) | NV, conflitto | 2026-12-04 |
| SociaVault | 50 crediti una tantum | V (dossier 19) / NV (dossier 03) | 2026-12-04 |
| EnsembleData | 50 unità al giorno; trial o gratis non chiaro | NV | 2026-12-04 |
| HikerAPI, Lamatok | 100 richieste di prova, una tantum | NV | 2026-12-04 |
| ScraperAPI, ScrapingBee, ZenRows, Firecrawl, Browserless | crediti gratis, ma nessun endpoint social | V | 2026-12-04 |
| Browserbase | 1 ora di browser al mese; proxy non inclusi | NV | 2026-12-04 |
| Workers AI, Whisper | 46,6 neuroni al minuto; circa 214 minuti al giorno gratis | V (test dal vivo) | 2026-12-04 |
| Gemini, free tier | 20 richieste al giorno per `gemini-3.8-flash` (errore 429) | V (test) | 2026-12-06 |
| Make, piano Free | 1.000 crediti al mese | NV | 2026-12-04 |

## Per noi
- Pipeline consigliata: **Apify** per il file video (con tetto per run), **Workers AI Whisper** per la trascrizione, **Gemini a pagamento** per l'analisi (decisione dell'utente del 2026-12-06, circa 2–3 $ al mese, vedi [log](../log.md)).
- Riserve in ordine: Supadata (trascrizioni), TranscriptFetch (trascrizioni), ScrapeCreators (riserva generale). Nessuna va attivata senza leggere il prezzo sulla pagina ufficiale e senza un OK dell'utente.
- Da non usare per i video IG e TikTok: ScraperAPI, ScrapingBee, ZenRows, Scrapfly, Firecrawl, Browserless, Browserbase, Steel. Non hanno endpoint social.
- Schede RapidAPI di fornitori sconosciuti: solo per un test, mai per dati di account.
- Account multipli per moltiplicare i crediti: **escluso**. Viola le regole dei fornitori e dei social.
- I dati di salute dell'utente non vanno inviati a nessun servizio a crediti: solo contenuti pubblici dei creator.

## Contraddizioni e dubbi
- **Apify:** 5 $ al mese, ma la pagina ufficiale non è stata letta. Il consumo reale dipende dal prezzo dell'attore (2,30 $ oppure 1,00 $ ogni 1.000 per il reel Instagram).
- **Supadata:** non è chiaro se il limite di 100 è per richieste o per crediti. Il dossier 19 dice anche che un 206 costa 1 credito, cosa non riportata dal dossier 03.
- **ScrapeCreators:** il piano mensile da 5.000 crediti è in conflitto. Il dossier 10 lo considera smentito per il nostro uso.
- **TranscriptFetch:** 50 contro 100. Il dossier 60 lo segnala come voce ad alta priorità: da chiudere sulla pagina ufficiale.
- **Dossier 64, voce D (alta):** il piano A conta su Clockworks dentro i 5 $ gratuiti, ma la strategia v5 dice che gli attori della community non girano sul Free. Va provato alla prima run.
- **Dossier 64, voce A e B (alta):** Workers AI è presentato come via "lecita" a costo zero per tutta l'app. Il dossier 57 dice che l'elaborazione in UE non è dichiarata: va bene solo per contenuti pubblici dei creator.
- **Crediti come "gratis per sempre":** molti piani sono una tantum o si azzerano a fine mese. Il conteggio mensile va fatto sul consumo reale, non sul listino.

## Collegamenti
- Pagine wiki: [Apify](../entita/apify.md), [ScrapeCreators](../entita/scrapecreators.md), [Supadata](../entita/supadata.md), [TranscriptFetch](../entita/transcriptfetch.md), [Make](../entita/make.md), [Windsor AI](../entita/windsor-ai.md), [Workers AI](../entita/workers-ai.md), [Gemini](../entita/gemini.md), [Cloudflare Media Transformations](../entita/cloudflare-media-transformations.md), [MCP server](../entita/mcp-server.md), [Trascrizione video](trascrizione-video.md), [Termini e rischi legali](termini-e-rischi-legali.md), [Gemini free tier UE](gemini-free-tier-ue.md)
- Analisi e operativi: [strategia-social](../analisi/strategia-social.md), [costi](../costi.md), [fonti da monitorare](../fonti-da-monitorare.md), [log](../log.md)
- Sintesi delle fonti: [19 crediti gratuiti](../fonti/19-crediti-gratuiti.md), [03 API commerciali](../fonti/03-api-commerciali.md), [10 verifica incrociata](../fonti/10-verifica-incrociata.md), [45 confronto attori Apify](../fonti/45-apify-attori-confronto.md), [60 proposta watchlist](../fonti/60-proposta-watchlist.md), [64 verifica v5](../fonti/64-verifica-brief-v5.md)
- Raw: [raw/divisione-social/19-crediti-gratuiti.md](../../raw/divisione-social/19-crediti-gratuiti.md), [raw/divisione-social/03-api-commerciali.md](../../raw/divisione-social/03-api-commerciali.md), [raw/divisione-social/10-verifica-incrociata.md](../../raw/divisione-social/10-verifica-incrociata.md), [raw/ricerche-2026-12/social-instagram-tiktok.md](../../raw/ricerche-2026-12/social-instagram-tiktok.md)
