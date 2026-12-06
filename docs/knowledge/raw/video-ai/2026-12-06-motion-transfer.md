# Motion transfer: il movimento da un video reale, l'aspetto dalle foto (2026-12-06)

- **Data:** 2026-12-06
- **Autore:** agente `esperto-video-ai`. Nessun sotto-agente: in questa sessione mancava lo strumento.
- **Metodo:** 7 ricerche web (snippet). `fal.ai`, `replicate.com`, `kling.ai` e `runwayml.com` **non sono raggiungibili** da questo container: tutti i prezzi sono [NV], ma molti vengono dagli snippet delle pagine dei modelli fal.
- Aggiorna i dati del 3/12 in `raw/ricerche-2026-12/video-esercizi.md`.

## Sintesi
1. Per i movimenti di tutto il corpo le rassegne mettono al primo posto **Kling Motion Control**. Kling stessa (report tecnico, quindi di parte) dichiara di battere Wan-Animate, Runway Act-Two e Dreamina in 150 confronti [NV].
2. **Wan 2.2 Animate** (open, Apache 2.0) è il più economico, ma ha un movimento "più piatto e rigido" [NV].
3. **Runway Act-Two** è pensato per viso e recitazione, ed è debole sul corpo intero (arti "gommosi", piedi che galleggiano) [NV].
4. **Viggle** è stilizzato, non fotorealistico [NV].
5. **Gemini Omni Flash** accetterebbe un video di riferimento ("using the movement from the reference video"), ma il caricamento di video è **vietato in SEE, Svizzera e Regno Unito** [V, gemini-skills]. Per un utente in Italia non è una strada.
6. Il limite di fondo: per ogni esercizio serve **un video di riferimento** girato con la stessa inquadratura che vogliamo (45° o di lato) e con **diritti d'uso**. Per 77 esercizi è il vero costo nascosto, in tempo e in rischio legale.

## Strumenti

| Strumento | Endpoint | Prezzo | Input | Limiti | Stato |
|---|---|---|---|---|---|
| Kling v3 Motion Control **Standard** (fal) | `fal-ai/kling-video/v3/standard/motion-control` | 0,126 $/s (5 s = 0,63 $) [NV, pagina fal via snippet] | `image_url` (personaggio) + video di riferimento + `prompt`; orientamento `image`/`video` nella 2.6 | clip di riferimento 3–30 s, ripresa unica senza tagli né movimenti di camera, una sola persona dominante; inquadratura dell'immagine uguale a quella del video (corpo intero ↔ corpo intero) [NV, guida Kling] | attivo |
| Kling v3 Motion Control Pro (fal) | `…/v3/pro/motion-control` | 0,168 $/s [NV] | idem | idem | attivo |
| Kling v2.6 Motion Control Standard (fal) | `fal-ai/kling-video/v2.6/standard/motion-control` | 0,07 $/s [NV]; Pro 0,112 $/s [NV] | idem | movimento max 10 s? [NV, snippet troncato] | attivo |
| Wan 2.2 Animate Move (fal) | `fal-ai/wan/v2.2-14b/animate/move` | 0,04 $/s a 480p, 0,06 a 580p, 0,08 a 720p, conteggiati a 16 fps (un video a 30 fps costa di più) [NV, pagina fal] | immagine + video | qualità inferiore a Kling | attivo |
| Wan 3.0 | image-to-video 0,05–0,20 $/s [NV] | — | per l'animate non c'è un prezzo confermato | incerto |
| Runway Act-Two (API Runway) | `act_two` | 5 crediti/s = 0,05 $/s (1 credito = 0,01 $) [NV, documentazione Runway via snippet] | video "performance" + immagine del personaggio | debole sul corpo intero | attivo |
| Viggle | — | API non trovata | — | stilizzato | non adatto |
| Gemini Omni (video di riferimento) | `gemini-omni-1.2-flash` | 0,07 $/s | immagini + fino a 3 video di 3 s | **vietato in SEE/CH/UK** | escluso |

## API fal (coda asincrona) [NV, documentazione fal via snippet]
- **Invio:** `POST https://queue.fal.run/<model_id>` con l'intestazione `Authorization: Key <FAL_KEY>`. La risposta contiene `request_id`, `status_url`, `response_url` e `cancel_url`: usare questi, senza costruirli a mano.
- **Stato:** `GET status_url` risponde 202 mentre la richiesta è in coda o in corso, 200 alla fine. Lo stato `COMPLETED` vale **anche per gli errori**: va letto il corpo della risposta. Si può usare anche un webhook.
- **Risultato:** `GET response_url`, conservato **1 ora**: scaricare subito il video.
- Si adatta al nostro cron di un minuto: si salva il `request_id` nel Durable Object.

## Rischi
- **Diritti sul video di riferimento:** scaricare da YouTube viola i ToS (vedi `wiki/concetti/termini-e-rischi-legali.md`). Le alternative pulite sono:
  - clip stock con licenza gratuita (Coverr: nessuna attribuzione; Mixkit License) [NV];
  - un trainer o un amico che filma con consenso;
  - l'utente stesso.
- **Privacy:** le foto del viso vanno a fal e da lì al fornitore del modello (Kling è di Kuaishou). È un terzo soggetto in più rispetto a Google.
- **Inquadratura vincolata al clip:** se il clip è di lato, il video sarà di lato. Per avere i 45° serve un clip a 45°.

## Fonti
- https://fal.ai/kling-motion-control ; https://fal.ai/models/fal-ai/kling-video/v3/pro/motion-control ; https://fal.ai/models/fal-ai/kling-video/v2.6/standard/motion-control ; https://fal.ai/models/fal-ai/kling-video/v3/standard/motion-control/llms.txt [NV]
- https://models.litellm.ai/models/kling-video-v2.6-pro-motion-control [NV]
- https://www.alphaxiv.org/abs/2603.03160 (Kling-MotionControl Technical Report) [NV]
- https://kling.ai/quickstart/motion-control-user-guide ; https://www.eachlabs.ai/blog/kling-3-motion-control-step-by-step ; https://www.atlascloud.ai/blog/tips/kling-ai-motion-control [NV]
- https://fal.ai/models/fal-ai/wan/v2.2-14b/animate/move ; https://aireiter.com/blog/wan2-2-animate-guide ; https://aivideoatlas.com/pricing/wan/ [NV]
- https://docs.dev.runwayml.com/guides/pricing/ ; https://docs.dev.runwayml.com/usage/billing [NV]
- https://dreamina.capcut.com/ai-video/best-ai-dance-motion-transfer-generators-2026 ; https://echonos.ai/blog/viggle-ai-alternative [NV]
- https://fal.ai/docs/documentation/model-apis/queue ; https://fal.ai/docs/api-reference/inference-api/queue/status.md [NV]
- https://github.com/google-gemini/gemini-skills/blob/main/skills/gemini-omni-flash-api/SKILL.md (restrizione SEE) [V]
