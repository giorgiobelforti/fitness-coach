---
tipo: entita
aggiornato: 2026-12-06
fonti: [raw/divisione-social/10-verifica-incrociata.md, raw/divisione-social/26-alternative-windsor.md, raw/divisione-social/40-nocode-moduli-pubblici.md, raw/divisione-social/55-profilo-dedicato-guida.md, raw/divisione-social/60-proposta-watchlist.md, raw/divisione-social/61-revisione-brief-v3.md, raw/divisione-social/63-revisione-brief-v4.md, raw/divisione-social/64-verifica-brief-v5.md]
stato: da-verificare
---

# Make

## In breve
- Make (ex Integromat) è una piattaforma per automazioni a scenari. Il modulo che ci interessa è **"Watch public user posts"**, nell'app "Instagram for Business (Facebook login)": legge i post pubblici di un account Business o Creator tramite Business Discovery.
- Piano Free: **1.000 crediti al mese**, **2 scenari attivi**, intervallo minimo di **15 minuti**, storico dei log di circa 7 giorni. Dati di fonti terze concordi; make.com non si è aperto.
- Dà didascalie, permalink e metadati. **Non dà i video**. Il campo `caption` nell'output non è ancora stato provato.
- Nella strategia v5 è la **scelta preferita per le didascalie** (non per i video), perché ha un webhook verso il Worker. Il test è previsto con un profilo Creator dedicato.
- Costo atteso 0 €. Va chiesto all'utente di creare il profilo dedicato e la Pagina Facebook: la decisione spetta a lui.

## Dati chiave

| Dato | Valore | [V]/[NV] | Data |
|---|---|---|---|
| Piano Free, crediti | 1.000 al mese | NV (concordante in più snippet; "confermato" da un blog terzo nel dossier 10; "non nei dossier" nel dossier 60) | 2026-12-04 |
| Piano Free, scenari attivi | 2 | NV (fonte G2) | 2026-12-04 |
| Intervallo minimo di pianificazione | 15 minuti | NV (fonti discordanti sulla precisione) | 2026-12-04 |
| Storico dei log | circa 7 giorni | NV (fonte G2) | 2026-12-04 |
| Modulo "Watch public user posts" | nome confermato nell'app "Instagram for Business (Facebook login)" | V (nome); NV (output) | 2026-12-04 |
| Output del modulo | caption, permalink, `media_type`, `timestamp`: da controllare | NV | 2026-12-04 |
| Meccanismo del trigger | polling probabile; community segnala trigger che non scattano, errori `Invalid user id (110)`, carousel con "Data Error" | NV | 2026-12-04 |
| Piani a pagamento | da circa 9–12 $ al mese (fonti discordanti) | NV | 2026-12-04 |
| Limite `media_url` Business Discovery | omesso per alcuni video; usare `permalink` come riserva | V (snippet Meta); data in conflitto | 2026-12-04 |
| Accesso a Business Discovery | solo account Business o Creator pubblici, collegati a una Pagina Facebook | V (snippet) | 2026-12-04 |

## Per noi
- Make è la prima scelta per il **feed di didascalie** dei creator: un nuovo post arriva al Worker via webhook, poi il Worker chiede il video ad Apify, se serve.
- Ricetta di test: account Creator dedicato, Pagina Facebook con nome di progetto, un creator pubblico, un solo scenario attivo, intervallo di 15 minuti, controllo dei campi (`caption`, `permalink`, `timestamp`, `media_type`).
- Il limite di 2 scenari e 15 minuti basta per 1–2 creator, non per tutta la lista dei circa 13 creator attivi.
- Il rischio principale è il blocco dell'account dedicato. Se succede, non se ne crea un secondo: si usa il ricorso di Instagram e si aspetta ([profilo-dedicato](../concetti/profilo-dedicato.md)).
- Il collegamento passa da un profilo dedicato, mai dall'account principale dell'utente. La Pagina Facebook richiede un profilo Facebook personale come amministratore: è una decisione esplicita dell'utente (dossier 63).
- Alternative se Make non regge: n8n self-host (richiede App Review per account altrui), Windsor Free ([windsor-ai](windsor-ai.md)).

## Contraddizioni e dubbi
- **Crediti gratuiti:** il dossier 10 dice 1.000 al mese con "fiducia alta", ma da blog di terzi; il dossier 60 dice "non nei dossier" e NV. Da chiudere sulla pagina ufficiale make.com, non raggiunta.
- **Intervallo:** 15 minuti (più fonti) contro quello indicato come preciso nel dossier 10. Da verificare nella prova.
- **Output del modulo:** i campi reali non sono noti. Il dossier 55 li elenca come da controllare.
- **Data di omissione `media_url`:** 30 luglio 2026 (dossier 40, 55) oppure 5 ottobre 2026 (approfondimento del 40). Da chiudere sul changelog Meta.
- **Webhook verso il Worker:** la strategia v5 lo dà come vantaggio di Make, ma nelle fonti non è stata verificata la documentazione.
- **Piano Free:** le fonti discordano anche sulla durata dello storico (7 giorni da G2, non confermato).

## Collegamenti
- Pagine wiki: [Windsor AI](windsor-ai.md), [Apify](apify.md), [MCP server](mcp-server.md), [Instagram](instagram.md), [Facebook e Threads](facebook-threads.md), [Business Discovery](../concetti/business-discovery.md), [Profilo dedicato](../concetti/profilo-dedicato.md), [Termini e rischi legali](../concetti/termini-e-rischi-legali.md), [Crediti gratuiti](../concetti/crediti-gratuiti.md)
- Analisi e operativi: [strategia-social](../analisi/strategia-social.md), [costi](../costi.md), [fonti da monitorare](../fonti-da-monitorare.md)
- Sintesi delle fonti: [26 alternative a Windsor](../fonti/26-alternative-windsor.md), [40 moduli no-code](../fonti/40-nocode-moduli-pubblici.md), [55 profilo dedicato](../fonti/55-profilo-dedicato-guida.md), [60 proposta watchlist](../fonti/60-proposta-watchlist.md), [61 revisione v3](../fonti/61-revisione-brief-v3.md), [63 revisione v4](../fonti/63-revisione-brief-v4.md), [64 verifica v5](../fonti/64-verifica-brief-v5.md)
- Raw: [raw/divisione-social/40-nocode-moduli-pubblici.md](../../raw/divisione-social/40-nocode-moduli-pubblici.md), [raw/divisione-social/55-profilo-dedicato-guida.md](../../raw/divisione-social/55-profilo-dedicato-guida.md), [raw/divisione-social/10-verifica-incrociata.md](../../raw/divisione-social/10-verifica-incrociata.md)
