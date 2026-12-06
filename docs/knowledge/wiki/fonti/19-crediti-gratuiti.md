---
tipo: fonte
aggiornato: 2026-12-06
fonti: [raw/divisione-social/19-crediti-gratuiti.md]
stato: attuale
---

# Crediti gratuiti dei fornitori (Instagram e TikTok)

## In breve
- Per circa 300 video al mese (Instagram e TikTok, con URL), l'unico credito gratuito ricorrente adatto ai video è **Apify**: 5 $ al mese, senza carta.
- **Supadata** dà 100 trascrizioni al mese, ma non dà l'URL o il file del video.
- **ScrapeCreators** dà 100 crediti all'iscrizione. Il piano da 5.000 al mese è una fonte terza non verificata.
- Nessuna combinazione gratuita copre 300 video con trascrizione completa ogni mese: restano circa 200 trascrizioni da pagare o fare in locale.
- I siti ufficiali non si aprivano dalla sessione: i dati vengono da snippet di ricerca e da fonti terze.

## Dati chiave

| Dato | Valore | [V]/[NV] | Data |
|---|---|---|---|
| Apify Free, credito mensile | 5 $ al mese, senza carta, non riportato | V | 2026-12-04 |
| Apify, video coperti gratis (stima) | circa 300 video IG e TikTok | NV | 2026-12-04 |
| Apify, prezzo reel Instagram | 2,30 $ ogni 1000 (listing); una pagina dice "da 1,00 $" | NV | 2026-12-04 |
| Supadata Free | 100 richieste o crediti al mese (unità non chiara) | V | 2026-12-04 (ondata 6) |
| Supadata, trascrizione nativa | 1 credito; generata 2 crediti al minuto | V | 2026-12-04 (ondata 6) |
| Supadata, risposta 206 | addebitato 1 credito anche senza testo | V | 2026-12-04 (ondata 6) |
| ScrapeCreators, iscrizione | 100 crediti, una tantum, non scadono | V (pagina ufficiale) | 2026-12-04 |
| ScrapeCreators, piano mensile | 5.000 al mese (fonte terza) | NV | 2026-12-04 |
| ScrapeCreators, trascrizione TikTok con AI | +10 crediti (blog) oppure 1 credito fino a 120 s (pagina video) | NV | 2026-12-04 (ondata 6) |
| SociaVault | 50 crediti una tantum | V | 2026-12-04 |
| TranscriptFetch | 100 crediti al mese (una fonte dice 50) | NV | 2026-12-04 |
| EnsembleData | 50 unità al giorno, trial o gratis per sempre non chiaro | NV | 2026-12-04 |
| HikerAPI, Lamatok | 100 richieste di prova, una tantum | NV | 2026-12-04 |
| ScraperAPI, ScrapingBee, ZenRows, Firecrawl, Browserless | crediti gratis, ma nessun endpoint social | V (crediti) | 2026-12-04 |
| Browserbase | 1 ora di browser al mese; proxy non inclusi | NV | 2026-12-04 |

## Conclusioni e raccomandazioni della fonte
1. Apify resta la base. Mettere un tetto per run (`maxTotalChargeUsd`), perché il credito gratuito finisce.
2. Supadata Free per le trascrizioni (100 al mese). Prima di contarlo, verificare il costo della trascrizione nativa per IG e TikTok.
3. ScrapeCreators come riserva e test: fare 20 post di prova per capire se i crediti sono mensili.
4. Non usare ScraperAPI, ScrapingBee, ZenRows, Scrapfly, Firecrawl, Browserless, Browserbase e Steel per i video IG e TikTok.
5. Schede RapidAPI di fornitori sconosciuti: solo per un test, mai per dati di account.
6. Prima di decidere, abilitare i domini ufficiali nella rete della sessione e rifare la verifica.

## Correzioni successive
- **Verifica ondata 2-bis (2026-12-04):** ScrapeCreators risolto come una tantum (fonti terze). Apify Free da 5 $ confermato da due fonti. Restano NV i prezzi per evento di Clockworks e di Apify Instagram, TranscriptFetch ed EnsembleData.
- **Ondata 6 (2026-12-04):** letti i README ufficiali su GitHub. Supadata: endpoint `GET /v1/transcript` con `mode=native`. Il piano gratuito conta "requests" e l'unità non è chiara, quindi la voce "100 crediti" è da rivedere. ScrapeCreators: crediti gratuiti in conflitto (100, 1.000 o 10.000). I domini docs.supadata.ai e docs.scrapecreators.com non risolvono.

## Pagine wiki collegate
- [Apify](../entita/apify.md), [Supadata](../entita/supadata.md), [ScrapeCreators](../entita/scrapecreators.md), [TranscriptFetch](../entita/transcriptfetch.md)
- [Crediti gratuiti](../concetti/crediti-gratuiti.md), [Trascrizione video](../concetti/trascrizione-video.md)
- [Costi](../costi.md)

## Fonte grezza
- [raw/divisione-social/19-crediti-gratuiti.md](../../raw/divisione-social/19-crediti-gratuiti.md)
