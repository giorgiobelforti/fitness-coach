---
tipo: fonte
aggiornato: 2026-12-06
fonti: [raw/divisione-social/25-windsor-ai-e-mcp-trascrizioni.md]
stato: da-verificare
---

# Windsor.ai e MCP di trascrizione

## In breve
- **Windsor.ai** è una piattaforma di integrazione dati per il marketing. Ha un connettore Claude ("Windsor.ai for Social Media"). Il connettore "Instagram Public" legge profili pubblici di terzi via Business Discovery di Meta, con l'app Windsor già approvata da Meta.
- Dà follower, bio, didascalie, like e commenti. **Non dà video, visualizzazioni né trascrizioni.** Non sostituisce Apify.
- Il piano Free (1 fonte, 1 utente, 30 giorni di storico, senza carta) è da testare con un solo profilo, perché non è chiaro se un profilo di terzo conta come fonte separata.
- Non è stata trovata un'API gratuita per il Worker: senza, resta solo l'uso manuale via Claude.
- Le pagine Windsor non si aprivano: i dati vengono da snippet.

## Dati chiave

| Dato | Valore | [V]/[NV] | Data |
|---|---|---|---|
| Piano Free | 1 fonte, 1 utente, 30 giorni di storico, senza carta | V (snippet concordi), NV (pagina non aperta) | 2026-12-04 |
| Piano Free, fonti | un blog terzo dice 3 fonti (scartato) | NV | 2026-12-04 |
| Piani a pagamento | 19 $ al mese (annuale), 23 $ mensile; 3 fonti e 75 account; 99 $ per 7 fonti | NV | 2026-12-04 |
| Trial | 30 giorni: fino a 10 fonti e 15 account | NV | 2026-12-04 |
| Instagram Public, campi | follower, bio, n. post; per post: didascalia, like, commenti, tipo, data | NV (snippet) | 2026-12-04 |
| Video, views, trascrizioni | no | V | 2026-12-04 |
| TikTok Public | non trovato (solo TikTok Ads e Organic con login proprio) | V | 2026-12-04 |
| API Free con chiave | non trovata | NV | 2026-12-04 |
| Cache dei dati (termini) | cancellata circa 3 settimane dopo l'ultimo uso | V (snippet) | 2026-12-04 |
| Recensioni G2 | circa 4,4 su 5 (88 recensioni) | NV (istantanea) | 2026-12-04 |
| Recensioni Trustpilot | circa 3,5 su 5 | NV (istantanea) | 2026-12-04 |
| SaaSWorthy | 1,6 su 5 su 14 voti | NV | 2026-12-04 |
| Limite richieste "100 ogni 60 s" | è del connettore Microsoft Power Platform, non di Windsor | V | 2026-12-04 |

Altri MCP di trascrizione (dati NV): TranscriptFetch 50-100 crediti al mese; TranscriptMagic 1 credito per chiamata; youtube-transcript-mcp e kimtaeyoon83 leggono solo i sottotitoli YouTube e sono bloccati dal cloud. Il transcriptor-mcp (yt-dlp più Whisper) gira in locale.

## Conclusioni e raccomandazioni della fonte
1. Test di una settimana: Windsor Free con profilo Creator dedicato, su 2-3 creator solo Instagram. Costo 0 euro.
2. Non sostituire Apify con Windsor: Windsor non dà i video.
3. transcriptor-mcp sul PC Windows come strumento di sviluppo e riserva del piano B.
4. youtube-transcript-mcp non serve all'app: Gemini con URL YouTube copre già il caso.

## Correzioni successive
- **Approfondimento ondata 4 (2026-12-04):** il piano Free è concordante nei snippet ma la pagina non è stata aperta. Non trovato alcun accesso API nel piano Free. Il limite "100 chiamate ogni 60 s" è di Microsoft, non di Windsor. TikTok Public e YouTube Public non trovati. Il connettore Claude non è stato aperto. Il dato Business Discovery di Meta non è stato riverificato in questa ondata. Sintesi punto 4 e tabella corrette di conseguenza.

## Pagine wiki collegate
- [Windsor.ai](../entita/windsor-ai.md), [MCP server](../entita/mcp-server.md)
- [Apify](../entita/apify.md), [Gemini](../entita/gemini.md), [YouTube](../entita/youtube.md), [TranscriptFetch](../entita/transcriptfetch.md)
- [Instagram](../entita/instagram.md)
- [Business Discovery](../concetti/business-discovery.md), [Profilo dedicato](../concetti/profilo-dedicato.md), [Trascrizione video](../concetti/trascrizione-video.md)

## Fonte grezza
- [raw/divisione-social/25-windsor-ai-e-mcp-trascrizioni.md](../../raw/divisione-social/25-windsor-ai-e-mcp-trascrizioni.md)
