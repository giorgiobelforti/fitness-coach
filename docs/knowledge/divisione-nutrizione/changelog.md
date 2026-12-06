# Divisione Nutrizione – registro

Voci più recenti in alto. Qui vanno conteggi, decisioni e titoli delle fonti nuove; i contenuti della base stanno solo nel database.

## 2026-12-06 (notte) – Worker pubblicato e studio avviato

- **Decisioni dell'utente dopo il pilota**: studiare prima solo l'area 1 (basi e salute generale), poi guardare consumo e qualità prima di sport e clinica; pubblicare il Worker.
- **Worker** pubblicato con il binding `KB` (dopo aver unito `main` nel ramo); `/health` risponde. Gli strumenti di nutrizione **non sono ancora stati provati da una chat vera** del coach.
- **Attività pianificata "Divisione Nutrizione – studio area 1"**: ogni 2 ore (minuto 33), sessione nuova ogni volta, 8 argomenti (`claim 8 <run> --area 1`). Restano 311 argomenti: circa 39 sessioni, 3–4 giorni, stima 20 milioni di token di agenti. Si disattiva da sola quando l'area 1 è finita o dopo il 2026-12-13. Lavora sul ramo `claude/clever-feynman-j969ou` (finché non è unito a `main`) e non scrive nel repo.
- **Attività pianificata "Divisione Nutrizione – aggiornamento mensile"**: il 2 di ogni mese alle 4:23 (ora italiana); al massimo 10 fonti nuove per sessione.
- **Le sessioni pianificate non hanno connettori** e accedono a Cloudflare e alle fonti tramite l'ambiente "fitness-coach": se l'ambiente cambia, vanno ricontrollate.
- **Da fare a fine area 1**: riferire all'utente copertura, quota di schede verificate e consumo; pagina wiki del modulo 1.01; allineare `NUTRITION_CONSTANTS` alle schede verificate; provare le 50 domande di `golden.md`.

## 2026-12-06 (sera) – Database creato e primo pilota

- **Database**: `fitness-coach-kb` creato su D1 (Europa occidentale) dopo che l'utente ha aggiunto il permesso D1 al token; schema applicato, curriculum caricato (971 argomenti).
- **Pilota 1**: 8 argomenti del modulo 1.01 (metodo scientifico), 4 ricercatori Sonnet in parallelo e 5 verificatori Opus.

| Misura | Valore |
|---|---|
| Schede scritte | 53 (6,6 per argomento) |
| Rifiutate dallo script come doppioni | 1 |
| Ritirate dai verificatori come doppioni "a parole diverse" | 3 |
| Verificate senza modifiche | 27 |
| Corrette dal verificatore sulla fonte, poi verificate | 22 (42%) |
| Verificate in totale | 49, da 30 fonti tutte controllate su PubMed |
| Rimaste non verificate o contestate | 0 |
| Tempo per ricercatore | da 2 a 28 minuti (il più lento per testi completi non raggiungibili) |
| Tempo per verificatore | da 2 a 5 minuti |
| Consumo dei soli agenti | circa 530.000 token per 8 argomenti (ricercatori 246.000, verificatori 287.000): circa 66.000 per argomento |

- **Stima per l'intero curriculum** (da questo solo pilota, quindi grossolana): 971 argomenti × 66.000 ≈ 64 milioni di token di agenti, più il coordinamento. Gli argomenti con numeri e linee guida potrebbero costare di più o di meno di quelli di metodo.
- **Il verificatore è indispensabile**: quasi metà delle schede aveva qualcosa da correggere. Errori tipici: formulazioni più forti della fonte, frasi del ricercatore presentate come della fonte, numeri validi solo per un sottoinsieme, grado troppo alto, numeri di seconda mano non dichiarati, posizione nella fonte imprecisa. Tutti aggiunti alle istruzioni del ricercatore.
- **Difetto trovato e corretto**: con due citazioni della stessa fonte lo script salvava solo l'ultima, e un numero poteva restare senza la citazione che lo regge (migrazione `0002_card_sources_seq.sql`).
- **Altre modifiche nate dal pilota**: grado `opinion` per le posizioni di un singolo gruppo; comando `kb.mjs source <pmid|doi>` per vedere le schede che citano già una fonte; secondo tentativo automatico quando PubMed rifiuta per limite di richieste.
- **Rete**: il testo completo si legge da PubMed Central con `efetch.fcgi?db=pmc`; Europe PMC `fullTextXML` dà errore 500; `pmc.ncbi.nlm.nih.gov`, `training.cochrane.org` (Cochrane Handbook), `cmaj.ca` non sono raggiungibili. Il Cochrane Handbook servirebbe: host da aggiungere.
- **Argomenti lasciati `drafted` con la lacuna annotata nel database**: 1.01.03 (aderenza negli studi), 1.01.04 (criteri di Bradford Hill), 1.01.07 (RoB 2, ROBINS-I, NutriGrade).
- **Prova di lettura sul database vero**: la ricerca in italiano ("rischio relativo e assoluto", "carne rossa raccomandazione") restituisce le schede giuste, circa 420 caratteri per scheda.
- **Non ancora fatto**: pagina wiki del modulo 1.01 (mancano 2 argomenti), deploy del Worker con il binding `KB`, attività pianificate di studio e mensile.

## 2026-12-06 – Divisione creata

- **Metodo** definito in `00-metodo.md`: schede atomiche verificate + pagine wiki collegate (approccio "LLM Wiki" in forma ibrida), archivio unico su Cloudflare D1.
- **Strumenti**: schema `worker/migrations/kb/0001_init.sql`; `scripts/kb/kb.mjs` (lettura, scrittura, copertura, lint, esportazione) e `check-source.mjs` (esistenza di PMID/DOI e titolo). Provati su SQLite locale: inserimento, rifiuto di una scheda con un numero assente dalla citazione, rifiuto dei doppioni, ricerca con sinonimi italiani, verifica con controllo della fonte su PubMed e Crossref, pagina con numeri risolti, lint, esportazione.
- **Agenti**: `capo-divisione-nutrizione` (opus), `ricercatore-nutrizione` (sonnet), `verificatore-nutrizione` (opus).
- **Curriculum**: `curriculum.md`, 4 aree, 87 moduli, 971 argomenti (basi e salute generale 319, sport 197, comportamento 120, clinica 335), nell'ordine di studio deciso dall'utente. Scritto dalla conoscenza dei percorsi di studio, non confrontato online con i piani reali. È più grande della stima iniziale (650–800): a 8 argomenti per sessione sono circa 121 sessioni (10 giorni a una ogni 2 ore); a 12 per sessione circa 81 (7 giorni). Si decide dopo il pilota.
- **Worker**: `worker/src/nutrition.ts` con gli strumenti `search_nutrition`, `get_nutrition_cards`, `get_nutrition_page` e le schede scelte per tag nella generazione del piano. Provato su SQLite locale; **non ancora in produzione**: si attiva solo quando esiste il binding D1 `KB`, e senza binding il coach funziona come prima.
- **App**: calcoli deterministici di calorie e macro, controlli sul piano e profilo di salute in `src/nutrition/` (vedi `../roadmap.md`).
- **Rete**: aggiunti all'ambiente cloud gli host di PubMed, Europe PMC, Crossref, EFSA, OMS, CREA, SINU, ESPEN. PubMed e Crossref provati e funzionanti.
- **In sospeso (risolto la sera stessa)**: il token Cloudflare non aveva il permesso D1.
