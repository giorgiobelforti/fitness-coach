---
tipo: operativo
aggiornato: 2026-12-06
fonti: [raw/divisione-social/, wiki/log.md]
stato: attuale
---
# Note di passaggio – Divisione Social e base di conoscenza

Per chi riprende il lavoro (una nuova sessione, il capo divisione, la sessione principale). Sessione di origine: **"SOCIAL NETWORK EXPERT"** (`session_01DvPE8uQt1fogJqXbxJp7Vt`), figlia della sessione principale `session_01DvPE8vNQied8tgoNq6jBpz`. Periodo: 4–6 dicembre 2026.

## 1. Da dove partire (5 minuti)
1. [`../CLAUDE.md`](../CLAUDE.md): schema della base di conoscenza (modello LLM Wiki di Karpathy) con le operazioni ingest, query e lint.
2. [`index.md`](index.md) per il catalogo, poi [`panoramica.md`](panoramica.md) per lo stato in una pagina.
3. [`analisi/strategia-social.md`](analisi/strategia-social.md): strategia per l'accesso ai contenuti di Instagram, TikTok e YouTube (ex brief v5).
4. [`analisi/contraddizioni-aperte.md`](analisi/contraddizioni-aperte.md): 24 dubbi aperti, con la priorità.
5. Ultime voci del registro: `grep "^## \[" docs/knowledge/wiki/log.md | tail -10`.

## 2. Cosa è stato fatto
- **Ricerca:** 13 ondate e circa 95 incarichi a ricercatori Haiku (agente `ricercatore-social`), più tre revisioni indipendenti. Ne sono nati 66 dossier, oggi fonti grezze in [`../raw/divisione-social/`](../raw/divisione-social/), da `01` a `65`.
- **Prove dal vivo** su Cloudflare Workers AI, l'unico servizio raggiungibile dalla sandbox:
  - Whisper large-v3-turbo trascrive l'mp4 diretto fino a 31 MB, a 46,7 neuroni/min;
  - Gemma 4 26B vision valuta la tecnica da un fotogramma;
  - `clef-flash` classifica le didascalie (3 casi su 3 giusti);
  - `clef-omni` classifica un video.

  Dettagli in [`fonti/47-…`](fonti/47-alternative-gemini-video.md), [`fonti/49-…`](fonti/49-workers-ai-video.md) e [`fonti/57-…`](fonti/57-workers-ai-termini-limiti.md).
- **Base di conoscenza** ristrutturata il 2026-12-06 in `raw/` + `wiki/` + schema. La wiki ha 130 pagine, 0 link rotti e 0 pagine orfane. Lo script [`../tools/genera_indice.py`](../tools/genera_indice.py) rigenera l'indice e fa il lint dei link.
- **Riferimenti aggiornati:**
  - il `CLAUDE.md` del progetto (principio 3);
  - `.claude/agents/capo-divisione-social.md` e `ricercatore-social.md`;
  - `docs/HANDOFF.md`;
  - il commento in `worker/src/creators.ts`.
- **Il codice di produzione non è stato toccato.** Le modifiche proposte (21) sono in [`analisi/proposte-app.md`](analisi/proposte-app.md).

## 3. Decisioni prese
| Data | Decisione |
|---|---|
| 2026-12-04 | Instagram/TikTok via Apify (attori `apify~instagram-reel-scraper` e `clockworks~tiktok-scraper`), tetto per run `maxTotalChargeUsd` |
| 2026-12-04 | **Niente oEmbed nella pipeline**: i termini Meta lo limitano alla visualizzazione front-end |
| 2026-12-04 | Il Piano B è il **PC Windows** dell'utente (non un Mac) |
| 2026-12-06 | **Gemini a pagamento** attivato dall'utente: il free tier è limitato a 20 richieste/giorno e la clausola "solo Paid Services" vale per SEE/UK |
| 2026-12-06 | La base di conoscenza adotta il modello LLM Wiki |

## 4. Cosa aspetta l'utente
1. **Token Apify** nelle impostazioni del coach: account gratuito, senza carta. Senza token il canale Instagram/TikTok è spento.
2. **Chi amministra la Pagina Facebook** necessaria a Make o Windsor per le didascalie. `CLAUDE.md` vieta l'account principale: profilo personale o profilo separato? Vedi [`concetti/profilo-dedicato.md`](concetti/profilo-dedicato.md).
3. **Prove dal vivo:** consentire un Worker di prova temporaneo su Cloudflare oppure aggiungere gli host alla rete dell'ambiente. Vedi [`concetti/limiti-ambiente-ricerca.md`](concetti/limiti-ambiente-ricerca.md).
4. **Approvare (o no) le [`proposte-app`](analisi/proposte-app.md)**. Le prime da fare:
   - tetto mensile Apify e allarme sulle run vuote;
   - filtro `clef-flash` delle didascalie;
   - sottotitoli TikTok (`videoMeta.subtitleLinks`);
   - misura della sovrapposizione reel↔Short;
   - coda "pull" per il PC;
   - pulizia dei dati della YouTube API dopo 30 giorni.
5. Facoltativo: test di yt-dlp sul PC Windows (comandi in [`analisi/piano-test-utente.md`](analisi/piano-test-utente.md)).

## 5. Attività programmate
| Cosa | Quando | ID |
|---|---|---|
| Aggiornamento settimanale della Divisione Social: controllo delle fonti in [`fonti-da-monitorare.md`](fonti-da-monitorare.md), nuove fonti in `raw/`, ingest, lint, commit e push, notifica push | Ogni **lunedì alle 03:17 (ora italiana)**, nuova sessione a ogni esecuzione | `trig_01PXRZ261xhtBKna5VVW5J9q` |

I promemoria una tantum delle ondate 11–13 sono già scattati.

## 6. Cose da sapere (insidie)
- **La rete della sandbox è filtrata.** Instagram, TikTok, YouTube, Apify, i siti per sviluppatori di Meta e Google, Make, Windsor, Skool, EUR-Lex e Reddit non si aprono, quindi molti prezzi e termini sono [NV]. Il Worker in produzione invece li raggiunge.
- **Budget di ricerca:** 200 WebSearch per turno, condivise da tutti gli agenti. Con molti agenti in parallelo conviene dare a ciascuno un tetto di 15–18 ricerche. Ogni nuovo turno (anche una notifica) ricarica il budget.
- **Permessi negati in modalità auto:** il deploy di un Worker di prova ("Destructive or Unwanted Actions") e la WebFetch diretta di pagine IG/TikTok ("Unauthorized Access"). Servono il consenso esplicito dell'utente o una regola di permesso.
- **Il token Cloudflare** (iniettato dal proxy) ha i permessi su Workers e Workers AI, **non** su Browser Rendering. L'account non ha zone (domini).
- **Gli agenti Haiku sono rapidi** (1–3 minuti per tema), ma vanno verificati: le revisioni hanno trovato numeri contraddittori e affermazioni [NV] presentate come certe. Va sempre fatta una verifica incrociata indipendente.
- **Incidente:** un sotto-agente ha chiamato per errore `archive_session` (con un ID inventato) e un altro `create_session`. Nessun effetto: nessuna sessione creata o archiviata. Conviene ripetere negli incarichi agli agenti: "non usare gli strumenti di sessione".
- **La sessione principale fa commit in parallelo** su `main`: prima di ogni push serve `git pull --rebase origin main`. Gli spostamenti di file (rename) si sono fusi bene con le sue modifiche a `costi.md`.
- **Modelli Workers AI:** spariscono, per esempio `melotts` è stato deprecato il 20/11/2026 (errore 5028). Gestire l'errore e tenere un modello di riserva.

## 7. Prossimi passi consigliati
1. Dopo il token Apify: guardare i log della prima run (campi, `usageTotalUsd`, Clockworks sul piano Free) e chiudere le contraddizioni #1 e #2.
2. Controllare nei log del Worker se Gemini a pagamento risponde senza l'errore 400 "location" (contraddizione #4).
3. Applicare le prime proposte-app, con test (`npm test` in `worker/`) e deploy.
4. Lunedì: verificare che la prima esecuzione dell'attività settimanale abbia fatto ingest e lint correttamente, con un nuovo file in `raw/` e voci in `log.md`.
5. Il lint successivo dovrebbe dividere `strategia-social.md` (è lunga) e aggiornare le pagine dei creator (`creator.md`) con i candidati verificati.

## Collegamenti
[panoramica](panoramica.md) · [strategia-social](analisi/strategia-social.md) · [proposte-app](analisi/proposte-app.md) · [piano-test-utente](analisi/piano-test-utente.md) · [contraddizioni-aperte](analisi/contraddizioni-aperte.md) · [costi](costi.md) · [log](log.md)
