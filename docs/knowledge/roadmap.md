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

## Divisione Nutrizione (2026-12-06)
Richiesta dell'utente: un coach con conoscenza di nutrizione di livello professionale, accumulata in modo sistematico e aggiornata sulla ricerca. Piano e metodo in `divisione-nutrizione/00-metodo.md`.

Decisioni dell'utente:
- ambito: conoscenza + collegamento al coach dell'app;
- ordine di studio: basi e salute generale → sport → (comportamento) → clinica;
- una settimana di studio continuo, poi aggiornamento **mensile**;
- conoscenza solo su Cloudflare (D1), niente copia nel repo;
- struttura ibrida ispirata alla "LLM Wiki" di Karpathy: schede atomiche verificate + pagine di sintesi collegate.

Fatto il 2026-12-06:
- Fondamenta della base (schema, script, agenti, metodo, watchlist, domande di controllo) e curriculum di 971 argomenti in 87 moduli.
- App, calcoli deterministici in `src/nutrition/`: metabolismo basale Mifflin-St Jeor e fabbisogno (`energy.ts`), target di calorie e macro per obiettivo con soglia calorica minima (`targets.ts`), profilo di salute e regole prudenziali (`safety.ts`), avvisi sul piano in `src/planSchema.ts` (`planWarnings`, `checkPlan`), scheda "Salute e dati fisici" nelle Impostazioni, righe di sicurezza e target calcolati nei prompt.
- Valori scelti per i target (in `NUTRITION_CONSTANTS`, **da allineare alle schede verificate**): deficit −15%, surplus +7,5%; proteine 2,0 / 1,6 / 1,8 g/kg (perdita / mantenimento / massa) sul peso limitato a BMI 25; grassi 25% dell'energia, minimo 0,7 g/kg e 20%; soglia max(metabolismo basale, 1200 kcal donna / 1500 uomo); malattia renale: tetto proteico 0,8 g/kg; gravidanza, allattamento, minori: nessun target calcolato, rinvio al clinico.

Da fare:
1. **Utente**: aggiungere al token Cloudflare il permesso Account → D1 → Edit.
2. Creare il database, applicare lo schema, `kb.mjs seed`, pilota di 3 sessioni da 8 argomenti, poi la settimana di studio (attività pianificata ogni 2 ore) e l'attività mensile.
3. Worker: il codice c'è (`worker/src/nutrition.ts`, provato in locale) ma è inattivo finché manca il binding D1 `KB` in `worker/wrangler.toml`; aggiungerlo e fare il deploy dopo la creazione del database. Passi in `docs/HANDOFF.md`.
4. Limiti noti dell'app: gli avvisi sul piano sono solo mostrati in chat (il piano non viene rigenerato); il coach non può compilare il profilo di salute dalla chat; l'interfaccia nuova non è stata provata su un telefono.
