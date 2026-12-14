---
tipo: operativo
aggiornato: 2026-12-07
fonti: [raw/divisione-social/changelog-2026-12-04.md]
stato: attuale
---
# Registro (log)

Registro cronologico, **solo in aggiunta**: ogni voce nuova va in fondo. Formato: `## [AAAA-MM-GG] tipo | titolo`, con tipo = ingest, query, lint o decisione (vedi `../CLAUDE.md`). Ultime voci: `grep "^## \[" wiki/log.md | tail -10`.

## [2026-12-03] ingest | Prime ricerche: YouTube, Instagram/TikTok, nutrizione, video esercizi, Claude e costi
- Fonti in `raw/ricerche-2026-12/`. Scelta iniziale: Gemini con URL per YouTube, Apify per Instagram/TikTok, Comando Rapido iOS per i link.

## [2026-12-04] decisione | Instagram e TikTok automatici via Apify
- Run due volte a settimana, mp4 analizzato da Gemini, tetto `maxTotalChargeUsd`. Vedi `../raw/ricerche-2026-12/social-instagram-tiktok.md`.

## [2026-12-04] ingest | Divisione Social, ondata 1: dossier 01–08
- 8 ricercatori Haiku: MCP, open source, API commerciali, API ufficiali, trascrizione, tutorial, community e rischi, scoperta e watchlist.

## [2026-12-04] ingest | Divisione Social, ondate 2 e 3: verifiche e dossier 10–20
- Verifiche in fondo ai dossier 01–08, verifica incrociata (`10`). Nuovi temi: Business Discovery, oEmbed, endpoint web, RSSHub, Cloudflare, GitHub Actions, iPhone/Mac, crediti gratuiti, strategie ibride.
- Correzioni principali:
  - il limite di Business Discovery è 1.000 query/ora, non 200;
  - oEmbed non restituisce più autore né miniatura;
  - l'art. 70-ter non prevede opt-out, il 70-quater sì.

## [2026-12-04] ingest | Ondate 2-bis e 3-bis: brief v2, prove dal vivo su Workers AI
- Whisper turbo: 46,6 neuroni/min, accetta l'mp4 diretto.
- I termini oEmbed vietano usi diversi dalla visualizzazione front-end, quindi niente oEmbed nella pipeline.
- Su Apify Free, a credito finito l'account si blocca: niente addebiti a sorpresa.

## [2026-12-04] decisione | L'utente usa un PC Windows, non un Mac
- Piano B riscritto per Windows. Lacuna colmata su Windsor.ai (dossier `25`).

## [2026-12-04] ingest | Ondate 4–9: dossier 25–56, brief v3
- Temi: Windsor e Make, Windows, coach YouTube, Skool, podcast, newsletter, siti ufficiali, export GDPR, browser agentici, AI native, Facebook/Threads, Rumble, archivi, Workers AI video, Media Transformations, profilo dedicato.
- Allerta: i termini Gemini (versione del 17/10/2025) dicono "solo Paid Services" per SEE/CH/UK.
- Prove dal vivo: Gemma 4 vision, clef-flash e clef-omni.

## [2026-12-04] ingest | Ondate 10–12: dossier 57–65, brief v4 e v5
- Termini di Workers AI, Gemini a pagamento, griglia di qualità, podcast italiani, watchlist estesa, via del consenso, due revisioni indipendenti, piano di test per l'utente.
- Whisper su mp4 da 31 MB: OK. MeloTTS deprecato (errore 5028).

## [2026-12-06] decisione | La base di conoscenza adotta il modello "LLM Wiki" di Karpathy
- Ristrutturazione in `raw/` (fonti immutabili: i dossier 01–65 e le ricerche del 3–4 dicembre), `wiki/` (pagine compilate) e schema in `../CLAUDE.md`.
- Il brief diventa `wiki/analisi/strategia-social.md`; la watchlist diventa `wiki/fonti-da-monitorare.md`; costi, creator e roadmap si spostano in `wiki/`.
- Aggiornati `CLAUDE.md`, gli agenti della divisione, HANDOFF e il prompt dell'attività settimanale.

## [2026-12-06] decisione | L'utente attiva Gemini API a pagamento
- Motivi: il free tier di `gemini-3.8-flash` è limitato a 20 richieste/giorno (errore 429 `generate_content_free_tier_requests`) e la clausola "solo Paid Services" vale per SEE/UK. Stima ≈2–3 $/mese. Vedi `costi.md`, [`gemini-free-tier-ue`](concetti/gemini-free-tier-ue.md) e [`gemini`](entita/gemini.md).

## [2026-12-06] ingest | Compilazione iniziale della wiki da tutte le fonti grezze
- 74 pagine in `fonti/` (una per fonte), 26 pagine in `entita/`, 19 in `concetti/`, 6 in `analisi/` + [panoramica](panoramica.md) e indice generato da `tools/genera_indice.py`.

## [2026-12-06] lint | 130 pagine, 0 link rotti, 0 orfane; 24 contraddizioni raccolte
- Dettaglio in [contraddizioni-aperte](analisi/contraddizioni-aperte.md). Corretta in `costi.md` la voce "Mac" (l'utente ha un PC Windows).

## [2026-12-06] decisione | Video degli esercizi generati con l'AI
- L'utente vuole un video vero (non un'immagine) che mostri l'esecuzione corretta, con sé stesso come protagonista.
- App: caricamento mp4/mov nello Studio (salvato a pezzi da 1,4 MB nel Durable Object, max 28 MB, cache IndexedDB sul telefono); il video ha la precedenza su immagini, trainer YouTube e figura.
- Prompt video per ogni esercizio (`videoPrompt` in `src/exercises/nanoPrompts.ts`): 8 s, camera fissa, 1 ripetizione lenta (l'app la ripete in loop), punti chiave ed errori della scheda.
- Generazione: Gemini app → Video (Veo; serve abbonamento Google AI, 2–5 video/giorno), Google Flow (circa 50 crediti/giorno gratis senza abbonamento, da verificare), oppure API Gemini Veo (a pagamento, vedi costi.md).
- La descrizione dell'avatar dell'utente resta solo sul telefono (dato personale, mai nel repo).

## [2026-12-06] decisione | Note di passaggio della Divisione Social
- Scritte in [handoff-divisione-social](handoff-divisione-social.md); voce corrispondente in `docs/HANDOFF.md` (sezione Sub-chats).

## [2026-12-06] ingest | Video AI: 5 fonti in raw/video-ai/ (Omni/Veo, Nano Banana, motion transfer, controllo qualità, pilota squat)
- Veo 3.1 preview chiuso nell'API Gemini il 22/10/2026 [NV]. L'elenco ufficiale dei modelli (gemini-skills, 3/12/2026) ha solo `gemini-omni-1.2-flash` per il video [V].
- Omni non accetta video caricati in SEE, Svizzera e Regno Unito [V]: niente motion transfer con Google per l'utente.
- Parametri esatti di Interactions API, Nano Banana 2.1 e Decisions API letti nei repo ufficiali `google-gemini/gemini-skills` e `gemini-api-cli`.
- Ricerca fatta direttamente dall'esperto video: la sessione non poteva lanciare sotto-agenti `ricercatore-social`.
- Da questo container non sono raggiungibili ai.google.dev, aistudio.google.com, fal.ai, replicate.com e YouTube.

## [2026-12-06] decisione | Strategia video AI: piano A = fotogrammi chiave (Nano Banana 2.1) + Gemini Omni 1.2 Flash + controllo automatico
- Pagina [analisi/strategia-video-ai.md](analisi/strategia-video-ai.md). Pilota sul solo back squat (< 2 $), poi gli altri 76 dopo l'ok dell'utente (≈ 35–50 $).
- Piano B: Kling v3 Motion Control su fal con un clip con diritti, high-bar e a 45°. Il clip Squat University proposto (low-bar, laterale) non corrisponde alla scheda.
- Per l'implementazione serve il permesso dell'utente a modificare il Worker (tabella `video_jobs`, endpoint per le foto).

## [2026-12-06] decisione | Audit tecnico del CTO: voto 3/10, piano verso il 9/10 entro il 20/12
- Documento: `docs/azienda/audit-tecnico.md` (voti per area, problemi P0–P3, piano in 14 passi con sforzo, rischio e criterio di "fatto").
- Misure: 33 + 53 test unitari verdi; `tsc --noEmit -p .` della radice non controlla nessun file (serve `tsc -b`); bundle da 944 kB; `libraryStore.ts` (1.421 righe) senza test; 19 deploy del Worker il 6/12 da sessioni diverse.
- Critici: la produzione gira su codice non in `main` (rami `claude/trascrizioni-creator`, `claude/jolly-mendel-mgqi1d`); immagini in base64 nei log (`VGDUMP`); `Library.migrate()` fallisce su un database nuovo (`UPDATE lib_sheets` prima del `CREATE`); `ADMIN_TOKEN` copre anche foto, video e chiavi sotto `/library`.
- Storia git (tutti i rami): nessun segreto né dato personale trovato.
- Proposte da approvare: `/diag` con `SMOKE_TOKEN`, Worker di staging, deploy solo da GitHub Actions, protezione di `main`, chiave Anthropic aziendale con tetto, un Durable Object per utente in UE.

## [2026-12-06] ingest | business/2026-12-06-mercato (strategia per commercializzare l'app)
- Concorrenti, prezzi, costo AI per utente (Opus ≈5 $, mix Haiku + Sonnet ≈0,65 $/mese), requisiti UE/UK (dati sanitari, Usage Policy Anthropic, AI Act art. 50, contenuti dei creator, deepfake), App Store contro PWA, repo privato.
- Nuove pagine: [fonte](fonti/business-mercato-2026-12-06.md), [analisi/business](analisi/business.md); sintesi e decisioni per l'utente in `docs/azienda/audit-business.md`; aggiornato `costi.md`.

## [2026-12-06] ingest | Design: benchmark di 10+ app e audit UX/UI dell'app reale
- Fonti in `raw/design/2026-12-06-benchmark.md` (Fitbod, Hevy, Strong, Future, Ladder, MacroFactor, Yazio, Noom, Whoop, Apple Workout Buddy, coach Gemini di Fitbit, streak). Sintesi in [analisi/design.md](analisi/design.md); audit e backlog D1–D25 in `docs/azienda/audit-design.md`.
- Trovati con screenshot 390×844: schermo bianco in modalità allenamento se `/library/frames` risponde senza `frames` (nessun error boundary); "2 x 15" letto come 2 ripetizioni in una sola serie.
- macrofactor.com non è raggiungibile da questo container: le pagine MacroFactor sono citate dai risultati di ricerca.
## [2026-12-06] ingest | 2026-12-06-test-mattia-pieri
- Nuova modalità del Worker: "trascrizione completa di un creator", con YouTube senza chiave tramite la pagina della playlist e Instagram tramite Apify. Le trascrizioni vanno nel repo privato `fitness-coach-creator-data`.
- Il canale di Mattia Pieri ha 1.184 video. Costo misurato per Short: circa 3.000 token.

## [2026-12-06] decisione | Le chiavi dei servizi sono dell'azienda, non del cliente
- L'utente: l'app sarà dei clienti, che non devono avere una chiave Apify. Il token Apify (e in prospettiva Gemini e YouTube) va solo nei segreti del Worker.


## [2026-12-06] decisione | S1–S3 del CTO: rete di sicurezza, Worker riallineato a main, CI
- Produzione riallineata: uniti in `main` i rami `claude/jolly-mendel-mgqi1d` e `claude/trascrizioni-creator` (già pubblicati), poi deploy da `main` (`0a1a343`). Tolta da `CLAUDE.md` la regola "unisci i rami claude/* prima del deploy", in contrasto con "deploy solo da main".
- App: `ErrorBoundary` (schermate, allenamento, radice) e validazione scritta a mano delle risposte del server in `src/apiSchemas.ts` (zod scartato: ~50 kB in più nel bundle). `e2e/robustness.spec.ts` fallisce sul codice precedente e passa sul nuovo.
- Worker: `UPDATE lib_sheets` spostato dopo il `CREATE` (test su database nuovo con `node:sqlite`, che richiede Node ≥ 22.13); via `VGDUMP`; modello di default `gemini-3.8-flash` (quello già scelto in produzione); timeout su tutte le fetch esterne della Biblioteca (120 s, Apify 300 s).
- CI: `.github/workflows/verify.yml` (`npm ci` + `npm run verify`, ~4 minuti). Nei test e2e locali usare `E2E_PORT` diverso per sessione: con `reuseExistingServer` si rischia di provare il server di un'altra sessione.

## [2026-12-06] decisione | S0: l'app si sposta sul Worker Cloudflare (static assets), trasloco dei dati via server
- Scelta: **l'app servita dallo stesso Worker** `fitness-coach-api`, con i file **dentro il bundle** (`dist-cf/app-files.json`, `worker/src/appHost.ts`). Motivi: stesso indirizzo dell'API (niente CORS), il manifest con il codice del trasloco lo genera il Worker, un solo deploy da `main`, nessuna risorsa nuova. Prove fallite: creare un progetto Pages è stato bloccato dai permessi della sessione; gli "static assets" dei Workers ricevono 401 sull'upload (`/workers/assets/upload`): il proxy sostituisce il token temporaneo dell'upload. Bundle: 2,4 MB, 530 kB gzip (limite Free 3 MB). Contro: ogni file statico conta come richiesta del Worker (100.000/giorno gratis) e l'indirizzo contiene "api" e l'identificativo dell'account. Quando ci sarà un deploy da GitHub Actions con un token vero, passare agli static assets e a un dominio proprio (≈10 €/anno).
- Trasloco: il vecchio indirizzo carica il localStorage (`fitness-coach*`) con `POST /transfer` (token del server) e riceve un codice casuale da 128 bit valido 24 ore; il nuovo lo scarica con `GET /transfer?code=` **prima** di avviare lo store. Su iPhone l'app della schermata Home ha uno spazio dati separato da Safari: il codice finisce anche nello `start_url` del manifest, così la nuova icona ripete il trasloco al primo avvio. Immagini e video non si spostano: sono già sul server.
- Limiti: le notifiche vanno riattivate con un tocco sulla nuova icona (permesso per origine); finché la vecchia icona esiste le notifiche possono arrivare doppie.
- Verifica in produzione (18:40 UTC, deploy `c4d5aa3`): `/` serve l'app (screenshot 390×844 con la schermata Oggi, zero errori JS), `/manifest.webmanifest?c=…` ha il codice nello `start_url`, `GET /transfer` con codice inesistente → 404, `POST /transfer` senza token → 401. GitHub Pages non è raggiungibile da questa sessione (proxy): il banner sul vecchio indirizzo è provato solo con l'e2e.
- **Conflitto di deploy:** alle 18:32 la sessione VIDEO SQUAT ha pubblicato dal ramo `claude/jolly-mendel-mgqi1d` (commit `83d834b`, che rimette il video nei log con `VGDUMP`), cancellando il deploy di `main` delle 18:29. Ripubblicato `main`. Il video si può già scaricare con `GET /library/video?key=ex:back-squat` (con token): i log non servono. Quel ramo va unito a `main` senza la diagnostica nei log prima di ogni nuovo deploy.

## [2026-12-06] query | Profondita dello squat in B e nel video Omni
Fonte: raw/video-ai/2026-12-06-profondita-squat.md. Ordine proposto: B come ULTIMO fotogramma (clip A->B + B->A), riferimento di posa (manichino) per Nano Banana senza modificare A, prompt geometrico senza "parallel"; vista 30 gradi dal profilo come ripiego. Da ingerire in strategia-video-ai.md.

## [2026-12-06] decisione | S9: primo avvio con 7 domande e piano generato dal server
- Rotta aperta `POST /onboarding/plan` con tetto di spesa (1 $/giorno, 10 $/mese, 5/IP/giorno), prompt costruito dal server, validazione `PlanSchema` + `checkPlan`; riserva: piano da regole sul telefono. Regole e flusso in [analisi/primo-avvio.md](analisi/primo-avvio.md).
- Costo misurato: 0,157 $ e 58 s per piano (Sonnet 5.5). Tetto in uscita portato a 20.000 token (12.029 usati per 4 giorni).
- Deploy: dopo il primo `wrangler deploy` il Durable Object ha continuato a rispondere con il codice vecchio (404 sulla rotta nuova, mentre l'ingresso era nuovo); un secondo deploy identico l'ha riallineato. `wrangler tail` dà 403 dal proxy: i log si leggono con l'API `workers/observability/telemetry/query`.
- I sotto-agenti coach-allenamento e nutrizionista non erano avviabili da questa sessione: regole da far rivedere.

## [2026-12-06] ingest | allenamento/2026-12-06-evidenze-programmazione
- Nuova pagina [analisi/allenamento.md](analisi/allenamento.md): regole del coach-allenamento su sicurezza (screening, segnali d'allarme, regola del dolore 3/10), frequenza, volume (serie per muscolo), RIR, recuperi, esercizi, limiti e obiettivi. Fonti: ACSM 2009 e 2026, WHO 2020, Schoenfeld, Refalo, Singer, NICE NG226 e NG59, Crossley 2016.
- Revisione del primo avvio: 15 correzioni e 13 casi di test in [analisi/primo-avvio.md](analisi/primo-avvio.md), sezione "Revisione coach-allenamento". Le più gravi: con le ginocchia viene tolto tutto il lavoro sui quadricipiti; `checkPlan` non controlla gli esercizi del piano del modello; manca lo screening di salute.

## [2026-12-06] ingest | 2026-12-06-revisione-primo-avvio (nutrizione)
- Nuova pagina [analisi/nutrizione.md](analisi/nutrizione.md) con le regole S/E/M/V/P/L (ISSN, EFSA, SACN, NHS, FSA); sezione "Revisione nutrizionista" in [primo-avvio](analisi/primo-avvio.md) con 12 correzioni (D1-D12) e 13 casi di test.
- Più urgenti: niente deficit a minorenni e sottopeso, domanda "Salute" unica con il coach; pasti che rispettano le proteine (oggi 57 % per un profilo vegano); vincoli (parmigiano ai vegetariani, miele ai vegani); spesa su 7 giorni in confezioni UK.

## [2026-12-06] decisione | S9 correzioni: /onboarding/plan protetta dal codice dell'app, registro unico della spesa AI (25 $/mese), piano locale subito
- **Protezione scelta: il codice dell'app (`APP_TOKEN`) obbligatorio** su `/onboarding/plan`; senza codice l'app non chiama il server e mostra il piano locale. Scartati: limite per IP (già presente ma aggirabile con IP diversi), controllo dell'origine (l'header `Origin` si falsifica con curl), gettone monouso (senza account chiunque può chiederne uno: sposta il problema). Con un solo utente il codice è la barriera più semplice e robusta. Rischio residuo in `docs/azienda/audit-tecnico.md` §9.
- **Registro unico della spesa AI** (`worker/src/spend.ts`, tabella SQL `ai_spend` del Durable Object): coach Anthropic, piani del primo avvio, Gemini (Biblioteca, trascrizioni, controlli), immagini e video. Prima di ogni chiamata si prenota il caso peggiore; se il totale del mese supererebbe 25 $ (`AI_MONTHLY_USD`) la chiamata non parte. Dopo, si registra il costo reale (token) o la stima di listino (immagini/video). Visibile in Impostazioni › Avanzate (`GET /spend`). Al primo avvio il registro importa la spesa di dicembre già nota: video (`video_jobs.cost`), trascrizioni (token di `tr_items`), piani (`onboarding:spend`); la spesa del coach precedente non era registrata.
- **Velocità:** piano locale visibile in ≈1,4 s (e2e, prima: quanto il server, 58 s in produzione), stato onesto "Il coach sta rifinendo il tuo piano…", sostituzione quando arriva il piano del server. Il tempo del modello (58 s) non cambia: ridurlo (uscita solo delle parti che cambiano) resta una proposta.
- Verifica in produzione (deploy `9071a25`, 19:17 UTC): `POST /onboarding/plan` senza token, con token sbagliato o vuoto → 401; `GET /spend` senza token → 401; `/health` 200. Log: "spesa AI: registro avviato con video 0,09 $, Gemini 0,25 $, piani 0,16 $". I costi dei piloti video precedenti al riavvio (seed 6) non sono recuperabili: il registro di dicembre parte sottostimato di qualche dollaro.

## [2026-12-06] ingest | video-ai/2026-12-06-pilota-squat-prove-dal-vivo
- Pilota back squat provato dal vivo: API Nano Banana e Omni funzionanti; profondità risolta nei fotogrammi con il manichino di posa (B prima, A da B); V1 scartata perché Omni ignora B in mezzo, in uso V3 (discesa + estensione).
- Fermato dai crediti Gemini esauriti (402, 19:41 UTC). Spesa del pilota ≈ 3,5–4 $. Copie di revisione in D1 privato `fitness-coach-review`, mai nei log.

## [2026-12-07] decisione | Video: tetto di spesa reale e meno tentativi
- Spesa del pilota squat ricontata dai log: ≈4 $ senza un video buono (stima iniziale 1–2 $). Cause e correzioni in [costi](costi.md): costo accumulato tra i riavvi, 3 tentativi sui fotogrammi, 2 sui video.
## [2026-12-07] decisione | S9b: sicurezza e allenamento nel primo avvio
- Domanda unica "Salute" (cuore/pressione/diabete, dolore al petto o svenimenti, gravidanza o post-parto, disturbo alimentare, intervento o infortunio recente, malattia renale o farmaci per il peso), "Nessuno di questi" a un tocco. Campo `health` facoltativo nelle risposte: le app vecchie restano valide.
- Minorenni, BMI < 18,5, disturbi alimentari, gravidanza e patologie: calorie di mantenimento (nessun deficit), messaggio gentile con chi consultare (GP, dietista, ostetrica, Beat); con gravidanza, DCA e patologie la schermata "Il tuo piano" non mostra kcal né grammi. Screening di cuore, petto, gravidanza o infortunio: allenamento leggero (2 serie, RIR 4, niente intervalli).
- Il server impone le stesse regole anche se il modello sbaglia: target calcolati dalle regole, testi di sicurezza sempre aggiunti, `checkPlan` scarta esercizi vietati per limiti (ginocchia, schiena, spalle), attrezzatura e livello (nomi inglesi e italiani), serie fuori 1-5, ripetizioni fuori 5-20, RIR mancante, intervalli con lo screening positivo, due stacchi pesanti nella stessa seduta. Nel prompt le regole di allenamento esplicite.
- Allenamento: con le ginocchia restano i quadricipiti (box squat su panca alta, pressa a range ridotto, step-up basso, sedia al muro, regola del dolore 3/10); RIR in ogni esercizio principale (settimana 1 RIR 3, poi 2) e serie di avvicinamento; il cardio di chi dimagrisce si aggiunge solo da 60 min e non toglie più un esercizio di forza; complementari a 60 s per tutti; leg extension = quadricipiti, superman = core, diamond push-up e Bulgarian vietati a chi inizia; segnali d'allarme sempre nelle note del coach.
- Non fatto in S9b (restano nella revisione): volume per muscolo (C7), durata stimata (C8), principiante max 3 full body (C9), progressione a corpo libero (C11 in parte), età ≥ 65 (C13), "nascondi i numeri" fuori dal primo avvio. Nutrizione (proteine, macro, vincoli, spesa) = S9c, bozza sul ramo `wip/s9c-nutrizione-alimenti` (non unito).
- Verifica in produzione (deploy `2459f6a`, versione c4b12f00): app servita con la domanda "Salute"; percorso reale a 390×844 (dimagrire, corpo libero, ginocchia, disturbo alimentare) → riquadro "Prima di iniziare" con GP/dietista/Beat, nessuna kcal mostrata, box squat su panca alta e step-up basso al posto di squat e affondi; `POST /onboarding/plan` senza codice → 401. Non provata la rifinitura col modello vero (serve il codice dell'app, costa ≈0,09 $).
## [2026-12-07] decisione | Design: l'utente sceglie Nube
- Scelta tra Scatto, Nube e Volt: **Nube** (pastello lilla/menta, Plus Jakarta Sans, chiaro e scuro dal telefono con scelta in Impostazioni). Le altre direzioni sono state tolte dal codice. Dettagli in [design](analisi/design.md).
- UX da fare dopo la scelta (non iniziati): (1) onboarding con anteprima del piano che si costruisce; (2) "ultima volta" e spunta+recupero in Allenamento; (3) Oggi con un solo "prossimo passo" in alto; (4) registrare un pasto in 1-2 tocchi; (5) stati vuoti e scheletri di caricamento; (6) icone coerenti al posto delle emoji; (7) feedback tattile e record a fine allenamento; (8) obiettivo settimanale indulgente al posto della serie giornaliera.

## [2026-12-07] decisione | Video generati in pausa
- L'utente rimanda i video generati (troppo costosi). Interruttore `VIDEO_GEN_ENABLED = false` in `worker/src/videoGen.ts`: nessuna chiamata a immagini o video. Stato, lezioni e passi per ripartire in [Strategia video AI](analisi/strategia-video-ai.md).
- Verifica in produzione (deploy da main `346e8c9`, versione 3315976d): app servita con Nube, font Plus Jakarta Sans, sfondo #f4f0ff chiaro e #14111f scuro; Oggi, Allenamento, Pasti e Spesa a 390×844 controllati in chiaro e scuro, nessun errore JS.

## [2026-12-07] decisione | Oggi con un solo prossimo passo e modalità allenamento con "ultima volta" e record (S11/S13, prime parti)
- Oggi: card principale scelta da `src/today.ts` (allenamento, prossimo pasto, spesa, riposo, giornata completata); mobilità su una riga. Allenamento: "ultima volta" per serie, peso precompilato, "Serie fatta" avvia da solo il recupero, record personali (Epley) nel riepilogo. Dati: solo i diari già esistenti. Nota di metodo: l'e2e locale riusa un server già in ascolto sulla porta 4173 (`reuseExistingServer`): con più worktree usare `E2E_PORT` diversa, altrimenti si testa la build di un altro ramo.

## [2026-12-07] decisione | Chat del Coach su iPhone: tastiera, barra e intestazione (errore da non ripetere)
- **Sintomo (iPhone, PWA standalone):** layout scombinato, campo di scrittura sotto la barra flottante o coperto, intestazione che scorreva via o "saltava" all'apertura della tastiera.
- **Causa:** la chat era una pagina normale che scorreva col documento. Il campo era `position: sticky` con `bottom: safe-area + 86px` tarato sulla barra `position: fixed`; i nuovi messaggi usavano `scrollIntoView`, che scorre anche il documento (e porta via l'intestazione). Su iOS la tastiera **non** riduce il layout viewport (né `100vh`/`100dvh`, né `interactive-widget`, che Safari ignora): riduce e sposta solo il *visual viewport*. Così la barra fixed restava agganciata al fondo del layout viewport (dietro la tastiera o in mezzo), il campo sticky restava 86 px sopra un fondo che non c'era più e Safari spostava la pagina per mostrare il campo. In più un vecchio `padding-right: 44px` sull'intestazione (per un'icona tolta) mandava a capo il sottotitolo.
- **Soluzione:** `src/viewport.ts` espone `--vvh` (altezza del visual viewport), `--vv-top` (suo spostamento) e `html[data-kb]` (tastiera aperta: visual viewport più basso del layout di oltre 120 px, oppure campo di testo con il fuoco su schermo touch). Nella scheda Coach (`.app.chat-mode`) `main` è una colonna `position: fixed` alta `--vvh` e spostata di `--vv-top`: intestazione ferma, lista messaggi con scroll interno (`overscroll-behavior: contain`), campo in fondo; documento bloccato (`html.chat-lock`). Con `data-kb` la barra di navigazione si nasconde (in tutte le schermate) e il campo sta subito sopra la tastiera. L'ultimo messaggio resta visibile con `scrollTop` sulla sola lista e un `ResizeObserver` quando la tastiera cambia l'altezza. `interactive-widget=resizes-content` nel viewport vale per Android.
- **Regola:** mai `100vh`, `sticky` con offset fissi o `scrollIntoView` per schermate con tastiera; si usa il visual viewport. Test: `e2e/chat-layout.spec.ts` (tastiera iOS simulata con mock di `visualViewport`, Android con finestra ridotta). WebKit di Playwright non scaricabile dal proxy delle sessioni: provato solo con Chromium; la tastiera vera va controllata sull'iPhone.
- 2026-12-07 | design | Allenamento: serie intera (ripetizioni −/+ precompilate, niente conteggio a tocchi), corpo libero senza peso/record, 'Serie fatta' ancorato in basso.

## [2026-12-09] decisione | Estrazione della conoscenza dei trainer con l'app Gemini dell'utente
Prompt in `wiki/analisi/prompt-gemini-trainer.md`: schede esercizio strutturate con i minutaggi delle posizioni chiave, niente trascrizioni integrali. I risultati arrivano in Google Docs e vanno sul server, mai nel repo. Elenco dei calisthenics [NV].

## [2026-12-14] ingest | Mercato italiano: app di nutrizione e allenamento, prezzi, costo dei nutrizionisti
- Tre dossier dei ricercatori (Haiku) in `raw/business/2026-12-14-italia-*.md`; sintesi in [analisi/mercato-italia.md](analisi/mercato-italia.md).
- Quasi tutto [NV]: App Store e siti ufficiali non raggiungibili dalla sessione (DNS).
- Decisioni della conversazione: la conoscenza si costruisce valida per Italia e Regno Unito (raccomandazioni nazionali etichettate `it`/`uk`), il paese si sceglie prima del lancio a pagamento; per la dieta personalizzata in Italia serve un professionista nel processo (da confermare con un legale).

## [2026-12-14] ingest | 2026-12-14-metryc-ai
- Metryc AI: piccola app iOS di coach AI (allenamento + pasti), sviluppatore Humuli LLC, pochissime recensioni, prezzi in conflitto, nessuna spesa. Aggiunta a [analisi/mercato-italia.md](analisi/mercato-italia.md). Tutto [NV]: sito e App Store non raggiungibili.

## [2026-12-14] ingest | librerie di esercizi già pronte
- Fonte: `raw/video-ai/2026-12-14-librerie-esercizi.md`; sezione "Librerie già pronte" in [analisi/strategia-video-ai.md](analisi/strategia-video-ai.md).
- free-exercise-db: dati pubblico dominio, copertura 50/77 per nome [V], ma immagini di provenienza dubbia (non usabili). MuscleWiki API da 10 $/mese ma video non archiviabili. Gymvisual: licenza una tantum, GIF 0,9 $ ciascuna (77 ~69 $), copertura stimata 45-55/77 [NV]. Yoga e mobilità scoperti ovunque.
- Siti commerciali non raggiungibili dalla sessione: licenze e prezzi da snippet [NV]. Raccomandazione: prova da 10 GIF Gymvisual (~9 $) dopo ok dell'utente.
