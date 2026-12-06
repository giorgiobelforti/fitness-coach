# MCP server, skill e integrazioni Claude/LLM con Instagram e TikTok – ricerca del 2026-12-04

> **Nota v4 (2026-12-04), dal brief del capo divisione:** oEmbed **non va usato nella pipeline**: i termini Meta lo limitano alla visualizzazione front-end. Le scelte aggiornate sono in `00-brief-capo-divisione.md`.


## Sintesi
1. Non esiste un MCP ufficiale di Anthropic, OpenAI o Google per leggere reel o TikTok di terzi. Tutto ciò che funziona passa da terze parti (scraper, API a pagamento, yt-dlp), perché le piattaforme non offrono accesso pubblico ai contenuti altrui.
2. I candidati più utili sono **TranscriptFetch** (MCP con trascrizione IG/TikTok, 50 crediti gratis al mese, MIT) e **Apify** (MCP ufficiale che espone gli attori Instagram/TikTok). Entrambi a consumo, senza abbonamento fisso.
3. Gli MCP self-hosted (media-mcp, yt-dlp-mcp, gli MCP basati su instagrapi) richiedono un PC o un IP residenziale: Instagram blocca gli IP dei datacenter, quindi da Cloudflare Worker o GitHub Actions non reggono. Vanno bene solo come strumenti di prova in locale.
4. Le skill e i plugin di Claude Code (es. `social-vision`, ~1k stelle) sono utili per capire come usare gli strumenti, ma non sostituiscono il Worker: il nostro sistema gira in automatico, senza una sessione Claude aperta.
5. Per il coach, la via più economica resta quella già scelta (Apify + Gemini nel Worker). Gli MCP servono a noi sviluppatori per testare a mano attori, trascrizioni e download prima di scrivere codice.

## Strumenti/fonti

| Strumento | Tipo | Stelle (GitHub) | Ultimo commit | Costo | Backend | IG | TikTok | Gira da Worker / Actions? | Stato |
|---|---|---|---|---|---|---|---|---|---|
| **TranscriptFetch** `TranscriptFetch/youtube-tiktok-instagram-transcript-mcp` | MCP (npx/Node 18+) | 7 (2 fork) | 2026-10-28 [V] (commit "0.3.0", vedi verifica) | Chiave API; 50 crediti/mese gratis; 1 credito per sottotitoli esistenti, +1 ogni 5 min di trascrizione AI; fallimenti non addebitati | API ospitata TranscriptFetch | sì (`get_transcript`) | sì | Il server MCP è locale (stdio); l'API è remota → probabile sì, se l'API HTTP è documentata [NV] | Attivo sulla pagina; 7 tool |
| **Seym0n/tiktok-mcp** | MCP (Node, TypeScript) | 210 sulla pagina (81–198 nelle directory) | [NV] (una lettura riporta 2026-08-19, incerta) | **A pagamento o freemium**: account TikNeuron + chiave MCP; piani da fonte terza (TrustMRR): Free 20 crediti, Pro 7,49 $/mese (500 crediti), Business 24 $/mese (1.800 crediti); prezzo sul sito TikNeuron [NV] | TikNeuron | no | sì (sottotitoli, dettagli post, ricerca) | Probabile sì, chiamando direttamente TikNeuron [NV] | Funziona come ricerca/sottotitoli; dipende da un fornitore terzo |
| **Apify MCP** (repo ora `apify/apify-mcp-server`, remoto `mcp.apify.com`) | MCP ufficiale | [NV] | release 2026-12-03 (v0.23.3) o 2026-08-19 (v0.15.0): fonti in conflitto | Piano Free con 5 $/mese di credito; consumo per attore | Apify | sì (`apify/instagram-scraper` o attori community) | sì (`clockworks/tiktok-scraper`) | Il MCP è per Claude; il Worker chiama già Apify via API (vedi sotto) → sì | Ufficiale; configurazione: connettore remoto o `npx` con `APIFY_TOKEN` |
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
| **social-vision** (plugin Claude Code; marketplace `ccplugins/awesome-claude-code-plugins`, sorgente di installazione `Shivang0/social-vision`) | Plugin/skill | ~1k (repo intero) [NV] | [NV] | Gratis, nessuna chiave o account dichiarati [V] | Locale: usa il motore di trascrizione del PC (motore non nominato nella pagina, probabile Whisper [NV]); nessuna chiave dichiarata; serve ffmpeg [V] | sì (link) | sì (link) | Plugin per Claude Code, non un servizio → no | Locale e senza account; da provare su un reel |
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
- **Meta oEmbed senza token** (dal 2026): il blog Meta è datato 2026-06-15 (dall'URL del post, confermato da più siti); la data 2026-05-15 del changelog è da scartare. Copre solo post pubblici singoli. Riconferma quanto già scritto in `social-instagram-tiktok.md`.
- **Smithery**: il proxy MCP e l'identità gestita sono stati chiusi il 31 ottobre 2026 [V]. Gli MCP che passavano da URL Smithery (run.tools, server.smithery.ai) non si connettono più: si usa solo l'URL ufficiale del fornitore, quando esiste. Il registro pubblico su smithery.ai resta online.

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
| Transcript Magic | 1 credito per chiamata riuscita [V, 2 fonti]; fallimenti non addebitati | piani a pagamento [NV] |
| Supadata (skill) | 1–2 crediti per trascrizione | come da `social-instagram-tiktok.md` |

## Novità e tendenze
- Il 2026 vede molti MCP per "leggere" TikTok e Instagram, ma pochi sono sostenibili: i più recenti dipendono da un fornitore a pagamento o da cookie.
- Le skill per Claude Code (`social-vision`, skill Supadata, skill reel-transcript) si moltiplicano: sono scritte come istruzioni per l'agente, quindi cambiano in fretta e non sono un servizio.
- Cresce la pubblicazione tramite API ufficiali (Graph API, TikTok Content Posting), che però non servono a noi: ci serve la lettura dei contenuti altrui.
- Meta ha aperto l'oEmbed senza token (metadati di post pubblici), utile per il titolo e l'autore senza costi.

## Cosa consiglio
1. **Non adottare nessun MCP come componente del sistema.** Il Worker fa il lavoro in automatico e non dipende da una sessione Claude. Continuare con Apify + Gemini (come da `social-instagram-tiktok.md`).
2. **Tenere TranscriptFetch come riserva** per trascrizioni quando l'attore non restituisce sottotitoli: 50 crediti gratis al mese [V]. L'ultimo commit è del 2026-10-28 [V]: il progetto è vivo. Resta da verificare l'API HTTP: la documentazione su transcriptfetch.com non era raggiungibile, quindi chiamarla dal Worker è ancora [NV].
3. **Usare l'MCP ufficiale di Apify in Claude Code** solo per sviluppo: per provare gli attori (`clockworks/tiktok-scraper`, `apify/instagram-scraper`) e i campi di output che il Worker deve leggere. Correzione: il server ospitato si configura con il parametro `tools=` (es. `https://mcp.apify.com?tools=apify/instagram-scraper`), non `actors=` (quello è solo di alcuni wrapper di terzi). Con gli attori serve comunque un token Apify.
4. **Evitare** gli MCP basati su instagrapi o cookie, e gli MCP self-hosted (media-mcp, yt-dlp-mcp) nel Worker o nelle Actions: IG blocca gli IP dei datacenter.
5. **Provare in locale** `social-vision` su un solo reel e confrontare la trascrizione con quella di Gemini su contenuti italiani. Il motore non è dichiarato nella pagina del plugin: va letto il codice in `scripts/` del repo `Shivang0/social-vision`. [NV]
6. **Chiarire con l'utente** se accetta il costo di TikNeuron (Seym0n) o Transcript Magic. Per ora non li propongo.

## Rete di questo ambiente (limiti della ricerca)
Non raggiungibili nell'ondata 2 (2026-12-04): `transcriptfetch.com`, `docs.apify.com`, `mcp.apify.com`, `apify.com`, `enterprisedna.co`, `docs.supadata.ai`. Già irraggiungibili nell'ondata 1: `smithery.ai`, `www.pulsemcp.com`. Per verificarli direttamente serve aggiungerli alla rete della sessione. Dove sono citati, i dati vengono da snippet di ricerca o da directory di terzi. Le ricerche sono state fatte con WebSearch e le pagine GitHub con WebFetch.

Le stelle sono quelle lette dalle pagine GitHub al 2026-12-04, salvo dove indicato come "listing" o "directory" (più basse o diverse). Gli ultimi commit non sono visibili sulle pagine lette e sono marcati [NV].

## Verifica ondata 2 (2026-12-04)

Limiti di questa verifica: il budget di ricerca web della sessione (200 per turno, condiviso tra agenti) era esaurito: 11 ricerche riuscite su 16 tentate. Altre pagine non si aprono (vedi sopra). Dove manca una fonte primaria, il dato resta [NV].

| Affermazione | Esito | Fonte | Nota |
|---|---|---|---|
| TranscriptFetch: ultimo commit (era [NV]) | confermata: 2026-10-28 | github.com/TranscriptFetch/.../commits/main | commit "0.3.0: the hosted server's seven tools, on the v2 API" |
| TranscriptFetch: 7 stelle, 2 fork, licenza MIT | confermata | pagina GitHub del repo | - |
| TranscriptFetch: 50 crediti/mese gratis, nessuna carta | confermata | README su GitHub | sito transcriptfetch.com non raggiungibile |
| TranscriptFetch: 1 credito per sottotitoli; 1 credito ogni 5 min di audio AI; fallimenti gratis | confermata, con precisazione | README; commit 0.2.8 del 2026-10-02 | la regola è "per ogni 5 minuti iniziati", non "+1 ogni 5 min" |
| TranscriptFetch: API HTTP documentata | ancora NV | snippet di terzi (base `transcriptfetch.com/api/v2/...`, endpoint `POST /api/v2/transcripts/video`) | docs non raggiungibili: ENOTFOUND |
| TranscriptFetch: 7 tool | confermata | commit 0.3.0 | - |
| TranscriptFetch: rilasci taggati | non confermati | pagina releases: "There aren't any releases here" | nessun tag pubblicato |
| Apify MCP: endpoint ospitato `mcp.apify.com` | confermata, con correzione | docs Apify (snippet) e README del repo | il parametro è `tools=`, non `actors=` (quello è di alcuni wrapper) |
| Apify MCP: serve token per gli attori | confermata | docs Apify (snippet) | senza token funzionano solo i tool di ricerca/documentazione |
| Apify: piano gratuito con 5 $/mese | ancora NV | - | apify.com e docs non raggiungibili |
| Apify MCP: ultima release | conflitto | pagina releases: v0.23.3 del 2026-12-03; snippet di ricerca: v0.15.0 del 2026-08-19; mirror changelog: 0.6.8 | repo rinominato `apify-mcp-server`; SSE dismesso dal 1 aprile 2026 (snippet) [NV] |
| Seym0n/tiktok-mcp: 210 stelle, MIT, 30 fork | confermata | pagina GitHub | - |
| Seym0n: serve account TikNeuron e chiave MCP | confermata | pagina GitHub | strumenti: `tiktok_get_subtitle`, `tiktok_get_post_details`, `tiktok_search` |
| Seym0n: prezzo TikNeuron | ancora NV | directory creati.ai: freemium, da 7,49 $/mese (terzo); Toolmage: tabella a 0 $ | contraddittorio; tikneuron.com/pricing non letto |
| Seym0n: ultimo commit | ancora NV | pagina commit | la lettura riporta "bump deps" del 2026-08-19, ma i messaggi degli altri commit sembrano di un altro repo: dato inaffidabile |
| Seym0n: recensioni o discussioni Reddit | nessuna trovata | ricerca | solo schede prodotto; Enterprise DNA non raggiungibile |
| Smithery: chiusura proxy e identità gestita | confermata: 31 ottobre 2026 | smithery.ai/future (snippet); blog stork.ai | chiusi anche API, Connect, Toolbox, CLI; resta il registro pubblico |
| social-vision: backend | parzialmente smentita | pagina del plugin su GitHub; claudemarketplaces | nessuna chiave, account o endpoint dichiarati; motore non nominato; sorgente `Shivang0/social-vision` |
| social-vision: ~1k stelle | ancora NV | - | - |
| Transcript Magic: 1 credito per chiamata riuscita | confermata | pagina vendor e directory (2 fonti) | fallimenti non addebitati; crediti gratis senza carta; saldo gratis; endpoint `mcp.transcriptmagic.com/mcp` con OAuth; podcast 10 crediti/ora audio |
| Transcript Magic: prezzi dei piani | ancora NV | - | - |
| Bulk Transcript: quota giornaliera gratuita | ancora NV | scheda mcpservers.org | numero non trovato; fino a 20 link per richiesta |
| Social MCP (tunde alao): solo Instagram, chiave AssemblyAI | ancora NV | una scheda | - |
| Meta oEmbed senza token: data | confermata: 2026-06-15 | blog developers.facebook.com (URL) + 4 siti | la data 2026-05-15 è da scartare; copre solo post pubblici singoli; la doc Instagram mostra ancora i token |
| Nuovi MCP/strumenti 2026 gratuiti | parziale | ricerca | trovati, ma nessuno gratuito e verificato come sostenibile. Nuovi candidati [NV]: Clipscript MCP (fino a 10 link, cache), socialdl-mcp (metadati, trascrizione, OCR), claude-video-vision (ffmpeg + Gemini/Whisper/OpenAI), attori Apify di trascrizione (fetchmint, seemuapps, social-fetch, amrameng, tictechid, linen_snack con Gemini) |
| Policy Graph API su reel altrui | ancora NV | - | ricerca non eseguita per esaurimento del budget |
| Claude Code GitHub Actions, Virlo, Castmagic, Gemini MCP | ancora NV | - | non verificati in questa ondata |

**Cosa cambia nel dossier (sintesi):** (1) TranscriptFetch ha un ultimo commit del 2026-10-28 ed è attivo. (2) Il parametro Apify è `tools=`, e il server ospitato richiede un token per gli attori. (3) Il plugin social-vision è locale, senza chiavi, e la sua sorgente è `Shivang0/social-vision`. (4) Le URL Smithery non funzionano più dal 31 ottobre 2026. (5) La data Meta corretta è 2026-06-15.

**Domande aperte rimaste:** API HTTP e prezzi di TranscriptFetch; piano gratuito di Apify; prezzo reale di TikNeuron; ultimo commit di Seym0n; motore di trascrizione di social-vision; policy Meta sui reel altrui; ripetere la ricerca quando il budget è disponibile.

## Verifica ondata 2-bis (2026-12-04)

- **TikNeuron (Seym0n/tiktok-mcp)**: serve un account TikNeuron e la chiave `TIKNEURON_MCP_API_KEY` (README GitHub, MIT). Prezzi da TrustMRR (terza parte), non dal sito del fornitore, che non era raggiungibile. Non confermato se l'MCP si paga a parte. Una directory segnala l'ultimo push 91 giorni prima dello snapshot (data NV). Esito: parziale.
- **social-vision**: il motore non è nominato nella pagina; il README dice che sceglie "il miglior motore per il tuo PC" e il topic è "whisper" (non confermato). Nessuna chiave richiesta. 1 stella. Per il motore serve leggere `scripts/`. Esito: ancora NV.
- Budget: 9 ricerche web (su 15), 4 pagine aperte. Domini bloccati: tikneuron.com, tiktok.com, eur-lex.europa.eu.

## Fonti
- https://github.com/TranscriptFetch/youtube-tiktok-instagram-transcript-mcp (letto; l'URL `TranscriptFetch/mcp-server` della ricerca dava risultati diversi)
- https://github.com/TranscriptFetch/youtube-tiktok-instagram-transcript-mcp/commits/main (ondata 2)
- https://github.com/TranscriptFetch/youtube-tiktok-instagram-transcript-mcp/releases (ondata 2)
- https://github.com/apify/apify-mcp-server/releases (ondata 2)
- https://github.com/Seym0n/tiktok-mcp/commits/main (ondata 2, lettura incerta)
- https://github.com/ccplugins/awesome-claude-code-plugins/tree/main/plugins/social-vision (ondata 2)
- https://smithery.ai/future (snippet, ondata 2)
- https://developers.facebook.com/blog/post/2026/06/15/tokenless-access-to-meta-oembed-apis/ (snippet, ondata 2)
- https://mcpservers.org/servers/transcriptfetch-mcp (snippet, ondata 2)
- https://creati.ai/ja/ai-tools/tikneuron/ (snippet, ondata 2)
- https://transcriptmagic-web.pages.dev/instagram-transcript-mcp/ (snippet, ondata 2)
- https://docs.apify.com/integrations/mcp (snippet, ondata 2)
- https://mcpservers.org/servers/transcriptfetch/mcp-server (solo risultato di ricerca)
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
- https://virlo.ai/gemini
- https://castmagic.io/tools/instagram-reels-transcription
- https://apify.com/linen_snack/instagram-videos-transcipt-subtitles-and-translate (scheda, non letta)
- https://mcpservers.org/servers/www-bulktranscript-app-ai-connector
- https://mcpservers.org/servers/transcribeareel-com
