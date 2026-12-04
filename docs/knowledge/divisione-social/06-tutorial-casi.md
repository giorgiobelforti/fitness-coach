# Tutorial, video, blog e casi reali: come le persone usano l'AI con Instagram e TikTok

Ricerca del 2026-12-04. Tema: tutorial, video YouTube, blog, newsletter e casi reali su AI + Instagram/TikTok (flussi n8n, Make, Zapier, Pipedream, agenti con browser, scorciatoie iOS, bot Telegram, app consumer).

Nota metodo: la rete di questo ambiente blocca quasi tutti i siti di terze parti (n8n.io, make.com, apify.com, docs.browser-use.com, hyperbrowser.ai). Ho potuto aprire solo GitHub e la directory Glama di reel-relay. Quindi le informazioni sui template n8n/Make, sui prezzi Apify e sulle date dei video vengono dagli snippet di ricerca e restano segnate [NV]. Le date dei video YouTube non compaiono negli snippet: sono [NV] finché non le si verifica aprendo il link. Le scoperte sono anche in `../social-instagram-tiktok.md`; questo file aggiunge tecniche, casi e costi di flussi già pronti.

## Sintesi
1. Non esiste un tutorial ufficiale Anthropic su AI + Instagram/TikTok. I casi pronti sono quasi tutti template n8n, Make o Apify con OpenAI o Gemini come motore AI, oppure progetti open source.
2. Il caso più vicino alla nostra architettura è **reel-relay** (MIT, self-hosted, MCP): la condivisione dal foglio iOS o da un bot Telegram scarica il reel, estrae trascrizione e ~30 keyframe e li passa a Claude come connettore personalizzato. Costo: Groq gratuito solo quando il reel non ha sottotitoli.
3. Le scorciatoie iOS e i bot Telegram sono il modo più usato per raccogliere i link (un tocco, nessuna app da approvare). Quasi tutti i template Telegram usano Apify per l'estrazione.
4. Gli agenti con browser (browser-use, Stagehand, Claude computer use) reggono il login in profilo persistente, ma Instagram blocca headless e automazioni: nessun caso serio di lettura reel affidabile via browser è emerso. Da evitare per il nostro scopo.
5. Le app consumer ("save reels, get notes") esistono in abbondanza (ReelNotes, ChillNote, ChillScript, Simmr, StashR, Reel2MD per Obsidian), ma sono vendor marketing non verificati e a pagamento o freemium. Utili come benchmark, non come base.

## Strumenti e fonti

| # | Strumento / flusso | Tecnica | Costo | Difficoltà | Rilevanza per noi | Stato |
|---|---|---|---|---|---|---|
| 1 | **reel-relay** (github.com/siemd2/reel-relay, MCP) [V ondata 2] | Share sheet iOS / Telegram / webhook DM → yt-dlp (≤720p) → ffmpeg (~30 keyframe) → sottotitoli o Groq whisper-large-v3 → MCP per Claude | 0 (Groq gratuito, tunnel cloudflared/Tailscale gratuito); la VM cloud può essere bloccata da Instagram | Media (Python 3.11+, uv, ffmpeg, tunnel) | **Alta**: è l'architettura che vogliamo, ma su un nostro server | Funziona per l'autore; 14 stelle, 9 commit (tutti del 16 lug 2026), nessuna release, 1 issue aperta. MIT [V] |
| 2 | **Bot Telegram + n8n + Apify + OpenAI → risposta su Telegram** (template n8n 20912) | Link reel su Telegram → Apify (trascrizione) → OpenAI analisi strutturata (default gpt-4o-mini) → risposta su Telegram, cache 24 h. **Correzione ondata 2: 20912 NON scrive su Notion**; la versione con Notion è il template 21770 | Apify ~0,01 $ per reel (dichiarato nel template) più OpenAI; fallimenti non addebitati [NV] | Media (self-host o n8n cloud) | Alta come schema di "inbox" dei consigli | Template esiste (snippet n8n.io) [V ondata 2 per la destinazione]; prezzo e data [NV] |
| 2b | **n8n template 21770: Telegram + Apify + OpenAI → Notion Inbox** (riassunto in italiano) | Reel pubblico via Telegram → Apify (trascrizione e didascalie, actor Instagram Video Transcript Scraper) → OpenAI → riga Notion | Apify + OpenAI [NV] | Media | Alta per l'inbox in Notion | Snippet n8n.io; nessun recupero automatico se il provider fallisce [NV] |
| 3 | **n8n + Telegram + AssemblyAI + OpenAI/Mistral** (community n8n, thread 159788) | Telegram → download reel → audio → AssemblyAI → LLM | AssemblyAI a consumo [NV] | Media | Media: stesso schema con altro STT | [NV] |
| 4 | **Peter-SB/n8n-ai-instagram-scraper** (GitHub) | Instaloader (scarica reel e didascalia) → Whisper Python locale → GPT-4.1-mini → Google Sheets | 0 di licenza; costo OpenAI minimo; Instagram blocca IP datacenter | Media-alta | Media: buono come riferimento per la categorizzazione | Dipende da Instaloader, rischio ban account; [NV] stato manutenzione. Ondata 2: README con due versioni contrarie su Whisper (openai-whisper o fast-whisper); Whisper è opzionale; Flask; GPT-4.1-mini; "Sheets" e "IP datacenter" non confermati [NV] |
| 5 | **Make: TikTok link in riga Notion → Apify + OpenAI → bozze** (template 18386) | Riga Notion con stato NEW → Apify → OpenAI → scrive bozze nella stessa riga e imposta DONE | Piano Make a pagamento per gli scenari; Apify; OpenAI [NV] | Media | Media: lo schema "stato NEW/DONE in un DB" è copiabile per la nostra coda | Template supporta TikTok; [NV] se ancora attivo |
| 6 | **Make: guida TikTok (2023) e guida ottobre 2026** | Guida 2023: HTTP download → estrazione audio → Whisper. Guida 2026: modulo "Generate a Transcription" di OpenAI | Make + OpenAI | Bassa-media | Bassa-media: riferimento dei moduli, nomi da verificare | Guida 2023 vecchia; guida 2026 [NV] |
| 7 | **Make: GetTranscribe** (integrazione con Notion) | Servizio terzo che trascrive TikTok e salva in Notion | A pagamento [NV] | Bassa | Bassa: dipendenza da terzi | [NV] |
| 8 | **Zapier: template "analizza nuovi post Instagram"** | Trigger su nuovi post business → AI by Zapier riassunto → Gmail/Sheets | Piano Zapier a pagamento per multi-step [NV] | Bassa | Bassa: copre post propri, non reel di terzi; manca il trigger "salvati" | Template esistenti; nessun trigger per i salvati |
| 9 | **Pipedream + Apify o Social Fetch "Get Transcript"** | Azione Pipedream → HTTP verso attore trascrizione TikTok → OpenAI transcription | Pipedream free con limiti; Apify; [NV] | Media | Media: utile se preferiamo non tenere un server | Verificare il supporto TikTok di Social Fetch |
| 10 | **Apify "TikTok Transcript" (più attori: agentx, clockworks, tubetext, dev00)** | Sottotitoli TikTok prima; Whisper solo se mancano | Da ~0,009 $ per video (un attore) a 1,70 $/1000 (altro) [NV] | Bassa | **Alta**: è la riserva già prevista nel nostro piano | Attori multipli: tenerne due come ridondanza |
| 11 | **Apify MCP in Claude Code** (attore automation-lab) | `claude mcp add` con l'URL MCP di Apify → Claude lancia gli attori in chat | Crediti Apify | Bassa | Media: utile per prove manuali, non per il flusso automatico | Da verificare il comando esatto nella pagina attore |
| 12 | **Hyperbrowser cookbook: browser-use + profilo persistente** (esempio Instagram: mette like a un profilo) | Browser-use agent con profilo utente salvato; login manuale una volta | Hyperbrowser a consumo [NV] | Alta | **Bassa**: serve login reale, rischio ban, fragile | Pagina non raggiungibile da qui |
| 13 | **browser-use Cloud: profili per utente** | Un profilo per utente; cookie scadono in circa 7 giorni (dato di CREAO) | Cloud a consumo [NV] | Alta | Bassa-media per ora | Docs non raggiungibili; dato [NV] |
| 14 | **Stagehand (Browserbase) su Instagram** | Istruzioni in linguaggio naturale + selettori; esempio VoltAgent: analisi landing page, non login | Browserbase/Stagehand [NV] | Alta | Bassa: Instagram blocca headless (avviso di GenieHelper) | Nessun caso di lettura reel riuscito |
| 15 | **Claude computer use / Cowork** | Screenshot e controllo mouse; i casi trovati usano connettori (Metricool, Canva, Blotato) più che il browser | API o abbonamento Cowork [NV] | Media | Media: pubblicazione e analisi account; per leggere reel sono più adatti i connettori | Docs Anthropic: `computer_toolset_20260801` (da verificare) |
| 16 | **Metricool MCP come connettore Claude** | Connettore personalizzato Claude → analisi e pianificazione post IG/TikTok | Abbonamento Metricool [NV] | Bassa | Bassa: analizza i nostri post, non i reel dei creator | Video YouTube su "Claude + Metricool" trovati in ricerca, non in tabella (date [NV]) |
| 17 | **Scorciatoia iOS → webhook** (IFTTT, Zapier, o Comando Rapido su Worker) | Condividi → POST URL a un endpoint | IFTTT: piano a pagamento per alcune integrazioni; Comando Rapido gratis | Bassa | **Alta**: già nel nostro piano | Il webhook IFTTT "post nuovo" non è la condivisione: non usarlo |
| 18 | **Bot Telegram open source** (RILA, FlashGist, summary-gpt-bot, Reelcipe) | Telegram → caption o trascrizione (Groq/Whisper) → LLM | 0 di licenza; Groq gratuito [NV] | Media | Media: RILA richiede cookie di Instagram (rischio account) | Non verificati uno per uno |
| 19 | **App consumer: ReelNotes, ChillNote/ChillScript, ReSerch, Simmr, StashR, Instasnatch** | Salvi il reel → trascrizione → riassunto/hook/tag, esportazione Markdown o Notion | ChillNote Pro 12,99 $/mese (dichiarato); altre freemium [NV] | Bassissima | Benchmark: vedere come presentano i "card" di conoscenza | Marketing del fornitore, non verificato |
| 20 | **Plugin Obsidian: Reel2MD, Instagram Saves Manager; Save (estensione)** | Link reel → Markdown nel vault | Gratuiti o freemium [NV] | Bassa | Media: formato di salvataggio da copiare (frontmatter, autore, URL) | Non verificati |
| 21 | **Pipeline ColdIQ (Mac, ogni ora, Obsidian)** | Reel salvati → trascrizione → hook, CTA, tag → note Markdown | Stima ~0,05 $/reel (dichiarato, [NV]) | Media-alta | Media: schema di metadati da copiare; guida dietro email | Tutorial a pagamento o con registrazione |

| 22 | **SousVid** (github.com/leshicodes/SousVid) | Link di Reel, TikTok o Shorts → download, frame, trascrizione, LLM → ricetta strutturata. Se la didascalia contiene già la ricetta, salta Whisper | 0 di licenza (MIT, 18 stelle, verificato), Docker, chiave OpenRouter per l'LLM | Media-alta | Media: stessa pipeline per ricette, può ispirare la nostra estrazione da didascalia | Trovato in ondata 2 (snippet); repo non aperto, stato [NV] |
| 23 | **ClawdBites** (skill repo, raw.githubusercontent.com) | Reel → didascalia prima, poi Whisper locale, poi modello visione per testo a schermo; non richiede login Instagram | 0 (Whisper locale) [NV] | Media | Media: l'ordine "didascalia → audio → immagini" è da copiare | Trovato in ondata 2 (snippet); repo GitHub letto: MIT, 0 stelle, Whisper locale senza chiave; chiave del modello visione NV; ClawHub segnala lo skill come sospetto: leggere il codice prima di usarlo |

Nota sui costi: i prezzi "per 1000" sono quelli degli snippet e non sono verificati sulle pagine (bloccate). Per il conto mensile fare riferimento a `docs/knowledge/social-instagram-tiktok.md` e `docs/knowledge/costi.md`.

## Dettagli

### A. Flussi "link → trascrizione → nota" (il caso più frequente)
- **Schema comune**: trigger (Telegram, scorciatoia iOS, riga in un DB) → estrazione (Apify, Instaloader, yt-dlp) → trascrizione (sottotitoli prima, poi Whisper/AssemblyAI/Groq) → riassunto strutturato (OpenAI, Gemini, Mistral) → destinazione (Notion, Google Sheets, Obsidian).
- **Cosa copiare**: (a) la regola "sottotitoli prima, STT solo se mancano" (riduce il costo); (b) lo stato NEW → PROCESSING → DONE su ogni riga, così un fallimento resta visibile; (c) il formato del riassunto: hook, punti, tag, fonte, URL; (d) il tetto di spesa per run, come `maxTotalChargeUsd` già nel nostro piano.
- **Rischi emersi**: l'attore si rompe quando la piattaforma cambia (lo dicono quasi tutti i template); i reel senza parlato producono trascrizione vuota (serve l'analisi dei fotogrammi o didascalia); i reel condivisi come allegato DM arrivano come oggetto e non come testo (community n8n).

### B. Server personale con MCP (reel-relay)
- Architettura: POST `/ingest` con URL → yt-dlp → ffmpeg (keyframe) → sottotitoli o Groq → Claude legge trascrizione e immagini tramite connettore MCP.
- Requisiti dichiarati: Python 3.11+, `uv`, `ffmpeg`, chiave Groq gratuita, tunnel `cloudflared` o Tailscale perché il server ascolta solo in locale. Cookie di Instagram opzionali (`YTDLP_COOKIES_FROM_BROWSER`) per i reel che richiedono login.
- Limiti dichiarati: Instagram limita gli IP datacenter (una VM cloud gratuita funziona per uso personale, dice l'autore); nessun OAuth, il percorso MCP con token casuale è l'unica credenziale (l'URL del connettore va tenuto segreto); video cancellato dopo l'elaborazione; massimo 720p.
- Valutazione: è quasi il nostro progetto, già in forma di MCP. Da trattare come riferimento, non come dipendenza: 14 stelle, nessuna release, roadmap "vedremo". Il nostro Worker su Cloudflare evita il tunnel ma rischia lo stesso blocco IP per Instagram (vedi `social-instagram-tiktok.md`).

### C. Scorciatoie iOS e bot Telegram
- Le scorciatoie (Comando Rapido) sono il modo più semplice per una condivisione da un tocco. Il menu di condivisione di Instagram e TikTok passa l'URL alla scorciatoia, che fa un POST al nostro Worker (già previsto).
- Telegram: un bot gratuito con webhook, funziona su iOS e Android, senza revisione di app. Può rispondere con "salvati" e con il riassunto: vantaggio sulla scorciatoia, che è muta.
- Scorciatoie a riposo: il riassunto OpenAI in Comando Rapido esiste (repo `eduardostuart/ios-shortcut-openai-summarize`) ma non è verificato sul nostro caso.

### D. Agenti con browser
- Browser-use: l'esempio più concreto (Hyperbrowser) fa un'azione su Instagram da un profilo persistente. Il login è manuale e la sessione scade. Problemi: login wall, controlli anti-bot, possibili blocchi dell'account. Non serve per leggere i contenuti pubblici, che si ottengono meglio con gli attori.
- Stagehand e Playwright: buoni per siti normali; su Instagram la community segnala che il headless viene rilevato. Il caso VoltAgent non fa login.
- Claude computer use: utile per pubblicare o per analisi di un proprio account via connettore; i casi video mostrano Cowork che usa connettori (Metricool, Canva, Blotato), non l'interfaccia web di Instagram.
- Conclusione: per leggere i reel dei creator questi strumenti sono la strada più rischiosa e più costosa. Da escludere per la fase 1.

### E. App consumer e Obsidian
- Il mercato di "salvo il reel, ottengo le note" è affollato e cambia spesso. Caratteristiche ricorrenti: hook, punti chiave, tag, esportazione Markdown o Notion, ricerca.
- Per la nostra app il valore è nel formato: una scheda per reel con autore, data, URL, hook, consigli, livello di prova e tag. Questo formato va copiato, non il prodotto.
- Plugin Obsidian (Reel2MD) mostra che un vault in Markdown è un'uscita accettata dagli utenti.

## Novità e tendenze
- Nel 2026 la tendenza è passare da scraper fatti in casa a attori Apify e MCP: lo dicono quasi tutti i casi nuovi (reel-relay, template n8n, connettori Cowork).
- I connettori MCP per i social (Metricool, Blotato, Canva) crescono più dei browser agent. Tendenza probabile, non verificata sul numero.
- La trascrizione è diventata una commodity: sottotitoli gratuiti quando ci sono, STT economico (Groq, Whisper, AssemblyAI) quando mancano.
- Ci sono molti video YouTube su "Claude + Instagram/TikTok", ma spesso sono pubblicità di strumenti (Metricool, Blotato, Kie AI). Trattarli come idee, non come prove.

## Video YouTube utili (titolo, canale, data)
I link arrivano dalla ricerca; le date e i canali NON sono verificati perché le pagine YouTube non si aprono da questo ambiente. Ogni voce va controllata prima di usarla.

| Video | Link | Data | Perché è utile |
|---|---|---|---|
| "This AI Agent Scrapes TikTok Transcripts Automatically (n8n Tutorial, No-Code)" | https://www.youtube.com/watch?v=TjV6DPJWUMo | [NV] | Trascrizione TikTok dentro n8n: schema da copiare |
| "Scrape Instagram with Apify & Transcribe Videos Using AssemblyAI (N8N Tutorial)" | https://www.youtube.com/watch?v=5xA_F5VvyLU | [NV] | Apify + AssemblyAI per reel: la pipeline di riferimento |
| "How to Transcribe Any Instagram Reel and Extract Actionable Insights (Zapier Tutorial)" | https://www.youtube.com/watch?v=B8FmgHRuDik | [NV] | Estrazione di consigli da reel con Zapier: utile per la logica dei campi |
| "How to Transcribe Instagram Reels to Text Free" | https://www.youtube.com/watch?v=z3wAG48cHrI | [NV] | Metodo gratuito: verificare se è fai-da-te o servizio |
| "Build an AI Agent That Writes Viral TikTok Scripts (n8n & Apify Tutorial)" | https://www.youtube.com/watch?v=GttUYCGfcf0 | [NV] | Analisi di video virali: utile per il punteggio "tutorial" |
| "Claude Cowork Social Media Agent with Canva + n8n" | https://www.youtube.com/watch?v=UJcv3qSXpG8 | [NV] | Agente Claude che orchestra n8n: schema di approvazione |
| "How I Automate 90% Of My Social Media Content With Claude Cowork" | https://www.youtube.com/watch?v=CmevkwOd5J8 | [NV] | Caso personale con Cowork: verificare cosa fa davvero |
| "Now you can use CLAUDE to analyze your Instagram!" (Short) | https://www.youtube.com/shorts/R55LzX97__g | [NV] | Analisi account via connettore: poco profonda |

Non ho trovato un video specifico su reel-relay o su browser-use per Instagram.

## Cosa consiglio
1. **Non costruire un agente con browser per leggere i reel** (fase 1). Usare attori Apify per i metadati e i sottotitoli, come già previsto. Il browser resta fuori.
2. **Tenere due attori TikTok e due per Instagram** come riserva. Il confronto dei prezzi tra attori va fatto su Apify quando l'host sarà raggiungibile.
3. **Copiare il formato di scheda** (autore, data, URL, hook, consigli, livello di prova, tag) dal benchmark delle app consumer. Il formato è nostro, il prodotto no.
4. **Valutare reel-relay come riferimento per un canale a più vie** (scorciatoia iOS e Telegram). Per l'app serve il nostro Worker, non un tunnel verso casa. Se un giorno il Worker è bloccato su Instagram, reel-relay sul PC di casa è la riserva.
5. **Aggiungere il bot Telegram** alla lista delle fonti di ingresso (gratis, risposta immediata, nessuna revisione). Coerente con la nota su Comando Rapido.
6. **Aprire le pagine bloccate** (n8n.io, make.com, apify.com, docs.browser-use.com, hyperbrowser.ai, YouTube) per verificare prezzi, date e stato dei template. Richiede che l'utente le aggiunga alla rete dell'ambiente: fino ad allora sono [NV].
7. **Non usare il webhook IFTTT "nuovo post"**: scatta alla pubblicazione, non alla condivisione.

## Verifica ondata 2 (2026-12-04)

Esito: 8 ricerche riuscite su 15 richieste. Dopo 6 ricerche web e 2 letture di pagina il budget di ricerca della sessione si è esaurito, e n8n.io non risolve da questo ambiente. Le affermazioni non verificate restano [NV] e vanno riprese con un nuovo giro di ricerca.

| Affermazione | Esito | Fonte | Nota |
|---|---|---|---|
| reel-relay è MIT, 14 stelle, 9 commit, nessuna release | confermata | github.com/siemd2/reel-relay (pagina letta) | 9 commit tutti del 16 lug 2026; 1 issue aperta |
| reel-relay usa yt-dlp fino a 720p, ~30 keyframe con ffmpeg, Groq whisper-large-v3 solo come fallback | confermata | README su GitHub + listing Glama (stessa descrizione) | due fonti indipendenti |
| "Instagram limita gli IP datacenter"; l'autore dice che una VM cloud gratuita funziona per uso personale | confermata come dichiarazione dell'autore | README su GitHub | non è un test: resta un dato da provare sul nostro Worker |
| reel-relay supporta cookie di Instagram via `YTDLP_COOKIES_FROM_BROWSER` | confermata | README su GitHub | opzionale; rischio per l'account, da non usare con l'account principale |
| Template n8n 20912 scrive su Notion | **smentita** | snippet n8n.io 20912 | la destinazione è la risposta su Telegram; Notion è nel template 21770 |
| Template 20912 costa ~0,01 $ per reel (Apify) | ancora NV | snippet n8n.io | pagina non aperta, prezzo non letto sulla pagina |
| Template 21770: Telegram + Apify + OpenAI → Notion, riassunto in italiano | confermata (snippet) | snippet n8n.io 21770 | una sola fonte, pagina non aperta |
| Peter-SB/n8n-ai-instagram-scraper usa Instaloader, Whisper locale, GPT-4.1-mini | parzialmente confermata | repo via snippet | Whisper è opzionale; README contraddittorio su openai-whisper / fast-whisper; Flask |
| Peter-SB scrive su Google Sheets | ancora NV | — | non compare nei risultati |
| Peter-SB: Instagram blocca IP datacenter | ancora NV | — | non compare nei risultati |
| Stato di manutenzione di Peter-SB | ancora NV | — | nessuna data trovata |
| Template Make 18386 (TikTok → Notion, Apify, OpenAI) ancora attivo | ancora NV | — | ricerca non eseguita (budget) |
| Guida Make 2026 con modulo OpenAI "Generate a Transcription" | ancora NV | — | ricerca non eseguita (budget) |
| GetTranscribe: prezzo e integrazione Notion | ancora NV | — | ricerca non eseguita (budget) |
| Attori Apify TikTok: ~0,009 $ e 1,70 $/1000 | ancora NV | — | ricerca non eseguita (budget); pagine Apify non risolte |
| Comando Apify MCP per Claude Code | ancora NV | — | ricerca non eseguita (budget) |
| browser-use: cookie di profilo scadono in ~7 giorni | ancora NV | — | ricerca non eseguita (budget) |
| Stagehand: Instagram rileva il headless | ancora NV | — | ricerca non eseguita (budget) |
| Video YouTube: titoli, canali e date | ancora NV | snippet di ricerca | non verificati; la ricerca YouTube ha trovato soprattutto strumenti di marketing (OpusClip, Klap, Kapwing), non i tutorial in tabella |
| "How to Transcribe Instagram Reels to Text Free" (z3wAG48cHrI) | ancora NV | — | nessuno snippet che lo confermi |
| Nuove fonti trovate: SousVid (MIT, Docker, ricette da reel) e ClawdBites (skill per ricette da reel) | nuove, da aprire | snippet GitHub | aggiunte alla tabella come voci 22 e 23 |
| Apify, prodotti "transcript" per Instagram (pikoulas, tubetext, ethereal_wool, fetch_cat, sian.agency) | nuove, non verificate | snippet Apify | candidati per la riserva di attori Instagram |

Domande aperte ancora da chiudere: prezzi reali degli attori Apify (con pagina aperta); data e stato del template 20912 e 21770; se Peter-SB è ancora mantenuto; se SousVid e ClawdBites funzionano con reel recenti.

## Verifica ondata 2-bis (2026-12-04)

- **SousVid** (github.com/leshicodes/SousVid): MIT, 18 stelle, 20 commit; usa OpenRouter (chiave `OPENROUTER_API_KEY`) per modelli come Gemini, Claude o GPT; se la didascalia contiene già la ricetta, salta Whisper. Data ultimo commit NV. Esito: risolta per licenza e chiavi, data NV.
- **ClawdBites** (github.com/kylelol/clawdbites): MIT, 0 stelle, 8 commit; Whisper locale senza chiave (`openai-whisper`); chiave del modello visione NV. La scansione automatica di ClawHub lo segnala come sospetto (snippet): per noi è un rischio di sicurezza da leggere prima di usarlo. Esito: parziale.
- Budget: vedi 07 e 01 (stesso turno).

## Fonti
- reel-relay, repo e pagina del connettore: https://github.com/siemd2/reel-relay ; https://glama.ai/mcp/servers/siemd2/reel-relay (letta; MIT, 14 stelle, 9 commit)
- Template n8n Telegram + Apify + OpenAI + Notion (20912): https://n8n.io/workflows/20912 (snippet di ricerca, pagina non aperta)
- n8n community, reel su Telegram con AssemblyAI: https://community.n8n.io/t/fully-automated-instagram-reels-to-content-workflow-using-n8n-telegram-assemblyai-and-openai-or-mistral/159788
- Repo Peter-SB, Instaloader + Whisper + Sheets: https://github.com/Peter-SB/n8n-ai-instagram-scraper
- Make template 18386 (TikTok → Notion, Apify, OpenAI): https://www.make.com/templates/18386-turn-video-urls-into-linkedin-posts-x-threads-notion-apify-openai ; comunità: https://community.make.com/t/from-tiktok-link-linkedin-draft-x-thread-in-minutes-notion-apify-openai-template/103046
- Make, guida TikTok (2023): https://www.make.com/how-to-guides/how-to-repurpose-tiktok-videos
- Make, guida ottobre 2026: https://www.make.com/how-to-guides/how-to-repurpose-your-content-across-every-social-platform-with-make-openai-and-blotato
- Zapier, template Instagram: https://zapier.com/templates/details/a6dea78b79654f646a6d3ea1acc0eb5bce18cc685b146a45662f19aa4e7ea105
- Pipedream, Social Fetch Get Transcript: https://pipedream.com/apps/social-fetch/actions/get-transcript
- Apify, attori trascrizione TikTok: https://apify.com/clockworks/tiktok-transcript-extractor ; https://apify.com/tubetext/tiktok-transcript ; https://apify.com/blue59/tiktok-transcript-ai
- Apify, analisi trascrizioni virali TikTok (blog): https://blog.apify.com/analyze-tiktok-viral-content-with-transcripts/
- Apify, Instagram Reel Analyzer (template n8n con contact sheet): https://apify.com/electrifying_haircut/instagram-reel-analyzer
- Hyperbrowser cookbook, browser-use con profili (Instagram): https://www.hyperbrowser.ai/cookbook/browser-use/browser-use-authed-flows (non aperta)
- Browser Use, autenticazione: https://docs.browser-use.com/cloud/guides/authentication.md (non aperta)
- Stagehand (Cloudflare docs): https://developers.cloudflare.com/browser-run/stagehand/
- GenieHelper, Stagehand e Instagram (avviso blocchi): https://www.mintlify.com/kismetkanceled/geniehelper/integrations/instagram
- Anthropic, computer use: https://platform.claude.com/docs/en/agents-and-tools/tool-use/computer-use-tool
- Anthropic, buone pratiche browser e computer use: https://claude.com/blog/best-practices-for-computer-and-browser-use-with-claude
- Scorciatoia iOS → OpenAI (repo): https://www.github.com/eduardostuart/ios-shortcut-openai-summarize
- Bot Telegram open source: https://github.com/jay7-tech/rila ; https://github.com/hovven/FlashGist ; https://github.com/dkubatko/reelcipe
- App consumer (marketing): https://apps.apple.com/app/id6758427839 (ChillNote) ; https://apps.apple.com/app/id6771043923 (Scrollshelf) ; https://apps.apple.com/app/id6756976446 (StashR) ; https://addons.mozilla.org/firefox/addon/reelnotes/ (ReelNotes)
- Obsidian, Reel2MD: https://community.obsidian.md/plugins/reel-to-md
- ColdIQ, reel salvati in Obsidian (guida con registrazione): https://coldiq.com/guides/reels-second-brain
- Video YouTube: vedi tabella sopra (tutti con data [NV]).
- Ondata 2 (2026-12-04): https://github.com/siemd2/reel-relay (letto); https://github.com/siemd2/reel-relay/commits/main (letto); https://glama.ai/mcp/servers/siemd2/reel-relay (snippet); https://n8n.io/workflows/20912-turn-instagram-reels-into-content-strategy-insights-with-telegram-apify-and-openai/ (snippet); https://n8n.io/workflows/21770 (snippet); https://github.com/Peter-SB/n8n-ai-instagram-scraper (snippet); https://github.com/leshicodes/SousVid (snippet); https://github.com/MikeCheng1208/BattleTree (skill ClawdBites, snippet)
