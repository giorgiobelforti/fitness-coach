---
tipo: fonte
aggiornato: 2026-12-06
fonti: [raw/divisione-social/45-apify-attori-confronto.md]
stato: attuale
---

# Attori Apify per Instagram e TikTok (confronto del 2026-12-04)

## In breve
- Confronto di attori Apify per 4 compiti: reel Instagram con URL video, video TikTok con download, trascrizione, singolo post da URL.
- Per 300 risultati al mese il costo è basso: quasi tutti sotto 1 $ al mese.
- Il credito gratuito Apify (5 $/mese) basta per l'uso previsto, se si scelgono gli attori giusti.
- Punto debole: il link video firmato di Instagram scade in poche ore. Va salvato subito.
- Quasi tutti i prezzi vengono da snippet o da pagine di terzi. Prima di spendere, ricontrollare sulla pagina Apify.

## Dati chiave
| Dato | Valore | [V]/[NV] | Data |
|---|---|---|---|
| Credito gratuito Apify | 5 $ al mese, non riportati al mese dopo | [V] da più snippet; pagina ufficiale non letta | 2026-12-04 |
| apify/instagram-reel-scraper (ufficiale) | 2,30 $ per 1.000 (altre pagine dicono 1,00 o 1,30 $: conflitto) | [V] snippet, prezzo in conflitto | 2026-12-04 |
| Link videoUrl firmato di Instagram | scade in poche ore | [V] issue pubbliche dell'attore ufficiale | 2026-12-04 |
| lurkapi/tiktok-video-downloader | 1,00 $ per download riuscito, senza filigrana | [NV] billing non chiaro | 2026-12-04 |
| mu0i/tiktok-transcripts | da 1,80 $ per 1.000, solo sottotitoli del video, niente AI | [V] snippet | 2026-12-04 |
| clockworks/tiktok-scraper | pay-per-event: 0,006 $ per risultato (free), più 0,001 $ per download; segnalati forti aumenti | [NV] | 2026-12-04 |
| apidojo/instagram-scraper | 0,50 $ per 1.000; 1 URL = 1 item (circa 0,0005 $) | [V] snippet | 2026-12-04 |
| Costo di 300 reel IG + 300 download TikTok + 300 trascrizioni | circa 1,53 $ al mese (0,69 + 0,30 + 0,54) | [stima] | 2026-12-04 |
| Attori Instagram per trascrizione dei reel | nessuno con prezzo verificato | [NV] | 2026-12-04 |

## Conclusioni e raccomandazioni della fonte
- **Instagram reel (principale):** `apify/instagram-reel-scraper`, ufficiale, circa 0,69 $ al mese per 300. Salvare il file subito dopo il run.
- **Instagram reel (riserva):** `zaver.api/instagram-reel-scraper` (0,99 $, dichiara MP4 diretto), oppure `apidojo/instagram-scraper` (0,50 $) con piano a pagamento.
- **TikTok con download (principale):** `lurkapi/tiktok-video-downloader`, circa 0,30 $ al mese. Test di 20 video prima dell'uso.
- **Clockworks:** solo con un tetto di spesa (`maxTotalChargeUsd`).
- **Trascrizione TikTok:** `mu0i/tiktok-transcripts`. Riserva con Whisper: `clockworks/tiktok-transcript-extractor` o `tubetext/tiktok-transcript`.
- **Singolo post:** `apidojo/instagram-scraper`.
- **Prima di tutto:** test di 20 risultati per attore, con tetto di spesa per run.

## Correzioni successive
Nessuna nel testo.

## Pagine wiki collegate
- [Apify](../entita/apify.md), [Instagram](../entita/instagram.md), [TikTok](../entita/tiktok.md)
- [Trascrizione video](../concetti/trascrizione-video.md)
- [Costi](../costi.md)

## Fonte grezza
- [45-apify-attori-confronto.md](../../raw/divisione-social/45-apify-attori-confronto.md)
