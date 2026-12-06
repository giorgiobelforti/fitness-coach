# Divisione Nutrizione – metodo (2026-12-06)

Come il progetto accumula conoscenza di nutrizione basata su prove, la tiene aggiornata e la fa usare al coach dell'app. Questo file è la regola: ogni sessione di studio o di aggiornamento parte da qui.

## Dove sta cosa

| Cosa | Dove | Perché |
|---|---|---|
| Schede, pagine wiki, citazioni, fonti | Cloudflare D1, database `fitness-coach-kb` | Privato, interrogabile, letto dal coach dell'app. **Mai nel repo.** |
| Metodo, agenti, schema, script, titoli del curriculum, conteggi | Questo repo (pubblico) | Regole e strumenti, nessun contenuto |
| Dati di salute dell'utente | Telefono e server | Mai nel repo |

Scelta dell'archivio (decisione dell'utente, 2026-12-06): archivio unico su Cloudflare, nessuna copia nel repo. Copia di sicurezza con `kb.mjs export`, conservata fuori dal repo.

## Struttura della conoscenza

Tre strati, sul modello della "LLM Wiki" di Andrej Karpathy, adattato perché ogni numero resti verificabile:

1. **Fonti** (`sources`): riferimento (PMID, DOI o URL), titolo, anno, tipo. Dei testi si conservano solo citazioni brevi, non le copie integrali.
2. **Wiki**, in due livelli:
   - **Schede** (`cards`): una sola affermazione per scheda, con valori numerici strutturati, popolazione, forza della prova, cautele e citazione testuale. Sono la verità per ogni numero.
   - **Pagine** (`pages`): sintesi per modulo e per concetto trasversale. Non riscrivono i numeri: li citano come `{card:slug}` e il valore viene inserito alla lettura. Si collegano tra loro con `[[slug]]`.
3. **Regole**: questo file e gli agenti in `.claude/agents/` (`capo-divisione-nutrizione`, `ricercatore-nutrizione`, `verificatore-nutrizione`).

Il **curriculum** (`curriculum.md`, caricato nella tabella `nodes`) è l'elenco completo degli argomenti in tre livelli: area, modulo, argomento. Ogni argomento ha uno stato (`todo`, `claimed`, `drafted`, `verified`, `blocked`): è il registro di copertura che impedisce di perdere concetti.

Lettura a basso consumo, dal generale al particolare: `map` (aree e moduli) → `search` (una riga per scheda) → `card` (scheda completa con fonti) o `page` (sintesi con i numeri risolti).

## Le quattro operazioni

| Operazione | Quando | Cosa fa |
|---|---|---|
| **Studio** | Settimana iniziale, poi per argomenti nuovi | Prende argomenti dalla coda, i ricercatori scrivono schede dalle fonti, i verificatori le controllano, il capo scrive la pagina del modulo |
| **Ingest** | Aggiornamento mensile, o quando arriva una fonte nuova | Una fonte aggiorna **tutte** le schede e le pagine che tocca, con storico delle versioni |
| **Domanda** | Quando l'utente o il coach chiedono | Si risponde dalla base; una buona sintesi nuova diventa una pagina `answer` |
| **Lint** | Fine della settimana di studio e ogni mese | Pagine orfane, collegamenti rotti, schede ritirate o contestate ancora citate, moduli senza pagina, schede da rivedere, fonti non controllate |

## Regole di qualità

1. **Nessuna scheda dalla memoria.** Serve una fonte aperta nella sessione e una citazione testuale.
2. **Ogni numero deve comparire nella citazione.** Lo controlla lo script: la scheda è rifiutata altrimenti.
3. **Verifica indipendente.** Una scheda nasce `NV` (non verificata). Diventa `V` solo se un verificatore, che non conosce il ragionamento del ricercatore, riapre la fonte e conferma affermazione, numeri, unità, base e popolazione. Lo script controlla anche che PMID o DOI esistano e che il titolo combaci.
4. **Gerarchia delle fonti:** valori di riferimento e linee guida ufficiali → position stand e consensus → meta-analisi e revisioni sistematiche → singoli studi controllati. Niente blog né siti commerciali.
5. **Forza della prova** (`grade`): `high`, `moderate`, `low`, `very_low`; `consensus` (documento di consenso, valore di riferimento, definizione condivisa); `opinion` (posizione di un singolo gruppo di autori).
6. **Niente doppioni:** slug unico, impronta dell'affermazione unica, ricerca prima di scrivere.
7. **Fonte non raggiungibile:** si registra (`kb.mjs fail`), si prova un'altra via, altrimenti l'argomento va a `blocked` con il motivo. Non si indovina.
8. **Disaccordo tra fonti:** una scheda per posizione; una prova contraria seria porta la scheda a `disputed`.
9. **Scadenza:** ogni scheda verificata ha una data di revisione (12 mesi, 6 per la clinica).
10. **Diritto d'autore:** citazioni brevi, nessuna tabella riprodotta. Per i numeri si preferiscono fonti aperte (EFSA, OMS, CREA) a quelle a pagamento (LARN).

## Vocabolario dei tag

I tag servono a scegliere le schede per il profilo dell'utente quando il coach costruisce il piano: l'app invia solo i tag (mai testo libero o numeri) e il server prende le schede che li portano. Formato `tipo:valore`.

| Tipo | Valori usati dall'app | Altri valori liberi |
|---|---|---|
| `goal` | `cut` (perdita di grasso), `maintain`, `gain` (aumento di massa) | `performance`, `health` |
| `cond` | `diabetes`, `ckd`, `hypertension`, `dyslipidemia`, `celiac`, `ibs`, `eating-disorder` | altre condizioni, in inglese, minuscole con trattini |
| `life` | `pregnancy`, `lactation`, `adolescent`, `older` | `child`, `menopause`, `infant` |
| `nutrient`, `food`, `supp`, `sport`, `diet`, `method` | – | liberi (es. `nutrient:protein`, `supp:creatine`, `sport:endurance`, `diet:mediterranean`) |

Una scheda che deve arrivare al piano di chi ha un certo obiettivo o una certa condizione **deve** portare il tag corrispondente della seconda colonna. La corrispondenza con il profilo è in `nutritionTags()` (`src/nutrition/profile.ts`).

## Cosa riceve il coach dell'app

- Schede `V`; le `NV` arrivano con il marcatore UNVERIFIED solo fuori dall'area clinica; `disputed` e `retired` mai. Il coach le legge con gli strumenti `search_nutrition`, `get_nutrition_cards`, `get_nutrition_page` (`worker/src/nutrition.ts`); la generazione del piano, che non usa strumenti, riceve le schede scelte per tag (circa 1.500 token al massimo).
- Le regole di sicurezza (allergie, patologie, gravidanza, minori, disturbi alimentari, soglie caloriche) non passano dalla ricerca: sono codice in `src/nutrition/safety.ts` e righe fisse del prompt.
- Calorie e macro si calcolano in `src/nutrition/` (Mifflin-St Jeor, fattori di attività, target per obiettivo). Le costanti stanno in `NUTRITION_CONSTANTS` e vanno allineate alle schede verificate man mano che esistono.

## Limiti dichiarati

- La conoscenza vive nel database, non "dentro" il modello: vale quanto la verifica e la ricerca. La misura onesta sono le domande di controllo (`golden.md`) e la quota di schede verificate (`kb.mjs coverage`).
- Per la clinica la base informa e orienta: non sostituisce medico o dietista, e in Italia la prescrizione dietetica spetta a loro.
- La ricerca è per parole chiave (FTS5), senza comprensione delle parafrasi: per questo le schede hanno sinonimi anche in italiano e il coach riceve la mappa dei moduli.

## Comandi

`node scripts/kb/kb.mjs help` elenca tutto. Prove delle funzioni: `node --test scripts/kb/lib.test.mjs`. Prove su un database locale: `KB_LOCAL=/percorso/file.sqlite node scripts/kb/kb.mjs migrate`.
