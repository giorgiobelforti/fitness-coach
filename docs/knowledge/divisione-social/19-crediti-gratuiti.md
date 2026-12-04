# Crediti gratuiti dei fornitori a confronto (Instagram e TikTok)

Data: 2026-12-04. Ricercatore-social, tema 19 (ondata 3). Dossier nuovo.

**Legenda.** [V] = il dato compare nel testo della pagina ufficiale del fornitore, visto solo nello snippet di ricerca (la pagina non si apre da qui). [NV] = solo fonti terze, fonti in conflitto, oppure non verificato. Per i prezzi per unità il dato è sempre [NV] (vedi dossier 03).

**Limiti di questa ricerca (importante).**
- Le ricerche web sono finite a 23 query utili (obiettivo: 25+). Non eseguite per esaurimento del budget: Bright Data, Oxylabs, Hyperbrowser, la scheda "tikwm" e la scheda "Instagram Looter" su RapidAPI. Restano da fare: vedi "Domande aperte".
- I siti ufficiali non si aprono da questa sessione (errore DNS): apify.com, scrapecreators.com, supadata.ai, sociavault.com, browserbase.com, firecrawl.dev. Quindi nessun dato è stato letto dalla pagina intera. Serve abilitare i domini nelle impostazioni di rete della sessione e rifare la verifica.

## Sintesi
1. Nel nostro caso (300 video al mese, IG + TikTok, con URL) **l'unico credito gratuito ricorrente e adatto ai video è Apify**: 5 $/mese senza carta [V]. Stima di copertura: circa 300 video/mese, ma il costo reale per video è [NV].
2. **Supadata** dà 100 crediti/mese [V] per le trascrizioni (non per l'URL del video): copre un terzo dei video al mese, se la trascrizione nativa costa 1 credito.
3. **ScrapeCreators** dà 100 crediti all'iscrizione [V], ma una fonte terza parla di 5.000 crediti/mese [NV]. Non si può contare su più di 100 senza verifica.
4. I generici (ScraperAPI, ScrapingBee, ZenRows, Scrapfly, Firecrawl, Browserless, Browserbase, Steel) hanno crediti gratis ma **nessun endpoint social**: non danno né profilo né URL video di IG/TikTok. Non vanno contati.
5. Non esiste una combinazione gratuita che copra **300 video con trascrizione completa** ogni mese. Con le fonti attuali: circa 300 video con URL (Apify) + 100 trascrizioni (Supadata) al mese. Le restanti ~200 trascrizioni vanno pagate o ottenute da Whisper locale (da valutare).

## Tabella: crediti gratuiti

| Fornitore | Credito gratis (quanto) | Ricorrente o una tantum | Serve carta? | Cosa copre | Costo per unità | Video/mese coperti gratis | Fonte e data | V/NV |
|---|---|---|---|---|---|---|---|---|
| **Apify** (Free) | 5 $/mese di credito d'uso | Ricorrente, mensile; non si riporta, scade a fine ciclo; a credito esaurito l'account si blocca fino al ciclo dopo | No (dichiarato) | IG reel (`videoUrl`), TikTok profilo e video con mp4 (Clockworks). Trascrizione: no | IG ~1–2,30 $/1000 [NV]; Clockworks da 1,70 $/1000 [NV] | ~300 video IG+TikTok (stima dossier 03: 0,81–1,89 $ per 300) [NV] | apify.com/pricing (snippet), use-apify.com free plan | V (5 $, no carta) / NV (costi unità) |
| **Supadata** | 100 crediti/mese | Ricorrente, mensile; non riportati | No | Solo trascrizione: TikTok, IG Reels. Non dà URL video | Trascrizione nativa 1 credito; generata 2 crediti/min; traduzione 30 crediti/min | 100 trascrizioni/mese (solo nativa) | supadata.ai/pricing (snippet), costbench, aisotools | V (100/mese) / NV (1 vs 2 crediti) |
| **ScrapeCreators** | 100 crediti all'iscrizione (pagina ufficiale). Altre fonti: 5.000/mese condivisi (blog del vendor citato da terzi) o 20 | Una tantum (ondata 2-bis: non è un piano mensile, crediti che non scadono) [V, terze] | No (dichiarato) | TikTok profilo, lista video, video senza filigrana; IG profilo e post/reel | 1 credito per chiamata; cache = 0 crediti | 100 (conservativo). Fino a 300 solo se 5.000/mese è vero | scrapecreators.com (snippet), blog ScrapeCreators, credits-never-expire | V (100) / NV (5.000) |
| **TranscriptFetch** | 100 crediti/mese (aisotools, terza; una fonte dice 50) [NV] | Ricorrente, mensile, nessun riporto (terza) [NV] | No (dichiarato, terze) | Risultati legati a YouTube. IG/TikTok: NV | 1 credito per caption riuscita (0,01 $ a pagamento) | 0 verificato per IG/TikTok | publicapis.io, stork.ai (terze) | NV |
| **SociaVault** | 50 crediti all'iscrizione | Una tantum: "i crediti non scadono" | No (dichiarato) | IG e TikTok (profilo/post). URL video: NV | 1 credito per richiesta | 50 in totale (una tantum) | sociavault.com/pricing (snippet), sociavault.com/free/tiktok-api | V (50) / NV (copertura video). Prezzo pacchetto: 29 $ = 4.000 o 6.000 crediti, in conflitto |
| **EnsembleData** | 50 unità/giorno ("trial") | Giornaliero; durata incerta: trial a tempo oppure permanente | No (dichiarato, terze) | TikTok e IG profili/post. Download reel IG: non documentato | 1–10 unità per endpoint (dossier 03) | Se permanente: fino a ~1.500 unità/mese, quindi 150–1.500 chiamate. Video URL: NV | aisotools.com, socialcrawl (terze) | NV |
| **HikerAPI** | 100 richieste di prova | Una tantum | Incerto (una fonte: verifica via Telegram) | Instagram: profili, post, reel, storie, follower, hashtag. TikTok: no | ~0,001 $/richiesta a consumo [NV] | 100 in totale | subzeroid.github.io (affiliato), dev.to | NV |
| **Lamatok** | 100 richieste all'iscrizione | Una tantum (non dichiarato ricorrente) | No (dichiarato, terze) | TikTok (incluso download video senza filigrana, dichiarato) | 0,60–1,00 $/1000 [terze] | 100 in totale | subzeroid.github.io (best-tiktok-api-2026), aitmpl.com | NV |
| **TikAPI** | Nessun credito confermato. Trial di 5 giorni in una tabella [NV] | Trial, non mensile | NV | TikTok. Endpoint premium solo dal piano Business | Starter 29 $/mese | 0 | blotato.com, Trustpilot (recensioni 2022) | NV |
| **RapidAPI: schede Instagram** | Instagram Cheapest: 30 richieste/mese. Easy Instagram Service: 5.000/mese con tetto di 10/giorno su un endpoint. Altra scheda: 50.000/mese a pagamento | Mensile, per scheda | Dichiarato da alcuni "sì", NV | IG profili/post (dipende dalla scheda); URL video: NV | 0 entro il piano | 30 (la più chiara) fino a 5.000 req (copertura video NV) | rapidapi.com pricing (snippet), instagram-cheapest.pages.dev | NV |
| **RapidAPI: downloader TikTok** | Scheda Basic: 500.000/mese, 1.000 req/ora [NV, scheda non identificata]. Doc RapidAPI: piani free 500K/mese e 1.000/ora [NV] | Mensile, per scheda | NV ("freemium richiedono carta", terze) | TikTok video URL senza filigrana | 0 entro il piano | Molti sulla carta, ma fornitore sconosciuto per scheda: rischio alto | rapidapi.com (zetreex), docs.rapidapi.com | NV |
| **tikwm** (su RapidAPI) | Non trovato | — | — | — | — | — | Ricerca non eseguita (budget) | NV |
| **Instagram Looter** (su RapidAPI) | Non trovato | — | — | — | — | — | Ricerca non eseguita (budget) | NV |
| **ScraperAPI** | 1.000 crediti/mese (FAQ). Trial 7 giorni: 5.000 crediti | Mensile + trial una tantum | No per il trial (dichiarato) | Solo HTML generico. Nessun endpoint social | Richiesta base 1 credito; JS 10 crediti | 0 affidabili (serve parsing proprio) | docs.scraperapi.com/faq/plans-and-billing (snippet) | V (1.000 e 5.000) / NV (su IG) |
| **ScrapingBee** | 1.000 crediti di prova | Una tantum (trial), "every new account" | No (dichiarato) | HTML generico. IG: 99,65% in un test Proxyway (terze). TikTok: NV | 1 credito base, 5 con JS | 0 URL video (serve parsing) | scrapingbee.com/pricing (snippet), proxyway | V (1.000) / NV (copertura) |
| **ZenRows** | 5.000 crediti/mese (docs). 1.000 solo nel trial di 14 giorni | Mensile | NV | HTML generico. IG 99,93%: fonte affiliata [NV] | NV | 0 (parsing) | docs.zenrows.com/first-steps/pricing (snippet) | V (5.000) / NV |
| **Scrapfly** | 1.000 crediti | Conflitto: mensile (pagina) o una tantum (altra versione) | No (dichiarato) | HTML e browser generici. Supporto social: NV | NV | 0 | scrapfly.io/pricing (snippet) | NV (conflitto) |
| **Firecrawl** | 1.000 crediti/mese (docs billing). Il "500" è vecchio | Mensile, non si riporta | No (dichiarato) | HTML in markdown. Nessun endpoint social. IG/TikTok con login: NV | NV | 0 | docs.firecrawl.dev/billing (snippet) | V (1.000) / NV |
| **Jina Reader** | Senza chiave: 20 richieste/minuto. Con chiave gratis: 500/minuto [NV] | Limiti, non crediti; token gratis NV | No (NV) | Da URL a markdown. IG/TikTok spesso con login: NV | NV | 0 | jina.ai rate-limit (snippet), simonwillison.net (2024) | NV |
| **Browserless** | 1.000 unità/mese. 2 browser concorrenti, sessione max 2 min | Mensile. Oltre il limite: 401 | No (dichiarato) | Browser cloud. Nessun endpoint social. IG/TikTok con login: NV | NV | 0 | browserless.io/pricing (snippet), docs.browserless.io | V (1.000) / NV |
| **Steel.dev** | 30 $ di crediti (~300 ore) in pagina di ottobre 2026 [NV]. Pagina vecchia: 10 $ (~100 ore) | Una tantum; validità 90 giorni (terze). Sessione max 15 min | No (dichiarato terze) | Browser cloud. IG/TikTok: NV | NV | 0 | docs.steel.dev/overview/pricinglimits (snippet) | NV |
| **Browserbase** | 1 ora di browser/mese (60 min) | Mensile | No (terze) | Browser cloud. Proxy NON inclusi nel free: IG/TikTok probabilmente bloccati | Developer 20 $/mese per 100 ore | 0 | docs.browserbase.com/account/billing/plans (snippet) | NV |
| **Decodo** (ex Smartproxy) | Trial 7 giorni con 1.000 richieste (landing). Web Data API: 10.000/mese (referral). 1 $ o 5 $ di credito (help): conflitto | Conflitto | Proxy: trial 3 giorni CON carta | Web Data API: copertura social NV | NV | 0 verificato | decodo.com, help.decodo.com/docs/trials (snippet) | NV |
| **Bright Data** | Non verificato (ricerca non eseguita) | — | — | Dataset TikTok a pagamento (dossier 03: 250 $/100K) | — | 0 verificato | Non eseguito | NV |
| **Oxylabs** | Non verificato (ricerca non eseguita) | — | — | — | — | 0 verificato | Non eseguito | NV |
| **Hyperbrowser** | Non verificato (ricerca non eseguita) | — | — | — | — | 0 verificato | Non eseguito | NV |

## Quali servizi browser o proxy riescono su Instagram e TikTok
- Nessuna fonte affidabile dice che un servizio generico passi i blocchi di Instagram o TikTok in modo stabile. I dati sono di benchmark del vendor o di affiliati.
- Test Proxyway (terze): ScrapingBee 99,65% su URL IG live. ZenRows 99,93%: dato affiliato, non confermato.
- Una fonte dice che TikTok è più leggibile di Instagram, ma i controlli anti-bot restano. Instagram è indicato come il più difficile (login wall, fingerprint).
- In ogni caso: sono API HTML. Per avere profilo, post o URL video serve parsing proprio, e il costo per pagina con JS è 5–10 volte quello base. Il "credito gratis" finisce più in fretta del previsto.

## Calcolo onesto: massimo di video/mese gratis
Regola: un account per servizio, nessuno multiaccount (viola i termini).

| Fornitore scelto | Cosa dà al mese (ricorrente) | Limite |
|---|---|---|
| Apify (Free) | ~300 video con URL (IG + TikTok), stima [NV] | Costo per run di Clockworks variabile. Il credito scade ogni mese. Quando finisce, blocco fino al ciclo dopo |
| Supadata (Free) | 100 trascrizioni native/mese | Solo testo. Non dà il video. Il 206 dei reel IG può costare 1 credito senza testo (dossier 03) |
| ScrapeCreators (Free) | 100 chiamate (se una tantum, solo la prima volta) | Ricorrenza non chiara. Riserva, non base |

**Totale onesto:** circa **300 video con URL** al mese, di cui **100 con trascrizione gratis**. Le altre ~200 trascrizioni: pagamento (Supadata Basic ~5 $/anno per 300 crediti [terze]) o trascrizione locale (Whisper, da verificare in 05-trascrizione-video.md).

EnsembleData (fino a 1.500 unità/mese se permanente) e le prove a 100 richieste (HikerAPI, Lamatok, SociaVault) **non sono contate**: non sono ricorrenti o non sono verificate. Possono essere usate per test.

## Cosa consiglio
1. **Apify resta la base** (5 $/mese gratis, già in uso). Monitorare il consumo a inizio mese e mettere un tetto per run (`maxTotalChargeUsd`), perché il credito gratis finisce.
2. **Supadata Free per le trascrizioni**: 100/mese. Prima di contarlo, verificare sulla pagina ufficiale (con dominio abilitato) il costo della trascrizione nativa per IG e TikTok.
3. **ScrapeCreators come riserva e test**: 100 crediti. Fare 20 post di prova per capire se i crediti sono mensili. Se lo sono (5.000/mese), diventa la seconda base e riduce il rischio di Apify.
4. **Non usare** ScraperAPI, ScrapingBee, ZenRows, Scrapfly, Firecrawl, Browserless, Browserbase, Steel per i video IG/TikTok: crediti gratis, ma senza endpoint social. Usarli solo come ultima riserva con parsing proprio.
5. **RapidAPI**: non usare schede di fornitori sconosciuti per dati di account (rischio blocco e di fornitore che cambia). Accettabile solo per un test.
6. **Prima di decidere**: abilitare nella rete della sessione apify.com, scrapecreators.com, supadata.ai, sociavault.com, browserbase.com, firecrawl.dev, browserless.io, zenrows.com, scrapingbee.com, scrapfly.io, decodo.com, steel.dev, jina.ai, ensembledata.com e rifare la verifica. Oggi molte cifre sono di snippet o di terzi.

## Domande aperte
- Apify Free: il credito da 5 $ copre davvero 300 video con i costi attuali del Clockworks TikTok e dell'IG reel? (test con 20 post).
- ScrapeCreators: i crediti gratis sono 100 una tantum o 5.000/mese?
- EnsembleData: il "trial" 50 unità/giorno è permanente?
- Supadata: la trascrizione nativa dei reel IG è sempre gratuita dopo il 206?
- Bright Data, Oxylabs, Hyperbrowser, tikwm, Instagram Looter: da cercare in una sessione successiva (budget ricerche esaurito).

## Fonti
- Apify pricing: https://apify.com/pricing (snippet) ; https://use-apify.com/docs/what-is-apify/apify-free-plan
- ScrapeCreators: https://scrapecreators.com/ (snippet) ; https://scrapecreators.com/credits-never-expire ; https://scrapecreators.com/blog/pay-as-you-go-social-media-scraping-api
- TranscriptFetch: https://publicapis.io/transcriptfetch-api ; https://www.stork.ai/en/transcriptfetch
- Supadata: https://supadata.ai/pricing (snippet) ; https://costbench.com/software/web-scraping/supadata/ ; https://aisotools.com/pricing/supadata
- SociaVault: https://sociavault.com/pricing (snippet) ; https://sociavault.com/free/tiktok-api
- EnsembleData: https://aisotools.com/pricing/ensembledata ; https://www.socialcrawl.dev/vs/ensembledata
- HikerAPI: https://subzeroid.github.io/blog/best-instagram-api-2026/ ; https://www.capterra.co.uk/software/1093938/HikerAPI
- Lamatok: https://subzeroid.github.io/blog/best-tiktok-api-2026/ ; https://www.aitmpl.com/component/mcps/web-data/lamatok
- TikAPI: https://www.blotato.com/blog/tiktok-api-pricing ; https://ca.trustpilot.com/review/tikapi.io?page=2
- RapidAPI: https://rapidapi.com/de/ariefsam/api/easy-instagram-service/pricing ; https://rapidapi.com/ko/artemlipko/api/instagram-statistics-api/pricing ; https://instagram-cheapest.pages.dev/ ; https://rapidapi.com/zetreex-group-zetreex-group-default/api/tiktok-unauthorized-api-scraper-no-watermark-analytics-feed/pricing ; https://docs.rapidapi.com/v1.0/docs/api-pricing
- ScraperAPI: https://docs.scraperapi.com/faq/plans-and-billing
- ScrapingBee: https://scrapingbee.com/pricing/ ; https://www.activepieces.com/blog/scrapingbee-pricing-2026-plans-and-credit-costs.md
- ZenRows: https://docs.zenrows.com/first-steps/pricing ; https://www.zenrows.com/pricing.md
- Scrapfly: https://scrapfly.io/pricing ; https://scrapfly.io/pricing.md
- Firecrawl: https://docs.firecrawl.dev/billing ; https://www.firecrawl.dev/pricing.md (snippet)
- Jina: https://jina.ai/en-US/api-dashboard/rate-limit/ ; https://simonwillison.net/2024/Jun/16/jina-ai-reader
- Browserless: https://browserless.io/pricing.md ; https://docs.browserless.io/overview/unit-consumption
- Steel: https://docs.steel.dev/overview/pricinglimits ; https://steel.dev/blog/pricing-update
- Browserbase: https://docs.browserbase.com/account/billing/plans
- Decodo: https://decodo.com/lp/scrapingapi ; https://decodo.com/faq/billing/do-you-offer-a-free-trial ; https://help.decodo.com/docs/trials
- IG benchmark: https://proxyway.com/best/instagram-scrapers ; TikTok: https://dev.to/agenthustler/best-tiktok-scrapers-in-2026-which-apify-actor-actually-works-3h01
- Dossier collegato: `03-api-commerciali.md` (prezzi per unità, Clockworks, Supadata 206).

## Verifica ondata 2-bis (2026-12-04)

Sito ufficiale non raggiungibile da questa sessione (DNS): apify.com, api.apify.com, scrapecreators.com, transcriptfetch.com. aisotools.com è usato solo come fonte di ricerca. web.archive.org bloccato.

| Domanda | Esito | Dato trovato | Perché resta NV |
|---|---|---|---|
| 1. Apify Free: 5 $/mese senza carta; fine credito | **Risolta** (due fonti concordi) | Ricorrente mensile, senza carta. Non si riporta. A credito esaurito l'account si blocca fino al ciclo successivo | Limiti di concorrenza in conflitto (5 o 25): NV |
| 2. Prezzo apify/instagram-reel-scraper | **Parziale** | 2,30 $/1000 (listing). Una pagina dice "da 1,00 $" | "da" non spiegato |
| 2. Prezzo apify/instagram-scraper | **Ancora NV** | Terza fonte: 1,30-1,50 $/1000 post | Pagina ufficiale non raggiungibile |
| 2. clockworks/tiktok-scraper: eventi e prezzi | **Ancora NV** | Pay per event, confermato. Nessuna tabella eventi | Pagina non raggiungibile |
| 2. shouldDownloadVideos e sottotitoli | **Ancora NV** | Solo un attore sorella con evento "Video download" (0,037 $ free), non trasferibile | Dato non confermato per l'attore principale |
| 2. apify/instagram-hashtag-scraper | **Ancora NV** | "da 1,90 $/1000" sulla pagina prezzi, 2,30 $/1000 sullo store | Conflitto interno ad Apify |
| 3. ScrapeCreators: una tantum o mensile | **Risolta: una tantum** [terze] | Nessun piano mensile. I crediti non scadono | Fonti terze |
| 3. ScrapeCreators: costo per endpoint | **Parziale** | Trascrizione TikTok: 1 credito; +10 con fallback AI (video sotto 2 minuti). 0 crediti se nessuna trascrizione (una terza fonte) | IG post e prezzi pacchetti in conflitto |
| 4. TranscriptFetch: 50 o 100 crediti/mese | **Ancora NV, prevale 100** | aisotools: 100 crediti al mese, senza carta, nessun riporto. A pagamento (terza): Basic 5 $/500, Pro 15 $/5.000, Mega 45 $/50.000, top-up 10 $/1.000 | Sito ufficiale non raggiungibile. Stork.ai dice 50 in una sezione e 100 in un'altra |
| 5. EnsembleData: 50 unità/giorno permanente | **Ancora NV** | aisotools: "$0 forever" a 50 unità/giorno, ma la voce si chiama "Free Trial". Capterra: free trial, senza dettagli | Nome in conflitto, sito ufficiale non raggiungibile |

Rimangono NV: prezzi evento Clockworks e Instagram Apify, TranscriptFetch, EnsembleData. Per chiuderle: abilitare apify.com, api.apify.com, scrapecreators.com e transcriptfetch.com nella rete della sessione, poi rifare la verifica.

## Supadata e ScrapeCreators dalle fonti primarie (ondata 6)

Data: 2026-12-04. Ricercatore-social, ondata 6. Fonti letti: repo GitHub ufficiali (README), PyPI, pagina npm (403, non letta), snippet di ricerca. docs.supadata.ai e docs.scrapecreators.com non risolvono il DNS da questa sessione: vanno abilitati nelle impostazioni di rete per la verifica finale. Budget ricerche web (17 su 18) quasi esaurito.

### Supadata

- **Endpoint trascrizione** [V, doc ufficiale via snippet]: `GET https://api.supadata.ai/v1/transcript`. Header: `x-api-key`. Parametri: `url`, `mode` (`native`, `generate`, `auto`; default auto; file = sempre generate), `lang` (ISO 639-1), `text` (true = testo unico, false = segmenti con timestamp).
- **Costo** [V, due fonti concordi]: trascrizione nativa 1 credito; generata 2 crediti al minuto. Con `auto` un video senza sottotitoli può costare caro: usare `mode=native` quando si può.
- **206** [V, doc errori]: "transcript unavailable", **addebitato 1 credito** anche senza testo. Il controllo errori va fatto sullo status code, non solo con `raise_for_status()`.
- **Timeout** [V, doc]: se l'app va in timeout, la richiesta conta lo stesso.
- **Job asincroni**: SDK Python e JS restituiscono `job_id` / `jobId` per i casi lunghi, poi si chiama `get_job_status` / `getJobStatus` (stati: queued, active, completed, failed). Il "202" del dossier non compare nei README [NV].
- **Metadati** [V, snippet doc]: `GET https://api.supadata.ai/v1/metadata?url=` (universale: TikTok, IG, YouTube, X, Facebook). L'endpoint YouTube-specifico è marcato come deprecato.
- **Piano gratuito**: 100 richieste/mese, senza carta [V, pagina prezzi via snippet]. Aggregatori dicono "100 crediti/mese" e "1 richiesta al secondo" [NV]. Il sito dice "requests", non "credits": l'unità non è chiara.
- **SDK** [V]: Python `supadata` 1.6.0, rilascio 23 feb 2026, Python >=3.7, repo supadata-ai/py (PyPI punta a supadata/py: minore). JS `@supadata/js`: repo supadata-ai/js, versione non letta (npm 403). Nei README il client si crea con `Supadata(api_key=...)` (Python) o con la chiave in opzioni (JS): la chiave va sempre lato server.
- **MCP ufficiale** [V, README supadata-ai/mcp]: remoto `https://api.supadata.ai/mcp`. Auth: OAuth 2.1 (sessione scade dopo 30 giorni di inattività) oppure header `x-api-key`. Locale: `npx -y @supadata/mcp` con `SUPADATA_API_KEY`. Tool: `supadata_transcript`, `supadata_metadata`, `supadata_check_transcript_status`, `supadata_extract`, `supadata_scrape`, `supadata_map`, `supadata_crawl` (e i check di stato). Nessun costo indicato nel README.

Esempio (senza chiave vera, da Worker, mai dal browser):
```ts
const r = await fetch(
  "https://api.supadata.ai/v1/transcript?url=" + encodeURIComponent(videoUrl) + "&mode=native&text=true",
  { headers: { "x-api-key": env.SUPADATA_API_KEY } }   // secret del Worker
);
```

### ScrapeCreators

- **Nessun SDK ufficiale trovato** [V per la ricerca, NV per l'assenza]. Il repo ufficiale è la CLI `github.com/ScrapeCreators/scrapecreators-cli` (242 commit, nessuna release, data ultimo commit non letta) [V]. Pacchetto npm `@scrapecreators/cli` citato da pkgstats: se ufficiale non verificato [NV]. Integrazioni Composio e Scalekit sono di terzi.
- **Auth** [V, CLI]: header `x-api-key`; variabile `SCRAPECREATORS_API_KEY`; MCP su `https://api.scrapecreators.com/mcp`. Base REST: `https://api.scrapecreators.com/v1/...`.
- **Endpoint** (da CLI, percorsi da snippet di terzi [NV]):
  - TikTok: profilo `/v1/tiktok/profile?handle=`; video `/v2/tiktok/video?url=` (con `get_transcript=true` per i sottotitoli nativi; campo `download_no_watermark_addr`, o `play_addr` se `has_watermark` è false); trascrizione `/v1/tiktok/video/transcript?url=&language=` (risposta WEBVTT con tempi).
  - Instagram: profilo `/v1/instagram/profile`; post/reel `/v1/instagram/post?url=` (campo video URL NON confermato [NV]); reel di un profilo `/v1/instagram/user/reels`; ricerca reel `reels-search`.
- **Crediti** [V pagina vendor via snippet]: "credits never expire"; cache = 0 crediti ("CACHE HIT 0 credits"). Pacchetto 47 $ = 25.000 crediti; PAYG 497 $ = 500.000 [V, snippet, ma una fonte dice "10 $ per 5.000" [NV]].
- **Costo per endpoint** [CONFLITTO, NV]: la maggior parte 1 credito; trascrizione TikTok con AI fallback: +10 crediti (blog) oppure flat 1 credito per video fino a 120 secondi (pagina video info). Find Social Profiles 10 crediti (terza fonte).
- **Crediti gratis** [CONFLITTO, NV]: 100 (pagina ufficiale, 2 fonti); 1.000 (snippet della pagina con `?via=signup`); 10.000 (README CLI, "GitHub signup"; nessuna altra fonte lo conferma). Bonus fino a 1.200 o 7.000 con azioni: non chiaro. Senza carta [V].
- **Rate limit** [V, pagina vendor via snippet]: nessun limite per account né per minuto dichiarato; consigliato restare sotto 500 richieste concorrenti. Nessuna recensione indipendente letta.

Esempio (senza chiave vera, da Worker, non testato):
```ts
const r = await fetch(
  "https://api.scrapecreators.com/v1/tiktok/video/transcript?url=" + encodeURIComponent(videoUrl),
  { headers: { "x-api-key": env.SCRAPECREATORS_API_KEY } }
);
```

### Architettura (Cloudflare Worker)

- Sì: le chiavi vanno nel Worker come secret (`npx wrangler secret put NOME`), per sviluppo in `.dev.vars` (non committato). Il Worker chiama Supadata/ScrapeCreators lato server e restituisce al PWA la risposta con CORS, così la chiave non arriva mai al browser [V pattern, NV per le policy CORS dei due vendor].
- Cache: usare `cache_max_age` su ScrapeCreators e salvare il risultato nel proprio storage per non pagare due volte lo stesso video.

### Domande aperte (ondata 6)
- ScrapeCreators: crediti gratis reali (100, 1.000 o 10.000)? Serve verifica su app.scrapecreators.com.
- ScrapeCreators: costo trascrizione TikTok con AI fallback (1 o 10 crediti)? Campo video URL dei reel IG?
- Supadata: il piano gratuito conta "requests" o "credits"? Limite 1 al secondo confermato?
- Supadata: `@supadata/js` versione attuale; `api.supadata.ai` e `docs.*` da verificare con dominio abilitato.
- Test pratico: 20 video TikTok e 20 reel IG con il Worker, misurando i crediti spesi.

### Fonti (ondata 6)
- https://github.com/supadata-ai/mcp (README raw)
- https://github.com/supadata-ai/py (README raw); https://pypi.org/project/supadata/
- https://github.com/supadata-ai/js (README raw); https://www.npmjs.com/package/@supadata/js (403)
- https://github.com/ScrapeCreators/scrapecreators-cli
- https://docs.supadata.ai/get-transcript (snippet, DNS KO nella fetch diretta); https://docs.supadata.ai/errors (snippet)
- https://scrapecreators.com/credits-never-expire ; https://scrapecreators.com/tiktok-video-info-api ; https://scrapecreators.com/no-rate-limits (snippet)
- https://scrapecreators.com/blog/best-tiktok-transcript-apis (snippet)
