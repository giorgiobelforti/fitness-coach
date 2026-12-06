---
tipo: fonte
aggiornato: 2026-12-06
fonti: [raw/ricerche-2026-12/youtube.md]
stato: attuale
---

# YouTube: come far leggere i video al coach (ricerca del 2026-12-03)

## In breve
- Scelta migliore: Gemini con l'URL YouTube pubblico. Google scarica il video, quindi il blocco degli IP datacenter non conta. Una chiamata dà trascrizione e analisi visiva della tecnica.
- Per trovare i nuovi video: YouTube Data API (quota gratuita) oppure feed RSS come riserva.
- Trascrizioni a pagamento come riserva: TranscriptAPI, Supadata, ScrapeCreators, Apify.
- Problema noto: dal Worker di Cloudflare arriva 400 "User location is not supported" da alcuni data center.
- Raccomandazione: cron sul Worker, Data API, Gemini Flash con URL, JSON. Gratis fino a 8 ore di video al giorno.

## Dati chiave
| Dato | Valore | [V]/[NV] | Data |
|---|---|---|---|
| Gemini free tier | fino a 8 ore di video YouTube al giorno; un video per richiesta | [NV] | 2026-12-03 |
| Gemini a pagamento | Gemini 3 Flash circa 0,50 $/M token input; circa 0,17–0,20 $ per ora di video | [NV] | 2026-12-03 |
| Token per video | circa 70 token per fotogramma a 1 fps; audio circa 25 token/s; circa 340k token per ora | [NV] | 2026-12-03 |
| YouTube Data API | quota 10.000 unità al giorno; `playlistItems.list` costa 1; `search.list` costa 100 | [NV] | 2026-12-03 |
| 20 canali ogni ora | circa 480 unità al giorno | [NV] calcolo | 2026-12-03 |
| RSS dei video | circa 15 video recenti; 404 intermittenti nel 2026 | [NV] | 2026-12-03 |
| Errore Gemini dal Worker | 400 "User location is not supported" da alcuni data center | [NV] | 2026-12-03 |
| Webshare proxy | 3,50 $/GB; il piano free dà 407 | [NV] | 2026-12-03 |
| TranscriptAPI | 100 crediti gratis; 5 $/mese per 1.000 | [NV] | 2026-12-03 |
| Supadata | 100 al mese gratis; 5 $/mese per 300; 17 $/mese per 3.000 | [NV] | 2026-12-03 |
| ScrapeCreators | 100 crediti gratis; 47 $ per 25.000 (non scadono) | [NV] | 2026-12-03 |

## Conclusioni e raccomandazioni della fonte
- Cron sul Worker: Data API (gratis), poi Gemini Flash con URL YouTube, che restituisce JSON (trascrizione riassunta, consigli, tecnica con timestamp). Archivio, poi il coach lo usa.
- Riserva: TranscriptAPI o ScrapeCreators, più Claude per riassumere.
- Script `tools/ricerca-trainer/` (yt-dlp sul PC Windows di casa): funziona, ma serve il PC acceso. Utile per le raccolte in blocco.
- Da verificare prima di costruire: gli ID dei modelli attuali, i limiti del free tier, e se `mediaResolution` funziona insieme a `file_uri` YouTube.
- Claude non guarda i video: da questa sessione cloud `youtube.com` è bloccato.

## Contraddizioni e dubbi
- Gemini "gratis" (questa fonte) contro la quota che si esaurisce in giornata (429), i 503 sui modelli nuovi e il 404 di `gemini-2.5-flash` (vedi [README](README-knowledge-2026-12-04.md)).
- La Data API è indicata come via gratuita, ma serve una chiave YouTube vera: la chiave di AI Studio dà 401 (vedi [README](README-knowledge-2026-12-04.md)).
- Il feed RSS è riserva qui, ma il Worker lo usa già come unica fonte senza chiave.
- Il dossier [63](63-revisione-brief-v4.md) (n. 1) dice che la chiamata Gemini dal Worker è a rischio. La raccomandazione resta comunque il cron sul Worker.
- Il dossier [63](63-revisione-brief-v4.md) (n. 2) propone Gemini anche per leggere gli screenshot: da escludere dal free tier.

## Pagine wiki collegate
- [YouTube](../entita/youtube.md), [Gemini](../entita/gemini.md), [Gemini free tier UE](../concetti/gemini-free-tier-ue.md)
- [Trascrizione video](../concetti/trascrizione-video.md), [Sottotitoli nativi](../concetti/sottotitoli-nativi.md)
- [TranscriptFetch](../entita/transcriptfetch.md), [Supadata](../entita/supadata.md), [ScrapeCreators](../entita/scrapecreators.md), [yt-dlp](../entita/yt-dlp.md), [PC Windows](../entita/pc-windows.md), [GitHub Actions](../entita/github-actions.md)
- [Limiti dell'ambiente di ricerca](../concetti/limiti-ambiente-ricerca.md)
- [Creator](../creator.md), [Costi](../costi.md), [Roadmap](../roadmap.md)

## Fonte grezza
[raw/ricerche-2026-12/youtube.md](../../raw/ricerche-2026-12/youtube.md)
