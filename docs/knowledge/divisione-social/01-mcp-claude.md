# MCP server, skill e integrazioni Claude/LLM con Instagram e TikTok – ricerca del 2026-12-04

## Sintesi
1. Non esiste un MCP ufficiale di Anthropic, OpenAI o Google per leggere reel o TikTok di terzi. Tutto ciò che funziona passa da terze parti (scraper, API a pagamento, yt-dlp), perché le piattaforme non offrono accesso pubblico ai contenuti altrui.
2. I candidati più utili sono **TranscriptFetch** (MCP con trascrizione IG/TikTok, 50 crediti gratis al mese, MIT) e **Apify** (MCP ufficiale che espone gli attori Instagram/TikTok). Entrambi a consumo, senza abbonamento fisso.
3. Gli MCP self-hosted (media-mcp, yt-dlp-mcp, gli MCP basati su instagrapi) richiedono un PC o un IP residenziale: Instagram blocca gli IP dei datacenter, quindi da Cloudflare Worker o GitHub Actions non reggono. Vanno bene solo come strumenti di prova in locale.
4. Le skill e i plugin di Claude Code (es. `social-vision`, ~1k stelle) sono utili per capire come usare gli strumenti, ma non sostituiscono il Worker: il nostro sistema gira in automatico, senza una sessione Claude aperta.
5. Per il coach, la via più economica resta quella già scelta (Apify + Gemini nel Worker). Gli MCP servono a noi sviluppatori per testare a mano attori, trascrizioni e download prima di scrivere codice.

## Strumenti/fonti

| Strumento | Tipo | Stelle (GitHub) | Ultimo commit | Costo | Backend | IG | TikTok | Gira da Worker / Actions? | Stato |
|---|---|---|---|---|---|---|---|---|---|
| **TranscriptFetch** `TranscriptFetch/youtube-tiktok-instagram-transcript-mcp` | MCP (npx/Node 18+) | 7 (2 fork) | [NV] (non visibile) | Chiave API; 50 crediti/mese gratis; 1 credito per sottotitoli esistenti, +1 ogni 5 min di trascrizione AI; fallimenti non addebitati | API ospitata TranscriptFetch | sì (`get_transcript`) | sì | Il server MCP è locale (stdio); l'API è remota → probabile sì, se l'API HTTP è documentata [NV] | Attivo sulla pagina; 7 tool |
| **Seym0n/tiktok-mcp** | MCP (Node, TypeScript) | 210 sulla pagina (81–198 nelle directory) | [NV] | **A pagamento**: account TikNeuron + chiave MCP; prezzo non dichiarato | TikNeuron | no | sì (sottotitoli, dettagli post, ricerca) | Probabile sì, chiamando direttamente TikNeuron [NV] | Funziona come ricerca/sottotitoli; dipende da un fornitore terzo |
| **Apify MCP** (`apify/actors-mcp-server`, remoto `mcp.apify.com`) | MCP ufficiale | [NV] | [NV] | Piano Free con 5 $/mese di credito; consumo per attore | Apify | sì (`apify/instagram-scraper` o attori community) | sì (`clockworks/tiktok-scraper`) | Il MCP è per Claude; il Worker chiama già Apify via API (vedi sotto) → sì | Ufficiale; configurazione: connettore remoto o `npx` con `APIFY_TOKEN` |
| **Apify TikTok MCP** (`apify.com/mcp/tiktok-mcp-server`) | MCP wrapper su attore | — | — | "5 $/mese + consumo" secondo una scheda [NV] | Apify | no | sì (hashtag, profili, video, musica) | sì | Pagina Apify non raggiungibile da questo ambiente |
| **Transcript Magic** (`mcp.transcriptmagic.com`) | MCP hosted, login OAuth | — | — | 1 credito per chiamata; prezzi non verificati | Servizio proprietario | sì (`transcribe_instagram`, solo post pubblici) | sì (per la scheda) | sì (servizio remoto) | Host non raggiungibile da qui; non verificato |
| **Bulk Transcript** (`bulktranscript.app`) | MCP hosted | — | — | [NV] | Servizio proprietario | sì (fino a 20 link per richiesta) | sì | sì | Solo scheda vendor |
| **Social MCP** (tunde alao) | MCP | — | — | Richiede chiave AssemblyAI | AssemblyAI | sì | no | sì | Scheda lobehub; poco documentato |
| **media-mcp** `woosal1337/media-mcp` | MCP self-hosted | 8 | [NV] | Gratis, ma serve un'istanza Cobalt propria | Whisper locale, ffmpeg, yt-dlp, Cobalt; TwitterAPI.io (per X) | sì (post, reel, carousel via Cobalt) | no ("pianificato") | **No**: Whisper e ffmpeg locali; Cobalt e IG bloccano IP datacenter | Ottimo come riferimento di codice, non come servizio |
| **kevinwatt/yt-dlp-mcp** `@kevinwatt/yt-dlp-mcp` | MCP (npm) | 319 | [NV] | Gratis | yt-dlp (richiede Node 20 e yt-dlp nel PATH) | non dichiarato (yt-dlp supporta IG con cookie) | non dichiarato | **No** dal Worker; da PC di casa con cookie di un account secondario → rischio ban | 10 tool (`download_transcript`, `download_video`, `get_video_metadata`…) |
| **instagram-personal-mcp** / instagrapi-MCP (AleemHaider, Arvind, eyaltoledano) | MCP su instagrapi | [NV] | [NV] | Gratis | instagrapi (API privata) | sì, con login | no | **No** | Rischio alto: login, rate limit, possibile disattivazione account |
| **drashrafsaiyed-cyber/instagram-mcp** | MCP ufficiale Graph API (Instagram Login) | 2 (6 fork) | [NV] | Gratis; serve account Business/Creator e app Meta | Graph API v21 | solo il proprio account | no | sì (API ufficiale) | Utile per pubblicare o leggere i propri post, **non** per i reel altrui |
| **sskghub/instagram-analytics-mcp** | MCP analytics | 0 | [NV] | Gratis; account professionale | Graph API + ffprobe | solo il proprio account | no | sì | Non rilevante per noi |
| **instamcp** (PyPI), **luminarylane/instagram-mcp-server** (npm), **Smithery maxbeech/instagram-mcp** | MCP vari | [NV] | [NV] | Gratis (Graph API) o incerto | Graph API | solo account propri | no | sì | Pubblicazione/analisi, non lettura di reel altrui |
| **social-vision** (plugin Claude Code, repo `ccplugins/awesome-claude-code-plugins`) | Plugin/skill | ~1k (repo intero) | [NV] | Gratis (nessun servizio dichiarato) | non dichiarato; trascrive audio e legge testo a schermo | sì (link) | sì (link) | Plugin per Claude Code, non un servizio → no | Da provare in locale; backend da verificare |
| **supadata** skill (`vm0-ai/vm0-skills`) | Skill Claude Code | ~52 (listing) | [NV] | Supadata: 1 credito per trascrizione esistente, 2 al minuto se generata (dalla ricerca del 2026-12-03) | Supadata API | sì | sì | sì (API) | Valida alternativa al nostro Apify |
| **Dwarves reel-transcript skill** (`dwarvesf`) | Skill Claude Code | [NV] | [NV] | Supadata + Whisper locale | Supadata; Whisper | sì (yt-dlp dà 403 da datacenter) | sì | Solo con il Supadata | Documenta il blocco 403 di IG |
| **OpenClaw instagram-reels** / **antoinedc Instagram Reels** (ClawHub) | Skill | [NV] | [NV] | yt-dlp + Whisper locale; Groq per la trascrizione | Groq (free con limiti) | sì | no | no (yt-dlp da datacenter) | Il revisore segnala che l'audio esce dal PC e che si possono usare cookie IG |
| **Azioni ufficiali Claude Code** (GitHub Actions) | Integrazione | — | — | Minuti Actions + API Claude | Anthropic | — | — | Esegue il passo Claude; lo scraping va delegato a un servizio | Ufficiale, documentata |
| **Gemini con MCP di terzi** (Virlo, MCP per Gemini CLI) | MCP | — | — | A pagamento (non verificato) | Virlo | parziale | sì (trascrizione e script) | sì | Solo scheda vendor |
| **ChatGPT**: Apify "Instagram Reels → Whisper" (attore con API OpenAI Whisper); Castmagic | Attore/SaaS | — | — | Pay-per-use (es. 0,025 $/min segnalato) [NV] | Whisper/OpenAI | sì | no | sì | Nessuna integrazione nativa in ChatGPT |

## Dettagli

### Servizi con MCP e trascrizione (i più utili)
- **TranscriptFetch**: il server MCP è MIT, gira in locale via stdio e chiama l'API ospitata con la tua chiave. Ha un tool `get_transcript` che accetta YouTube, TikTok, Instagram o un URL diretto, con fallback di trascrizione AI. Il conteggio dei crediti è trasparente e i fallimenti non si pagano. Il limite è la scarsa popolarità (7 stelle): il rischio è che il servizio sparisca. Il valore per noi: è una riserva economica per la trascrizione quando Apify non restituisce sottotitoli.
- **Apify**: l'MCP ufficiale permette a Claude di lanciare gli attori Instagram e TikTok che già usiamo, con `maxTotalChargeUsd`. È utile per provare a mano un attore prima di scrivere codice. Dal Worker non serve: lo chiamiamo già via API.
- **Seym0n/tiktok-mcp**: la popolarità maggiore (210 stelle sulla pagina) e licenza MIT, ma richiede un abbonamento TikNeuron di cui non è dichiarato il prezzo. Non lo adotterei senza il prezzo.

### Scraper e downloader locali (da non usare sul Worker)
- **media-mcp**: l'unico con trascrizione Whisper locale e Cobalt per Instagram, ma richiede un'istanza Cobalt propria e non supporta TikTok.
- **kevinwatt/yt-dlp-mcp**: la più popolare (319 stelle), ma la pagina non cita TikTok o Instagram. yt-dlp li supporta, però gli extractor si rompono spesso e Instagram chiede cookie.
- Gli MCP basati su **instagrapi** (API privata) usano un login reale: per il principio del progetto (mai l'account principale; un secondo account solo se l'utente lo accetta) sono esclusi.

### API e servizi pubblici
- **Meta oEmbed senza token** (dal 2026): il blog Meta del 2026-06-15 lo annuncia; il changelog Instagram riporta il 2026-05-15 (date discordanti). Copre solo post pubblici singoli. Riconferma quanto già scritto in `social-instagram-tiktok.md`.
- **Smithery**: un banner sulla pagina dice che il proxy MCP e l'identità gestita sono stati chiusi il 31 ottobre [NV]. Gli MCP Smithery vanno verificati prima dell'uso.

### Claude Code e GitHub Actions
- L'azione ufficiale di Claude Code esegue l'agente su un repository, reagisce a `@claude` e può girare su cron. Il cron lavora in UTC.
- I runner di GitHub Actions usano IP di datacenter: Instagram e YouTube li bloccano (vedi `README.md` della knowledge base). Quindi Actions può fare il passo di analisi con Claude, non lo scraping.
- Le "routine" di Claude Code (`/schedule`) sono un'alternativa senza YAML.

### ChatGPT e Gemini
- Nessuna integrazione nativa per Instagram o TikTok in ChatGPT o Gemini, né per trascrizione né per lettura di profili. L'estensione Gemini ufficiale copre solo YouTube.
- Le uniche strade sono MCP o attori di terze parti usati da Gemini CLI o da ChatGPT tramite API o Zapier.

### Costi (solo per gli strumenti citati)
| Strumento | Costo stimato | Note |
|---|---|---|
| TranscriptFetch | 0 fino a 50 crediti/mese; poi a consumo | crediti per trascrizione AI, 1 ogni 5 min |
| Seym0n/tiktok-mcp | sconosciuto | TikNeuron, prezzo non dichiarato |
| Apify MCP | 0 entro 5 $/mese di credito; poi a consumo | come da `social-instagram-tiktok.md` |
| Transcript Magic | 1 credito per chiamata [NV] | non verificato |
| Supadata (skill) | 1–2 crediti per trascrizione | come da `social-instagram-tiktok.md` |

## Novità e tendenze
- Il 2026 vede molti MCP per "leggere" TikTok e Instagram, ma pochi sono sostenibili: i più recenti dipendono da un fornitore a pagamento o da cookie.
- Le skill per Claude Code (`social-vision`, skill Supadata, skill reel-transcript) si moltiplicano: sono scritte come istruzioni per l'agente, quindi cambiano in fretta e non sono un servizio.
- Cresce la pubblicazione tramite API ufficiali (Graph API, TikTok Content Posting), che però non servono a noi: ci serve la lettura dei contenuti altrui.
- Meta ha aperto l'oEmbed senza token (metadati di post pubblici), utile per il titolo e l'autore senza costi.

## Cosa consiglio
1. **Non adottare nessun MCP come componente del sistema.** Il Worker fa il lavoro in automatico e non dipende da una sessione Claude. Continuare con Apify + Gemini (come da `social-instagram-tiktok.md`).
2. **Tenere TranscriptFetch come riserva** per trascrizioni quando l'attore non restituisce sottotitoli: 50 crediti gratis al mese. Verificare prima la data dell'ultimo commit e l'API HTTP documentata, per poterla chiamare dal Worker.
3. **Usare l'MCP ufficiale di Apify in Claude Code** solo per sviluppo: per provare gli attori (`clockworks/tiktok-scraper`, `apify/instagram-scraper`) e i campi di output che il Worker deve leggere.
4. **Evitare** gli MCP basati su instagrapi o cookie, e gli MCP self-hosted (media-mcp, yt-dlp-mcp) nel Worker o nelle Actions: IG blocca gli IP dei datacenter.
5. **Provare in locale** `social-vision` su un solo reel per capire quale backend usa e se la trascrizione è migliore di Gemini su contenuti italiani. [NV]
6. **Chiarire con l'utente** se accetta il costo di TikNeuron (Seym0n) o Transcript Magic. Per ora non li propongo.

## Rete di questo ambiente (limiti della ricerca)
Non raggiungibili da questo ambiente: `apify.com`, `smithery.ai`, `www.pulsemcp.com`, `mcp.transcriptmagic.com`. Per verificare le loro pagine serve aggiungerli alla rete della sessione. Non ho ritentato. Le ricerche sono state fatte con WebSearch e le pagine GitHub con WebFetch.

Le stelle sono quelle lette dalle pagine GitHub al 2026-12-04, salvo dove indicato come "listing" o "directory" (più basse o diverse). Gli ultimi commit non sono visibili sulle pagine lette e sono marcati [NV].

## Fonti
- https://github.com/TranscriptFetch/youtube-tiktok-instagram-transcript-mcp (letto come `TranscriptFetch/mcp-server`, redirect alla pagina del repo)
- https://mcpservers.org/servers/transcriptfetch/mcp-server
- https://github.com/seym0n/tiktok-mcp
- https://glama.ai/mcp/servers/@Seym0n/tiktok-mcp
- https://github.com/drashrafsaiyed-cyber/instagram-mcp
- https://github.com/sskghub/instagram-analytics-mcp
- https://github.com/woosal1337/media-mcp
- https://github.com/kevinwatt/yt-dlp-mcp
- https://apify.com/mcp/tiktok-mcp-server (non raggiunto)
- https://docs.apify.com/integrations/mcp
- https://github.com/apify/apify-mcp-server
- https://skillsmp.com/skills/dwarvesf-claude-skills-skills-reel-transcript-skill-md
- https://skills.sh/openclaw/skills/instagram-reels
- https://clawhub.ai/antoinedc/instagram-reels/security/clawscan
- https://claudemarketplaces.com/plugins/ccplugins-awesome-claude-code-plugins/social-vision
- https://github.com/ccplugins/awesome-claude-code-plugins
- https://claudemarketplaces.com/mcp/com.transcriptmagic/transcript-magic
- https://claudemarketplaces.com/skills/postplusai/postplus-skills/video-transcription
- https://lobehub.com/en/mcp/tunde-alao-social-mcp
- https://www.gumloop.com/mcp/instagram
- https://developers.facebook.com/blog/post/2026/06/15/tokenless-access-to-meta-oembed-apis/
- https://developers.facebook.com/docs/instagram/oembed
- https://code.claude.com/docs/en/github-actions
- https://code.claude.com/docs/en/web-scheduled-tasks
- https://addons.mozilla.org/firefox/addon/gemini-tools/ (non usato, solo per verificare l'assenza di estensioni TikTok)
- https://virlo.ai/gemini
- https://castmagic.io/tools/instagram-reels-transcription
- https://apify.com/linen_snack/instagram-videos-transcipt-subtitles-and-translate (scheda, non letta)
- https://mcpservers.org/servers/www-bulktranscript-app-ai-connector
- https://mcpservers.org/servers/transcribeareel-com
