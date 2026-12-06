---
tipo: concetto
aggiornato: 2026-12-06
fonti: [raw/video-ai/2026-12-06-google-omni-veo-api.md, raw/video-ai/2026-12-06-motion-transfer.md, raw/ricerche-2026-12/video-esercizi.md, raw/divisione-social/59-qualita-consigli-griglia.md, raw/divisione-social/62-via-del-consenso.md]
stato: da-verificare
---

# Video degli esercizi con l'utente

> **Aggiornamento del 2026-12-06:** la strategia attuale è in [Strategia video AI](../analisi/strategia-video-ai.md). Piano A: fotogrammi chiave con Nano Banana 2.1, poi animazione con `gemini-omni-1.2-flash`, poi controllo automatico. Pilota sul back squat. Veo preview è chiuso nell'API Gemini dal 22/10/2026. Omni non accetta video caricati in SEE e nel Regno Unito. Il motion transfer (Kling o Wan su fal) è il piano B. Le righe qui sotto su Wan come prima scelta e sul piano "griglia 2×2" sono superate.

## In breve
- Obiettivo: per ogni esercizio, una scheda con il video dell'utente che fa il movimento bene, gli errori comuni e i consigli dei trainer. La persona nei video è l'utente. I video restano privati, mai nel repo pubblico.
- Metodo di prima scelta: trasferimento di movimento. Il movimento viene da un clip di trainer, l'aspetto dalle foto dell'utente. Strumento consigliato: Wan-Animate su fal.ai, alternativa Kling 3.0.
- Piano a costo zero, scelto dopo l'aggiornamento del 2026-12-04: un'immagine per esercizio, con griglia 2×2 per le fasi del movimento. L'app la taglia e la anima in loop.
- Problema legale: scaricare un clip di YouTube viola i termini, anche per uso privato. A basso rischio pratico, ma resta contro i ToS.

## Dati chiave

| Dato | Valore | Fonte | [V]/[NV] | Data |
|---|---|---|---|---|
| Wan 2.2 14B animate | 0,08 $/s a 720p; 0,06 $/s a 580p; 0,04 $/s a 480p | [video-esercizi](../../raw/ricerche-2026-12/video-esercizi.md) | [NV] prezzi da snippet, fal.ai non raggiungibile | 2026-12-03 |
| Kling 3.0 Motion Control | standard 0,126 $/s a 720p; pro 0,168 $/s | [video-esercizi](../../raw/ricerche-2026-12/video-esercizi.md) | [NV] | 2026-12-03 |
| Runway Act-Two | 0,05 $/s; pensato per la recitazione | [video-esercizi](../../raw/ricerche-2026-12/video-esercizi.md) | [NV] | 2026-12-03 |
| Costo totale stimato, Wan 720p | circa 150 $ per 80 esercizi × 2 angoli × 6 s, con rifacimenti; a 480p circa 75 $ | [video-esercizi](../../raw/ricerche-2026-12/video-esercizi.md) | [NV] stima | 2026-12-03 |
| Costo totale stimato, Kling standard | circa 240 $ | [video-esercizi](../../raw/ricerche-2026-12/video-esercizi.md) | [NV] stima | 2026-12-03 |
| API Sora 2 | chiusa il 24/09/2026 | [video-esercizi](../../raw/ricerche-2026-12/video-esercizi.md) | [NV] | 2026-12-03 |
| Veo 3.1 | non accetta un video come guida del movimento | [video-esercizi](../../raw/ricerche-2026-12/video-esercizi.md) | [NV] | 2026-12-03 |
| Nano Banana, API Gemini | nessun livello gratuito; Pro 0,134 $ per immagine | [video-esercizi](../../raw/ricerche-2026-12/video-esercizi.md) (pagina prezzi "Not available") | [NV] | 2026-12-03 |
| Nano Banana, app Gemini | circa 20 immagini al giorno (guida di terzi); Google Flow fino a circa 400 | [video-esercizi](../../raw/ricerche-2026-12/video-esercizi.md) | [NV] da verificare | 2026-12-03 |
| Esercizi con prompt pronti | 77, in `src/exercises/nanoPrompts.ts` | progetto | [V] | 2026-12-04 |
| Esercizi dal piano attuale | circa 20–25 da fare per primi | [video-esercizi](../../raw/ricerche-2026-12/video-esercizi.md) | proposta | 2026-12-03 |
| Controllo qualità | MediaPipe Pose sui due video; confronto degli angoli con DTW; rifare se lo scarto supera 10–15° | [video-esercizi](../../raw/ricerche-2026-12/video-esercizi.md) | [NV] proposta | 2026-12-03 |
| Foto richieste all'utente | figura intera, abiti da palestra, di lato e a 45°, sfondo neutro, buona luce | [video-esercizi](../../raw/ricerche-2026-12/video-esercizi.md) | indicazione | 2026-12-03 |

## Per noi
- **Il piano è il costo zero.** Un'immagine per esercizio, generata nell'app con la foto dell'utente. Per i movimenti, una griglia 2×2 con le quattro fasi (stesso viso, vestiti e sfondo). Circa 25 esercizi × 4 = 100 immagini: uno o due giorni di limiti gratuiti, lavoro manuale.
- **Nome file.** `<id>.png`, per il caricamento in blocco. Le immagini sono salvate con chiave `ex:<id>` (Durable Object `user_frames` e IndexedDB), mai nel repo.
- **Scheda esercizio.** Tre elementi: il video dell'utente; la dimostrazione del trainer incorporata al secondo giusto (non scaricata); la figura. Il link "cerca su YouTube" è stato tolto.
- **Controllo qualità in tre passi:** MediaPipe (gratis, oggettivo), poi Gemini con la checklist degli errori (da solo non basta), poi l'approvazione dell'utente.
- **Clip di riferimento.** Se si usa il trasferimento di movimento, il clip è solo di riferimento, in privato. Alternative pulite: un amico o un trainer filma il movimento, oppure un'animazione 3D come video guida.
- **Rischio dichiarato.** Il lavoro con clip scaricati è contro i ToS di YouTube. Non è un parere legale. Vedi [termini e rischi legali](termini-e-rischi-legali.md).
- **Privacy.** I video e le foto dell'utente restano privati (Cloudflare R2 o IndexedDB), mai nel repo pubblico.

## Contraddizioni e dubbi
- **Superato il 2026-12-06:** "Veo 3.1 non accetta un video come guida". Oggi Veo non c'è più nell'API Gemini. Il successore Omni accetterebbe video di riferimento, ma non dall'UE ([fonte](../fonti/video-ai-google-omni-veo.md)).
- **Scelta della ricerca contro lo stato dell'app.** La ricerca consiglia Wan-Animate con clip di riferimento. L'app ora incorpora la dimostrazione del trainer e usa immagini generate. Non è chiaro se il trasferimento di movimento resti nel piano: va deciso in modo esplicito.
- **Prezzi da snippet.** La ricerca cita Wan-Animate come consigliato, ma i prezzi vengono da snippet: fal.ai non era raggiungibile. Da ricontrollare.
- **Feedback inventati.** Lo studio FormCoach mostra che il feedback di Gemini a volte è inventato. Gemini da solo non basta per il controllo qualità.
- **Nano Banana gratuito.** Il limite gratuito dipende dall'app e cambia spesso; le cifre di 400 al giorno vengono da terzi.
- **Veo 3.1.** La ricerca dice che non accetta un video come guida del movimento, senza indicare la fonte [NV].
- **Controllo qualità.** Le soglie di 10–15° e il DTW sono proposte, non testate.
- **Video dei trainer.** I clip sono di YouTube. Il permesso dei creator è la via più pulita, ma non è stato chiesto: vedi [via del consenso](../concetti/via-del-consenso.md) e [62](../fonti/62-via-del-consenso.md).

## Collegamenti
- Pagine wiki: [Gemini](../entita/gemini.md), [YouTube](../entita/youtube.md), [Workers AI](../entita/workers-ai.md), [Cloudflare Media Transformations](../entita/cloudflare-media-transformations.md), [Yt-dlp](../entita/yt-dlp.md)
- Concetti: [Termini e rischi legali](termini-e-rischi-legali.md), [Via del consenso](via-del-consenso.md), [Qualità dei consigli](qualita-dei-consigli.md), [Blocco IP datacenter](blocco-ip-datacenter.md)
- Analisi e operativi: [Strategia video AI](../analisi/strategia-video-ai.md), [Costi](../costi.md), [Roadmap](../roadmap.md), [Strategia social](../analisi/strategia-social.md)
- Pagine fonte: [video-esercizi](../fonti/video-esercizi.md), [59](../fonti/59-qualita-consigli-griglia.md), [62](../fonti/62-via-del-consenso.md)
- Grezze: [video-esercizi.md](../../raw/ricerche-2026-12/video-esercizi.md)
