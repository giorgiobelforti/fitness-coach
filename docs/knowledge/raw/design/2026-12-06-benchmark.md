---
tipo: fonte-grezza
data: 2026-12-06
autore: product-designer (agente)
stato: immutabile
---
# Benchmark design: app di allenamento, nutrizione e coaching AI (6/12/2026)

Fonti raccolte con ricerca web il 6/12/2026 per l'audit `docs/azienda/audit-design.md`.
Legenda: **[V]** letto in una fonte citata; **[NV]** dichiarazione del produttore o fonte di parte, non verificata;
**[C]** conoscenza del designer (prodotti noti, non riverificata oggi).
Limite: da questo container non si raggiungono macrofactor.com e diversi siti di app (WebFetch bloccato): sotto ci sono i riassunti dei risultati di ricerca, non le pagine intere.

## Fitbod (allenamento in palestra, generato da algoritmo)
- Onboarding: esperienza, obiettivi, attrezzatura disponibile (scelta dettagliata); il primo allenamento generato si vede **gratis**, il paywall arriva dopo che è stato creato e prima di iniziarlo [V]. Fonti: https://screensdesign.com/showcase/fitbod-gym-fitness-planner , https://help.fitbod.me/hc/en-us/articles/30721771750039-Getting-Started-with-Fitbod-A-New-User-s-Guide
- Tooltip contestuali durante il primo allenamento; interfaccia pulita ma densa [V] (screensdesign).
- Schermata permesso notifiche presentata con un motivo chiaro prima della richiesta di sistema [NV] (https://builtformars.com/company/fitbod, a pagamento).
- Fitbod dichiara di aver analizzato 7 milioni di primi tentativi di esercizio per scegliere esercizi adatti ai principianti [NV] (https://fitbod.me/blog/best-app-for-beginners-to-learn-strength-training/).
- [C] Mappa muscolare del recupero (muscoli "freschi"), sostituzione esercizio con un tocco, pesi suggeriti precompilati.

## Hevy e Strong (registro degli allenamenti)
- Logging molto simile: timer di riposo automatico, tipi di serie (riscaldamento, drop, cedimento), registrazione veloce [V]. Strong spesso giudicato più rifinito e più veloce nel timer [V]. Fonti: https://setgraph.app/articles/hevy-vs-strong-app-comparison-2026 , https://repreturn.com/strong-app-vs-hevy/ , https://www.hevyapp.com/features/workout-rest-timer/
- Hevy: timer di riposo regolabile per esercizio (5 s – 5 min) [NV, fonti in disaccordo].
- Prezzi indicativi: Strong 29,99 $/anno, Hevy 44,99 $/anno, entrambi con livello gratuito [V, fonte comparativa].
- [C] Pattern chiave: tabella serie con colonna "precedente" (peso × ripetizioni dell'ultima volta), spunta per serie che avvia il riposo, record personali segnalati a fine allenamento, riepilogo condivisibile.

## Future, trainwell, Kickoff (coach umano)
- Future: coach umano che costruisce il piano e lo regola su forza, sonno, calorie e attività; 149 $/mese [V] (https://www.si.com/showcase/fitness/best-personal-training-apps).
- trainwell: videochiamata di onboarding, scelta del coach (stile di comunicazione, orario) [V] (https://www.garagegymreviews.com/trainwell-fitness-review).
- Lezione: la personalizzazione percepita nasce dal **dialogo iniziale** e dal **coach che si fa vivo** (check-in), non dalla quantità di funzioni.

## Ladder (programmi guidati da coach)
- 19 programmi ("team"); il coach pubblica un nuovo piano di 7 giorni ogni domenica sera ("The Drop") [V] (https://www.joinladder.com/llms.txt).
- Video del movimento, coaching audio in cuffia, tempi precisi per serie e ripetizione; interfaccia lodata per bellezza e semplicità [V] (https://www.garagegymreviews.com/ladder-app-review).
- Lezione: un rito settimanale fisso + esecuzione guidata "a mani libere" (audio, video a tutto schermo).

## MacroFactor (nutrizione)
- Food Logging Speed Index: conta le azioni (tocchi, selezioni) per i compiti di logging più comuni [V]. MacroFactor dichiara 24 azioni contro 36 di MyFitnessPal su quattro flussi [NV]. Fonti: https://macrofactorapp.com/fastest-food-logger/ , https://macrofactor.com/fastest-food-logger-2025/ , https://macrofactor.com/macrofactor-vs-cal-ai/
- Contro-test di MyNetDiary: misurare lo sforzo su una settimana reale [V] (https://www.mynetdiary.com/which-calorie-tracker-app-is-the-fastest.html).
- [C] Pattern: registrazione per descrizione in linguaggio naturale e foto, "copia pasto di ieri", cibi recenti in alto, obiettivo calorico che si adatta ogni settimana al peso reale (spesa energetica stimata), nessun giudizio (colori neutri, niente rosso per lo sforamento).

## Yazio (nutrizione + digiuno)
- Foto del piatto → stima di porzioni, calorie e nutrienti; piani di digiuno 16:8 e 5:2 [V] (https://apps.apple.com/us/app/yazio-calorie-counter-app/id946099227).
- Critiche degli utenti: notifiche e pop-up "educativi" che non si possono spegnere [V] (Trustpilot 2026).
- Fonte di parte: https://nutrola.app/en/blog/is-yazio-still-good-2026 [NV].

## Noom (comportamento)
- Onboarding web-to-app di ~113 schermate, 10–15 minuti, usato per costruire impegno prima del paywall [V] (https://www.revenuecat.com/blog/growth/web-to-app-onboarding-funnel).
- Domande prima sui numeri, poi su emozioni, ostacoli, obiettivi; schermate intermedie con barre di caricamento e prova sociale [V] (https://www.justinmind.com/blog/ux-case-study-of-noom-app-gamification-progressive-disclosure-nudges/).
- Lezione per noi: l'onboarding lungo funziona solo se ogni risposta si vede riflessa nel piano ("perché ti chiediamo questo"). Disdetta difficile = da non copiare.

## Whoop (coach AI con memoria)
- Maggio 2026: "My Memory" e "Proactive Check-Ins": l'utente registra comportamenti, integratori ed eventi a voce o testo; l'AI propone voci in base ai dati [V] (https://businesswire.com/news/home/20260508464188/en/WHOOP-Expands-Health-Platform-with-On-Demand-Clinician-Access-and-New-AI-Features , https://www.whoop.com/us/en/thelocker/2026-whats-new/).
- Inizio 2026: generazione AI di allenamenti da obiettivi, attrezzatura, gruppi muscolari, limitazioni [V] (https://www.wareable.com/fitness-trackers/whoop-coach-ai-strength-trainer-workout-builder-update).
- Lezione: il coach AI vince quando **ricorda** e **si fa vivo da solo** con un motivo concreto (es. cambio di fuso → jet lag).

## Apple Fitness / Workout Buddy
- watchOS 26: Workout Buddy usa allenamento in corso e storico per incoraggiare a voce in tempo reale, voce creata con i trainer di Fitness+ [V] (https://www.macrumors.com/2025/06/09/ai-powered-workout-buddy-coming-to-apple-watch/ , https://www.techradar.com/health-fitness/this-feature-is-just-getting-started-apple-talks-whats-next-for-the-apple-watchs-new-ai-workout-buddy).
- Apple lo posiziona come motivatore, non come coach [V]. watchOS 27: nessun coach AI dedicato [V] (TechRadar SV).
- [C] Anelli di attività: un solo indicatore visivo chiaro per "la giornata è fatta".

## Fitbit / Google: coach Gemini
- Onboarding come conversazione lunga con "The Coach"; circa 20 minuti per generare il piano [V] (https://www.tomsguide.com/wellness/fitness/i-spent-20-minutes-chatting-with-fitbits-new-ai-fitness-coach-5-things-that-surprised-me).
- Lezione: conversazione sì, ma con risposte rapide a pulsanti; 20 minuti sono troppi per il primo avvio.

## Abitudini e streak
- Smashing Magazine (feb 2026): le streak hanno un lato oscuro; l'abitudine è costanza su un obiettivo ripetuto [V] (https://smashingmagazine.com/2026/02/designing-streak-system-ux-psychology/).
- Mobbin, studio su 859 design di streak: "Streaks are about losing" [V solo titolo] (https://mobbin.com/blog/streaks-are-about-losing-a-study-of-859-streak-designs.md).
- "Un allenamento saltato non è un'abitudine rotta, ma il permesso di mollare": servono streak indulgenti [V] (https://dev.to/paywallpro/fitness-app-onboarding-guide-data-motivation-completion-an0).
- Piccoli traguardi raggiungibili creano slancio [V] (https://www.uxmatters.com/mt/archives/2025/07/designing-a-fitness-platform-ux-design-challenges-and-solutions.php).
