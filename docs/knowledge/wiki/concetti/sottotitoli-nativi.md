---
tipo: concetto
aggiornato: 2026-12-06
fonti: [raw/divisione-social/02-open-source.md, raw/divisione-social/10-verifica-incrociata.md, raw/divisione-social/13-endpoint-web-instagram.md, raw/divisione-social/14-endpoint-web-tiktok.md, raw/divisione-social/41-sottotitoli-nativi.md, raw/divisione-social/45-apify-attori-confronto.md, raw/ricerche-2026-12/social-instagram-tiktok.md]
stato: da-verificare
---

# Sottotitoli nativi (TikTok e Instagram)

## In breve
- TikTok ha sottotitoli automatici leggibili senza login, in WebVTT. Yt-dlp li prende da tre punti. La via più semplice è la pagina web del video (`subtitleInfos`), che passa dalla sfida JavaScript di TikTok.
- Instagram non espone i sottotitoli automatici dei reel: né la Graph API né yt-dlp hanno un campo per la trascrizione. La caption è il testo scritto dal creator.
- Non sappiamo quanti video TikTok hanno i sottotitoli: la quota non è stata misurata.
- Quando mancano, la trascrizione va fatta da noi, con Whisper su Workers AI (riserva) o con un fornitore a pagamento.

## Dati chiave

| Dato | Valore | Fonte | [V]/[NV] | Data |
|---|---|---|---|---|
| `subtitleInfos` (pagina web TikTok) | percorso C di yt-dlp. Formato `webvtt`. Se manca `Url` la voce viene scartata | [41](../fonti/41-sottotitoli-nativi.md) | [V] codice letto; funzionamento attuale [NV] | 2026-12-04 |
| `cla_info.caption_infos` (feed TikTok) | percorso B: dati dall'API dell'app | [41](../fonti/41-sottotitoli-nativi.md) | [V] codice; funzionamento [NV] | 2026-12-04 |
| `auto_captions` (API app TikTok) | percorso A: richiede `app_info` configurato | [41](../fonti/41-sottotitoli-nativi.md) | [V] codice; funzionamento [NV] | 2026-12-04 |
| Campo `Source: ASR` | visto in un'issue. yt-dlp lo ignora | [41](../fonti/41-sottotitoli-nativi.md) | [V] | 2026-12-04 |
| Nome del campo | `subtitleInfos` (non `captionInfos`, che non esiste nel codice) | [41](../fonti/41-sottotitoli-nativi.md) | [V] | 2026-12-04 |
| Auto-caption TikTok | lanciate ad aprile 2021 (inglese USA e giapponese) | [41](../fonti/41-sottotitoli-nativi.md) | [V] newsroom TikTok | 2021-04 |
| Auto-caption Instagram | attive di default per i creator nei video caricati, dal 2022. Non esposte via API | [41](../fonti/41-sottotitoli-nativi.md) | [V] blog Instagram | 2022 |
| Caricamento SRT su reel Instagram | non possibile (fonte RNIB) | [41](../fonti/41-sottotitoli-nativi.md) | [V] fonte; data [NV] | — |
| Quota di video con sottotitoli | non trovata | [41](../fonti/41-sottotitoli-nativi.md) | [NV] | 2026-12-04 |
| Apify Clockworks, `subtitleLinks` | campo `videoMeta.subtitleLinks[].downloadLink`. Richiede account Apify e crediti | [41](../fonti/41-sottotitoli-nativi.md), [45](../fonti/45-apify-attori-confronto.md) | campo [V] dalla doc (snippet); copertura [NV] | 2026-12-04 |
| `mu0i/tiktok-transcripts` | da 1,80 $ per 1.000, solo sottotitoli del video | [45](../fonti/45-apify-attori-confronto.md) | [V] snippet | 2026-12-04 |
| TranscriptFetch | 50–100 crediti al mese gratis; 0,01 $ a caption | [41](../fonti/41-sottotitoli-nativi.md) | [NV] fonti discordanti | 2026-12-04 |
| Supadata | piano gratuito 100 crediti al mese; trascrizione esistente 1 credito; generata con AI 2 crediti al minuto | [10](../fonti/10-verifica-incrociata.md) | [NV] | 2026-12-04 |
| ScrapeCreators | richiede chiave API; fallback AI a pagamento | [41](../fonti/41-sottotitoli-nativi.md) | [NV] | 2026-12-04 |
| Whisper su Workers AI | 46,6 neuroni al minuto. Circa 214 minuti di audio al giorno gratis (10.000 neuroni) | [raw](../../raw/ricerche-2026-12/social-instagram-tiktok.md) | [V] test pratico del 2026-12-04 | 2026-12-04 |
| Sfida JavaScript di TikTok | risolta a marzo 2026; rotta in parte a settembre 2026 (issue yt-dlp #17604) | [41](../fonti/41-sottotitoli-nativi.md) | [V] issue | 2026-09 |

## Per noi
- **TikTok, prima scelta a costo zero:** provare `subtitleInfos` con yt-dlp, da PC di casa e senza login: `--impersonate chrome --write-subs --sub-langs it,en --skip-download`. Se non risponde, il fallback è `cla_info`.
- **Misurare la quota:** su 50 video di creator pubblici, contare quanti hanno `subtitleInfos` non vuoti e quanti hanno `Source: ASR`. È il dato che manca.
- **Instagram:** non contare sulle caption native. Il testo del parlato viene dall'audio: Gemini a pagamento, o Whisper su Workers AI come riserva.
- **Apify:** se serve un fallback TikTok già pronto, il campo da leggere è `videoMeta.subtitleLinks[].downloadLink` di Clockworks.
- **Non usare** ScrapeCreators o TranscriptFetch per ora: serve una chiave e i crediti gratis non sono chiari.
- **Il Worker non fa questo download:** ha IP di datacenter ([Blocco IP datacenter](blocco-ip-datacenter.md)).

## Contraddizioni e dubbi
- **Accesso senza login:** "leggibili senza login" per TikTok, ma un video su due o tre con limiti di età richiede login (cobalt #1553, dato qualitativo) ([14](../fonti/14-endpoint-web-tiktok.md)).
- **Trascrizione di Instagram:** la fonte 41 dice Gemini. La strategia v5 usa Whisper su Workers AI con l'mp4 diretto, come riserva e per la ricerca ([strategia](../analisi/strategia-social.md), punto 4).
- **Campo di Clockworks:** indicato nella doc, ma la copertura dei sottotitoli è [NV] ([10](../fonti/10-verifica-incrociata.md)).
- **Quota:** nessun dato. Non si può dire quanti video TikTok hanno sottotitoli.
- **Target di impersonation:** la sfida cambia con la versione del browser. Il target `chrome-150` rompe le risposte, `chrome-146` funziona ([14](../fonti/14-endpoint-web-tiktok.md)). Su Windows va testato.
- **Terzi a pagamento:** i prezzi di Supadata e TranscriptFetch sono [NV] ([10](../fonti/10-verifica-incrociata.md), [41](../fonti/41-sottotitoli-nativi.md)).
- **Endpoint web:** cambiano spesso. Nessun test diretto su tiktok.com e instagram.com dalla rete della ricerca ([41](../fonti/41-sottotitoli-nativi.md)).

## Collegamenti
- Pagine wiki: [TikTok](../entita/tiktok.md), [Instagram](../entita/instagram.md), [yt-dlp](../entita/yt-dlp.md), [Apify](../entita/apify.md), [ScrapeCreators](../entita/scrapecreators.md), [TranscriptFetch](../entita/transcriptfetch.md), [Supadata](../entita/supadata.md), [Gemini](../entita/gemini.md), [Workers AI](../entita/workers-ai.md).
- Concetti: [Trascrizione video](trascrizione-video.md), [Blocco IP datacenter](blocco-ip-datacenter.md), [oEmbed](oembed.md).
- Analisi e operativi: [Strategia social](../analisi/strategia-social.md), [Costi](../costi.md).
- Fonti: [41](../fonti/41-sottotitoli-nativi.md), [14](../fonti/14-endpoint-web-tiktok.md), [13](../fonti/13-endpoint-web-instagram.md), [45](../fonti/45-apify-attori-confronto.md), [10](../fonti/10-verifica-incrociata.md).
- Raw: [41-sottotitoli-nativi.md](../../raw/divisione-social/41-sottotitoli-nativi.md), [14-endpoint-web-tiktok.md](../../raw/divisione-social/14-endpoint-web-tiktok.md), [social-instagram-tiktok.md](../../raw/ricerche-2026-12/social-instagram-tiktok.md).
