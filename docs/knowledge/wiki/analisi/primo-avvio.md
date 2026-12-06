---
tipo: analisi
aggiornato: 2026-12-06
fonti: [docs/azienda/audit-design.md, docs/azienda/audit-business.md]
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

## Costo
Vedi [costi](../costi.md), sezione "Piano del primo avvio".

## Collegamenti
- [Design dell'app](design.md) · [Strategia di business](business.md) · [Costi](../costi.md)
