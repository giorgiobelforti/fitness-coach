# Audit di business – come commercializzare l'app (6 dicembre 2026)

Autore: agente `business-strategist`. Fonti con date e livello di verifica in [`docs/knowledge/raw/business/2026-12-06-mercato.md`](../knowledge/raw/business/2026-12-06-mercato.md). Legenda: **[V]** fonte primaria, **[NV]** fonte secondaria, **[M]** dato da verificare.

> **Attenzione: il repo è pubblico.** Anche questo documento (prezzi, strategia, punti deboli) è leggibile da chiunque. Vedi la sezione 7.

---

## 0. In una pagina

- **Posizionamento raccomandato:** *"Il piano della settimana, allenamento, pasti e spesa, in un unico posto, con un coach che lo adatta."* Per chi va in palestra nel Regno Unito, lavora e non ha tempo di pianificare. Si lancia in inglese, con l'italiano come seconda lingua.
- **Prezzo:** 7,99 £/mese oppure 59,99 £/anno, con 7 giorni di prova e un prezzo "fondatori" per i primi 100 utenti.
- **Costo per utente attivo:** circa **0,5–0,7 $/mese** con Haiku per la chat e Sonnet per i piani. Con Opus 5.5, il modello usato oggi, sono circa **5 $/mese**: con quel modello il prezzo non regge. Server: meno di 0,02 $ per utente più 5 $/mese fissi.
- **Margine lordo stimato:** circa 85% sul mensile e 84% sull'annuale, al netto di IVA, commissioni di pagamento e AI.
- **5 requisiti bloccanti** (sezione 5): account multi-utente con il coach sulla chiave del server; privacy per i dati sanitari; perimetro "benessere, non medico" e dichiarazione AI; diritti sui contenuti dei creator e sui video; pagamenti, IVA e contratti.
- **Le decisioni dell'utente** sono nella sezione 8.

---

## 1. Mercato e concorrenti

**Il mercato.** Le stime per il 2026 vanno da 7,7 a 22,4 miliardi $ nel mondo e sono poco affidabili (differenza di tre volte) [NV]. Tre fatti sono solidi:
- gli abbonamenti fanno circa il 63% dei ricavi [NV];
- quasi tutte le app ora hanno l'AI;
- solo il **10%** dei consumatori preferisce un coach AI a uno umano (Les Mills 2026) [NV].

Quindi l'AI da sola non basta come promessa: serve un risultato concreto.

| Concorrente | Prezzo | Numeri | Punto di forza | Lamentele | Cosa manca rispetto a noi |
|---|---|---|---|---|---|
| Google Health Coach (Gemini, 2026) | 9,99 $/mese, 99 $/anno | 37 paesi | wearable + Google | aumento del prezzo, funzioni tolte | spesa al supermercato, piano pasti operativo |
| MyFitnessPal Premium+ | 99,99 $/anno; 24,99 $/mese | ha comprato Cal AI | marchio; meal planner + lista spesa | prezzo mensile alto | allenamento serio; supermercati UK (sincronizza solo con servizi USA) |
| Cal AI | ~30 $/anno | 10–15 mln download, 30–40 mln $/anno [NV] | foto → calorie | addebiti dopo la prova | allenamento, piano |
| Fitbod | 15,99 $/mese, 95,99 $/anno | 2,5 mln attivi [NV] | progressione automatica | disdetta difficile, schede ripetitive | alimentazione, coach con cui parlare |
| MacroFactor (+ Workouts) | 89,99 $/anno per le due app | — | metodo scientifico | niente piano gratis | spesa, chat |
| Zing AI | ~19,99 £/mese | 500k installazioni Android, 4,8★ | video, body scan | — | spesa, nutrizione profonda |
| Ladder / Future | 30–200 $/mese | — | coach umani | prezzo | — |
| Tesco / Sainsbury's (AI nell'app, 2026) | gratis | milioni di clienti | carrello diretto | legati a un solo supermercato | allenamento, obiettivi di macro |

**Lo spazio libero.** Nessuno unisce **scheda di allenamento + piano pasti con macro + lista della spesa sui supermercati UK** con un coach che modifica tutto in una frase. MyFitnessPal ci va vicino, ma solo per gli Stati Uniti e senza allenamento. Tesco ci va vicino, ma senza allenamento e solo per Tesco.

**Le lamentele dei concorrenti sono opportunità:**
- disdetta difficile e addebiti dopo la prova (Fitbod, Cal AI): **disdetta in un tocco** e promemoria prima della fine della prova;
- schede "generiche" (Fitbod): onboarding vero e piano personalizzato dal primo giorno, che oggi da noi manca (assessment, punto 8).

## 2. Posizionamento: tre alternative

| | A. "Settimana pronta" UK | B. "Il coach che impara dai tuoi trainer" | C. "Il coach in italiano" |
|---|---|---|---|
| Promessa | Allenamento, pasti e spesa per la settimana; il coach adatta tutto | Il metodo dei trainer che segui, applicato a te | Coach completo in italiano |
| Utente tipo | 25–45 anni, Regno Unito, lavoro a tempo pieno, palestra 3–4 volte a settimana, spesa online (Waitrose, Ocado, Sainsbury's, Tesco) | Chi segue già creator di fitness sui social | Italiani in Italia e all'estero |
| Differenza | Unico a unire le tre cose sui supermercati UK | Molto forte se i creator partecipano | Pochi concorrenti in italiano |
| Rischio | Tesco e MyFitnessPal possono arrivarci | **Legale alto**: nel Regno Unito non esiste un'eccezione per l'uso commerciale (report del governo del 18/3/2026); servono licenze | Mercato più piccolo e meno propenso a pagare; i supermercati italiani non sono integrati |
| Costo per partire | Basso: c'è già quasi tutto | Alto: contratti, revenue share | Medio |

**Raccomandazione: A.** Il prodotto c'è già per due terzi, il fondatore lo usa ogni giorno e il mercato UK paga. **B diventa la fase 2**: alcuni creator con licenza e quota dei ricavi ("piano firmato da …"), non la raccolta dai loro video. Da **C** prendiamo solo l'italiano come seconda lingua dell'interfaccia.

**Utente tipo (A):** Marco, 34 anni, Londra, consulente. Palestra 3 volte a settimana, vuole perdere grasso e mettere muscolo. Ordina la spesa online la domenica e non ha tempo di pianificare. Oggi usa un'app per le schede, una per le calorie e note sul telefono per la spesa. Un personal trainer costa circa 40–60 £/ora [M]: 8 £/mese sono una cifra facile da accettare.

## 3. Modello di ricavo e prezzo

- **Freemium con prova:** 7 giorni gratis con tutto, poi abbonamento. La versione gratuita resta limitata: piano di partenza e lista spesa, senza coach e senza adattamenti.
- **Prezzo:** **7,99 £/mese** o **59,99 £/anno** (circa 5 £/mese). È sotto Fitbod (≈12 £) e Zing (19,99 £) e allineato a Google (9,99 $).
- **Fondatori:** 39,99 £/anno bloccati per i primi 100 utenti, in cambio di feedback.
- **Aggiunte (fase 2):**
  - "Video con te come protagonista": acquisto una tantum, ad esempio 9,99 £. Il costo di generazione è 35–50 $ per i 77 esercizi, quindi si offrono solo gli esercizi del piano (circa 10–15, cioè 5–10 $).
  - Piani firmati dai creator, con quota dei ricavi al creator.
- **Da evitare:**
  - pubblicità: incompatibile con i dati sanitari;
  - vendita di dati;
  - affiliazioni con i supermercati prima di avere volumi (nessun supermercato UK ha API pubbliche [NV]).

## 4. Unit economics (costo per utente attivo al mese)

**Ipotesi:**
- 60 messaggi al coach al mese (circa 2 al giorno);
- contesto di 15k token (12k in cache e 3k nuovi);
- 1,5k token di risposta, ragionamento incluso;
- 30 sessioni, ognuna riscrive la cache;
- 2 ricostruzioni del piano al mese (20k token in ingresso, 10k in uscita).

Prezzi Claude dal listino ufficiale [V].

| Voce | Opus 5.5 (oggi) | Sonnet 5.5 | Haiku 5.5 | **Mix proposto** |
|---|---|---|---|---|
| Chat (60 messaggi) | 2,66 $ | 1,33 $ | 0,07 $ | 0,07 $ (Haiku) |
| Scritture in cache | 1,80 $ | 0,90 $ | 0,05 $ | 0,05 $ |
| Piani (2 al mese) | 0,56 $ | 0,28 $ | 0,01 $ | 0,28 $ (Sonnet) |
| Domande difficili mandate a Sonnet (~10%) | — | — | — | ~0,25 $ |
| **Totale AI** | **≈ 5,0 $** | **≈ 2,5 $** | **≈ 0,13 $** | **≈ 0,65 $** |
| Utente intenso (×3) | ≈ 15 $ | ≈ 7,5 $ | ≈ 0,4 $ | ≈ 2 $ |

**Altri costi:**
- **Biblioteca (Gemini):** costo fisso condiviso da tutti gli utenti, circa 2–3 $/mese (vedi `costi.md`). Per utente tende a zero. Alternativa più economica: `gemini-2.5-flash-lite` a 0,10/0,40 $/M [NV].
- **Cloudflare:** Workers Paid a 5 $/mese fissi; per utente meno di 0,02 $ (Durable Object con 0,15 $ per milione di richieste oltre la quota) [NV].
- **Video personalizzati:** 35–50 $ una tantum per utente se si fanno tutti i 77 esercizi. Non sostenibili nel piano base: si fanno come aggiunta a pagamento, o con un atleta generico condiviso da tutti (una sola spesa di circa 50 $).
- **Pagamenti:**
  - Stripe UK: 1,5% + 20p, più Billing 0,7% (circa 0,38 £ su 7,99 £) [NV];
  - un merchant of record (Paddle circa 5% + 50¢ [M], o Stripe Managed Payments +0,4%) gestisce anche l'IVA UE;
  - App Store: 15% (Small Business Program) [V].

**Margine** (1 $ ≈ 0,80 £ [M]; IVA UK 20% inclusa nel prezzo):

| | Mensile 7,99 £ | Annuale 59,99 £ (al mese) |
|---|---|---|
| Ricavo senza IVA | 6,66 £ | 4,17 £ |
| Commissioni di pagamento | −0,38 £ | −0,13 £ |
| AI (mix) | −0,52 £ | −0,52 £ |
| Server | −0,02 £ | −0,02 £ |
| **Margine lordo** | **5,74 £ (86%)** | **3,50 £ (84%)** |
| Con Opus 5.5 al posto del mix | 2,26 £ (34%) | negativo per gli utenti intensi |

**Costi fissi minimi:**
- Workers 5 $;
- Gemini 3 $;
- dominio ≈10 £/anno;
- Apple Developer 99 $/anno (solo se si va sull'App Store);
- registrazione ICO ≈ 52 £/anno [M];
- revisione legale iniziale ≈ 1–3k £ [M].

Il pareggio sui costi correnti arriva con circa 10–15 abbonati.

**Leve per ridurre ancora i costi:**
- prompt caching con TTL di 1 ora per le sessioni ravvicinate;
- contesto più corto (riassunto settimanale invece dei log grezzi);
- Batch API (−50%) per i piani notturni;
- tetto giornaliero di messaggi per utente.

**Il passaggio da Opus a Haiku/Sonnet va provato con un set di domande reali prima del lancio** (compito del `qa-tester`).

## 5. Requisiti bloccanti per il lancio (UE e Regno Unito)

1. **Multi-utente e coach senza chiave dell'utente.** Account, dati separati per utente, chiave Anthropic e Gemini solo sul server, tetti di spesa per utente. Oggi l'app è per un solo utente con `APP_TOKEN`. Dettaglio nella sezione 6.

2. **Privacy per i dati sanitari** (UK GDPR / GDPR):
   - peso, misure, infortuni e dieta sono **categoria speciale**: servono una base dell'art. 6 e il **consenso esplicito** dell'art. 9, che nomini "dati sulla salute" [V ICO]. Anche le inferenze contano;
   - documenti: informativa privacy, valutazione d'impatto (DPIA), registro dei trattamenti;
   - accordi con i fornitori (Anthropic, Google, Cloudflare, pagamenti) e trasferimenti fuori dal Regno Unito e dall'UE;
   - esportazione e cancellazione dell'account;
   - registrazione all'ICO;
   - rappresentante nell'UE (art. 27) se si vende anche in UE senza una sede lì [M].

3. **"Benessere, non medico", e dichiarazione AI:**
   - la Usage Policy di Anthropic (in vigore dal 12/11/2026) considera **ad alto rischio** diagnosi, farmaci e dosi, interpretazione di sintomi ed esami. Lì servirebbe la revisione di un professionista abilitato, quindi il coach **non deve farlo**. Educazione e benessere sono esclusi dall'alto rischio [V];
   - per l'MHRA conta lo scopo dichiarato, e **un disclaimer non salva** un'app con scopo medico [V];
   - nel prodotto servono: filtri e rinvio al medico (dolore, sintomi, gravidanza, farmaci), solo maggiori di 18 anni, domande di screening per i disturbi alimentari con limiti su deficit calorici estremi, avvertenze nell'onboarding;
   - la dichiarazione "stai parlando con un'AI" è obbligatoria sia per Anthropic sia per l'EU AI Act, art. 50, in vigore dal 2/8/2026 [V/NV];
   - Gemini con utenti UK/SEE: **solo a pagamento** [V]. Già attivato.

4. **Diritti sui contenuti e sull'immagine:**
   - la Biblioteca oggi estrae consigli dai video dei trainer. Per un uso commerciale nel Regno Unito **non c'è un'eccezione** (solo ricerca non commerciale, art. 29A CDPA) e il governo ha abbandonato l'opt-out (18/3/2026) [NV]. Prima del lancio la Biblioteca deve diventare una di queste due cose:
     - a) conoscenza generale riscritta da noi, senza nominare né citare il creator come fonte del prodotto;
     - b) contenuti con **licenza** dei creator (fase 2, posizionamento B);
   - trascrizioni e schede estratte non vanno nel repo;
   - **video con il volto dell'utente:**
     - consenso separato ed esplicito;
     - solo il proprio volto (dichiarazione + controllo), per evitare abusi su terzi: nel Regno Unito creare immagini intime false è reato dal 6/2/2026 [NV];
     - filtri sui contenuti;
     - etichetta "generato con AI" (AI Act, art. 50);
     - cancellazione delle foto a richiesta.

5. **Pagamenti, IVA e contratti:**
   - termini di servizio e informativa sugli abbonamenti;
   - diritto di recesso di 14 giorni per i contenuti digitali (con rinuncia esplicita se il servizio parte subito) [M];
   - IVA UK e IVA UE dal primo euro per chi vende da fuori UE (One Stop Shop) [M]: un **merchant of record** (Paddle o Stripe Managed Payments) la gestisce per noi;
   - disdetta semplice e promemoria prima del rinnovo, perché le nuove regole UK sugli abbonamenti (DMCC Act 2024) vanno in quella direzione [M].

**Fortemente consigliato (non bloccante):** rendere privato il repo (sezione 7) e avere un dominio proprio.

## 6. Da un utente a molti: cosa serve tecnicamente

L'architettura attuale (Worker + Durable Object) si presta bene: si passa da **un** `CoachDO` a **un Durable Object per utente** (`idFromName(userId)`).

| Area | Oggi | Serve | Note e costo |
|---|---|---|---|
| Account | `APP_TOKEN` incollato | Accesso con passkey o link via email; sessione con cookie; Cloudflare Turnstile contro i bot | Fatto in casa su Workers + D1 (0 £), oppure Clerk o Supabase Auth (piani gratuiti [M]). Consiglio: fatto in casa, un solo fornitore |
| Dati | Piano e log in `localStorage` | Profilo, piano e log nel DO dell'utente, con copia offline sul telefono e sincronizzazione | Serve anche per il backup e per cambiare telefono |
| Coach | Chiave Anthropic dell'utente | Chiave dell'azienda come segreto del Worker; scelta del modello (Haiku/Sonnet); tetti per utente (messaggi al giorno, $ al mese); avviso di spesa | Elimina il problema n. 6 dell'assessment |
| Biblioteca | Chiavi Gemini nell'app | Un DO globale in sola lettura per tutti; chiave Gemini sul server | Costo fisso condiviso |
| Notifiche | Un solo abbonamento push | Abbonamenti push per utente; promemoria con alarm del DO dell'utente invece del cron unico | — |
| Pagamenti | — | Checkout + portale cliente (Stripe o Paddle); webhook → diritto d'accesso in D1; prova di 7 giorni | Commissioni come nella sezione 4 |
| Privacy | — | Registro dei consensi, esportazione JSON, cancellazione a cascata (DO, R2, pagamenti), log senza dati personali, dati in UE dove possibile (DO con giurisdizione `eu` [M]) | — |
| Operatività | Debug dai log | Ambiente di staging, account di test per il QA, cruscotto dei costi per utente, monitoraggio errori | Risolve il punto 7 dell'assessment |
| Dominio | `*.github.io` + `*.workers.dev` | App e API sullo **stesso dominio**: i cookie di login diventano semplici e sicuri | ≈ 10 £/anno |

Stima: circa 2–3 settimane di lavoro degli agenti, dopo la decisione sul posizionamento. Ordine: dominio e hosting → account → dati sul server → coach con la chiave del server e i tetti → pagamenti → privacy.

**App Store o PWA?**

| | PWA (oggi) | App Store (involucro con Capacitor [M]) |
|---|---|---|
| Commissioni | 0% (solo Stripe/Paddle) | 15% Small Business Program [V] |
| Aggiornamenti | Immediati | Revisione Apple |
| Scoperta e fiducia | Bassa; installazione in più passaggi (iOS 26) [NV] | Alta |
| Notifiche | Solo dopo l'aggiunta alla Home [NV] | Sempre |
| Apple Health (HealthKit) | No [M] | Sì |
| Costo | 0 | 99 $/anno + lavoro di revisione |

**Raccomandazione:** lanciare come PWA con pagamento sul web, che è la beta a pagamento con i primi 100 utenti. Passare all'App Store quando servono HealthKit o la scoperta (es. sopra i 300 abbonati).

## 7. Il repo pubblico

**Cosa non deve stare nel repo pubblico:**
- dati personali di qualunque tipo: profilo, foto, descrizione dell'avatar, misure (oggi rispettato);
- trascrizioni o schede estratte dai creator (oggi solo sintesi nella wiki: va bene, ma con la commercializzazione meglio tenerle private);
- **strategia aziendale**: questo audit, l'assessment, i prezzi, i punti deboli, le analisi sui concorrenti. Oggi `docs/azienda/` è leggibile da tutti;
- i prompt del coach e la logica dei piani: sono il vantaggio competitivo, e chiunque oggi può copiare l'app intera;
- identificativi dell'infrastruttura (ID dell'account Cloudflare, URL del Worker in `docs/HANDOFF.md`): non sono segreti, ma facilitano gli abusi;
- prima di cambiare visibilità, una scansione dello storico in cerca di segreti (es. `gitleaks`). Rendere privato il repo **non cancella** le copie e i fork già fatti.

**Opzioni:**

| Opzione | Costo | Pro | Contro |
|---|---|---|---|
| 1. Repo privato + GitHub Pro con Pages | 4 $/mese (48 $/anno) [NV] | Nessun cambio al flusso di deploy | Il sito resta su `github.io`; dominio API separato |
| **2. Repo privato + Cloudflare (Workers Static Assets o Pages) dal repo privato** | **0 £** (+ dominio ≈10 £/anno) | Tutto su un fornitore; app e API sullo stesso dominio (serve per gli account); deploy con GitHub Actions (2.000 minuti/mese gratis per i repo privati [M]) | Va riscritto il workflow di deploy (≈ mezz'ora) |
| 3. Restare pubblici | 0 | Nessun lavoro | Strategia e prodotto copiabili; non compatibile con la vendita |

**Raccomandazione: opzione 2**, insieme al dominio proprio.

## 8. Decisioni che spettano all'utente (sì/no)

1. **Posizionamento A** ("settimana pronta" per il Regno Unito) e **lancio in inglese**, con l'italiano come seconda lingua?
2. **Prezzo** 7,99 £/mese o 59,99 £/anno, 7 giorni di prova, 39,99 £/anno per i primi 100 fondatori?
3. **Modello del coach:** Haiku 5.5 per la chat e Sonnet 5.5 per i piani al posto di Opus 5.5 (costo ÷8), **dopo** una prova di qualità sulle domande reali?
4. **Repo privato + hosting su Cloudflare + dominio proprio** (≈10 £/anno)? Serve anche scegliere il **nome** dell'app.
5. **PWA prima**, con pagamento sul web tramite merchant of record (Paddle o Stripe Managed Payments), e App Store più avanti?
6. **Biblioteca dei trainer:** per il lancio solo conoscenza generale riscritta, e licenze con i creator (quota dei ricavi) come fase 2?
7. **Video con il proprio volto:** aggiunta a pagamento solo sugli esercizi del piano, mentre nel piano base c'è un atleta generico?
8. **Forma giuridica e consulenza:** aprire una società (Ltd UK [M]) e pagare una revisione legale una tantum (≈1–3k £ [M]) per privacy, termini e perimetro "benessere"?
