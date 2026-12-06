---
tipo: entita
aggiornato: 2026-12-06
fonti: [raw/divisione-social/09-permessi-e-limiti.md, raw/divisione-social/14-endpoint-web-tiktok.md, raw/divisione-social/15-rsshub-mirror-viewer.md, raw/divisione-social/28-windows-piano-b.md, raw/divisione-social/indice-dossier-2026-12-04.md]
stato: da-verificare
---

# RSSHub

## In breve
- Progetto open source che crea feed RSS a partire da siti che non ne hanno. Ha route per Instagram e TikTok.
- Per **Instagram** la route richiede un cookie di account (`INSTAGRAM_COOKIE`). Per noi è esclusa: un cookie è un account.
- Per **TikTok** la route `/tiktok/user` non richiede cookie e, secondo il codice, non usa Puppeteer. Non è stata provata dal vivo.
- Il feed può servire per gli avvisi di nuovi post. Non serve per scaricare i video.
- Self-host pesante su Windows (Docker + WSL). Non in pipeline.

## Dati chiave

| Dato | Valore | Fonte | [V]/[NV] | Data |
|---|---|---|---|---|
| `/instagram/user` | Richiede `INSTAGRAM_COOKIE`. Stories, highlights e tag richiedono cookie | [15](../fonti/15-rsshub-mirror-viewer.md) | [V] codice | 2026-12-04 |
| `/tiktok/user` | Niente Puppeteer, niente cookie. Usa ofetch e cheerio e gestisce da sola la sfida WAF. Link alla pagina del post | [15](../fonti/15-rsshub-mirror-viewer.md), [14](../fonti/14-endpoint-web-tiktok.md) | [V] codice; output reale [NV] | 2026-12-04 |
| Link al video nel feed | Il link al file video (`playAddr`) sta nella description del feed | [15](../fonti/15-rsshub-mirror-viewer.md) | [NV] (non provato) | 2026-12-04 |
| Istanza pubblica rsshub.app | Circa 200 richieste per IP all'ora. Le richieste vengono registrate | [15](../fonti/15-rsshub-mirror-viewer.md) | [NV] fonti terze | 2026-12-04 |
| Self-host su Railway | Circa 5 $/mese (piano Hobby con RSSHub più Redis) | [15](../fonti/15-rsshub-mirror-viewer.md) | [NV] | 2026-12-04 |
| Self-host su Windows | Docker Desktop + WSL2 (Windows 11 Home o Pro 21H2+, almeno 4 GB RAM). La VM WSL può occupare 3 GB o più | [28](../fonti/28-windows-piano-b.md) | [V] doc Docker; RAM [NV] | 2026-12-04 |
| Problemi di login Instagram | #14357 (febbraio 2024) e #10608 (2022), entrambe chiuse | [15](../fonti/15-rsshub-mirror-viewer.md) | [V] | 2026-12-04 |
| Variabili IG_USERNAME e IG_PASSWORD | Appartengono al pacchetto Coop Cloud, non a RSSHub | [15](../fonti/15-rsshub-mirror-viewer.md) | [V] | 2026-12-04 |
| Feed gratuiti (rss.app) | 2 feed, aggiornamento ogni 24 ore, 5 post per feed | [15](../fonti/15-rsshub-mirror-viewer.md) | [NV] FAQ | 2026-12-04 |
| OpenRSS | Feed Instagram e TikTok in beta. Limiti anti-abuso dal 30 gennaio 2026 | [15](../fonti/15-rsshub-mirror-viewer.md) | [NV] changelog | 2026-12-04 |
| Feedly | Non supporta feed Instagram | [15](../fonti/15-rsshub-mirror-viewer.md) | [V] docs Feedly | 2026-12-04 |

## Per noi
- **Instagram: no.** La route richiede un account. Per le didascalie si usano Apify o, in alternativa, le API ufficiali di Make o Windsor (vedi [Instagram](instagram.md)).
- **TikTok: prova, non pipeline.** Si può provare `/tiktok/user` su un solo profilo pubblico e leggere l'output reale. Il risultato va annotato, non attivato.
- **Avvisi di nuovi post:** si possono valutare OpenRSS o il piano gratuito di rss.app con una prova di 1–2 settimane. Non serve self-hostare RSSHub solo per questo.
- **Video:** restano Apify (fonte principale) e il PC di casa (Piano B). RSSHub non scarica video.
- **Blog e podcast:** i feed di blog, newsletter e podcast sono un tema a parte (vedi [Fonti testuali RSS](../concetti/fonti-testuali-rss.md)). Vanno controllati prima per l'opt-out TDM.
- Il self-host su PC Windows richiede Docker e WSL. È pesante: va usato solo se il percorso diretto con yt-dlp non regge (vedi [PC Windows](pc-windows.md)).

## Contraddizioni e dubbi
- **Dove gira `/tiktok/user`:** [14](../fonti/14-endpoint-web-tiktok.md) dice "va ospitato su Node". [28](../fonti/28-windows-piano-b.md) parla di Docker su Windows. Sono due ambienti diversi per lo stesso servizio.
- **Puppeteer:** una versione precedente del dossier 15 diceva che la route TikTok usa Puppeteer. La correzione dell'ondata 3-bis dice di no. Vale la correzione.
- **PR #15384:** citata come riferimento Instagram, ma riguarda `/twitter/likes`. La correzione lo segnala.
- **Output reale:** nessuna prova dal vivo. rsshub.app non si apriva dall'ambiente di ricerca (vedi [Limiti dell'ambiente di ricerca](../concetti/limiti-ambiente-ricerca.md)).

## Collegamenti
- Wiki: [Instagram](instagram.md), [TikTok](tiktok.md), [yt-dlp](yt-dlp.md), [Apify](apify.md), [PC Windows](pc-windows.md), [Fonti testuali RSS](../concetti/fonti-testuali-rss.md), [Termini e rischi legali](../concetti/termini-e-rischi-legali.md), [Strategia social](../analisi/strategia-social.md).
- Fonti wiki: [09](../fonti/09-permessi-e-limiti.md), [14](../fonti/14-endpoint-web-tiktok.md), [15](../fonti/15-rsshub-mirror-viewer.md), [28](../fonti/28-windows-piano-b.md).
- Raw: [15](../../raw/divisione-social/15-rsshub-mirror-viewer.md), [14](../../raw/divisione-social/14-endpoint-web-tiktok.md), [28](../../raw/divisione-social/28-windows-piano-b.md).
