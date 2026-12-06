# 47 – Alternative gratuite a Gemini per capire un video di esercizi (audio + immagini)

> **Nota v4 (2026-12-04), dal brief del capo divisione:** oEmbed fuori dalla pipeline. `clef-flash` **non** legge video: lo fa solo `clef-omni` (dossier `49`). Le scelte aggiornate sono in `00-brief-capo-divisione.md`.


Data: 2026-12-04 · Ricercatore: `ricercatore-social` · Tema: se il free tier di Gemini si riduce, cosa usare?

Legenda: [V] verificato su doc ufficiale letta · [NV] non verificato (snippet, terze parti, o pagina non raggiungibile) · [stima] calcolo nostro.

Nota di rete: `openrouter.ai` e `console.groq.com` non si risolvono da questo ambiente (DNS bloccato). Le cifre su OpenRouter e Groq vengono da snippet di ricerca e restano [NV]. Per verificarle serve aggiungere i due host alla rete della sessione. Budget web usato: 14 ricerche, poi 3 WebFetch riusciti (Cloudflare pricing, Cloudflare limits, e due falliti per DNS).

## Sintesi
1. **Workers AI (Cloudflare) è l'alternativa gratuita più solida**: 10.000 neuroni al giorno [V]. Whisper per l'audio costa circa 47 neuroni per minuto [V]. Un modello di visione come `llama-3.2-11b-vision-instruct` costa 4.410 neuroni per milione di token in input [V].
2. **Stima per un reel di 60 s con 8 fotogrammi**: circa 135 neuroni con Whisper + Llama 3.2 Vision [stima]. Il free tier ne regge circa 70 al giorno. Con Llama 4 Scout o Gemma 3 12B scende a circa 20–25 reel al giorno [stima].
3. **Il problema vero non è il costo ma la qualità**: fotogrammi fermi perdono il movimento. Per la tecnica di un esercizio (ritmo, schiena, ginocchia) Gemini che vede il video intero è più adatto. Nessuna fonte misura la qualità su consigli di fitness [NV].
4. **Estrarre fotogrammi nel Worker non è possibile** senza ffmpeg. Le strade sono: fare i fotogrammi nel browser del telefono (canvas), usare le miniature di YouTube, oppure Cloudflare Containers (Workers Paid, 5 $/mese) [V].
5. **Raccomandazione**: tenere Gemini come motore principale. Come riserva gratuita, Whisper su Workers AI per l'audio più un modello di visione su 6–8 fotogrammi. Prima di adottarla, fare un test di confronto su 10 reel di trainer reali.

## Tabella costo / limite / qualità

| Alternativa | Input video/immagini | Costo o limite gratuito | Stato | Qualità stimata sul nostro caso (tecnica esercizi) |
|---|---|---|---|---|
| **Gemini Flash** (riferimento, già in uso) | Video intero: audio, movimento, testo a schermo | Free tier: quota per modello non pubblicata in modo chiaro. Dato del progetto: circa 40 video/giorno prima dei 429 [V, dal progetto]. Snippet dicono 20 o 1.500 richieste/giorno [NV] | Funziona | Alta (riferimento) |
| **Workers AI: Whisper large-v3-turbo** (audio) | Solo audio → testo con timestamp | 46,63 neuroni/min [V]; circa 470 neuroni/giorno per 10 min di audio al giorno. Gratuito entro 10.000 neuroni/giorno [V] | Funziona [V] | Alta per il parlato, non per il movimento |
| **Workers AI: llama-3.2-11b-vision-instruct** | Immagini (fotogrammi) + testo | 4.410 neuroni/M token input, 61.493 neuroni/M output [V]. Stima: 8 fotogrammi × ~1.000–1.600 token ≈ 12.000 token input → circa 55 neuroni input + 30 output [stima] | Funziona [V] (modello con visione) | Media: buona per descrivere una postura statica, debole sul movimento [NV] |
| **Workers AI: llama-4-scout-17b-16e-instruct** | Immagini | 24.545 neuroni/M input, 77.273/M output [V]. Stima: circa 350 neuroni per reel [stima]. Modalità immagini: [NV] | Da provare | Media-alta [NV] |
| **Workers AI: gemma-3-12b-it** | Immagini (modello multimodale) | 31.371 neuroni/M input, 50.560/M output [V]. Stima: circa 420 neuroni per reel [stima]. Visione su Workers AI: [NV] | Da provare | Media-alta [NV] |
| **Workers AI: mistral-small-3.1-24b** | Immagini | 31.876 / 50.488 neuroni per M [V]. Stima circa 430 per reel [stima]. Visione: [NV] | Da provare | Media-alta [NV] |
| **Groq: Whisper** (audio) | Solo audio | Free: 7.200 s audio/ora e 28.800 s/giorno; minimo 10 s per richiesta; file fino a 25 MB [NV, snippet concordi su 28.800 s/giorno] | Funziona [NV] | Alta per il parlato |
| **Groq: Llama 4 Scout** (visione) | Fino a 5 immagini per richiesta, circa 1.026 token l'una [NV] | Gratuito dall'annuncio di aprile 2025 [NV, da confermare]. Limiti: [NV] | Incerto [NV] | Media-alta [NV] |
| **OpenRouter free** | Il router gratuito accetta testo e immagini [NV]. Ling 3.0 Flash VL :free dichiara anche video [NV] | Modelli `:free` con rate limit, nessun numero verificato [NV] | Incerto [NV] | Da provare: Qwen2.5-VL 72B :free accetta immagini [NV] |
| **Mistral La Plateforme** | Immagini, max 20 MB per immagine [NV, pagina francese] | Free tier di prototipo da settembre 2024 [NV]. Aggregatore: 1 richiesta/s e 1 miliardo di token/mese [NV, non ufficiale]. Richiede opt-in all'uso dei dati per il training [NV] | Funziona [NV] | Media-alta per le immagini. Pixtral gratuito solo su Le Chat, non come API [NV] |
| **Qwen2.5-VL 7B in locale** (PC Windows) | Immagini e video come sequenza di frame | Gratuito. Pesi Q4: circa 6 GB di VRAM, più contesto [NV]. Ollama può occupare molta VRAM se il contesto è grande (`num_ctx`) [NV] | Da provare | Media-alta sulle immagini [NV] |
| **Gemma 3 12B in locale** (PC Windows) | Immagini | Q4: circa 7,5–10 GB di VRAM [NV, due fonti]. Una GPU da 12 GB è il minimo prudente [stima] | Da provare | Media-alta [NV] |
| **Gemma 3 4B in locale** | Immagini | Q4: circa 3–4 GB di VRAM [NV] | Da provare | Media [NV] |
| **Miniature YouTube** (solo per video YouTube) | Fotogrammi fissi (miniature) | Gratuito. Non è un video: bastano 4 immagini fisse [NV, non verificato] | Da verificare | Bassa: non mostra il movimento |
| **Cloudflare Stream: fotogramma a un istante** | Singolo fotogramma | Trasformazioni: 5.000 gratuite al mese, poi 0,50 $ per 1.000 [NV]. Archiviazione video: 5 $ per 1.000 minuti [NV] | Da verificare: il parametro per il tempo non è stato trovato [NV] | Buona come fonte di fotogrammi, ma serve caricare il video |

## Estrarre i fotogrammi senza ffmpeg nel Worker

| Opzione | Costo | Note |
|---|---|---|
| Nel Worker (JS puro) | 0 $ | Non fattibile in modo affidabile: il Worker non ha ffmpeg né WebCodecs [V per l'assenza di ffmpeg; WebCodecs non è documentato per Workers, NV]. Serve un demuxer MP4 in WASM, mai provato [NV] |
| **Nel browser del telefono** (PWA su iPhone, elemento `<video>` + canvas, un fotogramma ogni 2–3 s) | 0 $ | **Consigliato da provare**: nessun costo server. Il video resta sul telefono, quindi non serve caricarlo. Non testato [NV] |
| Cloudflare Containers con ffmpeg | Workers Paid, 5 $/mese, con allowance inclusa [V] | Funziona, ma il costo fisso supera il nostro bisogno |
| Miniature YouTube | 0 $ | Solo per YouTube, solo 4 immagini [NV] |
| Browser Run per aprire il video | 10 min/giorno gratis [V] | Non per Instagram e TikTok: vedi file 16 |

## Dettagli

### Workers AI (dati da doc Cloudflare, letti via raw GitHub [V])
- Piano gratuito: 10.000 neuroni al giorno, reset alle 00:00 UTC. Oltre: 0,011 $ ogni 1.000 neuroni (piano Workers Paid) [V].
- Whisper large-v3-turbo: 46,63 neuroni per minuto di audio [V].
- Vision Llama 3.2 11B: 4.410 neuroni/M input e 61.493/M output [V].
- Llama 4 Scout, Gemma 3 12B, Mistral Small 3.1: costi per milione di token [V]. Il documento non dice se accettano immagini: la capacità di visione per Workers AI è [NV].
- Limiti di richieste: riconoscimento vocale 720/min; generazione di testo 300/min [V]. Nessun limite di dimensione per immagini o audio nella pagina limiti [V].
- Unità di fatturazione: la pagina presenta prezzi per unità, ma il conteggio resta in neuroni [V].

**Calcolo per un reel di 60 s (stima [stima]):**

| Componente | Token o minuti | Neuroni |
|---|---|---|
| Whisper, 1 min | 1 min | 47 |
| Llama 3.2 Vision, 8 fotogrammi | circa 12.000 input + 500 output | circa 85 |
| **Totale** | | **circa 130–135** |
| Llama 4 Scout, 8 fotogrammi | circa 12.000 input + 500 output | circa 340 |
| Gemma 3 12B, 8 fotogrammi | circa 12.000 input + 500 output | circa 420 |

Con 10.000 neuroni al giorno: circa 70 reel al giorno con Llama 3.2 Vision, circa 25 con Llama 4 Scout, circa 20 con Gemma 3 12B [stima]. Il numero di token per immagine è una stima: va misurato con una chiamata di prova.

### Groq (snippet, [NV])
- Whisper free: 20 richieste/min, 2.000/giorno, 7.200 s audio/ora, 28.800 s audio/giorno. Le fonti non concordano su tutti i valori. Minimo 10 s per richiesta.
- Llama 4 Scout accetta immagini su Groq. Max 5 immagini per richiesta [NV].
- Il piano gratuito dichiara il supporto a Llama 4 da aprile 2025. Limiti attuali: non trovati.

### OpenRouter (snippet, [NV])
- Il router `openrouter/free` accetta testo e immagini, scegliendo un modello con visione.
- Video in input: il formato è `video_url` nelle chat completions. Un modello gratuito con video (Ling 3.0 Flash VL :free) appare in una lista, ma non ne abbiamo visto la pagina.
- I modelli gratuiti hanno rate limit, che cambiano. Da verificare nella pagina dei modelli.

### Gemini (stato del free tier)
- Google dice che i limiti sono per progetto e cambiano per modello. I valori si leggono in AI Studio [V, doc rate limits letta solo come snippet].
- Snippet in conflitto: 20, 250 o 1.500 richieste al giorno per Flash [NV]. Il numero del progetto (circa 40 video/giorno) resta il dato più affidabile.

### Qualità (stima, nessuna misura)
- Gemini guarda il video intero: vede il movimento e sente la voce insieme. Per gli esercizi è il vantaggio decisivo.
- Fotogrammi fermi (6–8 per reel) perdono il movimento e il ritmo. Un consiglio come "tenere la schiena dritta" si vede in un fotogramma. "Scendere lento in due secondi" no.
- Modelli 7–12B in locale o su Workers AI: buoni per descrivere un'immagine, deboli a ragionare su sequenze [stima, nessun benchmark trovato].
- Metodo che funziona per altri (Vid2Coach, arXiv 2506.00717): trascrizione con timestamp, poi fotogrammi attorno ai passi, poi modello visivo. Filtrare la pubblicità del creator [NV, letto in file 05].

### Locale su PC Windows
- Qwen2.5-VL 7B Q4: circa 6 GB di VRAM per i pesi, più contesto. Con `num_ctx` alto Ollama occupa molta più memoria (un caso riportato: 70 GB per un 7B con contesto di 128K) [NV]. Abbassare il contesto a 4096–8192.
- Gemma 3 12B Q4: 8–10 GB. Una GPU da 12 GB è il minimo consigliato [stima].
- Un video va come sequenza di immagini: 1 fotogramma al secondo, a risoluzione bassa [NV].
- Nessuna fonte ha dati specifici per Windows [NV].

## Novità e tendenze
- I modelli piccoli con visione sono molto più economici per fotogramma. Il costo dipende dai token per immagine, non dal modello in sé.
- Gemma 4 12B (non Gemma 3) è uscito con un encoder video [NV]. Non usare i suoi numeri per Gemma 3.

## Cosa consiglio
1. **Tenere Gemini sul video** come motore principale. Per gli esercizi (movimento e tecnica) è la scelta migliore. Non sostituirlo con fotogrammi.
2. **Piano B gratuito già pronto**: Whisper su Workers AI per l'audio (circa 47 neuroni al minuto, dentro il gratuito) + un modello di visione su 6–8 fotogrammi (Llama 3.2 Vision o Gemma 3 12B su Workers AI). Costo: 0 $ entro circa 70 reel al giorno [stima].
3. **Fotogrammi nel browser del telefono** (canvas su un `<video>`), così non serve ffmpeg né un server. Da provare su iPhone. Se non funziona, usare Cloudflare Containers solo quando il budget del piano Workers Paid (5 $/mese) è già deciso.
4. **Test di confronto su 10 reel di trainer**: Gemini contro Whisper + Llama 4 Scout contro Gemma 3 12B. Valutare su tre punti: la tecnica è descritta giusta, il consiglio è preso dal creator e non è pubblicità, i timestamp sono corretti. Registrare i risultati qui.
5. **Locale su PC**: utile solo se il PC ha almeno 12 GB di VRAM. Non fare affidamento su di esso per la produzione.
6. **Non adottare ora**: OpenRouter e Groq come riserva fissa. I loro limiti non sono verificati e i loro host non sono raggiungibili da questo ambiente. Riprovare quando l'host è autorizzato.
7. **Prima di tutto, leggere i limiti veri**: il dato di Gemini in AI Studio, il limite di Whisper su Workers AI (non trovato) e il numero di token per immagine di Llama 3.2 Vision (stima da misurare).

## Domande aperte
- Quanti token costa un'immagine di 512×384 su Llama 3.2 Vision di Workers AI? Serve una chiamata di prova con un fotogramma.
- Gemma 3 12B e Llama 4 Scout accettano davvero immagini su Workers AI? La pagina del modello non è stata letta.
- Il canvas su iPhone Safari estrae fotogrammi da un video caricato dall'utente senza problemi di memoria? Da testare.
- Groq: quali sono i limiti Llama 4 Scout sul piano gratuito oggi? openrouter.ai e console.groq.com non si risolvono da questo ambiente.
- Gemini Flash: quota gratuita reale per modello (da leggere in AI Studio).

## Fonti (URL)
- Cloudflare Workers AI pricing (raw, letta): https://raw.githubusercontent.com/cloudflare/cloudflare-docs/production/src/content/docs/workers-ai/platform/pricing.mdx
- Cloudflare Workers AI limits (raw, letta): https://raw.githubusercontent.com/cloudflare/cloudflare-docs/production/src/content/docs/workers-ai/platform/limits.mdx
- Cloudflare Whisper large-v3-turbo (snippet): https://developers.cloudflare.com/workers-ai/models/whisper-large-v3-turbo
- Cloudflare Llama 3.2 11B Vision (snippet): https://developers.cloudflare.com/ai/models/%40cf/meta/llama-3.2-11b-vision-instruct/
- Cloudflare Workers AI changelog pricing (snippet): https://developers.cloudflare.com/changelog/2025-02-20-updated-pricing-docs
- Cloudflare Stream pricing (snippet): https://developers.cloudflare.com/stream/pricing
- OpenRouter collezione modelli con visione (snippet, non aperta): https://openrouter.ai/collections/vision-models
- OpenRouter video (snippet, non aperta): https://openrouter.ai/docs/features/multimodal/videos
- OpenRouter modelli gratuiti / router (snippet): https://openrouter.ai/openrouter/free
- Groq rate limits (snippet, host non risolto): https://console.groq.com/docs/rate-limits
- Groq vision (snippet): https://console.groq.com/docs/vision
- Groq free tier (terze parti): https://free-llm.com/models/groq-cloud/whisper-large-v3
- Mistral free tier, settembre 2024: https://mistral.ai/news/september-24-release/
- Mistral known limitations (francese): https://docs.mistral.ai/fr/resources/known-limitations
- Mistral models overview: https://docs.mistral.ai/getting-started/models/models%5Foverview
- Gemini rate limits (snippet): https://ai.google.dev/gemini-api/docs/rate-limits
- Qwen2.5-VL 7B (terze parti, numeri VRAM): https://huggingface.co/Qwen/Qwen2.5-VL-7B-Instruct
- Gemma 3 hardware (terze parti): https://llmhardware.io/guides/gemma3-hardware-requirements
- Vid2Coach: https://arxiv.org/pdf/2506.00717
- Per il contesto Gemini e il lavoro precedente: `docs/knowledge/divisione-social/05-trascrizione-video.md`, `docs/knowledge/divisione-social/16-cloudflare-browser-ai.md`

## Prove dal vivo del capo divisione (2026-12-04, via api.cloudflare.com)
- **Catalogo Workers AI, modelli con `vision: true`**:

  | Modello | Input $/M token | Output $/M token | Note |
  |---|---|---|---|
  | `@cf/meta/llama-3.2-11b-vision-instruct` | 0,0485 | 0,676 | |
  | `@cf/google/gemma-4-26b-a4b-it` | 0,10 | 0,30 | MoE, ragionamento, contesto 256k |
  | `@cf/meta/llama-4-scout-17b-16e-instruct` | 0,27 | 0,85 | |
  | `@cf/mistralai/mistral-small-3.1-24b-instruct` | 0,351 | 0,555 | |
  | `@cf/qwen/qwen3.8-27b` | | | |
  | `@cf/moondream/moondream3.1-9B-A2B` | | | image-to-text |
  | `@cf/cloudflare/clef-flash` | | | modello "di decisione": restituisce probabilità su opzioni date, non testo libero. **Video NON accettato** dallo schema (solo testo e immagini); il video lo legge solo `clef-omni` (dossier `49`, provato dal vivo) |
  | `@cf/cloudflare/clef-omni` | | | come clef-flash, legge **anche video e audio** |

  `clef-flash` e `clef-omni` potrebbero servire a classificare un reel (è un tutorial? quale esercizio?) senza Gemini [NV formato d'ingresso video].
- **Test Gemma 4 26B su un fotogramma** (squat generato con flux-1-schnell, con errori voluti: ginocchia in valgo, talloni sollevati):
  - risposta corretta in italiano con 5 errori e 5 correzioni; ha riconosciuto valgismo, busto inclinato e talloni;
  - **45 neuroni** per immagine + risposta (314 token di input, 1.552 di output di cui gran parte ragionamento), circa 30 s;
  - con `max_tokens` 400 la risposta esce vuota, perché il ragionamento consuma i token: servono ≥2.000.
- **Stima:** 6–8 fotogrammi di un reel in una sola chiamata ≈ 60–120 neuroni, + Whisper 47/min, quindi **≈60–80 reel/giorno nei 10.000 neuroni gratuiti**.
- **Limite:** il Worker non ha ffmpeg, quindi i fotogrammi vanno estratti altrove. Possibilità: miniatura Apify, Cloudflare Media Transformations (da verificare) o PC Windows.

### Test `@cf/cloudflare/clef-flash` come filtro delle didascalie (2026-12-04)
**Chiamata** (formato verificato):

```json
{
  "model": "clef-flash",
  "state": {"caption": "..."},
  "questions": {
    "tutorial": {"type": "noul", "instructions": "Does this caption describe an actionable exercise technique, training or nutrition tip?"},
    "tipo": {"type": "choice", "instructions": "Classify the reel", "criteria": {"tecnica": "...", "nutrizione": "...", "promo": "...", "vita": "..."}}
  }
}
```

**Esiti:**

| Didascalia di prova | tutorial | tipo |
|---|---|---|
| "3 cues to fix knee cave in your squat…" | 0,93 | tecnica (0,96) |
| "Use code JEFF20 for 20% off… protein powder" | 0,04 | promo (0,95) |
| "Vlog: my morning routine…" | 0,07 | vita (0,93) |

- Tempo: 0,4–1,1 s; circa 280 token di input, 0 di output; prezzo di listino 0,038 $/M token, quindi trascurabile e dentro i neuroni gratuiti.
- Lo schema API non mostra come passare un video (il campo `state` è testo o JSON). L'input video dichiarato nella descrizione è [NV].
- **Uso consigliato:** filtrare le didascalie (da Apify, Make/Windsor o oEmbed lato utente) e mandare a Gemini o Whisper solo i reel con `tutorial` ≥ 0,6.
