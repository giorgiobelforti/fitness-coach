---
tipo: fonte
aggiornato: 2026-12-06
fonti: [raw/divisione-social/49-workers-ai-video.md]
stato: attuale
---

# Modelli Workers AI con input video per reel di esercizi (2026-12-04)

## In breve
- Solo `@cf/cloudflare/clef-omni` accetta video in modo esplicito: max 2 video, 16 MiB e 60 s ciascuno, MP4 o WebM, come data URI o base64. Gli URL remoti non sono accettati [V].
- `clef-flash` e `clef` non accettano video nello schema, anche se la descrizione dice il contrario. Questa è la correzione del dossier 47 [V].
- `clef-omni` classifica (sì/no, scelta, scala) con probabilità. Non estrae numeri né testo libero [V, stima sull'uso].
- Whisper large-v3-turbo non fa diarizzazione. `nova-3` ha `diarize`, ma lo schema non mostra il campo speaker [V].
- Prova dal vivo: `clef-omni` ha letto audio e immagini di un clip e lo ha classificato. Costo stimato circa 0,0004 $ per clip [V].

## Dati chiave
| Dato | Valore | [V]/[NV] | Data |
|---|---|---|---|
| clef-omni, input video | campo `videos`, max 2; 16 MiB e 60 s per video; 2 fotogrammi al secondo | [V] file JSON su GitHub | 2026-12-04 |
| clef-omni, prezzo | 0,15 $ per milione di token input; output non prezzato; creato 2026-10-09 | [V] | 2026-12-04 |
| clef-flash, prezzo | 0,038 $ per milione di token input; max 4 immagini; nessun video | [V] | 2026-12-04 |
| clef, prezzo | 0,24 $ per milione di token input; nessun video | [V] | 2026-12-04 |
| Token di un video con clef-omni | fino a 256 token al secondo; circa 15.360 per 60 s | [V] dichiarato; costo [stima] | 2026-12-04 |
| Whisper large-v3-turbo | 0,000513 $ al minuto di audio; output con timestamp e VTT | [V] | 2026-12-04 |
| nova-3 (Deepgram) | 0,0052 $ al minuto; `diarize` nella descrizione, campo speaker assente nello schema | [V] schema; incoerenza [NV] | 2026-12-04 |
| gemma-4-26b-a4b-it | 0,10 $ e 0,30 $ per milione; schema con `video_url` | prezzo [V]; video in pratica [NV] | 2026-12-04 |
| Prova dal vivo, clef-omni | clip di 7,5 s: schermo nero, audio con 3 consigli sullo squat. Tema squat 0,76; tutorial 0,45 (confidenza 0,48); 2.375 token di input | [V] prova dal vivo | 2026-12-04 |

## Conclusioni e raccomandazioni della fonte
1. **Classificare i reel con clef-omni** (tutorial sì/no, esercizio, livello). Le risposte sono probabilità: si può usare una soglia, per esempio tutorial sopra 0,8. Provarlo su 10 reel di trainer prima dell'uso.
2. **Non usare clef-flash per il video:** lo schema non lo accetta.
3. **Per contare ripetizioni o leggere valori:** restare su Gemini, oppure fotogrammi con un modello di visione (vedi dossier 47).
4. **Trascrizione con chi parla:** Whisper non basta. Testare `nova-3` con `diarize` fuori da Workers AI, verificando il campo speaker.
5. **Test da fare:** (a) clef-omni su un reel vero; (b) gemma-4-26b con `video_url`; (c) nova-3 con `diarize`.

## Correzioni successive
- **Verifica sul dossier 47 (2026-12-04):** il 47 aveva lasciato NV se clef-flash accettasse video. Lo schema dice no: il video va solo a clef-omni.
- **Prova dal vivo del capo divisione (2026-12-04):** clef-omni legge davvero video e audio di un reel e lo classifica. Non dà testo libero né trascrizioni. Va bene come filtro (tema, tutorial sì/no) prima di Gemini.
- **Nota sul Worker:** `chooseFlashModel()` in `worker/src/library.ts` sceglie il modello flash più recente disponibile. Il default `gemini-2.5-flash` in `libraryStore.ts` è solo una riserva: l'eventuale dismissione dei 2.5 non blocca l'app.

## Pagine wiki collegate
- [Workers AI](../entita/workers-ai.md), [Gemini](../entita/gemini.md)
- [Trascrizione video](../concetti/trascrizione-video.md), [Video esercizi](../concetti/video-esercizi.md)
- [Costi](../costi.md)

## Fonte grezza
- [49-workers-ai-video.md](../../raw/divisione-social/49-workers-ai-video.md)
