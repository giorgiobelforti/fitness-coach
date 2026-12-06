---
tipo: fonte
aggiornato: 2026-12-06
fonti: [raw/divisione-social/32-skool.md]
stato: da-verificare
---

# Skool come fonte di conoscenza dei coach

## In breve
- Skool è una piattaforma a pagamento prima di tutto. Le community gratuite esistono e spesso servono da vetrina verso quelle a pagamento.
- Non ci sono API pubbliche né webhook nativi. L'unica via ufficiale è Zapier, con piano a pagamento.
- Scaricare corsi a pagamento dietro login viola quasi certamente termini e copyright del creator: da escludere.
- La via lecita: un account Skool dedicato, iscrizione alle community gratuite, lettura personale senza download né automazioni.
- I domini skool.com e help.skool.com non sono stati raggiunti: le regole ufficiali non sono state lette.

## Dati chiave

| Dato | Valore | [V]/[NV] | Data |
|---|---|---|---|
| API pubblica Skool | Non esiste | [V] blog Skool e fonti concordi | 2026-12-04 |
| Webhook nativi | Non esistono | [V] blog Skool | 2026-12-04 |
| Integrazione Zapier | Solo con piano Pro del gruppo | [V] snippet | 2026-12-04 |
| Hosting video nativo | Mux, dal 2025, incluso per tutti i piani | [V] blog Mux, [NV] per il sito Skool | settembre 2025 |
| Prezzo piano Hobby del creator | Circa 9 $ al mese, commissione circa 10% + 0,30 $ | [NV] fonti terze | 2026-12-04 |
| Prezzo piano Pro del creator | Circa 99 $ al mese, commissione circa 2,9% + 0,30 $ | [NV] fonti terze | 2026-12-04 |
| Community gratuite per il membro | 0 € | [V] fonti concordi | 2026-12-04 |
| serpapps/skool-downloader | 3 download a settimana gratis; ultimo changelog 2.0.0 (2025-08-09) | [V] pagina progetto | 2026-12-04 |
| Apify Skool, prezzo | Da 0,97 $ a 10 $ per 1.000 risultati; Apify Free 5 $ al mese | [V] snippet vendor | 2026-12-04 |

## Per noi
- Non usare downloader, scraper o MCP con cookie sui corsi Skool.
- Creare un account Skool dedicato, con nome neutro, dopo OK dell'utente.
- Iscriversi alle community gratuite di trainer e nutrizionisti. Leggere e prendere appunti a mano, senza copiare trascrizioni integrali.
- Skool non entra nella pipeline. Se il creator pubblica già su YouTube o Instagram, si usa quel canale.
- Per un contenuto che serve davvero, chiedere al creator il permesso per un estratto o un export.

## Contraddizioni e dubbi
- Termini d'uso e policy spam (help.skool.com/article/179): lo scraping è citato come spam, ma il testo non è stato letto [NV].
- Trascrizioni o sottotitoli esportabili: non trovati. Un post della community dice che Skool non supporta l'upload MP4 diretto: dato possibilmente superato dall'hosting Mux [NV].
- Gli attori Apify dichiarano di leggere il JSON `__NEXT_DATA__`: è un'affermazione dei vendor [NV].
- Un audit ClawHub segnala l'attore cristiantala come esfiltrazione (confidenza 88-92%): segnale da scanner, non prova [NV].
- Piani del creator: prezzi da fonti terze, non dal sito ufficiale.

## Correzioni successive
Nessuna sezione di verifica o ondata successiva in questa fonte.

## Pagine wiki collegate
- [Skool](../entita/skool.md), [Apify](../entita/apify.md), [MCP server](../entita/mcp-server.md)
- [Termini e rischi legali](../concetti/termini-e-rischi-legali.md), [Profilo dedicato](../concetti/profilo-dedicato.md), [Via del consenso](../concetti/via-del-consenso.md)
- [Strategia social](../analisi/strategia-social.md), [Piano test utente](../analisi/piano-test-utente.md)
- [Costi](../costi.md)

## Fonte grezza
[raw/divisione-social/32-skool.md](../../raw/divisione-social/32-skool.md)
