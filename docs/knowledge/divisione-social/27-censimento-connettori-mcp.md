# Censimento connettori e server MCP per leggere Instagram, TikTok, YouTube, Skool e podcast – 2026-12-04

## Sintesi
1. **Nessun connettore ufficiale Anthropic legge i contenuti di terzi su Instagram, TikTok, YouTube, Skool o podcast.** La directory Claude (claude.com/connectors, circa 1.285 connettori) nella pagina letta non mostra nulla di questo tipo [V]. Il connettore TikTok for Business è solo per gli annunci a pagamento; il server MCP Meta (devtools) gestisce app e documentazione, non i contenuti [V].
2. Il registro MCP ufficiale (registry.modelcontextprotocol.io) contiene **decine di server nuovi** per Instagram, TikTok, YouTube e podcast, quasi tutti aggiornati tra ottobre e dicembre 2026. Quasi tutti sono di terze parti, hosted, a pagamento o con chiave gratuita [V per date, NV per prezzi e affidabilità].
3. **Novità utili:** Supadata ha un MCP ufficiale remoto (trascrizione YouTube, TikTok, Instagram); ScrapeCreators (via Composio) copre profili, post e trascrizioni di più piattaforme; per YouTube ci sono diversi server con chiave gratuita, aggiornati a dicembre 2026.
4. Gli MCP che usano cookie, login o API mobile di Instagram (es. `co.civai.nova`) hanno rischio alto di ban: da escludere, come già deciso nel dossier 01.
5. Per noi nulla cambia sulla scelta del Worker (Apify + Gemini). Restano riserve: TranscriptFetch, Supadata, ScrapeCreators. Nessuna va adottata senza prezzo verificato.

## Strumenti/fonti

Legenda: **NUOVO** = non presente nel dossier 01. "Già 01" = già descritto nel dossier 01.

### Connettori e server ufficiali
| Nome | Link | Chi lo fa | Cosa legge | Backend | Costo / free tier | Ultimo aggiornamento | Gira | Stato |
|---|---|---|---|---|---|---|---|---|
| TikTok for Business | claude.com/marketplace/connectors/tiktok-for-business | TikTok | Solo i propri annunci | API TikTok Ads | Gratis con account ads [NV] | n.d. | Remoto | NUOVO, non utile |
| Meta Social Technologies MCP | developers.facebook.com/documentation/mcp (endpoint `mcp.facebook.com/devtools`) | Meta | Solo app, webhook, doc sviluppatore; nessun reel | Graph/dev API | Gratis, beta [V] | Blog 2026-06-30 | Remoto (OAuth) | NUOVO, non utile |
| Supadata MCP ufficiale | supadata.ai/mcp, `api.supadata.ai/mcp` | Supadata | Trascrizione di YouTube, TikTok, Instagram, X, file | API Supadata | 1–2 crediti per trascrizione (da 01); piano free [NV] | n.d. | Remoto HTTP | NUOVO come MCP (nel 01 solo la skill) |

### Server MCP di terze parti: trascrizione e lettura
| Nome | Link | Chi lo fa | Cosa legge | Backend | Costo / free tier | Ultimo aggiornamento | Gira | Stato |
|---|---|---|---|---|---|---|---|---|
| TranscriptFetch | github.com/TranscriptFetch/youtube-tiktok-instagram-transcript-mcp; endpoint transcriptfetch.com/mcp | TranscriptFetch | Trascrizioni YouTube, TikTok, Instagram | API ospitata, OAuth su claude.ai | 50 crediti/mese gratis (01) | Commit 2026-10-28 [V, da 01] | Remoto HTTP | Già 01; NUOVO l'endpoint HTTP remoto |
| Transcript Magic | mcp.transcriptmagic.com | Transcript Magic | TikTok, Instagram, YouTube, Facebook, LinkedIn, X (post pubblici) | Proprietario, OAuth | 1 credito per trascrizione riuscita; fallimenti gratis; prezzi piani [NV] | n.d. | Remoto | Già 01, confermato |
| Virlo | virlo.ai/mcp | Virlo | Trascrizioni Reels e TikTok, sola lettura di dati pubblici | Proprietario | Prezzo non trovato; cifra da Capterra (499 $) non confermata [NV] | n.d. | Remoto | NUOVO |
| Transcribe A Reel | mcpservers.org/servers/transcribeareel-com | Terza parte | Reel, post e storie pubblici IG, con speaker e timestamp | Proprietario | [NV] | n.d. | Remoto, senza login | NUOVO |
| Bulk Transcript | mcpservers.org/servers/www-bulktranscript-app-ai-connector | Terza parte | IG Reels, TikTok, YouTube Shorts (fino a 20 link) | Proprietario | Quota giornaliera non trovata [NV] | n.d. | Remoto | Già 01 (NV) |
| Social MCP (tunde-alao) | lobehub.com/en/mcp/tunde-alao-social-mcp | Terza parte | Trascrizioni IG | AssemblyAI (chiave propria) | A consumo AssemblyAI | PyPI 0.1.1 [NV] | Locale | Già 01 (NV) |
| ScrapeCreators (via Composio) | scalekit.com/connectors/scrapecreators; composio.dev/toolkits/scrapecreators | ScrapeCreators (aggregatore Composio) | Profili, post, commenti; trascrizioni YouTube e TikTok; circa 60 tool [NV] | API ScrapeCreators | 1 credito per scrape live, 0 da cache; prezzo [NV] | n.d. | Remoto (`connect.composio.dev/mcp`) | NUOVO |
| Apify MCP (hosted) | mcp.apify.com; docs.apify.com/integrations/mcp | Apify | Attori IG e TikTok, scelti col parametro `tools=` | Apify | Crediti gratis, poi a consumo [NV] | Release 2026-12-03 o 2026-08-19 (conflitto, da 01) | Remoto | Già 01; NUOVO: SSE dismesso il 1 aprile 2026 (snippet) [NV] |
| Apify "Video Transcripts MCP Server" | apify.com/memo23/transcripts-mcp-server | Terza parte su Apify | YouTube e TikTok, no IG | Apify | Da 50 $ ogni 1.000 trascrizioni (snippet) [NV] | n.d. | Remoto | NUOVO |
| Apify "Instagram Video Transcript" | apify.com/truefetch/instagram-video-transcript | Terza parte su Apify | Trascrizione Reels IG | Apify | Da 0,30 $ per trascrizione (snippet) [NV] | n.d. | Remoto | NUOVO |
| Apify "Tiktok Transcript Scraper" | apify.com/scraper-mind/tiktok-transcript-scraper | Terza parte su Apify | Trascrizione TikTok | Apify | 5 $/mese + consumo (snippet) [NV] | n.d. | Remoto o locale | NUOVO |
| Seym0n/tiktok-mcp | github.com/Seym0n/tiktok-mcp | Seym0n | Sottotitoli, dettagli, ricerca TikTok | TikNeuron (chiave) | Prezzo incerto [NV] | Incerto [NV] | Locale | Già 01 (parziale, vedi 01) |
| tokscripts | mcpservers.org/servers/tokscripts-com | Terza parte | Trascrizioni TikTok da link pubblici | Commerciale | A pagamento [NV] | n.d. | Remoto | NUOVO |

### Server MCP: YouTube (registro MCP, letti tramite riassunto)
| Nome | Link | Chi lo fa | Cosa legge | Backend | Costo / free tier | Ultimo aggiornamento | Gira | Stato |
|---|---|---|---|---|---|---|---|---|
| youtube-transcript (zxl777) v1.3.0 | github.com/zxl777/youtube-transcript-mcp | zxl777 | Trascrizioni in tutte le lingue, ricerca, commenti | Captions YouTube | Chiave gratuita; la versione 1.0.0 senza chiave è deprecata | 2026-10-29 | Remoto | NUOVO |
| datatoll youtube-transcripts v0.2.0 | github.com/ByKite/datatoll-mcp | Datatoll | Trascrizioni con timestamp in millisecondi, capitoli | Proprietario | Free tier; batch a pagamento [NV] | 2026-12-02 | Remoto | NUOVO (il più recente) |
| youtubetotext v1.0.1 | github.com/Supreme-Ventures-BV/youtubetotext-mcp | Supreme Ventures | Trascrizione, SRT/VTT | Proprietario | [NV] | 2026-12-01 | Remoto | NUOVO |
| ai.wondel/youtube | registro, nessun repo | Wondel | Ricerca video, commenti, trascrizioni complete | Proprietario | [NV] | 2026-11-02 | Remoto | NUOVO |
| TranscriptAPI | transcriptapi.com/mcp | TranscriptAPI | Trascrizioni, ricerca, 6 tool | Proprietario | [NV] | n.d. | Remoto | NUOVO |
| youtube-transcript.ai | youtube-transcript.ai/mcp | Terza parte | Un tool: `get_youtube_transcript`, senza chiave | Proprietario | Gratis [NV] | n.d. | Remoto | NUOVO |
| BulkTranscripts YouTube | bulktranscripts.co/mcp | BulkTranscripts | Trascrizioni, ricerca, canali, playlist | Proprietario, OAuth o chiave | 50 estrazioni gratis, nessuna carta (snippet) [NV] | 2026-09-16 (v1.1.0) | Remoto | NUOVO |
| BibiGPT skill | github.com/JimmyLv/bibigpt-skill | JimmyLv | Riassunto e trascrizione YouTube, Bilibili, TikTok, podcast | Proprietario | [NV] | 2026-10-28 | Remoto | NUOVO |
| Cloudflare YouTube transcript (self-hosted) | github.com/objones25/remote-cloudflare-youtube-transcript-mcp-server | objones25 | Trascrizioni YouTube | Libreria propria su Cloudflare Workers | Gratis (Workers) [NV] | n.d. | Cloudflare | NUOVO, interessante per il nostro Worker, da verificare |

### Server MCP: TikTok e Instagram (registro MCP)
| Nome | Link | Chi lo fa | Cosa legge | Backend | Costo / free tier | Ultimo aggiornamento | Gira | Stato |
|---|---|---|---|---|---|---|---|---|
| ai.trendhaus/tiktok v1.0.1 | registro, nessun repo | Trendhaus | Trend, post, creator, commenti, suoni, hook, analisi video | Proprietario | [NV] | 2026-10-29 | Remoto | NUOVO |
| app.toptik/tiktok v1.0.0 | registro, nessun repo | Toptik | Video, creator, commenti, ricerca, trascrizioni | Proprietario | [NV] | 2026-09-18 | Remoto | NUOVO |
| ai.agentapigate Threads/Instagram Reels scraper v1.5.0 | registro, nessun repo | Agentapigate | Reels IG, profili pubblici (e altre piattaforme) | Proprietario | [NV] | 2026-11-20 | Remoto | NUOVO |
| 52choujiang instagram-insights v0.1.7 | registro, nessun repo | 52choujiang | Ricerca tag/utenti/post, commenti, speech-to-text su Reels | Proprietario | [NV] | 2026-10-11 | Remoto | NUOVO |
| HasData instagram v1.0.8 | github.com/HasData/instagram-mcp | HasData | Profili pubblici e feed di post per handle | Proprietario | [NV] | 2026-09-24 | Remoto | NUOVO |
| Creator stats (cheapxapi) v1.2.0 | registro | cheapxapi | Statistiche creator, follower, post recenti | Proprietario | [NV] | 2026-11-20 | Remoto | NUOVO |
| instapi instagram | registro | instapi | Ricerca post, media convertiti in testo | Proprietario | [NV] | 2026-10-01 | Remoto | NUOVO |
| InstaVision discovery v0.2.3 | github.com/afanasenkoa/instavision-mcp | afanasenkoa | Trova creator per nicchia, area, numero di follower | Proprietario | [NV] | 2026-10-16 | Remoto | NUOVO, utile per la scoperta (dossier 08) |
| ssave downloader v0.1.1 | github.com/ssavecc/ssave-mcp-server | ssavecc | Download TikTok, IG, YouTube, MP3 | Proprietario | [NV] | 2026-08-22 | Remoto | NUOVO, rischio diritti e ToS |
| civai.nova mobile API (bgpt) | registro | civai | Profili, post, commenti IG tramite replay API mobile | API non ufficiale | [NV] | 2026-11-02 | Remoto | NUOVO, **escluso**: ban |
| civai.nova web agent | registro | civai | Sessione web IG loggata | Libreria non ufficiale | [NV] | 2026-09-21 | Remoto | NUOVO, **escluso**: account |
| Breakreach instagram-mcp v0.1.1 | github.com/Breakreach/instagram-mcp | Breakreach | Solo il proprio account: post, Reels, insights | Graph API | Gratis [NV] | 2026-12-03 | Remoto | NUOVO, non per reel altrui |
| Insightful Pipe instagram | github.com/Insightful-Pipe/instagram-mcp-server | Insightful Pipe | Azioni sul proprio account | Graph API | [NV] | 2026-10-21 | Remoto | NUOVO, non utile |

### Server MCP: Skool
| Nome | Link | Chi lo fa | Cosa legge | Backend | Costo / free tier | Ultimo aggiornamento | Gira | Stato |
|---|---|---|---|---|---|---|---|---|
| dev.cotlet/skool v1.0.5 | github.com/cotletdev/skool-api-mcp-server | cotletdev | Membri, post, corsi, eventi, DM; anche scrittura | API non ufficiale di Skool (login) | Gratis [NV] | 2026-11-22 | Locale | NUOVO, **rischio ToS** e account |
| Skool hosted connectors | zapier.com/mcp/skool; viasocket.com/mcp/skool | Zapier; viaSocket | Dati della propria community [NV] | Proprietario | [NV] | n.d. | Remoto | NUOVO (non letti) |
| Skool community lead search (GeminiGeorge22; whthpnd) | registro | Terze parti | Ricerca community Skool per membri e prezzo | Proprietario | [NV] | 2026-11-23 / 2026-11-29 | Remoto | NUOVO, non serve (cerca community, non corsi) |

Skool non ha API pubblica: gli MCP sono tutti non ufficiali. Non usare l'account dell'utente né cookie.

### Server MCP: podcast
| Nome | Link | Chi lo fa | Cosa legge | Backend | Costo / free tier | Ultimo aggiornamento | Gira | Stato |
|---|---|---|---|---|---|---|---|---|
| Lenny Rachitsky podcast | github.com/la-rebelion/hapimcp | Terza parte | Trascrizioni di un solo podcast, senza login | Proprietario | Gratis [NV] | 2026-01-16 | Remoto | NUOVO |
| uListen podcast-search v2.0.0 | registro | uListen | Ricerca in trascrizioni e riassunti, con speaker e minuto | Proprietario | [NV] | 2026-11-11 | Remoto | NUOVO |
| OpenNash Podcasts v1.2.0 | registro | OpenNash | Ricerca in trascrizioni business e tech, sola lettura | Proprietario | Senza chiave [NV] | 2026-11-14 | Remoto | NUOVO |
| Petabloom podcasts v0.2.8 | registro | Petabloom | Episodi e trascrizioni | Proprietario | [NV] | 2026-08-11 | Remoto | NUOVO |
| PodcastsToText v2.2.0 | registro; podcaststotext.com | PodcastsToText | Trascrive podcast e YouTube, show notes, capitoli | Proprietario, login | Alcune funzioni a pagamento [NV] | 2026-10-03 | Remoto | NUOVO |
| Transistor MCP | support.transistor.fm | Transistor | Solo i propri podcast | Account Transistor | [NV] | n.d. | Remoto | NUOVO, non utile |
| Sonix | sonix.ai | Sonix | Solo la propria libreria, sola lettura | Proprietario | [NV] | n.d. | Remoto | NUOVO, non utile |

### Connettore Claude con trascrizioni, non social
- **Granola** (claude.com/connectors): note di riunioni, non social. Non utile.
- **Claude directory**: una ricerca "YouTube" ha restituito Windsor.ai, vidIQ e Zapier, ma le fonti non concordano [NV]. Nessuno di questi è di Google o YouTube.

## Dettagli
- **Come sono stati letti i dati.** La directory Claude è stata letta da claude.com/connectors e dalla documentazione. Il registro MCP è stato letto tramite registry.modelcontextprotocol.io/v0/servers?search=... (instagram, tiktok, youtube, skool, podcast). Il riassunto dello strumento di lettura è una parafrasi: le date `updatedAt` sono quelle del registro, ma descrizioni, tool e prezzi vanno letti nel repo o nella pagina del fornitore prima di usarli.
- **Limite dei registri.** Molti server del registro hanno solo il nome e nessun repository. Sono marcati come "registro, nessun repo".
- **Prezzi.** Quasi tutti i prezzi sono [NV]. Le uniche cifre citate da fonti diverse sono: TranscriptFetch 50 crediti gratis (01), Transcript Magic 1 credito per trascrizione (2 fonti), Supadata 1–2 crediti (01), Apify video transcript da 50 $ per 1.000 (snippet di un solo sito).
- **Non letti in questa sessione** (budget WebSearch esaurito): claude.com/marketplace, glama.ai, mcp.so, pulsemcp, smithery, lobehub, mcpservers.org, awesome-mcp-servers su GitHub.
- **Smithery.** Già nel dossier 01: proxy chiuso il 31 ottobre 2026 [V, da 01].

## Novità e tendenze
- Dicembre 2026: il registro MCP ufficiale è pieno di server "scraper" per social, quasi tutti di fornitori piccoli e a pagamento.
- Trascrizione YouTube: la chiave gratuita è diventata lo standard. I server senza chiave sono deprecati (zxl777 v1.0.0).
- Supadata e ScrapeCreators offrono MCP con più piattaforme, ma passano per un servizio a crediti.
- Meta non espone contenuti di terzi via MCP ufficiale. La lettura dei reel altrui resta fuori dalle API Meta [NV, policy non letta].

## Cosa consiglio
1. **Non cambiare la scelta del Worker** (Apify + Gemini, come nel dossier 01). Gli MCP servono per test in locale.
2. **Riserve da provare, in ordine:** Supadata (MCP ufficiale, 1–2 crediti per trascrizione); TranscriptFetch (50 crediti gratis); ScrapeCreators (più piattaforme, ma passa da Composio). Prima di usarne una, leggere il prezzo sulla pagina del fornitore.
3. **Per YouTube:** i server con chiave gratuita (zxl777 v1.3.0, datatoll v0.2.0) sono candidati per trascrizioni di canali di trainer. Vanno verificati su un canale pubblico.
4. **Escludere** i server con cookie, login o API mobile su Instagram e Skool (civai.nova, cotletdev/skool, ssave).
5. **Chiedere all'utente** se accetta un servizio a crediti. Nessun account è stato creato.

## Fonti
- https://claude.com/connectors (letto, 2026-12-04; circa 1.285 connettori, pagina con circa 30)
- https://claude.com/docs/connectors/directory.md (letto)
- https://claude.com/marketplace/connectors/tiktok-for-business (snippet)
- https://developers.facebook.com/documentation/mcp (snippet)
- https://developers.facebook.com/blog/post/2026/06/30/developer-tools-mcp/ (snippet)
- https://registry.modelcontextprotocol.io/v0/servers?search=instagram (letto, riassunto)
- https://registry.modelcontextprotocol.io/v0/servers?search=tiktok (letto, riassunto)
- https://registry.modelcontextprotocol.io/v0/servers?search=youtube (letto, riassunto)
- https://registry.modelcontextprotocol.io/v0/servers?search=skool (letto, riassunto)
- https://registry.modelcontextprotocol.io/v0/servers?search=podcast (letto, riassunto)
- https://supadata.ai/mcp; https://docs.supadata.ai/integrations/mcp.md (snippet)
- https://transcriptfetch.com/mcp; https://github.com/TranscriptFetch/youtube-tiktok-instagram-transcript-mcp (da 01 e snippet)
- https://transcriptmagic-web.pages.dev/mcp/; https://mcp.so/server/transcriptmagic/TranscriptMagic (snippet)
- https://virlo.ai/mcp; https://virlo.ai/gemini (snippet)
- https://scalekit.com/connectors/scrapecreators; https://composio.dev/toolkits/scrapecreators (snippet)
- https://docs.apify.com/integrations/mcp (snippet)
- https://apify.com/memo23/transcripts-mcp-server; https://apify.com/truefetch/instagram-video-transcript (snippet)
- https://mcpservers.org/servers/transcribeareel-com; https://mcpservers.org/servers/www-bulktranscript-app-ai-connector (snippet)
- https://github.com/zxl777/youtube-transcript-mcp; https://github.com/ByKite/datatoll-mcp; https://github.com/Supreme-Ventures-BV/youtubetotext-mcp (registro)
- https://github.com/cotletdev/skool-api-mcp-server (registro)
- https://github.com/la-rebelion/hapimcp (registro)
- https://github.com/afanasenkoa/instavision-mcp; https://github.com/HasData/instagram-mcp; https://github.com/Breakreach/instagram-mcp (registro)
- https://github.com/ssavecc/ssave-mcp-server (registro)
- https://github.com/objones25/remote-cloudflare-youtube-transcript-mcp-server (snippet)
