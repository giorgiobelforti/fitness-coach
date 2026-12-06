---
tipo: entita
aggiornato: 2026-12-06
fonti: [raw/divisione-social/02-open-source.md, raw/divisione-social/04-api-ufficiali.md, raw/divisione-social/07-community-rischi.md, raw/divisione-social/10-verifica-incrociata.md, raw/divisione-social/14-endpoint-web-tiktok.md, raw/divisione-social/28-windows-piano-b.md, raw/divisione-social/41-sottotitoli-nativi.md, raw/divisione-social/45-apify-attori-confronto.md, raw/divisione-social/62-via-del-consenso.md, raw/divisione-social/64-verifica-brief-v5.md, raw/ricerche-2026-12/social-instagram-tiktok.md]
stato: da-verificare
---

# TikTok

## In breve
- TikTok non ha un'API ufficiale utile per leggere i video di terzi. La Display API legge solo i propri video; la Research API è riservata agli accademici.
- Per i video si usa un fornitore esterno (Apify, `clockworks/tiktok-scraper`) o yt-dlp da PC di casa. La pagina web del video contiene anche i sottotitoli nativi (WebVTT).
- Da settembre 2026 la pagina web può rispondere con una sfida JavaScript, e il cambio di versione del browser simulato (`--impersonate`) conta molto.
- Il prezzo di Clockworks non è chiaro: ci sono tre modelli diversi nello stesso periodo.
- Come per Instagram, si usano solo profili anonimi o dedicati, mai quello principale.

## Dati chiave

| Dato | Valore | Fonte | [V]/[NV] | Data |
|---|---|---|---|---|
| API ufficiali | Display API: solo i propri video. Research API: solo accademici non profit di USA e UE | [04](../fonti/04-api-ufficiali.md) | [NV] | 2026-12-04 |
| Pagina video | `GET www.tiktok.com/@i/video/{id}`: JSON con `playAddr`, `music.playUrl`, `subtitleInfos` | [14](../fonti/14-endpoint-web-tiktok.md) | [V] codice cobalt; stato attuale [NV] | 2026-12-04 |
| Sfida JavaScript | pagina di circa 1 KB = sfida. Il cookie di sfida scade in circa 2 secondi | [14](../fonti/14-endpoint-web-tiktok.md) | [V] codice e issue | 2026-12-04 |
| Rottura del 1 settembre 2026 | risposta di 537 byte con chrome-150. Con chrome-146 circa 400 KB (issue yt-dlp #17604) | [14](../fonti/14-endpoint-web-tiktok.md), [02](../fonti/02-open-source.md) | [V] issue | 2026-09-01 |
| Cookie legato all'user-agent | funziona solo con lo stesso user-agent che l'ha generato (issue #18045) | [14](../fonti/14-endpoint-web-tiktok.md) | [V] issue | 2026-11 |
| Lista video di un profilo | `embed/@user` per il secUid, poi `api/creator/item_list`. Finestra di 7 giorni nel codice. Issue #17500: errore circa 1 volta su 3 | [14](../fonti/14-endpoint-web-tiktok.md) | codice [V]; funzionamento [NV] | 2026-08-21 |
| Target di impersonation su Windows | `chrome-146` indicato come funzionante nel brief. Su Windows non confermato. Workaround: curl_cffi 0.16.0 | [28](../fonti/28-windows-piano-b.md), [64](../fonti/64-verifica-brief-v5.md) | [NV] | 2026-12-04 |
| `downloadAddr` grezzo | 403 senza cookie (dichiarato nel dossier di ricerca) | [raw](../../raw/ricerche-2026-12/social-instagram-tiktok.md) | [NV] | 2026-12-03 |
| Clockworks `tiktok-scraper` | pay-per-event: 0,006 $ per risultato e 0,001 $ per download. 300 video: 0,90–3,00 $ | [45](../fonti/45-apify-attori-confronto.md) | [NV] | 2026-12-04 |
| Clockworks, modelli di prezzo | (a) 0,005 $ di avvio + 0,003 $ per risultato + 0,001 $ per download; (b) 0,006 $ + 0,0035 $ per risultato; (c) "da 1,70 $ per 1.000" | [10](../fonti/10-verifica-incrociata.md) | [NV] | 2026-12-04 |
| `lurkapi/tiktok-video-downloader` | 1,00 $ per download riuscito, senza filigrana. Fatturazione non chiara | [45](../fonti/45-apify-attori-confronto.md) | [NV] | 2026-12-04 |
| `mu0i/tiktok-transcripts` | da 1,80 $ per 1.000, solo sottotitoli, niente AI | [45](../fonti/45-apify-attori-confronto.md) | [V] snippet | 2026-12-04 |
| Sottotitoli nativi | `subtitleInfos` in WebVTT. Auto-caption TikTok lanciate ad aprile 2021 (inglese USA, giapponese) | [41](../fonti/41-sottotitoli-nativi.md) | [V] codice e newsroom | 2026-12-04 |
| Gemini e link TikTok | Gemini accetta come URL solo YouTube. Per TikTok bisogna scaricare il file e caricarlo | [raw](../../raw/ricerche-2026-12/social-instagram-tiktok.md) | [NV] (ricerca) | 2026-12-03 |
| Termini: raccolta automatica | vietata senza approvazione scritta (fonti secondarie) | [07](../fonti/07-community-rischi.md) | [NV] | 2026-12-04 |
| Opt-out AI di TikTok | 19 passi, clip per clip (studio di un fornitore) | [62](../fonti/62-via-del-consenso.md) | [NV] | 2026-05 |
| Creator con profilo verificato | `squatuniversity` e `theprehabguys` | [raw](../../raw/ricerche-2026-12/social-instagram-tiktok.md) | [NV] (verifica dell'agente) | 2026-12-03 |

## Per noi
- **Video:** prima prova con Clockworks sul piano Free, con tetto di spesa per run (`maxTotalChargeUsd`). Se il credito non copre il lavoro o l'attore è limitato alle demo, si passa al Piano B (yt-dlp dal PC Windows di casa).
- **Sottotitoli:** prima si prova `subtitleInfos` con yt-dlp, da casa e senza login (`--write-subs --sub-langs it,en --skip-download`). Se è vuoto, si usa Whisper su Workers AI sull'mp4. Vedi [Sottotitoli nativi](../concetti/sottotitoli-nativi.md).
- **Download:** non dal Worker, che ha IP di datacenter ([Blocco IP datacenter](../concetti/blocco-ip-datacenter.md)).
- **Cookie:** niente cookie. Se servono, un profilo di browser dedicato, mai quello principale ([Profilo dedicato](../concetti/profilo-dedicato.md)).
- **Riserve:** tikwm.com e i siti di download non sono verificati (dominio non risolto) e hanno rischio alto. Non contare su di loro ([14](../fonti/14-endpoint-web-tiktok.md)).
- **Costo del Piano A:** la stima del brief v5 è 1,5–2 $ al mese tra Instagram e TikTok, da misurare alla prima run. Dentro i 5 $ gratuiti di Apify.

## Contraddizioni e dubbi
- **Costo Clockworks:** 0,90–3,00 $ per 300 video ([45](../fonti/45-apify-attori-confronto.md)) contro "circa 0,3–0,6 $" nel brief ([64](../fonti/64-verifica-brief-v5.md)). Una variante pay-per-event dà circa 2,10 $ ([45](../fonti/45-apify-attori-confronto.md)).
- **Piano Free:** il brief v5 conta su Clockworks dentro i 5 $ gratuiti. Gli attori della community (lurkapi, mu0i, zaver) probabilmente non girano sul Free ([64](../fonti/64-verifica-brief-v5.md), §0-ter).
- **Target `chrome-146`:** "funzionante" nel brief, [NV] su Windows ([28](../fonti/28-windows-piano-b.md)). Va testato sul PC prima di contare su di lui.
- **Sottotitoli senza login:** "leggibili senza login" ([41](../fonti/41-sottotitoli-nativi.md)), ma un video su due o tre può richiedere login (cobalt #1553, dato qualitativo) ([14](../fonti/14-endpoint-web-tiktok.md)). Per i video con limiti di età non ci sono sottotitoli anonimi.
- **oEmbed TikTok:** la ricerca di dicembre dice che restituisce titolo, autore e miniatura. Nell'esempio ufficiale mancano titolo e autore ([12](../fonti/12-oembed-embed.md)). Vedi [oEmbed](../concetti/oembed.md).
- **Scadenza dei link:** i link TikTok dipendono dalla sessione che li ha risolti. Senza gli stessi header o cookie danno 403. La durata va da qualche ore a 48 ore ([07](../fonti/07-community-rischi.md)).
- **Firma X-Bogus:** una sola segnalazione di risposta 200 con corpo vuoto ([07](../fonti/07-community-rischi.md)). Non confermata.

## Collegamenti
- Pagine wiki: [Instagram](instagram.md), [Apify](apify.md), [yt-dlp](yt-dlp.md), [cobalt](cobalt.md), [RSSHub](rsshub.md), [Gemini](gemini.md), [Workers AI](workers-ai.md), [PC Windows](pc-windows.md), [GitHub Actions](github-actions.md), [ScrapeCreators](scrapecreators.md), [TranscriptFetch](transcriptfetch.md), [Supadata](supadata.md).
- Concetti: [Sottotitoli nativi](../concetti/sottotitoli-nativi.md), [oEmbed](../concetti/oembed.md), [Blocco IP datacenter](../concetti/blocco-ip-datacenter.md), [Profilo dedicato](../concetti/profilo-dedicato.md), [Termini e rischi legali](../concetti/termini-e-rischi-legali.md), [Trascrizione video](../concetti/trascrizione-video.md).
- Analisi e operativi: [Strategia social](../analisi/strategia-social.md), [Costi](../costi.md), [Roadmap](../roadmap.md).
- Fonti: [04](../fonti/04-api-ufficiali.md), [14](../fonti/14-endpoint-web-tiktok.md), [28](../fonti/28-windows-piano-b.md), [41](../fonti/41-sottotitoli-nativi.md), [45](../fonti/45-apify-attori-confronto.md), [64](../fonti/64-verifica-brief-v5.md).
- Raw: [14-endpoint-web-tiktok.md](../../raw/divisione-social/14-endpoint-web-tiktok.md), [41-sottotitoli-nativi.md](../../raw/divisione-social/41-sottotitoli-nativi.md), [45-apify-attori-confronto.md](../../raw/divisione-social/45-apify-attori-confronto.md).
