---
tipo: entita
aggiornato: 2026-12-06
fonti: [raw/divisione-social/01-mcp-claude.md, raw/divisione-social/25-windsor-ai-e-mcp-trascrizioni.md, raw/divisione-social/27-censimento-connettori-mcp.md, raw/divisione-social/41-sottotitoli-nativi.md, raw/divisione-social/60-proposta-watchlist.md, raw/divisione-social/61-revisione-brief-v3.md, raw/divisione-social/64-verifica-brief-v5.md, raw/ricerche-2026-12/social-instagram-tiktok.md, raw/ricerche-2026-12/youtube.md]
stato: attuale
---

# MCP server (server Model Context Protocol)

## In breve
- Un server MCP è un programma che dà a Claude degli strumenti. Per Instagram, TikTok, YouTube, Skool e podcast **non esiste un MCP ufficiale** di Anthropic, OpenAI o Google che legga contenuti di terzi.
- Tutto ciò che funziona passa da servizi terzi, quasi tutti a pagamento o con crediti limitati. Gli MCP sono usabili solo per **test in locale**.
- Decisione della ricerca: **nessun MCP come parte del sistema**. Il Worker lavora da solo con Apify e Gemini, senza una sessione Claude aperta.
- Gli MCP che usano cookie, login o instagrapi sono esclusi (rischio per l'account). Gli MCP self-hosted (media-mcp, yt-dlp-mcp) non vanno nel Worker né in GitHub Actions: Instagram blocca gli IP dei datacenter.
- Stato al 2026-12-06: la decisione resta valida, ma l'MCP di Apify ha versioni in conflitto e il Worker non ha ancora un Gemini che funzioni da datacenter (vedi sotto).

## Dati chiave

| Dato | Valore | [V]/[NV] | Data |
|---|---|---|---|
| Connettori ufficiali per contenuti social di terzi | nessuno nella directory Claude (circa 1.285 connettori) | V | 2026-12-04 |
| Meta devtools MCP | solo app, webhook, documentazione; nessun reel; beta, gratis | V | 2026-12-04 |
| TikTok for Business | legge solo gli annunci propri | V | 2026-12-04 |
| TranscriptFetch MCP | licenza MIT; 50 crediti al mese gratis; chiave API; esegue in locale via stdio; ultimo commit 2026-10-28 | V (licenza, commit); NV (prezzi) | 2026-12-04 |
| Apify MCP ufficiale | `mcp.apify.com`, parametro `tools=`; serve token per gli attori | V | 2026-12-04 |
| Apify MCP, versione | v0.23.3 del 2026-12-03, oppure v0.15.0 del 2026-08-19; repo rinominato `apify-mcp-server` | NV, conflitto | 2026-12-04 |
| Apify MCP, versione SSE | dismesso il 1 aprile 2026 | NV (snippet) | 2026-12-04 |
| Supadata MCP | trascrizione di YouTube, TikTok, Instagram; 1–2 crediti per trascrizione | V (MCP); NV (piano Free) | 2026-12-04 |
| ScrapeCreators via Composio | 1 credito per scrape live, 0 da cache; prezzo non verificato | NV | 2026-12-04 |
| Apify Video Transcripts MCP | da 50 $ ogni 1.000 trascrizioni (uno snippet) | NV | 2026-12-04 |
| Server YouTube con chiave gratuita | zxl777 v1.3.0 (2026-10-29); datatoll v0.2.0 (2026-12-02) | V (date); NV (prezzi) | 2026-12-04 |
| social-vision (plugin locale) | nessuna chiave; motore di trascrizione non dichiarato | NV | 2026-12-04 |
| transcriptor-mcp | yt-dlp più Whisper, gira in locale (PC Windows) | NV | 2026-12-04 |
| youtube-transcript-mcp | legge solo i sottotitoli YouTube; bloccato dal cloud | NV | 2026-12-04 |
| Seym0n/tiktok-mcp | serve account TikNeuron e chiave; ultimo commit incerto | NV | 2026-12-04 |
| Smithery, proxy | chiuso dal 31 ottobre 2026 (da snippet) | NV | 2026-12-04 |
| Skool | nessuna API pubblica; tutti gli MCP sono non ufficiali | V | 2026-12-04 |
| Gemini dal Worker | errore 400 "User location is not supported" | V (segnalazione, dossier 31; ricerca youtube) | 2026-12-04 |

## Per noi
- Non aggiungere MCP all'app. Il Worker deve funzionare senza una sessione Claude aperta: Apify per i video, Whisper su Workers AI per le trascrizioni, Gemini per l'analisi.
- Gli MCP servono solo in fase di **sviluppo**: provare un attore Apify e i suoi campi con l'MCP ufficiale, o confrontare la trascrizione di un reel con social-vision su un solo video.
- Una riserva da provare in locale sul PC Windows è il server TranscriptFetch ([transcriptfetch](transcriptfetch.md)), se serve una seconda trascrizione.
- Chiedere all'utente prima di valutare TikNeuron o Transcript Magic (costi non chiari).
- Le **skill** per Claude Code (social-vision, skill Supadata, reel-transcript) sono istruzioni per l'agente, non servizi: cambiano in fretta e non vanno considerate affidabili come base.
- **Problema aperto:** la strategia v5 dice che il Worker usa Gemini, ma dal Worker Gemini ha risposto con un errore di località (400). Le riserve sono il PC Windows o Workers AI (0 € entro i 10.000 neuroni al giorno, vedi [workers-ai](workers-ai.md) e [gemini](gemini.md)).

## Contraddizioni e dubbi
- **Apify MCP:** data e versione di rilascio in conflitto (dossier 01 e 27). Anche il dossier 01 lo segna come NV.
- **Smithery:** il dossier 01 dice confermato da snippet; il dossier 08 non lo verifica. Il dossier 60 dice "chiuso dal 31 ottobre 2026" e propone di toglierlo dal controllo settimanale. Stato: NV.
- **Claude directory:** una ricerca "YouTube" ha restituito Windsor.ai, vidIQ e Zapier. Le fonti non concordano (dossier 27).
- **Meta:** nessun MCP ufficiale espone contenuti di terzi. Non è stata letta la policy Meta sui reel altrui.
- **Server del registro:** molti hanno solo il nome e nessun repository: le descrizioni sono riassunti, non letture dirette.
- **social-vision:** il motore non è nominato nella pagina del plugin. Serve leggere il codice in `scripts/`.
- **Seym0n/tiktok-mcp:** i messaggi di commit non sembrano dello stesso repo: lettura incerta.

## Collegamenti
- Pagine wiki: [Apify](apify.md), [TranscriptFetch](transcriptfetch.md), [Supadata](supadata.md), [ScrapeCreators](scrapecreators.md), [Windsor AI](windsor-ai.md), [Make](make.md), [Gemini](gemini.md), [Workers AI](workers-ai.md), [YouTube](youtube.md), [Instagram](instagram.md), [TikTok](tiktok.md), [Skool](skool.md), [Claude](claude.md), [GitHub Actions](github-actions.md), [Blocco IP datacenter](../concetti/blocco-ip-datacenter.md), [Termini e rischi legali](../concetti/termini-e-rischi-legali.md), [Trascrizione video](../concetti/trascrizione-video.md), [Oembed](../concetti/oembed.md)
- Analisi e operativi: [strategia-social](../analisi/strategia-social.md), [costi](../costi.md), [fonti da monitorare](../fonti-da-monitorare.md)
- Sintesi delle fonti: [01 MCP e integrazioni Claude](../fonti/01-mcp-claude.md), [27 censimento connettori MCP](../fonti/27-censimento-connettori-mcp.md), [25 Windsor e MCP trascrizioni](../fonti/25-windsor-ai-e-mcp-trascrizioni.md), [41 sottotitoli nativi](../fonti/41-sottotitoli-nativi.md), [61 revisione v3](../fonti/61-revisione-brief-v3.md), [64 verifica v5](../fonti/64-verifica-brief-v5.md)
- Raw: [raw/divisione-social/01-mcp-claude.md](../../raw/divisione-social/01-mcp-claude.md), [raw/divisione-social/27-censimento-connettori-mcp.md](../../raw/divisione-social/27-censimento-connettori-mcp.md), [raw/ricerche-2026-12/youtube.md](../../raw/ricerche-2026-12/youtube.md)
