# Assessment del progetto – 6 dicembre 2026 (CEO)

Voto attuale: **2/10** (giudizio dell'utente, condiviso). Obiettivo: **9/10 entro domenica 20 dicembre 2026**.

## Dove siamo (fatti)
- Progetto di 7 giorni: 102 commit, ~10.500 righe. PWA React su GitHub Pages + Worker Cloudflare (Durable Object SQLite), coach su Claude, Biblioteca dei trainer con Gemini.
- Schermate: Oggi, Allenamento, Alimentazione, Spesa, Coach, Impostazioni, Biblioteca, Studio.
- Cosa funziona: piano di allenamento e pasti di partenza, lista della spesa, modalità allenamento con timer, notifiche push, Biblioteca che impara dai video YouTube dei trainer, scheda esercizio (squat) con errori comuni.

## Cosa non ha funzionato (cause, non sintomi)
1. **Consegne non verificate.** Cose mostrate all'utente senza averle viste funzionare: "Guarda video" che apriva la ricerca YouTube, immagini statiche quando serviva un video, il video di Flow fatto male. L'utente è diventato il tester.
2. **Costruire prima di studiare.** Il prompt per Flow è stato scritto senza conoscere lo strumento: ~800 parole, risultato inutilizzabile. Contraddice il principio n. 1 del progetto.
3. **Troppe direzioni insieme, nessuna finita.** Biblioteca, social, Apify, immagini, video, trascrizioni: tutte a metà. Nessun flusso principale è da 9/10.
4. **L'utente usato come operaio.** Copia-incolla di prompt, chiavi, foto, prove a mano. Va contro l'obiettivo "minimo tempo dell'utente".
5. **Nessuna definizione di prodotto né metro di qualità.** Mancano: utente tipo, promessa del prodotto, flussi chiave, criteri di "fatto", design system. L'interfaccia mescola inglese e italiano.
6. **Non commercializzabile così.** Il coach richiede la chiave Anthropic personale dell'utente; l'app è per un solo utente; il repo è pubblico; mancano privacy, onboarding, account, pagamenti.
7. **Strumenti di lavoro deboli.** Nessun accesso di test alla produzione (debug "alla cieca" dai log); quota gratuita di Gemini (20/giorno) che ha bloccato le ricerche per ore; più sessioni che lavorano sugli stessi file senza coordinamento.
8. **Difetti visibili subito** (screenshot 6/12): barra di navigazione trasparente sopra il contenuto; testi in inglese; piano generico non personalizzato; il coach non funziona senza chiave.

## Nuovo modello operativo
- **CEO** (sessione principale): priorità, decisioni, coordinamento, controllo qualità finale. Parla con l'utente.
- **Team di agenti esperti** (`.claude/agents/`), ognuno con la sua area di conoscenza nella wiki: `cto`, `product-designer`, `qa-tester`, `coach-allenamento`, `nutrizionista`, `business-strategist`, `esperto-video-ai`, `capo-divisione-social` (+ `ricercatore-social` economici).
- **Regola di consegna:** niente arriva all'utente senza test automatici, screenshot a misura di iPhone controllati e verifica in produzione. Se non è verificato, si dice.
- **Prima si studia, poi si costruisce:** ogni area nuova parte da una ricerca dell'esperto salvata nella wiki.
- **L'utente decide, non esegue:** riceve un riepilogo con le decisioni da prendere (sì/no), non istruzioni da eseguire.
- **Lavoro continuo:** sessioni programmate che portano avanti lo sprint anche quando l'utente non c'è.

## Metro del 9/10 (scorecard)
| Area | Oggi | Obiettivo 20/12 |
|---|---|---|
| Primo avvio e personalizzazione (onboarding, piano su misura) | 2 | 9 |
| Allenamento (scheda, esecuzione, progressione, video) | 4 | 9 |
| Alimentazione (piano, registro pasti, macro) | 3 | 8 |
| Spesa (lista, prezzi, condivisione) | 4 | 8 |
| Coach AI (funziona senza chiave, conosce i dati, proattivo) | 2 | 9 |
| Design e lingua (italiano, coerenza, rifinitura) | 3 | 9 |
| Affidabilità (zero bug visibili, offline, notifiche) | 4 | 9 |
| Prontezza commerciale (multi-utente, privacy, costi per utente) | 1 | 6 |

Il piano dettagliato dello sprint è in `docs/azienda/sprint-2026-12.md` (dopo gli audit degli esperti).
