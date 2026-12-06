---
tipo: fonte
aggiornato: 2026-12-06
fonti: [raw/divisione-social/01-mcp-claude.md]
stato: attuale
---

# MCP e integrazioni Claude per Instagram e TikTok (ricerca del 2026-12-04)

## In breve
- Non esiste un MCP ufficiale di Anthropic, OpenAI o Google per leggere reel o TikTok di terzi. Tutto ciò che funziona passa da servizi terzi.
- I candidati utili sono TranscriptFetch (riserva per le trascrizioni) e l'MCP ufficiale di Apify (solo per sviluppo).
- Gli MCP che girano sul PC, usano cookie o fanno login su account reali non reggono e non vanno usati.
- Raccomandazione: nessun MCP come parte del sistema. Il Worker lavora da solo con Apify e Gemini, senza una sessione Claude aperta.

## Dati chiave
| Dato | Valore | [V]/[NV] | Data |
|---|---|---|---|
| TranscriptFetch: crediti gratis | 50 al mese, senza carta | [V] | 2026-12-04 |
| TranscriptFetch: ultimo commit | 2026-10-28 (7 strumenti MCP) | [V] | 2026-12-04 |
| TranscriptFetch: API HTTP | non verificata, documentazione non raggiungibile | [NV] | 2026-12-04 |
| Apify MCP: endpoint ospitato | `mcp.apify.com`, parametro `tools=` (non `actors=`) | [V] | 2026-12-04 |
| Apify MCP: ultima release | v0.23.3 del 2026-12-03, ma una fonte dice v0.15.0 del 2026-08-19 | [NV] | 2026-12-04 |
| Seym0n/tiktok-mcp: costo | serve account TikNeuron e chiave; prezzi da fonti terze | [NV] | 2026-12-04 |
| Smithery: chiusura proxy | 31 ottobre 2026 (da snippet) | [NV] | 2026-12-04 |
| Meta oEmbed senza token | 15 giugno 2026 (data del blog Meta) | [V] | 2026-12-04 |
| social-vision (plugin locale) | nessuna chiave richiesta; motore di trascrizione non dichiarato | [NV] | 2026-12-04 |

## Conclusioni e raccomandazioni della fonte
1. Non adottare nessun MCP come componente del sistema. Continuare con Apify e Gemini.
2. Tenere TranscriptFetch come riserva per le trascrizioni quando l'attore non dà i sottotitoli. Resta da verificare la sua API HTTP prima di chiamarla dal Worker.
3. Usare l'MCP ufficiale di Apify in Claude Code solo per sviluppo, per provare gli attori e i campi di output.
4. Evitare gli MCP basati su instagrapi o su cookie, e gli MCP self-hosted (media-mcp, yt-dlp-mcp) nel Worker o in GitHub Actions: Instagram blocca gli IP dei datacenter.
5. Provare social-vision in locale su un solo reel e confrontare la trascrizione con quella di Gemini.
6. Chiedere all'utente prima di valutare TikNeuron o Transcript Magic, che hanno costi non chiari.

**Nota v4 (2026-12-04, dal brief del capo divisione):** oEmbed non va usato nella pipeline, perché i termini Meta lo limitano alla visualizzazione front-end.

## Contraddizioni e dubbi
- **Apify, ultima release:** le fonti danno versioni e date diverse. Il repo è stato rinominato `apify-mcp-server`.
- **Seym0n/tiktok-mcp, ultimo commit:** la lettura è incerta. I messaggi dei commit non sembrano dello stesso repo.
- **Smithery:** la fonte 01 la dà per confermata da snippet e blog, la fonte 08 la lascia non verificata. Da controllare.
- **social-vision:** il motore non è nominato nella pagina del plugin. Serve leggere il codice in `scripts/`.

## Pagine wiki collegate
- [MCP server](../entita/mcp-server.md), [TranscriptFetch](../entita/transcriptfetch.md), [Apify](../entita/apify.md)
- [Instagram](../entita/instagram.md), [TikTok](../entita/tiktok.md), [GitHub Actions](../entita/github-actions.md), [Claude](../entita/claude.md)
- [oEmbed](../concetti/oembed.md), [trascrizione video](../concetti/trascrizione-video.md)
- [Strategia social](../analisi/strategia-social.md)

## Correzioni successive
- **Nota v4 (2026-12-04):** oEmbed fuori dalla pipeline (vedi sopra).
- **Verifica ondata 2 (2026-12-04):** confermati l'ultimo commit di TranscriptFetch (2026-10-28) e il fatto che è un MCP con licenza MIT. Il parametro Apify corretto è `tools=`. Il plugin social-vision è locale e senza chiavi. La data Meta corretta è 2026-06-15.
- **Verifica ondata 2-bis (2026-12-04):** TikNeuron richiede una chiave; i prezzi vengono da terzi. Il motore di social-vision resta non verificato.

## Fonte grezza
[raw/divisione-social/01-mcp-claude.md](../../raw/divisione-social/01-mcp-claude.md)
