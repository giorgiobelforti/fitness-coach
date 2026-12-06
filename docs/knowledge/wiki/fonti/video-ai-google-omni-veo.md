---
tipo: fonte
aggiornato: 2026-12-06
fonti: [raw/video-ai/2026-12-06-google-omni-veo-api.md]
stato: attuale
---

# Video con l'API Gemini: Veo chiuso, Gemini Omni Flash (2026-12-06)

## In breve
- Veo 3.1 preview è chiuso nell'API Gemini dal 22/10/2026 [NV]. Nell'elenco ufficiale dei modelli (gemini-skills, 3/12/2026) c'è solo `gemini-omni-1.2-flash` per il video [V].
- Omni si chiama con `POST /v1/interactions`, con `background: true` e poi polling su `GET /v1/interactions/{id}` [V].
- Parametri: `response_format` = {type "video", aspect_ratio "16:9"|"9:16", duration "3s"–"15s" (al massimo 10 s con primo+ultimo fotogramma), resolution 360p/720p/1080p/4k} [V].
- Fino a 6 immagini di riferimento; il ruolo di ogni immagine si dice a parole, in ordine [V].
- **In SEE/CH/UK non si possono caricare video** (né per modifica, né per estensione, né come riferimento) [V]. Niente motion transfer con Google per l'utente in Italia.
- Prezzo: 0,07 $/s a 720p (blog ufficiale, snippet) [NV]; circa 0,104 $/s a 1080p [NV].
- Veo 3.1 GA resta solo su Vertex, a circa 0,40 $/s [NV].
- Scoperta collaterale: il modello predefinito del Worker, `gemini-2.5-flash`, risulta deprecato nella guida ufficiale [V].

## Pagine wiki collegate
- [Strategia video AI](../analisi/strategia-video-ai.md), [Video degli esercizi](../concetti/video-esercizi.md), [Costi](../costi.md)

## Fonte grezza
[raw/video-ai/2026-12-06-google-omni-veo-api.md](../../raw/video-ai/2026-12-06-google-omni-veo-api.md)
