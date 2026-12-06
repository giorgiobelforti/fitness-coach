---
tipo: entita
aggiornato: 2026-12-06
fonti: [raw/divisione-social/05-trascrizione-video.md, raw/divisione-social/31-youtube-accesso-gratuito.md, raw/divisione-social/47-alternative-gemini-video.md, raw/divisione-social/57-workers-ai-termini-limiti.md, raw/divisione-social/58-gemini-a-pagamento-guida.md, raw/divisione-social/63-revisione-brief-v4.md, raw/divisione-social/64-verifica-brief-v5.md, raw/ricerche-2026-12/social-instagram-tiktok.md]
stato: da-verificare
---

# Gemini (Google, API)

## In breve
- Gemini legge un video YouTube (o un mp4 caricato) in una sola chiamata: audio, fotogrammi e testo a schermo. È il motore di analisi video oggi in uso nel progetto.
- **Decisione del 2026-12-06:** l'utente ha attivato la fatturazione, cioè Gemini API **a pagamento**. Il free tier non viene più usato per l'app.
- Dal Worker Cloudflare Gemini risponde spesso `400 User location is not supported` da alcuni data center. Non è ancora chiaro se la fatturazione lo risolva.
- Il costo a pagamento è piccolo (stima 2–3 $ al mese), ma le cifre delle fonti non coincidono.

## Dati chiave

| Dato | Valore | Fonte | [V]/[NV] | Data |
|---|---|---|---|---|
| Decisione: fatturazione attivata dall'utente | Gemini a pagamento per l'app | [log](../log.md) | [V] decisione | 2026-12-06 |
| Free tier, limite osservato nel progetto | errore 429 `generate_content_free_tier_requests` a 20 richieste al giorno | [log](../log.md) | [V] osservato | 2026-12-06 |
| Free tier, video osservati prima del 429 | circa 40 video al giorno | [05](../fonti/05-trascrizione-video.md) | [V] osservato nel progetto | 2026-12-04 |
| Free tier, limite per modello (aneddoti) | 20/giorno per Flash 3.x; 1.500 per 2.5 Flash; 500 per Flash-Lite | [05](../fonti/05-trascrizione-video.md) | [NV] forum, in conflitto | 2026-12-04 |
| Free tier, video YouTube | fino a 8 ore di video al giorno | [31](../fonti/31-youtube-accesso-gratuito.md) | [V] snippet, [NV] doc | 2026-12-04 |
| Video per richiesta | fino a 10 (Gemini 2.5 e successivi) | [31](../fonti/31-youtube-accesso-gratuito.md) | [V] snippet | 2026-12-04 |
| Prezzo Flash-Lite a pagamento | input testo, immagine, video 0,25 $/M; audio 0,50 $/M; output 1,50 $/M | [58](../fonti/58-gemini-a-pagamento-guida.md) | [NV] snippet | 2026-12-04 |
| Costo mensile, 300 reel da 60 s + 100 video YouTube da 10 min | ≈3,3 $ (caso base), ≈7 $ (caso peggiore) | [58](../fonti/58-gemini-a-pagamento-guida.md) | [NV] stima | 2026-12-04 |
| Costo mensile, stessa ipotesi | ≈1,6 $ (fascia alta ≈3 $) | [05](../fonti/05-trascrizione-video.md) | [NV] stima, in conflitto | 2026-12-04 |
| Prepagamento minimo | 5 $ o 10 $ | [58](../fonti/58-gemini-a-pagamento-guida.md) | [NV] in conflitto | 2026-12-04 |
| Limite di spesa di sistema, Tier 1 | 250 $ al mese | [58](../fonti/58-gemini-a-pagamento-guida.md) | [NV] snippet | 2026-12-04 |
| Limite inline per richiesta | 100 MB (probabile) oppure 20 MB (valore vecchio) | [05](../fonti/05-trascrizione-video.md) | [NV] | 2026-12-04 |
| Soglia inline nel codice | invia fino a 18 MB (circa 24 MB in base64) | [05](../fonti/05-trascrizione-video.md) | [V] codice, come riportato | 2026-12-04 |
| Files API | 2 GB per file, conservati 48 ore (una fonte dice 5 GB: smentito) | [05](../fonti/05-trascrizione-video.md) | [NV] | 2026-12-04 |
| Token per video | 258 token al secondo (default, 05) oppure 70 token per fotogramma a risoluzione low (58) | [05](../fonti/05-trascrizione-video.md), [58](../fonti/58-gemini-a-pagamento-guida.md) | [NV] in conflitto | 2026-12-04 |
| Dismissione Gemini 2.5 Flash e Flash-Lite | 16 ottobre 2026 (05); 404 dal 9 luglio 2026 (63) | [05](../fonti/05-trascrizione-video.md), [63](../fonti/63-revisione-brief-v4.md) | [NV] in conflitto | 2026-12-04 |
| Cap del Worker sui video | `dailyCap` 40 video al giorno | `worker/src/libraryStore.ts` | [V] codice | 2026-12-06 |
| IVA per clienti italiani | 22% in via generale | [58](../fonti/58-gemini-a-pagamento-guida.md) | [NV] | 2026-12-04 |

## Per noi
- **Uso:** analisi video di trainer e nutrizionisti, cioè contenuti pubblici dei creator. Il consiglio estratto torna a Claude come testo.
- **Sul piano a pagamento** la regola "solo Paid Services" per SEE, Svizzera e Regno Unito è rispettata in linea di principio. La versione attuale dei termini (23/03/2026) però non è stata letta: va fatto prima di dare per chiuso il punto ([gemini-free-tier-ue](../concetti/gemini-free-tier-ue.md)).
- **Dati di salute dell'utente:** la strategia v5 li vieta al free tier e a Workers AI. Per il piano a pagamento non è ancora stato deciso; fino a una decisione esplicita restano sul telefono e sul Worker ([strategia](../analisi/strategia-social.md), sezione 0-ter).
- **Guardie di spesa** (dal dossier 58): un progetto Google dedicato, prepagamento di 5 $, tetto di spesa di 5 $ per progetto, contatore giornaliero nel Worker. La chiave API sta solo nel Worker come segreto, mai nel repo.
- **Riserva:** se Gemini risponde 429, 503 o 400 di località, il Worker passa a [Workers AI](workers-ai.md) (Whisper per il testo, `clef-omni` per il filtro video). Vedi [trascrizione-video](../concetti/trascrizione-video.md) e [filtro-didascalie](../concetti/filtro-didascalie.md).
- **Modello:** il Worker sceglie il Flash più recente disponibile (`chooseFlashModel`). Il log del 2026-12-06 cita `gemini-3.8-flash`, mentre i test nel repo usano `gemini-3.5-flash`: da controllare nel codice.

## Contraddizioni e dubbi
- **Costo mensile:** 1,6 $ (05) contro 3,3 $ (58). La pagina 58 dice che il file 05 sovrastimava di circa 4 volte, ma il totale del 05 è più basso, non più alto. Non si capisce quale calcolo sia giusto: va rifatto con i prezzi della pagina ufficiale.
- **Token video:** 258 al secondo (05) oppure 70 per fotogramma a risoluzione low (58). Il 258 è il numero di token di un'immagine, come dice 58.
- **Free tier:** 20 al giorno (log, 429 reale), 40 video (osservati, 05), 500 o 1.500 (forum). Il numero reale per il progetto è quello osservato nel log.
- **Località:** il 400 "User location is not supported" è segnalato in forum. Non è chiaro se con la fatturazione attiva sparisca (05, 63).
- **Limite inline:** 20 o 100 MB. Il codice manda fino a 18 MB: sicuro per entrambe le ipotesi, ma da abbassare a circa 14 MB o da passare alla Files API.
- **Dismissione dei 2.5:** date diverse da una fonte all'altra. Il Worker non si blocca perché usa il modello più recente.
- **Termini UE:** una FAQ di billing dice che il free tier è disponibile anche in SEE; i termini dicono il contrario. Non riletta.

## Collegamenti
- Pagine wiki: [Workers AI](workers-ai.md), [YouTube](youtube.md), [Apify](apify.md), [PC Windows](pc-windows.md), [Claude](claude.md)
- Concetti: [gemini-free-tier-ue](../concetti/gemini-free-tier-ue.md), [trascrizione-video](../concetti/trascrizione-video.md), [filtro-didascalie](../concetti/filtro-didascalie.md), [video-esercizi](../concetti/video-esercizi.md)
- Analisi e operativi: [strategia-social](../analisi/strategia-social.md), [costi](../costi.md), [log](../log.md)
- Fonti: [05](../fonti/05-trascrizione-video.md), [31](../fonti/31-youtube-accesso-gratuito.md), [47](../fonti/47-alternative-gemini-video.md), [57](../fonti/57-workers-ai-termini-limiti.md), [58](../fonti/58-gemini-a-pagamento-guida.md), [63](../fonti/63-revisione-brief-v4.md), [64](../fonti/64-verifica-brief-v5.md)
- Grezzi: [raw/divisione-social/05-trascrizione-video.md](../../raw/divisione-social/05-trascrizione-video.md), [raw/divisione-social/58-gemini-a-pagamento-guida.md](../../raw/divisione-social/58-gemini-a-pagamento-guida.md)
- Video e immagini generati (Omni Flash, Nano Banana 2.1, Decisions API): [Strategia video AI](../analisi/strategia-video-ai.md), [fonte Omni/Veo](../fonti/video-ai-google-omni-veo.md)
