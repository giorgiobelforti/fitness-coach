---
tipo: analisi
aggiornato: 2026-12-06
fonti: [raw/divisione-social/65-piano-test-utente.md, raw/divisione-social/58-gemini-a-pagamento-guida.md, raw/divisione-social/61-revisione-brief-v3.md, raw/divisione-social/62-via-del-consenso.md, raw/divisione-social/63-revisione-brief-v4.md, raw/divisione-social/64-verifica-brief-v5.md]
stato: attuale
---

# Piano di test per l'utente (aggiornato al 2026-12-06)

Dal dossier [65](../fonti/65-piano-test-utente.md), aggiornato con la **decisione del 2026-12-06**: l'utente attiva Gemini API a pagamento (opzione a della Fase 1). Nessun test richiede l'account Instagram o TikTok principale.

## In breve
- La Fase 1 ha un passo già chiuso (Gemini) e due aperti (token Apify, permessi per le prove dal vivo).
- La Fase 2 (PC Windows) è facoltativa. La Fase 3 (Make) è bloccata dalla decisione sul profilo amministratore della Pagina Facebook.
- La Fase 4 parte da sola quando la Fase 1 è completa. Misura la sovrapposizione reel↔Short e il costo reale.
- Costo atteso: Gemini a pagamento ≈2–3 $/mese (log) oppure ≈3,3 $ base (dossier 58). Apify resta nel credito Free.

## Stato delle fasi

| Fase | Cosa | Tempo | Stato | Note |
|---|---|---|---|---|
| 1.1 | Token Apify: account gratuito, senza carta. Token nelle impostazioni dell'app | 10 min | **da fare** (utente) | Mai in chat o nel repo. Alla prima run: controllare `videoUrl`, `videoMeta.subtitleLinks` e il costo reale di Clockworks [64 D] |
| 1.2 | Decisione su Gemini | 5 min | **fatta il 2026-12-06**: opzione (a), fatturazione attiva | Prepagamento minimo da verificare (5 o 10 $). Cap di progetto a 5 $. Contatore nel Worker. La chiave API solo nel Worker come segreto [58] |
| 1.3 | Permessi per le prove dal vivo: Worker di prova temporaneo, oppure host nella rete dell'ambiente | 5 min | **da fare** (utente) | Scelta tra le due vie in [09]. Host elencati da 65: instagram, tiktok, youtube, apify, ai.google.dev, developers.facebook.com, make.com, windsor.ai, skool.com |
| 2 | PC Windows: installare yt-dlp e lanciare `--list-impersonate-targets`. Provare su 3 video pubblici (1 reel IG, 2 TikTok di Squat University) | 45 min | **facoltativa, da decidere** | Mandare solo l'esito (ok o 403/429), mai i contenuti. Prima del comando, leggere l'elenco dei target [63 n. 16] |
| 3 | Didascalie via Make su 1 creator (Adam Meakins, senza canale YouTube) | 1 ora | **bloccata**: decisione sul profilo amministratore della Pagina | Il dossier 65 indica il profilo personale. CLAUDE.md vieta l'account principale. Serve un profilo separato [63 n. 8] |
| 4 | Misure dell'app: dedup reel↔Short, contatore Apify con tetto a 4 $, allarme sulle run vuote | 4 settimane | **automatica**, dopo la Fase 1 | Vedi [proposte per l'app](proposte-app.md), proposte 4, 5 e 8 |

## Cosa serve dall'utente
1. Token Apify (priorità 1): senza, il canale Instagram e TikTok è spento.
2. Scelta della via per le prove dal vivo (Worker di prova o host di rete).
3. PC Windows acceso o riattivabile, solo se si fa la Fase 2.
4. Decisione sul profilo amministratore della Pagina Facebook, solo se si fa la Fase 3. Non il profilo personale principale.
5. OK per la lettura manuale di Skool, facoltativo [33].

## Cosa non serve
- Account Instagram o TikTok principale (nemmeno nella Fase 3, dopo la correzione del dossier 65 [63 n. 8]).
- Password condivise con me o con altri agenti.
- Abbonamenti: con la fatturazione Gemini il costo è nel conto del progetto, non di un abbonamento.

## Costi attesi
| Voce | Stima | Fonte | [V]/[NV] |
|---|---|---|---|
| Gemini a pagamento, caso base | ≈3,3 $/mese (300 reel + 100 video YouTube) | 58 | [NV] stima |
| Gemini a pagamento, log del 2026-12-06 | ≈2–3 $/mese | log | [NV] |
| Gemini, caso peggiore | ≈7 $/mese | 58 | [NV] |
| Apify Free | 0 entro 5 $/mese; reel ≈2,30 $/1000 | 45, 63 n. 6 | [NV] prezzo |
| Clockworks (TikTok) | 0,90–3,00 $ per 300 video | 45 (via 63 n. 1) | [NV] |
| Workers AI Whisper | 0 entro ≈214 min/giorno | 57 (via 61) | [V] test dal vivo |

## Contraddizioni e dubbi
- **Profilo Facebook**: il dossier 65 (Fase 3) chiede di usare il profilo personale. CLAUDE.md vieta l'account principale. Vince CLAUDE.md [63 n. 8].
- **Costo Gemini**: 0–3 $ nel dossier 65, ≈2–3 $ nel log, ≈3,3 $ base nel dossier 58. Da misurare alla Fase 4.
- **Prepagamento minimo**: 5 $ o 10 $ (58). Da verificare su AI Studio.
- **Cap di progetto**: può essere superato da batch e sessioni lunghe [NV]. Da provare con 1 $ di cap.
- **Errore 400 dal Worker**: non è chiaro se la fatturazione lo risolva. Da provare con la chiave a pagamento [64 G].
- **Host di rete**: il dossier 65 e la strategia §5 elencano host diversi (la strategia aggiunge tikwm, graph.facebook.com, eur-lex, apify.com; il 65 aggiunge make, windsor, skool). Unificare prima di aprire la rete.
- **Target yt-dlp**: il comando del 65 usa `--impersonate chrome`, la strategia `chrome-146`. Il suffisso `macos-26` è per Mac [63 n. 13]. Usare sempre `--list-impersonate-targets`.
- **Clockworks**: il costo e il campo dei sottotitoli sono [NV]. La Fase 1.1 li verifica.

## Collegamenti
- Pagine wiki: [classifica strade](classifica-strade-accesso.md), [proposte per l'app](proposte-app.md), [strategia social](strategia-social.md), [costi](../costi.md), [roadmap](../roadmap.md), [creator](../creator.md)
- Concetti: [termini e rischi legali](../concetti/termini-e-rischi-legali.md), [opt-out TDM](../concetti/opt-out-tdm.md), [profilo dedicato](../concetti/profilo-dedicato.md), [business discovery](../concetti/business-discovery.md)
- Entità: [Apify](../entita/apify.md), [Gemini](../entita/gemini.md), [Workers AI](../entita/workers-ai.md), [Make](../entita/make.md), [Windsor.ai](../entita/windsor-ai.md), [Instagram](../entita/instagram.md), [TikTok](../entita/tiktok.md), [YouTube](../entita/youtube.md), [PC Windows](../entita/pc-windows.md), [yt-dlp](../entita/yt-dlp.md)
- Fonti wiki: [65](../fonti/65-piano-test-utente.md), [58](../fonti/58-gemini-a-pagamento-guida.md), [61](../fonti/61-revisione-brief-v3.md), [62](../fonti/62-via-del-consenso.md), [63](../fonti/63-revisione-brief-v4.md), [64](../fonti/64-verifica-brief-v5.md)
- Fonti grezze: [65](../../raw/divisione-social/65-piano-test-utente.md), [58](../../raw/divisione-social/58-gemini-a-pagamento-guida.md), [63](../../raw/divisione-social/63-revisione-brief-v4.md), [64](../../raw/divisione-social/64-verifica-brief-v5.md)
