# Divisione Nutrizione

La divisione che dà al coach una conoscenza di nutrizione basata su prove, verificata sulle fonti e aggiornata ogni mese.

**I contenuti non sono in questa cartella.** Schede, pagine wiki e citazioni stanno su Cloudflare D1 (`fitness-coach-kb`) e si leggono con `node scripts/kb/kb.mjs` (`help` per i comandi). Qui ci sono solo metodo, elenco degli argomenti e registro.

| File | Contenuto |
|---|---|
| [00-metodo.md](00-metodo.md) | Come è strutturata la conoscenza, le operazioni (studio, ingest, domanda, lint), le regole di qualità, i limiti |
| [curriculum.md](curriculum.md) | Elenco completo degli argomenti in quattro aree (solo titoli). È la coda di studio e il registro di copertura |
| [watchlist.md](watchlist.md) | Fonti da controllare ogni mese e procedura |
| [golden.md](golden.md) | 50 domande di controllo per misurare la base |
| [changelog.md](changelog.md) | Registro: cosa è cambiato, conteggi, fonti nuove |

## Organizzazione
- **Capo divisione** (`capo-divisione-nutrizione`, Opus): cura curriculum e copertura, coordina, scrive le pagine di sintesi, decide cosa cambia nell'app.
- **Ricercatori** (`ricercatore-nutrizione`, Sonnet): uno o due argomenti a testa, schede scritte dalle fonti primarie con citazione testuale.
- **Verificatori** (`verificatore-nutrizione`, Opus): riaprono la fonte e controllano numeri, unità, popolazione. Solo loro promuovono una scheda a "verificata".
- **Script** (`scripts/kb/`): controlli meccanici senza modello (formato, numeri presenti nella citazione, doppioni, esistenza di PMID e DOI).

## Stato
Vedi la voce più recente di `changelog.md`. Lo stato vero della copertura è nel database: `node scripts/kb/kb.mjs coverage`.

## Conoscenza precedente collegata
- `../nutrizione-spesa.md`: banche dati di composizione degli alimenti (CoFID, USDA, Open Food Facts, CREA).
- `../divisione-social/43-fonti-nutrizione-ricette.md` e `59-qualita-consigli-griglia.md`: fonti divulgative e griglia per giudicare i consigli dei creator.
- `../creator.md`: creator di nutrizione scelti e da evitare.
