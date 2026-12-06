# Audit QA – 6 dicembre 2026

Corsa: `npm run verify` verde (15 test passati, 2 `fixme`, nessun errore JS). Screenshot in `e2e/screenshots/` (rigenerabili). Il codice dell'app non è stato toccato.

| # | Gravità | Bug | Passi | Screenshot |
|---|---|---|---|---|
| 1 | Alta | Quasi tutta l'interfaccia (Oggi, Allenamento, Alimentazione, Spesa, Coach, parte di Impostazioni, modalità allenamento) è in inglese; Biblioteca, Studio, Notifiche e schede esercizio sono in italiano. L'utente parla italiano. | Aprire qualsiasi scheda | 01, 02, 12, 14, 16, 18 |
| 2 | Media | Il riepilogo «Workout complete» conta come «sets» tutte le serie previste (24), non quelle fatte; «1 minutes» (plurale errato). Test `fixme`. | Avvia allenamento, premere «Next ▶» fino alla fine | 09 |
| 3 | Media | L'ingranaggio ⚙️ (posizione assoluta) si sovrappone ai pulsanti in alto a destra: «← Coach» in Biblioteca, «← Biblioteca» in Studio, «📚 Biblioteca» in Coach. Compare anche dentro Impostazioni. Test `fixme`. | Coach → Biblioteca → Studio | 17, 21, 23, 18 |
| 4 | Bassa | Nella modalità allenamento i pulsanti «◀ Back» / «Next ▶» vanno a capo (icona sopra il testo) e il titolo della sessione si stringe e tocca «Back». | Avviare un allenamento, guardare il fondo | 05, 08 |
| 5 | Bassa | Nella scheda esercizio il riquadro «Errori comuni» e «Attenzione» sono attaccati (poco spazio sopra «ATTENZIONE»). | Allenamento → aprire «Barbell bench press» | 04 |
| 6 | Bassa | La barra di navigazione è semitrasparente: il testo sotto si vede attraverso e disturba le etichette (in fondo alla pagina il contenuto invece non è coperto: il margine inferiore è corretto). | Scorrere Oggi, Spesa, Biblioteca | 01, 15, 21 |
| 7 | Bassa | Impostazioni: «Next check-in» mostra la data in formato USA (01/15/2027) con lingua it-IT; mostra il modello «claude-opus-5-5» all'utente. Da verificare su iPhone reale (può dipendere dal browser di test). | Impostazioni | 18 |
| 8 | Bassa | Spesa: leftover e ingredienti in inglese («chicken thighs (boneless)», «tin of chopped tomatoes»), coerente col punto 1. | Spesa → Waitrose | 15 |

Nessun overflow orizzontale, testo tagliato o contenuto coperto dalla barra rilevato dai controlli automatici.
