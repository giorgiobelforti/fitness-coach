---
tipo: entita
aggiornato: 2026-12-06
fonti: [raw/divisione-social/25-windsor-ai-e-mcp-trascrizioni.md, raw/divisione-social/26-alternative-windsor.md, raw/divisione-social/40-nocode-moduli-pubblici.md, raw/divisione-social/55-profilo-dedicato-guida.md, raw/divisione-social/60-proposta-watchlist.md, raw/divisione-social/61-revisione-brief-v3.md, raw/divisione-social/63-revisione-brief-v4.md, raw/divisione-social/64-verifica-brief-v5.md]
stato: da-verificare
---

# Windsor.ai

## In breve
- Windsor.ai è una piattaforma di integrazione di dati per il marketing. Ha un connettore "Instagram Public" che legge **profili pubblici** di Business o Creator tramite la Business Discovery di Meta, con un'app già approvata da Meta.
- Dà follower, bio, numero di post, didascalie, like, commenti, tipo di media e data. **Non dà video, visualizzazioni né trascrizioni**: non sostituisce Apify.
- Piano Free: 1 fonte, 1 utente, 30 giorni di storico, senza carta. È un test da fare con un solo profilo.
- Nella strategia v5 Windsor è la **seconda scelta** dopo Make, per le didascalie. Non è ancora stato provato.
- Le pagine ufficiali di Windsor non si sono aperte dalla sessione: i dati vengono da snippet.

## Dati chiave

| Dato | Valore | [V]/[NV] | Data |
|---|---|---|---|
| Piano Free | 1 fonte, 1 utente, 1 account, 30 giorni di storico, senza carta | V (snippet concordi); pagina non aperta | 2026-12-04 |
| Piano Free, fonti | una fonte terza dice 3 fonti (scartato) | NV | 2026-12-04 |
| Piani a pagamento | 19 $ al mese (annuale), 23 $ mensile; 3 fonti e 75 account; 99 $ per 7 fonti | NV | 2026-12-04 |
| Due profili gratuiti | richiedono il piano Basic a 19 $ al mese | NV (fonte 40) | 2026-12-04 |
| Trial | 30 giorni con fino a 10 fonti e 15 account | NV | 2026-12-04 |
| Campi Instagram Public | follower, bio, numero di post; per post: didascalia, like, commenti, tipo, data, permalink | NV (snippet) | 2026-12-04 |
| Video, views, trascrizioni | non disponibili | V | 2026-12-04 |
| TikTok Public | non trovato (solo TikTok Ads e Organic con login del proprio account) | V | 2026-12-04 |
| API con chiave, piano Free | non trovata: senza API il Worker non può chiamare Windsor | NV | 2026-12-04 |
| Cache dei dati | cancellata circa 3 settimane dopo l'ultimo uso | V (snippet dei termini) | 2026-12-04 |
| Recensioni | G2 circa 4,4 su 5 (88 recensioni); Trustpilot circa 3,5 su 5; SaaSWorthy 1,6 su 5 (14 voti) | NV (istantanee) | 2026-12-04 |
| Limite "100 richieste ogni 60 s" | è del connettore Microsoft Power Platform, non di Windsor | V | 2026-12-04 |
| Business Discovery, `media_url` | omesso per i video di terzi dal 30/07/2026 o dal 5/10/2026 (date in conflitto) | NV, conflitto | 2026-12-04 |

## Per noi
- Windsor Free è un **test parallelo**, non la base. Un profilo Creator dedicato, 2–3 creator solo Instagram, controllo settimanale, costo 0 €.
- Il profilo dedicato va creato a mano dall'utente, mai con script (vedi [profilo-dedicato](../concetti/profilo-dedicato.md)). Il profilo principale resta fuori.
- Per il Worker Windsor non è utile finché non c'è un'API gratuita. Senza API resta solo l'uso manuale tramite Claude. Per questo la strategia v5 preferisce **Make**, che ha un webhook verso il Worker ([make](make.md)).
- Il limite del piano Free (un solo profilo di terzo) basta solo per prova, non per l'app.
- Non usare Windsor per i video: resta Apify o il PC Windows.

## Contraddizioni e dubbi
- **Piano Free, conteggio:** una fonte dice 1 fonte, un'altra dice 3 (scartata). Dossier 40 e 55 dicono che un profilo di terzo potrebbe contare come fonte separata: non chiaro. La 64 chiede di chiarirlo prima di fidarsi del piano gratuito.
- **Due profili:** 40 dice che servono due profili (quindi Basic, 19 $); 26 dice 1 account nel Free. Da verificare.
- **API gratuita:** la 61 lo dice "non trovata"; non è stato verificato che non esista. Dossier 25 dice che l'accesso API sul Free non è verificato.
- **Business Discovery:** la data di omissione di `media_url` è in conflitto (30/07/2026 o 5/10/2026). Il dossier 25 dice che la Business Discovery non è stata riverificata.
- **Pagine non aperte:** tutti i dati Windsor sono da snippet.

## Collegamenti
- Pagine wiki: [Make](make.md), [Apify](apify.md), [TranscriptFetch](transcriptfetch.md), [MCP server](mcp-server.md), [Instagram](instagram.md), [TikTok](tiktok.md), [YouTube](youtube.md), [Business Discovery](../concetti/business-discovery.md), [Profilo dedicato](../concetti/profilo-dedicato.md), [Trascrizione video](../concetti/trascrizione-video.md), [Termini e rischi legali](../concetti/termini-e-rischi-legali.md), [Crediti gratuiti](../concetti/crediti-gratuiti.md)
- Analisi e operativi: [strategia-social](../analisi/strategia-social.md), [costi](../costi.md), [fonti da monitorare](../fonti-da-monitorare.md)
- Sintesi delle fonti: [25 Windsor e MCP trascrizioni](../fonti/25-windsor-ai-e-mcp-trascrizioni.md), [26 alternative a Windsor](../fonti/26-alternative-windsor.md), [40 moduli no-code](../fonti/40-nocode-moduli-pubblici.md), [55 profilo dedicato](../fonti/55-profilo-dedicato-guida.md), [61 revisione v3](../fonti/61-revisione-brief-v3.md), [64 verifica v5](../fonti/64-verifica-brief-v5.md)
- Raw: [raw/divisione-social/25-windsor-ai-e-mcp-trascrizioni.md](../../raw/divisione-social/25-windsor-ai-e-mcp-trascrizioni.md), [raw/divisione-social/26-alternative-windsor.md](../../raw/divisione-social/26-alternative-windsor.md), [raw/divisione-social/40-nocode-moduli-pubblici.md](../../raw/divisione-social/40-nocode-moduli-pubblici.md)
