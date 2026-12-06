# Divisione Nutrizione – registro

Voci più recenti in alto. Qui vanno conteggi, decisioni e titoli delle fonti nuove; i contenuti della base stanno solo nel database.

## 2026-12-06 – Divisione creata

- **Metodo** definito in `00-metodo.md`: schede atomiche verificate + pagine wiki collegate (approccio "LLM Wiki" in forma ibrida), archivio unico su Cloudflare D1.
- **Strumenti**: schema `worker/migrations/kb/0001_init.sql`; `scripts/kb/kb.mjs` (lettura, scrittura, copertura, lint, esportazione) e `check-source.mjs` (esistenza di PMID/DOI e titolo). Provati su SQLite locale: inserimento, rifiuto di una scheda con un numero assente dalla citazione, rifiuto dei doppioni, ricerca con sinonimi italiani, verifica con controllo della fonte su PubMed e Crossref, pagina con numeri risolti, lint, esportazione.
- **Agenti**: `capo-divisione-nutrizione` (opus), `ricercatore-nutrizione` (sonnet), `verificatore-nutrizione` (opus).
- **Curriculum**: `curriculum.md`, 4 aree, 87 moduli, 971 argomenti (basi e salute generale 319, sport 197, comportamento 120, clinica 335), nell'ordine di studio deciso dall'utente. Scritto dalla conoscenza dei percorsi di studio, non confrontato online con i piani reali. È più grande della stima iniziale (650–800): a 8 argomenti per sessione sono circa 121 sessioni (10 giorni a una ogni 2 ore); a 12 per sessione circa 81 (7 giorni). Si decide dopo il pilota.
- **Worker**: `worker/src/nutrition.ts` con gli strumenti `search_nutrition`, `get_nutrition_cards`, `get_nutrition_page` e le schede scelte per tag nella generazione del piano. Provato su SQLite locale; **non ancora in produzione**: si attiva solo quando esiste il binding D1 `KB`, e senza binding il coach funziona come prima.
- **App**: calcoli deterministici di calorie e macro, controlli sul piano e profilo di salute in `src/nutrition/` (vedi `../roadmap.md`).
- **Rete**: aggiunti all'ambiente cloud gli host di PubMed, Europe PMC, Crossref, EFSA, OMS, CREA, SINU, ESPEN. PubMed e Crossref provati e funzionanti.
- **In sospeso**: il token Cloudflare non ha il permesso D1 (la creazione del database risponde "Authentication error"; l'elenco funziona). Finché l'utente non aggiunge **Account → D1 → Edit** al token, il database non esiste e la settimana di studio non può partire.
