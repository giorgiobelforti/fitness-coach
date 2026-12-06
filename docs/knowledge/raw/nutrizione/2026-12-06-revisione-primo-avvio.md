# Revisione nutrizionista del primo avvio: fonti e prove (2026-12-06)

- **Autore:** agente responsabile nutrizione e spesa (sotto-agente della sessione principale).
- **Metodo:** lettura del codice (`src/onboarding/nutrition.ts`, `meals.ts`, `localPlan.ts`, `serverRequest.ts`, `src/shopping.ts`, `worker/src/onboarding.ts`); prova del codice con profili inventati (script vitest temporaneo, non salvato); ricerche web (snippet dei motori di ricerca, pagine non sempre aperte).
- **Legenda:** [V] = confermato da pagina ufficiale o abstract nel risultato di ricerca; [NV] = da memoria o fonte secondaria, da verificare.
- Nessun dato personale: tutti i profili sono inventati.

## 1. Fonti consultate e dati estratti

| # | Fonte | Dato | Stato |
|---|---|---|---|
| F1 | Frankenfield, Roth-Yousey, Compher 2005, J Am Diet Assoc 105(5):775-789 (doi 10.1016/j.jada.2005.02.005) | Mifflin-St Jeor è l'equazione più spesso entro il 10 % del metabolismo misurato, in normopeso e obesi; errori rilevanti sul singolo | [V] abstract |
| F2 | Validazione su 337 adulti (PubMed 23631843) | Accuratezza Mifflin 82 %, più bassa negli obesi con tutte le equazioni | [V] abstract |
| F3 | Jäger et al. 2017, ISSN position stand protein and exercise, JISSN 14:20 (PubMed 28642676) | 1,4-2,0 g/kg/die per chi si allena; 2,3-3,1 g/kg in deficit per allenati magri | [V] abstract |
| F4 | Morton et al. 2018, Br J Sports Med (PubMed 28698222) | Oltre ~1,6 g/kg/die nessun guadagno ulteriore di massa magra (punto di rottura; IC fino a ~2,2 [NV]) | [V] abstract |
| F5 | Helms, Aragon, Fitschen 2014, JISSN 11:20 (PMC4033492) | Deficit tale da perdere 0,5-1 % del peso a settimana; grassi 15-30 % kcal | [V] abstract |
| F6 | Iraki, Fitschen, Espinar, Helms 2019, Sports 7(7):154 (PMC6680710) | Massa: +0,25-0,5 % peso/settimana per principianti e intermedi, avanzati più lenti; surplus 10-20 % | [V] abstract |
| F7 | EFSA, valori di riferimento dei macronutrienti (2010), comunicato nda100326 | Grassi 20-35 % energia; carboidrati 45-60 %; acqua totale 2,0 L donne, 2,5 L uomini (cibo compreso) | [V] pagina EFSA |
| F8 | SACN 2015, Carbohydrates and Health | Fibre 30 g/die (≥16 anni); zuccheri liberi ≤5 % energia (~30 g) | [V] comunicato gov.uk |
| F9 | NHS, piano dimagrimento 12 settimane | 1.400 kcal donne, 1.900 kcal uomini; perdita 0,5-1 kg/settimana; mantenimento medio 2.000/2.500 | [V] materiale del piano (via snippet) |
| F10 | NHS, Vitamin D | 10 µg/die in autunno e inverno per tutti, gravidanza compresa; tutto l'anno se poca esposizione | [V] nhs.uk e gov.uk |
| F11 | NHS, The vegan diet; NHS Lanarkshire | Vegani: attenzione a B12, vitamina D, iodio, selenio, calcio; bevande vegetali fortificate non zuccherate; 300-400 ml ≈ 1,5 µg B12 | [V] |
| F12 | Which?, dieta vegana | Iodio: cercare "potassium iodide"; non tutte le bevande vegetali lo contengono | [V] snippet |
| F13 | NHS, Red meat and the risk of bowel cancer | Oltre 90 g/die di carne rossa e lavorata → scendere a 70 g (cotta, media sui giorni) | [V] |
| F14 | NHS, Foods to avoid in pregnancy | Pesce azzurro max 2 porzioni/settimana; tonno max 4 scatolette medie o 2 tranci; niente pesce spada, marlin, squalo | [V] |
| F15 | NHS Start for Life | 2 porzioni di pesce/settimana (≈140 g), una di pesce azzurro | [V] |
| F16 | FSA, 14 allergeni | Sedano, cereali con glutine, crostacei, uova, pesce, lupini, latte, molluschi, senape, frutta a guscio, arachidi, sesamo, soia, solfiti | [V] |
| F17 | FSA e Food Standards Scotland, riso | Raffreddare entro 1 ora, frigo, consumare entro 24 h; riscaldare fino a fumante | [V] |
| F18 | Coeliac UK, oats | La maggior parte dei celiaci tollera l'avena certificata senza glutine (≤20 ppm); ~1 su 20 è sensibile | [V] |
| F19 | Vegetarian Society; stampa UK | Il Parmigiano Reggiano usa caglio animale: non è vegetariano; in UK l'alternativa si chiama "Italian hard cheese" | [V] |
| F20 | IOC 2023, consenso REDs, BJSM 57(17):1073-1097 | Disponibilità energetica in kcal/kg di massa magra; soglia 30 kcal/kg citata nella letteratura precedente | [V] pubblicazione; soglia [NV] |
| F21 | Beat (charity UK) e studi su app di conta calorie (PubMed 28214452, 28843591) | Le app di conta calorie attirano chi ha un disturbo alimentare: chiedere uno screening all'iscrizione e indicare dove trovare aiuto; 73 % degli utenti MyFitnessPal con DCA lo ritiene un fattore | [V] snippet |
| F22 | Tesco.com, proteine in polvere | Pulsin Pea Protein Isolate 250 g a 9 £ (esaurito al momento); PhD Smart Plant, Myvegan, ON Plant disponibili | [V] pagine prodotto, prezzi variabili |
| F23 | Conoscenza generale UK | Latte in pinte (568 ml; confezioni da 1, 2, 4 pinte); uova da 6/12; ceci in scatola 400 g (≈240 g sgocciolati) | [NV] |

URL principali:
- https://pubmed.ncbi.nlm.nih.gov/28642676/ (F3)
- https://pubmed.ncbi.nlm.nih.gov/28698222/ (F4)
- https://pmc.ncbi.nlm.nih.gov/articles/PMC4033492 (F5)
- https://pmc.ncbi.nlm.nih.gov/articles/PMC6680710 (F6)
- https://www.efsa.europa.eu/en/press/news/nda100326 (F7)
- https://assets.publishing.service.gov.uk/media/5a80b6d7ed915d74e623005d/SACN_Carbohydrates_Press_Release_July_2015.PDF (F8)
- https://www.nhs.uk/live-well/healthy-weight/start-the-nhs-weight-loss-plan/ (F9)
- https://www.nhs.uk/conditions/vitamins-and-minerals/vitamin-d/ (F10)
- https://www.nhs.uk/live-well/eat-well/how-to-eat-a-balanced-diet/the-vegan-diet/ (F11)
- https://www.nhs.uk/live-well/eat-well/food-guidelines-and-food-labels/red-meat-and-the-risk-of-bowel-cancer/ (F13)
- https://www.nhs.uk/pregnancy/keeping-well/foods-to-avoid/ (F14)
- https://www.food.gov.uk/business-guidance/food-allergen-labelling-and-information-requirements-technical-guidance-general-background-on-allergens (F16)
- https://www.foodstandards.gov.scot/consumers/food-safety/at-home/rice (F17)
- https://www.coeliac.org.uk/frequently-asked-questions/can-i-eat-oats/ (F18)
- https://vegsoc.org/news/vegetarian-cheese/ (F19)
- https://pubmed.ncbi.nlm.nih.gov/37752011/ (F20)
- https://pubmed.ncbi.nlm.nih.gov/28214452/ e https://pubmed.ncbi.nlm.nih.gov/28843591/ (F21)
- https://www.tesco.com/groceries/en-GB/products/271554701 (F22)

## 2. Prove sul codice (commit 4528cbd, profili inventati)

`targetsFor` e `buildLocalPlan` eseguiti su 8 profili. Totali del giorno = somma dei pasti del piano locale (kcal/proteine/grassi).

| Profilo | BMI | Target (kcal / P / C / G) | Pasti dei 4 giorni (kcal / P) | Problema |
|---|---|---|---|---|
| A: uomo 30 a, 180 cm, 80 kg, massa, 4 g, onnivoro | 24,7 | 2850 / 144 / 391 / 79 | 2850 / 179-207 g; grassi 82-114 g | proteine +24-44 %, grassi fino a +44 % |
| B: donna 45 a, 160 cm, 70 kg, dimagrire, 2 g, vegana senza glutine | 27,3 | 1450 / 140 / 97 / 56 | 1473-1491 / 79-80 g | **proteine al 57 % del target**; target proteico = 39 % kcal, grassi 35 % |
| Sottopeso: donna 19 a, 168 cm, 48 kg, dimagrire, vegetariana | 17,0 | 1500 (deficit) | 1500 / 81-86 g | **deficit concesso a chi è sottopeso** |
| Sedicenne: donna 16 a, 160 cm, 55 kg, dimagrire | 21,5 | 1500 (deficit da 1898) | ok | **deficit a una minorenne** |
| Donna 60 a, 150 cm, 50 kg, dimagrire, 2 g | 22,2 | 1200 | **1290-1401** | pasti fino a +17 % (fattore minimo 0,6) |
| Uomo 40 a, 175 cm, 130 kg, dimagrire | 42,4 | 2550 / 154 | 2550 / 160-185 | ok |
| Uomo 22 a, 195 cm, 100 kg, massa, 6 g, vegano senza glutine e frutta a guscio | 26,3 | 3600 / 180 | 3600 / 181-210; grassi 135-145 (target 100) | grassi +35-45 % |
| Donna 30 a, 165 cm, 62 kg, ricomposizione, vegetariana senza lattosio | 22,8 | 1750 / 124 | 1750 / 82-98 g | proteine al 66-79 % |
| Donna 70 a, 150 cm, 67 kg, dimagrire, 2 g (calcolo a mano della formula) | 29,8 | 1200 (minimo calcolato 1206) / 134 / 50 / 54 | n.d. | arrotondamento sotto il minimo; carboidrati forzati a 50 → i macro sommano 1222 kcal; proteine 45 % kcal |

Lista della spesa del profilo A su 7 giorni (`buildShoppingList`):
- righe doppie per lo stesso prodotto con unità diverse: "olive oil 12,5 cucchiai" e "olive oil 4 cucchiaini", "honey 2 cucchiai" e "honey 2 cucchiaini";
- unità ambigue: "wholemeal bread 5" (fette, non pagnotte), "garlic 5" (spicchi);
- quantità non in confezioni UK: "milk 1,28 L" (in UK: 2 o 4 pinte), "chickpeas 150 g" (scatola da 400 g);
- l'app costruisce la lista su 4 giorni (`Shop.tsx` e `Onboarding.tsx` passano `4`), non sulla settimana.

Altri riscontri nel codice:
- `d-frittata` usa `parmesan` ed è permessa ai vegetariani.
- `BANNED_WORDS` non controlla il miele per i vegani (il prompt lo vieta, il codice no); mancano pesci comuni in UK (haddock, pollock, trout, hake, plaice, sea bass, kipper), "nuts" generico, pesto, soy sauce, barley, rye, spelt, bulgur, seitan, couscous c'è; salumi (chorizo, salami, prosciutto, pancetta), duck, gelatine, lard.
- "Senza lattosio" toglie tutti i latticini, compresi quelli delattosati e i formaggi stagionati.
- "Senza glutine" toglie l'avena anche certificata.
- Il server sostituisce i target del modello ma non verifica che i pasti del modello li rispettino (kcal e proteine dichiarate dal modello, non calcolate da una banca dati).
