# Brief del capo divisione – AI × Instagram/TikTok (v2)

Aggiornato il **2026-12-04**, v2. Lavoro svolto:
- ondate 1, 2, 2-bis, 3 e 3-bis: 39 incarichi a ricercatori Haiku;
- una verifica incrociata indipendente;
- prove pratiche su Cloudflare Workers AI.

Dettagli nei dossier `01`–`24` di questa cartella. [V] = verificato con fonte primaria o due fonti indipendenti; [NV] = non verificato. Cosa è stato negato e cosa serve per sbloccarlo: `09-permessi-e-limiti.md`.

> **Limiti.** La rete dell'ambiente di ricerca non raggiunge Instagram, TikTok, YouTube, Apify, i siti per sviluppatori di Meta e Google, EUR-Lex e Reddit. I permessi della sessione hanno negato le prove dal vivo su Instagram e TikTok, compreso il Worker di prova. Per questo alcuni numeri restano [NV]: sono indicati. Le prove pratiche fatte (Workers AI) sono in sezione 8.

---

## 1. Stato dell'arte (dicembre 2026)

1. **Nessuna API ufficiale dà a un privato i video o le trascrizioni di reel e TikTok di altri.** [V]
2. **Instagram oEmbed è senza token dal 2026** (blog Meta 15/06; changelog 15/05), con un limite di 1.000 richieste/ora. Però:
   - dal 3/11/2025 non restituisce più `author_name` né `thumbnail_url`; l'esempio ufficiale v25.0 ha solo `html` e nessun `title`;
   - la documentazione Meta **vieta l'uso dei metadati oEmbed fuori dalla visualizzazione front-end, analitiche comprese** [V doc oEmbed].

   **Per noi oEmbed è inutile e fuori dai termini: non usarlo nella pipeline.**
3. **TikTok oEmbed**: per i singoli video non restituisce `title` e `author_*` (sono solo nell'esempio del profilo) [V 2-bis]. Valore minimo.
4. **Business Discovery** (Graph API):
   - dà gratis elenco, didascalie, data e conteggi, ma **`media_url` è omesso per i video di terzi** (dal 30/07/2026) [V];
   - per interrogare account non posseduti servono **Advanced Access, App Review e Business Verification** [V regola Meta; NV caso specifico];
   - il limite Discovery è 1.000 query/utente/ora [V].

   **Per un privato è una strada lunga (settimane) con un guadagno piccolo.**
5. **Apify è il canale video più solido.**
   - Piano Free: **5 $/mese ricorrenti, senza carta, non si accumulano**. A credito esaurito l'account si blocca fino al mese dopo, quindi **non arrivano addebiti a sorpresa** [V, due fonti].
   - Instagram Reel Scraper ≈2,30 $/1000 (una pagina dice "da 1 $") [V parziale]. TikTok Clockworks è pay-per-event [V]; il costo del download è [NV].
6. **Instagram blocca gli IP dei datacenter**; la documentazione di instaloader lo conferma per cloud, VPN e proxy [V]. Gli strumenti open source funzionano anonimi **da IP domestico**:
   - yt-dlp usa `/api/graphql` con un `doc_id` anonimo (ultimo cambio a luglio 2026) e richiede `--impersonate` [V codice];
   - `?__a=1` è morto [V];
   - cobalt su Instagram dà segnali negativi (#1587) [V issue].
7. **TikTok ha una sfida JavaScript.** La pagina video contiene `__UNIVERSAL_DATA_FOR_REHYDRATION__` con `playAddr` e **`subtitleInfos` (sottotitoli WebVTT)** [V codice].
   - yt-dlp: il target `chrome-150` viene bloccato (#17604, aperta), **`chrome-146:macos-26` funziona** [V issue].
   - La lista dei video di un profilo (embed → secUid → item_list) funziona a tratti (circa 1 volta su 3 fallisce) [V issue].
   - **RSSHub `/tiktok/user`** non richiede cookie né Puppeteer [V codice], ma va ospitato su Node.
8. **Trascrizione: verificata dal vivo su Cloudflare** (sezione 8).
   - Whisper large-v3-turbo costa **46,6 neuroni/minuto (0,000513 $/min)**; i 10.000 neuroni gratis al giorno fanno ≈214 min/giorno.
   - **Accetta direttamente l'mp4 di un reel**: niente ffmpeg nel Worker.
   - Restituisce testo, segmenti e VTT parola per parola in circa 4 secondi [V test].
9. **Strade escluse (verificate):**
   - RSSHub Instagram: richiede il cookie di un account [V codice];
   - Bibliogram: chiuso;
   - viewer e mirror: instabili, con redirect e pubblicità, senza test dal vivo possibile;
   - instagrapi e qualsiasi login;
   - Cloudflare **Browser Run**: firma le richieste come bot (Web Bot Auth); il piano gratuito dà 10 min/giorno e 3 browser [V];
   - **Cloudflare Containers**: solo su Workers Paid (5 $/mese) [V];
   - **GitHub Actions**: IP di datacenter, e un runner self-hosted su un repo pubblico è pericoloso [V].
10. **YouTube copre quasi tutti i nostri creator.**
    - Dei 15 creator in `worker/src/creators.ts`, **13 hanno già un canale YouTube** nell'app.
    - Mancano solo **Adam Meakins**, senza canale YouTube verificato, e **Rehab Science**, che ha un canale grande da aggiungere.
    - Quanti reel siano identici agli Shorts **non è stato misurabile da qui** (YouTube e Instagram irraggiungibili) [NV]: lo misurerà il Worker (sezione 4).

---

## 2. Classifica delle strade per il nostro caso

| # | Strada | Costo | Affidabilità | Rischio ban/blocco | Volume sostenibile | Fragilità |
|---|---|---|---|---|---|---|
| 1 | **YouTube Data API + Gemini (URL)** per 13 creator su 15 | 0 € | Alta | Nessuno | Centinaia/mese (limite: quota Gemini) | Bassa |
| 2 | **Apify Free**: reel IG e TikTok con video | 0 € (si blocca a 5 $) | Media-alta | Nessuno per noi | ~1.000–2.000 risultati/mese | Media: gli attori cambiano campi e prezzi |
| 3 | **Comando Rapido iOS → Worker** (solo il link) + Apify `run-sync` sul singolo post | 0 € (≈0,003 $/post) | Alta | Nessuno | Quanto l'utente condivide | Bassa |
| 4 | **Whisper su Workers AI** con l'mp4 diretto + sottotitoli nativi TikTok | 0 € (≈214 min/giorno) | Alta [V test] | Nessuno | Molto oltre il nostro uso | Bassa (attenzione alle deprecazioni dei modelli: un TTS è stato ritirato il 20/11/2026) |
| 5 | **PC Windows di casa**: yt-dlp `--impersonate` + Utilità di pianificazione → `POST /ingest-file` | 0 € | Media | Basso, se anonimo e a basso volume | 10–30 video/giorno con pause | Media-alta (target di impersonation, PC spento) |
| 6 | **Crediti di riserva**: ScrapeCreators 100 una tantum, Supadata 100/mese, TranscriptFetch 50–100/mese | 0 € | Media | Nessuno per noi | ~250 operazioni | Media |
| 7 | **ScrapeCreators a pagamento** (crediti senza scadenza) | ~47 $ una tantum [NV pacchetti] | Media-alta | Nessuno per noi | Anni al nostro ritmo | Media |
| 8 | RSSHub `/tiktok/user` self-hosted (Node/Docker sul PC Windows o su un hosting) | 0 € sul PC | Incerta [NV test] | Basso da casa | Pochi profili | Alta |
| 9 | **Windsor.ai "Instagram Public"** (Business Discovery già approvato da Meta per conto loro) con un profilo IG dedicato | 0 € (1 fonte, 30 giorni di storico) | Media [NV] | Basso (API ufficiale) | Pochi account sul piano gratuito; 19 $/mese per 75 account | Bassa; **niente video**, solo didascalie e conteggi |
| 9b | Business Discovery con app Meta propria | 0 € ma settimane di App Review e Business Verification | Media | Basso | 1.000 query/ora | Media; niente video |
| 10 | tikwm.com | 0 € | Incerta [NV] | Servizio terzo | ? | Alta |
| — | **Escluse**: oEmbed nella pipeline (termini), login/instagrapi, viewer e mirror, RSSHub IG, Browser Run, Containers (a pagamento), GitHub Actions, account multipli per moltiplicare i crediti | | | | | |

---

## 3. Strategia consigliata per l'accesso GRATUITO

**"YouTube prima; Apify Free solo per ciò che non è su YouTube; l'utente come curatore; trascrizione gratis su Cloudflare; PC Windows di casa come rete di sicurezza."**

### Piano A (0 €/mese)
1. **YouTube come fonte primaria** (già nell'app) per 13 creator su 15. Da aggiungere:
   - `youtubeHandle: '@rehabscience'` per Rehab Science [NV handle: controllarlo];
   - priorità agli Shorts con il punteggio "tutorial".
2. **Apify Free mirato** a:
   - Adam Meakins e i contenuti esclusivi di Instagram e TikTok;
   - i **link condivisi** dall'utente;
   - i nuovi creator presenti soprattutto su IG/TikTok.
3. **Il Worker misura da sé la sovrapposizione** reel↔Short. Per 4 settimane continua a prendere i reel di tutti, ma marca come "duplicato" quelli che hanno uno Short con durata ±2 s e testo simile, e scrive la percentuale per creator nei log o nell'app. Sopra il 70% si smette di prendere i reel di quel creator.
4. **Analisi:** Gemini sul video. **Whisper su Workers AI con l'mp4 diretto** salva il testo con VTT: serve per la ricerca, come riserva quando Gemini risponde 429 e per i confronti. Su TikTok si usano i sottotitoli nativi quando l'attore li restituisce.
5. **Guardie:**
   - `maxTotalChargeUsd` per run (c'è già);
   - contatore mensile da `usageTotalUsd`, fermo a 4 $;
   - **0 risultati = allarme**.

**Costo stimato (crosspost non ancora misurato):**

| Fase | Calcolo | Costo |
|---|---|---|
| Prime 4 settimane, misura su tutti | ~420 reel IG × 2,30 $/1000 ≈ 1 $ + TikTok ≈ 0,3–0,5 $ | ≈1,5 $/mese |
| Dopo la misura | | probabilmente < 1 $/mese |

Sempre dentro i 5 $ gratuiti, e Apify si blocca da solo se si esauriscono.

### Piano B (se Apify si rompe, cambia prezzo o esaurisce il credito; 0 €)
L'utente ha un **PC Windows** (corretto il 2026-12-04: non un Mac).
- **Strumento:** `yt-dlp` per Windows (`winget install yt-dlp`, oppure Python + `pip install "yt-dlp[default,curl-cffi]"`), aggiornato (`yt-dlp -U`, o il canale nightly).
  - Opzioni: `--impersonate` con un target Chrome che funziona in quel momento (`--list-impersonate-targets`; su TikTok oggi `chrome-146` sì, `chrome-150` no) e `--write-subs`.
  - Anonimo, senza cookie.
  - Che l'eseguibile `.exe` includa già curl_cffi è [NV]: verificarlo con `--list-impersonate-targets`.
- **Pianificazione:** Utilità di pianificazione di Windows, due volte a settimana:
  - opzioni "Riattiva il computer per eseguire l'attività" ed "Esegui indipendentemente dalla connessione dell'utente";
  - uno script PowerShell scarica pochi video con pause, poi li invia al Worker con `Invoke-RestMethod -Method Post -InFile <mp4>` verso `POST /ingest-file` (header segreto).
- Per Instagram, in alternativa, instaloader anonimo (Python per Windows).
- Per i profili TikTok: RSSHub `/tiktok/user` con Docker Desktop o WSL, da provare prima.
- Il PC deve essere acceso o in sospensione con riattivazione consentita; in alternativa un Raspberry Pi o un vecchio Android con Termux.
- **Non** usare GitHub Actions con runner self-hosted sul repo pubblico. **Non** scaricare dal Comando Rapido: è fragile [V 3-bis].

### Piano C
- Crediti gratuiti, un account per servizio:
  - ScrapeCreators 100 (una tantum, non scadono);
  - Supadata 100/mese;
  - TranscriptFetch 50–100/mese.
- Se serve volume: ScrapeCreators a pagamento con crediti senza scadenza, l'unica spesa che consiglierei.
- Restano utili YouTube, i blog (RP, Menno, Stronger by Science) e i podcast con RSS.

---

## 4. Cosa cambiare nell'app (proposte; il codice di produzione NON è stato toccato)
1. **Marcatura dei duplicati reel↔Short e misura della sovrapposizione** per creator (durata ±2 s, testo simile, finestra di 14 giorni). Dopo 4 settimane si escludono i creator duplicati.
2. **`socialOnly`/`socialPriority`** in `creators.ts`; aggiungere il canale YouTube di Rehab Science.
3. **Budget mensile Apify** da `usageTotalUsd` (stop a 4 $) e **allarme sul vuoto**.
4. **Whisper su Workers AI**: binding `AI` nel `wrangler.toml` e `env.AI.run('@cf/openai/whisper-large-v3-turbo', { audio: <base64 mp4> })`. Formato provato con l'API REST, che accetta l'mp4 sia in base64 sia in binario; nel binding del Worker resta da provare. Si salvano `text` e `vtt`. Dimensione massima non documentata: provare con un reel da 10–15 MB.
5. **Sottotitoli TikTok** dall'output Clockworks, quando presenti (nome del campo da leggere alla prima run).
6. **`POST /ingest-file`** (mp4 + metadati, header segreto) per il Piano B.
7. **Togliere oEmbed** dalla pipeline: lo shortcode e l'ID si leggono dall'URL, che `parseContentUrl` già gestisce.
8. Nuovi creator da valutare (dossier `23`):
   - Mike Reinold, Dan Ginader (anche TikTok), Bret Contreras, Teddy Willsey;
   - dopo controllo: Gretchen Hawley, Stacy Sims.

   Italiani: nessun profilo verificato. Si parte dallo studio Scaioli et al. 2025 (Università di Torino) (dossier `24`).

## 5. Cosa serve dall'utente
1. **Token Apify** (priorità 1): account gratuito, nessuna carta. Senza token il canale IG/TikTok è spento.
2. **Prove dal vivo** (dettagli in `09-permessi-e-limiti.md`), in uno di tre modi:
   - permesso per un **Worker di prova temporaneo** su Cloudflare, poi cancellato: è l'opzione migliore;
   - aggiungere alla rete dell'ambiente: `www.instagram.com`, `www.tiktok.com`, `www.tikwm.com`, `www.youtube.com`, `api.apify.com`, `apify.com`, `graph.facebook.com`, `developers.facebook.com`, `ai.google.dev`, `eur-lex.europa.eu`;
   - fare i test dal PC Windows.
3. **Il PC Windows** acceso (o riattivabile) per il Piano B, e il consenso a usare l'IP di casa (anonimo, basso volume).
4. **Profilo Instagram dedicato**: serve solo se vogliamo le didascalie via **Windsor.ai** (dossier `25`), che evita a noi l'App Review. Business Discovery richiede App Review e Business Verification e non dà i video. Lo chiederò solo se si sceglie quella strada.
5. **Decisione sul rischio legale** (sezione 6) e su quali nuovi creator aggiungere.

## 6. Rischi e aspetti legali (non è un parere legale)
- **Termini d'uso:**
  - Instagram vieta la raccolta automatizzata senza permesso espresso [V testo 2019; NV 2026];
  - TikTok vieta l'estrazione automatica senza approvazione scritta [V da copia terza 2026];
  - Meta limita i metadati oEmbed alla visualizzazione front-end [V].

  Il rischio per noi è contrattuale, non penale. Apify sposta su di sé il rischio tecnico, non quello di conformità.
- **USA:**
  - Meta v. Bright Data (23/01/2024): lo scraping senza login di dati pubblici non è coperto dai termini; Meta ha ritirato la causa [V];
  - hiQ (2022): solo un'ingiunzione preliminare [V].
- **UE/Italia:**
  - art. 70-ter L. 633/1941 (ricerca): senza opt-out;
  - **art. 70-quater** (TDM per tutti, su contenuti accessibili lecitamente): **salvo opt-out** del titolare in forma leggibile dalle macchine;
  - art. 70-septies (L. 132/2025): stesse regole per l'IA [V];
  - un opt-out TDM dichiarato da Meta o TikTok non è stato trovato [NV]; Meta indica il robots.txt come canale;
  - AI Act art. 53: gli obblighi sono dei fornitori di modelli GPAI, non dell'utente privato [lettura, NV testo].
- **Pratica prudente (già in uso):**
  - consigli distillati con fonte e link;
  - mp4 cancellato dopo l'analisi;
  - nessuna trascrizione integrale nel repo pubblico;
  - rimozione su richiesta del creator;
  - uso personale. Se l'app diventasse pubblica serve un legale.
- **Rischi tecnici:**
  - cambio di prezzo degli attori: tetto, budget e blocco automatico del piano Free;
  - rotture silenziose: allarme sul vuoto;
  - link firmati che scadono: download immediato;
  - deprecazione dei modelli Workers AI: watchlist;
  - target di impersonation bloccati: provare i target.

## 7. Domande aperte (con il motivo se irrisolvibili da qui)
1. **Percentuale di reel identici agli Shorts.** Irrisolvibile da qui: YouTube e Instagram sono fuori rete. La misura il Worker (sezione 4.1).
2. Costo Clockworks del download video e nome del campo sottotitoli. Pagine Apify irraggiungibili: si legge alla prima run.
3. Limite inline di Gemini (20 o 100 MB), RPD del free tier, data di dismissione dei 2.5, accettazione degli URL `/shorts/`. Fonti in conflitto e ai.google.dev irraggiungibile: test nel Worker.
4. Dimensione massima dell'mp4 per Whisper su Workers AI. Non documentata: test con 10–15 MB.
5. Un Cloudflare Worker riceve risposte da Instagram e TikTok o viene bloccato? Serve il Worker di prova.
6. tikwm: termini e limiti (host fuori rete).
7. Business Discovery su terzi in modalità sviluppo: probabilmente no; si chiarisce solo provando con un profilo dedicato.
8. Testo 2026 dei termini di Instagram e TikTok, e della Direttiva art. 4. Siti irraggiungibili.
9. Creator italiani verificati: serve leggere lo studio Scaioli 2025 e i profili.

## 8. Prove pratiche
### Eseguite (2026-12-04, via `api.cloudflare.com`, nessuna credenziale esposta)
| Prova | Esito |
|---|---|
| Catalogo modelli Workers AI (task ASR) | `whisper-large-v3-turbo` 0,000513 $/min; `deepgram/nova-3` 0,0052 $/min; `whisper` (base) presente |
| Whisper turbo su audio MP3 di 7,5 s (generato con TTS Aura) | Trascrizione perfetta in ≈4 s; `usage.neurons` = 5,85, cioè **46,6 neuroni/min** [V]; restituisce `text`, `segments`, `vtt` parola per parola, `transcription_info` (lingua, durata) |
| Whisper turbo su **mp4 H.264 + AAC** (simile a un reel, 720×1280) in base64 | **Funziona**, stessi neuroni: l'mp4 si manda così com'è |
| Whisper base su mp4 in binario | Funziona |
| TTS `melotts` | Deprecato il 20/11/2026: i modelli Workers AI possono sparire, quindi vanno messi in watchlist |
| Browser Rendering via REST | Il token del progetto non ha il permesso (errore 10000) |

### Preparate, non eseguite (permessi negati)
Da fare senza credenziali su 2–3 reel pubblici (es. Squat University), dal Worker di prova e da casa:

| # | Richiesta | Cosa guardare |
|---|---|---|
| 1 | `GET https://www.instagram.com/reel/<code>/embed/captioned/` | didascalia, `video_url`, redirect al login |
| 2 | `GET https://www.tiktok.com/@squatuniversity/video/<id>` con UA browser | pagina vera (~400 KB) o sfida (~537 byte); `subtitleInfos` |
| 3 | `GET https://www.tiktok.com/embed/v2/<id>` | JSON con `playAddr` |
| 4 | `GET https://www.tikwm.com/api/?url=<url TikTok>` | `play`, `duration`, limiti |
| 5 | Dal PC Windows: `yt-dlp --impersonate chrome-146 --write-subs -J <url>` su IG e TikTok | esito, campi, sottotitoli |
| 6 | Dal PC: RSSHub Docker `/tiktok/user/squatuniversity` | elementi, link video nella description |
| 7 | Nel Worker: Gemini con URL `youtube.com/shorts/<id>` | accettato o no |

Dettagli e header in `12`, `13`, `14`, `15`, `18`.

## 9. Novità del periodo
Vedi `changelog.md`, voci del 2026-12-04.
