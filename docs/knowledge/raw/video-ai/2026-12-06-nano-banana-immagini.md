# Immagini con l'API Gemini (Nano Banana) per i fotogrammi chiave (2026-12-06)

- **Data:** 2026-12-06
- **Autore:** agente `esperto-video-ai`. Nessun sotto-agente: in questa sessione mancava lo strumento per lanciarli.
- **Metodo:** 2 ricerche web (snippet) e lettura diretta di `google-gemini/gemini-skills` (3/12/2026) e `google-gemini/gemini-api-cli` (4/12/2026, `intent_image.go`, `imageresponseformat.go`).
- **Legenda:** [V] = file ufficiale Google letto; [NV] = snippet o terze parti.

## Sintesi
1. Modello attuale consigliato: **`gemini-nano-banana-2.1`** (Nano Banana 2.1) [V]. Alternative:
   - `gemini-3-pro-image` (Nano Banana Pro, qualità più alta) [V];
   - `gemini-3.1-flash-lite-image` (Nano Banana 2 Lite, più veloce) [V].

   `gemini-3.1-flash-image` è deprecato (chiusura il 29/10/2026) [V].
2. **Fino a 14 immagini di riferimento**, con coerenza del personaggio per un massimo di 4 persone e fedeltà per un massimo di 10 oggetti [V, migration.md]. È lo strumento giusto per **conservare l'identità**: il testo da solo non basta, come ha mostrato la prova fallita in Flow.
3. Si chiama con l'Interactions API, come il video [V]:

   ```
   POST /v1/interactions {
     model: "gemini-nano-banana-2.1",
     input: [immagini…, testo],
     response_format: { type: "image", aspect_ratio, image_size, mime_type },
     stream: false
   }
   ```

   Altri parametri [V]:
   - `aspect_ratio`: `1:1, 2:3, 3:2, 3:4, 4:3, 4:5, 5:4, 9:16, 16:9, 21:9, 1:8, 8:1, 1:4, 4:1`;
   - `image_size`: `512, 1K, 2K, 4K`;
   - `delivery`: `inline` o `uri`.

   Il risultato è in `steps[].content[]` con `type:"image"` (base64) [V]. Si possono fare modifiche successive con `previous_interaction_id` [V].
4. Prezzo [NV, più siti terzi concordi]:
   - 1K circa 0,0336 $;
   - 2K circa 0,0504 $;
   - 4K circa 0,113 $ (un sito dice 0,0756 $);
   - Batch a metà prezzo;
   - input 1,50 $ per milione di token.

   Lanciato nell'API il 6/10/2026 [NV].
5. Per i fotogrammi chiave: generare in **16:9 alla stessa risoluzione del video** (1280×720 per 720p). Il fotogramma iniziale deve avere lo stesso formato dell'uscita di Omni [NV: buona pratica, da provare].

## Per noi
- Il fotogramma "in piedi" e quello "in fondo allo squat" si generano dalle foto dell'utente (3–6 foto) con la stessa scena, la stessa camera a 45° e lo stesso abbigliamento (`OUTFIT` in `nanoPrompts.ts`).
- Per ottenere la stessa scena: generare prima "in piedi", poi **modificarla** con `previous_interaction_id` ("same image, same camera; now he is at the bottom of the squat: …"). È la tecnica che mantiene sfondo, luce e inquadratura [NV: indicazione generale delle guide, da verificare nel pilota].
- Costo di 2 fotogrammi 1K più un rifacimento: circa 0,10–0,15 $ per esercizio.

## Contraddizioni
- Prezzo 4K: 0,113 $ oppure 0,0756 $. Non ci interessa, useremo 1K.
- La pagina ufficiale dei prezzi non è raggiungibile da qui: le cifre vanno verificate con la prima fattura o in AI Studio.

## Fonti
- https://github.com/google-gemini/gemini-skills/blob/main/skills/gemini-api-dev/SKILL.md e references/migration.md (2026-12-03) [V]
- https://github.com/google-gemini/gemini-api-cli/blob/main/internal/cli/agent/intent_image.go (2026-12-04) [V]
- https://tech-insider.org/nano-banana-2-1-api-setup-2026/ ; https://www.layer3labs.io/guides/nano-banana-2-1-api-pricing ; https://origami.sa/en/blog/nano-banana-2-1-price-per-image/ ; https://fourweekmba.com/ai-google-halves-nano-banana-image-price-triples-input-price/ [NV]
