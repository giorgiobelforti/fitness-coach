# API e scraper commerciali per Instagram e TikTok

Ricerca del 2026-12-04 (ricercatore-social, tema 03). Dossier per la Divisione Social.

**Avviso sulle fonti.** In questo ambiente di sviluppo la rete non risolve i siti ufficiali dei fornitori (apify.com, scrapecreators.com, supadata.ai, ensembledata.com, sociavault.com, tikapi.io, hikerapi.com, brightdata.com, scraperapi.com, zyte.com, data365.co, scrapingdog.com, getphyllo.com). Tutti i prezzi qui sono presi da snippet di ricerca e da siti terzi (blog di concorrenti, Capterra, G2, aggregatori). Quando non c'è una fonte concorde o una verifica ufficiale è marcato **[NV]** (non verificato). Prima di spendere, ricontrollare sulla pagina prezzi ufficiale di ogni fornitore, oppure abilitare gli host nelle impostazioni di rete della sessione e rifare la verifica.

## Sintesi
1. Per il nostro caso (300 video al mese, IG + TikTok, con URL del video) **Apify resta il più economico e affidabile**: ~1–2 $/mese, dentro il credito gratuito di 5 $. Già in uso.
2. **ScrapeCreators** è la riserva più interessante: 1 credito per chiamata, endpoint TikTok con URL di download senza filigrana, prezzo per credito ~0,001 $ (terze parti). Costo per 300 chiamate ≈ 0,30–0,56 $. Da provare.
3. Le API "a piano fisso" (EnsembleData 100 $/mese, TikAPI 29 $/mese, Data365 ~300 €/mese, Phyllo ~199 $/mese, RocketAPI 49 €/mese) costano più del nostro uso reale. Non convengono.
4. Per le **trascrizioni** Supadata costa 1 credito per trascrizione nativa e 2 crediti/minuto se generata: ~5 $/mese per 300 trascrizioni native, ma non restituisce il video. Il rischio di affidabilità è segnalato (401 intermittenti nel feedback board).
5. Il rischio principale non è il prezzo fisso ma **il cambio di modello di prezzo**: il TikTok Scraper di Clockworks è passato a pay-per-event con aumenti segnalati fino a 40 volte. Va tenuto sotto controllo con un tetto per run (`maxTotalChargeUsd`).

## Strumenti/fonti (tabella)

| Fornitore | Tipo | Prezzo (per 1000 o piano) | Gratis | Piattaforme | Video scaricabile | Affidabilità / note | Stato |
|---|---|---|---|---|---|---|---|
| **Apify – apify/instagram-reel-scraper** | Actor ufficiale | 2,30 $/1000 (una scheda); 1,00 $/1000 (altra scheda) [NV] | Apify Free: 5 $/mese di credito, senza carta | IG | Sì: `videoUrl` firmato, scade in ~1 giorno (dal nostro uso) | Ufficiale, mantenuto. Due prezzi in conflitto | Funziona (in uso) |
| **Apify – clockworks/tiktok-scraper** | Actor community-like (Clockworks) | da 1,70 $/1000 (snippet); Starter 4 $/1000 (commento del vendor) [NV] | come sopra | TikTok | Sì: mp4 nel key-value store (`shouldDownloadVideos`) | Pay-per-event. Issue "Unsustainable price increase" e "40x increase" (chiuse, esito non chiaro) | Funziona, rischio costo |
| **Apify – clockworks/tiktok-profile-scraper** | Actor | da 2,50 $/1000 [NV] | come sopra | TikTok profili | No | Per lista profili | NV |
| **Apify – clockworks/tiktok-video-scraper** | Actor | 10 $/1000 video [NV] | come sopra | TikTok | Dipende dall'input | Più caro | NV |
| **Apify – scraptik/tiktok-api** (ScrapTik) | Actor community | 0,002 $/richiesta, qualunque numero di risultati [terze] | come sopra | TikTok | NV | Prezzo per richiesta: utile per profili grandi | NV |
| **Apify – ensembledata/tiktok-api** | Actor ufficiale EnsembleData | NV | come sopra | TikTok | NV | Nel listing Apify | NV |
| **Apify – attori community IG reel** | Actor | da 0,20 $/1000 a 4,99 $/1000; uno a 1 $/1000 eventi unici [terze] | come sopra | IG | Alcuni dichiarano URL video senza filigrana [NV] | Qualità variabile, verificare | NV |
| **ScrapeCreators** | API a crediti | ~0,001 $/credito (terze); pacchetto 47 $ = 25.000 crediti (già in notizia precedente) [NV]; "1 richiesta = 1 credito" (sito, citato da terze) | 100 crediti (una fonte), 1000 o 20 crediti (altre): **in conflitto** | TikTok, IG, YouTube, X, LinkedIn, Facebook, Reddit, Threads, Pinterest e altri. Tutti i piani includono tutte le API | Sì per TikTok: `download_no_watermark_addr` (o `play_addr` se `has_watermark` false). IG post: NV | Vendor dice "sincrono, affidabile"; nessuna recensione indipendente trovata. Consiglia <500 richieste concorrenti | Da provare |
| **EnsembleData** | API a unità giornaliere | piano Wood 100 $/mese (1.500 unità/giorno); Bronze 200 $; Silver 400 $; Gold 800 $; top 1.400 $ (fonti in conflitto) [NV] | Trial 50 unità/giorno (non permanente) | 8 piattaforme (TikTok, IG, YouTube, X, Reddit, Twitch, Threads, Snapchat) | NV. Nessun endpoint di download reel IG documentato | Costo per endpoint 1–10 unità: NV. Unità non riportate al giorno dopo | Non necessario per il nostro volume |
| **Supadata** | API trascrizioni (credito) | 1 credito = trascrizione nativa; 2 crediti/minuto se generata. Basic 5 $/mese (300 crediti, solo annuale) [terze]; auto-ricarica 10 $/1000 [terze]; piani superiori fino a 897 $/mese | 100 crediti/mese (una fonte; un'altra dice 25) [NV] | TikTok, IG Reels, X, Facebook, file caricati | **No** (solo testo; metadati su endpoint separato) | 401 intermittenti segnalati sul feedback board. Crediti non riportati. Due path API diversi (`/v1/transcript` e `/v1/tiktok/transcript`): verificare | Utile solo per la trascrizione |
| **SociaVault** | API a crediti | pacchetto 150.000 crediti (non visto il prezzo); 1–2 crediti per chiamata [NV] | Prime 100 richieste (blog proprio) [NV] | IG, TikTok e altre | NV | Fonti quasi tutte di marketing del vendor. Recensioni: Capterra, G2 presenti | Non valutabile senza pagina prezzi |
| **TikAPI** | API a piano mensile | Starter 29 $/mese (300 req/giorno); Pro 79 $; Business 189 $ (10.000/giorno); Basic ~15 $ (in conflitto) [terze] | Non chiaro | TikTok (account-level OAuth) | NV | Endpoint premium solo dal piano Business. Trustpilot presente (non letto) | Piano fisso |
| **HikerAPI** | API Instagram a richiesta | Start 0,02 $/req; Standard 0,001 $/req; Business 0,00069 $/req; Ultra 0,0006 $/req [terze, in conflitto] | 100 richieste gratis (una scheda) [NV] | Instagram (TikTok: NV) | NV | Deposito minimo (Start 20 $ una tantum, Standard 100 $); una recensione segnala costi nascosti sotto i 100 $ di ricarica | Affidabile per IG, da verificare |
| **RocketAPI** | API Instagram a piano | da ~0,001 €/req; piano base 49 €/mese (50.000 req); top 499 €/mese (1M req) [concorrente] | 100 richieste gratis [NV] | Instagram (~38 endpoint) | NV | Nessun MCP mantenuto. Una guida dice che non pubblica prezzi: in conflitto | Verificare |
| **Lamatok** | API TikTok/IG a richiesta | 0,60–1,00 $/1000 richieste [terze] | 100 richieste gratis, senza carta [terze] | TikTok (IG: NV) | NV | Non trovata pagina ufficiale; raccomandazione di un concorrente, possibile bias | Da verificare |
| **RapidAPI** (marketplace) | Marketplace di API | dipende dalla scheda: es. Ultra 20 $/mese (150.000 req) + 0,0003 $/req; Mega 30 $/mese (1,5M req) + 0,00003 $/req; Pro downloader 10 $/mese | Piano Basic gratuito (100/giorno in una scheda; 500.000/mese in un'altra) | Varia | Varia (molti downloader senza filigrana) | Popolarità del blog RapidAPI datata (tag 2021). Ogni scheda ha un fornitore diverso: rischio alto | Variabile |
| **Bright Data** – dataset TikTok | Dataset | 250 $ per 100.000 record (2,50 $/1000) acquisto una tantum; 100K, 500K, 1M, 5M, 20M | Campione gratuito per ogni dataset | TikTok (Posts, Profiles, Shop, Comments) | Non verificato | Non adatto a 300 video al mese | NV |
| **Bright Data** – TikTok Scraper API a consumo | Scraper API | 1,5 $/1000 record (PAYG) [NV] | No | TikTok | NV | Brand grande, supporto formale | NV |
| **Data365** | API a crediti | Basic 300 €/mese (una rete), Standard 850 €/mese (tre reti); custom per sette reti [terze] | No | IG, TikTok e altri (sette reti con piano custom) | NV | Prezzi non pubblicati sul sito (G2) | Troppo caro per il nostro uso |
| **Phyllo** | API con consenso del creator | Solo su preventivo; entry ~199 $/mese [terze, non confermato] | No | 20–25+ piattaforme | Solo contenuti autorizzati dal creator (Stories e Reel metrics) | Non adatto: serve il consenso dei creator che seguiamo (i trainer non ce lo darebbero) | Escluso |
| **Scrapingdog** – Instagram | Scraper API a crediti | Lite 40 $/mese (200.000 crediti = ~13.333 richieste IG, ~3 $/1000); Standard 90 $/mese (~66.666 richieste IG) | Trial 1000 crediti (o 100, in conflitto) [NV] | Instagram; TikTok Scraper API lanciato (prezzo NV) | NV | Credit per chiamata diversi per scraper | Parziale |
| **ScraperAPI** (generico) | Proxy/scraping HTML | Hobby 49 $/mese (100.000 crediti); richiesta base = 1 credito; rendering JS = 10 crediti | 1.000 crediti/mese (docs); 5.000 nei primi 7 giorni (docs) | Qualunque sito, non ha endpoint social | No (HTML) | Serve parsing proprio; non adatto a IG/TikTok | Scartato per il tema |
| **Zyte API** (generico) | Scraping/browser API | HTTP da 0,13 $/1000; browser da 1,01 $/1000; piani 100/200/350/500 $/mese riducono i prezzi | Trial [NV] | Qualunque sito | No (HTML) | Enterprise; non ha endpoint social | Scartato per il tema |

### Endpoint disponibili (quelli verificati)
- **ScrapeCreators**: `/v1/tiktok/profile`, `/v3/tiktok/profile/videos`, video TikTok (incl. slideshow), `/v1/instagram/profile`, `/v1/instagram/post` (reel incluso, `x-api-key`), endpoint trascrizione TikTok non ufficiale. Ricerca e hashtag: NV.
- **Supadata**: `GET https://api.supadata.ai/v1/transcript` per TikTok, Instagram Reel, X, Facebook, file. Metadati su endpoint separato. Profilo, ricerca, hashtag: non previsti.
- **Apify IG reel**: input `username`, `resultsLimit`; output con `videoUrl`, `caption`, `timestamp`, `videoDuration`, `videoPlayCount`, `ownerUsername` (già in uso).
- **Apify TikTok (Clockworks)**: profili, video, input `profiles`, `resultsPerPage`, `profileSorting`, `shouldDownloadVideos`.
- **Bright Data**: dataset TikTok per Posts, Profiles, Shop, Comments.
- **EnsembleData**: profili e post TikTok e IG, altri 6 social. Download reel IG: non documentato [NV].
- **RocketAPI**: ~38 endpoint Instagram. Ricerca/hashtag: NV.
- Altri (TikAPI, HikerAPI, Lamatok, SociaVault, Data365, Scrapingdog): elenco endpoint NV.

### Latenza
- Scraper API IG, post: media 4,2 s (benchmark AIMultiple; un fornitore, nome non chiaro nell'estratto).
- Un fornitore con successo più alto (91,2%) ma latenza media 24 s nello stesso benchmark.
- Apify: run asincrona (il nostro Worker fa poll ogni 84 ore). La latenza è di minuti, non secondi: va bene per il nostro uso a batch.
- Per gli altri: NV. Nessun benchmark TikTok vs IG trovato.

### Affidabilità e recensioni
- **Apify**: piattaforma matura. Problema noto: passaggio di Clockworks TikTok da pay-per-usage a pay-per-event, con aumenti di costo segnalati (1.900%–7.900% per un utente, 30 $→200 $ al giorno per un altro; esito non chiaro). Apify conferma che alcuni campi sono spariti con il cambio.
- **ScrapeCreators**: nessuna recensione indipendente trovata (né Reddit). Recensioni G2 presenti, non lette.
- **Supadata**: segnalazioni di 401 intermittenti sul feedback board (non risolte nei dati visti).
- **TikAPI, HikerAPI**: Trustpilot presenti (non letti).
- **EnsembleData, SociaVault, RocketAPI, Lamatok**: nessuna recensione utente trovata in questa ricerca.
- **Regola generale** dai dossier di ricerca: gli attori cambiano spesso; tenere un secondo fornitore come riserva.

### Calcolo costo per 300 video al mese
Assunzioni: 300 chiamate di metadati + URL video (1 per video); colonna "con trascrizione" aggiunge 300 trascrizioni. Dati di prezzo come da tabella sopra, per cui il valore è **indicativo**.

| Fornitore | Costo per 300 video (metadati + URL) | Con trascrizione per video | Note |
|---|---|---|---|
| **Apify IG reel + Clockworks TikTok** | 0,81–1,89 $ | 1,11–2,49 $ (trascrizione a 1–2 $/1000 da note precedenti [NV]) | Dentro i 5 $ gratuiti. Il migliore per IG + TikTok con video |
| **ScrapeCreators** | 0,30–0,56 $ (1 credito/chiamata) | NV (endpoint trascrizione TikTok, costo NV) | Solo IG/TikTok del nostro schema; 0 $ col trial se coperto dai crediti gratis |
| **Lamatok** | 0,18–0,30 $ | NV | Piattaforma IG non confermata; affidabilità non verificata |
| **HikerAPI (solo IG)** | 0,30 $ (Standard) o 6 $ (Start) | NV | Deposito minimo 20–100 $; TikTok non verificato |
| **RocketAPI (solo IG)** | ~0,30 € a consumo [NV] / piano 49 €/mese | NV | Prezzo a consumo non confermato |
| **Bright Data PAYG TikTok** | 0,45 $ | NV | Dataset (250 $/100K) non adatto |
| **RapidAPI TikTok (scheda gratuita)** | 0 $ entro il piano gratuito (limite per scheda) | NV | Rischio: fornitore sconosciuto per ogni scheda |
| **Scrapingdog (IG)** | 40 $ (piano Lite) | NV | TikTok prezzo NV |
| **Supadata** | solo trascrizione: 5 $ (300 nativi) | ~10 $ (generate, 600 crediti) [NV] | Nessun video |
| **TikAPI** | 29 $ (Starter, 300 req/giorno) | NV | Endpoint premium solo Business 189 $ |
| **EnsembleData** | 100 $ (piano minimo Wood) | NV | Eccessivo per 300 video |
| **Data365** | ~300 € (Basic, una rete) | NV | Eccessivo |
| **Phyllo** | ~199 $ (entry, terze) | — | Escluso (consenso creator) |
| **SociaVault** | NV (150.000 crediti, prezzo non visto) | NV | Non valutabile |
| **ScraperAPI / Zyte** | 0 $ entro il piano gratuito o 0,04–0,30 $ (HTML) | — | Non danno video né metadati social |

## Dettagli
- **Apify** (IG e TikTok): il credito gratuito di 5 $/mese è scaduto ogni mese, senza riporto. Quando finisce, l'account Free si blocca fino al ciclo successivo (pay-as-you-go solo su piani a pagamento). Concorrenza: 5 o 25 a seconda della fonte [NV]. Il piano Starter è 19 $ o 29 $ (fonti in conflitto) [NV].
- **ScrapeCreators**: nota dalla doc terza (Composio) che la chiave si usa in header `x-api-key`. Cache: con `cache_max_age` una risposta in cache costa 0 crediti (dalla pagina del vendor, citata da terze). Utile per evitare pagare due volte lo stesso post.
- **EnsembleData**: il modello a unità giornaliere non si accumula; il piano più basso (100 $) è pensato per volumi molto più alti di quelli che ci servono.
- **Supadata**: la trascrizione dei reel IG nativa può restituire HTTP 206 senza testo, e in quel caso si paga 1 credito per niente (dal docs su GitHub). Da gestire nel codice: se 206, saltare alla trascrizione generata o a Whisper.
- **TikTok Clockworks**: il vecchio pay-per-usage (PPU) aveva costi bassi; quello nuovo (PPE) è a evento. Fare un test con un tetto per run prima di affidarsi al prezzo "da" della scheda.

## Novità e tendenze
- Tutti i vendor vanno verso il **pay-per-result o crediti** e lasciano il piano fisso solo ai volumi grandi.
- Compaiono **più API a prezzo per richiesta molto basso** (0,0006–0,002 $) da fornitori piccoli (HikerAPI, Lamatok, RocketAPI, ScrapTik). Più economici, ma con rischio di continuità.
- Il **consenso del creator** (Phyllo) è l'alternativa legale più pulita per i dati di account terzi, ma non è praticabile per i nostri creator.
- I prezzi cambiano spesso: le fonti di questa ricerca sono di luglio–dicembre 2026, con date diverse. Rifare la verifica ogni 3 mesi.

## Cosa consiglio
1. **Tenere Apify come fornitore principale** (già in uso, ~1–2 $/mese, con download video). Mettere un tetto per run e controllare il costo per run del TikTok Clockworks: se sale oltre una soglia, passare a un altro actor TikTok.
2. **Aggiungere ScrapeCreators come riserva** (1 credito per chiamata, URL video senza filigrana per TikTok). Prima di usarlo: verificare nella doc ufficiale (a) il campo video del post IG e (b) il costo dell'endpoint trascrizione. Test con 10–20 post.
3. **Non attivare piani fissi** (EnsembleData, TikAPI, Data365, Phyllo, RocketAPI, Scrapingdog TikTok) per il nostro volume.
4. **Non usare** ScraperAPI né Zyte: non hanno endpoint social.
5. **Supadata solo se serve una trascrizione di riserva** per TikTok. Il piano Basic costa circa 5 $/mese, ma il problema 401 va verificato prima.
6. Per le altre API (SociaVault, Lamatok, HikerAPI, RapidAPI) **servono verifiche dirette** prima di adottarle. Non sono da scartare, ma oggi non abbiamo dati sufficienti.
7. **Prima di qualsiasi scelta**: abilitare nella rete della sessione i domini ufficiali (apify.com, scrapecreators.com, supadata.ai, ensembledata.com, sociavault.com, tikapi.io, hikerapi.com) e rifare la verifica dei prezzi. Oggi tutto è da fonti terze.

### Domande aperte
- Prezzo ufficiale per credito di ScrapeCreators e costo degli endpoint (trascrizione, post IG).
- Endpoint IG che restituiscono URL video in SociaVault, HikerAPI, EnsembleData, TikAPI.
- Latenza reale per il nostro volume (test con 20 post).
- Esito delle issue Clockworks sul prezzo (chiuse, ma senza soluzione documentata).

## Fonti
- Apify Instagram Reel Scraper (listing): https://apify.com/apify/instagram-reel-scraper/issues/open
- Apify Reel Scraper di terze parti: https://apify.com/insta_scrapper/instagram-reels-scraper.md , https://apify.com/esdrasdw/instagram-content-scraper
- Apify Free plan: https://use-apify.com/docs/what-is-apify/apify-free-plan , https://apify.com/pricing
- Clockworks TikTok Scraper (pricing e issue): https://apify.com/clockworks/free-tiktok-scraper/pricing , https://apify.com/clockworks/tiktok-scraper/issues/unsustainable-price-bnhNrBZ9RVGFmTAuq , https://apify.com/clockworks/tiktok-scraper/issues/new-pricing-is-unsus-6N36mNl2K9k8EXt5g , https://apify.com/clockworks/tiktok-scraper/issues/pricing-structure-GgJ2G0RqYUCNMHEpp
- Clockworks Profile Scraper: https://apify.com/clockworks/tiktok-profile-scraper/pricing
- ScrapTik TikTok API: https://apify.com/scraptik/tiktok-api
- ScrapeCreators: https://scrapecreators.com/ , https://scrapecreators.com/blog/pay-as-you-go-social-media-scraping-api , https://scrapecreators.com/tutorials/ , https://scrapecreators.com/instagram/endpoints/post-reel-info , https://docs.composio.dev/toolkits/scrapecreators.md , https://www.g2.com/products/scrape-creators/reviews
- EnsembleData: https://aisotools.com/pricing/ensembledata , https://apify.com/ensembledata/tiktok-api/pricing , https://pypi.org/project/ensembledata/
- Supadata: https://supadata.ai/pricing (non raggiungibile), https://docs.supadata.ai/get-transcript , https://costbench.com/software/web-scraping/supadata/ , https://aisotools.com/pricing/supadata , https://transcriptapi.com/blog/transcriptapi-vs-supadata , https://supadata.ai/tiktok-transcript-api , https://supadata.featurebase.app/
- SociaVault: https://sociavault.com/pricing (non raggiungibile), https://www.capterra.com/p/10034364/SociaVault/
- TikAPI: https://www.blotato.com/blog/tiktok-api-pricing , https://www.g2.com/products/tikapi/pricing , https://creator-crawl-marketing.pages.dev/blog/tiktok-api-pricing-comparison
- HikerAPI: https://capterra.com/p/10039767/HikerAPI/ , https://github.com/hiker-api , https://subzeroid.github.io/blog/hikerapi-vs-rocketapi/
- RocketAPI: https://subzeroid.github.io/blog/best-instagram-api-2026/ , https://subzeroid.github.io/blog/hikerapi-vs-rocketapi/
- Lamatok: https://subzeroid.github.io/blog/best-tiktok-api-2026/
- RapidAPI: https://rapidapi.com/zetreex-group-zetreex-group-default/api/tiktok-unauthorized-api-scraper-no-watermark-analytics-feed/pricing , https://rapidapi.com/ko/artemlipko/api/instagram-statistics-api/pricing , https://rapidapi.com/blog/best-social-media-apis/
- Bright Data: https://brightdata.com/products/datasets/tiktok/posts , https://brightdata.com/products/web-scraper/tiktok
- Data365: https://data365.co/pricing (non raggiungibile), https://data365.co/instagram-api-pricing
- Phyllo: https://www.getphyllo.com/post/social-data-api-pricing , https://www.influencer-hero.com/blogs/phyllo-pricing-and-review , https://www.modash.io/es/blog/phyllo-api-alternatives
- Scrapingdog: https://www.scrapingdog.com/?p=23640 , https://www.scrapingdog.com/?p=26839
- ScraperAPI: https://docs.scraperapi.com/resources/faq/plans-and-billing , https://www.capterra.com/p/238595/Scraper-API/pricing/
- Zyte: https://docs.zyte.com/zyte-api/pricing.html , https://www.zyte.com/pricing/ (non raggiungibile)
- Latenza: https://research.aimultiple.com/social-media-scraping
- Costo per profilo (confronto): https://www.getphyllo.com/post/social-data-api-pricing
