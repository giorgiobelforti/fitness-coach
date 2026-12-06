# QA – il metodo

Regola d'oro: l'utente non deve mai essere il primo a vedere un bug.

## Come si lancia
- `npm run verify`: typecheck (app + worker), test unitari (radice + worker), build, e2e. Va lanciato prima di ogni consegna.
- `npm run test:e2e`: costruisce `dist-e2e` (con `VITE_API_URL=https://api.example.test`, `--base /`) e lancia Playwright.
- `npm run test:e2e:only`: solo Playwright, se `dist-e2e` è già aggiornato.

## Come funziona (`e2e/`)
- `playwright.config.ts`: Chromium headless già presente (`/opt/pw-browsers/chromium`, non serve `playwright install`), viewport 390×844, service worker bloccato, `serve.mjs` serve `dist-e2e` con i content-type giusti (`.js` = `text/javascript`).
- `fixtures.ts`: server del coach simulato con `page.route` (stesso formato del Worker: `/library/sheet`, `/library`, `/settings`, ...), data fissata a lunedì 7/12/2026 (giorno Push), stato iniziale in localStorage (`PAIRED`, `WITH_KEY`), controlli automatici di layout.
- `app.spec.ts`: primo avvio, Oggi, Allenamento (giorno, card esercizio con scheda, modalità allenamento, timer), Alimentazione, Spesa (spunta, Waitrose, condividi), Coach senza/con chiave, Impostazioni, Biblioteca, Studio, navigazione.
- Ogni test verifica elementi concreti e **fallisce su qualsiasi `pageerror`** (errore JS non gestito).
- Ogni schermata salva due screenshot in `e2e/screenshots/` (ignorata da git): `NN-nome.png` (viewport) e `NN-nome-full.png` (pagina intera). I controlli di layout (scroll orizzontale, testo tagliato, elementi fuori schermo, barra che copre il fondo) scrivono in `e2e/screenshots/layout-report.txt`.
- I bug reali sono marcati `test.fixme` con la descrizione: quando si correggono, togliere `fixme`.

## Dopo ogni consegna
1. `npm run verify` verde.
2. Guardare a occhio gli screenshot delle schermate toccate (i controlli automatici non vedono tutto: testi in inglese, sovrapposizioni).
3. Dopo il deploy: controllare i log del Worker su Cloudflare.
4. Aggiornare `docs/azienda/audit-qa.md`.

## Limiti noti
Il server è simulato: non prova il Worker reale né Anthropic/Gemini. Audio, notifiche push e service worker non sono coperti. Il Coach con chiave non è provato in chat (serve simulare lo streaming Anthropic: da fare).
