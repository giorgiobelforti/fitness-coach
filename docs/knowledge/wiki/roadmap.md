---
tipo: operativo
aggiornato: 2026-12-06
fonti: []
stato: attuale
---
# Roadmap – 2026-12-03

## Priorità 1: contenuti dei creator → coach ("Biblioteca")
1. Worker: tabella fonti (creator seguiti) + coda contenuti + archivio consigli distillati (D1 o SQLite del Durable Object).
2. YouTube: Data API per i nuovi video → Gemini Flash con URL → JSON (consigli, tecnica esercizi, nutrizione, timestamp).
3. Instagram/TikTok: Comando Rapido iOS "Condividi → Coach" → `POST /ingest`; Apify per testo/video; Whisper su Workers AI.
4. Distillazione con Claude Haiku (Batch) → consigli con autore e link.
5. Il coach recupera i consigli pertinenti e li cita; nell'app una scheda "Biblioteca".
Serve dall'utente: chiave Gemini (AI Studio, gratis), token Apify (gratis), eventuale chiave YouTube Data API (gratis). Gli account social secondari **non servono** per questa via.

## Priorità 2: costi AI
Modello per compito, prompt caching, crediti API inclusi in Max se l'utente ha Max.

## Priorità 3: alimentazione e spesa
CoFID/Open Food Facts per i valori, registrazione pasti con barcode e foto (con grammi confermati), prezzi reali Waitrose (Apify o script sul PC), Apple Health via Comandi Rapidi.

## Stato 2026-12-03 (sera)
- Fatto (branch `biblioteca`): Biblioteca sul Worker (SQLite nel Durable Object), scoperta dei video (Data API o RSS), analisi con Gemini dall'URL YouTube, consigli in italiano con timestamp, strumento `search_library` per il coach, schermata 📚 Biblioteca nell'app. Provato in locale con Gemini, YouTube e Anthropic simulati.
- Lezione: sui Workers non salvare `fetch` in una proprietà e chiamarlo come `this.fetcher(...)` (errore "Illegal invocation"); avvolgerlo in una funzione.
- Da fare: deploy (serve l'ok dell'utente), chiave Gemini dall'app, verificare l'errore "User location is not supported" dai Workers, poi Instagram/TikTok (Apify + Comando Rapido).

## Obiettivo allenamento (chiarito dall'utente, 2026-12-03)
Per ogni esercizio: (i) scegliere gli esercizi giusti per la scheda; (ii) **video dell'utente** che esegue il movimento in modo perfetto; sotto, box **errori comuni / attenzione** e **consigli dei trainer**.
- Fatto: Gemini estrae da ogni video tecniche strutturate (setup, passi, punti chiave, ampiezza, errori→correzione, sicurezza, clip dimostrativo con angolo) e classifiche degli esercizi. Le tecniche di più trainer si uniscono in una **scheda unica per esercizio** (Gemini, gratis). L'app mostra la scheda nella card dell'esercizio e nella modalità allenamento; il video è per ora il clip del trainer (embed YouTube al minuto giusto).
- Prossimo: collegare la scelta degli esercizi alla costruzione del piano; foto dell'utente → video con Wan-Animate (vedi video-esercizi.md).

## Immagini con Nano Banana (fatto 2026-12-03)
- Per ogni dimostrazione Gemini indica 2–4 **pose chiave** (etichetta, secondo nel video, descrizione precisa della posizione). La scheda sceglie la dimostrazione migliore (con pose chiave, poi vista laterale).
- Nell'app, card esercizio → "📸 Le tue immagini": link al secondo giusto per lo screenshot, "Copia prompt" (inglese, con posa e punti chiave), caricamento. Le immagini sono ridimensionate a 768 px JPEG, salvate sul server (tabella `user_frames` nel Durable Object) e in IndexedDB sul telefono; con 2+ immagini l'app le anima avanti e indietro (anche in modalità allenamento).
- Costo zero: la generazione la fa l'utente nell'app Gemini (l'API Nano Banana non ha piano gratuito).
