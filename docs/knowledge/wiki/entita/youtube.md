---
tipo: entita
aggiornato: 2026-12-06
fonti: [raw/ricerche-2026-12/youtube.md, raw/ricerche-2026-12/README-knowledge-2026-12-04.md, raw/divisione-social/31-youtube-accesso-gratuito.md, raw/divisione-social/20-strategie-ibride.md, raw/divisione-social/21a-crosspost-youtube.md, raw/divisione-social/21b-crosspost-youtube.md, raw/divisione-social/58-gemini-a-pagamento-guida.md, raw/divisione-social/63-revisione-brief-v4.md, raw/divisione-social/64-verifica-brief-v5.md]
stato: da-verificare
---

# YouTube

## In breve
- YouTube è la fonte video più pronta per il coach: 11 dei 13 creator attivi in `creators.ts` hanno già un canale YouTube (dossier 61, [V]).
- Il flusso previsto: trovare i video nuovi (oggi solo con il feed RSS), poi far leggere il video a Gemini con l'URL pubblico. Gemini trascrive e descrive la tecnica in una sola chiamata.
- Stato reale (dicembre 2026): la Biblioteca gira già dal Worker. I modelli Gemini gratuiti danno 404, 503 e 429. Il 2026-12-06 l'utente ha attivato Gemini a pagamento.
- La chiave Gemini di AI Studio non basta per la YouTube Data API (401). Serve una chiave YouTube dedicata.
- L'errore "400 User location is not supported" dal Worker è segnalato nelle ricerche, ma non è comparso nei log della produzione descritti nel README. Da confermare.

## Dati chiave

| Dato | Valore | Fonte | [V]/[NV] | Data |
|---|---|---|---|---|
| Gemini free, video YouTube | fino a 8 ore di video al giorno; un video per richiesta | [youtube.md](../../raw/ricerche-2026-12/youtube.md) (snippet) | [NV] | 2026-12-03 |
| Gemini free, richieste su `gemini-3.8-flash` | 20 al giorno; errore 429 `generate_content_free_tier_requests` | log del 2026-12-06, [58](../fonti/58-gemini-a-pagamento-guida.md) | [V] errore osservato | 2026-12-06 |
| Gemini free, video in 24 ore (Biblioteca) | circa 40 video, poi 429 fino al giorno dopo | [README](../../raw/ricerche-2026-12/README-knowledge-2026-12-04.md) | [V] osservato | dicembre 2026 |
| Gemini 2.5 Flash | 404 "no longer available to new users" | [README](../../raw/ricerche-2026-12/README-knowledge-2026-12-04.md); [63](../fonti/63-revisione-brief-v4.md) dà 9/07/2026 | [V] osservato; data [NV] | dicembre 2026 |
| `gemini-3.8-flash` con chiave gratuita | spesso 503 "high demand"; il Worker prova le alternative lite | [README](../../raw/ricerche-2026-12/README-knowledge-2026-12-04.md) | [V] osservato | dicembre 2026 |
| Gemini a pagamento, Flash | circa 0,50 $ per milione di token input; circa 0,17–0,20 $ per ora di video | [youtube.md](../../raw/ricerche-2026-12/youtube.md) (terza parte) | [NV] | 2026-12-03 |
| Gemini a pagamento, stima mensile | Flash-Lite: circa 1,6–3,3 $ per 300 reel e 100 video YouTube; caso peggiore circa 7 $ | [58](../fonti/58-gemini-a-pagamento-guida.md) | [NV] stima | 2026-12-04 |
| Token video Gemini | circa 70 token per fotogramma a 1 fps; audio circa 25 token/s; circa 340k token per ora | [youtube.md](../../raw/ricerche-2026-12/youtube.md) | [NV] | 2026-12-03 |
| YouTube Data API, quota | 10.000 unità al giorno; `playlistItems.list` costa 1; `search.list` costa 100 | [31](../fonti/31-youtube-accesso-gratuito.md) (snippet) | [NV] | 2026-12-04 |
| Chiave AI Studio su Data API | 401 "API keys are not supported" | [README](../../raw/ricerche-2026-12/README-knowledge-2026-12-04.md) | [V] osservato | dicembre 2026 |
| Feed RSS dei canali | circa 15 video recenti; 404 intermittenti nel 2026 | [youtube.md](../../raw/ricerche-2026-12/youtube.md) | [NV] | 2026-12-03 |
| Errore Gemini dal Worker | 400 "User location is not supported" da alcuni data center | [youtube.md](../../raw/ricerche-2026-12/youtube.md); [63](../fonti/63-revisione-brief-v4.md) | [NV] | 2026-12-03 |
| Creator con canale YouTube | 11 su 13 creator attivi (21 voci totali) | [61](../fonti/61-revisione-brief-v3.md), `worker/src/creators.ts` | [V] | 2026-12-04 |
| Trascrizioni di terzi (riserva) | TranscriptAPI 100 crediti, poi 5 $/mese per 1.000; Supadata 100/mese, poi 5 $ per 300; ScrapeCreators 100 crediti, poi 47 $ per 25.000 | [youtube.md](../../raw/ricerche-2026-12/youtube.md) | [NV] | 2026-12-03 |
| Proxy residenziale (scartato) | Webshare 3,50 $/GB; il piano gratuito dà 407 | [youtube.md](../../raw/ricerche-2026-12/youtube.md) | [NV] | 2026-12-03 |
| Termini API YouTube | dati della Data API da aggiornare o cancellare entro 30 giorni | [strategia](../analisi/strategia-social.md), punto 0.5 | [NV] citato, testo non letto | 2026-12-04 |
| Tetto giornaliero del Worker | 40 video al giorno (`dailyCap`) | [costi](../costi.md) | [V] configurazione | 2026-12-06 |

## Per noi
- Il Worker non deve cambiare per la fonte: la Biblioteca già analizza i video. Il Worker sceglie da solo il modello flash disponibile e riprova quando trova 503.
- Con Gemini a pagamento il limite gratuito di 20 richieste al giorno non dovrebbe più bloccare l'app (limiti del piano a pagamento da controllare in AI Studio). Il tetto resta il `dailyCap` di 40 video al giorno. Il costo atteso è di pochi dollari al mese (vedi sopra).
- Finché non c'è una chiave YouTube vera, la scoperta dei video passa solo dal feed RSS. Con la chiave: playlist "uploads" (`UU…`), che costa 1 unità a chiamata, e cache per ID video, così lo stesso video non viene rielaborato due volte.
- Filtro sui titoli più severo: il primo backfill ha preso vlog e classifiche di integratori. Gemini li segna come "non pertinente" o ne estrae pochi consigli.
- Il Worker salva sintesi, consigli e timestamp. Non salvare trascrizioni integrali. Titoli e descrizioni grezzi dell'API vanno cancellati entro 30 giorni.
- Gli Shorts sono un'ipotesi da provare: prima verificare che Gemini accetti l'URL `/shorts/`, altrimenti usare `watch?v=` con lo stesso ID.
- Questa sessione di ricerca non può aprire YouTube. Per i test reali serve il Worker o il PC di casa.

## Contraddizioni e dubbi
- **Gemini gratuito.** La ricerca dice "8 ore di video al giorno" [NV]. La produzione mostra 429 dopo circa 40 video in 24 ore, 20 richieste al giorno sul modello 3.8 e 503 sui modelli nuovi. Vale la produzione, non lo snippet.
- **Errore 400 dal Worker.** I dossier [63](../fonti/63-revisione-brief-v4.md) e [64](../fonti/64-verifica-brief-v5.md) lo trattano come rischio alto ("G"). Ma la Biblioteca chiama Gemini dal Worker e riceve risposte valide. Da controllare nei log del Worker con l'API Workers Logs.
- **Data API "gratis".** La ricerca e [31](../fonti/31-youtube-accesso-gratuito.md) la presentano come via gratuita. In pratica serve una chiave YouTube dedicata: la chiave AI Studio dà 401.
- **Shorts di Nippard, RP e Squat University.** [20](../fonti/20-strategie-ibride.md) li dà per confermati. [21a](../fonti/21a-crosspost-youtube.md) e [21b](../fonti/21b-crosspost-youtube.md) non hanno potuto verificarli, perché YouTube non era raggiungibile. Trattarli come non verificati.
- **Costo Gemini a pagamento.** La strategia dà 1,6–3,3 $ al mese, [costi](../costi.md) e il dossier 65 dicono circa 2–3 $. Il caso peggiore del dossier 58 è 7 $.
- **Dr Idz.** Il dossier 43 dice "nessun canale YouTube trovato", ma `creators.ts` ha un `youtubeChannelId` per `dr_idz`, confermato nel dossier 29. Il dossier 43 va corretto.
- **Data del 404 di Gemini 2.5.** Il dossier 63 dice 9 luglio 2026. Il README non riporta una data.
- **Limite inline di Gemini.** 100 MB (dossier 10) o 20 MB: non risolto. Il file API arriva a 2 GB per 48 ore.

## Collegamenti
- Entità e concetti: [Gemini](gemini.md), [Gemini free tier UE](../concetti/gemini-free-tier-ue.md), [Trascrizione video](../concetti/trascrizione-video.md), [Deduplica reel e short](../concetti/deduplica-reel-short.md), [Fonti testuali RSS](../concetti/fonti-testuali-rss.md), [Qualità dei consigli](../concetti/qualita-dei-consigli.md), [Video degli esercizi](../concetti/video-esercizi.md), [GitHub Actions](github-actions.md), [PC Windows](pc-windows.md), [yt-dlp](yt-dlp.md)
- Operativi e analisi: [Costi](../costi.md), [Creator](../creator.md), [Roadmap](../roadmap.md), [Strategia social](../analisi/strategia-social.md)
- Pagine fonte: [YouTube, sintesi](../fonti/youtube.md), [31](../fonti/31-youtube-accesso-gratuito.md), [20](../fonti/20-strategie-ibride.md), [21a](../fonti/21a-crosspost-youtube.md), [21b](../fonti/21b-crosspost-youtube.md), [58](../fonti/58-gemini-a-pagamento-guida.md), [63](../fonti/63-revisione-brief-v4.md), [64](../fonti/64-verifica-brief-v5.md), [README](../fonti/README-knowledge-2026-12-04.md)
- Grezze: [youtube.md](../../raw/ricerche-2026-12/youtube.md), [README](../../raw/ricerche-2026-12/README-knowledge-2026-12-04.md), [31](../../raw/divisione-social/31-youtube-accesso-gratuito.md), [58](../../raw/divisione-social/58-gemini-a-pagamento-guida.md)
