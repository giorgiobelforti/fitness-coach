---
tipo: entita
aggiornato: 2026-12-06
fonti: [raw/divisione-social/05-trascrizione-video.md, raw/divisione-social/16-cloudflare-browser-ai.md, raw/divisione-social/35-podcast-coach.md, raw/divisione-social/47-alternative-gemini-video.md, raw/divisione-social/49-workers-ai-video.md, raw/divisione-social/57-workers-ai-termini-limiti.md, raw/divisione-social/63-revisione-brief-v4.md, raw/divisione-social/64-verifica-brief-v5.md]
stato: attuale
---

# Workers AI (Cloudflare)

## In breve
- Modelli di IA che girano dentro Cloudflare, chiamati dal nostro Worker con un binding `AI`. Piano gratuito: **10.000 neuroni al giorno**, poi si paga a consumo.
- Usi scelti: **Whisper** per trascrivere l'audio (testo, segmenti e VTT), **clef-omni** per classificare un video, **clef-flash** per classificare una didascalia, **Gemma 4** per leggere un fotogramma.
- Prove dal vivo del 2026-12-04: Whisper accetta direttamente l'mp4 di un reel, in base64. Funziona.
- Cloudflare dichiara che non usa i dati dei clienti per addestrare i modelli, ma **il luogo di elaborazione in UE non è dichiarato**. Quindi niente dati di salute personali.
- I modelli spariscono: 18 modelli tolti il 30 maggio 2026, MeloTTS deprecato. Il Worker deve gestire l'errore e passare a una riserva.

## Dati chiave

| Dato | Valore | Fonte | [V]/[NV] | Data |
|---|---|---|---|---|
| Piano gratuito | 10.000 neuroni al giorno, reset alle 00:00 UTC; oltre, errore senza addebito | [57](../fonti/57-workers-ai-termini-limiti.md) | [V] | 2026-12-04 |
| Workers Paid | 5 $ al mese, poi 0,011 $ ogni 1.000 neuroni | [57](../fonti/57-workers-ai-termini-limiti.md), [16](../fonti/16-cloudflare-browser-ai.md) | [V] | 2026-12-04 |
| Limite di richieste, ASR (Whisper) | 720 al minuto | [57](../fonti/57-workers-ai-termini-limiti.md) | [V] | 2026-12-04 |
| Limite di richieste, generazione testo | 300 al minuto | [57](../fonti/57-workers-ai-termini-limiti.md) | [V] | 2026-12-04 |
| Workers Paid, per modello | 20 richieste al minuto | [57](../fonti/57-workers-ai-termini-limiti.md) | [V] | 2026-12-04 |
| Addestramento con dati del cliente | no | [57](../fonti/57-workers-ai-termini-limiti.md) | [V] dichiarazione | 2026-12-04 |
| Elaborazione in UE | non dichiarata | [57](../fonti/57-workers-ai-termini-limiti.md) | [V] assenza | 2026-12-04 |
| Whisper large-v3-turbo | 46,6–46,7 neuroni al minuto (≈0,000513 $/min); circa 214 min al giorno gratis | [05](../fonti/05-trascrizione-video.md), [57](../fonti/57-workers-ai-termini-limiti.md) | [V] prova dal vivo | 2026-12-04 |
| Whisper base | 41,14 neuroni al minuto | [35](../fonti/35-podcast-coach.md) | [V] snippet | 2026-12-04 |
| Whisper su mp4 | funziona in base64, anche da 31 MB | [63](../fonti/63-revisione-brief-v4.md), [64](../fonti/64-verifica-brief-v5.md) | [V] prova dal vivo | 2026-12-04 |
| Whisper, dimensione massima | non trovata; il 25 MB e il 100 MB citati sono di altri fornitori | [16](../fonti/16-cloudflare-browser-ai.md) | [NV] | 2026-12-04 |
| clef-omni | legge video (max 2, 16 MiB, 60 s, MP4 o WebM); 0,15 $/M token input; circa 0,0004 $ per clip da 7,5 s (2.375 token) | [49](../fonti/49-workers-ai-video.md) | [V] schema e prova | 2026-12-04 |
| clef-flash | solo testo (max 4 immagini), 0,038 $/M token; non accetta video | [49](../fonti/49-workers-ai-video.md) | [V] schema | 2026-12-04 |
| clef | 0,24 $/M token; nessun video | [49](../fonti/49-workers-ai-video.md) | [V] schema | 2026-12-04 |
| gemma-4-26b-a4b-it | visione su fotogramma, circa 45 neuroni per immagine; 0,10 $ e 0,30 $/M | [47](../fonti/47-alternative-gemini-video.md), [49](../fonti/49-workers-ai-video.md) | [V] prova (immagine); video [NV] | 2026-12-04 |
| Gemma 4, max_tokens | con 400 la risposta è vuota (il ragionamento consuma i token); servono almeno 2.000 | [47](../fonti/47-alternative-gemini-video.md) | [V] prova | 2026-12-04 |
| llama-3.2-11b-vision | 4.410 neuroni per milione di token input | [47](../fonti/47-alternative-gemini-video.md) | [V] | 2026-12-04 |
| Modelli ritirati | 18 il 30 maggio 2026 (gemma-3-12b tra questi); MeloTTS deprecato, errore 5028 | [57](../fonti/57-workers-ai-termini-limiti.md) | [V] changelog e prova | 2026-12-04 |
| Nova-3 (Deepgram), via Workers | 0,0052 $/min; `diarize` nella descrizione ma senza campo speaker nello schema | [49](../fonti/49-workers-ai-video.md) | [NV] incoerenza | 2026-12-04 |

## Per noi
- **Trascrizione gratis** con Whisper: testo e VTT salvati, utili per la ricerca e come riserva quando Gemini dà 429. Vedi [trascrizione-video](../concetti/trascrizione-video.md).
- **Filtro gratis** prima di Gemini: `clef-flash` sulla didascalia, `clef-omni` sul video. Vedi [filtro-didascalie](../concetti/filtro-didascalie.md).
- **Fotogrammi:** Gemma 4 legge la tecnica da una sola immagine, in italiano, ma servono fotogrammi. Il Worker non ha ffmpeg. Opzioni: [Media Transformations](cloudflare-media-transformations.md), miniature di Apify, canvas nel browser del telefono, o il PC Windows.
- **Limiti per noi:** solo contenuti pubblici dei creator. Dati di salute dell'utente fuori (strategia v5).
- **Controllo mensile** del changelog: i modelli cambiano. Il Worker deve tenere una lista di modelli di riserva.
- **Costo:** dentro il piano gratuito per il nostro volume. Il tetto da rispettare è 10.000 neuroni al giorno.

## Contraddizioni e dubbi
- **Neuroni di Whisper turbo:** 46,6 (dossier 05, 47, 49), 46,63 (16, 35), 46,7 (57, misurato su 60 s). Differenza minima, ma le cifre non sono identiche.
- **Prezzo Whisper al minuto:** 0,000513 $ (calcolo da neuroni), 0,0005 $ (tabella), 0,000453 base e 0,00051 turbo (dossier 35). Confermare sulla pagina dei prezzi.
- **Dimensione massima per richiesta:** 100 MB per il corpo della richiesta Workers (57); nessun limite specifico per Whisper trovato (16). Il test a 31 MB è andato bene.
- **Nova-3:** la descrizione dice `diarize`, lo schema no. Da provare fuori da Workers AI.
- **Gemma 3 e 4:** il dossier 47 cita ancora gemma-3-12b come riserva, ma è stato ritirato. Il dossier 57 lo segnala.
- **Date di ritiro:** 18 modelli il 30 maggio 2026 (57). Una terza fonte parla di 24 modelli il 20 novembre 2026: non confermato.
- **Licenze** dei modelli (Llama, Gemma, Whisper, Clef): non verificate.

## Collegamenti
- Pagine wiki: [Gemini](gemini.md), [Cloudflare Media Transformations](cloudflare-media-transformations.md), [Cloudflare Browser Run](cloudflare-browser-run.md), [Apify](apify.md), [PC Windows](pc-windows.md)
- Concetti: [trascrizione-video](../concetti/trascrizione-video.md), [filtro-didascalie](../concetti/filtro-didascalie.md), [video-esercizi](../concetti/video-esercizi.md), [crediti-gratuiti](../concetti/crediti-gratuiti.md)
- Analisi e operativi: [strategia-social](../analisi/strategia-social.md), [costi](../costi.md)
- Fonti: [05](../fonti/05-trascrizione-video.md), [16](../fonti/16-cloudflare-browser-ai.md), [35](../fonti/35-podcast-coach.md), [47](../fonti/47-alternative-gemini-video.md), [49](../fonti/49-workers-ai-video.md), [57](../fonti/57-workers-ai-termini-limiti.md), [63](../fonti/63-revisione-brief-v4.md), [64](../fonti/64-verifica-brief-v5.md)
- Grezzi: [raw/divisione-social/57-workers-ai-termini-limiti.md](../../raw/divisione-social/57-workers-ai-termini-limiti.md), [raw/divisione-social/49-workers-ai-video.md](../../raw/divisione-social/49-workers-ai-video.md)
