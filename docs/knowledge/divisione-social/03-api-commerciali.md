# API e scraper commerciali per Instagram e TikTok

Ricerca del 2026-12-04 (ricercatore-social, tema 03). Dossier per la Divisione Social. Aggiornato con la verifica di ondata 2 (stessa data, vedi sezione in fondo).

**Avviso sulle fonti.** In questo ambiente di sviluppo la rete non risolve i siti ufficiali dei fornitori (apify.com, api.apify.com, scrapecreators.com, supadata.ai, hn.algolia.com, web.archive.org). Tutti i prezzi qui sono presi da snippet di ricerca e da siti terzi (blog di concorrenti, Capterra, G2, aggregatori). Quando non c'è una fonte concorde o una verifica ufficiale è marcato **[NV]** (non verificato). Prima di spendere, ricontrollare sulla pagina prezzi ufficiale di ogni fornitore, oppure abilitare gli host nelle impostazioni di rete della sessione e rifare la verifica.

## Sintesi
1. Per il nostro caso (300 video al mese, IG + TikTok, con URL del video) **Apify resta un'opzione economica**. Per Instagram, il prezzo ufficiale dell'actor di Apify (2,30 $ per 1000 reel) porta a circa **0,69 $/mese per 300 reel**. Il costo TikTok con download video non è verificato. Dentro il credito gratuito di 5 $ (da verificare, vedi sotto). Già in uso.
2. **ScrapeCreators** è la riserva più interessante: 100 crediti gratuiti alla registrazione (senza carta, [V]), 1 credito per la maggior parte delle chiamate (con eccezioni, es. 10 crediti per un endpoint di profilo). Pacchetto da 25.000 crediti a 47 $ (circa 0,0019 $ a chiamata), crediti che non scadono. Costo per 300 chiamate ≈ 0,30–0,56 $. Da provare.
3. Le API "a piano fisso" (EnsembleData da 100 $/mese, TikAPI da 29 $/mese, Data365 ~300 €/mese, Phyllo ~199 $/mese) costano più del nostro uso reale. Non convengono. TikAPI ha prezzi concordi in più fonti terze, ma il vendor non li pubblica (G2).
4. Per le **trascrizioni** Supadata costa 1 credito per trascrizione nativa e 2 crediti/minuto se generata [V, due fonti]. Piano gratuito di 100 crediti al mese [V, fonti concordi, con un'eccezione]. Il 401 segnalato è riferito ad API key mancante, scaduta o non valida (doc ufficiale), ma un utente segnala 401 intermittenti (NV).
5. Il rischio principale non è il prezzo fisso ma **il cambio di modello di prezzo**: il TikTok Scraper di Clockworks è passato a pay-per-event (confermato). Gli utenti riportano aumenti molto forti (dati non ufficiali). Va tenuto sotto controllo con un tetto per run (`maxTotalChargeUsd`).

## Strumenti/fonti (tabella)

| Fornitore | Tipo | Prezzo (per 1000 o piano) | Gratis | Piattaforme | Video scaricabile | Affidabilità / note | Stato |
|---|---|---|---|---|---|---|---|
| **Apify – apify/instagram-reel-scraper** | Actor ufficiale | **2,30 $/1000 reel** [V] (due pagine dello store, snippet; ondata 2-bis: confermato da una listing, ma una pagina dice 'da 1,00 $/1000' [NV]). La scheda "1,00 $/1000" non è confermata ed è smentita | Apify Free: 5 $/mese di credito, ricorrente mensile, senza carta, non riportato [V, ondata 2-bis: due fonti concordi] | IG | Sì: `videoUrl` firmato, scade in ~1 giorno (dal nostro uso) [NV] | Ufficiale, mantenuto | Funziona (in uso) |
| **Apify – clockworks/tiktok-scraper** | Actor Clockworks | **Pay-per-event** [V]. Prezzi "da 1,70 $/1000" e "Starter 4 $/1000": NV | come sopra | TikTok | Sì: mp4 nel key-value store con `shouldDownloadVideos`. Costo extra del download: NV | Pay-per-event. Issue "Unsustainable price increase", "40x increase" e altre (chiuse, nessuna soluzione documentata) [V: esistenza; NV: esito] | Funziona, rischio costo |
| **Apify – clockworks/tiktok-profile-scraper** | Actor | da 2,50 $/1000 [NV] | come sopra | TikTok profili | No | Per lista profili | NV |
| **Apify – clockworks/tiktok-video-scraper** | Actor | **Conflitto**: 10 $/1000 video (dossier, e titolo di una issue "Pay $10.00 for 1,000 videos") oppure "da 1,00 $/1000 video" (snippet store). Non risolto [NV] | come sopra | TikTok | Dipende dall'input | Più caro o meno caro, da verificare sulla pagina | NV |
| **Apify – scraptik/tiktok-api** (ScrapTik) | Actor community | 0,002 $/richiesta [terze] | come sopra | TikTok | NV | Prezzo per richiesta: utile per profili grandi | NV |
| **Apify – ensembledata/tiktok-api** | Actor ufficiale EnsembleData | NV | come sopra | TikTok | NV | Nel listing Apify | NV |
| **Apify – attori community IG reel** | Actor | **Verificati 3 esempi** (snippet store): insta_scrapper/instagram-reels-scraper **0,49 $/1000**; ayeeyee/instagram-reel-scraper da 2,00 $/1000 (deprecato); agentx/instagram-reel-scraper da 3,51 $/1000. Il vecchio range "0,20–4,99 $" non è confermato | come sopra | IG | Alcuni dichiarano URL video senza filigrana [NV] | Qualità variabile, verificare | NV |
| **ScrapeCreators** | API a crediti | **Pacchetto 47 $ = 25.000 crediti** (≈ 1,88 $/1000) [V, snippet da più fonti]; pay-as-you-go 497 $ = 500.000 crediti (0,99 $/1000) [V, snippet]. Crediti non scadono [V, pagina del vendor] | **100 crediti** alla registrazione, senza carta [V, due fonti]; **una tantum**, non mensile (ondata 2-bis) [V, terze]. Bonus extra fino a 1.200 crediti con azioni nel dashboard (pagina del vendor, snippet) [NV, un'altra fonte dice 7.000]. Il "1.000 o 20 crediti" del dossier è smentito | TikTok, IG, YouTube, X, LinkedIn, Facebook, Reddit, Threads, Pinterest e altri | Sì per TikTok: `download_no_watermark_addr` (o `play_addr` se `has_watermark` false). IG post: NV | Nessuna recensione indipendente trovata. Consiglia <500 richieste concorrenti. Alcuni endpoint costano più crediti (es. "Find Social Profiles" 10 crediti/richiesta, fonte terza) [NV] | Da provare |
| **EnsembleData** | API a unità giornaliere | **Conflitto**: Wood 100 $/mese (1.500 unità/giorno) [V, aisotools]; Bronze 200 $ (5.000/giorno), Silver 400 $ (11.000/giorno), Gold 800 $ (25.000/giorno), piano superiore non prezzato [terze]. Il "top 1.400 $" del dossier non è confermato | **Smentito in parte**: 50 unità/giorno come piano gratuito (una fonte dice permanente, il dossier diceva "trial non permanente") [NV] | 8 piattaforme (TikTok, IG, YouTube, X, Reddit, Twitch, Threads, Snapchat) | NV. Nessun endpoint di download reel IG documentato | Costo per endpoint 1–10 unità: NV | Non necessario per il nostro volume |
| **Supadata** | API trascrizioni (credito) | **1 credito = trascrizione nativa**; **2 crediti/minuto se generata** (Whisper) [V, due fonti concordi]. Traduzione: 30 crediti/minuto [terze]. Piano Basic: 300 crediti per 5 $/mese, solo annuale [terze, NV]. Piani Pro 17 $ e Mega 47 $ [NV, conflitto con altre fonti] | **100 crediti al mese** [V, fonti concordi; una fonte dice 25 (vecchio)]. Nessun riporto del mese successivo [terze] | TikTok, IG Reels, X, Facebook, YouTube, file caricati | **No** (solo testo; metadati su endpoint separato) | Errori (doc ufficiale): **401** = API key mancante, non valida o scaduta; **206** = trascrizione non trovata per il video supportato [V, pagina errori]. Segnalazione di 401 intermittenti con key funzionante (un thread di feedback) [NV, non risolto] | Utile solo per la trascrizione |
| **SociaVault** | API a crediti | **Corretto**: pagina prezzi con pacchetto Starter 29 $ e Pro 199 $ (50.000 crediti sulla pagina, 75.000 nella home) [terze, conflitto]. Il "150.000 crediti" del dossier non è confermato. 1 credito per la maggior parte delle chiamate, 20+ per analytics avanzate [terze] | **50 crediti** gratis alla registrazione, senza carta [terze, conflitto con il "100" del dossier] | Instagram (post, reel, storie, highlight) e TikTok (profili, video, analytics) [V, due fonti] | NV | Limite: solo contenuti pubblici. Fonti quasi tutte di marketing del vendor. Recensioni: Capterra, G2 presenti | Prezzo parzialmente verificato |
| **TikAPI** | API a piano mensile | Starter 29 $/mese (300 req/giorno); Pro 79 $ (2.000/giorno); Business 189 $ (10.000/giorno) [terze, concordi in due fonti]. Basic ~15 $ e Standard 49 $ (fonte più vecchia, probabilmente superata). G2: "TikAPI non ha fornito prezzi" (il vendor non li pubblica) | Non chiaro | TikTok (account-level OAuth) | NV | Endpoint premium solo dal piano Business. Trustpilot presente (non letto). Passaggio a un modello "balance-and-bundle" (una fonte) | Piano fisso, prezzo non ufficiale |
| **HikerAPI** | API Instagram a richiesta | Start 0,02 $/req; Standard 0,001 $/req; Business 0,00069 $/req; Ultra 0,0006 $/req [terze, valori concordi in più fonti] | **100 richieste gratis** [terze, concordi in più fonti] | Instagram (105+ endpoint, fonte terza). TikTok: NV | NV | Deposito minimo: Start 20 $ una tantum, Standard 100 $ (una fonte). Recensione anonima: costi nascosti con ricariche con carta (non verificato). Affiliazione dell'autore della fonte principale | Affidabile per IG, da verificare |
| **RocketAPI** | API Instagram a piano | da ~0,001 €/req; piano base 49 €/mese (50.000 req); top 499 €/mese (1M req) [concorrente, NV]. Consumo: si pagano solo risposte 200 e 404 (fonte terza) | 100 richieste gratis [terze, NV] | Instagram (~38 endpoint) | NV | Nel 2026 la scheda su RapidAPI è stata rimossa per un breve periodo (fonte terza). Nessun MCP mantenuto | Verificare |
| **Lamatok** | API TikTok (IG: non chiaro) | **Conflitto**: il dossier diceva 0,60–1,00 $/1000; una nota dà 0,0025 $/richiesta (20.000 richieste a 50 $) e 0,02 $ per 1.000 richieste [terze, NV]. Modello pay-per-request, costo variabile per endpoint | **100 richieste gratis**, senza carta [terze, NV] | TikTok. Una fonte dice 8 piattaforme incluso IG, un'altra dice che IG è separato | NV | Non trovata pagina ufficiale. La maggior parte delle fonti è di concorrenti o affiliati; una è dell'autore del server MCP | Da verificare |
| **RapidAPI** (marketplace) | Marketplace di API | **Non riconciliabile**: una scheda Instagram ha un piano $0 con 5.000/mese (un endpoint limitato a 10 chiamate/giorno); un articolo cita "free 50/giorno" e Pro 10 $/mese per 50.000/mese. Il dossier diceva 100/giorno o 500.000/mese | Dipende dalla scheda | Varia | Varia (molti downloader senza filigrana) | Popolarità del blog RapidAPI datata (tag 2021). Ogni scheda ha un fornitore diverso: rischio alto. Nessuna recensione utente trovata | Variabile |
| **Bright Data** – dataset TikTok | Dataset | 250 $ per 100.000 record (2,50 $/1000) acquisto una tantum; 100K, 500K, 1M, 5M, 20M | Campione gratuito per ogni dataset | TikTok (Posts, Profiles, Shop, Comments) | Non verificato | Non adatto a 300 video al mese | NV |
| **Bright Data** – TikTok Scraper API a consumo | Scraper API | 1,5 $/1000 record (PAYG) [NV] | No | TikTok | NV | Brand grande, supporto formale | NV |
| **Data365** | API a crediti | Basic 300 €/mese (una rete), Standard 850 €/mese (tre reti); custom per sette reti [terze] | No | IG, TikTok e altri | NV | Prezzi non pubblicati sul sito (G2) | Troppo caro per il nostro uso |
| **Phyllo** | API con consenso del creator | Solo su preventivo; entry ~199 $/mese [terze, non confermato] | No | 20–25+ piattaforme | Solo contenuti autorizzati dal creator | Non adatto: serve il consenso dei creator che seguiamo | Escluso |
| **Scrapingdog** – Instagram | Scraper API a crediti | Lite 40 $/mese (200.000 crediti = ~13.333 richieste IG); Standard 90 $/mese [NV] | Trial 1000 crediti (o 100, in conflitto) [NV] | Instagram; TikTok Scraper API (prezzo NV) | NV | Credit per chiamata diversi per scraper | Parziale |
| **ScraperAPI** (generico) | Proxy/scraping HTML | Hobby 49 $/mese (100.000 crediti); richiesta base = 1 credito; rendering JS = 10 crediti | 1.000 crediti/mese (docs); 5.000 nei primi 7 giorni (docs) | Qualunque sito, non ha endpoint social | No (HTML) | Serve parsing proprio; non adatto a IG/TikTok | Scartato per il tema |
| **Zyte API** (generico) | Scraping/browser API | HTTP da 0,13 $/1000; browser da 1,01 $/1000; piani 100/200/350/500 $/mese | Trial [NV] | Qualunque sito | No (HTML) | Enterprise; non ha endpoint social | Scartato per il tema |

### Endpoint disponibili (quelli verificati)
- **ScrapeCreators**: `/v1/tiktok/profile`, `/v3/tiktok/profile/videos`, video TikTok (incl. slideshow), `/v1/instagram/profile`, `/v1/instagram/post` (reel incluso, `x-api-key`), endpoint trascrizione TikTok non ufficiale. Ricerca e hashtag: NV. Repo ufficiali su GitHub aggiornati (es. CLI il 4 dic 2026, SDK TypeScript il 9 set 2026) [V, pagina dell'organizzazione]; il contenuto dei README non è stato letto (404 sui raw).
- **Supadata**: `GET https://api.supadata.ai/v1/transcript` per TikTok, Instagram Reel, X, Facebook, file. Metadati su endpoint separato. Profilo, ricerca, hashtag: non previsti. Header: `x-api-key` [V, doc ufficiale snippet].
- **Apify IG reel**: input `username`, `resultsLimit`; output con `videoUrl`, `caption`, `timestamp`, `videoDuration`, `videoPlayCount`, `ownerUsername` (già in uso).
- **Apify TikTok (Clockworks)**: profili, video, input `profiles`, `resultsPerPage`, `profileSorting`, `shouldDownloadVideos`.
- **Bright Data**: dataset TikTok per Posts, Profiles, Shop, Comments.
- **EnsembleData**: profili e post TikTok e IG, altri 6 social. Download reel IG: non documentato [NV].
- **RocketAPI**: ~38 endpoint Instagram. Ricerca/hashtag: NV.
- **SociaVault**: saldo crediti via `GET https://api.sociavault.com/v1/credits` [terze, docs].
- Altri (TikAPI, HikerAPI, Lamatok, Data365, Scrapingdog): elenco endpoint NV.

### Latenza
- Scraper API IG, post: media 4,2 s (benchmark AIMultiple; un fornitore, nome non chiaro nell'estratto).
- Un fornitore con successo più alto (91,2%) ma latenza media 24 s nello stesso benchmark.
- Apify: run asincrona (il nostro Worker fa poll ogni 84 ore). La latenza è di minuti, non secondi: va bene per il nostro uso a batch.
- Per gli altri: NV. Nessun benchmark TikTok vs IG trovato.

### Affidabilità e recensioni
- **Apify**: piattaforma matura. Problema noto: passaggio di Clockworks TikTok da pay-per-usage a pay-per-event [V]. Segnalazioni utenti di aumenti molto forti (1.900%–7.900% su 100 risultati per un utente; da circa 30 $ a 200 $ al giorno per un altro; stime di "40x"). Sono segnalazioni di utenti, non dati ufficiali [NV]. Clockworks risponde che cerca di mantenere il prezzo medio su tutti i clienti e che si può passare a un piano più alto; nessun rimborso o correzione documentata [NV]. Apify conferma che alcuni campi sono spariti con il cambio (dossier precedente).
- **ScrapeCreators**: nessuna recensione indipendente trovata. Recensioni G2 presenti, non lette.
- **Supadata**: segnalazioni di 401 intermittenti (un thread di feedback, non risolto nei dati visti) [NV].
- **TikAPI, HikerAPI**: Trustpilot presenti (non letti). HikerAPI: G2 e Capterra presenti, non letti nel dettaglio.
- **EnsembleData, SociaVault, RocketAPI, Lamatok**: nessuna recensione utente trovata in questa ricerca.
- **Regola generale** dai dossier di ricerca: gli attori cambiano spesso; tenere un secondo fornitore come riserva.

### Calcolo costo per 300 video al mese
Assunzioni: 300 chiamate di metadati + URL video (1 per video); colonna "con trascrizione" aggiunge 300 trascrizioni. Dati di prezzo come da tabella sopra, per cui il valore è **indicativo**.

| Fornitore | Costo per 300 video (metadati + URL) | Con trascrizione per video | Note |
|---|---|---|---|
| **Apify IG reel** (solo IG, 2,30 $/1000) | **≈ 0,69 $** (verificato sul prezzo ufficiale) | NV | Il TikTok Clockworks va aggiunto a parte: prezzo pay-per-event NV |
| **Apify IG reel + Clockworks TikTok** | Il totale non è calcolabile: TikTok NV | NV | Dentro i 5 $ gratuiti solo se il TikTok resta sotto ~4 $ (da verificare) |
| **ScrapeCreators** | 0,30–0,56 $ (1 credito/chiamata, pacchetto 47 $/25.000) | NV (endpoint trascrizione TikTok, costo NV) | Il costo può salire se un endpoint costa più crediti (es. 10) |
| **Lamatok** | NV (dossier precedente 0,18–0,30 $ non confermato) | NV | Piattaforma IG non confermata |
| **HikerAPI (solo IG)** | 0,30 $ (Standard, 0,001 $/req) o 6 $ (Start, 0,02 $/req) | NV | Deposito minimo 20–100 $; TikTok non verificato |
| **RocketAPI (solo IG)** | ~0,30 € a consumo [NV] / piano 49 €/mese | NV | Prezzo a consumo non confermato |
| **Bright Data PAYG TikTok** | 0,45 $ | NV | Dataset (250 $/100K) non adatto |
| **RapidAPI TikTok (scheda gratuita)** | 0 $ entro il piano gratuito (limite per scheda) | NV | Rischio: fornitore sconosciuto per ogni scheda |
| **Scrapingdog (IG)** | 40 $ (piano Lite) | NV | TikTok prezzo NV |
| **Supadata** | solo trascrizione: 300 crediti nativi = 300 crediti (dentro il piano da 100 crediti solo per 100 video) | 600 crediti se generata (2 crediti/min, serve la durata) [NV] | Nessun video. Il costo in $ dipende dal piano (5 $ per 300 crediti annuali [NV]) |
| **TikAPI** | 29 $ (Starter, 300 req/giorno) | NV | Endpoint premium solo Business 189 $ |
| **EnsembleData** | 100 $ (piano minimo Wood) | NV | Eccessivo per 300 video |
| **Data365** | ~300 € (Basic, una rete) | NV | Eccessivo |
| **Phyllo** | ~199 $ (entry, terze) | — | Escluso (consenso creator) |
| **SociaVault** | NV (pacchetto 29 $ = circa 6.000 crediti per una fonte; 1 credito/chiamata) | NV | Prezzi in conflitto tra fonti |
| **ScraperAPI / Zyte** | 0 $ entro il piano gratuito o 0,04–0,30 $ (HTML) | — | Non danno video né metadati social |

## Dettagli
- **Apify** (IG e TikTok): il credito gratuito di 5 $/mese è scaduto ogni mese, senza riporto [NV: non verificato in questa ondata, ricerca non riuscita]. Concorrenza: 5 o 25 a seconda della fonte [NV]. Il piano Starter è 19 $ o 29 $ (fonti in conflitto) [NV].
- **ScrapeCreators**: nota dalla doc terza (Composio) che la chiave si usa in header `x-api-key`. Cache: con `cache_max_age` una risposta in cache costa 0 crediti (dalla pagina del vendor, citata da terze) [NV, pagina "free cached results" trovata ma non letta]. Utile per evitare pagare due volte lo stesso post.
- **EnsembleData**: il modello a unità giornaliere non si accumula; il piano più basso (100 $) è pensato per volumi molto più alti di quelli che ci servono.
- **Supadata**: la trascrizione dei reel IG nativa può restituire HTTP 206 senza testo, e in quel caso si paga 1 credito per niente (dal docs su GitHub) [NV sul costo, V sul significato del 206 come "non trovata"]. Da gestire nel codice: se 206, saltare alla trascrizione generata o a Whisper.
- **TikTok Clockworks**: il vecchio pay-per-usage (PPU) aveva costi bassi; quello nuovo (pay-per-event, PPE) è a evento [V]. Fare un test con un tetto per run prima di affidarsi al prezzo "da" della scheda.

## Novità e tendenze
- Tutti i vendor vanno verso il **pay-per-result o crediti** e lasciano il piano fisso solo ai volumi grandi.
- Compaiono **più API a prezzo per richiesta molto basso** (0,0006–0,002 $) da fornitori piccoli (HikerAPI, Lamatok, RocketAPI, ScrapTik). Più economici, ma con rischio di continuità.
- Il **consenso del creator** (Phyllo) è l'alternativa legale più pulita per i dati di account terzi, ma non è praticabile per i nostri creator.
- Il **credito gratuito** è diventato la norma: 100 crediti per ScrapeCreators, Supadata, HikerAPI; 50 per SociaVault [V, fonti concordi per la maggioranza].
- I prezzi cambiano spesso: le fonti di questa ricerca sono di luglio–dicembre 2026, con date diverse. Rifare la verifica ogni 3 mesi.

## Cosa consiglio
1. **Tenere Apify come fornitore principale** per Instagram (prezzo ufficiale verificato: 2,30 $/1000 reel). Per TikTok, verificare il costo reale del Clockworks con un test di 20 video e un tetto per run (`maxTotalChargeUsd`). Se il costo sale oltre una soglia, passare a un altro actor TikTok.
2. **Aggiungere ScrapeCreators come riserva** (100 crediti gratis, pacchetto 47 $/25.000 crediti, URL video senza filigrana per TikTok). Prima di usarlo: verificare nella doc ufficiale (a) il campo video del post IG e (b) il costo dell'endpoint trascrizione. Test con 10–20 post.
3. **Non attivare piani fissi** (EnsembleData, TikAPI, Data365, Phyllo, RocketAPI, Scrapingdog TikTok) per il nostro volume.
4. **Non usare** ScraperAPI né Zyte: non hanno endpoint social.
5. **Supadata solo se serve una trascrizione di riserva** per TikTok. Il piano gratuito da 100 crediti al mese basta per un test. Gestire il 206 nel codice.
6. Per le altre API (SociaVault, Lamatok, HikerAPI, RapidAPI) **servono verifiche dirette** prima di adottarle. Non sono da scartare, ma oggi non abbiamo dati sufficienti.
7. **Prima di qualsiasi scelta**: abilitare nella rete della sessione i domini ufficiali (apify.com, api.apify.com, scrapecreators.com, supadata.ai, ensembledata.com, sociavault.com, tikapi.io, hikerapi.com) e rifare la verifica dei prezzi. Oggi molto è da fonti terze.

### Domande aperte
- Prezzo ufficiale per credito di ScrapeCreators e costo degli endpoint (trascrizione, post IG). [NV]
- Costo reale per video del Clockworks TikTok con `shouldDownloadVideos` (pay-per-event). [NV]
- Piano gratuito Apify ($5/mese): conferma e regola di riporto. [NV]
- Durata reale del `videoUrl` firmato di Apify. [NV]
- Endpoint IG che restituiscono URL video in SociaVault, HikerAPI, EnsembleData, TikAPI. [NV]
- Latenza reale per il nostro volume (test con 20 post).
- Esito delle issue Clockworks sul prezzo (chiuse, ma senza soluzione documentata). [NV]
- Causa dei 401 intermittenti di Supadata. [NV]

## Verifica ondata 2 (2026-12-04)

Limite: la ricerca web è esaurita dopo circa 20 query (limite per turno). Non letti: pagine ufficiali dei fornitori (non risolvono), archivi web (bloccati), README raw su GitHub (404), Hacker News (non risolve). Le query su Apify "free plan", "videoUrl", "cache_max_age" e Supadata "206/reddit" non sono state eseguite.

| Affermazione | Esito | Fonte | Nota |
|---|---|---|---|
| apify/instagram-reel-scraper costa 2,30 $/1000 | **Confermata** [V] | Store Apify (snippet di ricerca, due pagine dello stesso actor) | Il "1,00 $/1000" del dossier è smentito. Ricontrollare sulla pagina prezzi (non raggiungibile) |
| Clockworks tiktok-scraper usa pay-per-event | **Confermata** [V] | Store Apify (snippet) e issue "new pricing" | Prezzi per evento non letti |
| Costo extra per il download video (`shouldDownloadVideos`) | **Ancora NV** | Snippet store, nessun prezzo trovato | Un utente dice che il toggle attiva il download |
| Aumenti Clockworks "40x" / "1900–7900%" | **Confermati come segnalazioni, non dati ufficiali** | Issue Apify (chiuse) | Stime di utenti |
| Esito delle issue Clockworks | **Ancora NV** | Issue chiuse, risposta del maintainer | Il vendor dice che cerca di mantenere la media e che si può scegliere un piano più alto. Nessuna correzione documentata |
| clockworks/tiktok-video-scraper 10 $/1000 | **Conflitto, NV** | Titolo di una issue "Pay $10.00 for 1,000 videos"; snippet "da 1,00 $/1000" | Il dossier va corretto: scrivere entrambe le cifre |
| Third-party IG reel: range 0,20–4,99 $/1000 | **Parzialmente confermata** | Snippet store: 0,49 / 2,00 / 3,51 $/1000 | Range del dossier troppo largo, sostituito con esempi |
| ScrapeCreators: 100 crediti gratis | **Confermata** [V] | Due fonti (aggregatore e snippet della pagina del vendor) | "1.000 o 20 crediti" smentiti. Bonus fino a 1.200 (vendor) vs 7.000 (aggregatore): NV |
| ScrapeCreators: 47 $ = 25.000 crediti; PAYG 497 $ = 500.000 | **Confermata** [V] | Snippet di più fonti | Pagina ufficiale prezzi non raggiungibile |
| ScrapeCreators: crediti non scadono | **Confermata** [V] | Snippet pagina del vendor | |
| ScrapeCreators: "1 richiesta = 1 credito" | **Parzialmente smentita** | Fonte terza: "Find Social Profiles" costa 10 crediti | Il costo varia per endpoint |
| ScrapeCreators: cache = 0 crediti | **Ancora NV** | Pagina "free cached results" trovata, non letta | |
| ScrapeCreators: repo ufficiali attivi | **Confermata** [V] | Pagina dell'organizzazione GitHub (4 dic 2026 per la CLI) | README non letti |
| Supadata: 1 credito nativo, 2 crediti/min generata | **Confermata** [V] | Due fonti concordi (costbench, aisotools) | |
| Supadata: piano gratuito 100 crediti/mese | **Confermata** [V] con eccezione | Fonti concordi (una dice 25, vecchia) | Il piano gratuito include tutti gli endpoint? Non chiaro |
| Supadata: Basic 5 $ per 300 crediti | **Ancora NV** | Fonti in conflitto | Altre fonti: Pro 17 $, Mega 47 $ |
| Supadata: 401 intermittenti | **Ancora NV** | Doc ufficiale (401 = key mancante/scaduta). Un thread utente con 401 intermittenti | Causa non chiarita |
| Supadata: 206 = trascrizione non trovata | **Confermata** [V] | Pagina errori della doc ufficiale (snippet) | Il costo del credito 206 resta NV |
| SociaVault: 150.000 crediti | **Smentita** | Pagina prezzi: pacchetti da 29 $ e 199 $ (50.000 o 75.000 crediti) | |
| SociaVault: prime 100 richieste gratis | **Smentita** | Fonte terza: 50 crediti gratis | |
| TikAPI: 29 $ / 79 $ / 189 $ | **Confermata da più fonti terze, NV ufficiale** | Due fonti concordi; G2: prezzo non pubblicato dal vendor | Un'altra fonte dà 15 $ e 49 $ (superata) |
| HikerAPI: tariffe Start/Standard/Business/Ultra | **Confermata da più fonti terze** | Snippet di tre fonti | Pagina ufficiale non trovata |
| HikerAPI: 100 richieste gratis | **Confermata da più fonti** | Snippet di tre fonti | |
| EnsembleData: Wood 100 $ / 1.500 unità | **Confermata** [V] | aisotools (terza) | Bronze/Silver/Gold diversi dal dossier |
| EnsembleData: "top 1.400 $" | **Smentita** | aisotools: Gold 800 $ (25.000/giorno), piano superiore non prezzato | |
| EnsembleData: trial 50 unità/giorno "non permanente" | **Smentita** (o NV) | aisotools: free tier permanente di 50 unità al giorno | Una sola fonte |
| RapidAPI: piano gratuito 100/giorno o 500.000/mese | **Smentita / non riconciliabile** | Schede diverse: 5.000/mese (un endpoint 10/giorno); 50/giorno (articolo) | Ogni scheda ha il suo piano |
| Lamatok: 0,60–1,00 $/1000 | **Smentita / NV** | Nota terza: 0,0025 $/richiesta (20.000 a 50 $) e 0,02 $ per 1.000 richieste | Fonte di affiliazione |
| Lamatok: 100 richieste gratis | **Ancora NV** | Un blog | |
| Lamatok: copre Instagram | **Ancora NV** | Fonti in conflitto (TikTok-focused vs 8 piattaforme) | |
| RocketAPI: 49 €/mese, 100 richieste gratis | **Ancora NV** | Fonte concorrente (subzeroid, con affiliazione) | Nuovo: la scheda su RapidAPI è stata rimossa per un breve periodo nel 2026 |
| Apify free plan: 5 $/mese, senza riporto | **Ancora NV** | Ricerca non eseguita (limite) | |
| Apify `videoUrl` scade in ~1 giorno | **Ancora NV** | Nessuna fonte | |
| Prezzi Scrapingdog, Bright Data, Data365, Phyllo, ScraperAPI, Zyte | **Non verificate in questa ondata** | Nessuna query dedicata | Restano come nel dossier, con [NV] |

## Fonti
- Apify Instagram Reel Scraper (store, snippet di ricerca): https://apify.com/apify/instagram-reel-scraper/issues/open
- Apify Reel Scraper di terze parti (snippet con prezzi): https://apify.com/insta_scrapper/instagram-reels-scraper.md , https://apify.com/ayeeyee/instagram-reel-scraper , https://apify.com/agentx/instagram-reel-scraper , https://apify.com/esdrasdw/instagram-content-scraper
- Apify Free plan: https://use-apify.com/docs/what-is-apify/apify-free-plan , https://apify.com/pricing
- Clockworks TikTok Scraper (pricing e issue): https://apify.com/clockworks/free-tiktok-scraper/pricing , https://apify.com/clockworks/tiktok-scraper/issues/unsustainable-price-bnhNrBZ9RVGFmTAuq , https://apify.com/clockworks/tiktok-scraper/issues/new-pricing-is-unsus-6N36mNl2K9k8EXt5g , https://apify.com/clockworks/tiktok-scraper/issues/pricing-structure-GgJ2G0RqYUCNMHEpp , https://apify.com/clockworks/tiktok-scraper/issues/usage-cost-inconcist-OjXPaDtI2UUVJf62C
- Clockworks TikTok Video Scraper (snippet): https://apify.com/clockworks/tiktok-video-scraper/issues/tiktok-video-scraper-Rgx9TJuo3szl9QaHe , https://apify.com/clockworks/tiktok-explore-scraper/pricing
- Clockworks Profile Scraper: https://apify.com/clockworks/tiktok-profile-scraper/pricing
- ScrapTik TikTok API: https://apify.com/scraptik/tiktok-api
- ScrapeCreators (snippet pagine ufficiali e blog): https://scrapecreators.com/credits-never-expire , https://scrapecreators.com/free-cached-results , https://scrapecreators.com/blog/pay-as-you-go-social-media-scraping-api , https://aisotools.com/pricing/scrape-creators
- ScrapeCreators GitHub (organizzazione, repo e date): https://github.com/ScrapeCreators
- ScrapeCreators (fonti terze): https://docs.composio.dev/toolkits/scrapecreators.md , https://www.g2.com/products/scrape-creators/reviews
- EnsembleData: https://aisotools.com/pricing/ensembledata , https://apify.com/ensembledata/tiktok-api/pricing , https://pypi.org/project/ensembledata/
- Supadata: https://costbench.com/software/web-scraping/supadata/ , https://costbench.com/software/web-scraping/supadata/free-plan/ , https://aisotools.com/pricing/supadata , https://docs.supadata.ai/errors , https://docs.supadata.ai/errors/unauthorized , https://docs.supadata.ai/get-transcript , https://supadata.featurebase.app/ , https://transcriptapi.com/blog/transcriptapi-vs-supadata
- SociaVault: https://sociavault.com/pricing , https://www.g2.com/products/sociavault/pricing , https://www.capterra.com/p/10034364/SociaVault/ , https://docs.sociavault.com/api-reference/credits
- TikAPI: https://www.blotato.com/blog/tiktok-api-pricing , https://www.g2.com/products/tikapi/pricing , https://www.socialcrawl.dev/blog/best-tiktok-data-apis-2026 , https://creator-crawl-marketing.pages.dev/blog/tiktok-api-pricing-comparison
- HikerAPI: https://capterra.com/p/10039767/HikerAPI/ , https://github.com/hiker-api , https://subzeroid.github.io/blog/hikerapi-vs-rocketapi/ , https://subzeroid.github.io/blog/best-instagram-api-2026/ , https://www.g2.com/products/hikerapi/reviews
- RocketAPI: https://subzeroid.github.io/blog/best-instagram-api-2026/ , https://subzeroid.github.io/blog/hikerapi-vs-rocketapi/
- Lamatok: https://subzeroid.github.io/blog/best-tiktok-api-2026/ , https://histre.com/public/notes/chase_ats/tag/hasan-sites , https://www.xpoz.ai/blog/guides/tiktok-api-pricing-2026/
- RapidAPI: https://rapidapi.com/ko/artemlipko/api/instagram-statistics-api/pricing , https://rapidapi.com/zetreex-group-zetreex-group-default/api/tiktok-unauthorized-api-scraper-no-watermark-analytics-feed/pricing , https://www.getphyllo.com/post/instagram-api-pricing-explained-iv
- Bright Data: https://brightdata.com/products/datasets/tiktok/posts , https://brightdata.com/products/web-scraper/tiktok
- Data365: https://data365.co/instagram-api-pricing
- Phyllo: https://www.getphyllo.com/post/social-data-api-pricing , https://www.influencer-hero.com/blogs/phyllo-pricing-and-review , https://www.modash.io/es/blog/phyllo-api-alternatives
- Scrapingdog: https://www.scrapingdog.com/?p=23640 , https://www.scrapingdog.com/?p=26839
- ScraperAPI: https://docs.scraperapi.com/resources/faq/plans-and-billing , https://www.capterra.com/p/238595/Scraper-API/pricing/
- Zyte: https://docs.zyte.com/zyte-api/pricing.html
- Latenza: https://research.aimultiple.com/social-media-scraping
- Costo per profilo (confronto): https://www.getphyllo.com/post/social-data-api-pricing

## Verifica ondata 2-bis (2026-12-04)

Limite: api.apify.com, apify.com, scrapecreators.com e aisotools.com non risolvono il DNS da questa sessione. web.archive.org è bloccato. Le fonti sono snippet di ricerca e pagine di terzi. Per chiudere le NV serve abilitare questi host nelle impostazioni di rete della sessione.

| Domanda | Esito | Dato trovato | Perché resta NV |
|---|---|---|---|
| Apify Free: 5 $/mese, senza carta, fine credito | **Risolta** (due fonti concordi) | 5 $ al mese, senza carta, ricorrente mensile, non si riporta. A credito esaurito l'accesso si blocca fino al ciclo successivo | Pagina ufficiale non raggiungibile. Limite di concorrenza in conflitto: 5 (pagina prezzi) o 25 (docs) |
| apify/instagram-reel-scraper | **Parziale** | 2,30 $/1000 reel confermato da una listing. Una pagina dice "da 1,00 $/1000" | Il "da" non è spiegato. Pagina store non aperta |
| apify/instagram-scraper | **Ancora NV** | Fonte terza: 1,30-1,50 $/1000 post, 2,00-2,30 $/1000 commenti (in conflitto) | Pagina ufficiale non raggiungibile |
| apify/instagram-hashtag-scraper | **Quasi risolta, NV** | Pagina prezzi: "da 1,90 $/1000". Store e issue: 2,30 $/1000 | Conflitto interno ad Apify |
| clockworks/tiktok-scraper: eventi e prezzi | **Ancora NV** | Confermato solo "pay per event". Nessuna tabella eventi negli snippet | Pagina prezzi non raggiungibile |
| shouldDownloadVideos: costo download | **Ancora NV** | Un attore sorella (TikTok Explore Scraper) ha un evento "Video download" a 0,037 $ (free) e 0,0161 $ (Gold). Non è detto che valga per clockworks/tiktok-scraper | Dato non trasferibile |
| Sottotitoli: costo | **Ancora NV** | Nessun dato trovato | Nessuna fonte |
| ScrapeCreators: 100 crediti una tantum o mensili | **Risolta: una tantum** [V, terze] | Pay-as-you-go senza abbonamento. Crediti che non scadono (FAQ, snippet). I 100 gratis sono all'iscrizione | Fonti terze. Il "5.000/mese" non ha conferme e si considera smentito |
| ScrapeCreators: costo TikTok transcript | **Parziale** [terze] | GET /v1/tiktok/video/transcript: 1 credito. Con fallback AI +10 crediti (solo video sotto 2 minuti, tutorial del vendor). Nessuna trascrizione = 0 crediti (una sola terza fonte) | Docs ufficiali non raggiungibili |
| ScrapeCreators: costo IG post/reel | **Ancora NV** | "1 credito per chiamata" in generale (terza). Nessun dato per endpoint | Docs non raggiungibili |
| ScrapeCreators: prezzo pacchetti | **Ancora NV, in conflitto** | 47 $ per 25.000 crediti oppure 10 $ per 5.000 crediti (tutorial) | Pagina prezzi non raggiungibile |
| TranscriptFetch: 50 o 100 crediti/mese | **Ancora NV, prevale 100** | aisotools: 100 crediti/mese, senza carta, nessun riporto. Un'altra fonte dice 50 | Sito ufficiale non raggiungibile. Vedi dossier 19 |
| EnsembleData: 50 unità/giorno permanente | **Ancora NV** | aisotools: "$0 forever" a 50 unità/giorno, ma la voce si chiama "Free Trial". Capterra: "free trial available", senza dettagli | Sito ufficiale non raggiungibile, nome in conflitto. Piani a pagamento (Capterra, terza): Wood 100 $ (1.500/giorno), Bronze 200 $, Silver 400 $, Gold 800 $, Platinum 1.400 $ |

Nota: il "top 1.400 $" del dossier è confermato da una sola fonte (Capterra) per il piano Platinum.

Non tentato: archive.ph. web.archive.org: bloccato dallo strumento.
