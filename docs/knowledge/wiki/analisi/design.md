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

## Stile scelto: Nube (2026-12-07, deciso dall'utente)
Tra tre direzioni provate (Scatto = arancio/viola energica con font Nunito; Nube = pastello morbido lilla/menta; Volt = nero e lime neon con Space Grotesk) l'utente ha scelto **Nube**. Scatto e Volt sono stati rimossi dal codice (restano nella cronologia git, commit `3a36da9`); le anteprime non sono nel repo.
- **Palette chiara**: sfondo #F4F0FF, superfici #FFFFFF, testo #241B4A (15,8:1), testo secondario #625B8A (6,2:1), accento #5B3FE0 (bianco su accento 6,5:1), secondario menta #0A7563 (bianco 4,9:1), morbidi #E9E3FF / menta #BFF1E3. **Scura** (segue il telefono, o scelta in Impostazioni › Preferenze › Aspetto: Auto/Chiaro/Scuro): sfondo #14111F, card #211C35, testo #F3F0FF (14,8:1), accento #A99BFF con testo scuro (7,8:1), menta #5EE0C0.
- **Forma**: raggi 26px (card) e 22px (righe), pulsanti a pillola, ombre diffuse viola, barra di navigazione flottante a pillola, sfondo con gradiente lilla/rosa in alto. Font **Plus Jakarta Sans** (pacchetto `@fontsource-variable`, gratis, nessuna chiamata a Google).
- **Codice**: token in `src/index.css` (`:root`, `[data-scheme="dark"]`, media query), rifiniture in `src/nube.css`, scelta chiaro/scuro in `src/scheme.ts` (`fitness-coach:scheme` nel telefono). Icona dell'app e colori PWA aggiornati (`scripts/make_icons.py`).
- **Controllo**: tutte le schermate degli e2e (Oggi, Allenamento, scheda esercizio, modalità allenamento, Pasti, Spesa, Coach, Impostazioni, Biblioteca, Studio, primo avvio) riviste in chiaro e scuro (`E2E_SCHEME=dark` per l'e2e scuro). Corretti: seconda riga del giorno scelto in Pasti illeggibile, scelte con spunta centrate, riquadro totali con una sola voce, "tocca a ogni ripetizione" fuori dal cerchio, bordo nero del campo avatar.
- Difetti dello stile precedente risolti: bianco su verde #10b981 (2,5:1) e link verdi su bianco.
