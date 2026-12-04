# 05 – Dal video del reel o del TikTok alla conoscenza

Ricerca del 2026-12-04 (ricercatore-social, tema: trascrizione e comprensione video).

Prezzi da snippet di ricerca e pagine di terze parti: quelli marcati [NV] (non verificato) vanno ricontrollati sulle pagine ufficiali. Le pagine ufficiali di ai.google.dev, developers.cloudflare.com, apify.com e docs.supadata.ai non erano raggiungibili dalla rete di questo ambiente (DNS bloccato): i numeri ufficiali sono quindi da confermare.

## Sintesi
1. Il video mp4 va già bene a Gemini: un'unica chiamata legge audio, fotogrammi e testo a schermo. Per il nostro caso non serve un OCR separato né un servizio video dedicato.
2. Trascrivere 300 video da 60 s (5 ore di audio) costa tra 0 e circa 1,3 $/mese con i servizi ASR: Whisper su Workers AI resta nei 10.000 neuroni gratuiti al giorno.
3. Il costo di Gemini per 300 video è circa 1 $/mese a pagamento; il free tier regge se restiamo sotto circa 40 video al giorno (osservato dal Worker nel progetto, vedi `../social-instagram-tiktok.md`).
4. Rischio da controllare: il limite inline di Gemini è probabilmente 100 MB per richiesta (annuncio Google di gennaio 2026, citato dai risultati di ricerca [NV]). Il 20 MB è della documentazione Firebase AI Logic, che è indietro. Con 100 MB il codice (fino a 18 MB di file, circa 24 MB in base64) è sotto soglia. Resta da provare con un file reale di 16–20 MB.
5. Raccomandazione: tenere Gemini come motore principale, aggiungere una trascrizione Whisper su Workers AI (gratuita, stessa piattaforma) come archivio testuale e come riserva quando la quota Gemini è esaurita. Escludere Twelve Labs (circa 13 $/mese) e OCR a frame (da 4 a 25 $/mese).

## Strumenti e fonti

| Strumento | Cosa fa | Costo per 300 video da 60 s (5 h) | Stato | Rilevanza per noi |
|---|---|---|---|---|
| **Gemini Flash** (video + audio, una chiamata per video) | Trascrizione, consigli, testo a schermo, timestamp | Circa 0,9–1,2 $/mese a pagamento (1,8–2,3 M token; 0,50 $/M input da terza parte [NV]). Free tier: 0 $ ma quota limitata | Funziona (già in uso) | **Motore principale** |
| **Whisper large-v3-turbo su Cloudflare Workers AI** | Solo audio → testo (con timestamp) | **0 $**: 300 min × 46,63 neuroni = circa 14.000 neuroni/mese, circa 470/giorno contro 10.000 gratuiti/giorno. Oltre: circa 0,0005 $/min | Funziona (doc Cloudflare, verificato [V]) | **Consigliato** come archivio testuale e riserva |
| Groq whisper-large-v3-turbo | Stessa famiglia, API veloce | circa 0,20 $/mese (0,04 $/h [NV]) | Free tier con limiti non chiari [NV] | Riserva secondaria |
| OpenAI gpt-4o-mini-transcribe | Trascrizione | circa 0,90 $/mese (0,003 $/min [NV, stima]). whisper-1: circa 1,80 $ | Alcune fonti dicono che è dismesso il 2027-02-26 [NV] | Non prioritario |
| AssemblyAI Universal-2 / Universal-3.5 Pro | Trascrizione con diarizzazione (+0,02 $/h) | 0,75 $ / 1,05 $ [NV] | Funziona | Solo se servono più parlanti |
| ElevenLabs Scribe (batch) | Trascrizione | circa 1,00 $ (0,20 $/h, changelog nov. 2026 [NV]) | Funziona | Alternativa a pagamento |
| Deepgram Nova-3 (batch) | Trascrizione | circa 1,30 $ (0,26 $/h [NV]) | Funziona | Non prioritario |
| **Supadata** (API unica per TikTok, Instagram, YouTube) | Sottotitoli nativi se presenti, altrimenti AI | Video nativi: 1 credito. Generati: 2 crediti/min = 600 crediti/mese. Piano Basic (circa 5 $, 300 crediti) non basta; Pro (circa 17 $, 3.000 crediti) sì [piani NV] | Free 100 crediti/mese per TikTok [NV] | Buono per TikTok con sottotitoli nativi; costoso se si genera |
| Apify, attori di trascrizione TikTok/Instagram | Testo, SRT/VTT, a volte con trascrizione AI | 1–2 $/1000 risultati: circa 0,30–0,60 $/mese, scraping escluso [NV] | Varia per attore | Già usiamo Apify per scaricare il video |
| Twelve Labs (indicizzazione + Pegasus) | Ricerca e analisi video | Indicizzazione 0,042 $/min = 12,60 $ + infrastruttura 0,45 $ per 300 min, circa 13 $/mese [terza parte] | Free tier: 600 minuti [NV] | **Scartato**: più caro di Gemini e non dà più informazione utile |
| OCR Google Cloud Vision | Testo sovrimpresso da immagini | 1 frame ogni 5 s = 3.600 unità/mese → circa 3,90 $ (1.000 gratis, poi 1,50 $/1000 [NV]). 1 fps → 18.000 unità → circa 25,50 $ | Funziona | **Non serve**: Gemini legge il testo a schermo |
| Tesseract / PaddleOCR (self-hosted) | OCR open source (Apache 2.0) | 0 $ di licenza; serve un server (un container Cloudflare o il PC di casa) | Funziona | Solo se il testo a schermo diventa critico e Gemini non basta |
| Claude con fotogrammi estratti (ffmpeg) | Frame + trascrizione inviati come immagini | Un frame 512×384 costerebbe circa 260 token [formula ⌈w/28⌉×⌈h/28⌉, da terza parte]: 60 frame ≈ 16.000 token per video, più del doppio di Gemini, senza audio nativo | Funziona (nessun input video nativo nell'API) | Solo come riserva o per ragionare sul testo |

Fonti per la tabella: ricerca su Supadata (docs e pagine di prodotto), Apify Store (Instagram Reel Transcriber, TikTok Transcript actors), Cloudflare Workers AI (pagina modello whisper-large-v3-turbo tramite snippet), Groq pricing (snippet da più siti), Deepgram, AssemblyAI, ElevenLabs e OpenAI pricing (snippet da siti di terze parti, da confermare).

## Dettagli

### 1. Sottotitoli e trascrizioni native
- **Instagram**: non esiste un file di sottotitoli scaricabile da API ufficiali. Il Graph API non ha endpoint per le trascrizioni. Ogni trascrizione Instagram è generata dall'audio (Supadata, Apify). Le didascalie automatiche che l'app mostra non si esportano in modo ufficiale [NV]. Verificato: l'estrattore Instagram di yt-dlp non produce mai sottotitoli [V]. Il Graph API non è stato verificato [NV].
- **TikTok**: in alcuni casi esistono sottotitoli nativi (generati o caricati dall'autore). Supadata li usa se presenti e genera l'audio solo come riserva [NV, Supadata non raggiungibile]. Il codice di yt-dlp nel ramo principale legge i sottotitoli da tre punti: le auto-caption dell'app (`auto_captions`), `cla_info` e `subtitleInfos` della pagina web [V, vedi Verifica ondata 2]. Quindi l'idea che non siano nel ramo principale è smentita. Non è ancora chiaro se si attivano con un'opzione: il gate sta nella classe base, non visibile. Il codice mette le auto-caption nel dizionario dei sottotitoli normali, quindi con yt-dlp conviene provare anche `--write-subs`, oltre a `--write-auto-subs` [NV]. Il comando utile è `yt-dlp --list-subs` su un URL di prova.
- **YouTube**: non nel tema, ma stessa logica (sottotitoli reali contro automatici, vedi `../youtube.md`).

### 2. Trascrizione dell'audio
- Whisper large-v3-turbo è il modello più economico e rapido tra quelli provati. A 60 s per clip il minimo di fatturazione di Groq (10 s per richiesta) non pesa.
- Su Workers AI l'audio va inviato in base64 nel campo `audio`. Il base64 aggiunge circa il 33% alla dimensione. Il limite preciso di dimensione non è confermato (una segnalazione parla di 25 MB [NV]). Confermato invece il limite di richieste: 720 richieste al minuto per il task Automatic Speech Recognition (doc Cloudflare, limiti della piattaforma [V]).
- Workers AI gira dentro Cloudflare, quindi evita il blocco "User location is not supported" che colpisce Gemini dai Worker (vedi `../youtube.md`).

### 3. Comprensione video multimodale
- **Gemini** accetta mp4 inline o via Files API. Token per secondo (fonti discordanti, da verificare sulla pagina ufficiale):
  - Gemini 3, risoluzione low: 70 token per fotogramma (circa 70 token/s a 1 fps). Audio circa 25–32 token/s.
  - Modelli precedenti: 66 token per fotogramma a low, 258 a default. Le pagine Google più recenti citano circa 100 token/s a low.
  - Totale per 60 s: circa 6.000–7.800 token. Con `mediaResolution: LOW` il video resta sotto i 10.000 token.
- **Limiti Files API**: 2 GB per file, 48 ore di conservazione, 20 GB per progetto (snippet che citano la doc Google; pagina non aperta [NV]). Il post di terze parti che parla di 5 GB per file è contraddetto da questi snippet [NV].
- **Limiti inline**: la doc Firebase AI Logic parla ancora di 20 MB sulla richiesta totale, ma è indietro. Un annuncio Google di gennaio 2026 porta il limite a 100 MB in base64, con 50 MB per i PDF [NV, da snippet]. Un'altra fonte consiglia la Files API oltre circa 70 MB [NV].
- **Free tier**: una fonte parla di circa 20 richieste al giorno per Flash e 500 per Flash-Lite [NV]. La doc ufficiale non pubblica una tabella per modello (snippet). Le fonti di terze parti sono in conflitto: 1.500 richieste al giorno per 2.5 Flash in un thread del forum Google, 20 al giorno per un modello 3.x in un altro thread, entrambi aneddotici [NV]. Il numero 20 non è confermato. Il progetto ha osservato circa 40 video in 24 ore prima dei 429. Il dato del progetto vale più delle fonti esterne.
- **Twelve Labs**: indicizza il video e poi interroga con ricerca semantica. Per il nostro scopo (estrarre consigli da ogni video una volta) è un doppione costoso.

### 4. Tecniche di estrazione (come lo fanno altri)
- **Vid2Coach** (arXiv 2506.00717): trascrizione Whisper → LLM raggruppa le frasi in passi → fotogrammi campionati attorno ai timestamp di ogni passo → VLM. Nota utile: nei video di coaching la narrazione contiene molti consigli di marketing e pubblicità, da filtrare.
- **DenseStep2M** (arXiv 2604.26565): segmentazione in inquadrature, filtro dei segmenti non pertinenti, poi frame + trascrizione locale + titolo dati a un LLM multimodale.
- **Verifica di affermazioni sanitarie** (report universitario, YouTube): estrazione di affermazioni atomiche verificabili, separazione tra professionisti e influencer. Utile per la nostra regola di qualità delle prove.
- **Agentic_Fitness_Coach** (GitHub): schema di classificazione per pagina (esercizio, cardio, glossario, consiglio, pubblicità). Schema prima, estrazione dopo.
- Pattern comune: trascrizione e frame allineati per timestamp → filtro (pubblicità, vlog, ranking di integratori) → estrazione con schema JSON in cui ogni consiglio cita il segmento sorgente (timestamp).
- Nessuna fonte riporta numeri di valutazione per l'estrazione di consigli fitness [NV].

### 5. Costo per 300 video da 60 s al mese (riepilogo)

| Scenario | Costo stimato |
|---|---|
| Solo Gemini a pagamento | circa 1 $ |
| Gemini sul free tier (fino a circa 40 video/giorno) | 0 $ (con 429 nei giorni di picco) |
| Gemini + Whisper su Workers AI | circa 1 $ (Whisper 0 $) |
| Supadata senza sottotitoli nativi | circa 17 $ (piano Pro) |
| Twelve Labs | circa 13 $ |
| OCR Google Vision a 1 fps | circa 25 $ |

## Novità e tendenze
- Le API ufficiali di Meta e TikTok non danno trascrizioni: il mercato è di scraper e servizi terzi, con prezzi in calo (es. ElevenLabs, batch da 0,40 a 0,22 $/h secondo una fonte [NV]).
- Gemini Flash-Lite sta diventando la scelta economica per testo lungo. Gemini 3 riduce i token per fotogramma (70 contro 258).
- Gli attori Apify cambiano spesso: tenere un secondo fornitore come riserva (già previsto nella nostra pipeline).
- OpenAI sembra voler sostituire gpt-4o-mini-transcribe con un modello più economico entro il 2027 [NV].

## Cosa consiglio
1. **Tenere Gemini sul video** (già in produzione). Una chiamata copre audio, fotogrammi e testo a schermo. Non aggiungere OCR né Twelve Labs.
2. **Verificare la soglia inline**: il codice invia inline fino a 18 MB di file, che in base64 diventano circa 24 MB. Se il limite di 20 MB sulla richiesta è ancora in vigore, la chiamata fallisce con 413. Abbassare la soglia a circa 14 MB di file, oppure usare sempre la Files API. Da verificare alla prima run reale, guardando i log.
3. **Aggiungere la trascrizione Whisper su Workers AI** come passo separato e gratuito: salvare il testo con timestamp in D1. Serve a tre cose: ricerca nel testo senza ripagare il video, riserva quando Gemini risponde 429/503 (un'estrazione testuale con Gemini Flash-Lite costa centesimi), confronto di qualità.
4. **Provare i sottotitoli nativi di TikTok prima di trascrivere** (`yt-dlp --list-subs`, o il campo testo dell'attore Apify). Quando ci sono, sono gratuiti e più precisi. [NV]
5. **Prompt di estrazione**: filtrare prima la pertinenza (vlog, pubblicità, ranking di integratori), poi estrarre consigli con schema JSON che richiede timestamp e citazione del segmento. Separare i consigli dai messaggi commerciali del creator.
6. **Budget**: lasciare la spesa di Gemini sotto 3 $/mese e Apify sotto i 5 $ gratuiti. Registrare le voci in `docs/knowledge/costi.md` quando si decide di adottarle (Whisper su Workers AI, eventuale Gemini a pagamento).
7. **Non adottare**: Twelve Labs (13 $/mese per una funzione che già abbiamo), OCR a frame (25 $/mese a 1 fps), Claude con fotogrammi (circa il doppio dei token di Gemini e senza audio nativo).

## Domande aperte
- Qual è il limite inline reale oggi (20 o 100 MB)? Serve un test con un file di 16–20 MB.
- Il free tier Gemini per file caricati è davvero circa 20 richieste/giorno per Flash? Il progetto osserva circa 40 video al giorno: da chiarire con AI Studio.
- Su quali creator i sottotitoli nativi di TikTok esistono davvero? Va misurato su un campione.
- Il limite di dimensione di Whisper su Workers AI non è confermato.
- Prezzi ufficiali di Gemini, Cloudflare e Apify: da confermare quando le pagine saranno raggiungibili (vanno aggiunti gli host all'ambiente). Cloudflare: il prezzo Whisper è già confermato (vedi sotto).
- Gemini 2.5: le date di dismissione sono in conflitto (16 ottobre 2026 per 2.5 Flash in una versione della pagina deprecazioni, "nessuna data" in quella più recente; 20 ottobre 2026 per 2.5 Flash-Lite su Vertex). Quale modello usa il Worker del progetto, e resta disponibile? Vedi verifica ondata 2-bis.
- Il limite inline reale (20 o 100 MB) va provato con un file reale di 16–20 MB.

## Verifica ondata 2 (2026-12-04)

Metodo: ricerca di conferma su codice e doc su GitHub (raw), snippet di ricerca e pagine di terze parti. Molti host ufficiali non si risolvono da questo ambiente (ai.google.dev, blog.google, developers.cloudflare.com, groq.com, developers.openai.com, supadata.ai, community.cloudflare.com, firebase.google.com): per quelle affermazioni resta [NV]. Il budget di ricerca web è finito dopo 6 query: non è stato aggirato.

| Affermazione | Esito | Fonte | Nota |
|---|---|---|---|
| Whisper large-v3-turbo: 46,63 neuroni al minuto, 0,0005 $ al minuto | confermata [V] | doc Cloudflare pricing (repo cloudflare-docs), snippet della pagina pricing | La pagina modello dà 0,00051 $: differenza trascurabile. Un articolo dice che i neuroni non sarebbero più l'unità di fatturazione: usare la conversione come stima |
| Whisper: 10.000 neuroni gratuiti al giorno | confermata [V] | doc Cloudflare pricing (repo) | Il nostro uso (circa 470 al giorno) resta sotto: 0 $ |
| Whisper: limite di richieste | confermata [V] (nuovo) | doc Cloudflare limiti (repo) | 720 richieste al minuto per Automatic Speech Recognition |
| Whisper: dimensione massima del file 25 MB | ancora NV | segnalazione community | Pagina community non raggiungibile |
| Gemini: inline 20 MB sulla richiesta | smentita (superata) | doc Firebase AI Logic (indietro), snippet che riporta l'annuncio Google | Il 20 MB è un valore vecchio |
| Gemini: inline 100 MB per richiesta, 50 MB per PDF, in base64 | probabile, ancora NV | snippet di ricerca che citano blog Google e doc file input | Pagine Google non raggiungibili; i repo SDK su GitHub non riportano numeri |
| Gemini: Files API 2 GB per file, 20 GB per progetto, 48 ore | ancora NV (probabile) | snippet che citano la doc Google | Pagina non aperta |
| Files API: 5 GB per file (terze parti) | smentita [NV] | snippet della doc Google (2 GB) | Vedi riga sopra |
| Gemini free tier: circa 20 richieste al giorno Flash, 500 Flash-Lite | ancora NV, fonti in conflitto | snippet; thread del forum Google (aneddoti) | La doc ufficiale non ha tabella per modello. Un thread indica 1.500 al giorno per 2.5 Flash |
| Gemini: token per fotogramma (70 a low, 258 a default) e per secondo (circa 100 a low) | ancora NV | cookbook su GitHub senza numeri | Pagine Google non raggiungibili |
| TikTok: sottotitoli in `subtitleInfos` e `claInfo` | confermata in parte [V] | codice yt-dlp (`yt_dlp/extractor/tiktok.py`, ramo master) | Nel codice il nome è `cla_info`. Le fonti sono tre: `auto_captions` dell'app, `cla_info`, `subtitleInfos` della pagina web |
| TikTok: l'estrattore non riempie i sottotitoli se non si chiede (non nel ramo principale) | smentita in parte [V] | stesso codice | Il codice è nel ramo principale. Il gate nella classe base (`extract_subtitles`) non è visibile: resta NV |
| TikTok: sottotitoli presenti nei nostri video | ancora NV | — | Va misurato su un campione di creator |
| Instagram: nessun sottotitolo scaricabile | confermata per yt-dlp [V] | codice yt-dlp (`instagram.py`, nessun campo `subtitles`) | Graph API: non verificato [NV] |
| Groq free tier, prezzi Deepgram, AssemblyAI, ElevenLabs, Twelve Labs, Google Vision | ancora NV | — | Siti non raggiungibili o non cercati |
| OpenAI gpt-4o-mini-transcribe dismesso il 2027-02-26 | ancora NV | — | developers.openai.com non raggiungibile |
| Supadata: piani e crediti (600 al mese per 2 crediti al minuto generato) | ancora NV | — | supadata.ai non raggiungibile |
| Gemini 2.5: dismissione il 16 ottobre 2026 | ancora NV | snippet | Va verificato sulla doc del modello usato dal Worker |

## Fonti (URL)
- Supadata, Instagram transcript: https://supadata.ai/instagram-transcript
- Supadata, TikTok transcript API: https://supadata.ai/tiktok-transcript-api
- Supadata, docs get transcript (pagina non raggiungibile, citata dai risultati): https://docs.supadata.ai/get-transcript
- Apify, Instagram Reel Transcriber: https://apify.com/kennyvws/reel-transcriber
- Apify, TikTok Transcript actors: https://apify.com/tracefetch/tiktok-transcript , https://apify.com/kaitoeasyapi/tiktok-video-transcript-subtitles-scraper
- Apify, Instagram Reel Scraper: https://apify.com/apify/instagram-reel-scraper
- Cloudflare Workers AI, whisper-large-v3-turbo: https://developers.cloudflare.com/workers-ai/models/whisper-large-v3-turbo/
- Cloudflare community, limiti richieste Speech Recognition: https://community.cloudflare.com/t/workers-ai-speech-recognition-request-limits/662925
- Gemini API, video understanding (pagina non raggiungibile, citata dai risultati): https://ai.google.dev/gemini-api/docs/video-understanding
- Gemini 3, media resolution: https://ai.google.dev/gemini-api/docs/generate-content/media-resolution
- Gemini, Files API e limiti: https://ai.google.dev/gemini-api/docs/interactions/file-input-methods
- Blog Google, limiti dei file Gemini: https://blog.google/innovation-and-ai/technology/developers-tools/gemini-api-new-file-limits/
- Firebase AI Logic, limiti di richiesta: https://firebase.google.com/docs/ai-logic/input-file-requirements
- Groq, Whisper pricing (riassunto di terze parti): https://www.eesel.ai/blog/groq-pricing
- OpenAI Whisper pricing (riassunto di terze parti): https://www.wireflow.ai/blog/openai-whisper-api-pricing
- Deepgram Nova-3 pricing (riassunto di terze parti): https://convertaudiototext.com/blog/deepgram-nova-3-explained
- AssemblyAI pricing (riassunto di terze parti): https://www.cartesia.ai/learn/assemblyai-pricing
- ElevenLabs Scribe pricing (riassunto di terze parti): https://www.datastudios.org/post/elevenlabs-scribe-v3-live-speech-to-text-27-percent-fewer-errors-0-20-per-hour
- Twelve Labs pricing (riassunto di terze parti): https://toolradar.com/tools/twelve-labs
- Google Cloud Vision pricing (riassunto di terze parti): https://altounlockpdf.com/blog/ocr-api-comparison/
- yt-dlp, impersonate e sottotitoli TikTok: https://github.com/yt-dlp/yt-dlp , https://github.com/bradautomates/claude-video/issues/268
- Claude con frame video (esempi della community): https://github.com/dreamers-laboratory/video-input-to-modern-llm
- Vid2Coach: https://arxiv.org/pdf/2506.00717
- DenseStep2M: https://arxiv.org/pdf/2604.26565
- Agentic_Fitness_Coach: https://github.com/abdelrahmanmsamir41/Agentic_Fitness_Coach
- Verifica di affermazioni in trascrizioni YouTube (report universitario): https://cis.temple.edu/~pwang/5603-AI/Project/2025F/Nilizadeh/AI_project_report-1.pdf
- Verifica ondata 2: Cloudflare pricing (raw): https://raw.githubusercontent.com/cloudflare/cloudflare-docs/production/src/content/docs/workers-ai/platform/pricing.mdx ; Cloudflare limiti (raw): https://raw.githubusercontent.com/cloudflare/cloudflare-docs/production/src/content/docs/workers-ai/platform/limits.mdx ; yt-dlp TikTok (raw): https://raw.githubusercontent.com/yt-dlp/yt-dlp/master/yt_dlp/extractor/tiktok.py ; yt-dlp Instagram (raw): https://raw.githubusercontent.com/yt-dlp/yt-dlp/master/yt_dlp/extractor/instagram.py ; Gemini js-genai README (raw, nessun limite): https://raw.githubusercontent.com/googleapis/js-genai/main/README.md
- Verifica ondata 2-bis: Cloudflare Browser Run limiti (raw): https://raw.githubusercontent.com/cloudflare/cloudflare-docs/production/src/content/docs/browser-run/limits.mdx ; Cloudflare Containers (raw): https://raw.githubusercontent.com/cloudflare/cloudflare-docs/production/src/content/docs/containers/index.mdx ; Cloudflare prezzi Workers (raw): https://raw.githubusercontent.com/cloudflare/cloudflare-docs/production/src/content/docs/workers/platform/pricing.mdx ; Gemini js-genai types (raw): https://raw.githubusercontent.com/googleapis/js-genai/main/src/types.ts ; Gemini cookbook video (raw): https://raw.githubusercontent.com/google-gemini/cookbook/main/quickstarts/Video_understanding.ipynb ; ricerche: discussioni forum Google (Files API 5 GB vs 2 GB; free tier 2.5 Flash; ritiro 2.5 Flash-Lite), snippet pagine ai.google.dev (non aperte)

## Verifica ondata 2-bis (2026-12-04)

Metodo: ricerca web (7 query) e pagine raw su GitHub. ai.google.dev e developers.cloudflare.com non si risolvono da questo ambiente: le affermazioni sui quei domini restano NV. `js-genai` non riporta limiti di dimensione. Il cookbook non cita limiti.

| Domanda | Esito | Fonte | Nota |
|---|---|---|---|
| Gemini: limite inline per richiesta (20 o 100 MB) | **Ancora NV, fonti in conflitto** | snippet della pagina video (tabella "<100 MB" per inline e "20 MB totali" altrove); doc Firebase AI Logic (20 MB) | Il 100 MB non è confermato: va provato con un file di 16–20 MB. Per ora il codice resti sotto 14 MB di file |
| Gemini: Files API 2 GB per file, 48 ore | **2 GB probabile, ancora NV**; 48 ore **NV** | snippet della pagina video; cookbook e js-genai senza numeri | Il 5 GB di terze parti resta smentito dal 2 GB dello snippet |
| Gemini: Files API 20 GB per progetto | **Ancora NV** | snippet; forum: il 20 GB è storage totale del progetto | Interpretazione del forum, non ufficiale |
| Gemini: free tier RPD Flash e Flash-Lite | **Ancora NV** | pagina rate limits non aperta; snippet dicono che i valori si leggono in AI Studio; forum: 1.500/giorno per 2.5 Flash (con grounding), 500 per un Preview | Nessun valore ufficiale per modello trovato. Il dato osservato dal progetto (circa 40 video/giorno) resta il riferimento |
| Gemini: dismissione 2.5 Flash e Flash-Lite | **Ancora NV, date in conflitto** | snippet della pagina deprecazioni (16 ott 2026 in una versione, "nessuna data" in un'altra); Vertex: 20 ott 2026 per Flash-Lite; forum: 404 il 9 luglio 2026, poi di nuovo disponibili | Da controllare sulla pagina live e sul modello del Worker |
| Gemini: `youtube.com/shorts/...` come `file_uri` | **Ancora NV** | cookbook e snippet: solo `youtube.com/watch?v=` | Test diretto: una chiamata con un URL shorts |
| Gemini: YouTube come sorgente | Confermata in parte [V] per snippet | snippet della pagina video | Free: massimo 8 ore di video YouTube al giorno; a pagamento senza limite di durata. Video solo pubblici (doc storica, da verificare) |
| Whisper: dimensione massima audio su Workers AI | **Ancora NV** | `workers-ai/platform/limits.mdx` (raw): nessun limite di file; pagina modello: 404 nel raw | 25 MB è di Mittwald, 100 MB di Groq: non sono limiti Cloudflare. Cloudflare suggerisce chunk da circa 1 MB nel tutorial |
| Whisper: 720 richieste/min | **Confermata [V]** | `workers-ai/platform/limits.mdx` (raw) | — |
| Cloudflare Browser Run, limiti Free | **Risolta [V]** (vedi file 16) | `browser-run/limits.mdx` (raw) | 10 min/giorno; 3 browser concorrenti |
| Cloudflare Containers, Free | **Risolta [V]** (vedi file 16) | `containers/index.mdx`, `workers/platform/pricing.mdx` (raw) | Solo Workers Paid (5 $/mese): nessuna quota Free |

Conseguenze per il progetto:
1. Il piano di codice resta: Gemini sul video, con soglia inline prudente (circa 14 MB di file) fino alla prova con un file reale.
2. Whisper: il limite di dimensione va provato con un file di 60 s e uno di 10 min; il chunking è già un'opzione.
3. Prima di fidarsi della quota Gemini, leggere la pagina rate limits dal vivo in AI Studio e registrare il valore nel file costi.

## Free tier Gemini: numeri (ondata 7)

Ricerca del 2026-12-04 (ricercatore-social). Budget: 14 WebSearch, poi WebFetch.

Esito in breve: **nessun numero ufficiale per modello** (RPM, TPM, RPD) è stato letto. Le pagine ufficiali (ai.google.dev, blog.google, discuss.ai.google.dev, archive.org) non si risolvono da questo ambiente: ogni affermazione sotto viene da snippet di ricerca o da pagine di terze parti. Tutto resta [NV]. Per il piano di costi conta la verifica diretta in AI Studio (aistudio.google.com/rate-limit), non questi dati.

### Tabella dei valori trovati

| Tema | Valore trovato | Fonte e tipo | Affidabilità | Stato |
|---|---|---|---|---|
| RPM / TPM / RPD free per modello (Gemini 3 Flash, Flash-Lite) | Non trovati | Pagina rate-limits non aperta; snippet senza tabella | — | [NV] |
| RPD free Flash 3.x | 20 al giorno | Un thread del forum Google con errore 429 "per-project, per-model daily limit" | Bassa (aneddoto) | [NV] |
| RPD free Flash-Lite | 500 al giorno | Già in ondata 2-bis, fonte non trovata di nuovo | Bassa | [NV] |
| RPD / RPM / TPM free 2.5 Flash | 1.500 RPD, 15 RPM, 1 M TPM | Snapshot di una pagina prezzi di terze parti (LiteLLM docs non lo riportano) | Bassa-media, può essere vecchio | [NV] |
| Reset dei limiti giornalieri | Mezzanotte Pacific Time | Snippet concordanti (più copie della pagina rate-limits) | Media | [NV] |
| Limiti per progetto, non per chiave API | Per progetto | Snippet concordanti | Media | [NV] |
| Ore di video YouTube al giorno (free) | **8 ore**, a pagamento nessun limite di durata | Snippet della pagina video-understanding, due copie concordanti; un thread forum conferma la voce | Media-alta: è la stessa cifra in più copie | [NV] |
| Video YouTube: solo pubblici, un video per richiesta | Sì | Snippet della pagina video | Media | [NV] |
| Limite inline per richiesta | **100 MB** in base64 (PDF 50 MB), passato da 20 MB a 100 MB | Snippet della pagina file-input-methods (copia più volte) e titolo dell'annuncio sul blog Google (gennaio 2026) | Media-alta: il valore è coerente in più fonti, ma non l'ho letto in pagina | [NV] |
| Limite inline vecchio | 20 MB | Doc Firebase AI Logic (non aggiornata) | Superata | — |
| Files API: dimensione per file | 2 GB (free e paid) | Snippet della pagina file-input-methods; un thread forum: un upload da 5 GB rifiutato con limite 2 GiB | Media | [NV] |
| Files API: totale per progetto | 20 GB (un thread lo chiama "paid") | Snippet e forum: interpretazione discorde (per progetto o solo paid) | Bassa | [NV] |
| Files API: conservazione | 48 ore | Snippet della pagina file-input-methods | Media | [NV] |
| Dismissione 2.5 Flash | 16 ottobre 2026 in alcune copie; "nessuna data annunciata" in copie più recenti | Snippet della pagina deprecazioni: versioni diverse | Bassa: versioni contraddittorie | [NV] |
| Dismissione 2.5 Flash-Lite | 16 ottobre 2026 (API), 20 ottobre 2026 (Vertex AI) | Snippet della pagina deprecazioni e del lifecycle Vertex; thread forum | Bassa-media | [NV] |
| Contraddizione 2.5 | Un thread riporta 404 "NOT_FOUND" su 2.5 Flash e Flash-Lite già dal 9 luglio 2026 | Post di sviluppatore | Bassa, ma utile | [NV] |
| Modelli successori indicati | 3.1 Flash-Lite, poi 3.5 Flash-Lite e 3.8 Flash | Snippet di pagine deprecazioni più recenti | Bassa: alcuni nomi ("3.8 Flash", "Gemini 4 Argon") non li riconosco e sembrano pagine cache incoerenti | [NV] |
| Free tier per l'UE/SEE/CH/UK | Termini: in SEE, Svizzera e UK si può usare **solo Paid Services** per i client API rivolti agli utenti. Una FAQ di billing dice invece che il free tier è disponibile in molte regioni, EEA incluso | Termini archiviati (2025) e thread forum con risposta di staff; FAQ billing (snippet) | Media per i termini; FAQ in conflitto | [NV] |
| Errore di località con billing attivo | 400 "User location is not supported" anche su piano Tier 1 da VPS nei Paesi Bassi | Thread forum (2026) | Media come segnalazione | [NV] |
| Uso dei dati per migliorare i prodotti (free) | **Sì**: il contenuto inviato e le risposte vengono usati per migliorare i prodotti Google; revisori umani possono leggerli. Il paid no | Termini "Gemini API Additional Terms" (copie archiviate 2025 e anteprima più recente, snippet) | Media-alta: stesso contenuto in più versioni | [NV] |

### Cosa cambia per noi

1. **Dati sanitari sul free tier.** Il free tier usa i nostri input per migliorare Google e può farli leggere a persone. I video dei creator sono pubblici, quindi il rischio è basso. Ma le richieste che contengono dati personali o di salute (peso, dieta, allenamenti dell'utente) non devono passare dal free tier. Le guide Google stesse lo sconsigliano per dati sensibili. Questo vale per la fase di coach, non solo per la trascrizione.
2. **Utenti in Italia.** Se l'app è usata in UE, i termini dicono di usare solo il piano a pagamento per gli utenti dell'UE. La FAQ dice il contrario. Da chiarire prima di contare sul free tier per il coach. Questa è la priorità più alta: il vincolo è sulle persone, non sui numeri.
3. **Quota video.** Il dato "8 ore di YouTube al giorno" è utile: per un trainer con circa 40 video da 1 minuto al giorno siamo ben sotto. Il limite che conta davvero è la richiesta al giorno per modello, che non ho trovato. Il valore osservato dal progetto (circa 40 video prima del 429) resta il riferimento.
4. **Limite inline.** Il 100 MB è probabile. Il codice che usa 14 MB di soglia è prudente. Resta da provare con un file reale.
5. **2.5 in uscita.** Se il 16 ottobre 2026 vale per il modello del Worker, a oggi (4 dicembre) è già passato. Va controllato subito quale modello risponde davvero. Se il modello è sparito, le chiamate falliscono con 404.

### Cosa fare (prima di chiudere la sessione)
- Aprire AI Studio, pagina rate-limit, e copiare i valori RPM/TPM/RPD per ogni modello in uso nel file `docs/knowledge/costi.md`. Annotare la data della lettura.
- Verificare la pagina deprecazioni per il modello usato dal Worker.
- Verificare con un test di 20 MB e uno di 100 MB il limite inline reale.
- Leggere la FAQ di billing e i termini attuali per l'UE, prima di decidere il piano a pagamento.

### Fonti (URL citati dagli snippet, non aperti)
- Rate limits: https://ai.google.dev/gemini-api/docs/rate-limits (copie cache con `?authuser=`)
- Video understanding (8 ore YouTube, shorts): https://ai.google.dev/gemini-api/docs/video-understanding
- File input methods (100 MB inline, Files API): https://ai.google.dev/gemini-api/docs/file-input-methods
- Annuncio limiti file (gennaio 2026): https://blog.google/innovation-and-ai/technology/developers-tools/gemini-api-new-file-limits/
- Deprecazioni: https://ai.google.dev/gemini-api/docs/deprecations
- Termini archiviati (uso dei dati nel free): https://ai.google.dev/gemini-api/terms-archive/terms_10_07_25
- Thread forum (EEA, 429, deprecazione): https://discuss.ai.google.dev/t/clarification-on-only-paid-services-for-eea-ch-uk/107860 ; https://discuss.ai.google.dev/t/immediate-429-on-first-flash-3-6-call-while-on-free-tier/189322 ; https://discuss.ai.google.dev/t/gemini-2-5-flash-and-gemini-2-5-flash-lite-returning-404-no-longer-available-today-july-9-contradicts-oct-16-2026-shutdown-date/174267
- Terze parti (prezzi 2.5 Flash free, snapshot): https://ai.google.dev/pricing (pagina non aperta; snippet)

### Fonti non raggiungibili da questo ambiente
ai.google.dev (fetch diretto), blog.google, discuss.ai.google.dev (fetch diretto), web.archive.org. LiteLLM `model_prices_and_context_window.json` su GitHub raw: pagina da 5 MB, nei primi 100 KB non ci sono voci Gemini. Non riletta per il resto (prossima ondata: cercare la voce `gemini/gemini-3-flash` con offset).

## Gemini free tier e UE (ondata 9)

Ricerca del 2026-12-04 (ricercatore-social). Budget: 14 WebSearch, poi 4 WebFetch. I WebFetch su `ai.google.dev` e `discuss.ai.google.dev` non si risolvono da questo ambiente: nessuna pagina Google è stata letta in pagina. Tutto viene da snippet di ricerca o da copie archiviate dei termini. Legenda come sopra: [V] letto in pagina ufficiale, [NV] snippet o terze parti, [stima] calcolo nostro. Questa non è una consulenza legale.

### 1. Cosa dicono i termini per UE, SEE, Svizzera e UK
Fonte: "Gemini API Additional Terms of Service", copie archiviate del 25 settembre 2025 e del 7 ottobre 2025 [NV].
- Testo citato dagli snippet (breve): "developers may use only Paid Services when making API Clients available to users in the European Economic Area, Switzerland, or the United Kingdom". In italiano: chi rende disponibile un client API a utenti in SEE, Svizzera o UK può usare solo i Paid Services.
- Le regole "How Google uses Your Data" della parte Paid Services valgono per tutti i Services in quelle aree, incluse AI Studio e la quota gratuita dell'API.
- Per i servizi gratuiti (Unpaid Services) i termini dicono di non inviare informazioni sensibili, riservate o personali. Revisori umani possono leggere input e output.
- Versioni: il 17 ottobre 2025 si aggiunge che attivare Cloud Billing rende ogni uso "Paid Service" ai fini dei dati. Il 18 dicembre 2025 l'accesso API è "Paid" solo con un progetto collegato a billing attivo [NV].
- Uno snippet dice che la versione attuale è del 23 marzo 2026. Il testo su UE/SEE non è stato letto in quella versione [NV].
- Forum (post che sembra di staff, non vincolante): utenti UE/CH/UK ricevono solo Paid Services, attivare billing porta al Tier 1 e "l'IP" è il segnale principale per la posizione. Il thread che chiede se conta la posizione dello sviluppatore o dell'utente non ha risposta [NV].

Lettura più probabile: per un utente in Italia il free tier non è coerente con i termini. Qui l'utente siamo noi, quindi il caso è diretto.

### 2. Il free tier funziona dall'Italia a dicembre 2026?
- Snippet della pagina regioni ufficiale: l'Italia compare tra i paesi con AI Studio e API disponibili [NV].
- Forum 2026: molti errori 403 PERMISSION_DENIED con "free tier not available / Billing Tier: Unavailable", spesso su progetti nuovi. Uno staff risponde che c'è un "flag" sull'account. Un utente con sede in Italia riporta lo stesso errore nonostante l'Italia risulti tra le regioni. Nessuna soluzione vista [NV].
- Forum: errore 400 "User location is not supported" da VPS nei Paesi Bassi, Germania, Polonia, Svezia, Francia, Moldova, anche su Tier 1 pagante. Le risposte non concordano sul fatto che il billing risolva [NV].
- Non ho trovato un annuncio ufficiale di blocco per l'Italia.

Conclusione: può funzionare, ma non è garantito. Può bloccarsi per account, per progetto o per IP. Non è una base su cui costruire l'app.

### 3. È violazione usarlo?
- Usare il free tier per un'app personale usata solo da noi, dall'Italia: la lettura più probabile dei termini dice di no, cioè non è lecito. Rischio pratico di sanzioni: nessuna fonte lo documenta [NV].
- Rischi concreti: (a) i dati sono sanitari (peso, dieta, allenamenti) e i termini sconsigliano dati personali sul free tier; (b) il progetto o l'account può essere sospeso senza preavviso.
- I video pubblici dei creator sono un caso meno grave. Il problema resta la regola UE, che vale per il client.

### 4. Cosa serve per passare a pagamento
- Passare da Free a Paid: collegare un account di fatturazione e prepagare almeno 10 $ [NV, snippet della pagina billing]. Se il saldo arriva a zero, tutte le chiavi dei progetti collegati smettono di funzionare insieme [NV]. Si può impostare un tetto di spesa per progetto nella pagina Spend di AI Studio [NV].
- Crediti Google Cloud: 300 $ per 90 giorni per i nuovi clienti [NV, pagina cloud.google.com/free, data non verificata]. Questi crediti non valgono per i costi dell'API Gemini Developer (AI Studio) [NV]. Non contare su di essi.
- Prezzo Gemini 3.1 Flash-Lite (GA dal 7 maggio 2026, secondo uno snippet) [NV, snippet della pagina prezzi ufficiale]: input testo, immagine o video 0,25 $/M token; audio 0,50 $/M; output, thinking incluso, 1,50 $/M. Il free tier è "free of charge".
- Stima per noi [stima]: 300 clip da 60 s. Con circa 15.000 token di video a clip (258 token/s, valore di default, da verificare con il mediaResolution LOW), si hanno 4,5 M token di input, cioè circa 1,13 $. L'output è circa 1.000 token a clip, cioè 0,3 M, circa 0,45 $. Totale: circa 1,6 $ al mese, cioè circa 1,5 €. Fascia alta con audio fatturato a parte: circa 3 $ al mese.
- Flash (non Lite) costa di più: non calcolato [NV].

### 5. Alternative gratuite lecite (già provate, vedi 47 e 49)
- Workers AI, piano gratuito: 10.000 neuroni al giorno [V, file 47].
- `@cf/cloudflare/clef-omni` legge video e audio: massimo 2 video, 16 MiB e 60 s ciascuno [V, JSON, file 49]. Prova dal vivo: 2.375 token di input per una clip di 7,5 s [prova, file 49]. Classifica tema e tutorial, non trascrive e non conta ripetizioni.
- Whisper large-v3-turbo per l'audio: circa 47 neuroni al minuto [V, file 47].
- Termini Cloudflare sull'uso dei dati: non letti in questa ondata [NV].

### Cosa fare
1. Regola subito: niente dati personali o di salute sul free tier Gemini. Vale per la fase di coach.
2. Scegliere tra: (a) fatturazione attiva e tier a pagamento, circa 2-3 $ al mese stimati, con dati conformi; (b) nessun Gemini per l'utente in Italia, usando Workers AI (clef-omni come filtro, Whisper per l'audio). Decisione dell'utente.
3. In AI Studio controllare la colonna Billing Tier e le quote per modello, e annotare la data in `docs/knowledge/costi.md`.
4. Quando `ai.google.dev` sarà autorizzato nella rete della sessione, leggere la versione attuale dei termini (23 marzo 2026) e confermare la clausola SEE/UK.
5. Correzione alla riga precedente di questo file: la FAQ di billing "EEA incluso" non è stata riletta. Lo snippet diceva solo che l'Italia compare nella pagina regioni [NV].

### Fonti (URL, da snippet o copie archiviate)
- Termini archiviati 25/09/2025: https://ai.google.dev/gemini-api/terms-archive/terms_09_25_25
- Termini archiviati 07/10/2025: https://ai.google.dev/gemini-api/terms-archive/terms_10_07_25
- Termini archiviati 17/10/2025 e 18/12/2025: https://ai.google.dev/gemini-api/terms-archive/terms_10_17_25 e https://ai.google.dev/gemini-api/terms-archive/terms_12_18_25
- Termini attuali (non letti): https://ai.google.dev/gemini-api/terms
- Forum, clausola UE e posizione: https://discuss.ai.google.dev/t/clarification-on-only-paid-services-for-eea-ch-uk/107860 e https://discuss.ai.google.dev/t/free-tier-gemini-api-and-uk-eea-ch-does-you-re-in-the-uk-mean-the-developer-or-the-end-users/188180
- Forum, errori di località: https://discuss.ai.google.dev/t/gemini-api-returns-400-failed-precondition-from-netherlands-vps-paid-tier-1/189840
- Forum, 403 Billing Tier Unavailable: https://discuss.ai.google.dev/t/cannot-access-google-ai-studio-italy-36-years-old/110497 e https://discuss.ai.google.dev/t/request-for-manual-review-gemini-api-403-permission-denied-billing-tier-unavailable/187695
- Billing: https://ai.google.dev/gemini-api/docs/billing
- Prezzi: https://ai.google.dev/gemini-api/docs/pricing
- Crediti Google Cloud: https://cloud.google.com/free
