---
tipo: analisi
aggiornato: 2026-12-06
fonti: [docs/azienda/audit-design.md, docs/azienda/audit-business.md, raw/allenamento/2026-12-06-evidenze-programmazione.md]
stato: attuale
---
# Primo avvio e piano personalizzato (S9, 2026-12-06)

Codice: `src/onboarding/`, `src/views/Onboarding.tsx`, `worker/src/onboarding.ts`.

## Flusso
Benvenuto → 7 domande con un tocco per risposta → "Sto costruendo la tua settimana…" → **Il tuo piano** (allenamenti, kcal, proteine, settimana, pasti di un giorno, lista della spesa) → "Va bene, iniziamo" / "Cambia le risposte".
1. Obiettivo (perdere grasso, mettere muscoli, ricomposizione, forma). 2. Livello. 3. Giorni (2–6) e durata (30/45/60/75). 4. Attrezzatura (palestra, manubri a casa, corpo libero). 5. Limiti (ginocchia, schiena, spalle; "Nessun limite" = 1 tocco). 6. Età, altezza, peso con cursori già impostati (32 anni, 170 cm, 70 kg), poi Uomo/Donna che fa avanzare. 7. Esclusioni facoltative (lattosio, glutine, frutta a guscio, pesce) e poi onnivoro/vegetariano/vegano che genera il piano.
- Tocchi misurati negli e2e: 9–10 fino a "Il tuo piano".
- Utenti con dati salvati prima di S9: `onboardingDone` assente → considerato completato (nessun onboarding a sorpresa). Impostazioni › "Rifai il piano" (con Annulla); il piano precedente va nei piani precedenti.

## Generazione
- Server: `POST /onboarding/plan` (senza token: chi installa non ha il codice del server). Il server accetta solo le risposte validate (`AnswersSchema`) e costruisce il prompt da solo; modello `claude-sonnet-5-5`, `effort: low`, `max_tokens` 20.000, output strutturato `PlanSchema`. Al modello va la **bozza del piano locale** da migliorare (stessa struttura, stessi target).
- Validazione: `PlanSchema` + `normalizePlan` + `checkPlan` (7 giorni, giorni di allenamento = risposta, almeno un riposo, nessun ingrediente vietato dalla dieta). I target nutrizionali li fissano le regole, il modello non li può cambiare. Piano scartato → l'app usa quello locale.
- Tetto di spesa nel Durable Object: 1 $/giorno, 10 $/mese (variabili `ONBOARDING_DAILY_USD`, `ONBOARDING_MONTHLY_USD`), 5 richieste per IP al giorno; prima della chiamata si prenota il caso peggiore (≈0,19 $), poi si registra il costo reale.
- Riserva: nessun server, nessuna chiave, rete assente, errore, tetto raggiunto, piano non valido o attesa > 120 s → piano locale da regole. Mai schermata vuota.

## Regole del coach (allenamento) – `src/onboarding/training.ts`
R1 Divisione: 2 g full body A/B (lun, gio); 3 g full body A/B/C (lun, mer, ven); 4 g alta/bassa ×2 (lun, mar, gio, ven); 5 g alta/bassa + spinta/tirata/gambe (lun, mar, mer, ven, sab); 6 g spinta/tirata/gambe ×2. Domenica sempre riposo.
R2 Esercizi principali: 30 min → 3, 45 → 4, 60 → 5, 75 → 6.
R3 Serie: principiante 3/2 (multiarticolari/complementari), intermedio 3/3, esperto 4/3.
R4 Ripetizioni: massa 8-10/10-15; dimagrire 10-12/12-15; ricomposizione 6-8/10-12 (principiante mai sotto 8); forma 10-12/12-15.
R5 Recupero: 90/120/150 s per livello sui multiarticolari; 60 s (45 per dimagrire) sui complementari.
R6 Solo esercizi possibili con l'attrezzatura indicata. R7 Principiante: niente squat/stacco/panca col bilanciere.
R8 Ginocchia: niente squat, affondi, leg extension. Schiena: niente stacco, squat col bilanciere, rematore col bilanciere, lento in piedi. Spalle: niente lento avanti, dip, panca col bilanciere, estensioni sopra la testa.
R9 Dimagrire/forma con sedute ≥ 45 min: finale cardio a intervalli. R10 Progressione doppia nel consiglio. R11 Forma con ≤ 4 giorni: sabato yoga e mobilità.

## Regole del nutrizionista – `src/onboarding/nutrition.ts`, `meals.ts`
N1 Mifflin-St Jeor. N2 Attività: 2 g 1,375; 3–4 g 1,45; 5–6 g 1,55. N3 Dimagrire −20 %, ricomposizione −10 %, massa +10 %, forma 0; mai sotto 1,1 × basale né 1500/1200 kcal; arrotondato a 50.
N4 Proteine 2,0 g/kg (dimagrire, ricomposizione), 1,8 (massa), 1,6 (forma); con BMI ≥ 30 peso di riferimento a BMI 25. N5 Grassi max(0,8 g/kg, 25 % kcal); carboidrati il resto. N6 Acqua 35 ml/kg (2–4 L).
N7 4 pasti, 4 giorni a rotazione, porzioni scalate sul target (secondo spuntino se servono > 1,35×). N8 Vincoli dieta/esclusioni rispettati, ogni fascia ha un pasto senza allergeni. N9 Ingredienti che ritornano.

## Nota di metodo
I sotto-agenti `coach-allenamento` e `nutrizionista` non erano lanciabili da questa sessione (nessuno strumento per avviare agenti): le regole sono scritte dal product designer seguendo i loro ruoli e le linee guida già nel prompt del coach (proteine 1,6–2,2 g/kg, massimo 6 giorni, almeno un riposo, sovraccarico progressivo). **Da far rivedere** ai due agenti; ogni regola ha un test in `src/onboarding/localPlan.test.ts`.

## Revisione coach-allenamento (2026-12-06)
Revisione della sola parte allenamento (`training.ts`, `localPlan.ts → checkPlan`, prompt in `serverRequest.ts`), fatta generando i piani locali di 8 profili. Regole di riferimento: [allenamento.md](allenamento.md). Fonti: [raw/allenamento/2026-12-06-evidenze-programmazione.md](../../raw/allenamento/2026-12-06-evidenze-programmazione.md). **Il codice non è stato toccato:** le correzioni le applica il CTO.

### Correzioni in ordine di priorità
| # | Regola | Problema (verificato sui piani generati) | Correzione proposta |
|---|---|---|---|
| C1 | R8 ginocchia | Con le ginocchia viene tolto **tutto** il lavoro sui quadricipiti. In palestra la "Parte bassa A – quadricipiti" diventa stacco rumeno + stacco + leg curl + stacco rumeno con manubri: 3 esercizi d'anca e zero quadricipiti. A corpo libero restano solo glute bridge. È il contrario delle linee guida: per l'artrosi (NICE NG226) e per il dolore femoro-rotuleo (Crossley 2016) il rinforzo di quadricipiti e anca è la cura di base | Ogni seduta di gambe ha almeno 1 esercizio di quadricipiti tollerato: box squat su panca alta, leg press a range ridotto, wall sit 30–45 s, spanish squat, step-up basso. Si tolgono solo salti, affondi camminati e squat profondo carico. Regola del dolore ≤3/10 scritta nel cue. Servono nuove voci in `MOVES` (es. `Box squat`, `Wall sit`, `Step-up`) con media e traduzioni |
| C2 | `checkPlan` | Il piano del modello **non viene controllato sugli esercizi**: un "Back squat" per chi ha le ginocchia, un bilanciere per chi si allena a corpo libero o lo stacco per un principiante passano. Il prompt dice solo "never exercises that load an indicated painful area" | Aggiungere a `checkPlan` (cioè sul server):<br>• esercizi principali vietati per limiti, attrezzatura e livello, con le stesse liste di `MOVES` (avoid / eq / notBeginner, confrontando i nomi con espressioni regolari);<br>• serie 1–5 per esercizio di forza;<br>• ripetizioni dentro 5–20;<br>• durata stimata ≤ minuti × 1,1 (C8 di allenamento.md).<br>Nel prompt: la lista esplicita dei vietati e la regola del dolore |
| C3 | manca | **Nessuno screening di salute** (ACSM 2015, PAR-Q+). Chi ha una cardiopatia, è in gravidanza o è stato operato da poco riceve lo stesso piano con intervalli intensi | Una domanda "Salute" con "Nessuno di questi" a un tocco: cuore, pressione o diabete, dolore al petto o svenimenti, gravidanza o post-parto, intervento o infortunio recente. Con un "sì": niente intervalli, RIR ≥4, camminata e mobilità, e il consiglio "parlane con il medico prima di aumentare". Segnali d'allarme (A2 di allenamento.md) sempre nelle note del coach, non solo con un limite |
| C4 | manca (R3/R10) | **Nessuna intensità scritta**. Le serie non dicono quanto vicino al cedimento arrivare: solo le note generali citano "2-3 ripetizioni di riserva", e solo se non ci sono limiti. Mancano le serie di avvicinamento | Ogni esercizio principale ha il RIR nel cue o in un campo: settimana 1 RIR 3, poi 2 sui multiarticolari e 1–2 sui complementari. Mai il cedimento sui multiarticolari col bilanciere. Prima del primo multiarticolare, 2 serie di avvicinamento (circa 50 % × 8 e circa 75 % × 4) |
| C5 | R9 + R5 | **Dimagrire:** il finale cardio **toglie un esercizio di forza**. Con 45 minuti restano 3 esercizi (9 serie): petto, dorso e quadricipiti fanno circa 6 serie a settimana. In più il recupero di 45 s toglie volume (Singer 2024). In deficit la forza è ciò che conserva il muscolo | Il finale cardio si aggiunge solo se la durata stimata lo consente, mai al posto di un esercizio di forza; altrimenti va nei giorni di riposo. Obiettivo passi: 7–10 mila al giorno. Complementari: 60–90 s per tutti gli obiettivi. Per i principianti al primo mese: niente intervalli, cardio moderato |
| C6 | R4 | Squat e stacco con bilanciere a 8–10 per gli intermedi; per dimagrire e per la forma i multiarticolari a 10–12. Le ripetizioni non vanno legate all'obiettivo (Schoenfeld 2017: l'ipertrofia è simile tra 6 e 30 se vicini al cedimento) | Multiarticolari pesanti: 6–10 (esperto 5–8). Altri multiarticolari: 8–12. Complementari: 10–15 (alzate laterali e polpacci fino a 20). Uguale per massa, dimagrire e ricomposizione; per la forma 8–15 |
| C7 | R3 + R2 | **Volume per muscolo non controllato.** Profilo A (massa, intermedio, 4 giorni da 60 minuti): petto 6 serie a settimana, braccia 0 dirette (gli slot dei bicipiti vengono tagliati), dorso 12. Sotto le 10 serie per muscolo raccomandate per l'ipertrofia (ACSM 2026, Schoenfeld 2017) | Volume settimanale per muscolo principale: principiante 6–10, intermedio 10–15, esperto 12–20, forma 4–8. Si ottiene bilanciando gli slot (Parte alta A/B: 2 spinte orizzontali, 2 tirate e 1 slot braccia sempre presente da 60 minuti in su). Aggiungere un test |
| C8 | R2 | **Durata reale oltre il tempo scelto.** Con 30 minuti e 3 multiarticolari 3×120 s, la stima è di circa 34 minuti senza i cambi di attrezzo. Il riscaldamento di 7,5 minuti è fisso | Riscaldamento di 4 min nelle sedute da 30 (2 min di cardio + 2 movimenti). Da 30 e 45 min, superserie antagoniste (spinta+tirata). Test: durata stimata ≤ minuti × 1,1 per ogni combinazione |
| C9 | R1 | Il principiante con 5–6 giorni riceve spinta/tirata/gambe ×2. ACSM 2009: per chi inizia 2–3 sedute a corpo intero. Con i manubri la seduta di tirata è fatta di 2 rematori, un plank e un'alzata laterale: niente tirata verticale, niente bicipiti, alzata laterale ripetuta da spinta | Principiante: al massimo 3 sedute di forza a corpo intero (A/B/C), i giorni in più diventano `cardio` leggero o mobilità. `checkPlan` già li conta: il numero di giorni scelto resta uguale |
| C10 | catalogo `MOVES` | Classificazione sbagliata:<br>• `Leg extension` ha schema `hams`, ma è un esercizio per i quadricipiti. Per questo la "Parte bassa B – catena posteriore" contiene stacco, affondi, goblet squat e leg extension, senza femorali;<br>• `Superman hold` ha schema `hpull` ma non è una tirata;<br>• `Diamond push-up` e `Bulgarian split squat` (senza appoggio) sono permessi a chi inizia;<br>• Parte bassa B in palestra: stacco + affondi + goblet = 2 esercizi di ginocchio pesanti | Leg extension → nuovo schema `quads`. Superman → `core` o `back`. Diamond push-up → `notBeginner`. Bulgarian per chi inizia → "Split squat con appoggio". Al massimo 1 esercizio d'anca pesante per seduta (mai stacco + stacco rumeno con bilanciere nello stesso giorno, come succede oggi con le ginocchia) |
| C11 | R6 corpo libero | Corpo libero: le stesse 4–5 mosse identiche in tutte e 3 le sedute (glute bridge, push-up, rematore sotto il tavolo, superman), **nessuna progressione scritta** (il consiglio della progressione è tolto a corpo libero), niente tirata verticale. Il rematore sotto il tavolo comporta un rischio di ribaltamento | Progressione a corpo libero: ripetizioni fino a 15–20 → 3 s in discesa → pausa → variante più difficile. Avvertenza nel cue: "tavolo pesante e fermo, provalo senza tirare forte". Alternative: rematore con zaino, asciugamano alla porta. Consigliare un elastico (circa 10–15 €). Variare tra le sedute A, B e C |
| C12 | R5 | Recupero legato al livello (90/120/150) invece che al tipo di esercizio | Multiarticolari: 120–180 s (principiante 90–120). Complementari: 60–90 s. Indipendente dall'obiettivo |
| C13 | manca | Età: le risposte accettano 16–90 anni, ma il piano non cambia | Dai 65 anni: equilibrio e forza funzionale (es. tandem stance, step-up basso, alzate dalla sedia) almeno 3 giorni a settimana, macchine e manubri al posto del bilanciere (WHO 2020). 16–17 anni: RIR ≥2, niente massimali |
| C14 | R8 schiena/spalle | Le liste vanno bene ma sono incomplete | Schiena: leg press con il cue "bacino incollato, range dove la schiena non si arrotonda"; bird dog anche nella seduta, non solo nella mobilità. Spalle: alzate laterali fino a circa 70° nel piano della scapola; rotazioni esterne con elastico o cavo; push-up su rialzo per chi inizia |
| C15 | prompt server | Il prompt non dà al modello i numeri: volume, RIR, recuperi, regola del dolore, avvertenze. "Never exercises that load an indicated painful area" spinge a togliere il rinforzo utile (C1) | Aggiungere al `SYSTEM` un blocco "Training rules" con: C1 (le liste di E di allenamento.md), C4, C6, C7, C12 e la frase di sicurezza A2. Lasciare a `checkPlan` la verifica (C2) |

Le regole che restano valide: la divisione per 2, 3 e 4 giorni (R1), il riposo della domenica, la progressione doppia (R10), il principiante senza bilanciere pesante (R7), le esclusioni per schiena e spalle (R8, da completare con C14) e lo yoga per la forma (R11).

### Casi di test attesi (da aggiungere in `src/onboarding/localPlan.test.ts` e `worker/src/onboarding.test.ts`)
| # | Profilo di input (oltre a PROFILE_A) | Risultato atteso |
|---|---|---|
| T1 | `limits: ['knees']`, palestra | Ogni seduta con `lower: true` ha ≥1 esercizio di quadricipiti tra i consentiti (box squat, leg press a range ridotto, wall sit, step-up); nessun salto, affondo camminato o back squat |
| T2 | `limits: ['knees']`, `equipment: 'bodyweight'`, principiante | Ogni seduta ha ≥1 tra wall sit, box squat a corpo libero e step-up basso; non ci sono solo glute bridge |
| T3 | qualsiasi profilo con `limits: ['knees']` e un piano del modello con "Back squat" | `checkPlan` restituisce un problema e il server scarta il piano |
| T4 | `equipment: 'bodyweight'` e un piano del modello con "Barbell" o "Cable" | `checkPlan` restituisce un problema |
| T5 | `level: 'beginner'`, `days: 6` | Al massimo 3 giorni `gym` a corpo intero; gli altri 3 di allenamento sono `cardio` o mobilità; totale `gym`+`cardio` = 6 |
| T6 | `goal: 'fat_loss'`, `minutes: 45` | Numero di esercizi di forza uguale a quello di `muscle` con la stessa durata; nessun recupero < 60 s |
| T7 | qualsiasi combinazione | Durata stimata (C8 di allenamento.md) ≤ `minutes` × 1,1 |
| T8 | `goal: 'muscle'`, `level: 'novice'`, 4 giorni da 60 min | Serie settimanali dirette per petto, dorso, quadricipiti, femorali e glutei, spalle tra 10 e 15 |
| T9 | `level: 'beginner'` | Nessun `Diamond push-up`, `Pike push-up`, back squat o stacco; tutti gli esercizi principali hanno un RIR nel cue |
| T10 | palestra, nessun limite | In nessuna seduta stacco e stacco rumeno con bilanciere insieme; `Leg extension` mai in uno slot dei femorali |
| T11 | `age: 70` | Almeno 3 giorni con un esercizio di equilibrio (seduta o mobilità quotidiana); niente bilanciere |
| T12 | qualsiasi profilo (anche senza limiti) | `coachNotes` o una linea guida contiene il consiglio di fermarsi e sentire il medico per dolore al petto, svenimento o dolore acuto |
| T13 | domanda di salute con un "sì" (dopo C3) | Nessun esercizio `cardio` a intervalli, RIR ≥4, messaggio di consiglio medico |

## Costo
Vedi [costi](../costi.md), sezione "Piano del primo avvio".

## Collegamenti
- [Allenamento: regole del coach](allenamento.md) · [Design dell'app](design.md) · [Strategia di business](business.md) · [Costi](../costi.md)
