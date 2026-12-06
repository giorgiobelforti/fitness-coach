# Schema della base di conoscenza (modello "LLM Wiki" di Karpathy)

Riferimento: [Karpathy, "LLM Wiki"](https://gist.github.com/karpathy/442a6bf555914893e9891c11519de94f), aprile 2026.

L'idea: un LLM non deve riscoprire la conoscenza a ogni domanda. Le fonti vengono **compilate una volta** in una wiki di pagine markdown collegate tra loro, e la wiki viene **tenuta aggiornata**. L'utente cura le fonti e fa domande; l'LLM scrive e mantiene la wiki.

Questo file è lo **schema**: lo leggono tutte le sessioni e gli agenti che lavorano in `docs/knowledge/`. Si modifica insieme all'utente, quando cambia il modo di lavorare.

## Tre livelli
| Livello | Cartella | Chi scrive | Regola |
|---|---|---|---|
| **Fonti grezze** | `raw/` | Ricercatori (agenti), utente | **Immutabili**: dopo il commit non si modificano più. Una nuova ricerca crea un **nuovo** file datato. Unica eccezione: correggere un segreto o un dato personale finito per errore |
| **Wiki** | `wiki/` | L'LLM (capo divisione o sessione principale) | Pagine compilate dalle fonti, sempre aggiornate, collegate tra loro |
| **Schema** | `CLAUDE.md` (questo file) | LLM e utente insieme | Struttura, convenzioni, procedure |

### `raw/`
- `raw/divisione-social/`: dossier dei ricercatori sui social (`01-…` → `65-…`), recensioni, changelog storico.
- `raw/ricerche-2026-12/`: ricerche del 3–4 dicembre 2026 (YouTube, Instagram/TikTok, nutrizione, video esercizi, Claude e costi) e il vecchio README.
- **Nuove fonti:** `raw/<area>/<AAAA-MM-GG>-<argomento>.md`. Le aree sono `divisione-social`, `video-ai`, `youtube`, `nutrizione`, `allenamento`, `app`, `ricerche-AAAA-MM`. Va bene anche un file per ogni ondata settimanale.
- Ogni fonte riporta in cima data, autore (agente o utente) e metodo. I dati non verificati sono marcati **[NV]**, quelli verificati **[V]**.

### `wiki/`
| Percorso | Contenuto |
|---|---|
| `wiki/index.md` | **Catalogo** di tutte le pagine: link + una riga di sintesi, diviso per categoria. Si legge **per primo** |
| `wiki/log.md` | **Registro cronologico**, solo in aggiunta, di ingest, query, lint e decisioni |
| `wiki/panoramica.md` | Lo stato delle cose in una pagina: cosa fa l'app, cosa usa, decisioni aperte |
| `wiki/fonti/<nome-fonte>.md` | **Una pagina per fonte grezza**: sintesi, dati chiave, link alla fonte e alle pagine wiki che ha aggiornato |
| `wiki/entita/<nome>.md` | Strumenti, servizi, piattaforme, persone (es. `apify.md`, `gemini.md`, `instagram.md`) |
| `wiki/concetti/<nome>.md` | Idee trasversali (es. `blocco-ip-datacenter.md`, `opt-out-tdm.md`) |
| `wiki/analisi/<nome>.md` | Sintesi e decisioni: strategia, confronti, classifiche (es. `strategia-social.md`) |
| `wiki/costi.md`, `wiki/creator.md`, `wiki/roadmap.md`, `wiki/fonti-da-monitorare.md` | Documenti operativi vivi |

## Convenzioni
- **Lingua:** italiano semplice. Nomi di file in minuscolo, con trattini, senza accenti.
- **Link:** markdown relativi (`[Apify](../entita/apify.md)`), così si leggono anche su GitHub. Ogni pagina linka le pagine collegate e le fonti (`../../raw/…`).
- **Frontmatter**, in cima a ogni pagina wiki:
  ```yaml
  ---
  tipo: entita | concetto | analisi | fonte | operativo
  aggiornato: 2026-12-06
  fonti: [raw/divisione-social/03-api-commerciali.md, …]
  stato: attuale | da-verificare | superato
  ---
  ```
- **Struttura di una pagina di entità o concetto:**
  1. `# Titolo`;
  2. **In breve**: 3–5 righe;
  3. **Dati chiave**: tabella con valore, fonte e **[V]/[NV]**, con la data;
  4. **Per noi**: cosa significa per l'app;
  5. **Contraddizioni e dubbi**;
  6. **Collegamenti**: pagine wiki e fonti.
- **Numeri:** sempre con fonte, data e [V]/[NV]. Se due fonti discordano, si riportano entrambe in "Contraddizioni".
- **Niente segreti, dati personali o trascrizioni integrali**: il repo è pubblico.

## Operazioni

### 1. Ingest (nuova fonte)
1. Salva la fonte in `raw/…`, nuovo file e mai sovrascritto, poi fai il commit.
2. Leggila e scrivi `wiki/fonti/<nome>.md`: sintesi, dati chiave, [V]/[NV].
3. Aggiorna **tutte** le pagine di entità, concetti e analisi toccate (spesso 5–15). Aggiorna `aggiornato:` e `fonti:`. Dove la nuova fonte contraddice una pagina, scrivilo nella sezione "Contraddizioni".
4. Crea le pagine mancanti per le entità e i concetti nuovi.
5. Rigenera `wiki/index.md` con `python3 tools/genera_indice.py`. Se cambiano costi, creator o decisioni, aggiorna anche `costi.md`, `creator.md`, `roadmap.md` e `panoramica.md`.
6. Aggiungi in fondo a `wiki/log.md`: `## [AAAA-MM-GG] ingest | <titolo fonte>` con 1–3 righe su cosa è cambiato.
7. Fai il commit.

### 2. Query (domanda)
1. Leggi `wiki/index.md`, poi le pagine pertinenti. Scendi a `raw/` solo se servono dettagli.
2. Rispondi citando le pagine. Se la risposta ha valore duraturo (un confronto, una decisione, un calcolo), **salvala** come pagina in `wiki/analisi/`, aggiorna l'indice e aggiungi `## [data] query | <domanda>` nel log.
3. Se la wiki non basta, proponi una ricerca: la sua fonte entra con un ingest.

### 3. Lint (manutenzione, almeno una volta a settimana nel controllo programmato)
Controlla e correggi:
- contraddizioni tra pagine;
- dati superati da fonti più nuove (pagina con `stato: superato` o aggiornata);
- pagine **orfane**, cioè senza link in entrata;
- concetti citati senza una pagina;
- link rotti;
- [NV] vecchi che una ricerca potrebbe chiudere;
- `index.md` non allineato ai file.

Strumento: `python3 tools/genera_indice.py` (da `docs/knowledge/`) rigenera `wiki/index.md` e segnala link rotti e pagine orfane. Le contraddizioni aperte si tengono in `wiki/analisi/contraddizioni-aperte.md`. Registra `## [data] lint | <esito>` e proponi nuove domande o fonti.

### Formato del log
```
## [2026-12-06] ingest | 66-titolo-della-fonte
## [2026-12-06] query | Quanto costa Gemini a pagamento?
## [2026-12-06] lint | 3 contraddizioni corrette, 2 pagine orfane collegate
## [2026-12-06] decisione | L'utente sceglie Gemini a pagamento
```
Ultime voci: `grep "^## \[" wiki/log.md | tail -10`.

## Scala e strumenti
- L'indice basta fino a circa 100 fonti e qualche centinaio di pagine (Karpathy). Oltre, si aggiunge una ricerca locale (es. `qmd`, oppure `grep -ril`).
- La wiki è un repo git: lo storico dei commit è il secondo registro. Si può aprire con Obsidian (vista a grafo per trovare pagine centrali e orfane).
