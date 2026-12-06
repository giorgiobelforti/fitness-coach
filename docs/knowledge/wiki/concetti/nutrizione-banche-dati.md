---
tipo: concetto
aggiornato: 2026-12-06
fonti: [raw/ricerche-2026-12/nutrizione-spesa.md, raw/divisione-social/43-fonti-nutrizione-ricette.md, raw/divisione-social/59-qualita-consigli-griglia.md, raw/divisione-social/61-revisione-brief-v3.md]
stato: da-verificare
---

# Nutrizione: banche dati, creator e spesa

## In breve
- Per i dati nutrizionali esistono banche dati gratuite e chiare: USDA FoodData Central (chiave gratuita, 1.000 richieste all'ora), Open Food Facts (per i prodotti confezionati, senza prezzi) e CoFID (UK, Excel).
- Per l'Italia servono le tabelle CREA/BDA-IEO, scaricabili con registrazione o donazione [NV sul formato].
- Sui creator di nutrizione le fonti gratuite con credenziali chiare sono poche: Abbey Sharp, Layne Norton, Sigma Nutrition. Vanno dosate, perché vendono prodotti.
- La spesa online (Waitrose) non ha un'API. Dal Worker Cloudflare il sito blocca gli IP dei datacenter. Le strade sono il PC di casa o l'utente stesso.

## Dati chiave

| Dato | Valore | Fonte | [V]/[NV] | Data |
|---|---|---|---|---|
| USDA FoodData Central | chiave gratuita da api.data.gov; 1.000 richieste all'ora per IP; oltre il limite la chiave è bloccata per un'ora | [43](../fonti/43-fonti-nutrizione-ricette.md), [nutrizione-spesa](../../raw/ricerche-2026-12/nutrizione-spesa.md) | [V] guida ufficiale | 2026-12-04 |
| Open Food Facts | gratis, 100 letture di prodotto al minuto; buona copertura del marchio Waitrose (codice a barre 5000169…); nessun prezzo | [nutrizione-spesa](../../raw/ricerche-2026-12/nutrizione-spesa.md) | [V] | 2026-12-03 |
| CoFID (McCance & Widdowson 2021) | circa 2.887 alimenti UK, Excel con Open Government Licence | [nutrizione-spesa](../../raw/ricerche-2026-12/nutrizione-spesa.md) | [V] pagina governo | 2026-12-03 |
| API CoFID | `api.cofid.quadram.ac.uk`: non verificata | [nutrizione-spesa](../../raw/ricerche-2026-12/nutrizione-spesa.md) | [NV] | 2026-12-03 |
| CREA / BDA-IEO | Excel con donazione richiesta; PDF del libro scaricabile gratis; formato di download non verificato | [43](../fonti/43-fonti-nutrizione-ricette.md) | [V] snippet, [NV] formato | 2026-12-04 |
| Fondazione Veronesi | materiale scientifico; uso vietato senza permesso scritto | [43](../fonti/43-fonti-nutrizione-ricette.md) | [V] | 2026-12-04 |
| Abbey Sharp | dietista (Ontario), bio editoriali; vende libri e ha aziende; 730k iscritti da un articolo critico del 2025 | [43](../fonti/43-fonti-nutrizione-ricette.md) | [V] bio, [NV] registro e iscritti | 2026-12-04 |
| Layne Norton | PhD in scienze nutrizionali; vende integratori e programmi | [43](../fonti/43-fonti-nutrizione-ricette.md) | [V] titolo, [NV] conflitti | 2026-12-04 |
| Dario Bressanini | chimico, docente all'Università dell'Insubria; non è dietista | [43](../fonti/43-fonti-nutrizione-ricette.md) | [V] VareseNews | 2026-12-04 |
| Albo dei dietisti (Italia) | legge 3/2018; una nota ISTAT del 2026 dice che l'albo non è ancora istituito | [43](../fonti/43-fonti-nutrizione-ricette.md) | [V] legge, [NV] stato | 2026-12-04 |
| Waitrose (UK) | blocca gli IP dei datacenter (Akamai); vietati gli accessi automatici nel robots.txt; dal Worker atteso 403 | [nutrizione-spesa](../../raw/ricerche-2026-12/nutrizione-spesa.md) | [NV] atteso, non provato | 2026-12-03 |
| Waitrose, attori Apify | da 0,30 $ a 0,90 $ per 1.000 risultati; altri da 2 a 10 $ | [nutrizione-spesa](../../raw/ricerche-2026-12/nutrizione-spesa.md) | [NV] | 2026-12-03 |
| Stima calorie da foto | errore circa 36%; con il peso in grammi circa 29% (studio 2025, citato da una ricerca) | [nutrizione-spesa](../../raw/ricerche-2026-12/nutrizione-spesa.md) | [NV] citato, testo non letto | 2026-12-03 |
| Health Auto Export (Apple Health) | £1,99/mese o £6,99/anno; export REST automatico | [nutrizione-spesa](../../raw/ricerche-2026-12/nutrizione-spesa.md) | [V] prezzo UK, [NV] data | 2026-12-03 |

## Per noi
- **Macro degli ingredienti.** Usare USDA FoodData Central con chiave gratuita, e CoFID o le tabelle CREA per i riferimenti. Costo 0 €.
- **Foto del cibo.** Il modello riconosce gli alimenti, l'utente conferma i grammi, i macro vengono calcolati dalla banca dati. Non fidarsi della stima solo dalla foto.
- **Barcode su iPhone.** Safari non ha un BarcodeDetector. Si usa il polyfill `barcode-detector` (ZXing WASM), con il file `.wasm` incluso nell'app.
- **Creator di nutrizione.** Attivare subito, come "fonte da dosare": Abbey Sharp (YouTube), Layne Norton (YouTube e podcast, con filtro sui prodotti), Sigma Nutrition (podcast). Non dare loro peso pieno senza verifica.
- **Italia.** Nessun creator dietista italiano attivo con canale gratuito è stato verificato. Non attivarne nessuno senza verifica dell'albo, da fare a mano (FNO TSRM e PSTRP). Bressanini solo per la chimica del cibo.
- **Spesa.** Due strade: uno script sul PC di casa che legge le pagine dei 50–150 prodotti abituali e le invia al Worker, oppure Claude in Chrome che riempie il carrello nel browser dell'utente. Il pagamento lo fa sempre l'utente.
- **Waitrose è un sito UK.** Se l'utente vive in Italia, la spesa va prevista con un supermercato italiano. Il dato non è stato cercato.
- **Dati personali.** I dati di salute (peso, calorie) restano sul telefono o nel Worker del coach, non in servizi esterni.

## Contraddizioni e dubbi
- **Ricette con macro.** Non è emerso nessun creator verificato. Le fonti sono roundup e app, con dati del vendor: usare con cautela.
- **Dr Idz.** [43](../fonti/43-fonti-nutrizione-ricette.md) dice "nessun canale YouTube", ma `creators.ts` ha un ID YouTube per Dr Idz (confermato dal dossier 29). Il dossier 43 va corretto.
- **Andy De Santis e The Nutrition Tea.** Sono nella lista di partenza, ma uno non corrisponde (dietista canadese) e l'altro non è stato trovato. Vanno rimossi.
- **Albo dei dietisti.** La legge del 2018 dice una cosa, una nota ISTAT del 2026 un'altra. Non risolto.
- **Iscritti di Abbey Sharp.** Il numero viene da un articolo critico del 2025 [NV].
- **Dr Idz.** Il titolo è "medico NHS" o "cardiologo" a seconda della fonte. Non risolto.
- **Stima calorie da foto.** Lo studio è citato in una fonte secondaria. Non verificato sul testo.
- **Prezzi UK.** Riferiti a Waitrose e a Health Auto Export, ma non all'Italia. Non vanno usati per il budget.
- **Stato dei Worker.** Il rifiuto del Waitrose dal Worker è atteso, non provato.

## Collegamenti
- Pagine wiki: [Gemini](../entita/gemini.md), [YouTube](../entita/youtube.md), [Instagram](../entita/instagram.md), [TikTok](../entita/tiktok.md), [Claude](../entita/claude.md), [Comando rapido iOS](../entita/comando-rapido-ios.md)
- Concetti: [Qualità dei consigli](qualita-dei-consigli.md), [Blocco IP datacenter](blocco-ip-datacenter.md), [Termini e rischi legali](termini-e-rischi-legali.md), [Crediti gratuiti](crediti-gratuiti.md)
- Analisi e operativi: [Creator](../creator.md), [Costi](../costi.md), [Roadmap](../roadmap.md), [Strategia social](../analisi/strategia-social.md), [Nutrizione: regole del nutrizionista](../analisi/nutrizione.md)
- Pagine fonte: [43](../fonti/43-fonti-nutrizione-ricette.md), [59](../fonti/59-qualita-consigli-griglia.md), [61](../fonti/61-revisione-brief-v3.md)
- Grezze: [nutrizione-spesa.md](../../raw/ricerche-2026-12/nutrizione-spesa.md), [43-fonti-nutrizione-ricette.md](../../raw/divisione-social/43-fonti-nutrizione-ricette.md)

Vedi anche la sintesi della ricerca del 3 dicembre: [nutrizione-spesa](../fonti/nutrizione-spesa.md).
