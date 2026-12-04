# Verifica incrociata indipendente: Divisione Social

Data: 2026-12-04

Scopo: secondo controllo fatto da zero, senza leggere i dossier 01-08. Ogni affermazione è cercata di nuovo con WebSearch. Non ho usato WebFetch e non ho usato Bash per la rete.

## Limite di ricerca (importante)

- Sono riuscite **16 ricerche** su 24 tentate. Dalla 17ª in poi il budget di WebSearch del turno è finito (limite condiviso tra tutti gli agenti). Non ho aggirato il limite con altri strumenti.
- Quindi il requisito "almeno 25 query" **non è stato raggiunto**. Le affermazioni 11-15 sono in parte o per niente verificate (vedi tabella).
- Tutti i valori sotto vengono da snippet di ricerca e da pagine di terze parti (aggregatori, blog, directory). Le pagine ufficiali quasi mai si sono aperte nei risultati. Per questo il grado di fiducia è al massimo "medio" anche quando le fonti concordano.

## Tabella di verifica

| # | Affermazione | Valore trovato | Fonte/i (data di accesso 2026-12-04) | Fiducia |
|---|---|---|---|---|
| 1 | Apify Free: 5 $/mese, senza carta, ancora valido a fine 2026 | Sì: 0 $ di piano, 5 $ di utilizzo al mese, senza carta. I crediti non si riportano al mese dopo e scadono a fine ciclo. A esaurimento, i servizi si bloccano fino al ciclo successivo. Concorrenza e RAM variano tra le fonti. Costo di calcolo: 0,20 $/CU (un sito dice 0,30 $, probabilmente errato). | apify.com/pricing (snippet); use-apify.com (guida terze parti); dailyaifixs.com (2026) | Medio |
| 2a | Prezzo per 1000 risultati di `apify/instagram-reel-scraper` | Valori incoerenti: "2,30 $ per 1000" e "da 1,00 $ per 1000 reel" per lo stesso attore. | apify.com/apify/instagram-reel-scraper (snippet, più pagine) | Basso |
| 2b | Prezzo per 1000 risultati di `apify/instagram-scraper` | Valori incoerenti: "da 1,50 $ per 1000"; una segnalazione utente cita 2,30 $; un concorrente cita 2,70 $ per il piano Free. | apify.com/apify/instagram-scraper e pagine issues (snippet) | Basso |
| 3a | Modello di prezzo di `clockworks/tiktok-scraper` | Più modelli nello stesso periodo: (a) per evento: 0,005 $ di avvio + 0,003 $ per risultato + 0,001 $ per video scaricato; (b) 0,006 $ di avvio + 0,0035 $ per risultato; (c) "da 1,70 $ per 1000". Un utente segnala che il nuovo modello costa molto di più su grandi volumi. | apify.com/clockworks/tiktok-scraper (pricing e issues, snippet) | Basso |
| 3b | Costo extra del download video | Il download è un extra: 0,001 $ per video (a) oppure 1,30 $ per 1000 MP4 nel video-scraper. Gli attori di terzi costano meno (circa 0,002 $ per video, storage a parte). | apify.com/clockworks/tiktok-video-scraper/pricing (snippet) | Basso |
| 4 | ScrapeCreators: crediti gratis e prezzo per credito | Crediti gratis iniziali: **100** (per la maggior parte delle fonti; una fonte cita 50, una cita fino a 7.000 bonus per task). Piano gratuito: 5.000 crediti/mese condivisi (docs), ma solo per l'API Web Scraper, senza riporto. Pacchetti: 47 $ per 25.000 crediti (circa 1,88 $ per 1000 richieste) e 497 $ per 500.000. Il credito non scade. Un "Starter" da 29 $ per 6.000 crediti non è confermato. Una ricerca profili costa 10 crediti. | scrapecreators.com/credits-never-expire (snippet); aisotools.com (2026); scrapecreators.com blog | Medio |
| 5 | Supadata: crediti gratis al mese; costo trascrizione TikTok/Instagram | Piano gratuito: **100 crediti/mese**, senza scadenza temporale del piano. Trascrizione esistente: **1 credito**. Generazione con AI senza sottotitoli: **2 crediti al minuto**. Limite: 1 richiesta/s. I crediti non riportano. Piani a pagamento: 5 $/mese (300 crediti, forse solo annuale), 17 $/mese (3.000), 47 $/mese (30.000). | supadata.ai/pricing (snippet); costbench.com (free plan); aisotools.com | Medio |
| 6 | TranscriptFetch: crediti gratis al mese | **100 crediti/mese**, senza carta, senza riporto (la maggioranza delle fonti). Alcune pagine localizzate di Stork.ai dicono 50 trascrizioni. Piano Basic: 5 $/mese (500 o 1.000 crediti, fonti in conflitto). Ricarica: circa 10 $ ogni 1.000 crediti. | stork.ai/transcriptfetch (varie lingue); aisotools.com; theaiagentindex.com | Medio-basso |
| 7a | Cloudflare Workers AI: 10.000 neuroni gratis al giorno | Sì: 10.000 neuroni/giorno gratis. Oltre: 0,011 $ per 1000 neuroni. | developers.cloudflare.com/workers-ai/platform/pricing (snippet, 2026) | Alto |
| 7b | Neuroni per minuto di `whisper-large-v3-turbo` | **46,63 neuroni per minuto di audio** (≈ 0,00051 $/min). Quindi circa 214 minuti di audio al giorno gratis. Un vecchio post del blog Cloudflare parlava di 10 minuti al giorno: superato. Per `@cf/openai/whisper` (altro modello) il valore è 41,14. | developers.cloudflare.com/workers-ai/models/whisper-large-v3-turbo (snippet) | Medio-alto |
| 8 | Cloudflare Browser Rendering, piano Workers Free | Tempo browser: **10 minuti al giorno** (poi errore 429 fino al giorno UTC successivo). Browser concorrenti: **incerto**: 3 (changelog 2025) oppure 1 (pagina limiti). REST API: 600 richieste/min per i piani a pagamento (la soglia del piano free non è chiara). Crawl: 5 job/giorno, 100 pagine per job (ma la pagina dice che sono default per il piano a pagamento). | developers.cloudflare.com/browser-rendering/limits (snippet); changelog 2025-07-28 | Medio (concorrenza: basso) |
| 9a | Gemini API free tier 2026: richieste/giorno Flash e Flash-Lite | La documentazione ufficiale non pubblica i numeri fissi: rinvia ad AI Studio. Fonti terze: da 15 RPM e 1.500 RPD (non confermato); un forum riporta 20 RPD per un modello nuovo. Il dato è **non verificato**. | ai.google.dev/gemini-api/docs/rate-limits (snippet, pagina senza numeri); discuss.ai.google.dev (2026) | Basso |
| 9b | Gemini: dimensione massima della richiesta inline | **100 MB** per richiesta (50 MB per i PDF), annuncio di gennaio 2026. Il vecchio limite di 20 MB è ancora citato, ma riguarda Firebase AI Logic o il materiale precedente. File API: 2 GB per file, conservati 48 ore. | blog.google (annuncio nuovi limiti file, 2026); ai.google.dev file-input-methods (snippet) | Medio-alto |
| 10 | Instagram oEmbed senza token: data di attivazione e campi | **Sì, dal 15 giugno 2026**: Meta dice che gli endpoint oEmbed si chiamano senza token, senza App Review, per contenuti pubblici. Campi restituiti: `html`, `provider_name`, `provider_url`, `width`, `type`, `version`. **Rimossi** dal 3 novembre 2025: `thumbnail_url`, `thumbnail_width`, `thumbnail_height`, `author_name`. La documentazione vecchia mostra ancora questi campi. | developers.facebook.com/blog/post/2026/06/15/tokenless-access-to-meta-oembed-apis (snippet localizzato); blog Meta aprile 2025 "oembed updates"; discourse meta (223548) | Medio-alto (la pagina non è stata aperta direttamente) |
| 11a | GitHub Actions: minuti gratis per repo pubblico | Repo pubblici: runner standard **gratis e senza limite**. Runner più grandi: sempre a pagamento. | docs.github.com "About billing for GitHub Actions" (snippet) | Alto |
| 11b | GitHub Actions: minuti gratis per repo privato | Piano Free: **2.000 min/mese**; Pro e Team: **3.000**; Enterprise Cloud: 50.000. I minuti inclusi non valgono per i runner grandi. Fuori piano: Linux 0,002 $/min (1 core) o 0,008 $/min (esempio della Team). Moltiplicatore Linux: **non trovato**. | docs.github.com (snippet, varie versioni) | Medio |
| 11c | I runner usano IP Azure | **Sì, in parte.** Runner Ubuntu e Windows usano gli stessi range IP dei datacenter Azure. Un changelog recente dice che il pool "espanso" usa anche IP aggiuntivi: quindi una regola che consente solo Azure può bloccarli. Non ho trovato nulla su Instagram che blocchi i runner GitHub. La lista ufficiale: api.github.com/meta, chiave `actions`. | docs.github.com "GitHub-hosted runners" (snippet); github.blog changelog 2026-10-28 (snippet) | Medio |
| 12a | Ultima release di yt-dlp (dicembre 2026) | Ultima stabile trovata: **2026.08.19** (correzioni di sicurezza CVE-2026-55404 e CVE-2026-50574). Master: 2026.08.20. Non ho trovato nulla dopo agosto 2026: la release di dicembre potrebbe essere più recente. | github.com/yt-dlp/yt-dlp/releases (snippet); newreleases.io | Basso-medio |
| 12b | Ultima release di instaloader | **Non verificato**: la ricerca non è stata eseguita (budget esaurito). | — | Non verificato [NV] |
| 13 | TikTok oEmbed: endpoint pubblico senza chiave e campi | **Non verificato**: la ricerca non è stata eseguita (budget esaurito). Non assumere i campi senza controllo. | — | Non verificato [NV] |
| 14 | Groq: free tier per whisper-large-v3-turbo (limiti) | **Non verificato**: la ricerca non è stata eseguita (budget esaurito). | — | Non verificato [NV] |
| 15 | tikwm.com: API gratis, limiti (1 richiesta/s?) e stato 2026 | **Non verificato**: la ricerca non è stata eseguita (budget esaurito). | — | Non verificato [NV] |

## Discrepanze più importanti (per il capo)

1. **Prezzi Apify (attori Instagram e TikTok)**: le fonti non concordano nemmeno sullo stesso attore (es. reel-scraper: 1,00 $ contro 2,30 $ per 1000). Prima di budgetare, leggere la tabella prezzi live di ogni attore.
2. **Clockworks TikTok**: tre modelli di prezzo diversi nello stesso periodo (per evento, per risultato, "da 1,70 $/1000"). Il costo reale per grandi volumi può essere molto più alto del previsto.
3. **ScrapeCreators**: il "credito gratis" varia da 50 a 100 per le fonti. Il piano gratuito a 5.000 crediti/mese vale solo per un prodotto.
4. **TranscriptFetch**: 100 crediti/mese (maggioranza) contro 50 trascrizioni (Stork.ai localizzato). Da verificare sul sito ufficiale.
5. **Whisper su Cloudflare**: 46,63 neuroni/min, quindi circa 214 min/giorno gratis (dato più recente). Il vecchio "10 min/giorno" è superato.
6. **Browser Rendering free**: la concorrenza è 1 o 3 a seconda della pagina. Il limite vero del piano gratuito è 10 min/giorno.
7. **Gemini**: il limite inline è passato a 100 MB (gennaio 2026). I numeri RPD del piano gratuito non sono pubblicati in modo verificabile: non fidarsi di nessun numero trovato.
8. **Instagram oEmbed**: dal 15/06/2026 non serve più il token, ma `thumbnail_url` e `author_name` sono stati tolti (novembre 2025). Chi genera miniature deve leggere i meta tag della pagina.

## Fonti (URL, da snippet di ricerca, accesso 2026-12-04)

- https://apify.com/pricing
- https://use-apify.com/docs/what-is-apify/apify-free-plan
- https://dailyaifixs.com/blog/apify-pricing-2026-the-compute-unit-catch
- https://apify.com/apify/instagram-reel-scraper
- https://apify.com/apify/instagram-scraper
- https://apify.com/apify/instagram-scraper/issues/terrible-new-expensi-ERhPZkEh8LbCRCHVT
- https://apify.com/clockworks/tiktok-scraper
- https://apify.com/clockworks/tiktok-scraper/issues/unsustainable-price-bnhNrBZ9RVGFmTAuq
- https://apify.com/clockworks/tiktok-video-scraper/pricing
- https://scrapecreators.com/credits-never-expire
- https://aisotools.com/pricing/scrape-creators
- https://supadata.ai/pricing
- https://costbench.com/software/web-scraping/supadata/free-plan/
- https://aisotools.com/pricing/transcriptfetch
- https://www.stork.ai/en/transcriptfetch
- https://developers.cloudflare.com/workers-ai/platform/pricing/
- https://developers.cloudflare.com/workers-ai/models/whisper-large-v3-turbo
- https://developers.cloudflare.com/browser-rendering/limits/
- https://developers.cloudflare.com/changelog/post/2025-07-28-br-pricing/
- https://ai.google.dev/gemini-api/docs/rate-limits
- https://discuss.ai.google.dev/t/gemini-3-8-flash-free-tier-20-rpd-is-too-limited-for-practical-evaluation/180609
- https://blog.google/innovation-and-ai/technology/developers-tools/gemini-api-new-file-limits/
- https://developers.facebook.com/blog/post/2026/06/15/tokenless-access-to-meta-oembed-apis/
- https://developers.facebook.com/blog/post/2025/04/08/oembed-updates/
- https://meta.discourse.org/t/configure-an-app-token-for-instagram-oneboxes/223548
- https://docs.github.com/en/billing/concepts/product-billing/github-actions
- https://docs.github.com/en/actions/reference/runners/github-hosted-runners
- https://github.blog/changelog/2026-10-28-github-actions-adds-multi-cloud-compute-to-improve-reliability
- https://github.com/yt-dlp/yt-dlp/releases
- https://newreleases.io/project/github/bashonly/yt-dlp/release/2026.04.07.2

## Verifica ondata 2-bis (2026-12-04)

Esiti sulle righe 1, 4 e 6 della tabella e sulle discrepanze 1, 3 e 4. Dettagli in `03-api-commerciali.md` e `19-crediti-gratuiti.md`, sezioni "Verifica ondata 2-bis".

| Voce | Esito | Dato trovato | Perché resta NV |
|---|---|---|---|
| 1. Apify Free: 5 $/mese, senza carta, fine credito | **Risolta** (due fonti concordi) | Ricorrente mensile, senza carta, non si riporta. A credito esaurito blocco fino al ciclo successivo | Limiti di concorrenza in conflitto (5 o 25). Pagina ufficiale non raggiungibile |
| Prezzo apify/instagram-reel-scraper | **Parziale** | 2,30 $/1000 confermato da una listing. Una pagina dice "da 1,00 $/1000" | Il "da" non è spiegato |
| Prezzo apify/instagram-scraper e instagram-hashtag-scraper | **Ancora NV** | Fonti terze e pagine prezzi in conflitto (hashtag: "da 1,90" sulla pagina, 2,30 sullo store) | Pagine ufficiali non raggiungibili |
| clockworks/tiktok-scraper: eventi, shouldDownloadVideos, sottotitoli | **Ancora NV** | Pay per event confermato. Nessuna tabella eventi. Un attore sorella ha "Video download" a 0,037 $ (non trasferibile) | Pagina prezzi non raggiungibile |
| 4. ScrapeCreators: 100 crediti una tantum o mensili | **Risolta: una tantum** [terze] | Nessun piano mensile, crediti che non scadono. Il "5.000/mese" si considera smentito | Fonti terze |
| 4. ScrapeCreators: costo per endpoint | **Parziale** | Trascrizione TikTok 1 credito, +10 con fallback AI (video sotto 2 minuti). IG post: NV | Docs ufficiali non raggiungibili |
| 6. TranscriptFetch: 50 o 100 crediti/mese | **Ancora NV, prevale 100** | 100 crediti/mese per aisotools (terza), senza riporto. Stork.ai dice 50 in una sezione | Sito ufficiale non raggiungibile |
| EnsembleData: 50 unità/giorno permanente | **Ancora NV** | "$0 forever" per una fonte, ma voce "Free Trial" | Nome in conflitto, sito ufficiale non raggiungibile |

## Ondata 5 – verifica indipendente (2026-12-04)

Verifica da zero, senza leggere i dossier 25-37. Ricerche web usate: 15 su 18. Pagine lette direttamente: README di yt-dlp (GitHub, versione master) e README di youtube-transcript-api (GitHub). Non raggiungibili da questa sessione (host non consentiti): ai.google.dev, help.zapier.com, learn.microsoft.com. Per quelle affermazioni resta il solo snippet di ricerca, quindi la fiducia è più bassa.

| Affermazione | Valore trovato | Fonti con data | Fiducia |
|---|---|---|---|
| 1. Windsor.ai Free: 1 fonte, 30 gg di storico, senza carta; Business Discovery per Instagram Public; accesso API sul Free | Piano "Forever Free": 0 $/mese, nessuna carta, 1 account, 1 fonte, 30 gg di storico, niente destination task né sync programmati. Prova di 30 gg con 10 fonti. Business Discovery: il vendor dice che serve un account Business o Creator collegato a una Pagina Facebook. Accesso al connettore Instagram Public sul Free: non confermato | windsor.ai/documentation/reference/pricing (vendor, data NV); windsor.ai/connectors/instagram-public (vendor, data NV); blog.coupler.io 2026 (terza parte) | Alta per il piano Free. Media per Business Discovery. Bassa per Instagram Public sul Free |
| 2. Dataslayer: piano gratuito permanente; incluso Instagram Public/competitor | Il sito con i nuovi prezzi dichiara un Free "forever": 1 connettore, 1 utente, 1 account, 1 aggiornamento manuale al giorno. Una pagina Looker Studio più vecchia dice 15 chiamate API al giorno. La pagina del connettore Instagram Public cita solo la prova gratuita di 15 giorni | dataslayer.ai/new-pricing (vendor, data NV); support.dataslayer.ai (transizione ai piani "febbraio 2026"); dataslayer.ai/connectors/instagram-public-data (vendor, data NV) | Piano permanente: Media (limiti in conflitto). Instagram Public nel Free: Bassa |
| 3. Make: modulo Instagram "Watch public user posts" o simile; requisiti | Il modulo esiste nell'app Instagram for Business, con nome "Watch Public User Media" nella guida Make. Una fonte (apps.make.com) lo chiama "Watch public user posts". Requisiti: account Instagram Business collegato a una Pagina Facebook, più un account Facebook admin della pagina (risposta di community, non documentazione ufficiale). Un modulo segue un solo account. Niente variabili per una lista di username (segnalazione utente) | make.com/en/help/app/instagram-business (vendor, data NV); apps.make.com/instagram-business.md; community.make.com (data NV); boost.space (terza) | Media |
| 4. yt-dlp.exe (Windows, release ufficiale) include curl_cffi per --impersonate | Il README ufficiale dice che curl_cffi è incluso nella maggior parte delle build, escluse yt-dlp (binario zipimport Unix) e yt-dlp_x86 (Windows 32 bit). Quindi yt-dlp.exe x64 lo include. Versione di curl_cffi nel bundle: non verificata | github.com/yt-dlp/yt-dlp README (letto direttamente; data NV) | Alta |
| 5. Gemini API free tier: video YouTube fino a 8 ore al giorno | Lo snippet di ricerca attribuisce il limite di 8 ore/giorno alla documentazione ufficiale. Un post del forum (richiesta di funzione su Flash 2.0, data NV) riporta lo stesso numero. La pagina ufficiale non è stata riaperta. La funzione YouTube potrebbe essere in anteprima e limitata ai video pubblici | ai.google.dev/gemini-api/docs/video-understanding (non letta, host non consentito); discuss.ai.google.dev (utente, data NV) | Media-bassa |
| 6. Skool: nessuna API pubblica; integrazione Zapier (su quale piano) | Snippet della guida Zapier: per usare l'app Skool su Zapier serve il piano Skool Pro; l'Hobby è escluso. Pagina non riaperta. "Nessuna API pubblica" non verificata in questa sessione | help.zapier.com (snippet, non letta; data NV) | Zapier: Media. API pubblica: NV |
| 7. Tag podcast:transcript supportato da Apple Podcasts (dal 2024?) | Apple supporta i transcript dal marzo 2024 (iOS 17.4; al lancio EN, FR, ES, DE). Castos cita il tag podcast:transcript; Podnews scrive podcast:transcripts (con la s). La spec ufficiale non è stata recuperata | apple.com/newsroom/2024/03 (data marzo 2024); castos.com/podcasting-2-0-transcripts (data NV); podnews.net (data NV) | Alta per "dal 2024". Media per il nome esatto del tag |
| 8. youtube-transcript-api bloccata da IP cloud (AWS/GCP) nel 2025-2026 | Il README attuale dice che YouTube blocca la maggior parte degli IP cloud (AWS, GCP, Azure) e che si incontrano RequestBlocked o IpBlocked. Segnalazioni di utenti e issue #593 concordano. Il README non indica data né versione | github.com/jdepoix/youtube-transcript-api (letto direttamente; data NV); issue #593 (snippet) | Alta per il blocco. Periodo 2025-2026: NV |
| 9. Invoke-RestMethod -Form disponibile solo in PowerShell 7+ | Snippet della documentazione Microsoft 7.4: -Form presente. Un forum riporta -Form usato su PowerShell 7. Le pagine di 5.1 non sono raggiungibili (learn.microsoft.com bloccato). Lo snippet della 5.1 non elenca -Form, ma non è una prova. Alternativa indicata per 5.1: -Body | learn.microsoft.com (snippet, non letta; data NV); techcommunity (utente, 2021) | Media (PS7: sì; 5.1: non confermato) |
| 10. Export Instagram "Scarica le tue informazioni" include i post salvati | Più guide di terze parti dicono che l'export include post salvati e link. Percorso indicato: Impostazioni, Centro account, Le tue informazioni e autorizzazioni, Esporta. Possibile tempo fino a 30 giorni e link valido per 4 giorni. Pagina ufficiale Meta non letta | help.instagram.com (snippet, data NV); guide di terze parti (data NV) | Media |

**Discrepanze (max 12 righe):**
- 1. Windsor: il vendor dice Business Discovery per Instagram Public, ma l'accesso sul piano Free per quel connettore non è confermato.
- 2. Dataslayer: limiti Free in conflitto. Sito nuovo: 1 connettore, 1 utente, 1 refresh manuale al giorno. Pagina Looker più vecchia: 15 chiamate API al giorno.
- 3. Dataslayer: Instagram Public è citato solo nella prova di 15 giorni, non nel Free.
- 4. Make: nome del modulo "Watch public user posts" (apps.make.com) contro "Watch Public User Media" (guida Make).
- 5. Make: la verifica chiedeva "solo Business". Boost.space dice Business o Creator. Resta da confermare.
- 6. Gemini 8 ore: il limite è riportato come ufficiale solo da uno snippet. La pagina Google non è stata riaperta.
- 7. Skool: Zapier richiede Pro (snippet). "Nessuna API pubblica" non verificata.
- 8. Tag Apple: podcast:transcript (Castos) contro podcast:transcripts (Podnews). Vale la spec del Podcasting 2.0, da confermare.
- 9. PowerShell 5.1: -Form non documentato nei risultati, ma la prova è inconclusiva perché le pagine Microsoft non sono raggiungibili.
- 10. yt-dlp: verificato sul README master, non sulla singola release exe. Versione di curl_cffi nel bundle: NV.

## Ondata 7 – attori Apify (verifica indipendente)

Verifica da zero (2026-12-04). Ricerche web usate: 10 su 15. Pagine Apify lette direttamente: 0. Tutti i tentativi di aprire apify.com e docs.apify.com (9 WebFetch) sono falliti: il dominio non si risolve da questa sessione. Quindi ogni dato qui viene solo dagli snippet dei risultati di ricerca (listing di terzi, issue page, pagine di competitor). Nessun dato "ultimo agg." è stato trovato per nessun attore. Campi di output: verificati solo dove un titolo o uno snippet lo dice. Per tutto il resto resta NV.

| Attore | Esiste | Prezzo (dagli snippet) | Ultimo agg. | Campi (URL video / sottotitoli) | Fonte | Fiducia |
|---|---|---|---|---|---|---|
| apify/instagram-reel-scraper | Sì (ufficiale Apify) | Conflitto: 2,30 $/1000 reel (una listing) contro "da 1,00 $/1000" (altra pagina). Il "da" non è spiegato | NV | URL video: NV. Sottotitoli: NV | Snippet ricerca su apify.com (pagina non aperta) | Bassa-media |
| apify/instagram-scraper | Sì (ufficiale Apify) | "da 1,50 $/1000 results" (pagina prezzi, snippet). Issue page: 2,30 $/1000. Competitor: 2,30 $/1000 commenti | NV | NV | Snippet ricerca (pagina non aperta) | Media-bassa |
| apidojo/instagram-scraper | Sì (nome store: "Instagram Scraper (Pay Per Result)") | Conflitto: 0,50 $/1000 post contro 0,47 $/1000 post. Un solo evento fatturato: "post". Input: 11 campi, startUrls o keywords, senza login | NV | URL video: NV. Sottotitoli: NV | Snippet ricerca (listing + pagina API) | Media (prezzo in conflitto) |
| zaver.api/instagram-reel-scraper | Sì (community) | "da 0,99 $/1000 reel" (snippet). Senza account, cookie o chiave API | NV | Titolo pagina: "Reels, Plays, Likes & Video URLs". Un campo video URL è un indizio, non verificato. Sottotitoli: NV | Snippet ricerca | Bassa-media |
| clockworks/tiktok-scraper | Sì (ufficiale Clockworks) | Pay per event, senza costo di piattaforma. Evento "Actor start" 0,005 $ (issue page, snapshot vecchio). Tabella completa eventi: NV. Utenti: lamentano aumenti di costo (fino a 40x, stima personale) | NV | URL video: NV. Sottotitoli: NV | Snippet ricerca (pagina prezzi e issue) | Bassa sul prezzo |
| clockworks/free-tiktok-scraper | Sì, nome store "TikTok Data Extractor" | 4,00 $/1000 risultati (due snapshot concordi). Scopo: video per hashtag, profili. Non fa trascrizioni | NV | URL video: NV. Sottotitoli: no (dallo scopo dichiarato) | Snippet ricerca (pagina API e listing) | Media |
| lurkapi/tiktok-video-downloader | Sì | "da 1,00 $/1000 download". Input: lista videoUrls. Scopo: link di download senza filigrana | NV | Sì, link di download video (da listing). Sottotitoli: no | Snippet ricerca (listing, pagina API) | Media (solo listing) |
| mu0i/tiktok-transcripts | Sì (community) | "da 1,80 $/1000 trascrizioni" nel piano free (snippet) | NV | Sottotitoli: sì, dalla traccia caption TikTok, in testo, VTT o SRT. Input: URL o handle | Snippet ricerca (listing) | Bassa (2 utenti totali, 0 valutazioni) |
| clockworks/tiktok-transcript-extractor | Sì (Clockworks, mantenuto da Apify secondo lo snippet) | "da 1,70 $/1000 video" (snippet). Free: 5 $/mese di crediti | NV | Input: URL video. Modalità DOWNLOAD_SUBTITLES: sottotitoli nativi TikTok. Modalità AI: trascrizione. Campi output: NV | Snippet ricerca (listing, openapi) | Media |

### Piano Free di Apify e attori di terzi (rental e a pagamento)

- Piano Free: 5 $ di crediti al mese, ricorrenti, senza carta. A crediti esauriti la piattaforma si blocca fino al ciclo successivo. Max 25 run contemporanee. [fonte: snippet di ricerca, data NV]
- Attori a pagamento "rental" di terzi: su Free si può avviare solo la prova gratuita del rental. Dopo la prova, il Free non può usarli senza piano a pagamento. [snippet di ricerca, docs.apify.com non aperto]
- Rental in dismissione: secondo i docs, dal 1 aprile non si pubblicano più né si cambiano prezzi di nuovi rental, e dal 1 ottobre sono ritirati del tutto. Anno NV. [snippet]
- Demo mode: l'unica fonte trovata è la pagina di apidojo/instagram-scraper, che dice Demo Mode sul Free: 5 run al mese, 10 item per run. Per gli altri attori non è stato trovato nulla.
- Conclusione: con il Free non si può far girare in pieno un attore a pagamento di terzi. Al massimo si ha una prova limitata (demo o rental trial), e poi serve un piano pagato. Da confermare sulla pagina ufficiale Apify.

### Discrepanze

- apify/instagram-reel-scraper: 2,30 contro 1,00 $/1000.
- apify/instagram-scraper: 1,50 contro 2,30 $/1000 (risultati o commenti).
- apidojo/instagram-scraper: 0,50 contro 0,47 $/1000 post.
- clockworks/free-tiktok-scraper: uno snapshot indica utenti mensili diversi dall'altro (854 contro circa 1,5K). Il prezzo è invece concorde a 4,00 $.
- clockworks/tiktok-scraper: il prezzo di 0,005 $ per evento viene da un issue page vecchio. La tabella attuale non è stata trovata.
- Nessun "ultimo agg." trovato per nessun attore. Tutti i dati sono da snippet, nessuno da pagina aperta.

## Ondata 9 – verifica indipendente

Verifica da zero (2026-12-04). Dossier 46-54 non letti. Ricerche web usate: 14 su 15. WebFetch: 10, di cui 5 riusciti (Cloudflare docs su raw.githubusercontent.com, repo cloudflared, PR n8n su github.com) e 5 con 404 (percorsi GitHub non trovati). Pagine primarie lette: docs Media Transformations (pagina stream/transform-videos), changelog Cloudflare 2025-06-10, pagina pricing Media Transformations (stream/pricing), README cloudflared, PR n8n-io/n8n #43028. Pagina primaria di clef-omni: NV (404 su tutti i percorsi provati). Pagine Make, Windsor, Microsoft, Brave, Rumble, Prehab: solo snippet e blog di terzi.

| Affermazione | Valore trovato | Fonte con data | Fiducia |
|---|---|---|---|
| 1. Media Transformations: 5.000 gratis/mese; input max 100 MB e 10 min; serve una zona; mode frame, spritesheet, audio | Confermato. 5.000 unità gratis/mese, poi 0,50 $ ogni 1.000 unità uniche. Input 100 MB e 10 min (il limite è salito da 40 MB il 10/06/2025). Zona con trasformazioni attive: obbligatoria. Modi: video, frame, spritesheet, audio. Fatturazione attiva dal 01/11/2025. Il cambio di fatturazione del binding Images del 01/07/2026 riguarda Images, non Media: NV per Media | Docs Cloudflare raw, stream/transform-videos (letta 2026-12-04); pricing Media Transformations (letta 2026-12-04); changelog 2025-06-10 | Alta |
| 2. Tunnel gratuito; Quick Tunnel trycloudflare senza account; dominio per hostname stabile | Software gratuito (Apache-2.0, README cloudflared). README: TryCloudflare serve per testare prima di aggiungere un sito, quindi senza dominio, ma la pagina non lo dice esplicitamente. Senza account e con URL casuale: solo da blog di terzi. Durata: fonti discordanti (60 min contro fino a Ctrl-C). Dominio per hostname stabile: NV | README github.com/cloudflare/cloudflared (letto 2026-12-04); blog di terzi (snippet, 2026) | Media (senza account); NV (dominio) |
| 3. clef-omni: video max 2, 16 MiB, 60 s | Confermato solo da snippet: max 2 video, 16 MiB e 60 s ciascuno, campionati a 2 fps. I 16 MiB sono condivisi con l'audio e riferiti al decodificato (il base64 pesa di più). Circa 256 token per secondo di video. Input come data URL base64, non URL remoti (blog terzi) | Snippet di ricerca su docs Cloudflare e MarkTechPost (2026-10-11). Pagina primaria: 404 | Media |
| 4. Make Free: 1.000 crediti/mese; intervallo minimo 15 min; 2 scenari attivi | Concordi in più blog: 1.000 crediti/mese, 2 scenari attivi, 15 min di minimo. Core: 1 min e scenari illimitati. Prezzo Core discordante (circa 9-16 $/mese) | Solo blog di terzi (2026). Pagina make.com: non letta | Media-bassa |
| 5. Windsor Free: 1 account di terzi in Instagram Public | Piano free: 1 utente, 1 fonte dati, 1 account in totale (non specifico per Instagram). Il connettore Instagram Public esiste (pagina vendor). Requisito Business/Creator per profili pubblici: discordante (una pagina sì, una no) | Pagine windsor.ai (dichiarazioni del vendor) e blog terzi (2026) | Media-bassa |
| 6. Bing Search API ritirata l'11/08/2025 | Confermato da più fonti concordi: ritirata l'11/08/2025, nuove chiavi non emesse. Annuncio: 12 o 15 maggio 2025 (discordanza). HTTP 410 sugli endpoint: NV. Pagina Microsoft: non letta | Snippet di 8+ articoli secondari (2026) | Media-alta |
| 6b. Brave Search API senza piano gratuito dal 2026 | Vero in parte. Dal 12/02/2026 non c'è più il piano free con 2.000 query: resta un credito di 5 $/mese (circa 1.000 ricerche) con carta obbligatoria. FAQ Brave (riportata): "We do not offer a standalone free plan". Una fonte dissente (agentdeals.dev) | Articoli 2026 di terzi (snippet). brave.com/search/api: non letto | Media |
| 7. Common Crawl: indice CDX consultabile gratis con output JSON | Formato confermato: index.commoncrawl.org/CC-MAIN-...-index?url=...&output=json, output NDJSON (una riga = un JSON). Elenco crawl: collinfo.json. Gratuità non dichiarata: inferita da richieste senza login | Snippet di tutorial e blog (2026). commoncrawl.org sulla gratuità: non letto | Alta (formato); Media (gratuità) |
| 8. Rumble: termini vietano accesso automatizzato senza permesso | Confermato da più fonti secondarie: vietati accesso automatizzato e raccolta sistematica senza permesso scritto. Live Stream API citata come uso consentito | PR thelabcat/cocorum #40 (snippet); guide di scraping (terzi). Termini Rumble: non letti | Media |
| 9. Prehab Guys: libreria esercizi a pagamento | Confermato. Prehab Professional: Standard 189 $/anno (circa 16 $/mese), Plus 289 $/anno, prova gratuita di 7 giorni sui piani annuali. Pagina più vecchia: 19 $/mese o 144 $/anno. App Prehab separata: 199,99 $/anno | Pagina ufficiale Prehab Professional (snippet, data NV) | Media-alta (a pagamento); Media (prezzo) |
| 10. n8n 2.x/3.x su Windows solo via Docker (npm non supportato?) | 2.x: risposta trovata. npm install -g n8n era rotto da 2.46.0 su ogni macchina ("unsupported platform", causa: dipendenze musl). La PR #43028 è stata unita il 04/11/2026 e rilasciata in n8n@2.48.0 il 10/11/2026: quindi npm è di nuovo supportato dalla 2.48.0 (dato dalla PR, non dalle note di rilascio). 3.x solo Docker: solo da guide di terzi, NV. Node richiesto: discordante (Node 24+ contro 20.19-24.x) | PR n8n-io/n8n #43028 (letta 2026-12-04); guide di terzi (snippet, 2026) | Alta (2.x, dalla PR); Bassa (3.x Docker-only) |

### Discrepanze

- 1. Cloudflare Media: il binding Workers, dopo la beta, si fattura per singola operazione e non per unità uniche (pagina pricing). Non era nella lista.
- 2. Tunnel: durata del Quick Tunnel discordante (60 min contro fino a Ctrl-C). Dominio per hostname stabile: NV.
- 3. clef-omni: solo snippet, pagina primaria non raggiunta. I 16 MiB valgono per il decodificato.
- 4. Make: Core 9 $ contro 16 $/mese. Tutte le fonti sono di terzi.
- 5. Windsor Instagram Public: una pagina richiede account Business/Creator, un'altra basta l'handle.
- 6. Bing: annuncio del ritiro 12 maggio contro 15 maggio 2025.
- 7. Brave: esiste ancora un credito di 5 $/mese, quindi "senza piano gratuito" è vero solo in parte. Una fonte dissente.
- 8. n8n npm: era rotto da 2.46.0 e riparato in 2.48.0 (secondo la PR). Il "?" della domanda è risolto. 3.x Docker-only: NV.
- 9. n8n Node: guida che dice Node 24+ contro test che dice 20.19-24.x.
- 10. Prehab: 144 $/anno (pagina vecchia) contro 189 $/anno (pagina attuale).
- 11. Rumble: termini solo da fonti secondarie, la pagina primaria non è stata letta.

## Ondata 11 – terzo passaggio sui prezzi

Data: 2026-12-04. Agente: `ricercatore-social`, terzo passaggio.

Budget usato: 16 WebSearch su 18 (2 non usate). 5 WebFetch, tutti falliti: `apify.com`, `transcriptfetch.com`, `windsor.ai` e `www.make.com` non si risolvono da questa sessione (errore DNS). Non ho provato altri siti, come chiesto dalla risposta del proxy.

Strategie nuove provate: pacchetto npm `transcriptfetch-mcp` (solo via mirror del README), liste di attori di terzi, confronti tra fornitori (costbench, aisotools, blog di concorrenti), video YouTube (nessun tutorial utile), newsletter e blog di ottobre-dicembre 2026 (nessun risultato utile). Repo GitHub ufficiali di ScrapeCreators e dell'attore reel: non trovati.

| Voce | Valore finale | Fonti | Fiducia |
|---|---|---|---|
| `apify/instagram-reel-scraper`, prezzo per 1000 | **2,30 $ per 1000 reel**. Il valore "1,00 $" non è confermato: compare su una pagina API con "da", e i prezzi vicini a 1 $ appartengono ad altri attori (zaver.api 0,99 $; datascraperes 1 $). | apify.com/apify/instagram-reel-scraper (snippet, più listing); apify.com/apify/instagram-reel-scraper/api (snippet) | Media per 2,30. "Da 1,00" resta [NV] |
| `clockworks/tiktok-scraper`, eventi e prezzi | **Valore finale non trovato.** Modello: pay per event. Prezzi visti: "da 1,70 $/1000" (listing di un attore sorella del medesimo autore); `tiktok-video-scraper` 3,00 $/1000 video (listing recente) contro 10,00 $/1000 (listing vecchia); evento "Actor start" 0,005 $ (issue vecchia). Un concorrente cita 3,70 $/1000. Sottotitoli: `clockworks/tiktok-transcript-extractor`, modalità DOWNLOAD_SUBTITLES: sottotitoli nativi nel costo base; trascrizione AI a parte solo dove mancano. Tabella eventi di `tiktok-scraper`: irrisolvibile da qui (pagina Apify non raggiungibile). | apify.com/clockworks/tiktok-scraper/issues (snippet); apify.com/clockworks/tiktok-transcript-extractor (snippet); apify.com/clockworks/tiktok-video-scraper/pricing (snippet) | Bassa |
| ScrapeCreators, crediti gratis | **100 crediti gratuiti una tantum** (non mensili, non scadono). Il "1.000" compare solo in una variante della home: [NV]. Il "10.000" viene da un blog di terzi: scartato. La pagina prezzi elenca bonus (100 per passaparola, 100 per stella GitHub, 1.000 per recensione G2): non sono crediti base. Costo trascrizione TikTok: 1 credito (+10 con fallback AI sotto 2 minuti). | aisotools.com/pricing/scrape-creators (2026); scrapecreators.com/credits-never-expire (snippet); scrapecreators.com (home e pricing, snippet); jc-aiwiki.pages.dev (terza parte) | Media-alta per 100. Bassa per 1.000 e per i bonus |
| TranscriptFetch, crediti gratis | **100 crediti/mese**, senza carta, non riportati al mese dopo (rinnovo a inizio mese). Il "50" viene da publicapis.io e da un mirror del README npm: minoranza. Trascrizioni fallite non addebitate (più fonti). Piano Basic: 5 $ per 500 crediti (aisotools) oppure per 1.000 (AI Agent Index): conflitto. Sito ufficiale non raggiungibile. | stork.ai/en/transcriptfetch (snippet); theaiagentindex.com/agents/transcriptfetch; aisotools.com/pricing/transcriptfetch; glama.ai/mcp/servers/TranscriptFetch/mcp-server (rinnovo); publicapis.io/transcriptfetch-api (50) | Media per 100 |
| Make, crediti e intervallo (Free) | **1.000 crediti/mese**, **max 2 scenari attivi**, **intervallo minimo 15 minuti** (contro 1 minuto nei piani a pagamento). Un credito per azione del modulo. Reset: non chiaro (la FAQ dice che i crediti scadono a fine periodo; ciclo fisso o mobile [NV]). Prezzo Core: 9 $ (G2) contro 10,59 $ (altra fonte): conflitto, [NV]. | make.com/en/pricing (snippet); make.com/en/help/general/pricing-parameters (snippet); g2.com; activepieces.com e jetadmin.io (settembre 2026) | Alta per 1.000, 2 scenari, 15 minuti. Bassa per il prezzo Core |
| Windsor, piano Free e Instagram Public | **Free: 1 fonte, 1 account, 1 utente, 30 giorni di storico**, senza carta (documentazione Windsor e terze parti concordi). Il connettore Instagram Public esiste. Le pagine Windsor dicono che seguire due profili richiede un piano a pagamento: quindi sul Free si segue un profilo (deduzione). I dati arrivano solo da account Business o Creator pubblici, collegati a una Pagina Facebook. Se un profilo di terzi conta come fonte o come account: **irrisolvibile da qui** (le pagine non lo spiegano). API nel Free: [NV]. Nota: una pagina di test Windsor (19 novembre 2026) mostra tre account pubblici con la riga ripetuta per ogni post. | windsor.ai/documentation (snippet, pagine Instagram Public e how-to); costbench.com/software/marketing-attribution/windsor-ai/free-plan (terza parte); whatagraph.com (dicembre 2025, terza parte) | Alta per Free 1 fonte/1 account/30 giorni. Media per il vincolo Business/Creator. Bassa per il conteggio del profilo di terzi e per l'API |

Cosa serve per chiudere il resto:
- Aprire `apify.com`, `transcriptfetch.com`, `windsor.ai` e `www.make.com` dalle impostazioni di rete della sessione, poi rifare: prezzi Apify (reel e clockworks), crediti TranscriptFetch, prezzo Core di Make, conteggio fonti Windsor.
- Sulla pagina Apify di `clockworks/tiktok-scraper`, tab Monetization: tabella eventi.

Fonti (URL da snippet di ricerca, accesso 2026-12-04):
- https://apify.com/apify/instagram-reel-scraper
- https://apify.com/apify/instagram-reel-scraper/api/Help & Support
- https://apify.com/clockworks/tiktok-scraper/issues/unsustainable-price-bnhNrBZ9RVGFmTAuq
- https://apify.com/clockworks/tiktok-transcript-extractor
- https://apify.com/clockworks/tiktok-video-scraper/pricing
- https://scrapecreators.com/credits-never-expire
- https://aisotools.com/pricing/scrape-creators
- https://jc-aiwiki.pages.dev/agents-agentic-systems/scrapecreators
- https://stork.ai/en/transcriptfetch
- https://theaiagentindex.com/agents/transcriptfetch
- https://aisotools.com/pricing/transcriptfetch
- https://glama.ai/mcp/servers/TranscriptFetch/mcp-server
- https://publicapis.io/transcriptfetch-api
- https://www.make.com/en/pricing
- https://make.com/en/help/general/pricing-parameters
- https://www.g2.com/products/make-formerly-integromat/pricing
- https://www.activepieces.com/blog/comparing-make-com-pricing-2026-plans-and-real-costs
- https://windsor.ai/documentation/reference/pricing/
- https://windsor.ai/connectors/instagram-public/
- https://costbench.com/software/marketing-attribution/windsor-ai/free-plan/
- https://whatagraph.com/blog/articles/windsor-ai-pricing

