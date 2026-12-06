---
tipo: entita
aggiornato: 2026-12-06
fonti: [raw/divisione-social/01-mcp-claude.md, raw/divisione-social/03-api-commerciali.md, raw/divisione-social/10-verifica-incrociata.md, raw/divisione-social/19-crediti-gratuiti.md, raw/divisione-social/27-censimento-connettori-mcp.md, raw/divisione-social/60-proposta-watchlist.md, raw/ricerche-2026-12/social-instagram-tiktok.md]
stato: da-verificare
---

# Supadata

## In breve
- Supadata è un servizio che restituisce **trascrizioni** di video YouTube, TikTok e Instagram. Non dà il file video né l'URL del video.
- Piano Free: circa **100 crediti al mese**, senza carta e senza scadenza del piano. Non si accumulano. Non è chiaro se l'unità sia una "richiesta" o un "credito".
- Trascrizione già esistente nel video: **1 credito**. Trascrizione generata dall'AI (video senza sottotitoli): **2 crediti al minuto**.
- È la **riserva per le trascrizioni**, dopo TranscriptFetch e prima di ScrapeCreators (classifica in [strategia-social](../analisi/strategia-social.md), strada 6).
- Non in uso. Serve una chiave API (errore 401 se mancante, non valida o scaduta).

## Dati chiave

| Dato | Valore | [V]/[NV] | Data |
|---|---|---|---|
| Piano Free | 100 crediti al mese, senza carta, senza scadenza del piano | V per il numero, NV per l'unità (fonti 03, 10, 19) | 2026-12-04 |
| Piano Free, alternativa | 25 crediti (una fonte) | NV | 2026-12-04 |
| Trascrizione nativa | 1 credito | V (README ufficiale letto in ondata 6) | 2026-12-04 |
| Trascrizione generata con AI | 2 crediti al minuto | V | 2026-12-04 |
| Risposta 206 (nessun testo) | addebitato 1 credito anche senza testo (dossier 19); la fonte 03 non dice nulla | V per 19, da verificare | 2026-12-04 |
| Limite di velocità | 1 richiesta al secondo; i crediti non si riportano | V (dossier 10) | 2026-12-04 |
| Piani a pagamento | circa 5 $ al mese per circa 300 crediti (cifra non completa nella fonte) | NV | 2026-12-04 |
| Endpoint | `GET /v1/transcript` con `mode=native` | V (README su GitHub) | 2026-12-04 |
| Errori | 401 chiave mancante, non valida o scaduta; 206 trascrizione non trovata | V | 2026-12-04 |
| Supadata MCP (ufficiale) | trascrizione di YouTube, TikTok, Instagram; 1–2 crediti per trascrizione | V per l'MCP, NV per il piano Free | 2026-12-04 |
| Skill Claude Code (`vm0-ai/vm0-skills`) | 1 credito se esistente, 2 al minuto se generata | NV (listing) | 2026-12-03 |

## Per noi
- Per le trascrizioni dei reel Instagram e dei video TikTok, Supadata serve solo se Whisper su Workers AI non basta. Workers AI resta a 0 € fino a circa 214 min al giorno ([workers-ai](workers-ai.md), [costi](../costi.md)).
- Supadata **non dà il video**: per i file serve Apify o il PC Windows. Il dossier 19 conclude che nessuna combinazione gratuita copre 300 video con trascrizione completa al mese.
- Il piano Free è sufficiente per un test di 20 trascrizioni con i sottotitoli nativi di TikTok. Prima di contarlo nel budget, va chiarita l'unità dei crediti sulla pagina prezzi ufficiale.
- Gestire il codice 206 come errore senza testo, e conteggiarlo come credito speso.

## Contraddizioni e dubbi
- **Unità dei crediti:** "100 crediti" (dossier 10 e 03), "100 richieste o crediti (unità non chiara)" (dossier 19), "100 (oppure 25)" (ricerca del 3–4 dicembre). Pagina ufficiale `supadata.ai/pricing` non letta.
- **Addebito su 206:** il dossier 19 dice che un 206 costa 1 credito; il dossier 03 non lo dice. Da provare.
- **Piano a pagamento:** da 5 $ al mese per circa 300 crediti (10), ma la fonte si ferma a "forse". Da controllare.
- **Documentazione:** `docs.supadata.ai` non si risolve dalla sessione: i dati vengono da README e snippet.

## Collegamenti
- Pagine wiki: [Crediti gratuiti](../concetti/crediti-gratuiti.md), [Apify](apify.md), [ScrapeCreators](scrapecreators.md), [TranscriptFetch](transcriptfetch.md), [MCP server](mcp-server.md), [Workers AI](workers-ai.md), [Trascrizione video](../concetti/trascrizione-video.md), [Sottotitoli nativi](../concetti/sottotitoli-nativi.md), [YouTube](youtube.md), [Instagram](instagram.md), [TikTok](tiktok.md)
- Analisi e operativi: [strategia-social](../analisi/strategia-social.md), [costi](../costi.md), [fonti da monitorare](../fonti-da-monitorare.md)
- Sintesi delle fonti: [03 API commerciali](../fonti/03-api-commerciali.md), [10 verifica incrociata](../fonti/10-verifica-incrociata.md), [19 crediti gratuiti](../fonti/19-crediti-gratuiti.md), [27 censimento connettori](../fonti/27-censimento-connettori-mcp.md)
- Raw: [raw/divisione-social/19-crediti-gratuiti.md](../../raw/divisione-social/19-crediti-gratuiti.md), [raw/divisione-social/10-verifica-incrociata.md](../../raw/divisione-social/10-verifica-incrociata.md), [raw/divisione-social/27-censimento-connettori-mcp.md](../../raw/divisione-social/27-censimento-connettori-mcp.md)
