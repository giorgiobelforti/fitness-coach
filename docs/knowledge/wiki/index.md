---
tipo: operativo
aggiornato: 2026-12-10
fonti: []
stato: attuale
---
# Indice della wiki

Catalogo di tutte le pagine (generato da `tools/genera_indice.py`). Si legge **per primo**. Regole in [../CLAUDE.md](../CLAUDE.md); registro in [log.md](log.md); sintesi generale in [panoramica.md](panoramica.md).

## Pagine operative e di sintesi (7)

| Pagina | Sintesi | Stato |
|---|---|---|
| [Costi mensili](costi.md) | Con la deduplica YouTube l'uso di Apify stimato scende a ≈0,6–1 $/mese, dentro i 5 $ gratuiti. Dettagli in `divisione-social/00-brief-capo-divisione.md`. | attuale |
| [Creator scelti per la Biblioteca – 2026-12-03](creator.md) | Criteri: basati sulle evidenze, credenziali vere (PhD, fisioterapista/DPT, dietista RD, nutrizionista), attivi nel 2025-26, tanti contenuti pratici, niente… | attuale |
| [Watchlist – Divisione Social](fonti-da-monitorare.md) | Aggiornata il 2026-12-04 (correzioni dell'ondata 2). Controllo settimanale: per ogni voce guardare solo le novità dall'ultimo controllo e annotarle in… | attuale |
| [Note di passaggio – Divisione Social e base di conoscenza](handoff-divisione-social.md) | Per chi riprende il lavoro (una nuova sessione, il capo divisione, la sessione principale). Sessione di origine: **"SOCIAL NETWORK EXPERT"**… | attuale |
| [Registro (log)](log.md) | Registro cronologico, **solo in aggiunta**: ogni voce nuova va in fondo. Formato: `## [AAAA-MM-GG] tipo / titolo`, con tipo = ingest, query, lint o… | attuale |
| [Panoramica](panoramica.md) | Lo stato delle cose in una pagina. Dettagli nelle pagine collegate; elenco completo in index.md. | attuale |
| [Roadmap – 2026-12-03](roadmap.md) | 1. Worker: tabella fonti (creator seguiti) + coda contenuti + archivio consigli distillati (D1 o SQLite del Durable Object). | attuale |

## Analisi e decisioni (12)

| Pagina | Sintesi | Stato |
|---|---|---|
| [Allenamento: regole del coach (responsabile allenamento)](analisi/allenamento.md) | Queste sono le regole di riferimento per tutti i piani di allenamento dell'app: il primo avvio, il piano generato dal server e le modifiche del coach. | attuale |
| [Strategia di business](analisi/business.md) | Proposta (in attesa della decisione dell'utente): posizionamento **"settimana pronta"** per il Regno Unito, cioè allenamento, pasti e spesa in un unico… | da-verificare |
| [Classifica delle strade di accesso (stato al 2026-12-06)](analisi/classifica-strade-accesso.md) | Il piano A è **YouTube (Data API) + Gemini a pagamento** per i creator attivi, e **Apify Free** per Instagram e TikTok. Il tetto per run è già in codice… | attuale |
| [Contraddizioni aperte (lint del 2026-12-06)](analisi/contraddizioni-aperte.md) | Raccolta dei punti in cui le fonti non concordano, emersi durante la compilazione della wiki. Si chiude un punto quando una fonte nuova o una prova lo… | attuale |
| [Design dell'app: principi, benchmark e stato (2026-12-06)](analisi/design.md) | Voto design attuale **3/10**; obiettivo 9/10 il 20/12/2026. Audit completo, flussi ridisegnati, design system e backlog D1–D25 in… | attuale |
| [Nutrizione e spesa: regole del nutrizionista (2026-12-06)](analisi/nutrizione.md) | Regole brevi e verificabili per calorie, macro, vincoli, pasti e lista della spesa, pensate per la "settimana pronta" nel Regno Unito (Tesco, Waitrose). | attuale |
| [Piano di test per l'utente (aggiornato al 2026-12-06)](analisi/piano-test-utente.md) | La Fase 1 ha un passo già chiuso (Gemini) e due aperti (token Apify, permessi per le prove dal vivo). | attuale |
| [Primo avvio e piano personalizzato (S9, 2026-12-06)](analisi/primo-avvio.md) | Codice: `src/onboarding/`, `src/views/Onboarding.tsx`, `worker/src/onboarding.ts`. | attuale |
| [Prompt Gemini per trainer (9/12/2026)](analisi/prompt-gemini-trainer.md) | Uno per chat; risposta salvata nel Google Doc "Coach – <trainer>" nella cartella Drive "Coach trainer". Trascrizioni integrali solo in Drive o nel repo… | attuale |
| [Proposte di modifica all'app (Worker)](analisi/proposte-app.md) | Il Worker oggi fa già: Apify con tetto per run (`maxTotalChargeUsd`, 0,5 $ in `libraryStore.ts`), Gemini con modello scelto da `chooseFlashModel`… | attuale |
| [Strategia social – AI × Instagram/TikTok (ex brief del capo divisione, v5)](analisi/strategia-social.md) | Aggiornato il **2026-12-04**, v2. Lavoro svolto: | attuale |
| [Strategia video AI: l'utente che esegue ogni esercizio (2026-12-06)](analisi/strategia-video-ai.md) | Obiettivo: per ognuno dei 77 esercizi di `NANO_SPECS`, un video di 4–8 s in cui l'utente fa **una** ripetizione perfetta, riprodotto in loop. Tutto… | attuale |

## Entità (strumenti, servizi, piattaforme) (26)

| Pagina | Sintesi | Stato |
|---|---|---|
| [Apify](entita/apify.md) | Apify è una piattaforma di scraping con "attori" (programmi già pronti). La ricerca la considera il canale video più solido per Instagram e TikTok, perché è… | da-verificare |
| [Browser agentici](entita/browser-agentici.md) | Browser o estensioni con un'AI che apre pagine e legge testo al posto dell'utente. Esempi: Claude in Chrome, Comet, ChatGPT Atlas, Opera Neon, Copilot… | da-verificare |
| [Claude (Anthropic)](entita/claude.md) | Il coach dell'app è Claude. Il Worker lo chiama con la **chiave API** dell'utente: l'abbonamento (Pro, Max) non serve per il coach dentro l'app. | da-verificare |
| [Cloudflare Browser Run (ex Browser Rendering)](entita/cloudflare-browser-run.md) | Browser headless di Cloudflare, chiamabile dal Worker o via REST. Si chiamava Browser Rendering; ora **Browser Run**. | attuale |
| [Cloudflare Media Transformations](entita/cloudflare-media-transformations.md) | Servizio Cloudflare che estrae da un video remoto (mp4) un **fotogramma**, uno **spritesheet** o l'**audio**, dando solo un URL. Servirebbe per dare… | da-verificare |
| [cobalt](entita/cobalt.md) | Server open source (imputnet/cobalt, licenza AGPL-3.0) che scarica video e audio da molti siti, con una API HTTP semplice. | da-verificare |
| [Comando Rapido iOS](entita/comando-rapido-ios.md) | La scorciatoia "Coach" sull'iPhone riceve il link di un reel dal menu Condividi e lo invia al Worker con un POST JSON (`url`, `didascalia`, `immagine`,… | da-verificare |
| [Facebook (Reel di Pagina) e Threads](entita/facebook-threads.md) | Facebook non offre una via aperta per scaricare i reel di terzi. Leggere le Pagine altrui richiede PPCA, App Review e Business Verification, e non è… | da-verificare |
| [Gemini (Google, API)](entita/gemini.md) | Gemini legge un video YouTube (o un mp4 caricato) in una sola chiamata: audio, fotogrammi e testo a schermo. È il motore di analisi video oggi in uso nel… | da-verificare |
| [GitHub Actions](entita/github-actions.md) | Servizio di GitHub che esegue workflow su macchine virtuali, con un cron integrato. Il repo ha già `.github/workflows/deploy.yml` per il deploy. | attuale |
| [Instagram](entita/instagram.md) | Instagram non offre un'API pubblica per leggere i reel di terzi senza login. Le uniche vie ufficiali riguardano i metadati (didascalia, data, link,… | da-verificare |
| [instaloader](entita/instaloader.md) | Libreria e comando Python per scaricare profili, post e storie di Instagram. Ha una documentazione chiara sui limiti. | da-verificare |
| [Make](entita/make.md) | Make (ex Integromat) è una piattaforma per automazioni a scenari. Il modulo che ci interessa è **"Watch public user posts"**, nell'app "Instagram for… | da-verificare |
| [MCP server (server Model Context Protocol)](entita/mcp-server.md) | Un server MCP è un programma che dà a Claude degli strumenti. Per Instagram, TikTok, YouTube, Skool e podcast **non esiste un MCP ufficiale** di Anthropic,… | attuale |
| [PC Windows di casa](entita/pc-windows.md) | Il PC di casa dell'utente è un **PC Windows**, non un Mac (correzione del 2026-12-04). | da-verificare |
| [Podcast e newsletter dei coach](entita/podcast-e-newsletter.md) | I podcast e le newsletter dei coach sono testo gratuito e senza rischio di ban sui social. Sono una fonte da aggiungere dopo YouTube. | da-verificare |
| [RSSHub](entita/rsshub.md) | Progetto open source che crea feed RSS a partire da siti che non ne hanno. Ha route per Instagram e TikTok. | da-verificare |
| [ScrapeCreators](entita/scrapecreators.md) | ScrapeCreators è un'API a crediti che legge profili, post e trascrizioni di TikTok e Instagram. È la **riserva** della ricerca, non la prima scelta. | da-verificare |
| [Skool](entita/skool.md) | Skool è una piattaforma di community a pagamento. Alcune community sono gratuite per il membro e servono come vetrina dei coach. | da-verificare |
| [Supadata](entita/supadata.md) | Supadata è un servizio che restituisce **trascrizioni** di video YouTube, TikTok e Instagram. Non dà il file video né l'URL del video. | da-verificare |
| [TikTok](entita/tiktok.md) | TikTok non ha un'API ufficiale utile per leggere i video di terzi. La Display API legge solo i propri video; la Research API è riservata agli accademici. | da-verificare |
| [TranscriptFetch](entita/transcriptfetch.md) | TranscriptFetch è un servizio di trascrizione per YouTube, TikTok e Instagram, con un server MCP open source (licenza MIT) che lo chiama con una chiave API. | da-verificare |
| [Windsor.ai](entita/windsor-ai.md) | Windsor.ai è una piattaforma di integrazione di dati per il marketing. Ha un connettore "Instagram Public" che legge **profili pubblici** di Business o… | da-verificare |
| [Workers AI (Cloudflare)](entita/workers-ai.md) | Modelli di IA che girano dentro Cloudflare, chiamati dal nostro Worker con un binding `AI`. Piano gratuito: **10.000 neuroni al giorno**, poi si paga a consumo. | attuale |
| [YouTube](entita/youtube.md) | YouTube è la fonte video più pronta per il coach: 11 dei 13 creator attivi in `creators.ts` hanno già un canale YouTube (dossier 61, [V]). | da-verificare |
| [yt-dlp](entita/yt-dlp.md) | Programma open source (Python) per scaricare video e sottotitoli da molti siti, anche Instagram e TikTok. È lo strumento più attivo del gruppo. | da-verificare |

## Concetti (19)

| Pagina | Sintesi | Stato |
|---|---|---|
| [Blocco IP di datacenter](concetti/blocco-ip-datacenter.md) | Molte fonti dicono che Instagram e TikTok bloccano o limitano gli IP di datacenter (Cloudflare Workers, GitHub Actions, VPS). Ma nessuna prova è stata… | da-verificare |
| [Business Discovery (Instagram)](concetti/business-discovery.md) | Business Discovery è la via ufficiale Meta per leggere i metadati di post pubblici di account Instagram Business o Creator altrui: didascalia, data, link e… | da-verificare |
| [Crediti gratuiti](concetti/crediti-gratuiti.md) | Obiettivo: far girare l'accesso ai video e alle trascrizioni di Instagram e TikTok a costo zero, o quasi. | da-verificare |
| [Deduplica reel e Short](concetti/deduplica-reel-short.md) | Il problema: alcuni creator pubblicano lo stesso video come reel su Instagram e come Short su YouTube. Analizzarli due volte spreca soldi e token. | da-verificare |
| [Export dei dati personali come canale di raccolta](concetti/export-dati-personali.md) | Instagram e TikTok permettono a ogni utente di scaricare i propri dati in JSON (diritto alla portabilità, GDPR art. 20). | da-verificare |
| [Filtro delle didascalie](concetti/filtro-didascalie.md) | Prima di spendere per analizzare un video, si legge la **didascalia** (il testo scritto dal creator) e si decide se è un tutorial utile, una promozione o un… | da-verificare |
| [Fonti testuali via RSS](concetti/fonti-testuali-rss.md) | Blog, newsletter e podcast dei coach hanno spesso un feed RSS pubblico. È il modo più semplice e gratuito per leggere testo, senza account e senza rischio… | da-verificare |
| [Gemini free tier e utenti in UE](concetti/gemini-free-tier-ue.md) | I termini Gemini (copie archiviate del 2025) dicono che chi offre un client API a utenti in **SEE, Svizzera o Regno Unito** può usare **solo i "Paid… | da-verificare |
| [Limiti dell'ambiente di ricerca](concetti/limiti-ambiente-ricerca.md) | Le ricerche del 3–4 dicembre 2026 sono state fatte in un ambiente con rete filtrata, permessi limitati e un budget di ricerca web. | attuale |
| [Nutrizione: banche dati, creator e spesa](concetti/nutrizione-banche-dati.md) | Per i dati nutrizionali esistono banche dati gratuite e chiare: USDA FoodData Central (chiave gratuita, 1.000 richieste all'ora), Open Food Facts (per i… | da-verificare |
| [oEmbed (Instagram, TikTok, Threads)](concetti/oembed.md) | oEmbed è un endpoint che restituisce l'HTML per incorporare un post. Per Instagram, da metà 2026, non richiede più token per i contenuti pubblici. | attuale |
| [Opt-out TDM (riserva dei diritti sui contenuti)](concetti/opt-out-tdm.md) | Il TDM (text and data mining) è l'estrazione automatica di testo e dati da contenuti online. In Italia l'art. 70-quater della L. 633/1941 la ammette in… | da-verificare |
| [Profilo dedicato (Instagram e Facebook)](concetti/profilo-dedicato.md) | Per leggere i post pubblici dei creator con Business Discovery, Make o Windsor serve un profilo Instagram Creator (o Business) **dedicato**, creato a mano… | da-verificare |
| [Qualità dei consigli dei creator](concetti/qualita-dei-consigli.md) | Nei video di nutrizione e allenamento l'accuratezza è spesso bassa. I contenuti più popolari sono spesso quelli meno affidabili. | da-verificare |
| [Sottotitoli nativi (TikTok e Instagram)](concetti/sottotitoli-nativi.md) | TikTok ha sottotitoli automatici leggibili senza login, in WebVTT. Yt-dlp li prende da tre punti. La via più semplice è la pagina web del video… | da-verificare |
| [Termini d'uso e rischi legali](concetti/termini-e-rischi-legali.md) | Per un uso personale a basso volume il rischio principale è **contrattuale** (termini d'uso delle piattaforme), non penale. Non è un parere legale (07). | da-verificare |
| [Trascrizione dei video](concetti/trascrizione-video.md) | Per il coach serve il **testo** di ciò che dice un trainer. Ci sono quattro strade: Gemini che legge il video (in uso), Whisper su Workers AI (gratis entro… | da-verificare |
| [La via del consenso: chiedere ai creator il permesso](concetti/via-del-consenso.md) | Chiedere per iscritto un permesso limitato è l'unico modo per avere un "sì" chiaro. **Il silenzio non è un sì**: i video di chi dice no o non risponde non… | da-verificare |
| [Video degli esercizi con l'utente](concetti/video-esercizi.md) | Obiettivo: per ogni esercizio, una scheda con il video dell'utente che fa il movimento bene, gli errori comuni e i consigli dei trainer. La persona nei… | da-verificare |

## Fonti (una pagina per fonte grezza) (85)

| Pagina | Sintesi | Stato |
|---|---|---|
| [MCP e integrazioni Claude per Instagram e TikTok (ricerca del 2026-12-04)](fonti/01-mcp-claude.md) | Non esiste un MCP ufficiale di Anthropic, OpenAI o Google per leggere reel o TikTok di terzi. Tutto ciò che funziona passa da servizi terzi. | attuale |
| [Strumenti open source per scaricare e leggere Instagram e TikTok (ricerca del 2026-12-04)](fonti/02-open-source.md) | yt-dlp è lo strumento più attivo (ultima release 2026.11.23). Per TikTok c'è un guasto aperto (issue #17604) con un workaround da provare. | attuale |
| [API e scraper commerciali per Instagram e TikTok (ricerca del 2026-12-04)](fonti/03-api-commerciali.md) | Per circa 300 video al mese con URL, Apify resta economico. Il prezzo Instagram verificato dà circa 0,69 $ al mese per 300 reel. | attuale |
| [API ufficiali Meta e TikTok: quali leggono i reel dei trainer? (ricerca del 2026-12-04)](fonti/04-api-ufficiali.md) | Nessuna API ufficiale permette di scaricare o trascrivere i reel pubblici di terzi per un privato. Le API danno metadati e, in parte, l'URL del video. | attuale |
| [Trascrizione e analisi dei video (ricerca del 2026-12-04)](fonti/05-trascrizione-video.md) | Gemini legge il video in una sola chiamata (audio, fotogrammi e testo a schermo). Non servono OCR separati né servizi video dedicati. | attuale |
| [Tutorial e casi d'uso di AI con Instagram e TikTok (ricerca del 2026-12-04)](fonti/06-tutorial-casi.md) | Non esiste un tutorial ufficiale di Anthropic su AI e Instagram o TikTok. | attuale |
| [Community, rischi tecnici e legali (ricerca del 2026-12-04)](fonti/07-community-rischi.md) | Il rischio tecnico più concreto è il fallimento silenzioso: Instagram cambia i `doc_id` GraphQL, e la firma X-Bogus di TikTok può dare risposte vuote con… | attuale |
| [Scoperta di creator e watchlist (ricerca del 2026-12-04)](fonti/08-scoperta-watchlist.md) | Per scoprire creator su Instagram e TikTok non esiste una via gratuita e ufficiale che funzioni per il nostro uso. | attuale |
| [Permessi negati e limiti dell'ambiente di ricerca (2026-12-04)](fonti/09-permessi-e-limiti.md) | Durante la ricerca del 2026-12-04 alcune prove dal vivo sono state impedite da tre cause: permessi negati, host non raggiungibili e il limite di ricerche web. | attuale |
| [Verifica incrociata indipendente: prezzi, crediti e limiti](fonti/10-verifica-incrociata.md) | Secondo controllo fatto da zero, con ricerche web e senza leggere i dossier 01-08. Data: 2026-12-04. | attuale |
| [Instagram Business Discovery con un profilo dedicato](fonti/11-business-discovery.md) | Business Discovery legge i metadati (didascalia, data, permalink, conteggi) di account Instagram Business o Creator altrui, tramite Graph API. Serve un… | attuale |
| [oEmbed e pagine embed di Instagram e TikTok](fonti/12-oembed-embed.md) | Nota v4 del brief del capo divisione: oEmbed non va usato nella pipeline (termini Meta: solo vista front-end; autore e miniatura rimossi). Le pagine embed… | attuale |
| [Endpoint web pubblici di Instagram senza login](fonti/13-endpoint-web-instagram.md) | Per Instagram non esiste un'API pubblica per leggere un reel altrui senza login. Gli endpoint web sono non documentati e cambiano spesso. | attuale |
| [Endpoint web pubblici e API gratuite di terzi per TikTok](fonti/14-endpoint-web-tiktok.md) | Il percorso più usato dal codice aperto è la pagina del video. Il blob `__UNIVERSAL_DATA_FOR_REHYDRATION__` contiene `playAddr` e `subtitleInfos` (WebVTT),… | attuale |
| [RSSHub, frontend alternativi, mirror e viewer anonimi](fonti/15-rsshub-mirror-viewer.md) | RSSHub per Instagram richiede un cookie di account (`INSTAGRAM_COOKIE`). Un cookie è un account: escluso dalla regola del progetto. | attuale |
| [Cloudflare Browser Rendering (Browser Run), Workers AI e servizi gratuiti](fonti/16-cloudflare-browser-ai.md) | Browser Rendering si chiama ora Browser Run. Le sue richieste sono firmate (Web Bot Auth) e il sito le riconosce come "signed agent". Non è un browser che… | attuale |
| [GitHub Actions come motore gratuito per Instagram e TikTok](fonti/17-github-actions.md) | Nota v4 del brief: l'utente ha un PC Windows, non un Mac. Il runner self-hosted resta sconsigliato. La via consigliata è il "pull" del dossier 46. | attuale |
| [IP residenziale: iPhone o computer di casa per scaricare i reel](fonti/18-ip-residenziale-iphone-mac.md) | Obiettivo: far scaricare i reel e i video TikTok di creator pubblici da un IP di casa, non da un datacenter. | attuale |
| [Crediti gratuiti dei fornitori (Instagram e TikTok)](fonti/19-crediti-gratuiti.md) | Per circa 300 video al mese (Instagram e TikTok, con URL), l'unico credito gratuito ricorrente adatto ai video è **Apify**: 5 $ al mese, senza carta. | attuale |
| [Strategie ibride a costo zero (ondata 3)](fonti/20-strategie-ibride.md) | Il canale YouTube dei creator conta più del previsto: Nippard, RP (rpstrength) e Squat University pubblicano Shorts. Per questi si può usare YouTube Data… | attuale |
| [Test: archivio completo di Mattia Pieri (2026-12-06)](fonti/2026-12-06-test-mattia-pieri.md) | Il Worker ora trascrive per intero **tutti** i video di un creator. YouTube si legge senza chiave dalla pagina della playlist, Instagram tramite Apify. | attuale |
| [Metodo Giacomo Spazzini (ricerca del 2026-12-10)](fonti/2026-12-10-metodo-giacomo-spazzini.md) | Giacomo Spazzini si definisce "biohacking coach, imprenditore e autore". Ha fondato GS Loft nel 2018 a Desenzano del Garda, oggi anche a Milano. **[V]** | attuale |
| [Prezzi in Italia degli esami "di longevità" (ricerca del 2026-12-10)](fonti/2026-12-10-prezzi-esami-longevita-italia.md) | Prezzi per chi paga privatamente. Tutti **[NV]**: vengono da snippet di ricerca, non dalle pagine dei venditori. | da-verificare |
| [Crosspost da Instagram a YouTube Shorts: verifica (versione a)](fonti/21a-crosspost-youtube.md) | Esito: **non verificato**. Nessun reel Instagram è stato confrontato con uno Short. | da-verificare |
| [Crosspost da reel a YouTube Shorts: verifica (versione b)](fonti/21b-crosspost-youtube.md) | Esito: **nessun crosspost verificato**. YouTube non è raggiungibile dalla sessione, quindi non si sono lette né le pagine Shorts né i feed dei canali. | da-verificare |
| [Creator solo su Instagram: quanto perdiamo senza Instagram](fonti/22-creator-solo-instagram.md) | La premessa era in parte sbagliata: Dr. Ariele Foster ed Eric Helms (3DMJ) hanno già un canale YouTube in `worker/src/creators.ts`. | attuale |
| [Nuovi creator internazionali (ricerca del 2026-12-04)](fonti/23-nuovi-creator-internazionali.md) | Sono stati aggiunti 14 candidati, quasi tutti con credenziali sanitarie o accademiche (DPT, PhD, RD). | attuale |
| [Nuovi creator italiani basati sulle prove](fonti/24-nuovi-creator-italiani.md) | Nessun handle Instagram o TikTok è confermato. Le classifiche trovate misurano follower ed engagement, non la qualità scientifica. | da-verificare |
| [Windsor.ai e MCP di trascrizione](fonti/25-windsor-ai-e-mcp-trascrizioni.md) | Windsor.ai** è una piattaforma di integrazione dati per il marketing. Ha un connettore Claude ("Windsor.ai for Social Media"). Il connettore "Instagram… | da-verificare |
| [Alternative a Windsor.ai per dati pubblici di terzi](fonti/26-alternative-windsor.md) | Per le didascalie dei post pubblici di account Instagram Business o Creator, la fonte ufficiale è la **Business Discovery** di Meta. Quasi tutti i servizi… | da-verificare |
| [Censimento connettori e server MCP per Instagram, TikTok, YouTube, Skool e podcast](fonti/27-censimento-connettori-mcp.md) | Nessun connettore ufficiale Anthropic legge contenuti di terzi su Instagram, TikTok, YouTube, Skool o podcast. | attuale |
| [Piano B su PC Windows di casa (ricetta passo-passo)](fonti/28-windows-piano-b.md) | Il Piano B (yt-dlp anonimo da IP di casa, pianificazione, upload al Worker) può girare su un PC Windows gratis. | attuale |
| [Coach YouTube internazionali evidence-based](fonti/29-coach-youtube-internazionali.md) | Trovati 27 candidati di canali YouTube in inglese (fisioterapisti, PhD, fisiologi). Quasi tutti da snippet e liste di terzi. | da-verificare |
| [Coach e divulgatori YouTube italiani basati sulle prove](fonti/30-coach-youtube-italiani.md) | Trovati circa 10 candidati italiani con qualche dato, quasi tutti [NV]. Non è stata raggiunta la lista di 15-20 canali verificati. | da-verificare |
| [YouTube: accesso gratuito ai contenuti di trainer e nutrizionisti](fonti/31-youtube-accesso-gratuito.md) | La via più economica resta Gemini con URL YouTube pubblico: il free tier copre circa 8 ore di video al giorno [V snippet, NV doc ufficiale]. | da-verificare |
| [Skool come fonte di conoscenza dei coach](fonti/32-skool.md) | Skool è una piattaforma a pagamento prima di tutto. Le community gratuite esistono e spesso servono da vetrina verso quelle a pagamento. | da-verificare |
| [Community Skool di coach fitness, mobilità e nutrizione](fonti/33-skool-community-fitness.md) | Molte community Skool, quasi tutte piccole (spesso 3-20 membri) e gestite da coach che vendono accesso. | da-verificare |
| [Altre piattaforme dove pubblicano i coach](fonti/34-altre-piattaforme-coach.md) | Le piattaforme a pagamento o chiuse (Skool, Circle, Kajabi, Whop, Discord, Facebook Groups) non offrono un accesso lecito e gratuito ai contenuti. | da-verificare |
| [Podcast dei coach basati sulle prove: feed RSS gratuiti](fonti/35-podcast-coach.md) | Nessun feed è stato letto dal vivo: quattro host non si risolvevano dall'ambiente. Tutti gli URL sono [NV] salvo dove indicato. | da-verificare |
| [36 - Export dei dati personali come canale di raccolta (GDPR art. 20)](fonti/36-export-dati-personali.md) | Instagram e TikTok permettono a ogni utente di scaricare i propri dati in JSON. Dentro ci sono i post salvati (Instagram) e i preferiti (TikTok), solo come… | attuale |
| [37 - Caccia alle lacune (strumenti per trascrivere reel)](fonti/37-caccia-lacune.md) | Sono state fatte 15 ricerche. Strumenti nuovi rispetto all'indice: app iOS per reel (ReSerch, Simmr), estensioni Chrome, bot Telegram self-hosted, MCP… | attuale |
| [38 - Browser agentici per leggere Instagram e TikTok dal PC](fonti/38-browser-agentici.md) | I browser agentici (Claude in Chrome, Comet, Atlas, Opera Neon, Copilot Edge) aprono pagine e leggono testo. Non ci sono prove documentate che leggano… | attuale |
| [39 - AI integrate nelle piattaforme (Meta AI, TikTok, YouTube Ask, Gemini)](fonti/39-ai-native-piattaforme.md) | A dicembre 2026 nessuna piattaforma offre, in modo verificato, un riassunto AI di un reel altrui da link. "Chiedi a Meta AI" su un reel altrui non è stato… | attuale |
| [40 - Moduli no-code per leggere post pubblici di terzi](fonti/40-nocode-moduli-pubblici.md) | L'unica via ufficiale Meta per leggere caption e permalink di profili altrui è Business Discovery. Funziona solo per account Business o Creator pubblici,… | attuale |
| [41 - Sottotitoli automatici nativi di Instagram e TikTok](fonti/41-sottotitoli-nativi.md) | TikTok ha sottotitoli nativi leggibili senza login. Il codice di yt-dlp li prende da tre punti. La via web (`subtitleInfos`) è la più semplice, ma passa… | attuale |
| [42 - Flussi lato utente: come l'utente passa i contenuti al coach](fonti/42-flussi-lato-utente.md) | Obiettivo: far arrivare al coach reel e TikTok di trainer e nutrizionisti con poco sforzo, a costo zero, senza automazione sull'account principale. | attuale |
| [43 - Fonti di nutrizione e ricette sane](fonti/43-fonti-nutrizione-ricette.md) | Le fonti gratuite con credenziali chiare sono poche. Abbey Sharp (dietista, YouTube) e Layne Norton (PhD, YouTube e podcast) sono le più solide, con numeri… | attuale |
| [44 - Facebook (Reel di Pagina) e Threads: ci sono vie più aperte?](fonti/44-facebook-threads.md) | Facebook: nessuna via aperta per scaricare i reel di terzi. Leggere le Pagine altrui richiede PPCA, App Review e Business Verification. Non c'è conferma che… | attuale |
| [Attori Apify per Instagram e TikTok (confronto del 2026-12-04)](fonti/45-apify-attori-confronto.md) | Confronto di attori Apify per 4 compiti: reel Instagram con URL video, video TikTok con download, trascrizione, singolo post da URL. | attuale |
| [PC di casa come esecutore su richiesta del Worker (2026-12-04)](fonti/46-pc-proxy-on-demand.md) | Il PC di casa scarica i video quando li chiede il Worker. Due strade: **push** (il Worker chiama il PC via Cloudflare Tunnel) e **pull** (il PC chiede… | attuale |
| [Alternative gratuite a Gemini per capire un video di esercizi (2026-12-04)](fonti/47-alternative-gemini-video.md) | Domanda: se il free tier di Gemini si riduce, cosa usare per capire un reel di esercizi (audio e immagini)? | attuale |
| [Cloudflare Media Transformations: fotogrammi e audio da un video (2026-12-04)](fonti/48-cloudflare-media-transformations.md) | Media Transformations può estrarre da un mp4 remoto un fotogramma, uno spritesheet o l'audio, dando solo un URL. Niente ffmpeg nel Worker [V]. | attuale |
| [Modelli Workers AI con input video per reel di esercizi (2026-12-04)](fonti/49-workers-ai-video.md) | Solo `@cf/cloudflare/clef-omni` accetta video in modo esplicito: max 2 video, 16 MiB e 60 s ciascuno, MP4 o WebM, come data URI o base64. Gli URL remoti non… | attuale |
| [Fonti pubbliche e gratuite di TikTok e Instagram per marketer (2026-12-04)](fonti/50-fonti-pubbliche-marketer.md) | Fonti gratuite, senza login, per scoprire trend, creator e annunci su TikTok e Instagram. | attuale |
| [Archivi pubblici del web come fonte di metadati di reel e TikTok (2026-12-04)](fonti/51-archivi-pubblici.md) | Valutati Common Crawl e Wayback Machine come fonte di metadati di reel e video TikTok. | attuale |
| [Altre piattaforme video: dove i coach ripubblicano i reel (2026-12-04)](fonti/52-altre-piattaforme-video.md) | Valutate le piattaforme dove i coach potrebbero ripubblicare gli stessi reel: Rumble, Snapchat, Pinterest, Dailymotion, Odysee, Bluesky, Lemon8, LinkedIn, X. | attuale |
| [Rumble e Dailymotion come fonte gratuita dei video dei coach (2026-12-04)](fonti/53-rumble-dailymotion.md) | Rumble non è una scorciatoia per Squat University: il suo canale ufficiale è su YouTube. Nessun canale Rumble ufficiale è stato trovato [NV]. | attuale |
| [Siti ufficiali dei creator (blog, feed, librerie)](fonti/54-siti-ufficiali-creator.md) | Il 2026-12-04 è stata cercata la fonte scritta ufficiale (sito, blog, feed, newsletter, librerie) dei 12 creator abilitati. | attuale |
| [Profilo Instagram dedicato: guida e rischi](fonti/55-profilo-dedicato-guida.md) | Per leggere i post pubblici dei creator con Make o Windsor serve un profilo Instagram Creator o Business **dedicato**, creato a mano dall'utente. | attuale |
| [Newsletter gratuite dei coach evidence-based (EN e IT)](fonti/56-newsletter-coach.md) | Quasi tutte le newsletter dei coach evidence-based sono gratuite via email, ma il contenuto forte è nei piani a pagamento (MASS, Sigma Premium, Barbell… | attuale |
| [Workers AI: termini, limiti e deprecazioni](fonti/57-workers-ai-termini-limiti.md) | Workers AI è un'alternativa a Gemini per i contenuti pubblici dei creator. Cloudflare dichiara che non usa i dati del cliente per addestrare modelli [V]. | attuale |
| [Gemini API a pagamento dall'Italia: guida con tetto di spesa](fonti/58-gemini-a-pagamento-guida.md) | Per usare Gemini a pagamento serve un account di fatturazione collegato al progetto. Il minimo di prepagamento è 5 $ secondo lo snippet più recente, 10 $… | attuale |
| [Quanto pesare i consigli di reel e video: studi e griglia](fonti/59-qualita-consigli-griglia.md) | Nei video di nutrizione e allenamento l'accuratezza è spesso bassa, e i contenuti più popolari sono spesso quelli meno affidabili. | attuale |
| [Proposta di nuove fonti per la watchlist](fonti/60-proposta-watchlist.md) | Proposta di circa 90 fonti da monitorare: circa 25 ad alta priorità, 40 media, 25 bassa. È solo una proposta: `watchlist.md` non è stato modificato. | attuale |
| [Revisione indipendente del brief v3 (Divisione Social)](fonti/61-revisione-brief-v3.md) | Revisione del brief v3 della divisione social. Il brief non è stato modificato. Nessuna ricerca web. | attuale |
| [La via del consenso: chiedere ai creator il permesso](fonti/62-via-del-consenso.md) | Esistono mercati che pagano i creator per usare i loro video nell'addestramento AI (Troveo, Protege, Created by Humans per i libri). Le cifre sono dei… | attuale |
| [Revisione del brief v4 (dossier 63)](fonti/63-revisione-brief-v4.md) | Seconda revisione indipendente del brief v4 della Divisione Social (dossier 25–62). Il brief non è stato cambiato. | attuale |
| [Verifica del brief v5 (dossier 64)](fonti/64-verifica-brief-v5.md) | Verifica dei 23 punti di gravità alta: 11 da dossier 61 e 12 da dossier 63. | attuale |
| [Piano di test per l'utente (dossier 65)](fonti/65-piano-test-utente.md) | Piano in quattro fasi per passare dalla ricerca all'app. Nessun test richiede l'account Instagram o TikTok principale. | attuale |
| [README della base di conoscenza (2026-12-04): lezioni apprese](fonti/README-knowledge-2026-12-04.md) | Indice delle ricerche di dicembre 2026 (YouTube, social, nutrizione, Claude, video esercizi). Va letto prima di ogni nuova ricerca. | attuale |
| [Business: mercato, concorrenti, costi e requisiti legali (ricerca del 2026-12-06)](fonti/business-mercato-2026-12-06.md) | Concorrenti principali: Google Health Coach (9,99 $/mese), MyFitnessPal Premium+ (99,99 $/anno, lista spesa solo con servizi USA), Fitbod (15,99 $/mese),… | attuale |
| [Changelog della Divisione Social (2026-12-04)](fonti/changelog-2026-12-04.md) | Registro delle ondate di ricerca del 4 dicembre 2026, in ordine dalla più recente. Sono state fatte dodici ondate, dal brief v2 al brief v5. | attuale |
| [Ecosistema Claude, costi AI e MCP (ricerca del 2026-12-03)](fonti/claude-costi-ecosistema.md) | Prezzi di Claude API per tre modelli, con cache e Batch API. Opus 5.5 ha effort predefinito `medium`. | attuale |
| [Indice dei dossier della Divisione Social (2026-12-04)](fonti/indice-dossier-2026-12-04.md) | Mappa di tutti i dossier della Divisione Social: brief, dossier 01–65 (con 21a e 21b), watchlist e changelog. | attuale |
| [Nutrizione, spesa e Apple Health (ricerca del 2026-12-03)](fonti/nutrizione-spesa.md) | Waitrose blocca gli IP dei datacenter: dal Worker aspettarsi 403. Opzioni: script sul PC di casa, attore Apify, Claude in Chrome. | attuale |
| [Revisione nutrizionista del primo avvio: fonti e prove (2026-12-06)](fonti/revisione-nutrizione-primo-avvio.md) | 23 fonti (ISSN, EFSA, SACN, NHS, FSA, Coeliac UK, Vegetarian Society, IOC, Tesco) e una prova del codice su 9 profili inventati. | attuale |
| [Instagram e TikTok per la conoscenza del coach (ricerca del 2026-12-03)](fonti/social-instagram-tiktok.md) | Classifica delle vie: 1) Comando Rapido iOS + Apify (credito gratuito) + Whisper su Workers AI, circa 0 $ al mese; 2) Supadata; 3) ScrapeCreators; 4)… | attuale |
| [Controllo qualità automatico dei video (2026-12-06)](fonti/video-ai-controllo-qualita.md) | I modelli visione-linguaggio trovano circa metà degli errori di tecnica (FormCoach, accuratezza 58,2 per il migliore) [NV]. Tendono a descrivere la forma… | attuale |
| [Video con l'API Gemini: Veo chiuso, Gemini Omni Flash (2026-12-06)](fonti/video-ai-google-omni-veo.md) | Veo 3.1 preview è chiuso nell'API Gemini dal 22/10/2026 [NV]. Nell'elenco ufficiale dei modelli (gemini-skills, 3/12/2026) c'è solo `gemini-omni-1.2-flash`… | attuale |
| [Motion transfer: Kling, Wan, Runway, Viggle, Omni (2026-12-06)](fonti/video-ai-motion-transfer.md) | Kling v3 Motion Control su fal: 0,126 $/s Standard, 0,168 $/s Pro [NV]. Kling 2.6 Standard: 0,07 $/s [NV]. È il migliore sul corpo intero secondo le… | attuale |
| [Immagini con Nano Banana 2.1 via API (2026-12-06)](fonti/video-ai-nano-banana.md) | Modello: `gemini-nano-banana-2.1` [V]. Alternative: `gemini-3-pro-image` e `gemini-3.1-flash-lite-image`. `gemini-3.1-flash-image` è chiuso dal 29/10/2026 [V]. | attuale |
| [Pilota back squat: prove dal vivo (2026-12-06)](fonti/video-ai-pilota-prove-dal-vivo.md) | La pipeline Nano Banana 2.1 → Omni 1.2 Flash **funziona dal vivo** (API, formati, polling, download) [V]. | attuale |
| [Pilota back squat: clip di riferimento e prompting (2026-12-06)](fonti/video-ai-pilota-squat.md) | Clip proposto: Squat University, Po9CDtfcLJI, 2:30–2:36. Non visto: YouTube non è raggiungibile da qui. È **low-bar e laterale**, mentre la scheda chiede… | attuale |
| [Video degli esercizi con l'utente (ricerca del 2026-12-03)](fonti/video-esercizi.md) | Obiettivo: per ogni esercizio, una scheda con il video dell'utente che esegue il movimento bene, gli errori comuni e i consigli dei trainer. I video restano… | attuale |
| [YouTube: come far leggere i video al coach (ricerca del 2026-12-03)](fonti/youtube.md) | Scelta migliore: Gemini con l'URL YouTube pubblico. Google scarica il video, quindi il blocco degli IP datacenter non conta. Una chiamata dà trascrizione e… | attuale |
