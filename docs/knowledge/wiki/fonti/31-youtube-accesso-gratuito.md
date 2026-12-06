---
tipo: fonte
aggiornato: 2026-12-06
fonti: [raw/divisione-social/31-youtube-accesso-gratuito.md]
stato: da-verificare
---

# YouTube: accesso gratuito ai contenuti di trainer e nutrizionisti

## In breve
- La via più economica resta Gemini con URL YouTube pubblico: il free tier copre circa 8 ore di video al giorno [V snippet, NV doc ufficiale].
- Il Worker Cloudflare riceve spesso `400 User location is not supported` da Gemini. Da PC di casa il problema probabilmente non c'è [NV].
- Le trascrizioni dirette da IP cloud sono bloccate (youtube-transcript-api da AWS, issue #593).
- La YouTube Data API è gratis, con 10.000 unità al giorno: serve per trovare i nuovi video.
- Non esiste una via gratuita e legale per scaricare sottotitoli di video altrui via API ufficiale.

## Dati chiave

| Dato | Valore | [V]/[NV] | Data |
|---|---|---|---|
| Gemini free tier, video YouTube | 8 ore di video al giorno | [V] snippet, [NV] doc | 2026-12-04 |
| Gemini a pagamento | Circa 0,17-0,20 $ per ora di video con Gemini 3 Flash; nessun limite di durata | [NV] terza parte | 2026-12-04 |
| Gemini: video per richiesta | Fino a 10 (Gemini 2.5+) | [V] snippet | 2026-12-04 |
| Gemini Flash-Lite free | Circa 500 richieste al giorno e 10 RPM, fonti in conflitto | [NV] | 2026-12-04 |
| YouTube Data API, quota | 10.000 unità al giorno; `playlistItems.list` costa 1 unità | [V] snippet | 2026-12-04 |
| `search.list` | 100 unità a chiamata: da evitare | [NV] | 2026-12-04 |
| `captions.download` | 200 unità, solo per i propri video | [V] snippet | 2026-12-04 |
| Supadata free | 100 crediti al mese; paid da circa 5 $ al mese; 1 richiesta al secondo | [V] snippet, [NV] pagina prezzi | 2026-12-04 |
| Webshare proxy residenziale | Circa 3,50 $ per GB; piano free dà 407 | [NV] da youtube.md; [V] issue #593 | 2026-12-04 |
| Volume ipotetico | 300 video da 15 min = 75 ore al mese, circa 13 $ al mese a 0,17 $/ora | [NV] ipotesi | 2026-12-04 |

## Per noi
- Non cambiare il Worker per l'estrazione. Spostare la chiamata Gemini a un job esterno (GitHub Actions o PC di casa) che scrive il JSON nel Worker o su storage. Prima verificare su AI Studio che Flash-Lite con URL YouTube risponda da GitHub Actions.
- Trovare i video con la Data API (playlist uploads). Cache per ID video: non rielaborare mai due volte lo stesso video.
- Priorità ai trainer e nutrizionisti più usati. Usare `mediaResolution: LOW` per i video lunghi.
- Test da fare da PC: un URL Gemini, un Shorts, un video di 15 minuti. Misurare token e tempo.
- Non usare l'account principale né NotebookLM come pipeline. Non salvare trascrizioni integrali: solo sintesi con timestamp e consigli.

## Contraddizioni e dubbi
- Limiti Gemini: le pagine ufficiali non erano raggiungibili. Il numero di richieste di Flash-Lite è diverso tra le fonti.
- Il free tier Gemini cambia spesso: i numeri vanno riletti ogni mese.
- Trascrizioni dal cloud: anche cambiando IP la libreria può tornare vuota, perché YouTube richiede il PO Token (risposta HTTP 200 con corpo vuoto).
- yt-dlp per i sottotitoli richiede un PO Token legato al video, che scade dopo ore: fragile.
- Feed RSS dei canali: 404 intermittenti segnalati nel 2026. Solo riserva.
- GitHub Actions: YouTube blocca lo scraping diretto dagli IP GitHub; Gemini da lì non è verificato [NV].

## Correzioni successive
Nessuna sezione di verifica o ondata successiva in questa fonte.

## Pagine wiki collegate
- [YouTube](../entita/youtube.md), [Gemini](../entita/gemini.md), [Gemini free tier UE](../concetti/gemini-free-tier-ue.md), [Gemini a pagamento](../concetti/crediti-gratuiti.md)
- [Supadata](../entita/supadata.md), [yt-dlp](../entita/yt-dlp.md), [GitHub Actions](../entita/github-actions.md), [Cloudflare Workers AI](../entita/workers-ai.md)
- [Sottotitoli nativi](../concetti/sottotitoli-nativi.md), [Trascrizione video](../concetti/trascrizione-video.md), [Blocco IP datacenter](../concetti/blocco-ip-datacenter.md)
- [Costi](../costi.md), [Strategia social](../analisi/strategia-social.md)

## Fonte grezza
[raw/divisione-social/31-youtube-accesso-gratuito.md](../../raw/divisione-social/31-youtube-accesso-gratuito.md)
