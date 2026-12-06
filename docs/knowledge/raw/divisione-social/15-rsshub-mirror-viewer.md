# RSSHub, frontend alternativi, mirror e viewer anonimi per Instagram e TikTok – ricerca del 2026-12-04

Ricercatore: ricercatore-social (ondata 3, tema 15). Versione corta, perché la rete di questo ambiente non risolve tutti i siti ufficiali (vedi Lacune).

## Sintesi
1. **RSSHub per Instagram richiede un account con login** (route `/instagram/user`, errore 403 "login_required" in una issue GitHub). Per noi è un no: useremmo un account proprio, che il nostro principio vieta. [NV] sui nomi esatti delle variabili d'ambiente.
2. **Viewer anonimi di Instagram in gran parte morti o instabili.** Bibliogram è chiuso dal 2022. Picuki è dato per spento o reindirizzato a un sito TikTok da una fonte di novembre 2026 (fonte unica). Dumpor, Imginn, Greatfon e Pixwox hanno downtime frequenti. Nessuno è affidabile come fonte di un flusso automatico.
3. **Frontend TikTok (ProxiTok, Urlebird)**: ProxiTok ha elenchi di istanze pubblici ma non ho verificato che siano vive. Urlebird segnala blackout e crawling a intervalli, quindi non si può usare come fonte.
4. **RSS a pagamento o a piano gratuito (rss.app, FetchRSS, OpenRSS)**: servono per avvisi di nuovi post, non per ottenere il file video. Il feed dà il link alla pagina del post, non l'mp4. Piano gratuito rss.app: 2 feed, aggiornamento ogni 24 ore, 5 post per feed [NV].
5. **Self-hosting di RSSHub non è gratis**: il template Railway costa circa 5 $/mese (Hobby, RSSHub + Redis) [NV]. Vercel e Render: nessuna fonte di supporto trovata. Cloudflare Workers non esegue Node, quindi no.

## Strumenti/fonti (tabella)

| Strumento | Cosa fa | Stato a dic 2026 | Video/URL video? | Costo | Rischio | Rilevanza per noi |
|---|---|---|---|---|---|---|
| RSSHub (istanza pubblica rsshub.app) | Feed RSS da siti e social | Nessuna pagina di stato trovata. Fonti terze: ~200 richieste per IP l'ora, le richieste sono registrate [NV] | Non verificato per IG e TikTok | Gratis | Limite per IP, dati di chi chiede finiti nei log | Bassa |
| RSSHub route Instagram | Feed di un profilo | Richiede credenziali IG (`IG_USERNAME`/`IG_PASSWORD` o cookie) [NV sui nomi] | Non verificato | Gratis, ma serve un account | **Alto**: account in automazione → blocco. Vietato dal nostro principio | **No** |
| RSSHub route TikTok | Feed utente | Non trovata la route ufficiale per profilo. Pattern Puppeteer presente in RSSHub; un test di comunità dice <10% di successo con il Puppeteer incluso [NV] | Non verificato | Gratis self-host (Node + Redis + browser) | Alto: TikTok blocca i browser automatici; IP datacenter | Bassa |
| RSSHub self-host su Railway | Hosting Node | ~5 $/mese (Hobby, RSSHub + Redis); min 0,5 vCPU / 512 MB [NV] | — | ~5 $/mese | Costo fisso, licenza MIT o AGPL-3.0 in conflitto tra fonti [NV] | Bassa |
| Bibliogram | Frontend anonimo Instagram | **Chiuso** da settembre 2022; istanze 504 [V: più fonti] | — | — | — | Nessuna |
| Picuki (picuki.com) | Viewer anonimo Instagram/TikTok | **Incerto**. Startup Editor (18 nov 2026): redirect a Tikvib, IG rimosso [NV, fonte unica]. VanceAI (giu 2026): "quasi sempre, con downtime" [NV] | Non verificato | Gratis con pubblicità | Pubblicità, possibili redirect | Bassa |
| Imginn | Viewer e downloader Instagram (storie, post, reel) | Downtime periodici nel 2026 [NV, blog concorrenti] | Dichiarato sì per i reel [NV] | Gratis | Pubblicità, sito terzo | Bassa |
| Dumpor (dumpor.io) | Viewer Instagram, reel pubblici | Incerto: rebrand in SmiHub o solo cambio dominio [NV]. Vuoti quando IG limita | Dichiarato per i reel pubblici [NV] | Gratis | Affidabilità bassa | Bassa |
| Greatfon / Pixwox | Viewer profilo Instagram | Pixwox forse rinominato Pixnoy [NV]. Stessa tecnologia di Picuki/Imginn: cadono insieme [NV, blog concorrente] | Non verificato | Gratis con pubblicità | Pubblicità | Bassa |
| AnonyIG | Viewer storie Instagram | Attivo nelle recensioni 2026 [NV]. Solo profili pubblici; passa dal proprio server | Non verificato per i reel | Gratis | Il sito vede IP e contenuti | Bassa |
| Inflact | Viewer e download Instagram | Recensioni contrastanti (download spesso fuori uso). Premium da 9,99 $/mese [NV] | Non verificato | Gratis + premium | Recensioni negative sul download | Bassa |
| StoriesIG | Viewer storie | Recensione positiva [NV] | No (storie) | Gratis | Pubblicità leggere | Nessuna (storie, non reel) |
| Tokcount | Contatore follower TikTok | Non è un viewer: strumento di analisi [V: descrizione Ahrefs] | No | — | — | Nessuna |
| Tikvib | Viewer/downloader TikTok (incolla URL) | Citato come destinazione di picuki.com [NV] | Sì (download) [NV] | Gratis | Pubblicità, incerto | Bassa |
| Urlebird | Viewer TikTok senza login | Incerto. Crawling a intervalli: può perdere post cancellati tra un giro e l'altro [NV] | Sì [NV] | Gratis | Blackout frequenti | Bassa |
| ProxiTok (pablouser1/ProxiTok, PHP) | Frontend TikTok open source | Repo attivo; elenco istanze su wiki e `instances.json`. Istanza principale citata: proxitok.pabloferreiro.es [NV, non verificata] | Non verificato | Gratis, self-host possibile | Istanze pubbliche che spariscono | Bassa, solo per guardare |
| riad-azz/instagram-video-scraper (GitHub) | API Express + Puppeteer: `GET /api/video?url=` restituisce l'URL del video di un reel, senza login | Non verificato (nessun commit letto) [NV] | **Sì** [NV] | Self-host gratis | Puppeteer su datacenter: IG blocca gli IP da datacenter (dossier 07) | Media come idea, non come pipeline |
| rss.app | Feed RSS da Instagram, TikTok e altri | Piano gratuito: 2 feed nativi (siti/blog), 1 widget, aggiornamento 24 h, 5 post per feed [NV, FAQ]. Instagram e TikTok su piani a pagamento (trial: 2 feed IG) [inferenza] | No: link al post | Gratis limitato; a pagamento fino a ~20 $/mese [terze] | Dipendenza da terzo | Media per avvisi |
| FetchRSS | Feed RSS da Instagram | Guida di terzi: il piano gratuito include IG con aggiornamento 24 h, pubblicità, feed cancellati dopo inattività [NV] | No: link | Gratis con limiti | Pubblicità, perdita feed | Bassa |
| Feedly | Lettore RSS | **Non supporta feed Instagram**; RSS Builder non gestisce TikTok [V: docs Feedly, data non indicata] | — | — | — | Nessuna |
| OpenRSS (openrss.org) | Feed RSS da Instagram e TikTok | Nonprofit a donazioni. Feed Instagram "in beta" e feed profilo TikTok in beta (changelog 2026). Limiti anti-abuso dal 30 gen 2026 [NV] | No: link | Gratis con donazioni | Beta, limiti di richieste | Media per avvisi, da provare |

## Dettagli

### RSSHub: Instagram e TikTok
- Instagram: la configurazione dell'istanza (pacchetto Coop Cloud) prevede un interruttore e le variabili utente e password. I maintainer scrivono che gli account venivano bloccati perché ogni richiesta arrivava da un IP diverso, e consigliano cache e meno richieste [NV, pacchetto di terzi]. Una issue GitHub segnala 403 "login_required" sulla route `/instagram/user/<IG_USERNAME>`. Conclusione: la route serve un account. **Per il nostro caso è escluso.**
- La documentazione ufficiale (docs.rsshub.app) non è raggiungibile da qui: le variabili esatte sono da verificare in `lib/config.ts` e nel docs della route.
- TikTok: non ho trovato una route ufficiale per il feed di un utente che usi Puppeteer. Per RSSHub esiste il pattern Puppeteer. Un test di comunità mostra successi bassi con il Puppeteer incluso [NV]. Non ho trovato se la route restituisca l'URL del video o solo la pagina.
- Istanza pubblica: nessuna pagina di stato. Le fonti terze parlano di circa 200 richieste per IP l'ora [NV]. Le richieste vengono registrate.

### Viewer anonimi
- Il modello è sempre lo stesso: il sito chiede il profilo, il suo server interroga Instagram e restituisce foto o reel. Conseguenze:
  - Il sito vede IP e contenuti richiesti.
  - I siti cadono quando Instagram cambia o limita le richieste (osservazione ripetuta nelle fonti).
  - Sono in larga parte finanziati da pubblicità: rischio di pop-up, redirect e download poco chiari.
- Captcha o protezione Cloudflare su questi siti: non trovato nelle fonti. [NV]
- Scraper GitHub che usano Picuki, Imginn o Dumpor come backend: **non trovati**. Il repo più vicino è `riad-azz/instagram-video-scraper` (Express + Puppeteer), che però interroga Instagram direttamente [NV].

### Servizi RSS a piano gratuito
- Un feed RSS dà il link al post, non il file. Serve un altro passo per scaricare l'mp4 (come già previsto dal piano con Apify).
- Limiti: rss.app ha un piano gratuito stretto (2 feed, 24 ore). FetchRSS ha pubblicità e cancella i feed inattivi. OpenRSS è gratis ma in beta per Instagram e TikTok e limita le richieste. Tutti dipendono da terzi che fanno scraping: il rischio legale e di continuità passa a loro, non elimina il nostro.

### Aspetti legali e privacy
- Mandare a un viewer o a un servizio RSS l'handle di un creator significa dare dati di terzi a un fornitore sconosciuto. Il GDPR (dossier 07) si applica anche qui, e il fornitore non ha un contratto con noi.
- I viewer usano lo stesso scraping che i ToS vietano (dossier 07). Non cambia il rischio: lo sposta su un sito che non conosciamo.
- Rischio malware e pubblicità: alto per i siti gratuiti di viewer. Non inserire mai login o pagamenti su questi siti (fonti concordi).

## Novità e tendenze
- Le istanze pubbliche di frontend (Bibliogram, molti Nitter/Invidious) spariscono in pochi mesi. Va supposto che lo stesso succeda ai viewer.
- Il passaggio da pagina a feed è morto per Instagram e TikTok: i servizi RSS li coprono solo in beta o a pagamento.
- ProxiTok e OpenRSS restano i progetti più vicini a "open source e self-host" per TikTok, ma sono da verificare caso per caso [NV].

## Cosa consiglio
1. **Non usare RSSHub per Instagram**: richiede un account, contro la nostra regola. Non usarlo nemmeno per TikTok finché non c'è una route verificata.
2. **Non mettere nessun viewer anonimo nella pipeline.** Usarli, al massimo, per una verifica manuale di un singolo post, senza login e senza pagamenti.
3. **Per gli avvisi di nuovi post** (non per i video) valutare **OpenRSS** o il **piano gratuito di rss.app** (2 feed, 24 ore): sufficiente per 2-3 creator. Prima verificare i feed reali su una prova di 1-2 settimane. Non è costo zero garantito: rss.app free ha un limite di feed.
4. **Tenere Apify come fonte dei video** (dossier 03). Nessuna delle alternative sopra sostituisce il download dell'mp4.
5. **Non self-hostare RSSHub** a 5 $/mese solo per gli avvisi: costo più alto del valore, e per Instagram serve comunque un account.
6. **Riserva TikTok**: ProxiTok (istanza self-host) solo per leggere un post, non come fonte automatica. Verificare l'elenco di istanze prima.
7. Se serve un secondo fornitore video, il candidato più sensato resta quello già nel dossier 03 (ScrapeCreators), non i viewer.

## Lacune (cosa non ho potuto verificare)
- **Limite di ricerca raggiunto**: il sistema ha bloccato le ricerche dopo 21 query per questa sessione. Non ho cercato: rischio di blocco per i viewer (Cloudflare, captcha), malware segnalati, istanze vive di ProxiTok, RSSHub Vercel/Render, rss.app in dettaglio.
- **docs.rsshub.app e rss.app non risolvono** da questo ambiente: le variabili RSSHub e i prezzi rss.app sono di fonti terze. Da rifare appena i domini saranno abilitati nelle impostazioni di rete della sessione.
- Reddit e Hacker News non raggiungibili (già segnalato nei dossier 07 e 03).
- Dumpor: rebrand o no non chiarito.
- Picuki: stato al 2026 contraddittorio (una fonte dice redirect, altre dicono vivo con downtime).
- Nessun commit o README di riad-azz/instagram-video-scraper letto.

## Fonti (URL)
Ricerche e pagine lette (tutte da snippet di ricerca, non da visite dirette salvo dove indicato):
- RSSHub configurazione (pacchetto Coop Cloud): https://git.coopcloud.tech/coop-cloud/rsshub/src/branch/main/README.md
- RSSHub configurazione (ufficiale, non raggiungibile): https://docs.rsshub.app/deploy/config
- Issue IG login_required su RSSHub (corretta in ondata 3-bis; la vecchia citazione PR #15384 riguardava Twitter): https://github.com/DIYgod/RSSHub/issues/14357 e https://github.com/DIYgod/RSSHub/issues/10608
- Railway template RSSHub: https://railway.com/deploy/rsshub-rss-generator
- Pagina pubblica RSSHub, limiti (terze): https://unsubbed.pages.dev/tools/rsshub/
- Bibliogram chiusura, Archive Team: https://wiki.archiveteam.org/index.php/Instagram
- Bibliogram discontinuazione: https://engineered.at/articles/discontinuing-bibliogram
- Picuki stato (Startup Editor, nov 2026): https://www.startupeditor.com/picuki/
- Picuki/Imginn 2026 (PeekStories): https://peekstories.com/blog/picuki-imginn-not-working-best-alternatives-2026
- Imginn (ViewIGStory, blog concorrente): https://www.view-ig-story.com/blog/imginn-download-stories-highlights-photos
- Dumpor (ViewIGStory, blog concorrente): https://www.view-ig-story.com/blog/dumpor-review
- Dumpor non funziona (PeekStories): https://peekstories.com/blog/dumpor-not-working-alternative-2026
- Greatfon/Pixwox (ViewIGStory): https://www.view-ig-story.com/blog/greatfon-not-working
- Pixwox rinominato (AlternativeTo): https://alternativeto.net/software/pixwox/?p=2
- AnonyIG (startuphub): https://www.startuphub.ai/news/anonyig-review-2026
- Inflact (Trustpilot): https://ca.trustpilot.com/review/inflact.com
- Tikvib/Picuki (Semrush, traffico): https://es.semrush.com/website/picuki.com/overview
- Urlebird (guida 2026): https://www.blur.me/blog/urlebird-alternative
- Tokcount (Ahrefs): https://ahrefs.com/websites/tokcount.com
- ProxiTok: https://github.com/pablouser1/ProxiTok
- ProxiTok liste istanze (privacyguides mirror): https://git.hackliberty.org/Git-Mirrors/privacyguides.org/raw/branch/magic/docs/frontends.md
- riad-azz/instagram-video-scraper: https://github.com/riad-azz/instagram-video-scraper
- rss.app piano gratuito (help): https://help.rss.app/en/articles/11164162-guide-to-the-free-plan
- rss.app FAQ TikTok: https://intercom.help/rssapp/en/articles/8891118-how-to-create-tiktok-rss-feeds
- FetchRSS (guida di terzi): https://www.ilovefreesoftware.com/?p=355497
- Feedly, Instagram non supportato: https://docs.feedly.com/article/511-can-i-subscribe-to-instagram-feeds
- OpenRSS changelog: https://openrss.org/changelog
- OpenRSS limiti anti-abuso: https://openrss.org/work/193
- Dossier collegati: `03-api-commerciali.md`, `07-community-rischi.md`

## Approfondimento ondata 3-bis (2026-12-04)

Ricercatore: ricercatore-social. Usate 13 WebSearch su 15 e circa 15 WebFetch. Il codice RSSHub è stato letto direttamente su GitHub [V]. I viewer e rsshub.app non risolvono il DNS da questo ambiente, quindi nessun test live [V errore di rete].

### Sintesi
1. **[V, codice] RSSHub Instagram `/instagram/user/:key`**: non servono più user e password. Serve il cookie di sessione `INSTAGRAM_COOKIE` (opzionale per il profilo, ma senza cookie Instagram rimanda al login e l'errore chiede di impostarlo). Stories, highlights e tag richiedono il cookie. Un cookie è un account: **escluso**.
2. **[V] Correzione alla parte precedente**: `IG_USERNAME`/`IG_PASSWORD` sono del pacchetto Coop Cloud, non di RSSHub. Il PR #15384 citato prima riguarda `/twitter/likes` (2024), non Instagram. Le issue Instagram sul login sono #14357 (feb 2024) e #10608 (2022), entrambe chiuse. Nessuna issue 2026 su blocchi Instagram o TikTok trovata.
3. **[V, codice] RSSHub TikTok `/tiktok/user/:user`**: non usa Puppeteer (`requirePuppeteer: false`), non richiede cookie né config. Usa ofetch e cheerio e gestisce da sola una sfida WAF. Il `link` punta alla pagina del post. L'URL del video (`playAddr`) finisce nell'HTML della `description`. Quindi il file c'è nel feed, ma non ho visto un output reale. Il vecchio dubbio su Puppeteer era sbagliato.
4. **[V] Nessun test live**: rsshub.app e i viewer (picuki, imginn, dumpor.io, inflact, urlebird, greatfon, storiesig, anonyig) danno errore DNS. Ho smesso al primo blocco, come indicato dall'errore. Non ho provato Pixwox, ProxiTok, Tikvib né `insta-stories-viewer`.
5. **Viewer**: le fonti sono quasi tutte blog di concorrenti, quindi di parte. Quasi tutti risultano instabili o con redirect. Inflact Reels è l'unico che si presenta come viewer anonimo senza login per reel pubblici, con piano a pagamento.

### Tabella
| Servizio | Stato oggi | Link video sì/no | Protezione | Volume sostenibile | Rischio | Fragilità |
|---|---|---|---|---|---|---|
| RSSHub `/instagram/user` (codice) | Richiede cookie di account per funzionare bene [V codice] | Non verificato | Login/cookie Instagram | 0: serve un account | Alto: account in automazione | Alta |
| RSSHub `/tiktok/user` (codice) | Codice senza browser [V]; test live impossibile | Sì nella `description` (`playAddr`) [V codice]; `link` alla pagina | WAF gestito dal codice; IP datacenter a rischio | Non misurato; 1 profilo a bassa frequenza | Medio: ToS TikTok, blocco WAF | Media |
| rsshub.app pubblico | Non raggiungibile da qui [V, DNS] | — | Limiti per IP [NV, terze parti] | — | Dipende da istanza pubblica | Alta |
| Picuki | Incerto: redirect a TikTok o vivo con downtime [NV, fonti in conflitto] | Non verificato | Pubblicità; Cloudflare non verificato | 0 | Redirect, pubblicità | Alta |
| Imginn | Downtime nel 2026 [NV, blog concorrente] | Dichiarato sì [NV] | Pubblicità, dominio cambia | 0 | Pubblicità, possibili falsi siti | Alta |
| Dumpor | Dominio incerto: dumpor.io con traffico (Semrush, mag 2026), possibile rebrand [NV] | Dichiarato per reel pubblici [NV] | Pubblicità | 0 | Cloni e truffe | Molto alta |
| Greatfon / Pixwox | Greatfon: fallisce per cambi di Instagram [NV]. Pixwox: Down Radar senza problemi, forse rinominato Pixnoy [NV] | Non verificato | Pubblicità | 0 | Stessa tecnologia di Picuki e Imginn: cadono insieme | Alta |
| Inflact (Reels viewer) | Pagina attiva: viewer anonimo senza login per reel pubblici [V pagina da snippet; live NV] | Non verificato | Limiti; piano da 9,99 $/mese [NV] | Non noto | Recensioni miste, upsell | Media |
| StoriesIG | Il più usato secondo blog 2026 [NV]; storie, highlights, reel, post | Non verificato per i reel | Pubblicità pesante | 0 | Pubblicità | Media |
| AnonyIG | Lancio web feb 2026 da comunicato proprio [NV] | Non verificato | Proxy server-side: il sito vede IP e richieste | 0 | Vede IP e contenuti | Media |
| Urlebird | Spesso giù, pubblicità invasiva [NV, review 2026]. Add-on Firefox aggiornato feb 2026 [V] | Sì [NV] | Pubblicità | 0 | Blackout frequenti | Alta |
| Tikvib | Citato come destinazione di Picuki [NV] | Sì, download [NV] | Pubblicità | 0 | Incerto | Alta |
| ProxiTok (pablouser1) | Progetto attivo, v2.5.0.0 con breaking change [V snippet]. Istanze da verificare in `instances.json` | Non verificato | Self-host possibile | Dipende dall'istanza | Istanze che spariscono | Media |
| IgAnony, insta-stories-viewer.com | Quasi nessuna fonte [NV] | No o solo storie [NV] | — | — | Non valutabile | — |
| tiktokviewer / tokviewer.net | Nessun dominio chiaro. Molti siti SEO di affiliazione [NV] | Non verificato | — | — | Siti di affiliazione, promesse false su account privati | Alta |

### Cosa consiglio (ondata 3-bis)
1. **Instagram via RSSHub: no**, perché richiede un cookie di account.
2. **TikTok via RSSHub `/tiktok/user`**: è l'unico candidato nuovo. Prima di decidere, provare su un solo profilo pubblico, leggere l'output reale e verificare che `playAddr` sia accessibile. Non metterlo in pipeline ora.
3. **Viewer: nessuno nella pipeline.** Al massimo una verifica manuale di un singolo post, senza login e senza pagamenti.
4. **Da rifare**: test live di rsshub.app e dei viewer dopo che i domini saranno abilitati nella rete della sessione.

### Lacune ondata 3-bis
- Nessun test live: DNS non risolve per rsshub.app e per i viewer.
- Nessun output reale di `/tiktok/user`: solo lettura del codice.
- Nessuna issue 2026 trovata: la pagina delle issue mostra solo 2020-2024.
- Fonti sui viewer: blog di concorrenti, da trattare come indizi.

### Fonti ondata 3-bis (URL)
- https://github.com/DIYgod/RSSHub/tree/master/lib/routes/instagram
- https://github.com/DIYgod/RSSHub/blob/master/lib/routes/instagram/index.ts
- https://github.com/DIYgod/RSSHub/blob/master/lib/routes/instagram/web-api/utils.ts
- https://github.com/DIYgod/RSSHub/blob/master/lib/routes/tiktok/user.ts
- https://github.com/DIYgod/RSSHub/issues?q=is%3Aissue+instagram+login_required
- https://github.com/DIYgod/RSSHub/issues/14357
- https://github.com/DIYgod/RSSHub/issues/10608
- https://github.com/DIYgod/RSSHub/pull/15384 (letto: riguarda /twitter/likes, non Instagram)
- https://discuss.privacyguides.net/t/is-there-any-working-way-to-follow-public-instagram-accounts-via-rss-in-2026/34753 (solo titolo letto)
- https://www.view-ig-story.com/blog/picuki-not-working (snippet)
- https://coruzant.com/?p=56968 (snippet)
- https://peekstories.com/blog/picuki-imginn-not-working-best-alternatives-2026 (snippet)
- https://www.view-ig-story.com/blog/imginn-not-working (snippet)
- https://www.view-ig-story.com/blog/is-dumpor-legit (snippet)
- https://it.semrush.com/website/dumpor.io/overview (snippet)
- https://www.view-ig-story.com/blog/pixwox-not-working (snippet)
- https://updownradar.com/status/Pixwox.net (snippet)
- https://inflact.com/instagram-viewer/reels/ (snippet)
- https://ca.trustpilot.com/review/inflact.com (snippet)
- https://www.view-ig-story.com/blog/insta-reel-viewer-tools-compared (snippet)
- https://addons.mozilla.org/firefox/addon/urlebird/ (snippet)
- https://github.com/pablouser1/ProxiTok (snippet)
- https://resident.com/technology-and-digital-resources/2026/04/28/anonyig-and-the-art-of-invisible-browsing-why-more-people-are-watching-instagram-without-being-watched (snippet)
