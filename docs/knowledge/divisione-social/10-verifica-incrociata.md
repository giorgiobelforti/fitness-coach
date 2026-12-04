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
