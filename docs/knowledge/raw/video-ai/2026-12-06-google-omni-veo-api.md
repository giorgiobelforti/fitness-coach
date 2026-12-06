# Video con l'API Gemini: Veo 3.1 chiuso, Gemini Omni Flash al suo posto (2026-12-06)

- **Data:** 2026-12-06
- **Autore:** agente `esperto-video-ai` (sessione Claude Code). La delega ai `ricercatore-social` non era possibile: in questa sessione l'agente non aveva lo strumento per lanciare sotto-agenti. Il dossier l'ha scritto direttamente l'esperto.
- **Metodo:** 14 ricerche web (solo sintesi degli snippet). Lettura **diretta** di due repository ufficiali Google clonati con git:
  - `google-gemini/gemini-skills`, commit `74ef0a6`, 3/12/2026: `skills/gemini-api-dev/SKILL.md`, `references/migration.md`, `skills/gemini-omni-flash-api/SKILL.md` e `scripts/video/generate_video.py`;
  - `google-gemini/gemini-api-cli`, 4/12/2026: `internal/cli/agent/intent_video.go` e `internal/sdk/models/interactions/*.go`, i tipi generati dalla specifica OpenAPI.
- **Rete:** da questo container `ai.google.dev`, `aistudio.google.com`, `fal.ai` e `replicate.com` **non sono raggiungibili** (né con curl né con WebFetch). GitHub sì, via git.
- **Legenda:** [V] = letto in un file ufficiale Google (repo sopra). [NV] = solo snippet o siti di terze parti.

## Sintesi
1. **Veo non è più nell'API Gemini.** I tre modelli preview `veo-3.1-generate-preview`, `veo-3.1-fast-generate-preview` e `veo-3.1-lite-generate-preview` sono stati chiusi il **22/10/2026**: lo riportano le sintesi della pagina ufficiale `ai.google.dev/gemini-api/docs/video` [NV] e diversi siti terzi [NV]. Coerente con questo, l'elenco ufficiale dei modelli attuali (gemini-skills, 3/12/2026) **non contiene nessun Veo**: per il video c'è solo `gemini-omni-1.2-flash` [V]. Veo 3.1 GA (`veo-3.1-generate-001`) resta su Vertex AI / "Gemini Enterprise Agent Platform", con progetto Google Cloud e autenticazione diversa [NV].
2. **Il sostituto è `gemini-omni-1.2-flash`** [V], GA. Si chiama con l'**Interactions API** (`POST /v1/interactions`), non con `predictLongRunning` [V]. Fa:
   - testo → video;
   - primo fotogramma → video;
   - primo + ultimo fotogramma (3–10 s);
   - immagini di riferimento (fino a 6);
   - video di riferimento (fino a 3, nuove generazioni);
   - modifica ed estensione di un video (fino a 30 s in totale).
3. **Limite regionale decisivo per noi** [V]: "Uploading videos to use for video edits, extensions, or references is NOT available in the EEA, Switzerland, the United Kingdom". L'utente è in Italia, quindi il motion transfer con Omni (video del trainer come riferimento) **non è disponibile**. Restano consentiti immagini di riferimento, fotogrammi iniziale e finale, ed estensione e modifica dei video **generati da Omni** [NV, pagina ufficiale via snippet].
4. **Formati:** solo `16:9` (predefinito) o `9:16` [V]. Niente 1:1: l'app deve ritagliare il centro.
5. **Prezzo:** 0,07 $/s a 720p, annunciato nel blog Google ("30% in meno di Omni 1.1") [NV, snippet del blog ufficiale]. Base: 12 $ per milione di token video in uscita [NV]. 1080p circa 0,104 $/s, 360p circa 0,023 $/s, 4K circa 0,209 $/s [NV, terze parti]. Nessun livello gratuito [NV].

## Parametri esatti (Interactions API, REST) [V salvo dove indicato]

| Campo | Valori | Note |
|---|---|---|
| Endpoint | `POST https://generativelanguage.googleapis.com/v1/interactions` (oppure `/v1beta/interactions`) | intestazione `x-goog-api-key` [V da migration.md; intestazione come nel nostro Worker] |
| `model` | `"gemini-omni-1.2-flash"` | `gemini-omni-1.1-flash` è reindirizzato a 1.2 dal 3/12/2026 [NV] |
| `background` | `true` | il CLI ufficiale lo mette **sempre** per il video [V] (`intentVideoPreset`) |
| `stream` | `false` | [V] |
| `store` | predefinito `true`; serve per `background` e `previous_interaction_id` | conservazione 55 giorni a pagamento [V] |
| `input` | lista di contenuti `{type:"image", uri:"files/…", mime_type}` oppure `{type:"image", data:"<base64>", mime_type}`, poi `{type:"text", text:"…"}` | il **ruolo** delle immagini si dice a parole e conta l'**ordine**: "Use the first image as the starting frame and the second image as the final frame". I tag `<FIRST_FRAME>` e `<IMAGE_REF_N>` sono deprecati [V] |
| `response_format.type` | `"video"` | [V] |
| `response_format.aspect_ratio` | `"16:9"` \| `"9:16"` | [V] enum |
| `response_format.duration` | `"3s"`…`"15s"` (predefinito `"10s"`); **max `"10s"` con primo+ultimo fotogramma** o estensione | [V] |
| `response_format.resolution` | `"360p"` \| `"720p"` (predefinita) \| `"1080p"` \| `"4k"` | 1080p e 4K sono upscale [NV] |
| `response_format.delivery` | `"uri"` \| `"inline"` | [V] |
| `generation_config.video_config.task` | `text_to_video`, `image_to_video`, `reference_to_video`, `edit`, `extend`, `upscale` | **solo come ripiego**, se il linguaggio naturale non basta [V] |
| `generation_config.seed` | intero | [V] esiste nello schema; effetto sul video non verificato |
| `previous_interaction_id` | id di un video Omni | per estendere o modificare un video **generato** (consentito in UE) [V/NV] |
| Polling | `GET /v1/interactions/{id}` | stati: `queued`, `in_progress`, `completed`, `failed`, `cancelled`, `incomplete`, `budget_exceeded`, `requires_action` [V]. Il CLI interroga ogni 5 s con backoff ×1,5 fino a 30 s, timeout 15 min [V] |
| Risultato | `steps[]` → `model_output` → `content[]` con `type:"video"`, `uri` o `data` | si scarica l'URI con la chiave [V; dettaglio download NV] |
| Tempi | la maggior parte delle chiamate in 40–90 s | [NV, recensione] |

Caricamento dei file: Files API, poi polling fino ad `ACTIVE` [V]. In alternativa i dati inline in base64, ammessi dallo schema `data` [V]. Per immagini da circa 1 MB l'inline evita un passaggio.

## Regole di prompting ufficiali (SKILL.md Omni) [V]
- Di default Omni fa **più inquadrature** e costruisce una piccola narrazione. Bisogna chiedere "In a single continuous shot / No scene cuts".
- Gli eventi si fissano nel tempo con timecode tra parentesi: `[0-2s] … [2-4s] …`.
- Prompt **semplici**: "Overly descriptive prompts can lead to unintended changes" (detto per le modifiche).
- Negativi brevi: "No dialogue", "No embellishments".
- L'audio si genera da solo: chiedere "No music, no dialogue" oppure toglierlo dopo.
- Loop: lo **stesso** fotogramma come iniziale e finale ("Use this image as both the starting frame and the final frame").
- Primo + ultimo fotogramma: "does not promise an exact path, the model invents the motion between endpoints" [NV, recensione].

## Altre restrizioni
- Niente immagini di **minori** in SEE, Svizzera e Regno Unito [NV, pagina ufficiale via snippet].
- "Certain recognizable people" bloccati ovunque [NV]. Un utente privato adulto non rientra in questa categoria.
- Un video caricato e poi modificato o esteso, se finisce senza output (`total_output_tokens: 0`), è con buona probabilità il blocco regionale [V].

## Veo 3.1 GA su Vertex (solo piano C)
- `veo-3.1-generate-001`, GA dal 17/11/2025 [NV].
- Immagini di riferimento → video **solo da 8 s** [NV, documentazione Vertex in cinese].
- Circa 0,40 $/s [NV].
- Serve un progetto Google Cloud con fatturazione e un account di servizio o la "express mode": è un'altra chiave, non la nostra chiave AI Studio [NV].
- Non conviene: costa circa 6 volte Omni.

## Scoperta collaterale sul nostro Worker [V]
`worker/src/libraryStore.ts` ha `DEFAULT_GEMINI_MODEL = 'gemini-2.5-flash'` e usa `:generateContent`. La guida ufficiale del 3/12/2026 dice che `gemini-2.5-*` è "legacy and deprecated" e che gli attuali sono `gemini-4-hydrogen`, `gemini-3.5-flash-lite` e altri. Il Worker ha già il cambio automatico di modello (`chooseFlashModel`), quindi non è un guasto, ma va tenuto d'occhio.

## Fonti
- https://github.com/google-gemini/gemini-skills (skills/gemini-api-dev, skills/gemini-omni-flash-api), commit 74ef0a6, 2026-12-03 [V]
- https://github.com/google-gemini/gemini-api-cli (intent_video.go, models/interactions), 2026-12-04 [V]
- https://ai.google.dev/gemini-api/docs/video ; https://ai.google.dev/gemini-api/docs/omni ; https://aistudio.google.com/docs/omni (non raggiungibili, solo snippet) [NV]
- https://blog.google/innovation-and-ai/technology/developers-tools/introducing-gemini-omni-1-2-flash/ (snippet: 0,07 $/s a 720p) [NV]
- https://kompozy.io/news/veo-3-1-api-gemini-deprecation ; https://aiidelist.com/blog/veo-3-1-preview-api-shutdown-omni-flash-migration ; https://github.com/benderandrew069/google-veo-3-api-status-2026 [NV]
- https://www.eesel.ai/blog/gemini-omni-1-2-flash-pricing ; https://www.wireflow.ai/blog/gemini-omni-flash-1-2-pricing ; https://mxchat.ai/gemini-omni-pricing-1-2-flash-test/ [NV]
- https://blog.segmind.com/gemini-omni-1-2-flash-review/ ; https://zooop.ai/blog/gemini-omni-flash-review [NV]
- https://docs.cloud.google.com/vertex-ai/generative-ai/docs/models/veo/3-1-generate [NV]
