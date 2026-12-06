---
tipo: analisi
aggiornato: 2026-12-06
fonti: [raw/divisione-social/07-community-rischi.md, raw/divisione-social/58-gemini-a-pagamento-guida.md, raw/divisione-social/61-revisione-brief-v3.md, raw/divisione-social/62-via-del-consenso.md, raw/divisione-social/63-revisione-brief-v4.md, raw/divisione-social/64-verifica-brief-v5.md, raw/divisione-social/65-piano-test-utente.md, raw/divisione-social/46-pc-proxy-on-demand.md, raw/divisione-social/28-windows-piano-b.md]
stato: attuale
---

# Proposte di modifica all'app (Worker)

Modifiche proposte al codice del Worker (`worker/src/`), ognuna con motivo e fonte. **Nessuna è applicata.** Tutte hanno stato **proposta**, in attesa di OK dell'utente.

## In breve
- Il Worker oggi fa già: Apify con tetto per run (`maxTotalChargeUsd`, 0,5 $ in `libraryStore.ts`), Gemini con modello scelto da `chooseFlashModel` (`library.ts`), tetto di 40 video al giorno (`dailyCap`). Non fa: tetto mensile in dollari, controllo opt-out TDM, permessi dei creator, binding `AI`, dedup reel↔Short.
- Verifica fatta con ricerca testuale su `worker/src/` il 2026-12-06: oEmbed non c'è nel codice; nessun riferimento a `tdm`/`robots`; nessun binding `[ai]` in `wrangler.toml`; `gemma`/`melotts` non usati; Sims, Ethier e Harlow non presenti in `creators.ts`; Rehab Science senza canale YouTube.
- Priorità alta: tetto Gemini, errore 400 dal Worker, opt-out TDM prima del fetch, permessi dei creator.

## Proposte

| # | Modifica | Dove | Motivo | Fonte | Stato |
|---|---|---|---|---|---|
| 1 | **Tetto di spesa Gemini in dollari**: contatore giornaliero e stop a 5 $ di saldo, oltre al `dailyCap` a 40 video | `libraryStore.ts` (`dailyCap`, riga ~68 e ~572) | Il prepagamento fa da primo strato; il cap di progetto può essere superato da batch [NV]. Il primo strato che scatta ferma l'app | 58; log 2026-12-06 | proposta |
| 2 | **Gestire l'errore 400 "User location is not supported"** del Worker: riconoscerlo, non riprovare in loop, passare a Workers AI o al PC | `library.ts` (`geminiRequest`, riga ~248) | Da alcuni data center Gemini risponde 400. La fatturazione non lo risolve, per quanto si sa | 63 n. 1; 64 G; 31 | proposta (test prima: una chiamata di prova dal Worker) |
| 3 | **Allarme sul modello Gemini**: log del modello scelto e avviso su 404 o deprecazione | `library.ts` (`chooseFlashModel`, riga ~584) | Il 2.5 Flash dà 404 dal 9/07/2026 [NV, date in conflitto]. Il modello viene scelto in automatico | 63 n. 4; 10 | proposta |
| 4 | **Stop mensile Apify a 4 $** letto da `usageTotalUsd`. Oggi c'è solo il tetto per run | `libraryStore.ts` (run `maxTotalChargeUsd=0.5` riga ~973; `run-sync` riga ~999) | Il credito Free si esaurisce; il tetto per run non limita il mese. Serve un contatore | 65 Fase 4; strategia §3.5 | proposta |
| 5 | **Run vuote = allarme**: zero elementi o video senza `videoUrl` sono errori, non coda completata | `library.ts` (`parseApifyPosts`, riga ~665); `libraryStore.ts` (run Apify, riga ~932) | Il fallimento silenzioso è il rischio tecnico più concreto. Oggi la gestione dei casi vuoti va verificata | 07 conclusione 4; strategia §3.5 | proposta |
| 6 | **Opt-out TDM prima del fetch** di blog, Substack e feed: `robots.txt`, `tdmrep.json`, header, meta. Se c'è riserva, non si recupera. Registro di data ed esito | nuovo passo prima del fetch dei feed (non presente oggi) | Il controllo è obbligatorio prima del recupero. Non esiste oggi nel codice | 07 conclusioni 5–7; 62 sezione 5; 54; 56 | proposta |
| 7 | **Permesso per creator**: campo `permesso` (sì, no, silenzio) con data del sì. Esclusione automatica di no e silenzio. Rimozione dal DB su richiesta del creator | `creators.ts` (schema) e `libraryStore.ts` (filtro) | Il silenzio non è un sì. Il permesso vale solo per il creator che lo dà | 62 consigli 1–3; 07 conclusione 7 | proposta (dopo l'invio delle richieste) |
| 8 | **Dedup reel↔Short**: marcatura con durata ±2 s e testo simile, finestra 14 giorni, percentuale per creator. Sopra il 70% si smette di prendere i reel di quel creator | nuovo modulo in `libraryStore.ts` | La sovrapposizione reel↔Short non è misurata. È la premessa più importante del piano A | strategia §3.3, §4.1; 65 Fase 4 | proposta |
| 9 | **Campi `socialOnly` e `socialPriority`** in `creators.ts`; aggiungere il canale YouTube di Rehab Science (oggi senza `youtube`) | `creators.ts` (righe 41–46 per Adam Meakins e Rehab Science) | Priorità ai reel per i creator presenti solo su Instagram o TikTok. Handle `@rehabscience` [NV]: va verificato con la Data API | strategia §4.2; 63 n. 27 | proposta |
| 10 | **Dr Idz**: resta `enabled: false`. L'ID YouTube va verificato prima di attivarlo | `creators.ts` (righe 64–66) | Il dossier 43 dice che il canale non esiste. Il dossier 29 dà un ID diverso o non verificato | 63 n. 27 | proposta (non attivare) |
| 11 | **Sims, Ethier, Harlow**: aggiungere solo con `enabled: false` e ID verificato con la Data API | `creators.ts` (non presenti oggi) | Gli ID vengono da fonti terze e non sono verificati su YouTube | 63 n. 26; 29 | proposta |
| 12 | **Whisper su Workers AI**: binding `AI` in `wrangler.toml` (oggi assente) e chiamata con l'mp4 in base64. Salvare `text` e `vtt`. Solo per contenuti pubblici dei creator | `wrangler.toml`; `library.ts` | Provato con 12 e 31 MB. Limite del corpo 100 MB sul piano Free. Elaborazione in UE non dichiarata: niente dati personali | strategia §4.4; 57 (via 63 n. 19); 64 A–B | proposta |
| 13 | **Sottotitoli TikTok** dall'output Clockworks (campo `videoMeta.subtitleLinks`, da confermare alla prima run) | `library.ts` (`parseApifyPosts`) | Evita il costo di trascrizione quando il sottotitolo c'è. Il nome del campo è [NV] | strategia §4.5; 65 Fase 1 | proposta |
| 14 | **Endpoint `POST /ingest-file`** per il Piano B (mp4 dal PC con header segreto). Oggi esiste solo `/library/ingest` che accetta un URL | `index.ts` (nuova rotta) | Il Piano B manda i file dal PC. Prima va verificata la policy di Cloudflare sui video nella CDN del piano Free | strategia §4.6; 63 n. 14 | proposta (bloccata dal test della policy) |
| 15 | **Webhook per Make** (didascalie) verso il Worker, con segreto nell'header | `index.ts` (nuova rotta) | Make ha un webhook verso il Worker, Windsor no. Serve prima la decisione sul profilo amministratore della Pagina | strategia §0.3; 63 n. 8–9; 65 Fase 3 | proposta (bloccata dalla decisione utente) |
| 16 | **Lettura screenshot della didascalia**: mai con il free tier di Gemini. Usare `clef-flash` (testo) e Gemma 4 (immagine), oppure Gemini a pagamento | flusso lato utente (dossier 42, non nel codice) | Il dossier 42 propone Gemini gratuito, in conflitto con la decisione di pagamento | 63 n. 2; 64 (non risolto) | proposta |
| 17 | **Regola di peso dei consigli** (usa, verifica, scarta; promesse e prodotti sempre scartati) applicata in codice, non lasciata al modello. Test su 20–30 video annotati | prompt di estrazione in `library.ts` | La griglia di qualità va applicata in codice e validata prima dell'uso | 63 n. 21; 59 | proposta |
| 18 | **Conservazione a 30 giorni** di titoli e descrizioni della Data API: aggiornare o cancellare | `libraryStore.ts` (tabelle `lib_items`) | Vincolo dei termini YouTube API [NV snippet] | strategia §0.5; 07 | proposta |
| 19 | **Lista di modelli ritirati o a pagamento** per Workers AI (gemma-3-12b, melotts, Inkling-2) da evitare | watchlist (`fonti-da-monitorare.md`); nessun riferimento nel codice oggi | I modelli sparisco e il sostituto va provato | 57 via 63 n. 18; strategia 0-ter | proposta (solo watchlist) |
| 20 | **Bot Telegram** come riserva del Comando Rapido (`setWebhook`) | `index.ts` (nuova rotta) | Riserva gratuita se il Comando Rapido non regge su iPhone | 42; 63 n. 32 | proposta (bassa priorità) |
| 21 | **oEmbed**: nessuna modifica al codice (verificato: non c'è). Restano da correggere `costi.md` (righe 19 e 22) e i dossier superati | `costi.md`; dossier 01, 04, 44, 47 | Il brief lo esclude per i termini Meta. Le righe in costi.md dicono ancora "0 €" | 61 n. 8–9; 63 n. 36; 64 | proposta (solo documenti) |

## Contraddizioni e dubbi
- **Gemini dal Worker**: il 400 può restare anche con la fatturazione attiva. Va provato con la chiave a pagamento prima di scegliere la proposta 2.
- **Costi nel log e nei dossier**: il log del 2026-12-06 scrive ≈2–3 $/mese per Gemini; il dossier 58 dà ≈3,3 $ base. La soglia della proposta 1 va scelta su quest'ultimo.
- **Dedup**: la proposta 8 dipende da una premessa non misurata (reel uguali agli Short). Va fatta prima della rimozione dei reel.
- **Permessi**: la proposta 7 richiede che le richieste ai creator siano partite. Senza risposte, il campo resta vuoto.
- **Header TDM**: la proposta 6 deve aspettare la lettura del report W3C per il nome dell'header (vedi [opt-out TDM](../concetti/opt-out-tdm.md)).

## Collegamenti
- Pagine wiki: [strategia social](strategia-social.md), [classifica strade](classifica-strade-accesso.md), [piano test utente](piano-test-utente.md), [costi](../costi.md), [creator](../creator.md), [roadmap](../roadmap.md)
- Concetti: [opt-out TDM](../concetti/opt-out-tdm.md), [termini e rischi legali](../concetti/termini-e-rischi-legali.md), [via del consenso](../concetti/via-del-consenso.md), [deduplica reel e Short](../concetti/deduplica-reel-short.md), [sottotitoli nativi](../concetti/sottotitoli-nativi.md)
- Entità: [Gemini](../entita/gemini.md), [Apify](../entita/apify.md), [Workers AI](../entita/workers-ai.md), [Make](../entita/make.md), [Cloudflare Media Transformations](../entita/cloudflare-media-transformations.md), [mcp-server](../entita/mcp-server.md)
- Fonti wiki: [58](../fonti/58-gemini-a-pagamento-guida.md), [61](../fonti/61-revisione-brief-v3.md), [62](../fonti/62-via-del-consenso.md), [63](../fonti/63-revisione-brief-v4.md), [64](../fonti/64-verifica-brief-v5.md), [65](../fonti/65-piano-test-utente.md)
- Fonti grezze: [07](../../raw/divisione-social/07-community-rischi.md), [58](../../raw/divisione-social/58-gemini-a-pagamento-guida.md), [62](../../raw/divisione-social/62-via-del-consenso.md), [63](../../raw/divisione-social/63-revisione-brief-v4.md), [64](../../raw/divisione-social/64-verifica-brief-v5.md), [65](../../raw/divisione-social/65-piano-test-utente.md)
