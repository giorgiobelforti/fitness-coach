---
tipo: fonte
aggiornato: 2026-12-06
fonti: [raw/divisione-social/15-rsshub-mirror-viewer.md]
stato: attuale
---

# RSSHub, frontend alternativi, mirror e viewer anonimi

**In breve**
- RSSHub per Instagram richiede un cookie di account (`INSTAGRAM_COOKIE`). Un cookie è un account: escluso dalla regola del progetto.
- RSSHub per TikTok (`/tiktok/user`) non usa Puppeteer, secondo il codice. È un candidato nuovo, ma non è stato testato dal vivo. Il link al file video (`playAddr`) sta nella description del feed.
- I viewer anonimi di Instagram e TikTok sono quasi tutti instabili, con pubblicità e redirect. Nessuno va nella pipeline.
- Gli RSS a piano gratuito (rss.app, OpenRSS) servono per gli avvisi di nuovi post, non per i file video.
- Nessun test dal vivo: rsshub.app e i viewer non risolvono il DNS da questo ambiente.

**Dati chiave**

| Dato | Valore | [V]/[NV] | Data |
|---|---|---|---|
| RSSHub /instagram/user | Richiede cookie INSTAGRAM_COOKIE. Stories, highlights e tag richiedono cookie | [V] (codice, ondata 3-bis) | 2026-12-04 |
| RSSHub /tiktok/user | Niente Puppeteer, niente cookie. Usa ofetch e cheerio e gestisce da sola una sfida WAF. Link alla pagina del post | [V] codice. Output reale: [NV] | 2026-12-04 |
| Limite rsshub.app pubblico | Circa 200 richieste per IP all'ora. Le richieste vengono registrate | [NV] (fonti terze) | 2026-12-04 |
| RSSHub self-host su Railway | Circa 5 dollari al mese (piano Hobby, RSSHub più Redis) | [NV] | 2026-12-04 |
| Bibliogram | Chiuso da settembre 2022 | [V] (più fonti) | 2026-12-04 |
| Picuki | Incerto: redirect a Tikvib (fonte unica) oppure vivo con downtime | [NV] | 2026-12-04 |
| Viewer Instagram (Imginn, Dumpor, Greatfon, Pixwox, AnonyIG, StoriesIG) | Downtime, pubblicità, cloni. Dati solo da blog di concorrenti | [NV] | 2026-12-04 |
| Inflact Reels | Viewer senza login per reel pubblici, piano a pagamento da 9,99 dollari al mese | [NV] | 2026-12-04 |
| ProxiTok | Progetto attivo, v2.5.0.0 con breaking change. Istanze pubbliche non verificate | Progetto: [V] snippet. Istanze: [NV] | 2026-12-04 |
| rss.app, piano gratuito | 2 feed, aggiornamento ogni 24 ore, 5 post per feed | [NV] (FAQ) | 2026-12-04 |
| Feedly | Non supporta feed Instagram | [V] (docs Feedly) | 2026-12-04 |
| OpenRSS | Feed Instagram e TikTok in beta. Limiti anti-abuso dal 30 gennaio 2026 | [NV] (changelog) | 2026-12-04 |

**Conclusioni e raccomandazioni della fonte**
- Non usare RSSHub per Instagram: richiede un account.
- Per TikTok, provare `/tiktok/user` su un solo profilo pubblico e leggere l'output reale. Non metterlo in pipeline ora.
- Nessun viewer nella pipeline. Al massimo una verifica manuale di un singolo post, senza login e senza pagamenti.
- Per gli avvisi di nuovi post, valutare OpenRSS o il piano gratuito di rss.app, con una prova di 1-2 settimane.
- Tenere Apify come fonte dei video. Non self-hostare RSSHub solo per gli avvisi.

**Correzioni successive**
- **Approfondimento ondata 3-bis (2026-12-04)** corregge la prima parte del dossier:
  - `IG_USERNAME` e `IG_PASSWORD` sono del pacchetto Coop Cloud, non di RSSHub.
  - La PR #15384 citata prima riguarda `/twitter/likes`, non Instagram. Le issue Instagram sul login sono #14357 (febbraio 2024) e #10608 (2022), entrambe chiuse.
  - Il dubbio su Puppeteer per TikTok era sbagliato: la route non usa Puppeteer.
  - Ricerche usate: 13 su 15. Nessuna issue 2026 su blocchi di Instagram o TikTok.
- Il pattern "Instagram via RSSHub: no" resta valido: confermato dal codice con cookie obbligatorio.

**Pagine wiki collegate**
- [RSSHub](../entita/rsshub.md), [Instagram](../entita/instagram.md), [TikTok](../entita/tiktok.md)
- [Fonti testuali RSS](../concetti/fonti-testuali-rss.md), [Termini e rischi legali](../concetti/termini-e-rischi-legali.md), [Apify](../entita/apify.md)

**Fonte grezza**
- [15-rsshub-mirror-viewer.md](../../raw/divisione-social/15-rsshub-mirror-viewer.md)
