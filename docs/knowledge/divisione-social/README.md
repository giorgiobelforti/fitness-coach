# Divisione Social – AI × Instagram/TikTok

Sotto-divisione del progetto dedicata **solo** a come far interagire l'AI con Instagram e TikTok. Creata il 2026-12-04.

## Organizzazione
- **Capo divisione**: agente `capo-divisione-social` (`.claude/agents/capo-divisione-social.md`). Coordina, verifica, sintetizza, decide cosa proporre per l'app.
- **Ricercatori**: agenti `ricercatore-social` (modello Haiku, economici), uno per tema, in parallelo.
- **Aggiornamento**: ogni settimana una sessione programmata controlla la `watchlist.md`, aggiorna i dossier e scrive in `changelog.md`.

## Indice dei dossier
| File | Tema |
|---|---|
| `00-brief-capo-divisione.md` | Brief strategico: stato dell'arte, classifica, raccomandazioni |
| `01-mcp-claude.md` | MCP server, skill e integrazioni Claude/LLM per IG e TikTok |
| `02-open-source.md` | Scraper/downloader open source (instaloader, yt-dlp, TikTok-Api, instagrapi, cobalt…) |
| `03-api-commerciali.md` | API e scraper a pagamento (Apify, ScrapeCreators, EnsembleData, RapidAPI, Bright Data…) |
| `04-api-ufficiali.md` | API ufficiali Meta e TikTok, oEmbed, policy |
| `05-trascrizione-video.md` | Sottotitoli, trascrizione, comprensione video con l'AI |
| `06-tutorial-casi.md` | Tutorial, video YouTube, blog, flussi n8n/Make, agenti con browser |
| `07-community-rischi.md` | Cosa dicono Reddit/HN/X: cosa si rompe, anti-bot, ban, legale |
| `08-scoperta-watchlist.md` | Trovare creator/contenuti migliori + fonti da monitorare |
| `09-permessi-e-limiti.md` | Cosa è stato negato (permessi, host, budget) e cosa serve per le prove dal vivo |
| `10-verifica-incrociata.md` | Secondo controllo indipendente delle affermazioni chiave (prezzi, free tier, limiti) |
| `11-business-discovery.md` | Business Discovery con profilo dedicato: requisiti, campi, limiti, procedura |
| `12-oembed-embed.md` | oEmbed e pagine embed di Instagram e TikTok |
| `13-endpoint-web-instagram.md` | Endpoint web pubblici di Instagram (graphql, web_profile_info) e test |
| `14-endpoint-web-tiktok.md` | Endpoint web TikTok, rehydration, sottotitoli, tikwm e altri servizi gratuiti |
| `15-rsshub-mirror-viewer.md` | RSSHub, frontend alternativi, mirror e viewer anonimi |
| `16-cloudflare-browser-ai.md` | Cloudflare Browser Run, Workers AI, Containers e free tier |
| `17-github-actions.md` | GitHub Actions come motore di download: limiti e rischi |
| `18-ip-residenziale-iphone-mac.md` | iPhone/Mac dell'utente come IP residenziale (Comandi Rapidi, a-Shell, launchd) |
| `19-crediti-gratuiti.md` | Crediti gratuiti dei fornitori a confronto |
| `20-strategie-ibride.md` | Combinazioni a costo 0 €, crosspost su YouTube |
| `21a-crosspost-youtube.md`, `21b-crosspost-youtube.md` | Reel ripubblicati come Shorts: metodo (misura bloccata dalla rete) |
| `22-creator-solo-instagram.md` | Creator dell'app senza YouTube: contenuto unico che si perderebbe |
| `23-nuovi-creator-internazionali.md` | Nuovi creator evidence-based forti su IG/TikTok |
| `24-nuovi-creator-italiani.md` | Creator italiani candidati (da verificare) |
| `25-windsor-ai-e-mcp-trascrizioni.md` | Windsor.ai (Instagram Public via Business Discovery già approvata) e MCP di trascrizione |
| `26-alternative-windsor.md` | Servizi simili a Windsor (Supermetrics, Coupler, Dataslayer, Make…) |
| `27-censimento-connettori-mcp.md` | Censimento connettori Claude e server MCP (IG, TikTok, YouTube, Skool, podcast) |
| `28-windows-piano-b.md` | Piano B sul PC Windows: yt-dlp, Utilità di pianificazione, PowerShell |
| `29-coach-youtube-internazionali.md` | Coach YouTube internazionali + ID canali verificati |
| `30-coach-youtube-italiani.md` | Coach YouTube italiani |
| `31-youtube-accesso-gratuito.md` | Vie gratuite per estrarre conoscenza da YouTube |
| `32-skool.md` | Skool: piattaforma, accesso, termini |
| `33-skool-community-fitness.md` | Community Skool di fitness, fisioterapia, nutrizione |
| `34-altre-piattaforme-coach.md` | Substack, Patreon, Circle, Kajabi, Discord, Telegram… |
| `35-podcast-coach.md` | Podcast dei coach, feed RSS, trascrizioni |
| `36-export-dati-personali.md` | Export GDPR di Instagram/TikTok/YouTube (salvati, preferiti) |
| `37-caccia-lacune.md` | Strumenti e app non ancora coperti (estensioni, bot, app iOS) |
| `38-browser-agentici.md` | Claude in Chrome, Comet, Atlas, Browser Use su IG/TikTok |
| `39-ai-native-piattaforme.md` | Meta AI, AI di TikTok, YouTube Ask, Gemini app |
| `40-nocode-moduli-pubblici.md` | Make "Watch public user posts", Zapier, n8n, Pipedream |
| `41-sottotitoli-nativi.md` | Sottotitoli automatici di TikTok e Instagram: campi e accesso |
| `42-flussi-lato-utente.md` | Flussi in cui l'utente passa i contenuti al coach |
| `43-fonti-nutrizione-ricette.md` | Fonti di nutrizione e ricette (EN, IT) |
| `44-facebook-threads.md` | Facebook Reels e Threads: accesso pubblico |
| `45-apify-attori-confronto.md` | Confronto attori Apify (prezzi, campi) |
| `46-pc-proxy-on-demand.md` | Il PC Windows come esecutore su richiesta (pull vs tunnel) |
| `47-alternative-gemini-video.md` | Alternative a Gemini; prove dal vivo di Gemma 4 vision e clef-flash |
| `48-cloudflare-media-transformations.md` | Fotogrammi e audio da URL con Cloudflare |
| `49-workers-ai-video.md` | Modelli Workers AI con input video; prova dal vivo di clef-omni |
| `50-fonti-pubbliche-marketer.md` | TikTok Creative Center, Meta Ad Library, Google Trends |
| `51-archivi-pubblici.md` | Common Crawl, Wayback, API di ricerca |
| `52-altre-piattaforme-video.md` | Rumble, Snapchat, Pinterest, Dailymotion, Lemon8… |
| `53-rumble-dailymotion.md` | Rumble e Dailymotion a fondo |
| `54-siti-ufficiali-creator.md` | Siti, blog e feed ufficiali dei creator seguiti |
| `55-profilo-dedicato-guida.md` | Guida al profilo Instagram dedicato (Make/Windsor) |
| `56-newsletter-coach.md` | Newsletter dei coach e lettura via email |
| `57-workers-ai-termini-limiti.md` | Workers AI: termini (niente addestramento sui dati), limiti, deprecazioni, prove Whisper su mp4 grandi |
| `58-gemini-a-pagamento-guida.md` | Gemini a pagamento dall'Italia: passi, costi, come mettere un tetto |
| `59-qualita-consigli-griglia.md` | Studi sulla qualità dei contenuti fitness e griglia per pesare i consigli |
| `60-proposta-watchlist.md` | Watchlist estesa (circa 90 fonti) |
| `61-revisione-brief-v3.md` | Revisione indipendente del brief v3 |
| `62-via-del-consenso.md` | Chiedere il permesso ai creator: licenze, modelli di email, opt-out TDM |
| `63-revisione-brief-v4.md` | Seconda revisione indipendente (dossier 25–62) |
| `64-verifica-brief-v5.md` | Verifica finale: punti delle revisioni risolti o no |
| `65-piano-test-utente.md` | Piano di test e decisioni per l'utente |
| `watchlist.md` | Fonti da controllare a ogni aggiornamento |
| `changelog.md` | Novità, settimana per settimana |

Conoscenza precedente: `../social-instagram-tiktok.md` (ricerca del 2026-12-03 e implementazione con Apify).
