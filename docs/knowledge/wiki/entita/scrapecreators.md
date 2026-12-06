---
tipo: entita
aggiornato: 2026-12-06
fonti: [raw/divisione-social/03-api-commerciali.md, raw/divisione-social/10-verifica-incrociata.md, raw/divisione-social/19-crediti-gratuiti.md, raw/divisione-social/27-censimento-connettori-mcp.md, raw/divisione-social/41-sottotitoli-nativi.md, raw/divisione-social/60-proposta-watchlist.md, raw/ricerche-2026-12/social-instagram-tiktok.md]
stato: da-verificare
---

# ScrapeCreators

## In breve
- ScrapeCreators è un'API a crediti che legge profili, post e trascrizioni di TikTok e Instagram. È la **riserva** della ricerca, non la prima scelta.
- Crediti gratuiti: **100 una tantum** all'iscrizione, che non scadono (la fonte più concorde). Il "5.000 al mese" dei documenti vale solo per un prodotto specifico, senza riporto.
- Pacchetto a pagamento: **47 $ per 25.000 crediti**, senza scadenza. Al nostro ritmo dura anni, ma il costo per endpoint non è ancora verificato.
- Non è in uso. Per attivarla serve una chiave API (`x-api-key`) da salvare nell'ambiente, mai nel repo.
- La documentazione ufficiale (`docs.scrapecreators.com`) non si è aperta dalla sessione: le cifre vengono da fonti terze e dal sito di vendita.

## Dati chiave

| Dato | Valore | [V]/[NV] | Data |
|---|---|---|---|
| Crediti gratuiti iniziali | 100 una tantum, non scadono | V (pagina ufficiale citata da 03 e 19; terze concordi) | 2026-12-04 |
| Crediti gratuiti, valori alternativi | 50 (una fonte), 1.000 (variante della home), 10.000 (blog terzo: scartato) | NV, conflitto | 2026-12-04 |
| Bonus della pagina prezzi | 100 per passaparola, 100 per stella GitHub, 1.000 per recensione G2: non sono crediti base | V (pagina letta da 10) | 2026-12-04 |
| Piano mensile gratuito | 5.000 crediti al mese, solo per l'API Web Scraper, senza riporto (documenti) | NV; 10 lo considera smentito | 2026-12-04 |
| Pacchetto a pagamento | 47 $ per 25.000 crediti, senza scadenza (circa 1,88 $ ogni 1.000) | V (pagina prezzi, da 10) | 2026-12-04 |
| Trascrizione TikTok | 1 credito; +10 crediti se serve il fallback AI (video sotto 2 minuti) | NV (blog e pagina video) | 2026-12-04 |
| Endpoint profilo | 10 crediti (fonte terza) | NV | 2026-12-04 |
| Endpoint post Instagram | costo non verificato | NV | 2026-12-04 |
| Endpoint trascrizione TikTok | `GET /v1/tiktok/video/transcript` con `url`, `language`, header `x-api-key` | NV (pagina del venditore) | 2026-12-04 |
| Bonus fino a | 1.200 crediti (venditore) oppure 7.000 (aggregatore) | NV, conflitto | 2026-12-04 |
| ScrapeCreators via Composio (MCP) | 1 credito per scrape live, 0 da cache | NV | 2026-12-04 |

## Per noi
- Non è nel flusso attuale. Serve solo come riserva se Apify non dà il video di un creator o se TranscriptFetch e Supadata non bastano per le trascrizioni.
- Il primo passo previsto è un test di 10–20 post: verificare se i crediti sono davvero una tantum, quanto costa l'endpoint trascrizione e se il campo video dei post Instagram c'è.
- Il pacchetto a 47 $ non scade, quindi non c'è fretta: va comunque chiesto all'utente prima di acquistare.
- Per la pipeline: la trascrizione di TikTok via ScrapeCreators richiede di salvare la chiave nell'ambiente, mai nel codice.
- Da [41](../fonti/41-sottotitoli-nativi.md): ScrapeCreators non dà sottotitoli nativi "gratis": il testo è una trascrizione, e la distinzione con i sottotitoli nativi va verificata sulla risposta.

## Contraddizioni e dubbi
- **Crediti gratuiti:** 100 (la maggioranza), 50 (una fonte), 1.000 (una variante della home). Il dossier 10 chiude su "100 una tantum", ma senza fonte primaria.
- **Piano mensile 5.000:** il dossier 19 lo riporta come fonte terza non verificata; il 10 dice che la documentazione lo elenca per l'API Web Scraper, ma lo considera smentito per il nostro uso. Da chiarire sulla pagina prezzi.
- **Bonus:** 1.200 crediti (venditore) contro 7.000 (aggregatore) (03).
- **Costo per endpoint:** la trascrizione TikTok è 1 credito, ma con fallback AI diventa 11 crediti (10 e 19). Il costo per i post Instagram non è stato letto.
- **Documentazione ufficiale:** `docs.scrapecreators.com` e `scrapecreators.com` non si aprivano dalla sessione. Restano solo le pagine di vendita.

## Collegamenti
- Pagine wiki: [Crediti gratuiti](../concetti/crediti-gratuiti.md), [Apify](apify.md), [Supadata](supadata.md), [TranscriptFetch](transcriptfetch.md), [MCP server](mcp-server.md), [Instagram](instagram.md), [TikTok](tiktok.md), [Sottotitoli nativi](../concetti/sottotitoli-nativi.md)
- Analisi e operativi: [strategia-social](../analisi/strategia-social.md), [costi](../costi.md), [fonti da monitorare](../fonti-da-monitorare.md)
- Sintesi delle fonti: [03 API commerciali](../fonti/03-api-commerciali.md), [10 verifica incrociata](../fonti/10-verifica-incrociata.md), [19 crediti gratuiti](../fonti/19-crediti-gratuiti.md), [27 censimento connettori](../fonti/27-censimento-connettori-mcp.md), [41 sottotitoli nativi](../fonti/41-sottotitoli-nativi.md)
- Raw: [raw/divisione-social/03-api-commerciali.md](../../raw/divisione-social/03-api-commerciali.md), [raw/divisione-social/10-verifica-incrociata.md](../../raw/divisione-social/10-verifica-incrociata.md), [raw/divisione-social/19-crediti-gratuiti.md](../../raw/divisione-social/19-crediti-gratuiti.md)
