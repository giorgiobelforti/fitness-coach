---
tipo: entita
aggiornato: 2026-12-06
fonti: [raw/divisione-social/01-mcp-claude.md, raw/divisione-social/02-open-source.md, raw/divisione-social/13-endpoint-web-instagram.md, raw/divisione-social/14-endpoint-web-tiktok.md, raw/divisione-social/25-windsor-ai-e-mcp-trascrizioni.md, raw/divisione-social/46-pc-proxy-on-demand.md, raw/divisione-social/60-proposta-watchlist.md]
stato: da-verificare
---

# cobalt

## In breve
- Server open source (imputnet/cobalt, licenza AGPL-3.0) che scarica video e audio da molti siti, con una API HTTP semplice.
- Il codice contiene i servizi per Instagram (`instagram.js`) e TikTok (`tiktok.js`). Il README di installazione non li cita.
- Per Instagram ci sono segnali negativi recenti (issue #1587, agosto 2026). Per TikTok c'è un caso di video con età limitata (issue #1553).
- Il server pubblico cobalt.tools, secondo una fonte secondaria, non fa più YouTube da metà 2025. Ogni uso va su un server nostro.
- Oggi non è nella pipeline. È un'opzione solo per il caso "push" con risposta in pochi secondi, che richiederebbe un dominio.

## Dati chiave

| Dato | Valore | Fonte | [V]/[NV] | Data |
|---|---|---|---|---|
| Presenza nel codice | `api/src/processing/services/instagram.js` e `tiktok.js` esistono | [02](../fonti/02-open-source.md) | [V] presenza | 2026-12-04 |
| Instagram senza cookie | Post senza cookie (cookie solo come fallback). Storie: serve il cookie `instagram`, altrimenti `link.unsupported` | [02](../fonti/02-open-source.md) | [V] codice | 2026-12-04 |
| Funzionamento attuale | Se il servizio funziona oggi da un host reale: non verificato | [02](../fonti/02-open-source.md), [46](../fonti/46-pc-proxy-on-demand.md) | [NV] | 2026-12-04 |
| Issue #1587 (Instagram) | Carosello sempre restituito come copertina; l'autore sospetta un 403 `login_required` senza login. Aperta, senza maintainer | [13](../fonti/13-endpoint-web-instagram.md) | [NV] indizio negativo | 2026-08-23 |
| Issue #1553 (TikTok) | Video con età limitata non accessibile in modo anonimo. Un video su due o tre potrebbe richiedere login (dato qualitativo) | [14](../fonti/14-endpoint-web-tiktok.md) | [V] issue; portata [NV] | 2026-05-05 |
| Issue #1258 (YouTube) | Cookie per YouTube, aperta dal 2 maggio 2025, senza soluzione | [02](../fonti/02-open-source.md) | [V] | 2025-05-02 |
| Server pubblico cobalt.tools | Non fa più YouTube da metà 2025 | [02](../fonti/02-open-source.md) | [NV] fonte secondaria | 2026-12-04 |
| TikTok, flusso del codice | `GET www.tiktok.com/@i/video/{id}` e JSON `__UNIVERSAL_DATA_FOR_REHYDRATION__` (`playAddr`, `subtitleInfos`) | [14](../fonti/14-endpoint-web-tiktok.md) | [V] codice / stato [NV] | 2026-12-04 |
| API (docs/api.md) | Chiave nell'header `Authorization: Api-Key`. Risposte `tunnel`, `redirect` o `error`. `GET /tunnel` dà 429 oltre il limite | [46](../fonti/46-pc-proxy-on-demand.md) | [V] doc | 2026-12-04 |
| Istanza pubblica | Il progetto avverte che l'istanza ufficiale non è per altri progetti | [46](../fonti/46-pc-proxy-on-demand.md) | [V] doc | 2026-12-04 |
| Costo | 0 € sul PC di casa. Un VPS costerebbe circa 4–6 €/mese (IP di datacenter) | [02](../fonti/02-open-source.md) | [NV] per il VPS | 2026-12-04 |

## Per noi
- **Non in pipeline.** Con i segnali negativi su Instagram e con un'API che richiede una chiave e un dominio, non c'è un vantaggio chiaro rispetto a yt-dlp sul PC (vedi [yt-dlp](yt-dlp.md)).
- **Unica ragione per usarlo:** un push in pochi secondi dal PC, con Cloudflare Tunnel e un dominio (scenario descritto in [46](../fonti/46-pc-proxy-on-demand.md)). Va rimandato a dopo una prova positiva.
- Se si usasse, la chiave API va tenuta fuori dal repo pubblico e il server va legato a `127.0.0.1`. Senza chiave chiunque potrebbe usarlo come downloader gratuito a casa nostra.
- Il server non deve mai avere cookie di account reali (vedi [Termini e rischi legali](../concetti/termini-e-rischi-legali.md)).
- Anche `media-mcp` (un server MCP) usa cobalt per Instagram e richiede un'istanza propria. Non supporta TikTok (vedi [MCP server](mcp-server.md)).

## Contraddizioni e dubbi
- **Instagram, sì o no:** [01](../fonti/01-mcp-claude.md) e [25](../fonti/25-windsor-ai-e-mcp-trascrizioni.md) indicano cobalt come strada per i post Instagram. [13](../fonti/13-endpoint-web-instagram.md) e [02](../fonti/02-open-source.md) danno indizi negativi. [46](../fonti/46-pc-proxy-on-demand.md) lo marca "non verificato". Vale la prudenza: non risulta una prova.
- **README contro codice:** il README non cita Instagram e TikTok, ma il codice sì ([02](../fonti/02-open-source.md)).
- **Stato del progetto:** le issue aperte non hanno maintainer (#1553, #1587). Lo stato reale del servizio è ignoto.
- **Watchlist:** [60](../fonti/60-proposta-watchlist.md) mette cobalt tra le voci da controllare solo se si sceglie il push.

## Collegamenti
- Wiki: [yt-dlp](yt-dlp.md), [instaloader](instaloader.md), [Instagram](instagram.md), [TikTok](tiktok.md), [Apify](apify.md), [MCP server](mcp-server.md), [Blocco IP datacenter](../concetti/blocco-ip-datacenter.md), [PC Windows](pc-windows.md), [Strategia social](../analisi/strategia-social.md).
- Fonti wiki: [01](../fonti/01-mcp-claude.md), [02](../fonti/02-open-source.md), [13](../fonti/13-endpoint-web-instagram.md), [14](../fonti/14-endpoint-web-tiktok.md), [25](../fonti/25-windsor-ai-e-mcp-trascrizioni.md), [46](../fonti/46-pc-proxy-on-demand.md).
- Raw: [02](../../raw/divisione-social/02-open-source.md), [13](../../raw/divisione-social/13-endpoint-web-instagram.md), [46](../../raw/divisione-social/46-pc-proxy-on-demand.md).
