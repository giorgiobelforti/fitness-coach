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

## Tre direzioni visive in prova (2026-12-07, ramo `worktree-agent-a6c615ab05f42da8a`, non unite a main)
Richiesta dell'utente: app più bella, fresca e giovanile; scegliere tra alternative. Implementate come token CSS in `src/themes.css`, attivate con `?theme=` (`src/theme.ts`, scelta salvata sul telefono; `?theme=attuale` per tornare). Nessuna logica toccata; in `index.css` solo i token `--on-accent`, `--on-accent-2`, `--on-user` al posto di `#fff` (default identico). Anteprime 390×844 @2x in `docs/azienda/temi/` (attuale, scatto, nube chiara/scura, volt): schermate Oggi, modalità allenamento, "Il tuo piano". 42 e2e e 63 test unitari verdi.
- **Scatto** (`?theme=scatto`): energica. Crema #FFF7EC, testo #1B1530, arancio #CC3D06 (bianco su arancio 5,0:1), viola #5B2EE6 (7,0:1); Nunito 800/900; raggi 22px, bordi 2px e "spigolo 3D" sui pulsanti; icone lineari piene di colore; per chi ama sfida e gioco (Duolingo/Strava).
- **Nube** (`?theme=nube`, `nube-chiaro`, `nube-scuro`; segue il telefono): morbida. Lavanda #F4F0FF, testo #241B4A (15,8:1), lilla #5B3FE0 (6,5:1), menta #0A7563; scuro #14111F con lilla #A99BFF (testo scuro su accento 7,8:1); Plus Jakarta Sans; raggi 26px, ombre diffuse, barra di navigazione flottante; per chi cerca calma e benessere (Headspace/Finch).
- **Volt** (`?theme=volt`): contrasto forte, sempre scuro. Nero #0A0A0B, testo #F5F5F0 (18:1), unico accento lime #C8FF2E (testo nero su lime 16,8:1), secondario rosa #FF4FA3 (solo anello di recupero); Space Grotesk, maiuscolo, linee da 1px, raggi 12px, nessuna ombra; per chi vive di numeri e prestazioni (Whoop/Nike Run Club).
- Contrasti calcolati con formula WCAG 2.x: tutti i testi ≥ 4,5:1 (script nel rapporto). Le linee decorative dei riquadri restano < 3:1 per scelta (non portano informazione).
- Font: pacchetti `@fontsource-variable` (gratis, nessuna chiamata a Google al caricamento). Costo extra 0 $. Dopo la scelta si lascia nel pacchetto solo il font vincente (ora il precache cresce).
- Difetti trovati nell'app attuale (indipendenti dal tema): testo bianco su verde #10b981 = 2,5:1 (sotto AA, corretto da tutte e tre le direzioni); "tocca a ogni ripetizione" sfiora il bordo del cerchio; link verdi #10b981 su bianco 2,5:1.
- Miglioramenti UX da fare dopo la scelta: vedi rapporto al CEO (log del 2026-12-07).
