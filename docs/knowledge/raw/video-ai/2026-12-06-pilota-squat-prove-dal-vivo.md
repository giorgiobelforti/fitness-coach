---
data: 2026-12-06
autore: sessione "VIDEO SQUAT – prova automatica" (Claude Code)
metodo: prove dal vivo nel Worker di produzione (cron ogni minuto), fotogrammi e video guardati da Claude su copie di revisione; atleta INVENTATO (nessuna foto dell'utente)
stato: immutabile
---

# Pilota back squat: prove dal vivo (6/12/2026, 18:00–19:45 UTC)

## Cosa funziona [V]
- **Interactions API** `POST https://generativelanguage.googleapis.com/v1beta/interactions` con `x-goog-api-key`: la forma presa da `google-gemini/gemini-api-cli` è giusta.
  - Immagini: `model: gemini-nano-banana-2.1`, `response_format: {type:"image", aspect_ratio:"16:9", image_size:"1K"}`. Uscita: **JPEG 1376×768** (non PNG), ~0,6 MB. Circa 40–90 s per immagine.
  - `previous_interaction_id` per modificare la foto precedente: funziona.
  - Video: `model: gemini-omni-1.2-flash`, `background: true`, `response_format: {type:"video", duration:"6s", resolution:"720p", delivery:"uri"}`; polling con `GET /v1beta/interactions/{id}`; il file si scarica dall'URI con la chiave. **mp4 1280×720, 6,04 s, ~2,4 MB**, pronto in circa 2–3 minuti.
- **Omni:** camera davvero ferma (verificato pixel per pixel sui fotogrammi), identità stabile, una sola ripetizione fluida, nessun taglio.
- **Vista a 45°:** si ottiene solo scrivendo esplicitamente "camera diagonal, NOT front-on and NOT side-on". Con il solo "45-degree front-side view" Nano Banana fa una vista frontale.

## Cosa NON funziona e soluzione trovata
1. **Profondità del fotogramma B (Nano Banana).** Modificando A ("same photo, change only the body position") lo squat resta **al parallelo o sopra** in 5 tentativi su 5, anche con testo geometrico ("hip joint lower than knee joint"). Anche con A come riferimento più un manichino di posa: resta al parallelo, busto verticale.
   - **Soluzione [V]: generare PRIMA il punto più basso** da un manichino di posa (disegno a capsule grigie a 3/4, `tools/pose/manichino.py`, PNG in `worker/src/poses.ts`), **poi A modificando B** ("he is now in the start position"). Stare in piedi è facile per il modello. Risultato: squat sotto il parallelo, talloni a terra, stessa scena in A e B.
   - Serve fissare la direzione ("faces towards the LEFT edge of the frame") uguale a quella del manichino.
2. **Profondità nel video (Omni).** Con input [A, B, A] e "the second image is the bottom position at 3 s", Omni **ignora B in mezzo**: 4 video su 4 si fermano a un quarto o mezzo squat, anche quando B è profondo. Solo il primo e l'ultimo fotogramma sono vincoli.
   - **Soluzione in prova (V3):** clip 1 = discesa con **B come ULTIMO fotogramma** (3 s), clip 2 = estensione Omni con `previous_interaction_id` (3 s, risalita, A come riferimento). Non ancora verificata: i crediti sono finiti prima.
3. **Il revisore Gemini dei fotogrammi** non è affidabile sulla profondità: ha chiesto "più profondità" anche per uno squat chiaramente sotto il parallelo, e dà punteggi ~0,7 anche quando non vuole rifare nulla (`redo: "none"`). Sui video invece ha bocciato giustamente tutti i mezzi squat (0,64–0,73).
   - Correzioni: `redo: "none"` vale come approvato; correzioni separate per A e B (prima le correzioni di B finivano nel prompt di A e lo facevano accovacciare); "non chiedere più profondità di quella giusta".
4. **Crediti prepagati Gemini esauriti** alle 19:41 UTC (errore **402** "Your prepayment credits are depleted"): servono una ricarica in AI Studio. Ora il Worker va in pausa e riprova ogni 30 minuti.

## Problemi di infrastruttura incontrati
- **Più sessioni pubblicano lo stesso Worker:** il primo deploy del pilota è stato cancellato da un deploy di un altro ramo (nessuna riga "Video back-squat" nei log). Regola nuova: deploy solo da `main`.
- **Riavvio del Durable Object a metà giro** (a ogni deploy) lascia il lock `lib:lock` preso per 10 minuti. Una volta anche "isolate exceeded its memory limit" (19:08 UTC), causa non chiarita.
- **Vedere fotogrammi e video:** prima scritti nei log a pezzi (vietato dalla regola nuova "mai immagini o video nei log", rimosso); poi copia di revisione in un **database D1 privato** `fitness-coach-review` (leggibile solo con l'API dell'account), solo per l'atleta inventato. Il token Cloudflare non può creare namespace KV (errore 10000) ma può creare D1.
- Un singolo log di ~3 MB (video intero in base64) viene scartato senza errori; ~1 MB per invocazione passa.

## Spesa del pilota (stima con i prezzi [NV])
- Circa 30 immagini Nano Banana (~0,04 $) ≈ 1,2 $; 5 video Omni da 6 s (0,42 $) ≈ 2,1 $; controlli Gemini ≈ 0,3 $. **Totale ≈ 3,5–4 $.** Il costo nel job si azzera a ogni riavvio, quindi il registro `video_jobs.cost` lo sottostima.
