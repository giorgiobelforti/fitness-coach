# 49 – Modelli Workers AI con input video (reel di esercizi)

Data: 2026-12-04 · Ricercatore: `ricercatore-social` · Tema: quali modelli Workers AI accettano video, come si passano, cosa restituiscono, quanto costano.

Legenda: [V] verificato sul file JSON ufficiale del repo `cloudflare/cloudflare-docs` (letto via raw GitHub) · [NV] non verificato (snippet, terze parti) · [stima] calcolo nostro.

Nota di rete: `developers.cloudflare.com` non si risolve da questo ambiente (DNS bloccato). Tutti i dati [V] vengono dai file sorgente in `src/content/workers-ai-models/*.json` del repo GitHub, che invece si legge. Le pagine HTML di Cloudflare e il blog non sono stati letti. Budget web: 6 ricerche, poi WebFetch.

## Sintesi
1. **Solo `@cf/cloudflare/clef-omni` accetta video in modo esplicito** [V]. Max 2 video per richiesta, 16 MiB e 60 s per video, MP4 o WebM, come `data:` URI o base64. Gli URL remoti non sono accettati [V].
2. **`clef-flash` e `clef` NON accettano video nello schema** [V]. La descrizione dice "text, JSON, images, or video", ma l'unico campo media è `images` (max 4). Correggo quanto scritto nel file 47: non si può passare un video a clef-flash via API.
3. **`clef-omni` non estrae numeri**: risponde con probabilità su domande tipizzate (sì/no, scelta, scala). Va bene per **classificare** un reel (è un tutorial? quale esercizio? livello?). Per contare ripetizioni o leggere un tempo di recupero non è adatto [stima].
4. **Costo video con clef-omni**: fino a 256 token/s di video [V], quindi circa 15.360 token per un video di 60 s, cioè circa 0,0023 $ a $0,15/M [stima]. Prezzo in dollari, non in neuroni: non è confrontabile con il free tier in neuroni.
5. **Per la trascrizione con diarizzazione non c'è un modello Workers AI pronto**. Whisper large-v3-turbo non fa diarizzazione [V]. `@cf/deepgram/nova-3` ha `diarize`, ma solo audio [V, con un'incoerenza: vedi sotto].

## Tabella modelli con input video o media

| Modello (ID) | Video in input | Immagini / documenti | Output | Prezzo (USD) | Contesto | Stato |
|---|---|---|---|---|---|---|
| `@cf/cloudflare/clef-omni` | **Sì**: campo `videos`, max 2, 16 MiB e 60 s ciascuno, MP4/WebM, 2 fps [V] | Immagini (vision) [V] | noul / choice / score con probabilità [V] | 0,15 $/M input, output non prezzato [V] | 64.000 [V] | Non deprecato, creato 2026-10-09 [V] |
| `@cf/cloudflare/clef-flash` | **No** nello schema (descrizione dice il contrario) [V] | Max 4 immagini, PNG/JPEG/WebP, 4 MiB l'una [V] | noul / choice / score [V] | 0,038 $/M input [V] | 24.576 [V] | Non deprecato, creato 2026-09-29 [V] |
| `@cf/cloudflare/clef` | **No** nello schema [V] | Max 4 immagini [V] | noul / choice / score [V] | 0,24 $/M input [V] | 65.536 [V] | Non deprecato, creato 2026-09-29 [V] |
| `@cf/cloudflare/clairic` | **No** [V] | Max 4 immagini + max 4 PDF [V] | JSON con `answers` tipizzati (number, date, compute...) [V] | 0,10 $/M input [V] | 65.536 [V] | Preview, creato 2026-10-14 [V] |
| `@cf/cloudflare/clairic-flash` | **No** [V] | Come clairic [V] | Come clairic [V] | 0,10 $/M input [V] | 65.536 [V] | Non deprecato, creato 2026-10-29 [V] |
| `@cf/google/gemma-4-26b-a4b-it` | Schema ha `video_url` (`url`), senza formati né limiti elencati [V] | Immagini con `url` e `detail`, senza limiti elencati [V] | Testo (chat) | 0,10 $/M input, 0,30 $/M output [V] | 256.000 [V] | Capacità video: [NV] |
| `@cf/thinkingmachines/inkling-2-small` | Schema ha `video_url`, descrizione non lo cita [V] | Immagini; audio `input_audio` wav/mp3 [V] | Testo, JSON [V] | 0,3 $/M input, 1 $/M output [V] | 1.048.576 [V] | Capacità video: [NV] |
| `@cf/openai/whisper-large-v3-turbo` | No (solo audio) [V] | No | Testo, segmenti, parole con timestamp, VTT [V] | 0,000513 $/min audio [V] | n.d. | Non deprecato, `async_queue` [V] |
| `@cf/deepgram/nova-3` | No (solo audio) [V] | No | Testo, parole con start/end/confidence [V] | 0,0052 $/min [V] | n.d. | Non deprecato [V] |

Altri 66 modelli nel catalogo non hanno un campo video nel nome o nel tipo. Non li ho letti uno per uno [NV].

## Come si passa il video a clef-omni [V]
- Campo `videos`, massimo 2 elementi.
- Ogni elemento: stringa `data:video/mp4;base64,...` oppure oggetto `{ "content_type": "video/mp4", "base64": "..." }`.
- Formati: qualsiasi `video/*`; esempi `video/mp4` e `video/webm`.
- Limiti: 16 MiB e 60 s per video. Audio e video insieme max 16 MiB decodificati.
- Il sonoro viene ascoltato solo se **tutti** i video della richiesta hanno audio.
- Campionamento: 2 fotogrammi al secondo.
- Schema richiesto: `model`, `state`, `questions` (1–64 domande).

## Esempio di chiamata (schema da file, non testato)

Ogni domanda ha un `id`. Tipi: `noul` (sì/no), `choice` (una scelta tra 2–255 opzioni), `score` (scala ordinata 2–10 livelli).

```json
{
  "model": "clef-omni",
  "videos": ["data:video/mp4;base64,AAAA..."],
  "state": "Reel di un trainer. Il video mostra un esercizio.",
  "questions": {
    "is_tutorial": {
      "type": "noul",
      "instructions": "Il video è un tutorial con spiegazione della tecnica?"
    },
    "exercise": {
      "type": "choice",
      "instructions": "Quale esercizio viene mostrato?",
      "criteria": { "squat": "Squat", "plank": "Plank", "altro": "Altro" }
    },
    "level": {
      "type": "score",
      "instructions": "Qual è il livello richiesto?",
      "criteria": ["principiante", "intermedio", "avanzato"]
    }
  }
}
```

Risposta di esempio (illustrativa, costruita dallo schema di output [V]; i valori sono inventati):

```json
{
  "model": "clef-omni",
  "answers": {
    "is_tutorial": { "type": "noul", "noul": 0.91 },
    "exercise": { "type": "choice", "choice": "squat", "probabilities": { "squat": 0.8, "plank": 0.05, "altro": 0.15 }, "confidence": 0.8 },
    "level": { "type": "score", "score": 1.4, "legend": { "0": "principiante", "1": "intermedio", "2": "avanzato" }, "probabilities": [0.1, 0.6, 0.3], "confidence": 0.7 }
  },
  "usage": { "input_tokens": 15500, "output_tokens": 0 }
}
```

Il valore di `usage` è una stima. Il formato reale va verificato con una chiamata.

## Risposta alle due domande
- **Classificare un reel (tutorial sì/no, esercizio, livello)**: sì, con clef-omni. Le risposte sono probabilità, quindi si può impostare una soglia (es. tutorial se > 0,8) [stima].
- **Estrarre valori (ripetizioni, serie, tempo di recupero)**: no, con i modelli di decisione. Non esiste un campo per numeri liberi su video. Clairic estrae valori, ma non accetta video [V]. Per i numeri servono fotogrammi o trascrizione: ancora da provare [NV].

## Trascrizione e diarizzazione
- Whisper large-v3-turbo: niente speaker [V]. Output con timestamp per parola e VTT.
- `nova-3` (Deepgram): il parametro `diarize` dice "each word will be assigned a speaker number starting at 0" [V], ma lo schema di output non ha il campo speaker [V]. Incoerenza tra descrizione e schema: da verificare con una chiamata reale [NV].
- Nessun modello Workers AI di video captioning trovato nel catalogo [V per la lista dei 76 file].

## Novità e tendenze
- Cloudflare ha rilasciato la famiglia Clef (set 2026): clef (1 ott 2026 secondo un changelog di terze parti [NV]), clef-flash (29 set 2026, dal JSON), clef-omni (9 ott 2026, dal JSON). Il blog di Cloudflare non è stato letto.
- I modelli Clef sono "decision models": restituiscono probabilità, non testo libero. Non sono pensati per descrivere un video.
- Clef-omni ha un backbone da 30B totali e 3B attivi (MoE) [V, dalla descrizione del JSON].

## Cosa consiglio
1. **Per classificare i reel: provare `clef-omni`**. È l'unico modello Workers AI con video nel JSON ufficiale. Costo stimato circa 0,002 $ per reel di 60 s [stima]. Va provato su 10 reel di trainer prima di usarlo.
2. **Non usare clef-flash per il video**: lo schema non lo accetta, anche se la descrizione lo dice [V].
3. **Per contare ripetizioni o leggere valori**: restare su Gemini (video intero) oppure fotogrammi + modello di visione (vedi file 47).
4. **Per le trascrizioni con chi parla**: Whisper su Workers AI non basta. Se serve la diarizzazione, testare `nova-3` con `diarize` (fuori da Workers AI, prezzo 0,0052 $/min) e verificare il campo speaker.
5. **Test da fare** (una chiamata ciascuno): (a) clef-omni con un reel vero per confermare il consumo di token; (b) gemma-4-26b con `video_url` su un reel, per capire se Workers AI lo elabora davvero; (c) nova-3 con `diarize` per vedere se il campo speaker c'è.

## Domande aperte
- Gemma 4 e Inkling 2 accettano davvero video su Workers AI? Lo schema ha `video_url`, ma nessuna limitazione è dichiarata [NV].
- Il campo speaker di nova-3 esiste nella risposta reale? [NV]
- Prezzo di clef-omni in neuroni del free tier: non convertito [NV].
- La pagina HTML di clef-omni su developers.cloudflare.com non è stata letta (host non risolto).

## Fonti (URL)
- Clef-omni (JSON, letto): https://raw.githubusercontent.com/cloudflare/cloudflare-docs/production/src/content/workers-ai-models/clef-omni.json
- Clef-flash (JSON, letto): https://raw.githubusercontent.com/cloudflare/cloudflare-docs/production/src/content/workers-ai-models/clef-flash.json
- Clef (JSON, letto): https://raw.githubusercontent.com/cloudflare/cloudflare-docs/production/src/content/workers-ai-models/clef.json
- Clairic (JSON, letto): https://raw.githubusercontent.com/cloudflare/cloudflare-docs/production/src/content/workers-ai-models/clairic.json
- Clairic-flash (JSON, letto): https://raw.githubusercontent.com/cloudflare/cloudflare-docs/production/src/content/workers-ai-models/clairic-flash.json
- Gemma 4 26B (JSON, letto in parte, primi 100k caratteri): https://raw.githubusercontent.com/cloudflare/cloudflare-docs/production/src/content/workers-ai-models/gemma-4-26b-a4b-it.json
- Inkling 2 Small (JSON, letto in parte): https://raw.githubusercontent.com/cloudflare/cloudflare-docs/production/src/content/workers-ai-models/inkling-2-small.json
- Whisper large-v3-turbo (JSON, letto): https://raw.githubusercontent.com/cloudflare/cloudflare-docs/production/src/content/workers-ai-models/whisper-large-v3-turbo.json
- Deepgram nova-3 (JSON, letto): https://raw.githubusercontent.com/cloudflare/cloudflare-docs/production/src/content/workers-ai-models/nova-3.json
- Elenco modelli (API GitHub): https://api.github.com/repos/cloudflare/cloudflare-docs/contents/src/content/workers-ai-models
- Pagine di riferimento (snippet, non lette): https://developers.cloudflare.com/changelog/post/2026-10-09-clef-omni-workers-ai/ e https://blog.cloudflare.com/clef-decision-models/
- File collegati: `docs/knowledge/divisione-social/47-alternative-gemini-video.md`, `docs/knowledge/divisione-social/05-trascrizione-video.md`

## Prova dal vivo del capo divisione (2026-12-04)
- **Input:** `@cf/cloudflare/clef-omni` con `videos: ["data:video/mp4;base64,…"]`. Il video è un mp4 di 7,5 s, 720×1280, schermo nero e audio parlato con 3 consigli sullo squat. Domande: `tutorial` (noul) e `tema` (choice: squat/deadlift/nutrizione/altro).
- **Risultato:** `tema` = **squat** (0,76; deadlift 0,18), `tutorial` = 0,45, confidenza 0,48. **2.375 token di input**, 0 di output.
  - Il modello ha usato l'audio: il video era nero.
  - Il `tutorial` incerto è coerente con un video senza immagini.
- **Conclusione:** clef-omni **legge davvero il video e l'audio** di un reel e lo classifica. Costo ≈ 2.400 token × 0,15 $/M ≈ 0,0004 $ per clip breve, dentro i neuroni gratuiti. Va bene come **filtro** (tema, tutorial sì/no) prima di Gemini. Non dà testo libero né trascrizioni.
- **Nota sul Worker:** `chooseFlashModel()` in `worker/src/library.ts` sceglie il modello flash più recente disponibile per la chiave. Il default `gemini-2.5-flash` di `libraryStore.ts` è solo una riserva, quindi l'eventuale dismissione dei 2.5 non blocca l'app.
