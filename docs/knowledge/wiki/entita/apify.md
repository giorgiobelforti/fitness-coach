---
tipo: entita
aggiornato: 2026-12-06
fonti: [raw/divisione-social/03-api-commerciali.md, raw/divisione-social/19-crediti-gratuiti.md, raw/divisione-social/41-sottotitoli-nativi.md, raw/divisione-social/45-apify-attori-confronto.md, raw/divisione-social/01-mcp-claude.md, raw/divisione-social/10-verifica-incrociata.md, raw/divisione-social/60-proposta-watchlist.md, raw/ricerche-2026-12/social-instagram-tiktok.md]
stato: da-verificare
---

# Apify

## In breve
- Apify è una piattaforma di scraping con "attori" (programmi già pronti). La ricerca la considera il canale video più solido per Instagram e TikTok, perché è l'unico modo gratuito trovato che dia i file video di post altrui.
- Piano Free: **5 $ di credito al mese**, senza carta. Il credito non si accumula: a fine credito l'account si ferma fino al mese dopo, quindi **non arrivano addebiti a sorpresa**.
- Attore ufficiale per i reel Instagram: `apify/instagram-reel-scraper`. Prezzo dichiarato 2,30 $ ogni 1.000 risultati, ma le fonti discordano (1,00 o 1,30 $).
- Stima di uso: circa 1,5 $ al mese per 300 reel, 300 download TikTok e 300 trascrizioni. Dentro i 5 $ gratuiti, ma con poco margine.
- Conflitto aperto con la strategia v5: la strategia dice che gli attori della community non girano sul piano Free; la ricerca li raccomanda. Si chiude alla prima run.

## Dati chiave

| Dato | Valore | [V]/[NV] | Data |
|---|---|---|---|
| Piano Free, credito | 5 $ al mese, senza carta, non riportati al mese dopo | V (due fonti; pagina ufficiale non letta) | 2026-12-04 |
| Credito esaurito | account fermo fino al mese successivo, nessun addebito | V (due fonti) | 2026-12-04 |
| `apify/instagram-reel-scraper` (ufficiale) | 2,30 $ ogni 1.000 risultati (listing) | V con conflitto | 2026-12-04 |
| Stesso attore, altri prezzi | 1,00 $ o 1,30 $ ogni 1.000 (altre pagine) | NV | 2026-12-04 |
| Hashtag scraper Instagram | 2,30 $ nello store, 1,90 $ nella pagina prezzi | NV | 2026-12-04 |
| 300 reel Instagram al mese | circa 0,69 $ (a 2,30 $ ogni 1.000) | V (calcolo) | 2026-12-04 |
| 300 reel + 300 download TikTok + 300 trascrizioni | circa 1,53 $ al mese (0,69 + 0,30 + 0,54) | stima | 2026-12-04 |
| `lurkapi/tiktok-video-downloader` | 1,00 $ per download riuscito, senza filigrana; billing non chiaro | NV | 2026-12-04 |
| `mu0i/tiktok-transcripts` | da 1,80 $ ogni 1.000, solo sottotitoli, niente AI | V (snippet) | 2026-12-04 |
| `clockworks/tiktok-scraper` | pay-per-event: 0,006 $ per risultato più 0,001 $ per download; aumenti segnalati | NV | 2026-12-04 |
| `apidojo/instagram-scraper` | 0,50 $ ogni 1.000; circa 0,0005 $ per URL | V (snippet) | 2026-12-04 |
| TikTok video, prezzo | 10 $ ogni 1.000 (titolo di una issue) oppure 1 $ (store) | NV | 2026-12-04 |
| Link video Instagram | URL firmato che scade in poche ore: salvare il file subito | V (issue pubbliche) | 2026-12-04 |
| Attori per trascrizione dei reel Instagram | nessuno con prezzo verificato | NV | 2026-12-04 |
| Apify MCP, endpoint | `mcp.apify.com`, parametro `tools=` (non `actors=`); serve token | V | 2026-12-04 |

## Per noi
- Apify resta il canale per i **file video** di Instagram e TikTok. Il link del video scade in poche ore: il Worker deve scaricare e salvare il file subito dopo la run.
- Ogni run deve avere un **tetto di spesa** (`maxTotalChargeUsd`). In [costi.md](../costi.md) il tetto è 0,5 $ per run.
- Prima di usare un attore: test con 20 risultati e controllo del consumo. Gli attori cambiano campi e prezzi.
- Regola della strategia v5 ([strategia-social](../analisi/strategia-social.md), punto 0.4): sul Free si usano attori ufficiali `apify/*`. Clockworks è pay-per-event e va provato alla prima run. Se il credito non si consuma o l'attore è limitato a demo, TikTok passa al Piano B (PC Windows).
- Instagram non espone sottotitoli automatici dei reel: il testo si ricava dall'audio con Gemini o Workers AI, non dalle caption native ([sottotitoli-nativi](../concetti/sottotitoli-nativi.md)).
- Apify lavora su post pubblici: non usa né richiede l'account Instagram principale dell'utente.

## Contraddizioni e dubbi
- **Prezzo del reel Instagram:** 2,30 $, 1,00 $ o 1,30 $ ogni 1.000 (fonti 03, 45, 60). Il costo mensile va da 0,30 a 0,69 $ per 300 reel. Si chiude solo sulla pagina prezzi di Apify, che non è stata letta.
- **Attori della community sul Free:** 45 consiglia `lurkapi`, `zaver` e `mu0i`. La strategia v5 (sezione 0-ter, dossier 63 e 64) dice che probabilmente non sono usabili sul Free (demo o affitto). Il Piano A della 64 conta Clockworks dentro i 5 $, cosa non ancora provata.
- **TikTok video:** 10 $ ogni 1.000 (issue) contro 1 $ (store), fonte 03.
- **Costo download Clockworks:** il dato è incompleto, nessuna cifra verificata (03, 41).
- **Versione dell'MCP Apify:** v0.23.3 del 2026-12-03 oppure v0.15.0 del 2026-08-19. Dettagli in [mcp-server](mcp-server.md).
- **Chiamate di prova:** il dominio apify.com non si è risolto dalla sessione di ricerca: tutti i prezzi vengono da snippet o da pagine di terzi.

## Collegamenti
- Pagine wiki: [Crediti gratuiti](../concetti/crediti-gratuiti.md), [Supadata](supadata.md), [ScrapeCreators](scrapecreators.md), [TranscriptFetch](transcriptfetch.md), [MCP server](mcp-server.md), [Instagram](instagram.md), [TikTok](tiktok.md), [Trascrizione video](../concetti/trascrizione-video.md), [Sottotitoli nativi](../concetti/sottotitoli-nativi.md), [Blocco IP datacenter](../concetti/blocco-ip-datacenter.md)
- Analisi e operativi: [strategia-social](../analisi/strategia-social.md), [costi](../costi.md)
- Sintesi delle fonti: [03 API commerciali](../fonti/03-api-commerciali.md), [45 confronto attori](../fonti/45-apify-attori-confronto.md), [19 crediti gratuiti](../fonti/19-crediti-gratuiti.md), [41 sottotitoli nativi](../fonti/41-sottotitoli-nativi.md), [10 verifica incrociata](../fonti/10-verifica-incrociata.md)
- Raw: [raw/divisione-social/03-api-commerciali.md](../../raw/divisione-social/03-api-commerciali.md), [raw/divisione-social/45-apify-attori-confronto.md](../../raw/divisione-social/45-apify-attori-confronto.md), [raw/divisione-social/19-crediti-gratuiti.md](../../raw/divisione-social/19-crediti-gratuiti.md)
