---
tipo: fonte
aggiornato: 2026-12-06
fonti: [raw/divisione-social/27-censimento-connettori-mcp.md]
stato: attuale
---

# Censimento connettori e server MCP per Instagram, TikTok, YouTube, Skool e podcast

## In breve
- Nessun connettore ufficiale Anthropic legge contenuti di terzi su Instagram, TikTok, YouTube, Skool o podcast.
- Il registro MCP ufficiale contiene decine di server nuovi per social e podcast, quasi tutti di terze parti, a pagamento o con chiave gratuita.
- Novità utili da provare: Supadata (MCP ufficiale), ScrapeCreators (via Composio), server YouTube con chiave gratuita.
- Gli MCP che usano cookie, login o API mobile di Instagram o Skool vanno esclusi.
- La scelta del Worker (Apify + Gemini) non cambia. Nessuna riserva va adottata senza prezzo verificato.

## Dati chiave

| Dato | Valore | [V]/[NV] | Data |
|---|---|---|---|
| Connettori ufficiali per contenuti social di terzi | Nessuno trovato nella directory Claude (circa 1.285 connettori) | [V] | 2026-12-04 |
| TikTok for Business | Legge solo gli annunci propri, non utile | [V] | 2026-12-04 |
| Meta devtools MCP | Solo app, webhook, documentazione; nessun reel. Beta, gratis | [V] | 2026-12-04 |
| Supadata MCP | Trascrizione di YouTube, TikTok, Instagram. 1-2 crediti per trascrizione | [V] per l'MCP, [NV] per il piano free | 2026-12-04 |
| TranscriptFetch | 50 crediti al mese gratis | [V] da dossier 01 | 2026-12-04 |
| ScrapeCreators (via Composio) | 1 credito per scrape live, 0 da cache. Prezzo non verificato | [NV] | 2026-12-04 |
| Apify Video Transcripts MCP | Da 50 $ ogni 1.000 trascrizioni (un solo snippet) | [NV] | 2026-12-04 |
| Server YouTube con chiave gratuita | zxl777 v1.3.0 (2026-10-29), datatoll v0.2.0 (2026-12-02) | [V] date, [NV] prezzi | 2026-12-04 |
| Skool | Nessuna API pubblica; tutti gli MCP sono non ufficiali | [V] | 2026-12-04 |

## Per noi
- Non cambiare il Worker: resta Apify + Gemini. Gli MCP servono solo per test in locale.
- Riserve da provare, in ordine: Supadata, TranscriptFetch, ScrapeCreators. Prima di usarne una, leggere il prezzo sulla pagina del fornitore.
- Per YouTube: i server con chiave gratuita sono candidati per trascrizioni di canali di trainer, da verificare su un canale pubblico.
- Chiedere all'utente se accetta un servizio a crediti. Nessun account è stato creato.

## Contraddizioni e dubbi
- Apify MCP: la data di release è in conflitto (2026-12-03 oppure 2026-08-19, come già notato nel dossier 01). Il server SSE risulta dismesso il 1 aprile 2026 [NV, da snippet].
- Claude directory: una ricerca "YouTube" ha restituito Windsor.ai, vidIQ e Zapier, ma le fonti non concordano [NV].
- Meta non espone contenuti di terzi via MCP ufficiale. La policy Meta non è stata letta [NV].
- Molti server del registro hanno solo il nome e nessun repository: le descrizioni sono riassunti, non letture dirette.

## Correzioni successive
Nessuna sezione di verifica o ondata successiva in questa fonte.

## Pagine wiki collegate
- [Apify](../entita/apify.md), [Supadata](../entita/supadata.md), [TranscriptFetch](../entita/transcriptfetch.md), [ScrapeCreators](../entita/scrapecreators.md), [YouTube](../entita/youtube.md), [Instagram](../entita/instagram.md), [TikTok](../entita/tiktok.md), [Skool](../entita/skool.md), [Podcast e newsletter](../entita/podcast-e-newsletter.md), [MCP server](../entita/mcp-server.md)
- [Blocco IP datacenter](../concetti/blocco-ip-datacenter.md), [Termini e rischi legali](../concetti/termini-e-rischi-legali.md)
- [Strategia social](../analisi/strategia-social.md), [Classifica strade di accesso](../analisi/classifica-strade-accesso.md)
- [Costi](../costi.md), [Fonti da monitorare](../fonti-da-monitorare.md)

## Fonte grezza
[raw/divisione-social/27-censimento-connettori-mcp.md](../../raw/divisione-social/27-censimento-connettori-mcp.md)
