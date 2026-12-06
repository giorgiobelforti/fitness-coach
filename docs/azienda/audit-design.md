# Audit di design (UX/UI) – 6 dicembre 2026

Autore: product designer (agente). Obiettivo: portare l'esperienza da **3/10 a 9/10 entro domenica 20 dicembre 2026**.
Il codice dell'app non è stato modificato. Fonti del benchmark: `docs/knowledge/raw/design/2026-12-06-benchmark.md`. Sintesi permanente: `docs/knowledge/wiki/analisi/design.md`.
Da leggere insieme a `audit-qa.md` (bug funzionali) e `audit-tecnico.md`.

## Come è stato fatto
- Build di produzione (`vite build`, `VITE_API_URL=https://api.example.test`) servita da un piccolo server Node; server del coach simulato con `page.route`.
- Playwright, viewport **390×844** (iPhone 14/15), `deviceScaleFactor` 2, tocco attivo, chiaro e scuro.
- Tre stati: **A** primo avvio (nessuna chiave, nessun server); **B** utente collegato (codice server e chiave finti, tre messaggi in chat); **C** modalità allenamento (lunedì, Push), percorsa per 9 passi.
- Screenshot di Oggi, Allenamento, Alimentazione, Spesa, Coach, Impostazioni, Biblioteca, Studio; scheda esercizio aperta, pasto aperto, voci della spesa spuntate, modalità allenamento (preparazione, timer, contatore ripetizioni, registro serie, recupero). Li ho guardati tutti. Non sono nel repo: si rigenerano con lo script descritto sopra (o con `e2e/` del QA).

## Voto per schermata

| Schermata | Voto | In una riga |
|---|---|---|
| Primo avvio (non esiste) | **1** | Si apre direttamente un piano generico in inglese; l'unica strada per personalizzarlo è una chiave Anthropic. |
| Oggi | **4** | Contenuti giusti, ma sei blocchi dello stesso peso: non dice "cosa faccio adesso" né "come sto andando". |
| Allenamento (settimana e lista) | **5** | Struttura chiara (riscaldamento, principale, defaticamento), schede esercizio ricche; tutto in inglese, emoji come icone. |
| Modalità allenamento | **6** | La parte migliore: timer ad anello, contatore, prossimo esercizio, figure animate. Mancano "l'ultima volta", pesi suggeriti e un riepilogo che motivi. |
| Alimentazione | **3** | È un menù, non un diario: non si può dire "mangiato", "sostituito", "saltato"; nessun progresso verso i target. |
| Spesa | **5** | Utile e completa (corsie, quantità, condivisione), ma 54 voci in un'unica colonna, nessun progresso visibile, interruttore Waitrose criptico. |
| Coach (senza chiave) | **1** | Vicolo cieco: istruzioni per console.anthropic.com e carta di credito. |
| Coach (con chiave) | **5** | Chat pulita con Markdown; nessuna risposta rapida, nessun contesto visibile (cosa sa di me), pulsante "Clear" esposto in alto. |
| Impostazioni | **3** | Chiave API, "codice server", nome del modello, data in formato USA: è un pannello per sviluppatori. |
| Biblioteca | **4** | Idea forte (il coach impara dai trainer), ma presentata come strumento tecnico: chiavi, "Lavora ora", contatori incoerenti. |
| Studio video | **2** | Elenco di 77 esercizi con nomi di file `.mp4` e istruzioni per copiare prompt: non è una schermata per l'utente finale. |
| Navigazione e cornice | **3** | Barra in basso semitrasparente (il testo passa sotto le icone), ingranaggio che si sovrappone ai pulsanti, emoji al posto delle icone. |
| Tema scuro | **6** | Funziona; stessi problemi del chiaro. |

## Problemi in ordine di gravità

### Gravità 1 – bloccano l'esperienza
1. **Nessun primo avvio.** Al primo lancio (stato A, screenshot "Oggi") compare il piano "Starter block – build the base" con un banner verde *"👋 Meet your coach"*. Toccandolo si arriva a Coach (screenshot "Coach A"): un riquadro *"🔑 Connect your coach"* con tre passi su console.anthropic.com e "add a few dollars of credit". Nessuna domanda su obiettivo, livello, giorni, attrezzatura, alimentazione. Il piano resta generico per sempre se l'utente non ha una chiave. Fitbod fa vedere il primo allenamento personalizzato **prima** di chiedere qualsiasi cosa.
2. **Lingua mista.** Oggi, Allenamento, Alimentazione, Spesa, Coach, modalità allenamento e ricette sono in inglese ("Today's targets", "Set done", "Rolled oats"); Biblioteca, Studio e Notifiche in italiano; le date in parte italiane ("lun 30 nov") e in parte inglesi ("SUN, DEC 6" con il telefono in inglese). Anche i dati del piano (nomi di esercizi, pasti, ingredienti) sono in inglese.
3. **Un errore = schermo bianco.** Non c'è un `ErrorBoundary`. Riprodotto: se `/library/frames` risponde senza il campo `frames`, la modalità allenamento va in `TypeError: Cannot read properties of undefined (reading 'length')` al primo "Next" e la pagina diventa completamente bianca (screenshot "C-wo-2"). Poiché l'allenamento attivo è salvato, il rischio è che ricaricando si ricada nello stesso punto. Causa: `src/exercises/myFrames.ts` usa `r.frames` senza controllarlo. Il server reale probabilmente risponde bene, ma un solo dato inatteso non deve mai cancellare l'app.
4. **Ripetizioni sbagliate nel riscaldamento.** "Band pull-aparts – 2 × 15 reps" (esercizio con `sets` = 1 e `reps` = "2 x 15") diventa nel contatore **"0 of 2"** e il registro precompila **2 ripetizioni**; si fa una sola serie invece di due (screenshot "C-wo-5", "C-wo-6"). `parseTargetReps` prende il primo numero. Un utente lo nota al primo allenamento e perde fiducia.
5. **Giorno di riposo con "Start workout".** Domenica (riposo) Oggi mostra "REST", "0/3 done", una barra di avanzamento e un grande pulsante verde *"▶ Start workout"*. Messaggio contraddittorio: il riposo deve sembrare un successo, non un compito non fatto.

### Gravità 2 – abbassano molto la qualità percepita
6. **Barra di navigazione semitrasparente.** In Oggi, Alimentazione e Impostazioni il testo delle card ("Chicken, rice & roasted veg bowl") si legge sotto le icone e le etichette della barra. Anche le icone non attive sono al 55% di opacità e sembrano disabilitate.
7. **Ingranaggio sovrapposto.** L'⚙️ in alto a destra è in posizione assoluta: copre "← Coach" in Biblioteca e "📚 Biblioteca" in Coach, ed è presente perfino dentro Impostazioni (dove non serve).
8. **Oggi non ha gerarchia.** Banner, sessione, pulsante, mobilità, target, quattro pasti: tutto in card bianche uguali. Manca: (a) un'unica azione principale ("Allenamento Push – 65 min – Inizia"), (b) l'avanzamento della giornata (allenamento, mobilità, pasti, acqua) e della settimana, (c) il messaggio del coach del giorno.
9. **Alimentazione senza registro.** Si vedono target (2600 kcal, 170 g di proteine…) e quattro pasti con ricetta, ma non si può segnare cosa si è mangiato. Il "Day total: 2480 kcal" del piano non coincide con il target di 2600 e non lo spiega. Nessuna sostituzione ("non ho il salmone").
10. **Emoji come icone.** 🏠🏋️🥗🛒💬⚙️🔑📋💾🧨: cambiano da un sistema all'altro, hanno colori propri e stile da cartone. Le app di riferimento usano un solo set di icone lineari monocromatiche.
11. **Schermate da sviluppatore esposte.** Impostazioni (chiave Anthropic, "Codice server", `claude-opus-5-5`, "Collega"), Biblioteca (chiavi Gemini/YouTube/Apify, "Lavora ora") e Studio (prompt da copiare, nomi di file) sono raggiungibili da tutti. Per l'utente finale sono rumore e fanno sembrare l'app incompiuta.
12. **Modalità allenamento: manca la progressione.** Il registro della serie chiede peso e ripetizioni da zero ("bodyweight" come segnaposto). Hevy e Strong mostrano "l'ultima volta: 60 kg × 8" e Fitbod propone il peso. Il footer "◀ Back · titolo · Next ▶" va a capo e il titolo si schiaccia; "Next ▶" è grande quanto le azioni principali e invita a saltare.
13. **Spesa: lista lunga e senza progresso.** 54 voci in 10 corsie sulla stessa colonna; "0/54 in the basket" è una riga di testo in alto che scompare scorrendo. Le voci spuntate restano al loro posto invece di scendere in fondo o sparire. "Any / Waitrose" e "Plain quantities" non si capiscono senza spiegazione.

### Gravità 3 – rifinitura
14. Coach: nessuna risposta rapida ("Com'è andata oggi?", "Cambia il pranzo", "Sono stanco"), nessun indicatore di cosa il coach sa; "Clear" in alto a destra vicino a "Biblioteca".
15. Impostazioni: data del prossimo check-in in formato USA (12/06/2026); "Reset everything" in rosso va bene ma è in inglese.
16. Contatori incoerenti in Biblioteca ("0 creator" mentre l'elenco mostra creator).
17. Titoli di pagina in inglese e grandi (30 px) anche dove la schermata è un sotto-livello (Biblioteca, Studio): serve una barra di navigazione con "indietro".
18. Pasti: la ricetta si apre nella card ma senza foto e senza "Segna come mangiato".
19. Tipografia: buona scala di base, ma pesi e grigi usati in modo poco coerente (etichette maiuscole grigie in tre stili diversi).

## Cosa fanno meglio i concorrenti
| Area | Riferimento | Cosa prendere |
|---|---|---|
| Primo avvio | Fitbod, Noom, Fitbit Coach | Domande brevi a pulsanti (obiettivo, livello, giorni, attrezzatura, cibo); ogni risposta si riflette nel piano; il primo piano si vede **prima** di registrarsi o pagare. Noom: schermate intermedie che spiegano "perché te lo chiediamo". Fitbit: conversazione col coach, ma 20 minuti sono troppi. |
| Schermata Oggi | Apple Fitness (anelli), Whoop | Un solo indicatore "giornata fatta"; una sola azione principale; il coach parla per primo con un motivo concreto. |
| Allenamento | Strong, Hevy, Fitbod, Ladder | Colonna "precedente", peso suggerito, spunta della serie che fa partire il recupero, record personali in fine allenamento; Ladder: video e audio a mani libere, tempi precisi. |
| Pasti | MacroFactor, Yazio | Registrare in 1–2 tocchi: "Mangiato come da piano", copia pasto, descrizione libera o foto; obiettivo che si adatta al peso reale ogni settimana; nessun giudizio (niente rosso). |
| Spesa | (nessuna app di fitness lo fa bene: è il nostro vantaggio) | Lista per corsia con voci spuntate che scendono, avanzamento fisso in alto, condivisione. |
| Coach | Whoop (memoria, check-in proattivi), Future (coach umano) | Il coach ricorda, si fa vivo da solo con un motivo, propone modifiche che si accettano con un tocco. |
| Motivazione | Smashing (streak), Apple | Obiettivo **settimanale** indulgente invece di streak giornaliera; piccoli traguardi; un giorno saltato non azzera nulla. |
| Rifinitura | Ladder, Apple | Un solo set di icone, molto spazio bianco, una sola tinta d'accento, micro-animazioni al completamento. |

## Flussi chiave ridisegnati

### 1. Primo avvio e piano personalizzato (obiettivo: piano pronto in meno di 2 minuti, senza chiavi)
1. **Benvenuto** – "Il tuo coach per allenamento, pasti e spesa. Ti faccio 7 domande e in 2 minuti hai la tua settimana." Pulsante "Iniziamo".
2. **Obiettivo** – schede grandi: Perdere grasso · Mettere muscoli · Ricomposizione · Stare in forma e mobile.
3. **Livello** – Principiante · Mi alleno da meno di 1 anno · Da più di 1 anno.
4. **Settimana** – giorni disponibili (selettore L M M G V S D) e durata (30/45/60/75 min).
5. **Dove e con cosa** – Palestra completa · Manubri a casa · Corpo libero; limitazioni (schiena, ginocchia, spalle, nessuna).
6. **Corpo** – sesso, età, altezza, peso (con "perché lo chiedo: per calcolare calorie e proteine"; restano sul telefono e sul server, mai nel repo).
7. **Cibo** – onnivoro/vegetariano/vegano, allergie, cibi che non vuoi, quante persone a tavola, dove fai la spesa.
8. **Generazione** – schermata animata "Sto costruendo la tua settimana…" con i passi reali (allenamenti, calorie, pasti, lista della spesa). Il piano lo crea il server, senza chiave dell'utente.
9. **Il tuo piano** – riepilogo in una schermata: "4 allenamenti da 60 min · 2.450 kcal · 160 g di proteine · spesa per 4 giorni". Pulsanti: "Va bene" / "Cambia qualcosa" (apre il coach con il contesto).
10. **Notifiche** – richiesta preceduta dal motivo ("Ti avviso la mattina dell'allenamento e quando il coach ti risponde"), con "Non ora".
Criterio: un nuovo utente arriva su Oggi con un piano diverso da quello di partenza in ≤ 10 tocchi e ≤ 2 minuti.

### 2. Giornata tipo (schermata Oggi)
- In alto: data, saluto, **anello della giornata** (allenamento, mobilità, pasti, acqua) e **obiettivo settimanale** ("2 di 4 allenamenti").
- **Messaggio del coach** (una frase, generata dal server): "Ieri hai fatto tutte le serie di panca: oggi gambe, prova 62,5 kg allo squat."
- **Prossima azione**: una card grande con l'unico pulsante primario della schermata ("Inizia Gambe · 60 min"). Nel giorno di riposo: "Oggi recuperi 💚 – passeggiata 30 min e mobilità 10 min" senza barra rossa né "0/3".
- **Pasti di oggi**: righe compatte con spunta "mangiato" e totale proteine/kcal che si riempie.
- Promemoria e mobilità come righe, non card.

### 3. Allenamento
- Anteprima: elenco esercizi con "ultima volta" e peso proposto; pulsante "Inizia".
- In esecuzione: video/figura in alto, **serie corrente** con peso e ripetizioni precompilati (dall'ultima volta + progressione), un solo pulsante grande "Serie fatta" che avvia il recupero; correzione dei numeri con +/−; "Sostituisci esercizio" in un menù.
- Recupero: anello del tempo, "+15 s", prossimo esercizio con peso.
- Fine: riepilogo con volume, serie fatte (quelle reali), record personali, sensazione (1–5) che va al coach; "Condividi".

### 4. Pasti
- Giornata: target in alto come barre (kcal, proteine) che si riempiono con i pasti segnati.
- Ogni pasto: "Mangiato" (1 tocco), "Sostituito" (scegli un altro pasto del piano o descrivi a parole/foto → stima del server), "Saltato".
- Ricetta in un foglio dal basso con ingredienti scalati sulle porzioni e tempi.
- Settimana: la media delle proteine conta più del singolo giorno; nessun rosso.

### 5. Spesa
- In alto, fisso: "12 di 54 nel carrello" con barra; filtro "Da comprare / Tutto".
- Voci raggruppate per corsia, comprimibili; le spuntate scendono in fondo alla corsia, barrate.
- "Ho già in casa" (tenendo premuto) per escludere una voce dalle prossime liste.
- Condivisione come testo ordinato per corsia (già presente: renderla primaria).
- Negozio in Impostazioni, con spiegazione ("confezioni intere del negozio scelto").

### 6. Coach
- Funziona senza chiave dell'utente (chiave sul server).
- In alto: "Cosa so di te" (obiettivo, livello, ultimi allenamenti, peso medio) apribile.
- Risposte rapide sopra la tastiera: "Com'è andato l'allenamento", "Cambia un pasto", "Sono stanco/a", "Sposta l'allenamento".
- Proposte del coach come card con "Applica" / "No grazie" (modifica al piano, al pasto, al promemoria).
- Check-in settimanale la domenica sera (rito fisso, come "The Drop" di Ladder): riepilogo della settimana + piano della prossima.

### Navigazione proposta
Barra in basso opaca con 5 voci e icone lineari: **Oggi · Allenamento · Pasti · Spesa · Coach**. Profilo e impostazioni da un'icona avatar nell'intestazione di Oggi. Biblioteca dentro Coach ("Cosa ho imparato dai trainer"); Studio e chiavi in Impostazioni › Avanzate (visibili solo in modalità sviluppatore).

## Design system minimo

### Colori (token)
| Token | Chiaro | Scuro | Uso |
|---|---|---|---|
| `--bg` | #F4F5F7 | #0F1115 | sfondo |
| `--surface` | #FFFFFF | #1A1D24 | card, fogli |
| `--surface-2` | #EEF0F3 | #232731 | campi, segmenti |
| `--text` | #15171C | #F1F3F5 | testo |
| `--text-2` | #5B6270 | #A3ABB8 | testo secondario (contrasto ≥ 4,5:1) |
| `--line` | #E5E7EB | #2A2F39 | separatori |
| `--accent` | #0FA672 | #22C58B | unica azione primaria, progressi |
| `--accent-soft` | accento 12% | accento 18% | sfondi selezionati |
| `--train` | #2563EB | #5B8DEF | allenamento (anelli, grafici) |
| `--food` | #F59E0B | #FBBF24 | alimentazione |
| `--recover` | #0E7490 | #38BDF8 | recupero, riposo, mobilità |
| `--danger` | #DC2626 | #F87171 | solo azioni distruttive, mai per "hai sforato" |
Regola: un solo pulsante pieno `--accent` per schermata. Testo bianco sull'accento solo nei pulsanti (≥ 17 px semibold, contrasto ≥ 3:1); per testo o link verdi su sfondo chiaro usare `--accent-text` #047857 (contrasto ≥ 4,5:1).

### Tipografia
Font di sistema (SF Pro su iPhone; Inter come riserva). Scala: Titolo grande 28/34 bold · Titolo 22/28 semibold · Sottotitolo 17/22 semibold · Corpo 16/22 regular · Didascalia 13/18 medium · Numeri grandi 40/44 bold con cifre tabulari (`font-variant-numeric: tabular-nums`). Etichette maiuscole solo per le sezioni, sempre 12/16 semibold, interlettera 0,06 em.

### Spazi, forme, movimento
Griglia di 4 px; margini di pagina 16; spazio tra card 12; raggio 16 (card), 12 (campi), 999 (chip). Area di tocco minima 44×44. Animazioni 150–250 ms, completamento con leggero feedback aptico (dove disponibile) e spunta animata.

### Icone
Un solo set lineare (Lucide, MIT, gratuito, 1,75 px di tratto). Emoji solo dentro i messaggi del coach.

### Componenti
Card · Riga elenco con spunta · Pulsante (primario, secondario, testo, distruttivo) · Chip/risposta rapida · Controllo a segmenti · Anello di avanzamento · Barra di avanzamento · Riquadro numero (valore + unità + etichetta) · Foglio dal basso · Toast con "Annulla" · Stato vuoto (illustrazione, una frase, un'azione) · Barra in alto con "indietro" · Barra di navigazione opaca · Error boundary con "Riprova" e "Torna a Oggi".

### Tono di voce
- Si dà del **tu**; frasi brevi; verbi d'azione nei pulsanti ("Inizia", "Segna come mangiato", "Applica").
- Mai colpa ("Non hai fatto…"): si parla di cosa fare adesso ("Riprendiamo domani con le gambe").
- Numeri all'italiana: 2.450 kcal, 62,5 kg, 1,5 L; date "lun 7 dic"; orari 24 h.
- Glossario: Workout → Allenamento · Set → Serie · Reps → Ripetizioni · Rest → Recupero · Warm-up → Riscaldamento · Cool-down → Defaticamento · Check-in → Revisione settimanale · Meal plan → Piano pasti · Shopping list → Lista della spesa · Bodyweight → Corpo libero · Skip → Salta · Done → Fatto.
- Niente termini tecnici visibili (API key, server, modello, token, prompt).

## Backlog

Impatto: A (alto) · M (medio) · B (basso). Sforzo: S (≤ ½ giorno) · M (1–2 giorni) · L (3+ giorni). Ogni voce si chiude solo con screenshot 390×844 controllati (regola di consegna).

### Settimana 1 (7–13 dicembre): fondamenta e primo avvio
| ID | Intervento | Impatto | Sforzo | Fatto quando |
|---|---|---|---|---|
| D1 | Error boundary globale + controllo delle risposte del server (`frames`, `jobs`, `library`) | A | S | Con risposte del server vuote o malformate (test e2e con `page.route`) nessuna schermata è bianca; compare "Qualcosa è andato storto – Riprova / Torna a Oggi". |
| D2 | Tutta l'interfaccia in italiano: testi in un unico file `src/i18n/it.ts`, glossario applicato, date e numeri con `it-IT` | A | M | Test e2e: nessuna parola del glossario inglese nelle 8 schermate e nella modalità allenamento; date "lun 7 dic", numeri "62,5". |
| D3 | Piano di partenza, esercizi, pasti e ingredienti tradotti (dati, non solo interfaccia) | A | M | Nessun nome di esercizio/pasto/ingrediente in inglese nelle schermate dello stato A. |
| D4 | Barra di navigazione opaca, icone lineari (Lucide), voci non attive al 100% con colore secondario | A | S | Screenshot di Oggi scorrendo: nessun testo visibile sotto la barra; contrasto etichette ≥ 4,5:1. |
| D5 | Togliere l'ingranaggio fisso; impostazioni da avatar nell'intestazione di Oggi; barra in alto con "indietro" per Biblioteca, Studio, Impostazioni | A | S | Nessuna sovrapposizione in Coach, Biblioteca, Studio, Impostazioni (test di sovrapposizione dei rettangoli). |
| D6 | Onboarding a 7 domande + schermata "Il tuo piano" (flusso 1), piano generato dal server senza chiave dell'utente | A | L | Utente nuovo → piano personalizzato in ≤ 10 tocchi; il piano cambia davvero al cambiare delle risposte (test con due profili). Dipende dalla decisione 1. |
| D7 | Correggere `parseTargetReps` e i dati "2 x 15" (serie e ripetizioni separate) | A | S | "Band pull-aparts" mostra 2 serie da 15 e il contatore "0 di 15"; test unitario. |
| D8 | Giorno di riposo come successo: niente "Start workout", niente "0/3", card "Oggi recuperi" | M | S | Screenshot di domenica: nessun pulsante "Inizia allenamento", nessuna barra vuota. |
| D9 | Token del design system in `index.css` (colori, scala tipografica, spazi) e componenti base (Pulsante, Card, Riga, Anello) | A | M | Nessun colore esadecimale fuori dai token (grep); una sola azione primaria piena per schermata. |
| D10 | Nascondere Studio e chiavi (Impostazioni › Avanzate, modalità sviluppatore) | M | S | In stato A e B nessun testo "API", "server", "prompt", "modello" visibile senza attivare la modalità sviluppatore. |

### Settimana 2 (14–20 dicembre): ciclo quotidiano, motivazione, rifinitura
| ID | Intervento | Impatto | Sforzo | Fatto quando |
|---|---|---|---|---|
| D11 | Nuova schermata Oggi (flusso 2): anello della giornata, obiettivo settimanale, messaggio del coach, una sola azione primaria | A | M | Screenshot: sopra la piega ci sono anello, messaggio del coach e un solo pulsante primario. |
| D12 | Registro pasti: "Mangiato / Sostituito / Saltato" e barre kcal-proteine che si riempiono | A | M | Segnare 4 pasti aggiorna le barre; il dato sopravvive al ricaricamento ed è mandato al coach. |
| D13 | Sostituzione pasto: scegli un altro pasto del piano o descrivi a parole (stima del server) | M | M | Sostituire il pranzo cambia i totali; la descrizione libera restituisce kcal e proteine in < 10 s. |
| D14 | Modalità allenamento: "ultima volta" e peso proposto precompilato, +/− per correggere | A | M | Al secondo allenamento uguale i campi sono precompilati con i valori della volta prima (+ progressione); test e2e. |
| D15 | Riepilogo di fine allenamento: serie fatte reali, volume, record, sensazione 1–5 | M | S | Riepilogo corretto (bug 2 del QA chiuso); la sensazione arriva al coach. |
| D16 | Footer della modalità allenamento: "Indietro" e "Salta" come testo piccolo, titolo sessione in alto | B | S | Nessun a capo nei pulsanti a 390 px e a 320 px. |
| D17 | Spesa: avanzamento fisso, voci spuntate in fondo, filtro "Da comprare", negozio spiegato | M | S | Screenshot dopo 3 spunte: le 3 voci sono in fondo alla corsia, il contatore fisso dice "3 di 54". |
| D18 | Coach: risposte rapide, "Cosa so di te", proposte con "Applica" | A | M | Tre risposte rapide visibili a chat vuota; una proposta di modifica si applica con un tocco e si vede in Allenamento. |
| D19 | Revisione settimanale la domenica (rito fisso) con notifica | M | M | Notifica di domenica sera apre il riepilogo con il piano della settimana dopo. |
| D20 | Obiettivo settimanale indulgente (non streak giornaliera) | M | S | Saltare un giorno non azzera nulla; Oggi mostra "2 di 4 questa settimana". |
| D21 | Stati vuoti e di caricamento per ogni schermata (scheletri, non testi "Loading") | M | S | Con rete lenta simulata nessuna schermata mostra vuoto o testo tecnico. |
| D22 | Biblioteca dentro Coach come "Cosa ho imparato dai trainer", senza contatori tecnici | B | S | Nessun "in coda", "Lavora ora", "chiavi" visibile all'utente normale. |
| D23 | Micro-animazioni e feedback al completamento (spunta, anello che si chiude) | B | S | Video di 5 s registrato con Playwright allegato alla consegna. |
| D24 | Accessibilità: Dynamic Type fino al 130%, VoiceOver sulle azioni principali, contrasti | M | M | Screenshot a 130% senza testi tagliati; ogni pulsante con etichetta in italiano. |
| D25 | Controllo finale: 8 schermate × chiaro/scuro × stati A/B, voto ≥ 9 per area con il metro di questo documento | A | S | Tabella dei voti aggiornata in questo file con gli screenshot nuovi. |

## Voto attuale per area (scorecard del CEO, vista design)
| Area | Oggi | Con D1–D10 (13/12) | Con D11–D25 (20/12) |
|---|---|---|---|
| Primo avvio e personalizzazione | 1 | 7 | 9 |
| Allenamento | 5 | 7 | 9 |
| Alimentazione | 3 | 4 | 8 |
| Spesa | 5 | 6 | 8 |
| Coach AI | 2 | 6 | 9 |
| Design e lingua | 3 | 7 | 9 |

## Decisioni che servono dall'utente
1. **Coach senza chiave personale**: la chiave Anthropic sta sul server e il costo lo paghiamo noi (stimare con il CTO e `wiki/costi.md`). Senza questo il primo avvio non può arrivare a 9. Sì/no.
2. **Studio, Biblioteca e chiavi fuori dalla navigazione principale** (Impostazioni › Avanzate). Sì/no.
3. **Registro pasti semplice** ("Mangiato / Sostituito / Saltato" + descrizione libera) invece di un database alimentare completo. Sì/no.
4. **Obiettivo settimanale** al posto della streak giornaliera. Sì/no.
5. **Lingua**: solo italiano adesso, ma testi in un unico file così l'inglese (mercato UK di `analisi/business.md`) costa poco dopo. Sì/no.
