# Brief del capo divisione – AI × Instagram/TikTok

Aggiornato il **2026-12-04** (ondate 1, 2 e 3: 27 ricercatori Haiku in totale, più una verifica incrociata indipendente).
Fonti di dettaglio: dossier `01`–`20` di questa cartella. [V] = verificato con fonte primaria o due fonti indipendenti; [NV] = non verificato.

> **Limiti di questa edizione.** La rete dell'ambiente di ricerca non raggiunge instagram.com, tiktok.com, apify.com, developers.facebook.com, ai.google.dev, reddit.com e altri siti. A metà lavoro si è esaurito anche il budget di ricerche web (200 per turno, condiviso tra gli agenti). Le **prove pratiche dal vivo** (oEmbed, pagine embed, tikwm, un Worker di prova su Cloudflare) sono state **bloccate dai permessi della sessione** e sono preparate come lista di test (sezione 8). Molti numeri restano [NV]: sono indicati.

---

## 1. Stato dell'arte (dicembre 2026), in 10 punti

1. **Nessuna API ufficiale dà video o trascrizioni di reel e TikTok di terzi a un privato.** Meta dà metadati, TikTok quasi niente: la Research API è solo per accademici, la Display API solo per i propri video. [V]
2. **Instagram oEmbed è senza token dal 15 giugno 2026** (blog Meta; il changelog dice 15 maggio). Il limite è 1.000 richieste/ora. Dal 3 novembre 2025, però, **non restituisce più `author_name` né `thumbnail_url`**: resta solo l'`html` dell'embed. Che contenga la didascalia è da testare. I termini Meta limitano i metadati oEmbed alla visualizzazione front-end. [V date e campi rimossi; NV didascalia]
3. **Business Discovery** (Graph API, gratis, profilo professionale dedicato + Pagina FB + app Meta):
   - restituisce elenco dei reel, didascalie, data, permalink e conteggi dei creator Business/Creator;
   - il limite Discovery è passato a 1.000 query/utente/ora (giugno 2026); il token dura 60 giorni ed è rinnovabile;
   - **dal 2026 `media_url` viene omesso per i video di terzi** (copyright/download disattivati): non serve a scaricare i reel;
   - interrogare creator di terzi senza App Review in modalità sviluppo è **probabilmente non possibile** [NV].
4. **Apify resta il canale video più solido ed economico.**
   - Instagram Reel Scraper **2,30 $/1000** [V]; TikTok Clockworks **pay-per-event** [V] (≈0,003 $/risultato + ≈0,001 $/download [NV]).
   - Il piano Free dà **5 $/mese ricorrenti, senza carta** [V snippet ufficiale].
   - Il rischio principale è il cambio di prezzo degli attori (segnalati aumenti forti su Clockworks).
5. **Instagram blocca gli IP dei datacenter**: Cloudflare, GitHub Actions, VPS. Lo dice anche la documentazione di instaloader: cloud, VPN e proxy hanno limiti anonimi "molto più stretti" [V]. Gli strumenti open source (yt-dlp, instaloader) funzionano anonimi **da IP domestico**.
   - yt-dlp usa `/api/graphql` con un `doc_id` anonimo e richiede `--impersonate` (curl_cffi) [V codice].
   - `?__a=1` è morto [V].
6. **TikTok ha una sfida JavaScript dal 2026.** Il cookie di sfida dura circa 2 secondi (yt-dlp #16199, risolta a marzo; #17604 aperta da settembre). La pagina video contiene `__UNIVERSAL_DATA_FOR_REHYDRATION__` con `playAddr` e **`subtitleInfos` (sottotitoli WebVTT)** [V codice]. yt-dlp legge già i sottotitoli TikTok (`cla_info`, `subtitleInfos`) [V].
7. **Trascrizione: gratis su Cloudflare.**
   - Workers AI Whisper large-v3-turbo costa 46,63 neuroni/min; con 10.000 neuroni/giorno gratis fanno **≈214 minuti/giorno** [V, doc Cloudflare su GitHub].
   - Gemini legge direttamente l'mp4. Il limite inline sembra salito a **100 MB** (gennaio 2026) [NV]: i 14 MB del codice sono prudenti e vanno bene.
8. **Strade morte o sconsigliate:**
   - RSSHub per Instagram (richiede login);
   - Bibliogram (chiuso dal 2022);
   - viewer anonimi tipo Picuki, Imginn, Dumpor (instabili e pieni di pubblicità);
   - instagrapi e qualsiasi login (challenge e ban);
   - snscrape, tiktok-scraper drawrowfly (abbandonati);
   - Cloudflare **Browser Run** (ex Browser Rendering): **firma ogni richiesta con Web Bot Auth**, header non rimovibili, quindi Instagram/TikTok lo riconoscono come bot [V doc].
9. **MCP:**
   - Apify ha l'MCP ufficiale nel registro MCP (`com.apify/apify-mcp-server`, v0.23.3 del 2026-12-03) [V];
   - TranscriptFetch è attivo (v0.3.0, ottobre 2026; 50 crediti/mese gratis secondo il README) [V];
   - il proxy di Smithery è **chiuso dal 31 ottobre 2026** [V].
   - Gli MCP servono a noi sviluppatori, non alla pipeline automatica.
10. **Scoperta chiave per l'accesso gratuito: molta della stessa conoscenza è già su YouTube.** Dei 15 creator dell'app, **11 hanno un canale YouTube già configurato** in `worker/src/creators.ts`. Nippard, RP e Squat University pubblicano anche Shorts, spesso gli stessi reel [V esistenza, NV quota]. YouTube Data API + Gemini con URL YouTube costa 0 € e non tocca Instagram né TikTok. I creator **solo-Instagram** sono 4: Ariele Foster, Adam Meakins, Rehab Science, Eric Helms.

---

## 2. Classifica delle strade per il nostro caso

Caso: ~15 creator fissi, ~300 video/mese, Cloudflare Worker su piano gratuito, mai l'account principale dell'utente.

| # | Strada | Costo | Affidabilità | Rischio ban/blocco | Volume sostenibile | Note |
|---|---|---|---|---|---|---|
| 1 | **YouTube Data API + Gemini (URL)** per i creator che pubblicano anche lì | 0 € | Alta | Nessuno | Centinaia/mese (limite: quota Gemini) | Già nell'app; va data priorità e deduplicazione |
| 2 | **Apify Free (5 $/mese)**: IG reel + TikTok con video | 0 € fino a ~5 $ | Media-alta (gli attori cambiano) | Nessuno per noi (IP e account di Apify) | ~300–1.500 risultati/mese | Già nel codice, manca solo il token |
| 3 | **Comando Rapido iOS → Worker** (link condivisi a mano) + oEmbed | 0 € | Alta | Nessuno | Quanto l'utente condivide | Il canale "curato"; oEmbed solo per il controllo del link |
| 4 | **Workers AI Whisper** + sottotitoli nativi TikTok | 0 € (≈214 min/giorno) | Alta | Nessuno | Ben oltre il nostro uso | Archivio testuale e riserva quando Gemini è esaurito |
| 5 | **Mac di casa con yt-dlp `--impersonate`** (launchd) → POST al Worker | 0 € | Media (il Mac dorme, gli estrattori si rompono) | Basso anonimo, a basso volume; IP domestico condiviso con l'uso normale | 10–30 video/giorno con pause | Piano B se Apify si rompe o esaurisce il credito |
| 6 | **Business Discovery** con profilo dedicato | 0 € | Media (`media_url` omesso per i video; App Review probabile) | Basso (API ufficiale) | 1.000 query/ora | Solo elenco e didascalie: utile per decidere *cosa* scaricare |
| 7 | **Crediti gratuiti di riserva**: ScrapeCreators 100 una tantum, Supadata 100/mese, TranscriptFetch 50/mese | 0 € | Media | Nessuno per noi | ~250 operazioni in totale | Piano C, senza carta [NV per alcuni] |
| 8 | ScrapeCreators a pagamento (47 $ = 25.000 crediti che non scadono) | ~47 € una tantum | Media-alta | Nessuno per noi | Anni, al nostro ritmo | Unica spesa sensata se tutto il gratuito cade |
| 9 | tikwm.com (API TikTok gratuita di terzi) | 0 € | Bassa-incerta | Servizio terzo, termini da leggere | ? (si parla di 5.000/giorno per IP [NV]) | Solo come riserva TikTok |
| — | Da **escludere**: login/instagrapi, viewer e mirror, RSSHub IG, Browser Run, GitHub Actions per scaricare (IP Azure, repo pubblico con log pubblici), pagine embed come fonte primaria, account multipli per moltiplicare i crediti (viola i termini) | | | | | |

---

## 3. Strategia consigliata per l'accesso GRATUITO

**Principio: "YouTube prima, Apify solo per ciò che esiste solo su Instagram/TikTok, l'utente come curatore, tutto sotto i free tier".**

### Piano A (raccomandato, 0 €/mese)
1. **YouTube come fonte primaria** per gli 11 creator con canale. Lo fa già l'app. Aggiungere:
   - **deduplica** tra reel e Short: stesso creator, durata simile ±2 s, didascalia/titolo simili; se è già su YouTube non si scarica da Instagram;
   - **priorità agli Shorts** con il punteggio "tutorial" esistente.
2. **Apify Free** solo per:
   - i 4 creator solo-Instagram, più gli eventuali nuovi;
   - TikTok di Squat University e Prehab Guys **solo se** il contenuto non è già su YouTube;
   - i link condivisi a mano dall'utente.

   Stima del costo:

   | Voce | Calcolo | Costo |
   |---|---|---|
   | Instagram | 4 creator × 4 reel × 8,7 run/mese ≈ 140 risultati × 2,30 $/1000 | ≈ 0,32 $ |
   | TikTok | ≈ 70 risultati + download | ≈ 0,30 $ |
   | **Totale** | | **≈ 0,6–1 $/mese su 5 $ gratuiti**: margine ×5 contro gli aumenti di prezzo |
3. **Comando Rapido "Condividi → Coach"** per i reel che l'utente vede e trova utili. È la fonte di maggior valore, già prevista. Il Worker fa:
   - oEmbed (senza token) per validare il link;
   - Apify `run-sync` sul singolo post (≈0,003 $).
4. **Analisi:** Gemini sul video, inline fino a 14 MB e Files API oltre. In aggiunta, **trascrizione Whisper su Workers AI** salvata come testo: per la ricerca, come riserva quando Gemini risponde 429 e per i confronti. Su TikTok usare i **sottotitoli nativi** quando l'attore li restituisce.
5. **Guardie di costo e qualità:**
   - `maxTotalChargeUsd` per run (c'è già);
   - **budget mensile** letto da `usageTotalUsd` delle run;
   - **0 risultati = allarme, non successo**.

### Piano B (se Apify si rompe, cambia prezzo o il credito finisce; 0 €)
- **Mac di casa** con `yt-dlp[default,curl-cffi]` aggiornato (nightly/master), `--impersonate chrome`, anonimo, senza cookie.
  - `launchd` lo esegue 2 volte a settimana, con pause tra un video e l'altro, solo sui creator senza YouTube.
  - Scarica mp4 e sottotitoli e li manda al Worker con `POST /ingest-file` (header segreto).
- Attenzione: la issue yt-dlp #17604 (TikTok rotto dal 1° settembre 2026, ancora aperta) indica che il target di impersonation `chrome-150` viene bloccato. Prima di attivare il Piano B, provare i target disponibili (`--list-impersonate-targets`) su 3 video.
- Per Instagram, in alternativa, instaloader anonimo, sempre e solo da casa.
- Se il Mac dorme spesso: Raspberry Pi o vecchio Android con Termux (costo una tantum).

### Piano C (se anche il Piano B si rompe)
- Crediti gratuiti di riserva, un account per servizio:
  - ScrapeCreators 100 crediti (TikTok con URL senza filigrana);
  - Supadata 100 trascrizioni/mese;
  - TranscriptFetch 50 crediti/mese.
- Se servono volumi: **ScrapeCreators 47 $ una tantum = 25.000 crediti** senza scadenza, cioè anni al nostro ritmo. È l'unica spesa che consiglierei.
- In ogni caso: Business Discovery (se attivato) continua a dare elenco e didascalie, che per molti trainer contengono già il protocollo scritto.

---

## 4. Cosa cambiare nell'app (proposte; il codice di produzione NON è stato toccato)
1. **Deduplica YouTube ↔ Instagram/TikTok** in `libraryStore.ts`: prima di accodare un reel di un creator che ha `youtubeChannelId`, cercare uno Short con durata ±2 s e titolo simile negli ultimi 14 giorni. Se c'è, saltare il reel. Risparmio stimato: 50–70% delle chiamate Apify [NV].
2. **Run Apify ristrette** ai creator senza YouTube o con contenuti esclusivi: un campo `socialOnly` o `socialPriority` in `creators.ts`.
3. **Budget mensile Apify**: sommare `usageTotalUsd` delle run in un contatore mensile e fermarsi a 4 $.
4. **Allarme sul vuoto**: run SUCCEEDED con 0 elementi, oppure elementi senza `videoUrl`/`mediaUrls`, diventano un avviso nell'app e la run non viene segnata come completata.
5. **Sottotitoli TikTok**: se l'output Clockworks contiene i link ai sottotitoli, usarli come testo prima di Gemini [NV nome del campo: guardarlo alla prima run].
6. **Whisper su Workers AI** (`@cf/openai/whisper-large-v3-turbo`) come passo testuale gratuito e riserva di Gemini (binding AI nel `wrangler.toml`).
7. **Endpoint `POST /ingest-file`** per il Piano B (mp4 + metadati dal Mac), protetto da header segreto.
8. **oEmbed** per i link condivisi: solo per validare il link ed estrarre lo shortcode. Non usarlo come fonte di autore o miniatura: quei campi sono stati rimossi.
9. Facoltativo, dopo il test: **Business Discovery** per elenco e didascalie dei creator IG, così Apify viene chiamato solo sui reel scelti.

## 5. Cosa serve dall'utente
1. **Token Apify** (priorità 1): account gratuito su apify.com, nessuna carta. Il token va nelle impostazioni del coach, mai nel repo.
2. **Permesso per le prove dal vivo**, a scelta:
   - consentire a Claude di pubblicare un **Worker di prova temporaneo** sull'account Cloudflare, poi cancellato, per misurare cosa vede un Worker su oEmbed, pagine embed e tikwm;
   - oppure aggiungere alla rete dell'ambiente gli host `www.instagram.com`, `graph.facebook.com`, `www.tiktok.com`, `www.tikwm.com`, `apify.com`, `api.apify.com`, `developers.facebook.com`, `ai.google.dev`.
3. **Budget di ricerca più alto** per la prossima sessione (variabile `CLAUDE_CODE_MAX_WEB_SEARCHES_PER_SESSION`): questa ondata l'ha esaurito.
4. **Facoltativo: profilo Instagram dedicato** per Business Discovery: profilo Creator nuovo, Pagina Facebook, app Meta in modalità sviluppo. Mai l'account principale. Tempo stimato 1–2 ore; se serve App Review, 2–5 settimane.
5. **Facoltativo: il Mac acceso** per il Piano B, e il consenso a usare l'IP di casa (basso volume, anonimo).
6. **Decisione consapevole sul rischio legale** (sezione 6).

## 6. Rischi e aspetti legali (non è un parere legale)
- **Termini d'uso:** Instagram vieta la raccolta automatizzata senza permesso [V, testo 2019, due fonti]. Usare Apify sposta il rischio tecnico su Apify, ma non rende l'uso conforme ai termini. Il rischio per noi è contrattuale, non penale.
- **USA:**
  - Meta v. Bright Data (23/01/2024): lo scraping di dati pubblici senza login non è coperto dai termini; Meta ha poi ritirato la causa [V].
  - hiQ v. LinkedIn (2022): era un'ingiunzione preliminare, non una sentenza di merito [V].
- **UE/Italia:**
  - art. 70-ter L. 633/1941: TDM per ricerca, senza opt-out; non ci riguarda come privati;
  - **art. 70-quater**: TDM per tutti su contenuti accessibili lecitamente, **salvo opt-out** del titolare;
  - art. 70-septies (L. 132/2025): stesse regole per l'IA [V].

  Un creator o la piattaforma possono esprimere l'opt-out: va rispettato se presente.
- **Pratica prudente (già in uso):**
  - salvare solo consigli distillati con fonte e link;
  - cancellare l'mp4 dopo l'analisi;
  - niente trascrizioni integrali nel repo pubblico;
  - rimuovere un creator che lo chiede;
  - uso personale, non commerciale. Se l'app diventasse pubblica serve un legale.
- **Rischi tecnici:**
  - cambio di prezzo degli attori: la mitigazione è il tetto e il budget;
  - rotture silenziose (doc_id IG, X-Bogus TikTok): la mitigazione è l'allarme sul vuoto;
  - link firmati che scadono in circa un giorno: la mitigazione è il download immediato;
  - blocco dell'IP di casa nel Piano B: la mitigazione è il basso volume e nessun login.

## 7. Domande aperte
1. Instagram oEmbed senza token: l'`html` contiene la didascalia? (test)
2. Business Discovery funziona su creator di terzi in modalità sviluppo, senza App Review? (test con profilo dedicato)
3. Quanta parte dei reel dei nostri creator è identica agli Shorts? (confronto su 2 settimane)
4. Clockworks: costo reale del download video e nome del campo sottotitoli (prima run).
5. Gemini: limite inline reale (20 o 100 MB) e richieste/giorno del free tier per il modello in uso.
6. Un Cloudflare Worker riceve risposte da Instagram oEmbed, pagine embed e TikTok, o viene bloccato? (Worker di prova)
7. tikwm: termini e limiti reali.
8. Stato di Picuki e ProxiTok (solo per curiosità: non entrano nella pipeline).

## 8. Prove pratiche preparate (non eseguite: permessi negati in questa sessione)
Da eseguire **senza credenziali** su 2–3 reel pubblici di un trainer (es. Squat University), sia da un Worker di prova sia da casa:

| # | Richiesta | Cosa guardare |
|---|---|---|
| 1 | `GET https://graph.facebook.com/v25.0/instagram_oembed?url=https://www.instagram.com/reel/<code>/` | 200? campi? didascalia dentro `html`? |
| 2 | `GET https://www.instagram.com/reel/<code>/embed/captioned/` | didascalia, `video_url` nel JSON della pagina, redirect al login? |
| 3 | `GET https://www.tiktok.com/oembed?url=https://www.tiktok.com/@squatuniversity/video/<id>` | `title`, `author_name`, `embed_product_id` |
| 4 | `GET https://www.tiktok.com/@squatuniversity/video/<id>` (UA browser) | pagina vera (~400 KB) o sfida (~500 byte)? `subtitleInfos`? |
| 5 | `GET https://www.tiktok.com/embed/v2/<id>` | JSON con `playAddr`? |
| 6 | `GET https://www.tikwm.com/api/?url=<url TikTok>` | `play`, `duration`, limiti |
| 7 | Da casa: `yt-dlp --impersonate chrome --write-subs -J <url>` su IG e TikTok | esito, campi, sottotitoli |

Dettagli e header in `12-oembed-embed.md`, `13-endpoint-web-instagram.md`, `14-endpoint-web-tiktok.md`. Annotare gli esiti in quei dossier e in `changelog.md`.

## 9. Novità del periodo (dettagli in `changelog.md`)
- Sono stati scritti 11 nuovi dossier (`10`–`20`). Le verifiche dell'ondata 2 sono in fondo ai dossier `01`–`08`.
- Correzioni importanti:
  - il "200 chiamate/ora" di Business Discovery era sbagliato (è 1.000/ora);
  - oEmbed non dà più autore e miniatura;
  - `view_count` di Business Discovery è stato ampliato, non ristretto;
  - l'art. 70-ter non ha opt-out (il 70-quater sì);
  - TikTok-Api è attivo (v7.3.6, 28/11/2026);
  - instaloader è alla 4.16.1;
  - il reel scraper costa 2,30 $/1000 (non 1 $).
