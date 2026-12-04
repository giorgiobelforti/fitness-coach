# 39 – AI integrate nelle piattaforme (Meta AI, TikTok, YouTube Ask, Gemini)

Data: **2026-12-04**. Ricerca di un ricercatore Haiku su un solo tema.

Legenda: **[V]** = verificato con fonte primaria o due fonti indipendenti; **[NV]** = non verificato (una sola fonte, snippet di ricerca o non trovato).

> **Limiti di questa ricerca.** La rete dell'ambiente non risolve `support.google.com` e `about.fb.com`: le pagine ufficiali di YouTube e Meta non sono state aperte. Tutto ciò che segue viene da snippet di ricerca e da articoli di stampa. Il budget di ricerca era di 18 query: ne sono state usate 14, poi le pagine ufficiali non erano più raggiungibili.

---

## Sintesi

1. **Nessuna piattaforma offre, a dicembre 2026, un "riassunto AI di un reel altrui" da link, verificato.** Non ho trovato "Chiedi a Meta AI di questo reel" in Instagram [NV: non trovato].
2. **Meta AI in Instagram fa tradurre e doppiare i reel** (voce e labbra), con avviso al pubblico. È un servizio per i creator, non un riassunto [V].
3. **YouTube "Ask"** (Gemini) risponde a domande su un video, ma in Italia non c'è (lingue e Paesi limitati) [V parziale].
4. **TikTok** non ha un riassunto AI nativo verificato; i sottotitoli automatici esistono dal 2021 e la traduzione dal 2022 [V/NV].
5. **Il Comando Rapido "chiedi a Meta AI" non è automatizzabile in modo pulito** (nessuna API verificata; automatizzare l'app viola i termini). È solo un passaggio manuale, e il riassunto AI non è una trascrizione: va bene per l'utente, non per il coach.

---

## Strumenti e funzioni

| Piattaforma | Funzione | Disponibile in Italia / UE (dic 2026) | Cosa restituisce | Copiare / esportare / API | Qualità e rischi | Stato |
|---|---|---|---|---|---|---|
| **Meta AI in Instagram** | Chat "Meta AI" sul contenuto di un reel (link o didascalia) | **Non trovato** [NV] | Non verificato | Non verificato | Non verificato | **Non confermato** |
| **Meta AI: traduzione e doppiaggio reel** (Instagram e Facebook) | Il creator attiva la traduzione prima di pubblicare; il reel viene rifatto nella lingua scelta | Lancio globale da agosto 2025 (inglese e spagnolo); altre lingue da ottobre 2025; aggiunte lingue nel 2026. Italiano: per Instagram, aggiornamento del 14/07/2026 [NV, una fonte] | Un video tradotto, non un testo | No API per chi guarda [NV] | Accuratezza discussa per contenuti culturali; massimo 2 parlanti che non si sovrappongono; avviso "tradotto con Meta AI" al pubblico [V] | Funziona per i creator |
| **Meta AI: Creator Assistant in Instagram Edits** | Chat su **i propri** reel: perché uno ha funzionato, cosa fare dopo | Lancio il 01/10/2026; USA, Canada, India, altri Paesi "in arrivo" [NV, una fonte] | Analisi delle proprie metriche e idee | No | Serve collegare il proprio account; non legge i reel altrui | Non utile per noi |
| **Meta AI in Facebook: AI Mode** | Risposte a ricerche da post pubblici, gruppi e reel | Non verificato per l'Italia [NV] | Risposta sintetica | No | È una ricerca, non un riassunto di un video dato | Non utile per noi |
| **Meta AI in UE (generale)** | Assistente dentro Facebook, Instagram, WhatsApp | Dal marzo 2025, tutti i Paesi UE [V] | Testo in chat | No | Limiti nell'UE: niente generazione di immagini, niente domande su foto; non addestrato su dati europei [V] | Presente, con limiti |
| **TikTok: riassunto AI / "key points" nativo** | Riassunto di un video | **Non trovato** [NV] | — | — | Una funzione di descrizioni AI è stata ridotta dopo errori (fonte di stampa) [NV] | **Non confermato** |
| **TikTok: sottotitoli automatici** | Testo a schermo generato dall'audio | Dal 2021; lingue iniziali: inglese, giapponese; 9 lingue nel 2022, italiano incluso [V stampa 2022] | Sottotitoli nel player | Solo nell'app mobile, non nel web [NV, guida giugno 2026] | Non esportabili come file da chi guarda [NV] | Presente, limitato a parte dei contenuti |
| **TikTok: traduzione didascalie** (inserzioni) | Traduzione di testo e didascalie per chi guarda | Help di gennaio 2026 (inserzioni) [V] | Testo tradotto | No | Riguarda gli annunci, non i video organici | Solo annunci |
| **YouTube: "Ask YouTube"** (Gemini) nella pagina video | Domande sul contenuto di un video | **Non in Italia**: lingue e Paesi limitati; l'italiano non compare nell'elenco [V parziale]. Ad agosto 2026 esteso a tutti gli utenti USA di almeno 13 anni, con altri mercati "in arrivo" [NV] | Risposta sintetica, con riferimenti | No | Serve YouTube Premium in fase di test; non per account per minori | **Non disponibile per noi** |
| **YouTube: riassunti AI automatici** | Riassunto generato su alcuni video | Alcuni video, alcune lingue [NV, snippet del centro assistenza] | Testo di riassunto | Non verificato. Vendor: nessuna API per riassumere transcript [NV] | Non si possono disattivare né modificare [NV] | Esiste, senza API |
| **Gemini app + link YouTube** | Incolli un link pubblico, chiedi un riassunto | Sì, supportato [V, due fonti]. Lingue della trascrizione limitate (inglese, giapponese, coreano, dato di una guida vecchia) [NV] | Riassunto in chat | Copia manuale; API Gemini accetta link YouTube pubblici [V] | Limiti delle API in conflitto: "un link per richiesta, 8 ore/giorno" contro "fino a 10 video per richiesta" [NV] | **Funziona per YouTube** |
| **Gemini app + link Instagram o TikTok** | Come sopra | **Non trovato** [NV] | — | — | — | **Non confermato** |
| **Google Lens su un link reel** | Condivisione verso Gemini | **Non trovato** [NV] | — | — | — | **Non confermato** |
| **Facebook: video** | Riassunti AI di video | **Non trovato** [NV] | — | — | — | **Non confermato** |

---

## Dettagli

### Meta (Instagram e Facebook)
- **Traduzione e doppiaggio dei reel** [V]: esiste dal 2025 ed è estesa nel 2026. È una funzione di **pubblicazione**: il creator la attiva, rivede e approva. Il pubblico vede un avviso. Non c'è un modo per chi guarda di ottenere il testo della traduzione.
- **Chiedere a Meta AI di un reel altrui** [NV]: nessuna fonte lo descrive. Le guide sull'uso di Meta AI parlano di scrivere didascalie o idee, non di leggere un video altrui.
- **Termini** [NV]: il testo dei Termini di Instagram non è stato aperto. Le notizie sui termini commerciali di Meta parlano di scraping e addestramento; la clausola è stata ritirata in parte (ottobre 2026). Non è chiaro se la copia di un riassunto AI sia permessa.

### TikTok
- **Sottotitoli automatici** [V, stampa 2022] e traduzione: utili all'utente che guarda, non si possono esportare.
- **Riassunto AI nativo** [NV]: non trovato. Le notizie sulle descrizioni AI parlano di un test ridotto negli USA e nelle Filippine. Nessuna fonte dice che sia disponibile in UE.
- Molti siti terzi promettono riassunti di link TikTok. Non sono funzioni della piattaforma, non sono verificati e non vanno usati nella pipeline (rischi di terze parti, come già scritto nei dossier `07` e `10`).

### YouTube
- **Ask YouTube** [V parziale]: pagina di supporto con elenco di lingue e Paesi; in Italia non c'è. Il riferimento ufficiale (`support.google.com/youtube/answer/14110396`) non è stato aperto.
- **Riassunti AI automatici** [NV]: uno snippet cita il centro assistenza: sono generati da modelli, non dai creator, non si possono disattivare e valgono solo su alcuni video e alcune lingue. Non risultano API ufficiali per il riassunto.
- **Termini** [NV]: le regole dell'API YouTube richiedono di rimandare ai Termini di YouTube; l'uso di scraper di terze parti non è coperto. Il forum Google dice che le regole per passare link YouTube a Gemini in un'app commerciale non sono chiare.

### Gemini
- **Link YouTube pubblici** [V]: accettati dalla app e dall'API. I video privati o non in elenco non vanno.
- **Instagram o TikTok** [NV]: nessun risultato. Non dare per scontato che un link reel venga letto.

---

## Novità e tendenze
- Le piattaforme puntano sugli **strumenti per i creator** (traduzione, analisi delle proprie metriche), non sul riassunto dei contenuti altrui.
- **YouTube** è il solo caso in cui un link pubblico viene letto da un'AI in più strumenti (app, API, pagina video). Il resto è chiuso o in test.
- Le funzioni AI nell'UE arrivano con più limiti e in ritardo (es. Meta AI, Ask YouTube).

---

## Cosa consiglio

**L'idea "chiedo a Meta AI il riassunto del reel e lo mando al coach con il Comando Rapido" non regge come è scritta.**

1. **Non automatizzarla.** Non c'è un'API verificata per Meta AI in Instagram. Un Comando Rapido che pilota l'app o copia dall'interfaccia è fragile e va contro i termini di Meta. Coerente con il dossier `18` e con la regola del progetto: niente login o automazioni sull'account.
2. **Il riassunto AI non sostituisce la trascrizione.** Il coach ha bisogno del testo originale (Whisper su Workers AI, dossier `05`) o dei sottotitoli. Un riassunto è un'interpretazione: può sbagliare, e non è prova di quanto ha detto il trainer.
3. **Per YouTube, usare Gemini direttamente**, con il link pubblico, già nella pipeline. È la strada più affidabile e a costo 0 [V].
4. **Per Instagram e TikTok**, la strada resta quella dei dossier `05`, `10`, `25`: Apify Free, Comando Rapido che invia il solo link al Worker, Whisper su Workers AI.
5. **Se l'utente vuole usare Meta AI a mano** per i propri reel, va bene: è un uso personale e non automatico. Non salvare il risultato nel repo e non mandarlo al coach come "trascrizione".
6. **Da verificare** (serve una rete che apra le pagine ufficiali): (a) il centro assistenza di Meta su Meta AI nei reel, con la lista dei Paesi; (b) la pagina Ask YouTube con l'elenco aggiornato delle lingue; (c) la pagina API YouTube sui riassunti. Va aggiunto `support.google.com` e `about.fb.com` alla rete (vedi `09-permessi-e-limiti.md`).

---

## Fonti

Snippet di ricerca e articoli consultati (non tutti aperti integralmente):
- Instagram Edits, assistente AI (PetaPixel, 01/10/2026): https://petapixel.com/2026/10/01/instagram-launches-ai-assistant-that-analyzes-your-reels-and-suggests-new-ideas/
- Instagram Edits, assistente AI (TechRepublic): https://www.techrepublic.com/article/news-instagram-edits-ai-performance-content-ideas/
- Meta, traduzione dei reel (annuncio, ottobre 2025): https://about.fb.com/news/2025/10/discover-reels-around-world-meta-ai-translation/
- TechCrunch, traduzione AI per creator (agosto 2025): https://techcrunch.com/2025/08/19/meta-rolls-out-ai-powered-translations-to-creators-globally-starting-with-english-and-spanish/
- TechCrunch, Hindi e portoghese (ottobre 2025): https://techcrunch.com/2025/10/09/meta-adds-hindi-and-portuguese-support-for-its-ai-translation-feature-for-reels
- Meta AI in Europa (TechCrunch, marzo 2025): https://techcrunch.com/2025/03/20/meta-ai-is-finally-coming-to-the-eu-but-with-limitations
- Meta AI in Europa (Meta, marzo 2025): https://about.fb.com/news/2025/03/europe-meet-your-newest-assistant-meta-ai/
- Meta, AI Mode su Facebook (Latestly): https://www.latestly.com/technology/meta-rolls-out-new-ai-mode-on-facebook-allowing-users-to-generate-answers-from-public-posts-reels-and-groups-7475153.html
- Ricerca di riassunti Instagram (TheWeek, luglio 2025): https://www.theweek.in/news/sci-tech/2025/07/15/update-new-on-instagram-search-ai-generated-summaries-by-meta.amp.html
- Riassunti Instagram di terze parti (ScreenApp): https://screenapp.io/features/instagram-video-summarizer
- TikTok, sottotitoli e traduzione (TikTok Newsroom, luglio 2022): https://newsroom.tiktok.com/auto-translations-and-captions?lang=en
- TikTok, didascalie e traduzione per inserzioni (help 2026): https://ads.tiktok.com/resources/help/article/about-captions-and-translations-for-spark-ads?lang=en
- TikTok, riassunti di terze parti (ScreenApp): https://screenapp.io/features/tiktok-summarizer
- YouTube, Ask YouTube (centro assistenza): https://support.google.com/youtube/answer/14110396
- YouTube, riassunti AI (centro assistenza): https://support.google.com/youtube/answer/14089423
- Ask YouTube, TV (gHacks, febbraio 2026): https://www.ghacks.net/2026/02/19/youtube-tests-conversational-ai-on-tvs-with-new-ask-button/
- Ask YouTube, espansione (TuttoAndroid, agosto 2026): https://www.tuttoandroid.net/news/2026/08/14/google-espande-funzione-ask-youtube-1167453/
- Ask YouTube, Italia (Metricool, luglio 2026): https://metricool.com/it/ask-youtube/
- Gemini e link YouTube (Tom's Guide): https://www.tomsguide.com/how-to-use-google-gemini-to-summarize-a-youtube-video
- Gemini API, video understanding: https://ai.google.dev/gemini-api/docs/video-understanding
- Termini di Meta sullo scraping (Nieman Lab): https://www.niemanlab.org/legal-experts-warn-metas-new-terms-still-grant-broad-scraping-permissions-despite-language-changes
- Regole sviluppatori YouTube: https://developers.google.com/youtube/terms/developer-policies

Pagine non raggiungibili dalla rete dell'ambiente: `support.google.com` (YouTube e Gemini) e `about.fb.com` (Meta). Non sono state aperte.
