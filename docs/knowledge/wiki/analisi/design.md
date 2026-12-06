---
tipo: analisi
aggiornato: 2026-12-06
fonti: [raw/design/2026-12-06-benchmark.md]
stato: attuale
---

# Design dell'app: principi, benchmark e stato (2026-12-06)

## In breve
- Voto design attuale **3/10**; obiettivo 9/10 il 20/12/2026. Audit completo, flussi ridisegnati, design system e backlog D1–D25 in `docs/azienda/audit-design.md`.
- Problemi più gravi: nessun primo avvio (piano generico + coach bloccato dalla chiave Anthropic), lingua mista, schermo bianco su risposta inattesa del server (nessun error boundary), ripetizioni sbagliate per "2 x 15", barra di navigazione semitrasparente.

## Lezioni dai concorrenti (fonti nel raw)
- **Fitbod**: domande su obiettivo, livello e attrezzatura; il primo allenamento personalizzato si vede prima del paywall.
- **Strong / Hevy**: "l'ultima volta" accanto a ogni serie, spunta che avvia il recupero, record a fine allenamento.
- **Ladder**: rito settimanale fisso (piano nuovo la domenica sera), video e audio a mani libere.
- **MacroFactor / Yazio**: registrare un pasto in 1–2 tocchi (copia, descrizione, foto); nessun giudizio; target che si adatta al peso.
- **Noom**: onboarding lungo funziona solo se ogni risposta si vede nel piano; non copiare la disdetta difficile.
- **Whoop (2026)**: coach con memoria e check-in proattivi con un motivo concreto.
- **Apple Workout Buddy**: motivatore vocale durante l'allenamento, non coach.
- **Streak**: preferire un obiettivo settimanale indulgente; un giorno saltato non deve azzerare nulla.

## Regole di design adottate (proposta, in attesa dell'ok sulle decisioni dell'audit)
- Tutto in italiano, tu, frasi brevi, glossario fisso (Serie, Ripetizioni, Recupero…), numeri e date `it-IT`.
- Un solo pulsante primario per schermata; icone lineari Lucide, niente emoji come icone.
- Navigazione: Oggi · Allenamento · Pasti · Spesa · Coach; impostazioni dall'avatar; Studio e chiavi in Avanzate.
- Nessun termine tecnico visibile (API, server, modello, prompt).
- Ogni consegna con screenshot 390×844 chiaro e scuro controllati.

## Metodo di verifica
- Build con `VITE_API_URL=https://api.example.test`, server Node con `.js` = `text/javascript`, `page.route` per il server, Playwright a 390×844. Stati: primo avvio, utente collegato, modalità allenamento.
