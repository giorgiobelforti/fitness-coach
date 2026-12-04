# 37 - Caccia alle lacune (2026-12-04)

## Sintesi
- Cercate 15 query (budget pieno). Molte scoperte sono nuove rispetto all'indice: app iOS per reel (ReSerch, Simmr), estensioni Chrome con chiave propria, bot Telegram self-hosted, MCP YouTube, Skool Classroom Scraper, servizi "knowledge base per reel" (Recall, RecapIt).
- Nessun servizio ufficiale di Instagram o TikTok permette di esportare i contenuti salvati o di farli leggere a un'AI.
- Gemini e ChatGPT non leggono in modo affidabile un link Instagram/TikTok: serve scaricare o trascrivere prima. Un caso riportato di Gemini ha inventato una trascrizione di un reel [NV, caso singolo].
- Nessuna ricerca ha trovato un prodotto 2026 che costruisca un coach AI dai video di influencer. Il progetto AthleanX (repo GitHub, hobby) usa un RAG su ~1.500 video YouTube, non IG/TikTok.
- Limite di questa sessione: apps.apple.com, docs.recall.it, apify.com e chromewebstore.google.com non si risolvono dalla sessione (rete non consentita). Tutti i prezzi e i dettagli su questi siti sono [NV], presi solo dagli snippet di ricerca.

## Strumenti/fonti (ordinati per utilita per noi)

| # | Strumento | Cosa fa | Prezzo / free | Come accede | Utilita per noi | Stato |
|---|---|---|---|---|---|---|
| 1 | Apify actor trascrizione reel (es. "Instagram Reels Transcript Scraper (No Login)", "Social Media Video to Text", "Instagram AI Transcript Extractor") | Da un link IG/TikTok restituisce trascrizione (Whisper o sottotitoli) e a volte frame | A consumo: una scheda riporta circa 0,006 $ a reel, altre da 6 $ ogni 1.000 [NV] | API, nessun login dichiarato, nessun cookie dichiarato | Alta: nessun account nostro, costo basso, si integra con il Worker | Funziona per le schede [NV]; i reel privati falliscono |
| 2 | Chrome: "Reel Transcribe" | Trascrizione un clic sul reel, timestamp, copia o .txt | Richiede chiave OpenAI propria (paghi tu l'uso) [NV] | Estensione nel browser dell'utente (IP residenziale, sessione dell'utente) | Alta per prototipo: usa il browser dell'utente, costo basso | Non provato |
| 3 | Chrome: "Instagram Transcript Generator & 1-Click Copy" | Trascrizione o SRT con un clic | Dichiarato "free e illimitato" [NV] | Estensione; probabilmente solo reel con sottotitoli | Media: funziona solo se il reel ha caption | Non provato |
| 4 | Telegram bot self-hosted: FlyingFathead whisper-transcriber-telegram-bot | Bot Python: invii il link, Whisper trascrive (yt-dlp) | Gratis se il Whisper e locale; altrimenti chiave API | Self-host, cookie di login per IG spesso necessari | Media-alta: a costo 0 ma richiede un server (Mac o Worker non adatto) | Non verificato, data ultimo commit NV |
| 5 | Whisper STT Telegram Bot (Product Hunt) | Trascrive audio/video e link (YouTube, IG, ecc.), riassunti e Q&A | [NV] | Bot Telegram | Bassa-media: TikTok non confermato | Non verificato |
| 6 | Skool Classroom Scraper (Apify, scrapersdelight) | Scarica struttura lezioni, URL video, trascrizioni se presenti (Mux) | Circa 0,005 $ a lezione [NV] | Per corsi privati serve il cookie auth_token di un account membro | Media: utile per corsi Skool che il creator permette; rischio ToS e del diritto d'autore | Non verificato |
| 7 | YouTube MCP server (es. hancengiz/youtube-transcript-mcp, TranscriptAPI MCP) | Trascrizione YouTube dentro Claude Code via MCP | Open source gratis; versioni remote con crediti (50 gratis) o abbonamento [NV] | MCP locale (`claude mcp add`) o remoto | Alta per la parte YouTube (priorita 4 del progetto) | Non provato |
| 8 | Recall (recall.it) | Salva reel e TikTok come schede con tag e ricerca, domande sui contenuti salvati | Piano free/paid [NV] | App e estensione, solo post pubblici | Bassa: e un archivio personale, non un lettore per il coach | Dati da snippet |
| 9 | RecapIt, NoteMyReel, ReelNotes, ReelKnowledge | Knowledge base da reel con riassunti e tag | [NV], prodotti giovani | Link incollato | Bassa-media: idee, non strumenti per il coach | Dati da snippet |
| 10 | ReSerch (iOS 26.1+) | Trascrizione on-device da link TikTok/Reel/YouTube, esporta Markdown | [NV] | App iOS, on-device | Media: nessun server nostro, ma non sappiamo se gestisce IG | Non verificato (App Store bloccato) |
| 11 | Simmr / Pestle (iOS) | Reel in note o ricette, on-device (Pestle: TechCrunch 2024) | [NV] | Share sheet iOS | Bassa: pensati per ricette | Non verificato |
| 12 | Zapier "Transcript Downloader" MCP | Azioni: avvia download audio di reel e metadati da URL | Piano Zapier [NV] | MCP Zapier | Media: utile se gia usiamo Zapier, altrimenti costo | Non provato |
| 13 | Servizi web: VOMO, BibiGPT, Castmagic, Murf, VEED, Kapwing, Vocova, TranscriptAny | Link in, transcript e riassunto out | Free con limiti, a pagamento per file [NV] | Sito web, nessun login per alcuni | Media: fallback manuale, non automatizzabile senza login | Dati da snippet |
| 14 | Gemini / ChatGPT / Perplexity / Grok con link IG/TikTok | Nessuna conferma di lettura diretta del link | Gratis con limiti | Chat | Bassa come lettore diretto. Funziona solo con testo incollato | Caso riportato di invenzione (Gemini) [NV] |

## Dettagli

### Cosa non esiste (o non e stato trovato)
- Export ufficiale da Instagram o TikTok dei contenuti salvati verso Notion, Obsidian o AI: non trovato. Le soluzioni passano da scraper o da n8n con Apify (template n8n 5795 e altri).
- Scorciatoia iOS pronta per trascrivere un reel: non trovata. Ci sono idee con Apple Intelligence (iOS 26) per "reel to recipe", non verificate.
- Raycast: nessuna estensione per trascrizione di reel. Raycast e solo macOS.
- Perplexity: i risultati riguardano la generazione di video su X, non la lettura di link.

### Accesso per tipo
- Estensione Chrome: usa il browser dell'utente, quindi il suo IP e la sua sessione. Rischio ToS. Non usare l'account principale.
- Apify / API a consumo: nessun account dell'utente se il reel e pubblico. Costo per uso.
- Self-host (Telegram, yt-dlp): serve un server o un Mac, cookie per IG.
- Skool: richiede cookie di un account membro. Solo per corsi di cui si ha diritto d'uso. Non usare per materiale di altri senza permesso.

### Rischi
- ToS di Instagram, TikTok e Skool vietano in genere lo scraping. Vale per tutte le voci sopra.
- Le trascrizioni di contenuti protetti non vanno nel repo pubblico (regola del progetto).

## Novita e tendenze
- 2026: molte app "reel to notes" e knowledge base nascono, quasi tutte su link incollato e su trascrizione con Whisper.
- Trend: on-device su iOS (ReSerch, Simmr) per evitare server propri [NV].
- Trend: MCP per YouTube e Zapier MCP, cioe agenti che chiamano i trascrittori come strumenti.

## Cosa consiglio
1. Provare il punto 1 (Apify trascrizione reel) su 3 reel pubblici di creator permessi, misurando costo reale e successi/fallimenti. Gia coperto in parte da 03 e 05: aggiornare li, non duplicare.
2. Aggiungere il punto 7 (YouTube MCP) a `05-trascrizione-video.md` per la parte YouTube.
3. Verificare con l'utente: apps.apple.com, docs.recall.it, apify.com, chromewebstore.google.com vanno abilitati in rete per completare la verifica di ReSerch, Recall, Skool e Reel Transcribe.
4. Non usare Gemini/ChatGPT con link diretto: scaricare o trascrivere prima e incollare il testo (verificato solo come pratica consigliata dalle fonti).
5. Scartare per il progetto: Recall, RecapIt, Simmr, Pestle (non servono a far leggere all'AI).

## Domande aperte
- ReSerch copre Instagram? Quanto costa? (NV, App Store non raggiungibile.)
- Skool: il creator permette l'esportazione? Il ToS lo vieta? (NV.)
- Prezzi reali di Apify per reel: serve pagina Apify raggiungibile. (NV.)

## Fonti (URL dai risultati di ricerca, non aperti)
- https://apps.apple.com/app/id6762029537 (ReSerch)
- https://apps.apple.com/us/app/id6762759173 (Simmr)
- https://techcrunch.com/2024/07/08/pestles-app-can-now-save-recipes-from-reels-using-on-device-ai
- https://vomo.ai/tools/transcribe-instagram-reels-to-text
- https://bibigpt.co/features/instagram-video-to-text
- https://castmagic.io/tools/instagram-reels-transcription
- https://docs.recall.it/use-cases/content-type/social/instagram
- https://docs.recall.it/use-cases/content-type/social/tiktok
- https://n8n.io/workflows/5795-find-top-performing-instagram-reels-and-save-insights-to-notion-with-gemini-and-apify/
- https://chromewebstore.google.com/detail/dgcojnjcefoaomelpnnnakjfpeddfeem (Reel Transcribe)
- https://chromewebstore.google.com/detail/ieehemjfcmoilmollhjkdofgbklfgohc (Instagram Transcript Generator/Extractor)
- https://chromewebstore.google.com/detail/ljcppajpegilafaojmikmhmkconjicpb (Instagram Transcript Generator & 1-Click Copy)
- https://www.neoteo.com/en/google-gemini-reportedly-invented-a-transcript-for-an-instagram-reel
- https://apify.com/linen_snack/instagram-reel-transcript-using-gemini
- https://apify.com/makework36/instagram-reels-transcript-scraper
- https://apify.com/aemon/video-to-text-for-ai
- https://apify.com/tictechid/anoxvanzi-Transcriber
- https://apify.com/scrapersdelight/skool-classroom-scraper
- https://apify.com/sian.agency/instagram-ai-transcript-extractor
- https://github.com/FlyingFathead/whisper-transcriber-telegram-bot/
- https://github.com/hancengiz/youtube-transcript-mcp
- https://zapier.com/mcp/transcript-downloader
- https://www.raycast.com/store/transcript
- https://www.producthunt.com/p/transcribevideo-ai
- https://www.producthunt.com/products/recapit-ai-video-insights
- https://www.recall.it/second-brain
- https://www.geeky-gadgets.com/apple-notes-shortcuts-workflow/
- https://www.producthunt.com/products/whisper-stt-telegram-bot/launches
- https://www.tomsguide.com/how-to-use-google-gemini-to-summarize-a-youtube-video
- https://mcpservers.org/servers/youtube-transcript-ai-mcp
