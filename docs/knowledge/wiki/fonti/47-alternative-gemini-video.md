---
tipo: fonte
aggiornato: 2026-12-06
fonti: [raw/divisione-social/47-alternative-gemini-video.md]
stato: attuale
---

# Alternative gratuite a Gemini per capire un video di esercizi (2026-12-04)

## In breve
- Domanda: se il free tier di Gemini si riduce, cosa usare per capire un reel di esercizi (audio e immagini)?
- Workers AI di Cloudflare è l'alternativa gratuita più solida: 10.000 neuroni al giorno [V].
- Il problema è la qualità, non il costo: i fotogrammi fermi perdono il movimento. Gemini resta il motore principale per la tecnica.
- Senza ffmpeg non si estraggono fotogrammi nel Worker. Piano B: canvas nel browser del telefono (non testato).
- Correzione v4: oEmbed fuori dalla pipeline; `clef-flash` non legge video (lo fa solo `clef-omni`, vedi dossier 49).

## Dati chiave
| Dato | Valore | [V]/[NV] | Data |
|---|---|---|---|
| Workers AI, piano gratuito | 10.000 neuroni al giorno, reset alle 00:00 UTC | [V] doc Cloudflare letta su GitHub | 2026-12-04 |
| Whisper large-v3-turbo | 46,63 neuroni per minuto di audio | [V] | 2026-12-04 |
| llama-3.2-11b-vision-instruct | 4.410 neuroni per milione di token input; 61.493 per milione di output | [V] | 2026-12-04 |
| Reel di 60 s con Whisper + Llama 3.2 Vision (8 fotogrammi) | circa 130-135 neuroni, circa 70 reel al giorno | [stima] | 2026-12-04 |
| Gemini Flash nel progetto | circa 40 video al giorno prima dei 429 | [V] dato del progetto | 2026-12-04 |
| Gemini free tier, limite per modello | snippet in conflitto: 20, 250 o 1.500 richieste al giorno | [NV] | 2026-12-04 |
| OpenRouter e Groq | limiti non verificati; host non raggiungibili da questo ambiente | [NV] | 2026-12-04 |
| Estrazione fotogrammi nel Worker | non possibile in modo affidabile (niente ffmpeg) | [V] per ffmpeg assente | 2026-12-04 |
| Cloudflare Containers con ffmpeg | Workers Paid, 5 $ al mese | [V] | 2026-12-04 |
| Test dal vivo, Gemma 4 26B su un fotogramma | risposta in italiano con 5 errori e 5 correzioni; 45 neuroni per immagine più risposta | [V] prova dal vivo | 2026-12-04 |
| Test dal vivo, max_tokens 400 | risposta vuota: il ragionamento consuma i token; servono almeno 2.000 | [V] prova dal vivo | 2026-12-04 |

## Conclusioni e raccomandazioni della fonte
1. **Tenere Gemini sul video** come motore principale per tecnica e movimento. Non sostituirlo con fotogrammi.
2. **Piano B gratuito:** Whisper su Workers AI per l'audio, più un modello di visione su 6-8 fotogrammi (Llama 3.2 Vision o Gemma 3 12B). Circa 70 reel al giorno a costo 0 $.
3. **Fotogrammi nel browser del telefono** (canvas su un `<video>`), da provare su iPhone. Se non va, Cloudflare Containers solo se il budget da 5 $ è già deciso.
4. **Test di confronto su 10 reel di trainer:** Gemini contro Whisper + Llama 4 Scout contro Gemma 3 12B. Criteri: tecnica descritta bene, consiglio non è pubblicità, timestamp giusti.
5. **Non adottare ora** OpenRouter e Groq come riserva fissa: limiti non verificati.
6. **PC Windows:** un modello locale serve solo con almeno 12 GB di VRAM.

## Correzioni successive
- **Nota v4 (2026-12-04), dal brief del capo divisione:** oEmbed fuori dalla pipeline. `clef-flash` non legge video: lo fa solo `clef-omni` (dossier 49).
- **Prove dal vivo del capo divisione (2026-12-04), catalogo Workers AI con visione:**
  - llama-3.2-11b-vision: 0,0485 $ per milione di token input, 0,676 di output;
  - gemma-4-26b-a4b-it: 0,10 e 0,30;
  - llama-4-scout-17b: 0,27 e 0,85;
  - mistral-small-3.1-24b: 0,351 e 0,555.
- **Test di `clef-flash` come filtro delle didascalie (2026-12-04):** la didascalia sul knee cave ha dato tutorial 0,93 (tecnica 0,96); quella sul codice sconto dà 0,04 (promo 0,95); il vlog della routine dà 0,07 (vita 0,93). Costo trascurabile, circa 280 token. Il video non è accettato: solo testo.

## Pagine wiki collegate
- [Gemini](../entita/gemini.md), [Workers AI](../entita/workers-ai.md), [PC Windows](../entita/pc-windows.md)
- [Video esercizi](../concetti/video-esercizi.md)
- [Costi](../costi.md)

## Fonte grezza
- [47-alternative-gemini-video.md](../../raw/divisione-social/47-alternative-gemini-video.md)
