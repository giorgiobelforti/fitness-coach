---
tipo: fonte
aggiornato: 2026-12-06
fonti: [raw/divisione-social/63-revisione-brief-v4.md]
stato: attuale
---

# Revisione del brief v4 (dossier 63)

## In breve
- Seconda revisione indipendente del brief v4 della Divisione Social (dossier 25–62). Il brief non è stato cambiato.
- Trovati 36 problemi: 12 di gravità alta, 20 media, 4 bassa.
- Temi alti: Gemini dal Worker (errore 400 per località), Workers AI e dati personali, costo TikTok e attori Apify sul piano Free, profilo Facebook personale per la Pagina, oEmbed per Facebook e Threads.
- Nessuna ricerca web. Controlli su `worker/src/creators.ts` e `costi.md`.
- Il seguito è in [64](64-verifica-brief-v5.md), che verifica il brief v5.

## Dati chiave
| Dato | Valore | [V]/[NV] | Data |
|---|---|---|---|
| Problemi trovati | 36 (12 alta, 20 media, 4 bassa) | [V] conteggio della fonte | 2026-12-04 |
| Gemini dal Worker | spesso `400 User location is not supported` da alcuni data center | [NV] | 2026-12-04 |
| Gemini 2.5 Flash | 404 dal 9/07/2026 (dato del dossier 10, date in conflitto) | [NV] | 2026 |
| Gemma 3 12B | ritirato il 30/05/2026 (dossier 57) | [NV] | 2026 |
| Prezzo reel Instagram | 2,30 $/1000 (snippet); altre fonti 1,00–2,70 $ | [NV] | 2026-12-04 |
| Flash-Lite, costo base | ≈3,3 $/mese (≈1,03 $ per 300 reel + ≈2,26 $ per 100 video da 10 min) | [NV] | 2026-12-04 |
| Flash-Lite, caso peggiore | ≈7 $/mese | [NV] | 2026-12-04 |
| Make Free | 1.000 crediti e 15 min, poi "2 scenari attivi" e storico 7 giorni | [NV] | 2026-12-04 |
| Media Transformations | richiede una zona (dominio), una sorgente con HEAD e `Content-Range` | [NV] | 2026-12-04 |
| Whisper su mp4 | prove da 12 MB e 31 MB: OK; limite del corpo 100 MB sul piano Free | [V] prova dal vivo (dossier 57) | 2026-12-04 |
| Inkling-2-small | richiede Workers Paid | [NV] | 2026-12-04 |

## Conclusioni e raccomandazioni della fonte
- Aggiornare il brief sui punti di gravità alta: 1, 2, 5, 7, 8, 11, 17, 20, 24, 26, 30, 36.
- Chiedere all'utente due decisioni: il profilo Facebook per la Pagina (n. 8) e la strada Gemini o Workers AI (nn. 1, 2, 20).
- Eseguire tre test prima di contare i costi: `lurkapi` e `mu0i` sul piano Free di Apify (n. 5); modello Gemini in uso (n. 4); API Windsor sul piano Free (n. 11).
- Il dossier 42 propone di leggere gli screenshot con Gemini: va escluso dal piano gratuito (n. 2).
- Il Comando Rapido va marcato "Media, non testato su iPhone" e il bot Telegram va aggiunto come riserva (n. 32).
- Il permesso dei creator va chiesto per la forma d'uso precisa, invio al fornitore AI incluso (n. 22).
- Il costo per post del Comando Rapido (≈0,003 $) non ha fonte: i dossier 37 e 42 danno ≈0,006 $ per reel.

## Già sistemato in v4 (non ripetere)
- Il "0 €" della tabella §2 vale solo con il free tier consentito.
- Piano B: massimo 5 video per esecuzione, 2 esecuzioni a settimana.
- §1.10: 21 voci, 13 attive, 11 con canale YouTube.
- Login di raccogli.py citato.

## Correzioni successive
- Il brief v5 è stato verificato nel dossier [64](64-verifica-brief-v5.md): 4 punti risolti, 15 parziali, 4 non risolti.

## Pagine wiki collegate
- [Gemini](../entita/gemini.md), [Workers AI](../entita/workers-ai.md), [Apify](../entita/apify.md), [Make](../entita/make.md), [Windsor.ai](../entita/windsor-ai.md)
- [Instagram](../entita/instagram.md), [TikTok](../entita/tiktok.md), [Facebook e Threads](../entita/facebook-threads.md)
- [Profilo dedicato](../concetti/profilo-dedicato.md), [Gemini free tier UE](../concetti/gemini-free-tier-ue.md), [Via del consenso](../concetti/via-del-consenso.md)
- [Strategia social](../analisi/strategia-social.md), [costi](../costi.md), [roadmap](../roadmap.md)

## Fonte grezza
[raw/divisione-social/63-revisione-brief-v4.md](../../raw/divisione-social/63-revisione-brief-v4.md)
