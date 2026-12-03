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
