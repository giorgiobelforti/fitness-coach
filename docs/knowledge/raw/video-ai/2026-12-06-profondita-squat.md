---
data: 2026-12-06
tipo: fonte grezza
autore: agente esperto-video-ai
metodo: 2 ricerche web + ragionamento sui risultati del pilota; nessuna prova eseguita
tema: profondita dello squat nel fotogramma B (Nano Banana 2.1) e nel video (gemini-omni-1.2-flash)
stato: immutabile
---

# Profondita dello squat: perche B resta al parallelo e come forzarla

## Problema osservato nel pilota (6/12/2026)
- Nano Banana 2.1, 5 tentativi per il fotogramma B (modifica di A via `previous_interaction_id`, poi nuova immagine con A come riferimento, testo "hip joint LOWER than knee joint ... weightlifter's deep high-bar squat"): resta al parallelo o sopra, busto troppo verticale.
- Omni V1 (input A, B, A + timecode), 3 tentativi: camera ferma, identita stabile, una ripetizione, ma scende solo a mezzo squat (piu alto di B). Controllo Gemini: profondita 0,73, bocciato.

## Fonti consultate (ricerca web 6/12/2026)
- Chase Jarvis, "Change the pose of any photo with Nano Banana": flusso a due immagini, riferimento del personaggio + riferimento della posa ("a stock photo, a sketch, or a frame from a movie"); il modello estrae la posa dalla seconda immagine. Avverte che e probabilistico: ripetere e, se fallisce, usare un'immagine di posa piu chiara. https://chasejarvis.com/blog/change-the-pose-of-any-photo-with-nano-banana-weavy/
- vocus.cc (post in cinese): Nano Banana non ha ControlNet/OpenPose, ma risponde bene a un'immagine di riferimento della posa; disegni a linee in stile OpenPose hanno aiutato. https://vocus.cc/article/69d32c59fd89780001dea84e
- YouMind, prompt di "replica punto per punto" della posa da immagine di riferimento, anche per angoli obliqui. https://youmind.com/en-US/nano-banana-pro-prompts?id=3620
- Hailuo, "biomechanical accuracy in AI fitness video": lo squat e un caso difficile noto (articolazioni che "scattano", peso innaturale). Pagina di un fornitore: descrive il problema, nessuna soluzione provata. https://hailuoai.video/pages/knowledge/biomechanical-accuracy-ai-fitness-video
- Runware, guida first/last frame: i due fotogrammi "fissano" inizio e fine; un fotogramma intermedio o un solo fotogramma lasciano il resto al modello. https://runware.ai/docs/models/prunaai-p-video-2/guides/first-and-last-frame.md
- Figma, prompt per video AI: il modello pesa di piu cio che viene prima nel testo. https://www.figma.com/resource-library/ai-video-prompt/
- Nessuna fonte trovata su test specifici di profondita dello squat con Omni o Nano Banana [NV].

## Ragionamento (ipotesi dell'esperto, da verificare con prove)
1. **Bias dei dati.** La maggior parte delle foto di squat online e al parallelo o sopra; il testo ("deep", "below parallel") sposta poco la distribuzione. La parola "parallel" puo perfino ancorare il modello al parallelo: meglio descrivere la geometria visibile senza nominarlo.
2. **Ancoraggio ad A.** Dare A intero (persona in piedi, busto verticale) come base o riferimento spinge B verso un busto verticale e una flessione minima. A va usato solo per identita (meglio un ritaglio del volto/corpo dalle foto dell'utente), non come immagine da modificare.
3. **Riferimento di posa (opzione a).** Le fonti indicano che Nano Banana copia la posa da una seconda immagine. Un manichino con volumi (capsule grigie, stile manichino da disegno) e piu leggibile di uno scheletro a linee sottili; entrambi sono possibili. Vantaggio: parametrico, riusabile per tutti i 77 esercizi (angoli articolari presi dalla scheda, proiezione a 45° calcolata). Angoli indicativi per uno squat profondo con bilanciere alto: ginocchio molto flesso (angolo interno circa 45-55°), anca sotto la linea superiore del ginocchio, busto inclinato in avanti circa 35-45° dalla verticale, caviglia flessa (ginocchia oltre le punte), talloni a terra, bilanciere sopra il mesopiede.
   Alternativa: foto CC0 (es. Wikimedia Commons) di un atleta in squat profondo a 45°, usata solo come input di posa.
4. **Due passi per B.** (i) manichino neutro in posa -> (ii) "replace the mannequin with the person from images 1-3, keep the exact pose, camera and framing". Il passo senza identita e meno vincolato e copia meglio la posa [NV].
5. **Vista (opzione b).** La profondita si legge e si genera meglio di lato; a 45° anca e ginocchio si sovrappongono. Ripiego accettabile: 30° dal profilo ("three-quarter side view"), da concordare con la scheda.
6. **Video (opzione d).** In V1, B e un'immagine di riferimento intermedia, non un vincolo: il modello interpola "verso la media" e si ferma prima. Solo primo e ultimo fotogramma sono vincolati (Runware). Quindi B deve essere l'**ultimo** fotogramma di una clip: A->B (3 s) e poi B->A (3 s, primo+ultimo fotogramma), riprodotte in sequenza nell'app: stesso costo di V1 (6 s, circa 0,42 $), giunture esatte perche i fotogrammi coincidono. L'estensione (V2) vincola meno la fine; il "boomerang" (clip A->B riprodotta al contrario) costa la meta ma i browser iOS non supportano `playbackRate` negativo: servirebbe un file invertito (es. ffmpeg.wasm sul telefono), non un'Action pubblica perche il video contiene l'utente.
7. **Prompt.** Brevi, posa prima di tutto, geometria visibile: "full-depth squat, hips sink below the knees, buttocks close to the heels, hamstrings touching calves, chest leaning forward over the knees, heels flat". Evitare: "parallel", "weightlifter" (puo evocare lo strappo/slancio), liste lunghe di regole, aggettivi vaghi ("perfect form").
