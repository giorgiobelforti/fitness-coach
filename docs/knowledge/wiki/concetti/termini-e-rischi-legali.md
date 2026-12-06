---
tipo: concetto
aggiornato: 2026-12-06
fonti: [raw/divisione-social/07-community-rischi.md, raw/divisione-social/57-workers-ai-termini-limiti.md, raw/divisione-social/58-gemini-a-pagamento-guida.md, raw/divisione-social/62-via-del-consenso.md, raw/divisione-social/63-revisione-brief-v4.md, raw/divisione-social/64-verifica-brief-v5.md]
stato: da-verificare
---

# Termini d'uso e rischi legali

## In breve
- Per un uso personale a basso volume il rischio principale è **contrattuale** (termini d'uso delle piattaforme), non penale. Non è un parere legale (07).
- Instagram, TikTok, Meta e YouTube vietano l'accesso automatico senza permesso. Per Instagram e Meta abbiamo solo il testo del 2019 o citazioni secondarie: le versioni attuali non sono state lette [NV].
- Il fornitore Apify si prende il rischio tecnico (blocchi, IP), non quello di conformità: quello resta nostro.
- **Gemini a pagamento** (decisione utente del 2026-12-06): con la fatturazione attiva il nostro uso ricade nei "Paid Services". Il free tier, invece, usa i dati per migliorare i prodotti e può essere letto da revisori umani.
- **Workers AI**: non addestra sui dati (riportato da 57 via strategia), ma il luogo di elaborazione in UE non è dichiarato. Va bene solo per contenuti pubblici dei creator, mai per dati di salute.

## Dati chiave

| Dato | Valore | Fonte | [V]/[NV] | Data |
|---|---|---|---|---|
| Instagram, divieto di raccolta automatica | Senza permesso espresso. Testo del 2019 confermato; testo attuale non letto | 07 | [V] 2019 / [NV] attuale | 2026-12-04 |
| TikTok, divieto di estrazione automatica | Senza approvazione scritta, secondo fonti secondarie | 07, 62 | [NV] | 2026-12-04 |
| Meta, Automated Data Collection Terms | Efficaci dal 7/10/2024; vietano scraper e bot senza permesso scritto. Meta non ha una clausola sul robots.txt | 07, 38 | [NV] testo primario non letto | 2026-12-04 |
| YouTube, termini consumer | Vietato accedere con robot o scraper, salvo eccezioni (motori che rispettano robots.txt, permesso scritto) | 07 | [V] snippet, versione UK del 17/03/2025; versione USA/IT [NV] | 2026-12-04 |
| YouTube API, conservazione | Titoli e descrizioni della Data API da aggiornare o cancellare entro 30 giorni | 07; strategia §0.5 | [NV] snippet | 2026-12-04 |
| Meta contro Bright Data | 23/01/2024: lo scraping senza login di dati pubblici non è coperto dai termini. Meta ritira la causa (febbraio 2024) | 07 | [V] | 2024-01-23 |
| hiQ contro LinkedIn | 9° Circuito, 2022: solo un'ingiunzione preliminare | 07 | [V] | 2022 |
| Skool | Nessuna API pubblica. La policy elenca scraping e automazione come spam. Termini non letti | 32, 33, 63 n. 33 | [V] policy in sintesi; [NV] termini | 2026-12-04 |
| Gemini free tier in UE e SEE/UK | Google usa i dati per migliorare i prodotti; revisori umani possono leggerli. Clausola "solo Paid Services" per SEE/CH/UK (versione archiviata 2025) | strategia §0.1; 05 | [V] versione archiviata; versione 2026 [NV] | 2026-12-04 |
| Gemini a pagamento | Decisione utente: fatturazione attiva. Prepagamento minimo 5 $ o 10 $ (da verificare) | log 2026-12-06; 58 | [NV] minimo | 2026-12-06 |
| Workers AI, dati e luogo | Non addestra sui dati. Luogo di elaborazione in UE non dichiarato. Richieste fino a 100 MB | 57 (riportato da strategia §0-ter); 63 n. 17 | [NV] letto solo in sintesi | 2026-12-04 |
| Art. 70 L. 633/1941, uso privato | L'art. 70 non disciplina l'uso privato; candidati gli artt. 71-sexies e seguenti | 62 | [NV] testo non letto | 2026-12-04 |
| AI Act, art. 53 | Obblighi dei fornitori di modelli GPAI, non dell'utente privato | 07, strategia §6 | [NV] testo non letto | 2026-12-04 |
| GDPR e scraping | Linee guida EDPB 2026: interesse legittimo caso per caso. Il blocco tecnico pesa nel test | 07 | [NV] fonte secondaria | 2026-12-04 |

## Per noi
- Restare sull'**uso personale a basso volume**. Se l'app diventa pubblica o commerciale, serve un legale (07 n. 8; strategia §6).
- Nessun uso dell'**account Instagram o TikTok principale** (CLAUDE.md). Niente estensioni Chrome o browser agentici sulla sessione dell'utente (63 n. 7; 37; 38).
- **Dati personali**: Workers AI e Gemini servono per i contenuti pubblici dei creator. I dati di salute dell'utente restano dove sono (telefono e Worker del coach), e non vanno a Workers AI né al free tier di Gemini (64, A e B; strategia §0-ter).
- Il permesso scritto del creator ([via del consenso](via-del-consenso.md)) riduce il rischio per i suoi contenuti, non per gli altri.
- Pratica già in uso: consigli distillati con fonte e link; file video cancellato dopo l'analisi; nessuna trascrizione integrale; rimozione su richiesta del creator (07, conclusioni 6–7).
- Rischi tecnici da tenere d'occhio: cambio di prezzo degli attori (tetto per run già in codice a 0,5 $, vedi [costi](../costi.md)); rotture silenziose (allarme sulle run vuote); link firmati che scadono; modelli Workers AI ritirati.
- Le regole operative sono in [opt-out TDM](opt-out-tdm.md).

## Contraddizioni e dubbi
- **Workers AI come via "lecita" per tutta l'app.** Lo dice la strategia (§0.1, §0.2). Il dossier 57 e le revisioni 63–64 (contraddizioni A e B, alta) dicono il contrario per i dati personali. Da chiarire con Cloudflare per iscritto.
- **Gemini "0 €".** La versione del brief v3 presentava il free tier come gratuito. La revisione 61 e il dossier 58 dicono che in Italia non è consentito per i contenuti. Ora la scelta è il pagamento.
- **Costo di Gemini a pagamento.** Il log del 2026-12-06 scrive ≈2–3 $/mese. Il dossier 58 calcola ≈3,3 $ nel caso base e ≈7 $ nel caso peggiore (300 reel + 100 video YouTube). Da allineare con la misura della Fase 4.
- **Art. 70 e uso privato.** 62 dice che l'art. 70 non copre l'uso privato. 07 e la strategia trattano il nostro caso come "critica o discussione", che non è chiara. Non risolto.
- **"Lecite" per RSS e didascalie.** È un giudizio legale non fatto (63 n. 5, 24). Va scritto come "condizionato al controllo TDM".
- **Termini di Instagram e TikTok del 2026**: non letti. Il rischio contrattuale è stimato su testi vecchi o secondari.
- **Skool**: la policy vieta l'automazione; il "solo lettura" richiede l'OK dell'utente e la lettura dei termini (63 n. 33).

## Collegamenti
- Pagine wiki: [opt-out TDM](opt-out-tdm.md), [via del consenso](via-del-consenso.md), [strategia social](../analisi/strategia-social.md), [classifica strade](../analisi/classifica-strade-accesso.md), [proposte per l'app](../analisi/proposte-app.md), [costi](../costi.md)
- Entità: [Gemini](../entita/gemini.md), [Workers AI](../entita/workers-ai.md), [Apify](../entita/apify.md), [Instagram](../entita/instagram.md), [TikTok](../entita/tiktok.md), [YouTube](../entita/youtube.md), [Skool](../entita/skool.md)
- Fonti wiki: [07](../fonti/07-community-rischi.md), [57](../fonti/57-workers-ai-termini-limiti.md), [58](../fonti/58-gemini-a-pagamento-guida.md), [62](../fonti/62-via-del-consenso.md), [63](../fonti/63-revisione-brief-v4.md), [64](../fonti/64-verifica-brief-v5.md)
- Fonti grezze: [07](../../raw/divisione-social/07-community-rischi.md), [57](../../raw/divisione-social/57-workers-ai-termini-limiti.md), [58](../../raw/divisione-social/58-gemini-a-pagamento-guida.md), [62](../../raw/divisione-social/62-via-del-consenso.md), [63](../../raw/divisione-social/63-revisione-brief-v4.md), [64](../../raw/divisione-social/64-verifica-brief-v5.md)
