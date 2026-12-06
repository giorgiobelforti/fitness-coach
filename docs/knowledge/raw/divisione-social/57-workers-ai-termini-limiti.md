# 57 – Workers AI: termini, limiti e deprecazioni (alternativa a Gemini per l'Italia)

Data: 2026-12-04 · Ricercatore: `ricercatore-social` · Tema: Workers AI come alternativa a Gemini. Termini sui dati, limiti, deprecazioni.

Legenda: [V] verificato sul sorgente ufficiale letto (file raw GitHub di `cloudflare/cloudflare-docs`) · [NV] non verificato (snippet di ricerca, terze parti, o pagina non raggiungibile) · [stima] calcolo nostro.

Nota di rete: `developers.cloudflare.com` e `www.cloudflare.com` non si risolvono da questo ambiente (DNS bloccato). Le pagine privacy, termini di servizio e DPA non sono state lette direttamente. Tutti i dati [V] vengono dai file raw su GitHub. Budget web: 9 ricerche, 6 WebFetch (4 riusciti sui raw, 2 falliti per DNS).

## Sintesi
1. **Nessun addestramento sui dati** [V]: la pagina `data-usage` dice che Cloudflare non usa i contenuti del cliente elaborati da Workers AI per addestrare modelli. Vale per input, output, embedding e dati di adattamento.
2. **Conservazione**: per l'inferenza standard input e output non vengono conservati dopo la risposta [V]. Restano eccezioni: R2, KV, Durable Objects, Vectorize, log di AI Gateway, log applicativi, funzioni batch/asincrone e obblighi legali [V].
3. **Dove avviene l'elaborazione: non dichiarato**. La pagina dei dati non dice nulla su UE o regioni [V]. Una ricerca dice che l'inferenza avviene nella città più vicina all'utente [NV]. Per l'UE serve una risposta scritta da Cloudflare.
4. **Limite gratuito**: 10.000 neuroni al giorno, reset alle 00:00 UTC [V]. Oltre il limite non si paga: le richieste danno errore [V]. Per usare più di questo serve Workers Paid (5 $/mese, poi 0,011 $ ogni 1.000 neuroni) [V].
5. **Deprecazioni**: l'avviso del 2026-05-08 ha tolto 18 modelli il 30 maggio 2026, tra cui `@cf/google/gemma-3-12b-it` [V]. Questo modello è citato nel file 47 come riserva: non va più usato. Non esiste una policy di preavviso generale pubblicata [V].

## Tabella: termini e limiti

| Tema | Dato | Stato |
|---|---|---|
| Addestramento con i dati del cliente | No, dichiarato per Workers AI | [V] |
| Conservazione inferenza standard | Non conservati dopo la risposta. Nessun numero in giorni | [V] |
| Eccezioni di conservazione | R2, KV, DO, Vectorize, AI Gateway log/cache, log app, batch, obblighi legali | [V] |
| Elaborazione in UE | Non dichiarata nella pagina dati | [V, assenza] |
| Località "città più vicina" | Dichiarazione di prodotto | [NV] |
| DPA | Esiste (www.cloudflare.com/dpa), versione 6.4 dal 2026-04-03, con clausole SCC | [NV] |
| Piano gratuito | 10.000 neuroni/giorno, reset 00:00 UTC | [V] |
| Oltre il gratuito | Errore, nessun addebito (Free). Workers Paid: 0,011 $/1.000 neuroni | [V] |
| Modelli che richiedono Workers Paid | kimi-k2.6, kimi-k2.7-code, glm-5.2, glm-5.3, glm-5.3-flash, deepseek-v4 (3 varianti), inkling-2-small | [V] |
| Rate limit ASR (Whisper) | 720 richieste/min | [V] |
| Rate limit generazione testo | 300 richieste/min (modelli standard) | [V] |
| Modelli su Workers Paid, fatturazione standard | 20 richieste/min per modello | [V] |
| Modelli su Workers Paid, crediti AI Gateway | 50 richieste/min | [V] |
| Altre categorie | Classificazione immagini 3.000/min, image-to-text 720/min, summarization 1.500/min, classificazione testo 2.000/min, embedding 3.000/min, text-to-image 720/min, traduzione 720/min | [V] |
| Dimensione corpo richiesta | Limite del piano Cloudflare del dominio: Free/Pro 100 MB, Business 200 MB, Enterprise fino a 5 GB (self-serve). Oltre: errore 413 | [V] (pagina Workers, non Workers AI) |
| Limite specifico Workers AI per dimensione | Non trovato | [V, assenza] |
| Timeout | Non trovato | Non trovato |

## Termini dei modelli (licenze)

| Modello | Licenza | Stato |
|---|---|---|
| Llama 3.2 (incluso Vision) | Llama 3.2 Community License di Meta: va allegata, il nome "Llama" è obbligatorio nei modelli derivati, clausola commerciale sopra una soglia di utenti attivi | [NV] (pagina Meta letta solo in snippet) |
| Gemma 3 | Gemma Terms of Use di Google, con policy d'uso vietato | [NV] |
| Gemma 4 | Ha una licenza propria, non i Gemma Terms | [NV] |
| Whisper large-v3-turbo | Licenza MIT attesa, ma non confermata su Workers AI | [NV] |
| Clef (clef, clef-flash, clef-omni) | Pesi Apache 2.0 su Hugging Face (dichiarazione nell'annuncio) | [NV] |
| Clef: "research preview" | Non trovato alcun termine separato per preview | [NV, assenza] |

Nota: la pagina del modello su Workers AI dovrebbe linkare la licenza di ogni modello. Non è stata letta.

## Deprecazioni

**Avviso 2026-05-08 [V]** (changelog Cloudflare, letto via raw):
- Data avviso: 8 maggio 2026. Data deprecazione: 30 maggio 2026. Preavviso effettivo di circa 3 settimane.
- 18 modelli, tra cui: `@cf/google/gemma-3-12b-it`, `@cf/meta/llama-3.1-70b-instruct`, `@cf/meta/llama-3.1-8b-instruct` (e varianti AWQ), `@cf/meta/llama-3-8b-instruct`, `@cf/mistral/mistral-7b-instruct-v0.1`, `@cf/microsoft/phi-2`, `@cf/facebook/bart-large-cnn`, `@cf/moonshotai/kimi-k2.5`, più altri.
- Sostituti consigliati: `@cf/zai-org/glm-4.7-flash`, `@cf/google/gemma-4-26b-a4b-it`, `@cf/moonshotai/kimi-k2.6`.
- Kimi K2.5: la data originale (10 maggio) è stata spostata al 30 maggio. Dal 30 maggio le richieste vanno su K2.6, che costa di più.
- Non è scritto cosa succede alle richieste degli altri modelli dopo la data.
- Le varianti `-fast` e `-lora` restano attive. I modelli LoRA potrebbero essere deprecati in futuro [V].

**Policy di preavviso generale**: non trovata [V, assenza nella pagina]. Gli avvisi sono singoli, con circa 3 settimane di anticipo nel caso citato.

**MeloTTS, deprecazione 2026-11-20**: NON CONFERMATA. Nessun avviso ufficiale trovato. Una fonte terza (fdaytalk) lo indica come ritirato, con sostituto `@cf/deepgram/aura-2-en` [NV, senza data]. Un'altra fonte terza parla di 24 modelli spenti il 2026-11-20 [NV]. Data già passata: verificare nel changelog ufficiale prima di usarlo.

## Altre segnalazioni
- **Incidente riportato** [NV, una sola fonte secondaria, eWEEK]: Cloudflare avrebbe confermato che 155 risposte del modello GLM-5.3 su Workers AI contenevano dati di altri clienti, tra il 27 agosto e il 9 settembre 2026. Il problema sarebbe nell'isolamento dell'infrastruttura condivisa. Da verificare nel comunicato ufficiale di Cloudflare.
- **Clef in preview**: cercati termini specifici, non trovati. Il nome "preview" non appare nelle fonti lette.

## Impatto sugli altri file
- **File 47**: `@cf/google/gemma-3-12b-it` è deprecato dal 30 maggio 2026 [V]. Va tolto dal piano B. Al suo posto: `@cf/google/gemma-4-26b-a4b-it` (già testato nel file 47 su un fotogramma).
- **File 49**: `@cf/thinkingmachines/inkling-2-small` richiede Workers Paid [V]. Non è gratuito come detto nella tabella.
- **File 47**: il limite "LLM 300/min" è confermato [V]. Va aggiunto che i modelli Workers Paid hanno solo 20/min con fatturazione standard [V].

## Cosa consiglio
1. **Per dati personali (peso, salute, nomi) restare su Gemini o sul telefono**. Per contenuti pubblici (reel dei creator) Workers AI è accettabile: nessun addestramento e conservazione minima [V].
2. **Chiedere a Cloudflare per iscritto** dove avviene l'elaborazione (UE o no) e se esistono restrizioni di localizzazione per Workers AI. Il DPA esiste ma la località non è dichiarata [V, assenza].
3. **Non usare modelli nella lista deprecazioni** o che richiedono Workers Paid, se l'obiettivo è il gratuito.
4. **Controllare ogni mese il changelog Workers AI** prima di fissare un modello nel Worker: le date di deprecazione possono cambiare (es. Kimi K2.5).
5. **Per il piano B gratuito**: Whisper (ASR, 720/min) più `gemma-4-26b-a4b-it` su pochi fotogrammi. Da testare con una chiamata reale prima di adottarlo.

## Domande aperte
- Workers AI elabora in UE? Serve risposta scritta da Cloudflare.
- Timeout e dimensione massima per richiesta Workers AI: non trovati nelle pagine lette.
- Licenza Whisper su Workers AI: da confermare nella pagina del modello.
- Data e contenuto dell'avviso MeloTTS: non confermati.
- Dettagli ufficiali dell'incidente GLM-5.3 di agosto-settembre 2026.

## Fonti (URL)
- Workers AI data usage (raw, letta): https://raw.githubusercontent.com/cloudflare/cloudflare-docs/production/src/content/docs/workers-ai/platform/data-usage.mdx
- Workers AI limits (raw, letta): https://raw.githubusercontent.com/cloudflare/cloudflare-docs/production/src/content/docs/workers-ai/platform/limits.mdx
- Workers AI pricing (raw, letta): https://raw.githubusercontent.com/cloudflare/cloudflare-docs/production/src/content/docs/workers-ai/platform/pricing.mdx
- Workers limits, dimensione richiesta (raw, letta): https://raw.githubusercontent.com/cloudflare/cloudflare-docs/production/src/content/docs/workers/platform/limits.mdx
- Changelog deprecazioni 2026-05-08 (raw, letta): https://raw.githubusercontent.com/cloudflare/cloudflare-docs/production/src/content/changelog/workers-ai/2026-05-08-planned-model-deprecations.mdx
- Changelog pagina pubblica (snippet, non letta): https://developers.cloudflare.com/changelog/post/2026-05-08-planned-model-deprecations/
- Changelog modelli che richiedono Workers Paid (snippet): https://developers.cloudflare.com/changelog/post/2026-07-28-models-require-workers-paid/
- Clef annuncio (snippet): https://blog.cloudflare.com/clef-decision-models/
- Clef changelog (snippet): https://developers.cloudflare.com/changelog/post/2026-10-01-clef-workers-ai/
- Trust hub, responsible AI (snippet): https://cloudflare.com/trust-hub/responsible-ai/
- DPA (snippet, non letta): https://www.cloudflare.com/dpa
- Gemma Terms of Use (snippet): https://ai.google.dev/gemma/terms
- Llama 3.2 license (snippet): https://developer.meta.com/ai/llama3_2/license/
- Incidente GLM-5.3 (eWEEK, snippet): https://www.eweek.com/news/cloudflare-ai-data-leak/
- MeloTTS, fonte terza (snippet): https://www.fdaytalk.com/workers-ai-model-deprecations/
- Collegati: `docs/knowledge/divisione-social/47-alternative-gemini-video.md`, `docs/knowledge/divisione-social/49-workers-ai-video.md`

## Prove dal vivo del capo divisione (2026-12-04)
- **MeloTTS deprecato [V, fonte primaria].** La chiamata a `@cf/myshell-ai/melotts` ha restituito l'errore 5028: "Model has been deprecated: @cf/myshell-ai/melotts-v2 was deprecated on 2026-11-20". Il punto 4 sopra è quindi superato. Lezione: i modelli spariscono, e il Worker deve gestire l'errore 5028 passando a un modello di riserva.
- **Whisper large-v3-turbo, dimensione dell'mp4** (corpo JSON con l'mp4 in base64, chiamata REST):

  | Input | Durata | Esito | Neuroni | Tempo |
  |---|---|---|---|---|
  | mp4 da 0,1 MB | 7,5 s | OK | 5,85 | ≈4 s |
  | mp4 da 12,1 MB (JSON 16 MB) | 60 s | OK | 46,8 | 16 s |
  | mp4 da 31,2 MB (JSON ≈42 MB) | 60 s | OK | – | 25 s |

  Un reel normale (5–20 MB) passa senza problemi. Il costo dipende dalla durata, non dal peso del file: **46,7 neuroni/min, confermato su 60 s**.
