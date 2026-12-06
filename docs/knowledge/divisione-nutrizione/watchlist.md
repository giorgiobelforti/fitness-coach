# Divisione Nutrizione – fonti da monitorare

Controllo **mensile**: per ogni voce guardare solo le novità dall'ultimo controllo (data in `changelog.md`). Una novità rilevante diventa un'operazione di *ingest* (vedi `00-metodo.md`): aggiorna tutte le schede e le pagine che tocca.

Stato della raggiungibilità dall'ambiente cloud: [OK] provato il 2026-12-06; [NP] non ancora provato; gli host non in elenco vanno aggiunti all'ambiente prima di usarli.

## Ricerca periodica su PubMed (per ogni modulo)

Per ogni modulo del curriculum, una ricerca sugli ultimi 45 giorni limitata a meta-analisi, revisioni sistematiche, linee guida e position stand.

| Fonte | Come | Stato |
|---|---|---|
| PubMed E-utilities | `https://eutils.ncbi.nlm.nih.gov/entrez/eutils/esearch.fcgi?db=pubmed&retmode=json&reldate=45&datetype=pdat&term=<argomento>+AND+(meta-analysis[pt]+OR+systematic+review[pt]+OR+guideline[pt]+OR+practice+guideline[pt])` | [OK] |
| Europe PMC | `https://www.ebi.ac.uk/europepmc/webservices/rest/search?query=<query>&format=json` (testo completo ad accesso aperto; a volte lento, riprovare) | [OK] |
| Crossref | `https://api.crossref.org/works/<doi>` (esistenza e titolo di un DOI) | [OK] |

Limite di PubMed senza chiave: 3 richieste al secondo. Non serve registrazione.

## Valori di riferimento e linee guida per la popolazione

| Fonte | Cosa controllare | Stato |
|---|---|---|
| EFSA – Dietary Reference Values e pareri del gruppo NDA | Nuovi pareri, revisioni di DRV e UL | Host consentiti ma il sito respinge le richieste automatiche (429 e 403 il 2026-12-06): usare PubMed/Europe PMC, dove l'EFSA Journal è ad accesso aperto |
| OMS – linee guida su nutrizione | Nuove linee guida (zuccheri, grassi, sodio, potassio, dolcificanti) | [OK] (`www.who.int`) |
| CREA – Linee guida per una sana alimentazione, tabelle di composizione | Nuove edizioni | [OK] (`www.crea.gov.it`) |
| SINU – LARN | Nuove revisioni (a pagamento: si cita, non si riproduce) | [OK] (`sinu.it`) |
| Dietary Guidelines for Americans, NIH ODS | Nuova edizione, schede sui nutrienti | host da aggiungere |
| WCRF – alimentazione e tumori | Aggiornamenti del Continuous Update Project | host da aggiungere |

## Sport

| Fonte | Cosa controllare | Stato |
|---|---|---|
| ISSN – position stand (Journal of the ISSN) | Nuovi position stand e aggiornamenti | via PubMed |
| IOC – consensus statement (Br J Sports Med) | Integratori, RED-S, altri consensus | via PubMed |
| ACSM / Academy of Nutrition and Dietetics | Posizioni congiunte | via PubMed |
| Australian Institute of Sport – classificazione degli integratori | Cambi di gruppo A/B/C/D | host da aggiungere |
| WADA – lista delle sostanze proibite | Edizione annuale (1 gennaio) | host da aggiungere |

## Clinica

| Fonte | Cosa controllare | Stato |
|---|---|---|
| ESPEN – linee guida | Nuove linee guida e aggiornamenti | [OK] (`www.espen.org`), e via PubMed |
| ADA – Standards of Care in Diabetes | Edizione annuale (gennaio) | via PubMed |
| EASD, ESC/EAS, KDIGO/KDOQI, EASL, ESPGHAN | Nuove linee guida con sezioni nutrizionali | via PubMed |
| NICE | Linee guida su obesità, diabete, disturbi alimentari, IBS | host da aggiungere |
| Cochrane Library | Nuove revisioni su nutrizione | via PubMed |
| ISS – Sistema nazionale linee guida; SIO, ADI, SID, AMD | Documenti italiani | host da aggiungere |

## Sintesi indipendenti (per accorgersi delle novità, non come fonte delle schede)

Examine, Sigma Nutrition, Stronger by Science, MASS: già valutate in `../divisione-social/43-fonti-nutrizione-ricette.md` e `56-newsletter-coach.md`. Servono a notare uno studio nuovo; la scheda si scrive poi dalla fonte primaria.

## Procedura mensile

1. `node scripts/kb/kb.mjs coverage` e `lint --full`.
2. Ricerca PubMed per modulo; documenti ufficiali della tabella sopra.
3. Per ogni novità rilevante: `search` delle schede e pagine toccate → `put-cards --revise "<motivo>"` o schede nuove → verifica.
4. Schede con revisione scaduta (segnalate da `lint`): riverifica o aggiornamento.
5. Nuovo tentativo sugli argomenti `blocked`.
6. `kb.mjs export` (copia di sicurezza, fuori dal repo).
7. Voce in `changelog.md` con conteggi e titoli delle fonti nuove, **senza contenuti**.
