---
tipo: analisi
aggiornato: 2026-12-14
fonti: [raw/video-ai/2026-12-06-pilota-squat-prove-dal-vivo.md, raw/video-ai/2026-12-06-profondita-squat.md, raw/video-ai/2026-12-06-google-omni-veo-api.md, raw/video-ai/2026-12-06-nano-banana-immagini.md, raw/video-ai/2026-12-06-motion-transfer.md, raw/video-ai/2026-12-06-controllo-qualita.md, raw/video-ai/2026-12-06-riferimenti-prompting-pilota.md, raw/ricerche-2026-12/video-esercizi.md, raw/video-ai/2026-12-14-librerie-esercizi.md]
stato: attuale
---

# Strategia video AI: l'utente che esegue ogni esercizio (2026-12-06)

## In breve
- Obiettivo: per ognuno dei 77 esercizi di `NANO_SPECS`, un video di 4–8 s in cui l'utente fa **una** ripetizione perfetta, riprodotto in loop. Tutto automatico dopo il caricamento delle foto.
- **Novità decisive (dicembre 2026):**
  - Veo non esiste più nell'API Gemini. Il suo posto l'ha preso **`gemini-omni-1.2-flash`**, che costa 0,07 $/s a 720p.
  - Per chi sta in SEE o nel Regno Unito Omni **non accetta video caricati**: niente motion transfer con Google.
- **Raccomandazione:** pipeline **"fotogrammi chiave + Omni"** (piano A).
  1. Nano Banana 2.1 genera dalle foto dell'utente i fotogrammi "partenza" e "punto più basso", con la camera giusta.
  2. Gemini controlla i fotogrammi.
  3. Omni anima la ripetizione tra i fotogrammi.
  4. Gemini controlla il video e, se serve, rigenera.

  Il **motion transfer con Kling** (piano B) resta il ripiego per gli esercizi in cui il piano A sbaglia la biomeccanica.
- **Si parte con un pilota sul solo back squat** (circa 1–2 $). Si estende agli altri 76 solo dopo l'ok dell'utente. Costo stimato per 77 esercizi: **circa 35–50 $** una tantum.

## Stato: IN PAUSA (decisione dell'utente, 7/12/2026)
- I video generati costano troppo: rimandati a una fase successiva. Interruttore `VIDEO_GEN_ENABLED = false` in `worker/src/videoGen.ts`. Con l'interruttore spento non parte nessuna chiamata a Nano Banana, a Omni o ai controlli, nemmeno dopo una ricarica dei crediti.
- **Per ripartire:**
  1. Metti `VIDEO_GEN_ENABLED = true`, unisci a `main` e pubblica da `main`.
  2. Il job `back-squat` riprende dalla fase `video` con i fotogrammi A/B buoni già salvati, quindi niente nuove immagini.
  3. Al primo giro prova V3: circa 0,42 $ per tentativo, al massimo 2 tentativi.
  4. Controlla il risultato sulle copie di revisione nel D1 `fitness-coach-review` (API D1 dell'account, tabella `review_files`).
- **Cose da tenere:**
  - **Manichino di posa:** `tools/pose/manichino.py` genera `worker/src/poses.ts`; serve un manichino per ogni esercizio in movimento.
  - **Ordine "B prima, poi A da B".**
  - **V3:** discesa con B come ultimo fotogramma, poi estensione.
  - **Controlli:** `redo: none` vale come approvato; massimo 3 tentativi sui fotogrammi e 2 sui video; spesa accumulata tra un riavvio e l'altro.
- **Da fare prima di estendere ad altri esercizi:**
  - Verificare V3 su un solo esercizio.
  - Valutare un'anteprima a 360p (circa 0,14 $ per 6 s [NV]) prima del 720p.
  - Il revisore Gemini dei fotogrammi non è affidabile sulla profondità.
- Spesa totale del pilota: circa 4 $, senza un video buono ([costi](../costi.md)).

## Risultati del pilota dal vivo (6/12, sera)
Dettagli: [prove dal vivo](../fonti/video-ai-pilota-prove-dal-vivo.md).
- L'API funziona come previsto; Omni dà camera ferma, identità stabile, una sola ripetizione.
- **Fotogrammi:** si genera **prima B** (punto più basso) copiando un **manichino di posa** (`tools/pose/manichino.py` → `worker/src/poses.ts`), poi **A modificando B**. Modificare A per ottenere B lasciava lo squat al parallelo.
- **Video:** V1 (A, B, A in un colpo) **scartata**: Omni ignora B in mezzo e fa mezzo squat (4 video su 4). In uso **V3**: discesa A→B con B come ultimo fotogramma (3 s) + estensione con la risalita (3 s). Da verificare dopo la ricarica dei crediti.
- **Controllo qualità:** affidabile sui video (ha bocciato tutti i mezzi squat), poco affidabile sulla profondità dei fotogrammi.
- **Spesa del pilota:** ≈ 3,5–4 $ [NV]. Crediti prepagati Gemini esauriti alle 19:41 UTC: la pipeline aspetta la ricarica.

## Librerie già pronte (2026-12-14)
Alternativa economica ai video AI (in pausa). Fonte e tabella completa: [raw/video-ai/2026-12-14-librerie-esercizi.md](../../raw/video-ai/2026-12-14-librerie-esercizi.md). Metodo: nomi di free-exercise-db confrontati con i 77 id [V]; tutto il resto da snippet di ricerca, perché i siti commerciali non erano raggiungibili [NV].

| Libreria | Licenza e uso commerciale | Formato | Costo | Copertura sui 77 |
|---|---|---|---|---|
| free-exercise-db | Dati: Unlicense [V]. **Immagini: provenienza dubbia** (forse ExRx.net, richieste di rimozione, issue #13) [V]: non usabili in un'app a pagamento | 2 foto per esercizio | 0 | 50/77 (42 esatti + 8 approssimati) [V]; mancano quasi tutti yoga e mobilità |
| wger | Dati CC-BY-SA per singolo esercizio: attribuzione e share-alike [NV] | immagini | 0 | non misurata |
| ExerciseDB | Tutti i diritti riservati, licenza solo finché si paga, vietato archiviare [NV] | GIF/video | prezzi non pubblici | non misurata |
| MuscleWiki API | Commerciale incluso nei piani a pagamento; **vietato scaricare o ospitare i video**; attribuzione obbligatoria [NV] | video MP4 (uomo/donna, fronte/lato) | **10 $/mese** (1.000 chiamate, solo inglese); 39,99 $ per 14 lingue | stima 45-55/77 [NV] |
| **Gymvisual** | Licenza commerciale perpetua, una tantum, file nostri; vietati uso per addestrare/generare con AI e white-label [NV] | GIF, video, illustrazioni (uomo/donna, ~10.000 voci) | GIF 0,9 $ (da 10 in su), video 6 $ (da 5 in su): **77 GIF ~69 $ una tantum**, 77 video ~462 $ | stima 45-55/77 [NV] |
| Muscle & Motion, ExRx, WorkoutLabs, Hyperhuman | solo preventivo, prezzi alti o non pubblici [NV] | video/illustrazioni | fuori budget probabile | n.d. |

### Raccomandazione
- **Gymvisual, GIF animate** per gli esercizi che corrispondono (circa 45-55 su 77). Il costo è una tantum (45-70 $), i file sono nostri e restano anche se il fornitore cambia, nessun canone. Si servono dal nostro storage, senza hotlink.
- MuscleWiki è la seconda scelta: video migliori e due angolazioni, ma 10 $/mese per sempre, nulla in nostro possesso, niente cache dei video e obblighi di attribuzione.
- free-exercise-db: usare solo i **dati** (nomi, muscoli, istruzioni in inglese) e **non le immagini**, finché la provenienza non è chiarita.
- **Cosa manca:** yoga e mobilità (circa 25-30 esercizi) probabilmente non coperti da nessuna libreria; sono quelli che nelle librerie gratuite non esistono. Restano testo, illustrazioni o la pipeline AI quando ripartirà. Nessuna libreria mostra l'utente stesso né gli errori comuni.
- **Prossimo passo (richiede un sì dell'utente):** acquistare un pacchetto di prova di 10 GIF Gymvisual (circa 9 $), controllare qualità, stile e licenza (leggere `gymvisual.com/content/9-license` e le condizioni d'uso, oggi non raggiungibili da qui), e solo dopo comprare il resto. In parallelo, far verificare i 77 nomi sul sito (ricerca per nome) per sostituire la stima con un conteggio vero.
- **Rischi:** licenze e prezzi non verificati sulle pagine ufficiali; Gymvisual vieta l'uso con AI (non usare le GIF come riferimento per Nano Banana/Omni) e le istanze white-label; stile generico (non l'utente).

## Cosa è cambiato rispetto alle pagine precedenti
- [Video degli esercizi](../concetti/video-esercizi.md) consigliava Wan-Animate con clip di YouTube, e `costi.md` riportava prezzi Veo 3.1. Entrambi sono **superati**:
  - Veo preview è chiuso dal 22/10/2026 [NV, documentazione ufficiale via snippet; coerente con l'elenco ufficiale dei modelli, che non lo contiene più, V];
  - il motion transfer richiede un clip con diritti per ogni esercizio;
  - Omni non accetta video dall'UE [V].
- La prova in Flow (6/12) ha confermato che **l'identità e la vista vanno date con immagini, non con il testo**. Il piano A mette identità, vista, formato e posa del punto più basso **nei fotogrammi**. Al video resta solo il "come ci si muove tra due pose".

## Classifica delle pipeline

Voti da 1 a 5, 5 = migliore. I costi per video sono per circa 6 s.

| # | Pipeline | Tecnica | Volto | Automazione | Costo per video (1 tentativo) | 77 esercizi (con rifacimenti) | Note |
|---|---|---|---|---|---|---|---|
| **A** | **Nano Banana 2.1 (2 fotogrammi) → Omni primo+ultimo fotogramma / estensione → controllo Gemini** | 4: pose chiave garantite e controllabili sulle immagini; il percorso tra le pose è inventato | 4: identità da 3–6 foto di riferimento (fino a 14) | **5**: un solo fornitore, la chiave c'è già, API asincrona | circa 0,50 $ (0,08 di immagini + 0,42 di video) | **circa 35–50 $** | da provare: rispetto del percorso, una sola ripetizione |
| B | Nano Banana (immagine del personaggio) → **Kling v3 Motion Control** (fal) con un clip reale → controllo | **5**: biomeccanica del clip | 3–4: bene secondo le rassegne [NV]; il volto passa da un terzo soggetto | 2: serve un clip con diritti, per ogni esercizio e con la stessa vista | circa 0,80 $ (0,126 $/s) [NV] | circa 70–80 $ più il tempo per trovare 49 clip | utile dove A fallisce |
| C | Come B, ma con **Wan 2.2 Animate** (fal) | 4 | 3 | 2 | 0,24–0,48 $ (0,04–0,08 $/s) [NV] | circa 30–40 $ più i clip | qualità più rigida [NV] |
| D | Omni con **video di riferimento** (motion transfer Google) | 5 | 4 | — | 0,42 $ | — | **vietato in SEE/CH/UK** [V]. Aggirarlo (IP fuori UE) è contro i termini: escluso |
| E | Veo 3.1 GA su Vertex con immagini di riferimento | 3 | 4 | 3: progetto Google Cloud e altra autenticazione | 3,20 $ (0,40 $/s, solo 8 s) [NV] | circa 300 $ | troppo caro |
| F | Solo testo (Flow, Omni testo→video) | 1 | 1 | 4 | 0,42 $ | — | **già fallito** il 6/12 |
| G | Runway Act-Two / Viggle | 2 | 3 | 2 | 0,30 $ | — | Act-Two è per viso e recitazione, Viggle è stilizzato [NV] |

**Perché A prima di B.**
- A è l'unica strada davvero automatica: non serve nessun clip per esercizio.
- Usa solo la chiave Gemini che l'utente paga già.
- Controlla la tecnica dove costa poco (sulle immagini).
- Rispetta la vista a 45° e l'abbigliamento della scheda.

B garantisce la biomeccanica, ma sposta il problema sul trovare 49 clip con diritti e con la vista giusta.

## Raccomandazione: PILOTA sul back squat

### Perché il clip di Squat University non è il primo passo
Il clip proposto è [Po9CDtfcLJI, 2:30–2:36](https://www.youtube.com/watch?v=Po9CDtfcLJI). Non è stato visto: YouTube non è raggiungibile da qui.

1. È **low-bar**, mentre la nostra scheda `back-squat` è **high-bar**: il busto è più inclinato e il bilanciere più basso. Il controllo della scheda lo boccerebbe.
2. È **laterale**, mentre la scheda chiede **45°**.
3. Va scaricato da YouTube, cosa contro i ToS e non automatica.

Per il piano B servirebbe piuttosto:
- un clip **high-bar a 45°** girato da un trainer o da un amico, con consenso;
- oppure un clip stock con licenza (Coverr, Mixkit).

Si può comunque controllare il clip **senza scaricarlo**, con la funzione già presente nel Worker (Gemini legge l'URL YouTube): durata, ripresa unica, low-bar o high-bar.

### Passi esatti del pilota (piano A)
Tutto dal Worker, con la chiave `GEMINI_API_KEY` già salvata. Endpoint base: `https://generativelanguage.googleapis.com/v1`, intestazione `x-goog-api-key`.

**0. Foto (una volta).** L'utente carica nello Studio da 3 a 6 foto, salvate nel Durable Object e mai nel repo:
1. viso di fronte, ben illuminato;
2. corpo intero a 45°;
3. corpo intero di lato;
4. (facoltativa) mezzo busto.

Sempre con gli abiti di `OUTFIT`: maglietta nera, pantaloncini grigi, scarpe bianche piatte.

**1. Fotogramma A, "partenza".**

```
POST /v1/interactions
{ "model": "gemini-nano-banana-2.1", "stream": false,
  "input": [ {type:"image", data:<foto1>, mime_type}, …, {type:"text", text: P_A} ],
  "response_format": { "type": "image", "aspect_ratio": "16:9", "image_size": "1K" } }
```

`P_A` (meno di 80 parole), per esempio: "Photorealistic photo of the man in the reference photos, same face and build. He stands under a barbell in a squat rack, high-bar position on the upper trapezius, feet shoulder-width, toes out 20°, chest up. Camera at hip height, 45-degree front-side view, 3.5 m away, whole body and bar visible, centred. Clean grey gym, even light. Outfit: …". La vista e la posa vengono dalla scheda (`view`, `phases[0]`, `gear`).

**2. Fotogramma B, "punto più basso".** Stesso endpoint, con `previous_interaction_id` = id del passo 1, così scena, camera e luce restano le stesse.

Testo: "Same image, same camera, same framing. Now he is at the bottom of the squat: `phases[2]`. Keep everything else the same."

**3. Controllo dei fotogrammi** con `POST /v1beta/decisions` e `model: "gemini-decision-1"`. Input: le foto di riferimento più A e B. Domande `noul` (soglia 0,8):
- A e B: "sola persona, corpo intero e bilanciere nel fotogramma";
- A e B: "vista a 45°";
- B: "piega dell'anca sotto il ginocchio";
- B: "talloni a terra";
- B: "ginocchia in linea con le punte";
- B: "bilanciere sopra il mesopiede";
- A e B: "anatomia corretta".

Più uno `score` 1–5 sulla somiglianza del volto (minimo 4). Se un controllo fallisce, si rifà solo quel fotogramma, al massimo 2 volte.

**4. Video, due varianti** da confrontare nel pilota.
- **V1 (loop in un colpo).** Input in quest'ordine: A, B, A.

  Testo: "Use the first image as the starting frame and the third image as the final frame. The second image shows the bottom position he reaches at 3 s. Single continuous locked-off shot, no cuts, camera never moves. [0-1s] still. [1-3s] one slow squat down to the second image. [3-3.5s] brief pause. [3.5-5.5s] stands up. [5.5-6s] still. Exactly one repetition. No dialogue, no music."

  `response_format: { type:"video", aspect_ratio:"16:9", duration:"6s", resolution:"720p", delivery:"uri" }`, `background: true`.

  Non è certo che Omni accetti un'immagine di riferimento in mezzo tra primo e ultimo fotogramma: è il primo dubbio da sciogliere.
- **V2 (discesa più estensione).**
  1. Primo e ultimo fotogramma A→B, `duration:"3s"`, testo: "Use the first image as the starting frame and the second image as the final frame. One slow, controlled squat descent. Single continuous shot, camera never moves."
  2. Poi `previous_interaction_id` = quel video, input [A come riferimento, testo]: "Extend this video: he stands back up at the same slow speed and ends exactly in the position of the reference image. Camera never moves. No dialogue.", `duration:"3s"`.

  L'estensione di un video **generato** è consentita anche in UE. Non è verificato che l'uscita contenga i 6 s interi [NV].

  L'idea iniziale "discesa più la stessa discesa al contrario" non serve: con l'estensione la risalita è naturale e non c'è montaggio. Il "boomerang" resta un ripiego, fatto nell'app (un video riprodotto avanti e indietro).

**5. Polling** con `GET /v1/interactions/{id}` a ogni minuto di cron. Stati finali:
- `completed`: si prende `steps[].content[type=video].uri`, si scarica con la chiave e si salva con `putVideoPart('ex:back-squat', n, …)`, a pezzi da 1,4 MB;
- `failed`, `incomplete`, `budget_exceeded`: si registra l'errore e si fa un nuovo tentativo.

**6. Controllo del video** con `gemini-decision-1` sull'mp4, con le domande di [controllo qualità](../../raw/video-ai/2026-12-06-controllo-qualita.md):
- `one_rep`;
- `depth`;
- `heels_flat`;
- `knees_track`;
- `bar_stable`;
- `camera_static_45`;
- `anatomy_ok`;
- `same_person`.

Se passa, il video è pubblicato. Se no, si rifà, al massimo 3 tentativi per variante. Altrimenti lo stato diventa `da_rivedere` e si tiene il tentativo con il punteggio migliore.

**7. Verifica oggettiva nell'app.** MediaPipe Pose nel browser misura l'angolo minimo del ginocchio e il numero di ripetizioni. Poi l'utente guarda **un solo** video e dice sì o no.

**Costo del pilota (piano A):**
- fotogrammi (fino a 6 immagini 1K): circa 0,25 $;
- video (V1 e V2, fino a 2 tentativi ciascuno, 6 s a 720p): fino a 4 × 0,42 = 1,68 $;
- controlli: pochi centesimi;
- **totale: meno di 2 $**, circa 1 $ se va bene al primo colpo.

Prezzi da snippet: vanno verificati sulla prima fattura.

**Confronto facoltativo (piano B) nello stesso pilota.** Solo se l'utente fornisce un clip con diritti e apre un account fal (prepagato, secondo segreto `FAL_KEY`):
- `POST https://queue.fal.run/fal-ai/kling-video/v3/standard/motion-control`, con `image_url` = fotogramma A (che dev'essere nella stessa vista del clip), il video di riferimento e un prompt breve;
- polling di `status_url`, poi `response_url` (conservato **1 ora**).

Costo circa 0,76 $ per tentativo, 1,5 $ con un rifacimento [NV].

### Cosa serve dall'utente (una volta)
1. Da 3 a 6 foto come al passo 0, caricate nell'app (restano sul server Cloudflare e sul telefono).
2. Il permesso di **modificare il codice di produzione**: oggi il Worker non ha né la tabella dei job né gli endpoint per le foto. Vedi il progetto qui sotto.
3. Un tetto di spesa: proposta di **5 $ per il pilota** e 60 $ per tutti i 77 esercizi, con un limite di progetto in AI Studio.
4. Dopo il pilota: guardare il video dello squat e dare l'ok, oppure dire cosa non va.
5. Solo per il piano B: un clip high-bar a 45° con diritti, e la chiave fal.

## Progetto sul nostro stack (dopo il pilota)
- **Tabella `video_jobs`** nel Durable Object: `ex_id`, `stage` (`frames` → `frames_qc` → `video` → `video_poll` → `video_qc` → `done` / `da_rivedere`), `attempt`, `interaction_id`, `cost_usd`, `qc_json`, `error`, `updated_at`. I fotogrammi in una tabella blob come `user_frames`.
- **Endpoint nuovi** (con `APP_TOKEN`):
  - `PUT /avatar/photo?n=1..6`;
  - `POST /video/jobs` (un esercizio o "tutti");
  - `GET /video/jobs` (stato per lo Studio);
  - `POST /video/approve?ex=…`.
- **Cron di un minuto:** al massimo 1 chiamata di creazione e N polling per giro. Ogni chiamata è breve perché `background: true` restituisce subito l'id. Nessuna attesa lunga dentro il Worker.
- **Prompt costruiti dalla scheda:** solo `view`, `gear`, `phases[0]`, `phases[2]` (o `phases[0]` per le pose statiche) e una riga di timecode. **Mai** la lista completa di `form` e `avoid`: quelle diventano le **domande del controllo**, non testo per il generatore.
- **Pose statiche** (28 esercizi su 77): un solo fotogramma, video loop con lo stesso fotogramma iniziale e finale, 4 s, "breathing calmly, otherwise still", circa 0,28 $.
- **Tetti:** dollari al giorno (es. 5 $), tentativi per esercizio (3), totale (60 $). Si conteggia il costo stimato di ogni chiamata in `cost_usd`.
- **Formato:** il video arriva in 16:9, 1280×720. L'app lo mostra ritagliato al centro in 1:1 (`object-fit: cover`). I fotogrammi vanno quindi generati con la persona al centro.
- **Ordine di lavoro:** prima i 20–25 esercizi del piano attuale, poi gli altri.

## Rischi e piano B

| Rischio | Probabilità | Piano B |
|---|---|---|
| Omni non rispetta la profondità o fa più ripetizioni tra i fotogrammi | media | V2 (discesa vincolata da A→B) e timecode; altrimenti piano B (Kling) solo per quell'esercizio |
| Omni rifiuta il fotogramma iniziale con una persona reale (filtri) | bassa [NV] | descrivere le foto come "the user, an adult, consenting"; altrimenti piano B |
| L'identità si perde nel video | media | il controllo `same_person` fa rigenerare; risoluzione 1080p (0,104 $/s [NV]) per i volti |
| Attrezzi deformati (bilanciere che si piega, dischi che cambiano) | media | domanda `bar_stable`; prompt "rigid bar" |
| I modelli visione-linguaggio sbagliano il giudizio | alta [NV, FormCoach] | domande chiuse e calibrate, MediaPipe nell'app, ok dell'utente nel pilota |
| I prezzi cambiano o il modello viene ritirato (com'è successo a Veo) | media | il nome del modello in una variabile; controllo mensile nella watchlist |
| Il blocco regionale si estende alle immagini di persone | bassa | piano B tramite fal (fuori Google) |

## Contraddizioni e dubbi
- **Prezzi Omni.** 0,07 $/s a 720p viene dal blog ufficiale (snippet), 1080p a 0,104 $/s da terzi. Un rivenditore ha misurato circa 0,075 $/s. Nessuna pagina prezzi Google è stata letta direttamente.
- **Data di chiusura di Veo preview** (22/10/2026). Alcune pagine la indicano come "data più vicina possibile". La documentazione ufficiale, via snippet, la dà come avvenuta.
- **Tre immagini in modalità primo+ultimo fotogramma** (V1): non documentato. Va provato.
- **Prezzo della Decisions API:** non trovato.
- **Prezzi fal e Kling:** solo snippet.

## Collegamenti
- Concetti: [Video degli esercizi](../concetti/video-esercizi.md), [Termini e rischi legali](../concetti/termini-e-rischi-legali.md), [Blocco IP datacenter](../concetti/blocco-ip-datacenter.md), [Gemini free tier e UE](../concetti/gemini-free-tier-ue.md)
- Entità: [Gemini](../entita/gemini.md)
- Operativi: [Costi](../costi.md), [Roadmap](../roadmap.md), [Log](../log.md)
- Pagine fonte: [Omni e Veo](../fonti/video-ai-google-omni-veo.md), [Nano Banana](../fonti/video-ai-nano-banana.md), [Motion transfer](../fonti/video-ai-motion-transfer.md), [Controllo qualità](../fonti/video-ai-controllo-qualita.md), [Pilota squat](../fonti/video-ai-pilota-squat.md), [Ricerca del 3/12](../fonti/video-esercizi.md)
- Grezze: [`raw/video-ai/`](../../raw/video-ai/)
