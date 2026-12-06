# 60 - Proposta di nuove fonti per la watchlist (2026-12-04)

Autore: `ricercatore-social`. Lavoro fatto solo leggendo i dossier 25-56 e le sezioni "ondata" di 05, 07, 10, 19, 24 (29, 33, 35, 40 già letti per intero). Nessuna ricerca web (budget 0 su 5). `watchlist.md` non è stato toccato: questa è solo una proposta da approvare.

Legenda priorità:
- **Alta**: controllare ogni settimana. Riguarda costi, termini d'uso o una pipeline già in uso.
- **Media**: controllare ogni mese, oppure quando si attiva la fonte.
- **Bassa**: riserva. Guardare solo se si cambia strategia.

Nota: molti URL dei dossier non si risolvono dalla sessione di ricerca. Le voci marcate [NV] vanno verificate la prima volta.

---

## Sintesi
1. Proposte: circa 90 fonti nuove. Circa 25 con priorità alta, 40 media, 25 bassa.
2. Le priorità alte sono soprattutto prezzi e crediti gratuiti che nei dossier risultano in conflitto (Apify, ScrapeCreators, Supadata, TranscriptFetch, Make, Windsor) e termini d'uso (YouTube, Gemini, Skool, Instagram, TikTok).
3. Mancano in watchlist le pagine Gemini che i dossier 05, 10, 31 e 47 indicano come fonte dei limiti del free tier (rate limits, deprecazioni, termini). Mancano anche i changelog degli attori Apify per i reel.
4. Ci sono 9 correzioni a voci già in watchlist: versione instaloader, release Apify MCP, crediti TranscriptFetch, data media_url, note Windsor, Smithery, oEmbed, target impersonation TikTok, dismissione Gemini 2.5.
5. Tutte le fonti ufficiali di Apify, Google, Cloudflare e Meta sono note solo da snippet o da file raw su GitHub. Il primo controllo va fatto da una rete che le apre.

---

## 1. Prezzi, piani e crediti dei servizi

| Fonte | URL | Cosa controllare | Priorità | dossier di origine |
|---|---|---|---|---|
| Apify, prezzo Instagram Reel Scraper (attore ufficiale) | https://apify.com/apify/instagram-reel-scraper/pricing | Prezzo per 1000: 2,30 $ in una listing, 1,00 o 1,30 $ in altre pagine (conflitto) | Alta | 45, 10 |
| Apify, issue scadenza videoUrl (reel) | https://apify.com/apify/instagram-reel-scraper/issues/open | Stato della scadenza dei link firmati; chiudere se risolto | Alta | 45, 07 |
| Apify, prezzo Clockworks TikTok Scraper | https://apify.com/clockworks/tiktok-scraper/pricing | Pay-per-event: tabella eventi e costo di shouldDownloadVideos e sottotitoli (oggi non verificati) | Alta | 45, 10 |
| Apify, piano Free e prezzi generali | https://apify.com/pricing.md | 5 $/mese di crediti senza carta; limite di run in parallelo (5 o 25, conflitto); Demo mode | Alta | 45, 10, 19 |
| Apify, mu0i/tiktok-transcripts (solo sottotitoli TikTok) | https://apify.com/mu0i/tiktok-transcripts.md | Prezzo da 1,80 $/1000 nel piano free; output VTT/SRT | Alta | 45 |
| ScrapeCreators, crediti e prezzi | https://scrapecreators.com/credits-never-expire | Crediti gratis: 100, 1.000 o 10.000 (conflitto). Costo trascrizione TikTok: 1 credito o 10 con fallback AI (conflitto) | Alta | 19, 41 |
| ScrapeCreators, costo video e cache | https://scrapecreators.com/tiktok-video-info-api | Crediti per endpoint; la cache costa 0 crediti | Media | 19 |
| ScrapeCreators, docs (API) | https://docs.scrapecreators.com | Endpoint TikTok transcript e Instagram post; campo video URL dei reel IG (non confermato) | Media | 19 |
| Supadata, piani e crediti | https://supadata.ai/pricing | Piano free: 100 richieste o crediti al mese (unità non chiara); trascrizione nativa 1 credito, generata 2 crediti/minuto | Alta | 31, 05, 19 |
| Supadata, codice errore 206 | https://docs.supadata.ai/errors | Trascrizione non disponibile ma addebitata a 1 credito | Media | 19 |
| TranscriptFetch, crediti gratis | https://transcriptfetch.com/mcp | Crediti gratis: 50 o 100 al mese (conflitto, prevale 100 in una fonte) | Alta | 10, 19, 27, 41 |
| TranscriptFetch, pagina prezzi (terza parte) | https://publicapis.io/transcriptfetch-api | Prezzo per caption (0,01 $ dichiarato) | Bassa | 41 |
| Make, prezzi | https://www.make.com/en/pricing | Piano Free: 1.000 crediti/mese, 2 scenari attivi, intervallo minimo 15 minuti; Core 9 $ o 16 $ (conflitto) | Alta | 40, 55, 10 |
| Make, parametri e crediti | https://make.com/en/help/general/pricing-parameters | Come si consumano i crediti: un trigger senza risultati costa comunque 1 credito? | Media | 40 |
| Windsor.ai, pricing | https://windsor.ai/documentation/reference/pricing/ | Piano Free: 1 fonte, 1 utente, 30 giorni di storico. Basic 19 $/mese (3 fonti, 75 account) | Alta | 25, 26, 10 |
| Windsor.ai, conteggio fonti | https://windsor.ai/pricing/data-sources-and-accounts/ | Se un profilo di terzo in Instagram Public conta come fonte o come account | Alta | 25, 26, 55 |
| Windsor.ai, docs MCP | https://mcp.windsor.ai/docs | Autenticazione (OAuth o API key, fonti contrastanti); API nel piano Free | Media | 25, 26 |
| Windsor.ai, termini | https://windsor.ai/terms-of-service/ | Analisi AI di contenuti pubblici di terzi (testo non letto); conservazione cache (circa 3 settimane) | Media | 26 |
| Dataslayer, piano Free | https://www.dataslayer.ai/new-pricing | Free permanente: 1 connettore, 1 refresh al giorno. Il connettore Instagram Public è nel Free? (non confermato) | Media | 26, 40, 10 |
| Dataslayer, connettore Instagram Public | https://dataslayer.ai/connectors/instagram-public-data | Campi e disponibilità nel piano Free | Media | 40 |
| Coupler.io, Instagram Public | https://www.coupler.io/sources/instagram-public-data-connector | Business Discovery citata? Piano Free 1 fonte, 1 account | Bassa | 26 |
| Supermetrics, Instagram Public Data | https://supermetrics.com/connectors/instagram-public-data | Solo trial 14 giorni: prezzo dei piani (non trovato) | Bassa | 26 |
| Social Blade, sito e API | https://socialblade.com/developers | API solo a crediti; web gratis con storico breve | Bassa | 34 |
| Claude, prezzi (Claude in Chrome incluso in Pro) | https://claude.com/pricing | Quali piani includono Claude in Chrome e a che prezzo | Media | 38 |
| Modash, Rival IQ, HypeAuditor, Socialinsider, Keyhole | (siti dei fornitori, non usati) | Solo se cambiamo idea: sono cari. Non monitorare | Bassa | 26, 34 |

---

## 2. Termini d'uso e regole di accesso

Queste fonti dicono se una strada è lecita. Vanno lette ogni settimana perché cambiano.

| Fonte | URL | Cosa controllare | Priorità | dossier di origine |
|---|---|---|---|---|
| Instagram, help su scraping e uso dei contenuti | https://help.instagram.com/581066165581870 | Divieto di raccolta automatica senza permesso (testo 2026 non letto) | Alta | 42, 07, 55 |
| Instagram, help scraping (secondo link) | https://help.instagram.com/740480200552298 | Account limitati per scraping; team che rilevano lo scraping (NV) | Media | 07 |
| Instagram, guida captions automatiche | https://help.instagram.com/iphone-app/225479678901832 | Conferma che le caption automatiche non si esportano via API | Media | 41 |
| Instagram, export dati (Salvati) | https://help.instagram.com | Menu di export e tempi (pagina non letta). Usare per il recupero manuale | Media | 36, 10 |
| TikTok, termini di servizio (testo primario) | https://www.tiktok.com/legal | Clausola di estrazione automatica senza approvazione scritta (fonti secondarie) | Alta | 07, 10 |
| TikTok, termini Promote e pubblicità | https://ads.tiktok.com/help/article/tiktok-promote-terms | Anche i termini pubblicitari vietano lo scraping | Media | 10 |
| TikTok, Data Portability API (blog) | https://developers.tiktok.com/blog/2024-introducing-tiktok-data-portability-api | Solo per utenti EEA; approvazione 3-4 settimane; uso personale | Bassa | 36 |
| Meta, termini di raccolta automatica (testo primario) | https://transparency.meta.com | Divieto di raccolta automatica senza permesso (versione 2024 o successiva) | Alta | 38, 07, 10 |
| Meta, oEmbed senza token (blog) | https://developers.facebook.com/blog/post/2026/06/15/tokenless-access-to-meta-oembed-apis/ | Data reale (3 marzo o 15 giugno 2026) e ambito "solo front-end" | Alta | 44 |
| Meta, Page Public Content Access | https://developers.facebook.com/docs/features-reference/page-public-content-access | Serve App Review per leggere Pagine altrui? Campo `source` (mp4) | Media | 44 |
| Meta, App Review (guida invio) | https://developers.facebook.com/documentation/resp-plat-initiatives/individual-processes/app-review/submission-guide | Requisiti aggiornati a 30 giugno 2026 | Media | 44 |
| Meta, Business Discovery | https://developers.facebook.com/docs/instagram-platform/instagram-api-with-facebook-login/business-discovery | Campi e limiti per account pubblici Business/Creator; media_url mancante | Alta | 40, 26, 55 |
| Meta, reference Instagram Media | https://developers.facebook.com/docs/instagram-platform/reference/instagram-media | Campi caption, permalink; carousel senza caption sui figli | Media | 40 |
| Meta, Page Videos (Graph API) | https://developers.facebook.com/docs/graph-api/reference/page/videos/ | Campo `source` su Pagine di terzi (NV) | Bassa | 44 |
| Meta, Meta AI e traduzione reel (annuncio) | https://about.fb.com/news/2025/10/discover-reels-around-world-meta-ai-translation/ | Italiano nella traduzione reel (aggiornamento 14/07/2026, NV) | Bassa | 39 |
| Meta, Ad Library (sito pubblico) | https://www.facebook.com/ads/library/ | Controllo manuale di chi fa pubblicità (niente scraping) | Bassa | 50 |
| YouTube, Developer Policies | https://developers.google.com/youtube/terms/developer-policies | Refresh dei dati API ogni 30 giorni; divieto di addestrare AI con dati API (NON trovato) | Alta | 07, 39 |
| YouTube, termini di servizio | https://www.youtube.com/static/terms | Divieto di accesso automatico (robot, scraper); versione USA/IT | Alta | 07 |
| YouTube, Ask YouTube (Italia) | https://support.google.com/youtube/answer/14110396 | Elenco lingue e Paesi: in Italia non c'è (verificare) | Media | 39 |
| YouTube, riassunti AI | https://support.google.com/youtube/answer/14089423 | Quali video, quali lingue; nessuna API | Bassa | 39 |
| YouTube Data API, quota | https://developers.google.com/youtube/data/determine_quota_cost | Costo unità (playlistItems 1, search 100, captions 50) | Media | 31 |
| YouTube Data API, captions.download | https://developers.google.com/youtube/v3/docs/captions/download | Solo per i propri video (200 unità) | Bassa | 31 |
| Skool, policy della piattaforma | https://help.skool.com/article/179-platform-policy | Scraping ed eccessiva automazione vietati (testo completo non letto) | Alta | 32, 07, 33 |
| Skool, termini legali | https://skool.com/legal | Proprietà dei contenuti; divieto di download (non letto) | Media | 32, 07 |
| Skool, pagamenti | https://help.skool.com/article/227-payment-terms-and-policy | Condizioni del creator a pagamento (non letto) | Bassa | 32 |
| Substack, termini d'uso | https://substack.com/tos | Divieto di crawl e scraping (secondo ConductAtlas, da confermare) | Alta | 07, 56 |
| Substack, impostazione AI per i contenuti | https://support.substack.com/hc/en-us/articles/20382615953556 | Il creator può bloccare l'addestramento AI: verificare se vale per noi | Media | 07 |
| Rumble, termini | https://rumble.com/s/terms | Divieto di software automatico senza permesso scritto (testo primario non letto) | Alta | 53, 52, 10 |
| Dailymotion, Platform API | https://developers.dailymotion.com/api/platform-api/reference | Lettura pubblica senza chiave; limite 1.000 risultati; termini non letti | Bassa | 53 |
| Telegram, canali pubblici | https://telegram.org/tour/channels | Pagine t.me/s visibili senza account; limiti per i canali privati | Bassa | 34 |
| Common Crawl, annunci di crawl (troncamento) | https://commoncrawl.org/blog/august-2026-crawl-archive-now-available | Errore di troncamento di alcuni contenuti (agosto 2026) | Media | 51 |
| Gemini API, termini (archivio 2025) | https://ai.google.dev/gemini-api/terms-archive/terms_10_07_25 | Uso dei dati nel free tier (Google li usa per migliorare i prodotti); regola per UE, SEE, Svizzera, UK | Alta | 05, 07 |
| Gemini API, termini attuali | https://ai.google.dev/gemini-api/terms | Testo attuale (archivio citato da snippet; da confermare) | Alta | 05, 07 |
| EDPB, linee guida sullo scraping | https://www.edpb.europa.eu/system/files/2026-07/edpb_guidelines_2020603_webscraping_v1_en_0.pdf | Versione finale o consultazione (nome "v1") | Media | 07 |
| Brocardi, L. 633/1941 art. 70-ter, 70-quater, 70-septies | https://brocardi.it/legge-diritto-autore/titolo-i/capo-v/sezione-i/art70ter.html | Ricerca e estrazione di testo e dati; uso personale (art. 70, non trovato) | Media | 07, 10 |
| TDMRep (opt-out, header `tdm-reservation`) | https://www.w3.org/community/reports/tdmrep | Standard di riserva; controllo prima di ogni recupero | Bassa | 07 |
| Google-Extended (token robots.txt) | https://developers.google.com/crawling/docs/google-extended | Blocca l'uso per addestrare Gemini; non retroattivo | Bassa | 07 |

---

## 3. Modelli AI, costi e limiti

| Fonte | URL | Cosa controllare | Priorità | dossier di origine |
|---|---|---|---|---|
| Gemini, rate limits | https://ai.google.dev/gemini-api/docs/rate-limits | RPM, TPM, RPD free per modello (non trovati nei dossier); reset a mezzanotte Pacific | Alta | 31, 47, 05 |
| Gemini, pagina AI Studio rate limit | https://aistudio.google.com/rate-limit | Valori reali per il progetto: copiarli in `costi.md` | Alta | 05 |
| Gemini, prezzi | https://ai.google.dev/pricing | Prezzo 3.1 Flash-Lite (0,25 $/M input video) e Flash (NV) | Alta | 05 |
| Gemini, deprecazioni | https://ai.google.dev/gemini-api/docs/deprecations | Dismissione di 2.5 Flash e Flash-Lite: 16 ottobre 2026 o "nessuna data" (conflitto) | Alta | 05 |
| Gemini, video understanding | https://ai.google.dev/gemini-api/docs/video-understanding | Limite free di 8 ore di YouTube al giorno; video solo pubblici; Shorts (non testato) | Alta | 31, 47, 05 |
| Gemini, file input e limiti inline | https://ai.google.dev/gemini-api/docs/file-input-methods | Limite inline 20 MB o 100 MB (conflitto); Files API 2 GB per file, 48 ore | Alta | 05 |
| Gemini, annuncio limiti file (blog) | https://blog.google/innovation-and-ai/technology/developers-tools/gemini-api-new-file-limits/ | Conferma dei limiti file di gennaio 2026 | Media | 05 |
| Gemini, forum: EEA e UK (solo Paid Services) | https://discuss.ai.google.dev/t/clarification-on-only-paid-services-for-eea-ch-uk/107860 | Risposta ufficiale su utenti in Italia e uso del free tier | Alta | 05 |
| Gemini, forum: 2.5 Flash 404 dal 9 luglio | https://discuss.ai.google.dev/t/gemini-2-5-flash-and-gemini-2-5-flash-lite-returning-404-no-longer-available-today-july-9-contradicts-oct-16-2026-shutdown-date/174267 | Il modello 2.5 risponde ancora? | Alta | 05 |
| Cloudflare Workers AI, catalogo clef-omni (video) | https://developers.cloudflare.com/changelog/post/2026-10-09-clef-omni-workers-ai/ | Unico modello Workers AI con input video (max 2 video, 16 MiB, 60 s); clef-flash NON accetta video | Alta | 49, 47 |
| Cloudflare, blog Clef (decision models) | https://blog.cloudflare.com/clef-decision-models/ | Formato input video e prezzi dei modelli Clef | Media | 49 |
| Cloudflare Media Transformations, docs (raw) | https://raw.githubusercontent.com/cloudflare/cloudflare-docs/production/src/content/docs/stream/transform-videos/index.mdx | Stato beta o GA; zona richiesta per workers.dev; limiti 100 MB e 10 min | Alta | 48, 10 |
| Cloudflare Stream, pricing (raw) | https://raw.githubusercontent.com/cloudflare/cloudflare-docs/production/src/content/docs/stream/pricing.mdx | 5.000 operazioni gratis al mese, poi 0,50 $ per 1.000; fatturazione del binding Workers | Alta | 48, 10 |
| Cloudflare Browser Run, limiti (raw) | https://raw.githubusercontent.com/cloudflare/cloudflare-docs/production/src/content/docs/browser-run/limits.mdx | 10 minuti al giorno gratis; 3 browser in parallelo | Media | 05 |
| Cloudflare Email Routing e Workers, CPU free | https://developers.cloudflare.com/email-routing/limits/ | Limiti dell'email route (10 ms di CPU nel Free): serve per la newsletter via email | Bassa | 56 |
| Cloudflare Email Service, prezzi | https://developers.cloudflare.com/email-service/platform/pricing/ | Email Sending gratuita (novembre 2026, NV) | Bassa | 56 |
| Cloudflare, politiche sui video (CDN) | https://developers.cloudflare.com/fundamentals/reference/policies-compliances/delivering-videos-with-cloudflare/ | Video non ospitati su servizi Cloudflare: limiti sul piano Free | Media | 46 |
| Cloudflare, limiti Zero Trust | https://developers.cloudflare.com/cloudflare-one/account-limits/ | Tunnel gratis; limite di account (solo se si sceglie il push) | Bassa | 46 |
| Whisper large-v3-turbo, limiti Workers AI (raw) | https://raw.githubusercontent.com/cloudflare/cloudflare-docs/production/src/content/docs/workers-ai/platform/limits.mdx | Limite di dimensione del file audio (non trovato); 720 richieste al minuto | Media | 05 |
| Deepgram nova-3 (JSON catalogo Workers AI) | https://raw.githubusercontent.com/cloudflare/cloudflare-docs/production/src/content/workers-ai-models/nova-3.json | Campo speaker con `diarize` (incoerenza tra descrizione e schema) | Bassa | 49 |
| OpenAI, deprecazioni (gpt-4o-mini-transcribe) | https://developers.openai.com | Dismissione prevista il 26 febbraio 2027 (URL da confermare) | Media | 05 |
| Groq, rate limits | https://console.groq.com/docs/rate-limits | Whisper gratis (7.200 s/ora, 28.800 s/giorno) e Llama 4 Scout con immagini | Bassa | 47 |
| OpenRouter, modelli gratuiti | https://openrouter.ai/openrouter/free | Modelli :free con visione e video; rate limit (NV) | Bassa | 47 |
| Mistral, panoramica modelli | https://docs.mistral.ai/getting-started/models/models%5Foverview | Free tier di prototipo e uso dei dati per il training | Bassa | 47 |

---

## 4. Repository GitHub e registri MCP (feed releases.atom)

| Fonte | URL | Cosa controllare | Priorità | dossier di origine |
|---|---|---|---|---|
| cloudflared (Tunnel) | https://github.com/cloudflare/cloudflared/releases.atom | Release del client Tunnel (solo se si sceglie il push) | Bassa | 46, 10 |
| yt-dlp, guida PO Token | https://github.com/yt-dlp/yt-dlp/wiki/PO-Token-Guide | Token richiesto dai sottotitoli YouTube (timedtext) | Alta | 31 |
| yt-dlp, codice TikTok (raw) | https://raw.githubusercontent.com/yt-dlp/yt-dlp/master/yt_dlp/extractor/tiktok.py | Percorsi `subtitleInfos`, `cla_info`, `auto_captions` (cambi di rottura) | Alta | 41, 05 |
| yt-dlp, issue 403 TikTok | https://github.com/yt-dlp/yt-dlp/issues/15782 e https://github.com/yt-dlp/yt-dlp/issues/17395 | Stato dei 403 con impersonation | Media | 46 |
| yt-dlp, issue Facebook "Cannot parse data" | https://github.com/yt-dlp/yt-dlp/issues/15161 | Estrattore Facebook reel (fragile) | Bassa | 44 |
| Obscura, issue X-Bogus TikTok | https://github.com/h4ckf0r0day/obscura/issues/1526 | Segnalazione singola: risposta 200 vuota | Media | 10, 07 |
| youtube-transcript-api, releases | https://github.com/jdepoix/youtube-transcript-api/releases.atom | Versione e blocchi IP cloud (issue 593) | Media | 31, 10 |
| youtube-transcript-api, issue 593 | https://github.com/jdepoix/youtube-transcript-api/issues/593 | Stato del blocco per IP AWS e cloud | Media | 31 |
| transcriptor-mcp (samson-art), releases | https://github.com/samson-art/transcriptor-mcp/releases.atom | Versione e ultimo commit (non visibile); Node 22+ e yt-dlp | Media | 25, 28 |
| zxl777 youtube-transcript-mcp, releases | https://github.com/zxl777/youtube-transcript-mcp/releases.atom | Chiave gratuita; versione 1.3.0 del 2026-10-29 | Media | 27 |
| datatoll youtube-transcripts (MCP) | https://github.com/ByKite/datatoll-mcp/releases.atom | Versione 0.2.0 del 2026-12-02; trascrizioni con timestamp | Media | 27 |
| hancengiz youtube-transcript-mcp | https://github.com/hancengiz/youtube-transcript-mcp | Server MCP locale per YouTube (riferimento per il PC) | Bassa | 37, 25 |
| Supadata, MCP ufficiale | https://github.com/supadata-ai/mcp/releases.atom | Release e tool; costo non indicato | Media | 19, 27 |
| Supadata, SDK Python | https://github.com/supadata-ai/py | Versione 1.6.0 (febbraio 2026) | Bassa | 19 |
| ScrapeCreators, CLI ufficiale | https://github.com/ScrapeCreators/scrapecreators-cli | Commit, endpoint TikTok transcript e Instagram post | Media | 19, 24 |
| n8n, PR installazione npm | https://github.com/n8n-io/n8n/pull/43028 | npm reso di nuovo supportato dalla versione 2.48.0 (PR unita il 2026-11-04) | Bassa | 10 |
| cobalt, API e release | https://github.com/imputnet/cobalt/blob/main/docs/api.md | API con chiave e release (solo se si sceglie il push) | Bassa | 46 |
| FlyingFathead whisper-transcriber-telegram-bot | https://github.com/FlyingFathead/whisper-transcriber-telegram-bot/ | Ultimo commit (non visibile); cookie Instagram | Bassa | 42, 37 |
| Telegram, webhook del bot su Cloudflare (esempio) | https://github.com/cvzi/telegram-bot-cloudflare | Template per il bot verso il Worker | Bassa | 42 |
| MCP Virlo | https://virlo.ai/mcp | Trascrizioni Reels e TikTok, prezzo non trovato | Bassa | 27 |
| MCP Transcript Magic | https://mcp.transcriptmagic.com | Prezzo per trascrizione (1 credito) e piani | Bassa | 27 |
| MCP Skool (cotletdev), escluso | https://github.com/cotletdev/skool-api-mcp-server | Solo per sapere se cambia: usa cookie di sessione; NON usare | Bassa | 27, 32 |
| Podcast Index, specifica namespace | https://github.com/Podcastindex-org/podcast-namespace/blob/main/docs/1.0.md | Tag `podcast:transcript` (trascrizioni già pronte per i podcast) | Media | 35 |
| Podcast Index API | https://api.podcastindex.org | Chiave gratuita; User-Agent obbligatorio | Bassa | 35 |
| instaloader, troubleshooting | https://instaloader.github.io/troubleshooting.html | Errori 429 e limiti senza login (pagina non risolta) | Bassa | 28 |
| Apify, MCP hosted (docs) | https://docs.apify.com/integrations/mcp | Dismissione SSE (1 aprile 2026, NV) e parametro `tools=` | Media | 27 |

---

## 5. Feed dei creator, blog, newsletter e podcast (candidati)

Tutti i feed qui sotto sono [NV]: nessuno è stato aperto. Si testano uno per uno quando la rete li apre.

| Fonte | URL | Cosa controllare | Priorità | dossier di origine |
|---|---|---|---|---|
| Menno Henselmans, feed blog | https://mennohenselmans.com/feed/ | Esiste il feed (WordPress)? Ultimo articolo | Alta | 34, 54, 56 |
| E3 Rehab, feed blog | https://e3rehab.com/feed/ | Esiste il feed? Articoli gratuiti vs corsi | Alta | 54, 56 |
| Rehab Science (Substack), feed | https://rehabscience.substack.com/feed | Sottodominio da verificare; articoli gratuiti | Alta | 34, 35, 56 |
| Stronger by Science, feed sito | https://www.strongerbyscience.com/feed/ | Feed del sito; podcast in pausa (secondo Podscan) | Alta | 34, 35, 56 |
| Sigma Nutrition Radio, feed podcast | https://sigmanutrition.com/feed/podcast | Feed aperto; trascrizioni (`podcast:transcript`) | Alta | 35, 43, 56 |
| Squat University, feed blog | https://squatuniversity.com/feed/ | Feed presente nella sidebar; ultimo post del 17 maggio 2026 | Media | 54 |
| Squat University, podcast (Digital Podcast) | https://www.digitalpodcast.com/feeds/82142-squat-university | RSS del podcast; data ultimo episodio | Media | 54 |
| Adam Meakins (The Sports Physio), feed | https://www.thesports.physio/feed | Esiste il feed? Articoli | Media | 54 |
| Barbell Medicine, articoli | https://www.barbellmedicine.com/articles/ | Articoli gratuiti vs Plus; newsletter mensile | Media | 56, 35 |
| Peter Attia, newsletter | https://peterattiamd.com/newsletter/ | Feed? Newsletter gratuita vs Premium | Media | 56 |
| Examine, feed ricerche | https://examine.com/articles/new-feature-continuous-research-feed | Feed a pagamento o gratuito | Bassa | 56, 43 |
| Precision Nutrition, RSS | https://www.precisionnutrition.com/subscribe-via-rss | Pagina RSS con titolo "CLOSING SOON": il feed chiude? | Media | 43 |
| Jeff Nippard, blog (Shopify) | https://www.jeffnippard.com/blogs/news.atom | Feed Shopify; articoli gratuiti? | Bassa | 54 |
| RP Strength, articoli (Shopify) | https://rpstrength.com/blogs/articles.atom | Feed; pagina scienza | Bassa | 35, 54 |
| RP Strength, podcast (Libsyn) | https://rppodcast.libsyn.com/rss | Feed del podcast RP | Bassa | 35 |
| Huberman Lab, feed podcast | https://feeds.megaphone.fm/hubermanlab | Feed aggiornato; alternativa Omny | Bassa | 35 |
| MySportScience, blog | https://www.mysportscience.com/blog-feed.xml | Feed; articoli di scienza dello sport | Bassa | 35 |
| Breaking Muscle, tag science | https://breakingmuscle.com/tag/science/feed/ | Feed; mix di autori | Bassa | 35 |
| Harvard Health, autore Nolan Edwards (Atom) | https://www.health.harvard.edu/authors/nolan-edwards-dpt-cscs/feed/atom | Feed; fisioterapia e forza | Bassa | 35 |
| Substack candidati nutrizione (9 pubblicazioni, pattern `<nome>.substack.com/feed`) | https://tothepointnutrition.substack.com/feed (e altre, vedi dossier 35) | Feed esistenti e contenuto; testi scritti da RD o PhD | Bassa | 35 |
| Substack, Cameron Sepah, Rachel Pojednic, Muscle Hacking | https://doc.substack.com ; https://rachelepojednic.substack.com ; https://musclehacking.substack.com/archive | Feed standard `/feed`; contenuto da leggere prima di aggiungere | Bassa | 56 |
| Substack italiani (Ultranerd, Elena Casiraghi, Pasto Libero) | https://elenacasiraghi.substack.com/about ; https://jacopotadini.substack.com/about | Feed e focus (Pasto Libero: focus non confermato) | Media | 56 |
| Podcast "Scienze Motorie" (Giacomo Catalani) | https://rephonic.com/podcasts/scienze-motorie | Episodi YouTube; qualifiche del conduttore | Media | 24 |
| NC Podcast (Nutrizione Clinica) | https://rephonic.com/podcasts/nc-podcast-2 | Ospiti dietisti; qualifiche dei conduttori | Bassa | 24 |
| AIFI, canale YouTube (fisioterapisti) | https://aifi.net | Canale YouTube e iscritti (dato 2022) | Bassa | 24 |
| Luke Smith Nutrition Podcast (rss.com) | https://rss.com/it/podcasts/lukesmithnutrition/ | Feed da verificare | Bassa | 35 |
| Telegram, canale pubblico di un coach (da scegliere) | https://t.me/s/<canale> | Solo dopo aver scelto il canale; non iscriversi | Bassa | 34 |
| Canali YouTube dei creator senza ID verificato (Barbell Medicine, Rehab Science) | https://www.youtube.com/@barbellmedicine ; https://www.youtube.com/@rehabscience | Trovare channel_id; iscritti (vidIQ non raggiungibile) | Media | 29 |
| Stacy Sims, canale YouTube | https://www.youtube.com/channel/UCPD55VPa1ZWx1a_nzWC2VJA | ID da snippet (non verificato); canale aperto nel 2025 | Media | 29 |
| Jeremy Ethier, canale YouTube | https://www.youtube.com/channel/UCERm5yFZ1SptUEU4wZ2vJvw | ID da vidIQ; canale Shorts separato | Media | 29 |
| Will Harlow (HT Physio), canale YouTube | https://www.youtube.com/channel/UCXGeAZFwWu-zMxskaDuXjmg | ID da mirror; verificare | Media | 29 |
| Project inVictus, canale YouTube (ID confermato da terza fonte) | https://www.youtube.com/channel/UCV98ClDjqDGivOysGHFHEhw | Iscritti e vendita di guide e programmi | Media | 30 |
| Dario Bressanini, canale YouTube | https://www.youtube.com/@dariobressanini | Iscritti (dato terzo); chimico, non dietista | Media | 30, 43 |
| Dr Idz, TikTok e IG (dossier 43 dice "nessun canale YouTube") | https://www.tiktok.com/@dr_idz | Credenziali (MRes o cardiologo, conflitto); dossier 29 lo dà con ID YouTube | Media | 43, 29 |
| Dr. Alyssa Olenick, canale YouTube | https://www.youtube.com/channel/UCW4CCAMyceAtaGVKhpUqcfQ | ID da mirror; non verificato | Media | 29 |
| Abbey Sharp, canale YouTube | https://www.youtube.com/@abbeyskitchen | RD (Ontario); iscritti (dato 730K da critica 2025) | Media | 43 |
| Layne Norton, canale YouTube | https://www.youtube.com/@biolayne1 | PhD; vendita di integratori (filtrare) | Media | 43 |
| Skool, community gratuite (Iron Habits, Evidence-Based Hypertrophy, The Movement Doctor) | https://www.skool.com/iron-habit-method-2428/about (e altri) | Solo con account dedicato e OK dell'utente. Oggi non leggibili (DNS) | Bassa | 33 |
| Skool, Celiac Community (prezzo dal 1 gennaio) | https://www.skool.com/celiac-community | Aumento di prezzo del piano a pagamento: serve controllo entro il 1 gennaio | Media | 33 |
| Fit Italian e De Giuli's Gym (community Skool italiane) | https://www.skool.com/fit-italian-8067/benvenuti-amici-welcome-friends | Attività e qualifiche (poco chiare) | Bassa | 33 |

---

## 6. Fonti istituzionali e dati (riserva)

| Fonte | URL | Cosa controllare | Priorità | dossier di origine |
|---|---|---|---|---|
| ISS EpiCentro, dati PASSI (attività fisica) | https://www.epicentro.iss.it/Passi/dati/attivita | Nuovi dati annuali | Bassa | 24 |
| ISS EpiCentro, linee guida CREA 2018 | https://www.epicentro.iss.it/alimentazione/linee-guida-sana-alimentazione-crea-2018 | Licenza di riuso (NV) | Bassa | 24 |
| Ministero della Salute, linee di indirizzo attività fisica | https://www.salute.gov.it/new/it/news-e-media/notizie/prime-linee-di-indirizzo-nazionali-sullattivita-fisica/ | Aggiornamenti del documento (2021) | Bassa | 24 |
| USDA FoodData Central, API | https://fdc.nal.usda.gov/api-guide.html | Limite 1.000 richieste all'ora con chiave gratuita | Media | 43 |
| Albo dei dietisti (stato istituzione) | https://www.istat.it/wp-content/uploads/2026/02/Nota-metodologica-1.pdf | Nota ISTAT dice l'albo non ancora istituito (NV); legge 3/2018 | Media | 43 |
| FNO TSRM e PSTRP, dietisti (PDF) | https://tsrm-pstrp.org/wp-content/uploads/2024/09/Dietista.pdf | Ordinamento e registro (portale di verifica non trovato) | Bassa | 43 |
| BDA IEO, tabelle composizione alimenti | https://bda.ieo.it/?p=45 | Licenza e formato Excel (donazione richiesta) | Bassa | 43 |

---

## 7. Da rimuovere o correggere in watchlist.md

Non modificato: solo proposte.

| Voce in watchlist | Problema | Azione proposta |
|---|---|---|
| instaloader, release "4.16.1 del 2026-11-29" | Il dossier 07 (voci community, ondata 6) riporta v4.15.3 con ultimo commit del 2026-07-26 [NV] | Controllare il feed releases.atom e correggere il numero prima di tenerlo |
| Apify MCP server, "v0.23.3 del 2026-12-03" | Il dossier 27 dà due date: 2026-12-03 o 2026-08-19 (conflitto). Il dossier 27 dice anche che SSE è dismesso dal 1 aprile 2026 (NV) | Confermare la data dal feed; aggiungere la nota SSE |
| TranscriptFetch, "crediti gratis" (riga con commit ottobre 2026) | Crediti gratis: 50 nei dossier 01, 25, 27, 41; 100 nei dossier 10 e 19. Conflitto | Scrivere "50 o 100 crediti gratis (conflitto)" e controllare sulla pagina ufficiale |
| Instagram Platform changelog ("media_url, limiti di accesso") | Data di omissione di `media_url`: 30 luglio 2026 nel dossier 40 (nota) e 5 ottobre 2026 nel dossier 40 (approfondimento) | Aggiungere alla riga la verifica della data esatta nel changelog |
| Windsor.ai Instagram Public ("Piano gratuito, campi, API") | Il piano Free è 1 fonte, 1 account (doc Windsor). Un blog terzo dice 3 fonti: scartato. Business o handle: fonti in conflitto. API nel Free: non verificata | Specificare nella riga: "Free 1 fonte/1 account; API Free non verificata; Business vs handle in conflitto" |
| Smithery ("Proxy chiuso il 2026-10-31 [V]") | Il proxy è chiuso: gli MCP con URL Smithery non funzionano più. Tenerlo nel controllo settimanale è inutile | Declassare a bassa o togliere dal controllo settimanale; tenere solo come nota |
| Meta, oEmbed "Restrizione solo front-end" | Il blog Meta del 15 giugno 2026 dice che oEmbed funziona senza token per i contenuti pubblici. La pagina di riferimento (1 luglio 2026) dice ancora App Review per i token. Data 3 marzo o 15 giugno: conflitto | Aggiornare la riga con la data del blog e con la discordanza |
| yt-dlp, target impersonation TikTok ("oggi chrome-146:macos-26") | Il dossier 28 dice che chrome-146 non è confermato; altre segnalazioni del 2026 parlano di chrome-131. Il target viene dal brief, non da una prova | Scrivere "target dal brief, non confermato: usare `--list-impersonate-targets`" |
| Gemini API changelog ("dismissione modelli") | Dismissione di 2.5 Flash e Flash-Lite: 16 ottobre 2026 in alcune pagine, "nessuna data" in altre, 404 già dal 9 luglio 2026 (dossier 10) | Aggiungere la verifica diretta sulla pagina deprecazioni e sul modello usato dal Worker |
| Ben's Bites ("dubbi nel 2026") | Nessun dossier la usa; nessun dato nuovo | Tenere solo se serve; altrimenti rimuovere |
| Registri MCP: Glama, mcp.so, PulseMCP ([NV]) | Nel dossier 27 non sono stati letti (budget esaurito). Non c'è un esito | Lasciare, ma segnare che l'ultimo controllo è mancato |

---

## 8. Correzioni ai dossier emerse durante la lettura (fuori watchlist)

Queste non riguardano `watchlist.md`, ma vanno sistemate nei dossier:
1. Dossier 47: dice che `clef-flash` legge video. Il dossier 49 corregge: solo `clef-omni` accetta video (verificato sul JSON). Nel dossier 47 la voce va corretta.
2. Dossier 10 e 19: il conflitto su TranscriptFetch (50 o 100) è aperto da più dossier. Va chiuso con la pagina ufficiale.
3. Dossier 26, 40 e 10: il piano Free di Dataslayer ha limiti in conflitto (1 connettore e 1 refresh al giorno nel sito nuovo, 15 chiamate API al giorno nella pagina Looker più vecchia). Scegliere un valore e segnare il conflitto.

---

## Fonti e metodo
- Letti: dossier 25-56 (tutti i file presenti), più le sezioni "ondata" di 05, 07, 10, 19, 24, 29, 33, 35, 40.
- Watchlist letta: `docs/knowledge/divisione-social/watchlist.md` (2026-12-04).
- Ricerche web: 0 (budget non usato). Nessuna pagina esterna aperta.
- Tutti gli URL sopra vengono dai dossier. Dove un URL è costruito per analogia (per esempio i feed `releases.atom` o `/feed`) è indicato come [NV].
