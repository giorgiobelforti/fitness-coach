# Librerie già pronte di dimostrazioni degli esercizi (fonte grezza)

- **Data:** 2026-12-14
- **Autore:** esperto-video-ai (sessione unica; il delegato `ricercatore-social` non era disponibile in questa sessione, quindi la ricerca web l'ho fatta io con WebSearch/WebFetch)
- **Metodo:** (1) scaricato `dist/exercises.json` di free-exercise-db da raw.githubusercontent.com e confrontato per nome con i 77 id di `NANO_SPECS` (parole chiave + giudizio manuale) [V]; (2) letti README, LICENSE e issue #13 di GitHub [V]; (3) per tutti gli altri siti WebFetch era bloccato dalla rete della sessione (musclewiki, gymvisual, exercisedb, wger, exrx, hyperhuman, workoutlabs: host non raggiungibili), quindi i dati vengono dagli **snippet di WebSearch** e sono **[NV]**, a meno che non sia scritto altrimenti. Nessun file multimediale scaricato.

## Tabella di sintesi

| Libreria | Formato | Licenza / uso commerciale | Costo | Integrazione | Esercizi |
|---|---|---|---|---|---|
| free-exercise-db (yuhonas) | 2 foto JPG per esercizio, niente video | **Dati JSON: Unlicense (pubblico dominio), uso commerciale libero [V]. Immagini: NON è chiaro [V]**: il README dice di non presumerle di pubblico dominio e di verificare il copyright; issue #13: qualcuno nota che sembrano provenire da ExRx.net, un utente ha chiesto la rimozione, il manutentore ha proposto di sostituirle con segnaposto e (dic 2026) valuta di passare a gymvisual.com [V] | 0 | file JSON/JPG scaricabili, jsDelivr | 887 voci, 873 con immagini [V] |
| wrkout/exercises.json | come sopra (origine di free-exercise-db) | dati pubblico dominio; per uso commerciale con media rimanda a wrkout.xyz (2.500+ esercizi, 10.000+ immagini, 3.500+ video) [V README], prezzi [NV] | n.d. | n.d. | n.d. |
| wger | immagini (alcune da Wikipedia), pochi video | Dati CC-BY-SA (3.0 o 4.0, **per singolo esercizio**); attribuzione e share-alike; codice AGPL-3.0 [NV, snippet] | 0 | API REST / dump | ~845 con immagini (scraper di terzi) [NV] |
| ExerciseDB (exercisedb.dev, AscendAPI) | GIF (v1 ~1.500); v2: 11.000+ esercizi, 20.000+ immagini, 15.000+ video | Termini: tutti i diritti riservati; licenza non esclusiva, revocabile, **solo durante l'abbonamento**; divieto di archiviazione [NV]. Le repo GitHub "exercisedb-api" (MIT) coprono solo il codice, non le GIF | v2 su RapidAPI/contatto, prezzi non trovati | API | ~1.500 (v1) |
| MuscleWiki API | **video MP4**, 4 per esercizio (uomo/donna, fronte/lato) | Uso commerciale incluso in ogni piano a pagamento, solo per app fitness/salute. **Vietato scaricare, archiviare o ospitare i video** (anche su CDN); ammesso proxy "trasparente" che non conserva i byte; vietato addestrare modelli. Obbligo: frase di attribuzione verbatim nei Termini/Privacy + non togliere il marchio MuscleWiki dal video [NV, snippet delle pagine ufficiali api.musclewiki.com] | Basic 0 (500 chiamate, solo Playground, non utilizzabile in app); **Testing 10 $/mese** (1.000 chiamate, solo inglese, niente routine/bodymap); Growth 39,99 $ (30.000 chiamate, 14 lingue); Professional 99,99 $; Enterprise 199,99 $. Annuale -25%. Prezzi modificabili con 7 giorni di preavviso | API con chiave (nel Worker) | 1.900+ esercizi, 7.700+ clip |
| **Gymvisual** | GIF animate, video, illustrazioni; stile grigio base o a colori; uomo e donna | **Licenza N-CRFL: non esclusiva, commerciale, senza royalty, perpetua, mondiale, pagata una volta**, valida solo per i file senza filigrana acquistati. **Esclusi**: uso come base per generare contenuti con AI, e white-label / portali con marchio di terzi / istanze separate di app sotto nome di clienti [NV, snippet ufficiale gymvisual.com/content/9-license] | **Video 10 $ ciascuno (1-4), 6 $ (5+); GIF 3,6 $ (1-9), 0,9 $ (10+); illustrazioni ~3 $, <0,75 $ dopo 10** [NV, snippet "price rules"] | file da scaricare e servire da noi | ~10.045 voci (5.918 uomo, 4.120 donna; forza 7.433, stretching 1.360, aerobico 1.244) [NV] |
| Muscle & Motion | animazioni 3D e video | Serve "Commercial License" per usarli in un'app; preventivo su richiesta (sales@), prezzo non pubblico; il permesso social esclude le app [NV] | n.d. | n.d. | n.d. |
| ExRx.net API | video, miniature, istruzioni | Piano Economy (link che apre ExRx) e Premium con i video; prezzo e licenza solo su richiesta [NV] | n.d. | API | n.d. |
| Hyperhuman | video stock a licenza | Licenza revocabile legata all'abbonamento; da 7,60 $/video/mese; API solo piani alti [NV] | alto | API | n.d. |
| WorkoutLabs | illustrazioni statiche PNG/SVG uomo e donna | 679 esercizi; prezzo su richiesta; terze fonti: da 1.200 $/anno o 3.500+ $ perpetua [NV] | oltre budget | API | 679 |
| MoveKit | 697 animazioni 3D in loop | Licenza commerciale inclusa, acquisto una tantum, da 1,99 $ a clip, 8,99 $ a pacchetto [NV, solo AlternativeTo/MCP; sito non verificato] | da verificare | file | 697 |
| hasaneyldrm/exercises-dataset (GitHub) | miniature e GIF 180x180 di Gymvisual | Dati MIT; **media proprietà Gym visual, ridistribuiti con permesso**, solo 180x180, con attribuzione "© Gym visual"; "clonare il repo non è una licenza" [V, NOTICE.md] | 0 | n.d. | n.d. |

## Copertura dei 77 esercizi

### free-exercise-db (metodo: confronto per nome sui 887 nomi [V])
- Corrispondenza buona (stesso esercizio): **42/77**. Corrispondenza approssimata (variante vicina: kettlebell swing a un braccio, split squat non bulgaro, cable crossover al posto del chest fly, bird dog come "Superman", hanging leg raise, cat stretch, ecc.): **8/77**. Totale utile **50/77 (65%)**; assenti **27/77**.
- Assenti: squat-hold, couch-stretch, lizard, pigeon, pyramid, thread-needle, open-book, wall-slide, neck-circles, down-dog, down-dog-pedal, cobra, forward-fold, bridge-pose, supine-twist, legs-up-wall, savasana, butterfly, seated-breath, sun-salutation, warrior-1, warrior-2, triangle, chair-pose, tree-pose, 90/90, low-lunge (il dataset ha solo 123 stretching e quasi nessun yoga).
- Le 2 immagini per esercizio sono foto statiche (inizio/fine), non video.

### MuscleWiki e Gymvisual (metodo: non scaricabili da qui, stima [NV])
- Non ho potuto confrontare i nomi: i cataloghi non sono raggiungibili. Stima: i 41 esercizi di forza/core classici sono presenti in entrambe (cataloghi da 1.900 e 10.000 voci, ricchi di forza); mobilità e yoga incerti (Gymvisual ha "stretching" 1.360 voci, ma yoga non emerge dagli snippet; MuscleWiki ha una sezione Stretches [NV, memoria], yoga non confermato). Stima prudente: 45-55/77 con video o GIF reali; il resto da verificare a mano sul sito.

## Costo per coprire i 77 (Gymvisual, un solo sesso)
- GIF: 77 x 0,9 $ = 69,30 $ una tantum (sotto i 25 $/mese solo se diluito su 3 mesi). Video: 77 x 6 $ = 462 $ (non sostenibile). Se si comprano solo i ~50 esercizi con corrispondenza: GIF ~45 $, video ~300 $.
- MuscleWiki: 10 $/mese (Testing, inglese) tutto l'anno = 120 $/anno; nessun possesso dei file.

## Lacune e limiti della ricerca
- Nessun sito commerciale è stato aperto direttamente: licenze e prezzi da snippet, da riconfermare leggendo le pagine ufficiali (serve allargare la rete della sessione o far controllare all'utente).
- Qualità visiva (stile GIF Gymvisual, risoluzione dei video) non vista.
- Nessun fornitore verificato per "errori comuni".
