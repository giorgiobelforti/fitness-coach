# Divisione Nutrizione – registro

Voci più recenti in alto. Qui vanno conteggi, decisioni e titoli delle fonti nuove; i contenuti della base stanno solo nel database.

## 2026-12-06 – Divisione creata

- **Metodo** definito in `00-metodo.md`: schede atomiche verificate + pagine wiki collegate (approccio "LLM Wiki" in forma ibrida), archivio unico su Cloudflare D1.
- **Strumenti**: schema `worker/migrations/kb/0001_init.sql`; `scripts/kb/kb.mjs` (lettura, scrittura, copertura, lint, esportazione) e `check-source.mjs` (esistenza di PMID/DOI e titolo). Provati su SQLite locale: inserimento, rifiuto di una scheda con un numero assente dalla citazione, rifiuto dei doppioni, ricerca con sinonimi italiani, verifica con controllo della fonte su PubMed e Crossref, pagina con numeri risolti, lint, esportazione.
- **Agenti**: `capo-divisione-nutrizione` (opus), `ricercatore-nutrizione` (sonnet), `verificatore-nutrizione` (opus).
- **Curriculum**: scheletro in `curriculum.md`, quattro aree nell'ordine di studio deciso dall'utente (basi e salute generale, sport, comportamento, clinica).
- **App**: calcoli deterministici di calorie e macro, controlli sul piano e profilo di salute in `src/nutrition/` (vedi `../roadmap.md`).
- **Rete**: aggiunti all'ambiente cloud gli host di PubMed, Europe PMC, Crossref, EFSA, OMS, CREA, SINU, ESPEN. PubMed e Crossref provati e funzionanti.
- **In sospeso**: il token Cloudflare non ha il permesso D1 (la creazione del database risponde "Authentication error"; l'elenco funziona). Finché l'utente non aggiunge **Account → D1 → Edit** al token, il database non esiste e la settimana di studio non può partire.
