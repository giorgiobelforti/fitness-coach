---
tipo: fonte
aggiornato: 2026-12-06
fonti: [raw/divisione-social/14-endpoint-web-tiktok.md]
stato: attuale
---

# Endpoint web pubblici e API gratuite di terzi per TikTok

**In breve**
- Il percorso più usato dal codice aperto è la pagina del video. Il blob `__UNIVERSAL_DATA_FOR_REHYDRATION__` contiene `playAddr` e `subtitleInfos` (WebVTT), senza firma.
- Nel 2026 TikTok può rispondere con una sfida JavaScript (proof-of-work) al posto della pagina. Rottura del 1 settembre 2026 con chrome-150. Workaround: curl_cffi 0.16.0 o user-agent esplicito.
- Lista video di un profilo: `embed/@user` per il secUid, poi `creator/item_list`. Il codice esiste, ma il percorso è instabile (issue #17500).
- tikwm.com e i siti di download: non verificati (DNS non risolto). Rischio di dipendenza alto.
- Ricerca web esaurita dopo 5 risultati utili. Nessun test diretto su tiktok.com.

**Dati chiave**

| Dato | Valore | [V]/[NV] | Data |
|---|---|---|---|
| Pagina video (cobalt) | GET www.tiktok.com/@i/video/{id}. JSON itemStruct con video.playAddr, music.playUrl, subtitleInfos | [V] codice cobalt. Stato attuale: [NV] | 2026-12-04 |
| Sfida JavaScript | Pagina di circa 1 KB = sfida. Il cookie di sfida scade in circa 2 secondi | [V] (codice e issue yt-dlp) | 2026-12-04 |
| Rottura 1 settembre 2026 | 537 byte con chrome-150. Con chrome-146 circa 400 KB | [V] (issue #17604, aperta) | 2026-12-04 |
| Cookie legati allo user-agent | Il cookie funziona solo con lo stesso user-agent che l'ha generato | [V] (issue #18045, novembre 2026) | 2026-12-04 |
| Lista profilo | embed/@user (secUid) poi api/creator/item_list. Finestra di 7 giorni nel codice | Codice: [V]. Funzionamento: [NV] | 2026-12-04 |
| Issue profili | #17500 (21 agosto 2026): "Unable to extract secondary user ID" circa 1 volta su 3 | [V] | 2026-12-04 |
| API mobile aweme/v1/multi/aweme/detail | Senza X-Bogus. Cookie odin_tt casuale. Rischio alto | [V] codice. Funzionamento: [NV] | 2026-12-04 |
| Sottotitoli | URL diretti a file WebVTT, senza firma. Scadenza non testata | [V] codice. Scadenza: [NV] | 2026-12-04 |
| TikTok-Api | Fragile: msToken cambia ogni pochi secondi. Issue #1311 (18 luglio 2026) senza risposta | [V] issue | 2026-12-04 |
| TikTok-Api, release | v7.3.6 (28 novembre 2026) | [NV] (citato da un altro file) | 2026-12-04 |
| tikwm.com | Nessun limite nel wrapper. Il "5.000 al giorno" appartiene a un altro servizio (tik.tools) | [NV]. Dominio non raggiunto | 2026-12-04 |
| oEmbed TikTok | Titolo e autore: non verificati | [NV] | 2026-12-04 |
| ssstik, snaptik, musicaldown, tikmate, lovetik | Non ricercati | [NV] | 2026-12-04 |

**Conclusioni e raccomandazioni della fonte**
- Via principale da provare: la pagina video con `subtitleInfos`. Va testata da PC di casa, non da un Worker Cloudflare (IP datacenter).
- Lista di un profilo: `embed/@user` per il secUid, poi `creator/item_list` con 10 video di prova.
- Non fare affidamento su tikwm né su siti di download: dominio non verificato, limiti non dichiarati, rischio di chiusura alto, questione legale aperta sul download di contenuti altrui.
- Usare sessioni anonime. Se servono cookie, un profilo di browser dedicato, mai l'account principale.
- Riserva: Apify, già in uso.

**Correzioni successive**
- **Verifica ondata 2-bis (2026-12-04):**
  - Target `--impersonate`: parziale. Workaround con curl_cffi 0.16.0 o user-agent di Chrome 145, Firefox 140 o 155. La causa legata all'IP non è chiarita.
  - Lista video senza firma: codice confermato, funzionamento [NV], instabile (#17500).
  - TikTok-Api, lista video: fragile (#1311, nessun workaround).
  - tikwm: non verificato. Serve allowlist del dominio nella sessione.
  - cobalt #1553 (5 maggio 2026): un video TikTok age-restricted non è accessibile in modo anonimo. Un video su due-tre può richiedere login (dato qualitativo).
  - Strumenti Node, Go o Rust per TikTok con commit 2026: non cercati.

**Pagine wiki collegate**
- [TikTok](../entita/tiktok.md), [yt-dlp](../entita/yt-dlp.md), [cobalt](../entita/cobalt.md), [Apify](../entita/apify.md), [RSSHub](../entita/rsshub.md)
- [Sottotitoli nativi](../concetti/sottotitoli-nativi.md), [oEmbed](../concetti/oembed.md), [Termini e rischi legali](../concetti/termini-e-rischi-legali.md)

**Fonte grezza**
- [14-endpoint-web-tiktok.md](../../raw/divisione-social/14-endpoint-web-tiktok.md)
