# Test: archivio completo di un creator (Mattia Pieri) – 2026-12-06

- **Autore:** sessione principale (social media expert), su richiesta dell'utente.
- **Metodo:** prove dal vivo sul Worker in produzione. Nessuna trascrizione in questo file: il repo è pubblico.

## Richiesta
Trascrivere TUTTI i video del creator @nutrizionistamattiapieri (Instagram e YouTube), salvarli in una cartella, raccogliere ciò che dice su nutrizione e allenamento, e poi rispondere "come se fossi lui".

## Fatti
- **Canale YouTube** [V]: https://www.youtube.com/@nutrizionistamattiapieri, channel ID `UCtqFepCKX3iHUFS51YTCUuA`. Il dato di 20.000 iscritti e 11 video viene da PLAYBOARD [NV, superato].
- **Video nel canale** [V, 2026-12-06]: **1.184**, contati dalla playlist "uploads". Sono in gran parte Shorts di circa 1 minuto.
- **Polemica** [NV]: un post LinkedIn critica le sue affermazioni sulla chetogenica ("svuota i muscoli", "rovina il metabolismo") perché non cita fonti.
- **Chiavi** [V]: il Worker non aveva né la chiave YouTube Data API né il token Apify. C'era solo Gemini (modello `gemini-3.8-flash`).

## Cosa è stato costruito
Una nuova coda nel Worker: `worker/src/transcripts.ts` e i metodi `transcribe*` in `libraryStore.ts`.
- **Elenco dei video senza chiave:** la pagina pubblica `youtube.com/playlist?list=UU…` (ytInitialData) e le continuazioni `youtubei/v1/browse`. Ha funzionato dal Worker: 1.184 video letti in un passaggio [V].
- **Durata e data:** si leggono dalla pagina `watch` di ogni video prima della trascrizione (`lengthSeconds`, `publishDate`). Il feed RSS dà le date solo degli ultimi ~15 video.
- **Trascrizione:** Gemini legge l'URL di YouTube con questa configurazione:
  - temperatura 0, `thinkingBudget` 0, `MEDIA_RESOLUTION_LOW`;
  - testo letterale con timestamp e `[A schermo: …]`;
  - i video oltre 17 minuti si spezzano in segmenti da 15 minuti (`videoMetadata.startOffset/endOffset`).
- **Instagram:** Apify `apify~instagram-reel-scraper` con un tetto di 3 $ per run; i video vanno inline a Gemini. Resta in attesa del token, che è un **segreto dell'azienda** (`APIFY_TOKEN` del Worker), non del cliente.
- **Export:** `GET /library/transcripts` con `EXPORT_TOKEN`, un token che vale solo per le route `/library/transcri*`. Le trascrizioni finiscono nel repo **privato** `giorgiobelforti/fitness-coach-creator-data`.

## Numeri misurati [V]
| Dato | Valore |
|---|---|
| Short di circa 1 minuto | circa 2.500–3.300 token di input, circa 90–150 token di output, circa 120–160 parole |
| Ritmo | 1 video per giro di cron (circa 1 al minuto); tetto `tr:dailyCap` 1.000 al giorno |
| Qualità | letterale, timestamp corretti, testo a schermo riportato |

## Lezioni
- Un **redeploy** del Worker interrompe il giro in corso: durante una raccolta conviene pubblicare il meno possibile.
- Dal Worker, la pagina della playlist e la pagina `watch` di YouTube rispondono. Il blocco degli IP datacenter qui non è scattato [V, 2026-12-06].
- **Ottica di business:** le chiavi dei servizi (Apify, Gemini, YouTube) sono dell'azienda e stanno nei segreti del Worker. Il cliente finale non deve mai inserirne una.
