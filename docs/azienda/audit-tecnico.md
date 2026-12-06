# Audit tecnico – 6 dicembre 2026 (CTO)

Obiettivo: portare la parte tecnica a 9/10 entro **domenica 20 dicembre 2026** e preparare la commercializzazione (scorecard in `assessment-2026-12-06.md`).
In questa fase non è stato modificato codice di produzione: tutto è stato letto, misurato e proposto.
Base dell'audit: `main` al commit `2e45090`, i rami remoti `claude/*`, il Worker pubblicato (impostazioni, deploy, log degli ultimi 7 giorni) e la storia git completa.

## 1. Voti per area

| Area | Voto | In una riga |
|---|---|---|
| Architettura e codice | **4/10** | Base sensata (PWA + Worker + Durable Object SQLite, logica pura testata), ma due file troppo grandi e un unico Durable Object per tutto. |
| Test e qualità | **3/10** | 86 test unitari verdi, ma zero test su `libraryStore.ts`, sulle route e sul Durable Object; nessun e2e in CI; il controllo dei tipi della radice non controlla niente. |
| Affidabilità in produzione | **3/10** | Errori reali nei log (modello Gemini ritirato, 401 YouTube, JSON non valido, quota 429), nessun timeout sulle chiamate esterne, un solo tick per cinque lavori. |
| Osservabilità e test di produzione | **2/10** | Solo `console.log` (zero eventi di livello "error"), nessun allarme, nessun modo approvato per provare gli endpoint. |
| Sicurezza e privacy | **3/10** | Nessun segreto nella storia git, ma: token unico per tutto, token "admin" che arriva alle foto dell'utente, immagini scaricate nei log, chiave Anthropic dell'utente sul telefono e sul server. |
| Multi-utente e commercializzazione | **1/10** | Un solo utente (`idFromName('main')`), coach con la chiave personale dell'utente, piano solo sul telefono, nessun account, nessun pagamento. |
| Processo di sviluppo | **2/10** | Più sessioni pubblicano lo stesso Worker da rami diversi: oggi la produzione gira su codice che non è in `main`. Deploy manuali, nessuna CI per il Worker. |
| Costi | **7/10** | Infrastruttura quasi gratuita; manca il tetto di spesa per utente, che diventa critico quando la chiave AI sarà dell'azienda. |

Voto tecnico complessivo: **3/10**.

## 2. Misure

| Misura | Valore |
|---|---|
| `npx vitest run` (radice) | 6 file, **33 test**, tutti verdi (0,5 s) |
| `npx vitest run` (worker) | 4 file, **53 test**, tutti verdi (0,3 s) |
| `npx tsc --noEmit -p .` (radice) | nessun errore, ma **non controlla nessun file**: `tsconfig.json` ha `"files": []` e solo `references`. Il controllo vero è `npx tsc -b`, che passa. |
| `npx tsc --noEmit -p .` (worker) | nessun errore |
| `npx oxlint` | 0 errori, alcuni avvisi (`only-export-components`, `set-state-in-effect`, una variabile inutilizzata) |
| Build dell'app | un unico bundle JS da **944 kB** (254 kB gzip), che contiene anche l'SDK Anthropic |
| Righe di codice (`src` + `worker/src`) | ≈12.200; i file più grandi sono `libraryStore.ts` (1.421), `nanoPrompts.ts` (1.149), `library.ts` (836) e `index.ts` (598) |
| File di produzione senza test | `libraryStore.ts`, `index.ts` (route, job del coach, push), `server.ts`, `store.ts`, `coach/client.ts`, tutte le viste |
| Deploy del Worker | 37 versioni dal 1/12; **19 oggi**, di cui 10 tra le 17:56 e le 18:11 UTC, da sessioni diverse, più un ripristino dalla dashboard |
| Log a livello "error" negli ultimi 7 giorni | **0**: gli errori esistono, ma sono scritti con `console.log` |

## 3. Problemi in ordine di gravità

### Critici (P0): da risolvere prima di qualsiasi nuova funzione

**P0-1. La produzione non corrisponde a `main`.**
- Il Worker pubblicato espone `/library/transcripts`, `/library/transcribe-creator` e `/library/transcribe-status`, e scrive righe `VGDUMP` nei log. Nessuna di queste cose è in `main`: arrivano dai rami `claude/trascrizioni-creator` e `claude/jolly-mendel-mgqi1d`, non ancora uniti.
- Il ramo `claude/clever-feynman-j969ou` (Divisione Nutrizione, 24 commit avanti e 11 indietro) aggiunge un database D1 `KB` in `wrangler.toml` e `worker/src/nutrition.ts`. Il Worker pubblicato non ha quel binding.
- Un `wrangler deploy` da `main`, oppure da uno qualsiasi di questi rami, cancella il lavoro degli altri. È già successo: c'è un ripristino manuale dalla dashboard alle 18:10.
- Il ramo delle trascrizioni ha aggiunto a `CLAUDE.md` una regola ("fai fetch dei rami `claude/*` e uniscili prima del deploy"). Una regola scritta non basta: serve un solo percorso di deploy, automatico, da `main`.

**P0-2. Immagini scaricate nei log di Cloudflare.**
- Il codice pubblicato (rami sopra, `libraryStore.ts:82`) stampa nei log i PNG dei fotogrammi generati, in base64, a pezzi (`VGDUMP back-squat-A-0.png 1/16 …`).
- Oggi l'atleta è inventato (commit `a20d115`). Quando la pipeline userà le foto dell'utente, il suo volto finirà nei log, che sono persistenti (`logs.persist: true`) e leggibili da chiunque abbia accesso all'account o al token API.
- Va tolto subito. In futuro le immagini diagnostiche andranno in uno storage privato (R2) con scadenza, mai nei log.

**P0-3. La migrazione della Biblioteca si rompe su un database nuovo.**
- In `Library.migrate()` (`worker/src/libraryStore.ts`, ≈riga 177) l'istruzione `UPDATE lib_sheets …` viene eseguita **prima** di `CREATE TABLE IF NOT EXISTS lib_sheets`.
- Verificato con SQLite: `no such table: lib_sheets`. In produzione non si vede, perché la tabella esiste già.
- Però blocca qualunque Durable Object nuovo: un secondo utente, un ambiente di staging, i test e2e su uno stato pulito. Il costruttore lancia l'eccezione e la Biblioteca intera smette di funzionare.
- È il sintomo di un problema più grande: le migrazioni sono `ALTER` dentro `try/catch` e correzioni di dati scritte a mano (lo squat "Spanish"), eseguite a ogni risveglio del Durable Object, senza numero di versione e senza test.

**P0-4. Il token "admin" arriva ai dati personali.**
- In `index.ts`, `ADMIN_TOKEN` vale per **ogni** route che inizia con `/library` (e il commento dice "niente accesso ai dati personali").
- Sotto `/library` però ci sono anche `/library/photos` (foto dell'utente, PUT), `/library/frames` (immagini dell'utente, GET e PUT), `/library/video` (i suoi video, GET, PUT e DELETE), `/library/videojobs/frames` e `/library/keys` (sostituzione delle chiavi Gemini e Apify).
- Oggi `ADMIN_TOKEN` non è impostato, ma `EXPORT_TOKEN` sì (sul ramo delle trascrizioni vale solo per `/library/transcri*`).
- Le route dei dati personali vanno spostate sotto un prefisso (`/me/...`) che accetta solo il token dell'utente.

### Alti (P1): da fare entro il 20/12

**P1-1. Un solo utente per costruzione.**
- `env.COACH.idFromName('main')`, un solo `APP_TOKEN` e tutti i dati in un unico Durable Object: promemoria, chiave Anthropic, foto, video e la Biblioteca condivisa.
- Per vendere servono un Durable Object per utente (dati personali) e uno condiviso (o D1) per la conoscenza dei creator.

**P1-2. Il coach dipende dalla chiave Anthropic dell'utente**, e il telefono manda al server la richiesta **completa** (`model`, `max_tokens: 64000`, `system`, `tools`). Il server la inoltra così com'è.
- Con la chiave dell'azienda questo diventa un proxy aperto: un client modificato potrebbe scegliere modello, lunghezza e prompt a spese dell'azienda.
- Il prompt va costruito sul server, partendo da dati validati. Servono anche un tetto di spesa per utente e la registrazione di `usage` (token in entrata e in uscita) per ogni job.
- La chiave è anche in `localStorage` del telefono (`dangerouslyAllowBrowser: true` nella "modalità diretta"): va eliminata.

**P1-3. Le dipendenze esterne sono fragili e senza timeout.** Errori reali visti nei log:
- 3/12, Gemini 404: `gemini-2.5-flash` "no longer available to new users". Il default nel codice è ancora `DEFAULT_GEMINI_MODEL = 'gemini-2.5-flash'`, quindi un utente nuovo parte da un modello ritirato.
- 3/12, YouTube Data API 401: "API keys are not supported by this API". La chiave usata non è adatta; per fortuna c'è il ripiego sull'RSS.
- 4/12, JSON di Gemini non valido ("Expected double-quoted property name"). Si usa `responseMimeType: 'application/json'` ma senza `responseSchema`.
- 6/12, Gemini 429 per la quota del piano gratuito. È stato risolto attivando la fatturazione.
- Nessuna `fetch` verso Gemini, YouTube o Apify ha un timeout (`AbortSignal.timeout`). L'upload sulla Files API aspetta fino a 60 s in un ciclo.
- `VIDEO_MAX` vale 200 MB, ma un isolate ha 128 MB di memoria, e la conversione in base64 di 14 MB crea copie. Un reel grande può far cadere l'istanza.

**P1-4. Un solo tick e un solo lock per cinque lavori diversi.**
- `Library.tick()` esegue in sequenza `videoTick`, `researchNext`, `discover`, `discoverSocial` e `processNext` sotto un unico lock `lib:lock` da 10 minuti.
- Se un passo si blocca o fallisce, salta tutto il resto del giro. Se l'istanza viene sfrattata a metà, il lock resta per 10 minuti.
- Non si sa quale passo abbia fallito: non c'è uno stato per ogni lavoro (ultima esecuzione, ultimo errore, durata).
- I promemoria (`tick()`) girano nello stesso Durable Object: oggi è tollerabile perché sono chiamate RPC separate.
- Il cron "ogni minuto" non scala con più utenti. Servono allarmi del Durable Object per utente, programmati all'ora del prossimo promemoria.

**P1-5. Nessuna osservabilità utile.**
- Tutti gli errori passano da `console.log`, quindi zero eventi "error" e nessuna possibilità di allarme.
- Non ci sono un endpoint di diagnostica, un identificativo di versione in `/health` o un controllo periodico.
- Il debug si fa leggendo i log a mano: "alla cieca".

**P1-6. CI incompleta.**
- `deploy.yml` esegue solo i test dell'app e la build per Pages.
- Non esegue i test del Worker, né `tsc` del Worker, né il linter, né test e2e.
- Il Worker si pubblica a mano da qualunque sessione.

**P1-7. File troppo grandi e responsabilità mescolate.**
- `libraryStore.ts` (1.421 righe) contiene migrazioni, chiavi, sorgenti, scoperta YouTube e RSS, Apify, analisi Gemini, schede, foto, video, fotogrammi e la pipeline di generazione video.
- `index.ts` (598 righe) contiene circa 30 route in una catena di `if`, oltre al ciclo dei job del coach e alle push.
- `nanoPrompts.ts` (1.149 righe) è un insieme di dati statici compilato nel bundle principale.

### Medi (P2)

- **Piano solo sul telefono.** Se si perde il telefono o si cancellano i dati di Safari, il piano è perso. Serve una copia sul server, per utente.
- **Media nel database SQLite.** Foto (max 1,5 MB in base64), fotogrammi e video a pezzi da 1,5 MB stanno nel Durable Object. Funziona, ma R2 (privato, 10 GB gratis) è il posto giusto e costa meno in righe lette e scritte.
- **CORS** accetta qualsiasi `http://localhost:*`. Il rischio è basso perché serve comunque il token, ma in produzione va limitato agli origin dichiarati.
- **Job del coach.** Parametri senza limite di dimensione e alarm che esegue i job in sequenza: un job lungo fa aspettare gli altri. I job stanno nel KV con chiave `job:*` e vengono elencati ogni minuto.
- **Bundle da 944 kB.** Non c'è code splitting: Studio, Biblioteca, `nanoPrompts` e l'SDK Anthropic si caricano anche per aprire "Oggi".
- **`compatibility_date = 2025-09-01`.** Va aggiornata insieme ai test.
- **Committer dei commit.** 20 commit hanno committer `giorgiobelforti` e non `Claude`, contro la regola di `CLAUDE.md`. Nessun dato personale: l'email è quella noreply.

### Bassi (P3)

- Avvisi di oxlint, testi misti italiano e inglese nel codice e nei messaggi di errore (`friendlyError` in italiano, `CoachError` in inglese).
- Correzioni di dati scritte a mano nelle migrazioni (lo squat "back squat") e un'impostazione di prova fissa nel codice (`vg:seed-squat`).

## 4. Sicurezza e privacy: storia git del repo pubblico

Controlli fatti su **tutti i rami e tutta la storia** (`git log --all -p`):
- **Segreti:** nessuna corrispondenza per chiavi Anthropic (`sk-ant-`), Google (`AIza…`), Apify (`apify_api_`), GitHub (`ghp_`), chiavi private PEM, token Cloudflare o valori di `APP_TOKEN` e `VAPID_PRIVATE_KEY`. Il file `.env.production` contiene solo valori pubblici (URL e chiave VAPID pubblica).
- **Dati personali:** nessun peso, altezza, età, telefono o email personale dell'utente. I "kg" trovati sono pesi dell'attrezzatura nei prompt. L'avatar usato è un atleta inventato. Tutte le email dei commit sono noreply.
- **Da sapere (niente da riscrivere):** il sottodominio `pmaraldij1.workers.dev` è un identificativo dell'account Cloudflare ed è comunque pubblico tramite il sito. Il nome del repo privato `fitness-coach-creator-data` è citato in un ramo, ma senza contenuti. Per un prodotto commerciale conviene un dominio proprio (≈10 €/anno), che nasconde l'identificativo e serve anche per R2 e le email.
- **Dati personali in produzione oggi:** la chiave Anthropic dell'utente (nel Durable Object e in localStorage); foto, fotogrammi e video (nel Durable Object); promemoria e preferenze. Il piano, i log degli allenamenti e la chat sono solo sul telefono. Ci sono anche immagini nei log di Cloudflare (P0-2).

## 5. Proposta da far approvare: test di produzione sicuri e osservabilità

Obiettivo: niente più debug "alla cieca" e nessuna funzione dichiarata "fatta" senza una prova in produzione ripetibile. **Non è stato creato alcun token.**

1. **Endpoint `/diag` di sola lettura**, protetto da un nuovo segreto `SMOKE_TOKEN` che vale **solo** su `/diag` e `/health`. Restituisce:
   - la versione (sha di git) e la data del deploy;
   - un sì/no per ogni chiave presente (mai i valori);
   - lo stato di ogni lavoro del tick (ultima esecuzione, ultimo errore, durata);
   - la lunghezza delle code, l'uso giornaliero di Gemini e i job del coach in errore nelle ultime 24 ore.

   Nessun dato personale.
2. **Worker di staging** `fitness-coach-api-staging`, con il suo Durable Object e i suoi segreti, e le API AI simulate oppure reali con un tetto basso. Ogni PR si pubblica lì e i test e2e girano contro lo staging. La produzione si tocca solo da `main`.
3. **Prova automatica (smoke test):**
   - una GitHub Action dopo ogni deploy e una ogni ora chiama `/health` e `/diag`;
   - se qualcosa non va, apre una issue (gratis);
   - la stessa prova è a disposizione delle sessioni Claude tramite la rete del proxy.
4. **Log strutturati:**
   - JSON con `level`, `event`, `job` e `requestId`;
   - `console.error` per gli errori, così compaiono come "error" e si possono filtrare e contare;
   - mai contenuti dell'utente nei log.
5. **Dove stanno i segreti (decisione dell'utente):**
   - `SMOKE_TOKEN` come segreto del Worker (dashboard Cloudflare o `wrangler secret put`);
   - lo stesso valore come GitHub Actions secret;
   - un segreto di rete sull'ambiente Claude "fitness-coach", inserito dall'utente nel modulo sicuro, mai in chat.

   In alternativa ai token: **Cloudflare Access** con service token davanti a `/diag` (gratis fino a 50 utenti) [NV].

## 6. Multi-utente e commercializzazione: cosa cambia

| Tema | Oggi | Proposta | Costo stimato |
|---|---|---|---|
| Account | Un token incollato a mano | Accesso con passkey (WebAuthn) più link via email come riserva, gestiti dal Worker; sessione con cookie `HttpOnly` o JWT breve. Alternativa: Clerk o Supabase Auth (piano gratuito) [NV]. | 0 € (email: piano gratuito di Resend o simili [NV]) |
| Isolamento dei dati | Un Durable Object `main` | Un Durable Object per utente (`idFromName(userId)`) creato con **giurisdizione UE** (`COACH.jurisdiction('eu')`); un Durable Object o D1 condiviso per la Biblioteca; media in R2 privato con prefisso per utente | Workers Paid 5 $/mese con le quote incluse [NV]; R2 0 € fino a 10 GB |
| Coach | Chiave dell'utente | Chiave dell'azienda come segreto del Worker; prompt costruito sul server; modello e `max_tokens` decisi dal server; tetto mensile per utente; `usage` registrato per job | Vedi la stima sotto |
| Promemoria | Cron ogni minuto su un solo Durable Object | Allarme per utente alla prossima scadenza (nessun costo quando non c'è niente da fare) | Trascurabile |
| Piano e dati | Solo sul telefono | Sincronizzazione versionata con il server (stesso schema di `remindersUpdatedAt`) | Trascurabile |
| Privacy (GDPR, dati sanitari, art. 9) | Niente | Consenso esplicito, informativa, valutazione d'impatto (DPIA), accordi DPA con Anthropic, Google e Cloudflare, Gemini solo a pagamento (i dati non servono ad addestrare i modelli), export e cancellazione dell'account con un tocco, conservazione limitata | Tempo, più eventuale parere legale |
| Pagamenti | Niente | Merchant of record (Paddle o Lemon Squeezy, ≈5 % + 0,50 $ [NV]), che gestisce anche l'IVA UE; oppure Stripe (commissioni più basse, ma l'IVA OSS è a carico nostro). Abbonamento verificato dal Worker tramite webhook. | Percentuale sulle vendite |

**Stima del costo AI per utente attivo al mese** (prezzi Anthropic correnti per milione di token: Opus 5.5 4 $ in entrata e 20 $ in uscita, cache 0,20 $; Sonnet 5.5 2 $ e 10 $; Haiku 5.5 0,10 $ e 0,50 $):
- Ipotesi: 60 messaggi al mese, ciascuno con ≈12k token di contesto (prompt di sistema e piano in cache per ≈80 %) e ≈1,5k token in uscita (ragionamento compreso), più 4 piani rigenerati (≈15k token in uscita ciascuno).
- **Opus 5.5:** ≈0,04 $ a messaggio con la cache, 2,4 $ per i messaggi più ≈1,2 $ per i piani: **≈3–5 $ per utente al mese**.
- **Sonnet 5.5:** ≈1,5–2,5 $. **Haiku 5.5:** per i compiti semplici (classificare, riassumere) costa ≈1/40.
- Biblioteca (Gemini): costo dell'azienda, condiviso tra tutti gli utenti (≈2–3 $ al mese oggi).
- Con un prezzo intorno ai 10 € al mese il margine regge, **a patto di avere un tetto di spesa per utente**. Il modello per ogni funzione si decide misurando la qualità (eval), non a priori.

## 7. Processo di sviluppo proposto

- **Rami:**
  - `main` è protetto: si cambia solo tramite PR con CI verde;
  - ogni sessione lavora su `claude/<area>` e prima di aprire la PR fa il rebase su `main`;
  - niente PR aperte da più di 2 giorni.
- **Un solo percorso di deploy:**
  - il Worker si pubblica **solo** da GitHub Actions dopo il merge su `main`, con `concurrency: worker-deploy` e messaggio di deploy uguale allo sha;
  - nessuna sessione esegue `wrangler deploy` verso la produzione, solo verso lo staging.
- **Workflow `ci.yml`** (su PR e su push), job in parallelo:
  - app: `npm ci`, `oxlint`, `tsc -b`, `vitest`, `vite build`;
  - worker: `npm ci`, `tsc`, `vitest`;
  - test di integrazione del Worker con `@cloudflare/vitest-pool-workers` (Durable Object e SQLite veri in locale);
  - e2e: Playwright con profilo iPhone 15, contro `vite preview` più `wrangler dev` con le API simulate. La cartella `e2e/` è in preparazione in un'altra sessione.
- **Workflow `deploy-worker.yml`:** su push a `main`, se `worker/**` cambia, prima lo staging, poi la prova automatica, poi la produzione, poi di nuovo la prova automatica. Serve un token Cloudflare come GitHub secret (decisione dell'utente).
- **Coordinamento tra sessioni:** una tabella "chi tocca cosa" in `docs/HANDOFF.md`. I file caldi (`worker/src/index.ts`, `libraryStore.ts`, `wrangler.toml`) si cambiano in PR piccole e unite in giornata.

## 8. Piano tecnico verso il 9/10 (7–20 dicembre)

Sforzo: S fino a mezza giornata, M fino a una giornata, L oltre una giornata. Ogni passo è "fatto" solo con test automatici verdi in CI **e** una verifica in produzione (`/diag` o log), come dice la regola di consegna.

| # | Passo | Sforzo | Rischio | Criterio di "fatto" |
|---|---|---|---|---|
| 1 | **Riallineare la produzione:** unire in `main` i rami pubblicati (trascrizioni, jolly-mendel) e decidere su clever-feynman (D1 `KB`); togliere `VGDUMP`; un solo deploy | S | Medio (conflitti in `libraryStore.ts`) | Il Worker pubblicato ha come messaggio di deploy lo sha di `main`; zero righe `VGDUMP` nei log dopo il deploy; nessun ramo `claude/*` pubblicato e non unito |
| 2 | **CI `ci.yml`** con app, worker, linter e tipi; lo script `typecheck` della radice diventa `tsc -b` | S | Basso | La PR di prova mostra 4 job verdi; una PR con un errore di tipo nel Worker diventa rossa |
| 3 | **Correggere la migrazione** e introdurre migrazioni numerate (`schema_version`); primi test di `Library` con `vitest-pool-workers` su un database vuoto | M | Medio (migrazione dei dati in produzione) | Il test "Durable Object nuovo" passa; in produzione `/diag` mostra la versione dello schema; nessuna correzione di dati a mano nel costruttore |
| 4 | **Isolare i dati personali:** route `/me/*` solo con il token dell'utente; `ADMIN_TOKEN` ed `EXPORT_TOKEN` limitati alla Biblioteca pubblica | S | Basso | Test: il token admin riceve 401 su foto, fotogrammi, video e chiavi |
| 5 | **`/diag` + `SMOKE_TOKEN` + log strutturati + prova automatica oraria** (serve l'approvazione dell'utente) | M | Basso | La Action oraria è verde; un errore simulato in staging compare come `level=error` e apre una issue |
| 6 | **Staging e deploy automatico del Worker** (serve il token Cloudflare in GitHub) | M | Medio | Ogni merge su `main` pubblica prima in staging e poi in produzione, con la prova automatica verde; nessun deploy manuale nei registri Cloudflare per 7 giorni |
| 7 | **Dipendenze esterne robuste:** modulo `gemini.ts` con timeout, ripetizioni, elenco dei modelli in configurazione (niente `gemini-2.5-flash`), `responseSchema`; `VIDEO_MAX` sotto la memoria disponibile | M | Basso | Test con fetch simulato per 404, 429, 503, JSON non valido e timeout; nessun errore "JSON" o "404 model" nei log per 3 giorni |
| 8 | **Tick separato in lavori indipendenti** (scoperta, analisi, social, schede, video), ciascuno con il suo lock, il suo budget di tempo e il suo stato | M | Medio | `/diag` mostra lo stato di ogni lavoro; un lavoro che fallisce non ferma gli altri (test) |
| 9 | **Coach senza la chiave dell'utente:** chiave dell'azienda, prompt costruito sul server, limiti per utente, `usage` registrato; tolta la modalità diretta dal browser | L | Alto (comportamento del coach) | e2e con l'API simulata più una conversazione reale in produzione verificata dai log; nessuna chiave Anthropic sul telefono |
| 10 | **Base multi-utente:** accesso con passkey o email, un Durable Object per utente in giurisdizione UE, Biblioteca condivisa, spostamento dei dati di `main` sul primo account, export e cancellazione | L | Alto | Due account di prova in staging non vedono i dati l'uno dell'altro (test e2e); l'utente attuale entra e ritrova tutto |
| 11 | **Piano e registri sincronizzati sul server** (backup e più dispositivi) | M | Medio | Reinstallando la PWA e accedendo, il piano e lo storico tornano (e2e) |
| 12 | **Rifattorizzazione:** `index.ts` in router più moduli di route; `libraryStore.ts` in 6–7 moduli; `nanoPrompts` in dati caricati quando servono; code splitting delle viste pesanti e dell'SDK | M | Medio | Nessun file sopra le 400 righe in `worker/src`; bundle iniziale sotto i 400 kB; tutti i test verdi |
| 13 | **E2E dei flussi chiave in CI** (avvio, allenamento, spesa, coach con l'API simulata, notifiche) insieme a `qa-tester` | M | Basso | Almeno 5 flussi Playwright su iPhone 15 verdi in CI e contro lo staging |
| 14 | **Pagamenti (solo progetto entro il 20/12):** scelta del fornitore, webhook, stato dell'abbonamento nel Durable Object dell'utente | S (progetto) | Basso | Documento approvato; l'implementazione dopo il 20/12, per la prontezza commerciale a 6/10 |

Ordine consigliato:
- **7–9 dicembre:** passi 1–4 e 7, che chiudono i rischi critici.
- **9–13 dicembre:** passi 5, 6, 8 e 9.
- **14–20 dicembre:** passi 10–13 e il progetto del 14.

I passi 1–3 bloccano tutto il resto.

## 9. Rischi principali

1. **Sessioni parallele che si sovrascrivono** in produzione finché non esiste un solo percorso di deploy (sta già succedendo).
2. **Spostamento dei dati** dal Durable Object `main` a quello per utente (e in UE): non si può "spostare" un Durable Object, bisogna copiarlo. Si fa dopo un backup e con un test di ripristino.
3. **Costo AI senza tetto** quando la chiave diventa dell'azienda. *Aggiornamento 6/12 sera:* c'è un tetto unico di 25 $/mese per tutte le chiamate AI a pagamento (`worker/src/spend.ts`), visibile in Impostazioni › Avanzate. Restano: stime di listino (non la fattura) per Gemini, immagini e video; la spesa del coach prima del 6/12 non è nel registro; un errore a metà di una risposta del coach si registra come 0 $.
7. **`/onboarding/plan` (piano del primo avvio, spende con la chiave Anthropic).** Era aperta senza autenticazione dal deploy di S9 fino al 6/12 sera. Ora richiede il codice dell'app (`APP_TOKEN`); senza codice l'app usa il piano costruito sul telefono.
   - Perché questa scelta: con un solo utente è la barriera più semplice e robusta. Il limite per IP resta come seconda difesa, ma si aggira cambiando IP. L'origine si falsifica. Un gettone monouso senza account si può chiedere da chiunque.
   - Rischio residuo: `APP_TOKEN` è un segreto condiviso salvato sul telefono. Se viene rubato (telefono, backup, log), chi lo ha può spendere fino ai tetti: 1 $/giorno e 10 $/mese per i piani, 25 $/mese in totale. Può anche leggere i dati del server, come prima. Rimedio: ruotare il segreto con `wrangler secret put APP_TOKEN` e ricollegare l'app.
   - Per gli utenti nuovi (multi-utente, S19): account con token per utente, tetto di spesa per utente e limite per account invece che per IP. Finché non ci sono, un utente nuovo riceve solo il piano locale.
4. **Dati sanitari e foto del viso:** obblighi GDPR (art. 9); serve una revisione legale prima del lancio pubblico.
5. **Fornitori che cambiano** (modelli Gemini ritirati, quote, YouTube che blocca gli IP dei data center): servono configurazione senza deploy e allarmi.
6. **Due settimane sono poche** per multi-utente più pagamenti: il 9/10 tecnico è realistico sull'affidabilità; la prontezza commerciale al 20/12 è realistica a 6/10, come indica la scorecard.

## 10. Decisioni che servono dall'utente (sì/no)

1. **Congelare i deploy manuali** del Worker: da domani si pubblica solo da GitHub Actions su `main`.
2. **Creare due segreti**, inseriti dall'utente dalla dashboard o dal modulo sicuro, mai in chat:
   - un token Cloudflare limitato al Worker, come GitHub secret;
   - un `SMOKE_TOKEN` per `/diag`.
3. **Worker di staging separato:** gratis sul piano attuale [NV].
4. **Chiave Anthropic dell'azienda** per il coach, entro il budget di `CLAUDE.md`: massimo 25 al mese per tutti i costi esterni.
   - Oggi Gemini costa ≈3 e Workers Paid costerebbe 5, quindi restano ≈15 al mese per il coach durante la beta (≈3–5 utenti attivi su Opus, il doppio su Sonnet).
   - Il modello per ogni funzione si decide con eval; oltre questa cifra servono ricavi o una nuova decisione.
5. **Passare a Workers Paid (5 $/mese)** solo quando arriveranno gli utenti esterni (più CPU e quote incluse): finché c'è un solo utente, il piano gratuito basta.
6. **Dati in UE** (giurisdizione dei Durable Object) e dominio proprio (≈10 €/anno).
7. **Fornitore dei pagamenti:** merchant of record (Paddle o Lemon Squeezy) oppure Stripe.
8. **Proteggere `main`** su GitHub (PR più CI obbligatorie).

Note: [NV] = non verificato su fonte primaria in questa sessione (prezzi e limiti da confermare prima della decisione).
