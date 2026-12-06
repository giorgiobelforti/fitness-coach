---
tipo: entita
aggiornato: 2026-12-06
fonti: [raw/divisione-social/01-mcp-claude.md, raw/divisione-social/03-api-commerciali.md, raw/divisione-social/10-verifica-incrociata.md, raw/divisione-social/19-crediti-gratuiti.md, raw/divisione-social/25-windsor-ai-e-mcp-trascrizioni.md, raw/divisione-social/27-censimento-connettori-mcp.md, raw/divisione-social/41-sottotitoli-nativi.md, raw/divisione-social/60-proposta-watchlist.md, raw/divisione-social/61-revisione-brief-v3.md, raw/ricerche-2026-12/social-instagram-tiktok.md]
stato: da-verificare
---

# TranscriptFetch

## In breve
- TranscriptFetch è un servizio di trascrizione per YouTube, TikTok e Instagram, con un server MCP open source (licenza MIT) che lo chiama con una chiave API.
- Piano gratuito: **50 o 100 crediti al mese**, senza carta, non riportati. Il dato è in conflitto: il README su GitHub dice 50 (dossier 01), la maggioranza delle fonti terze dice 100.
- Costi: 1 credito per trascrizione dei sottotitoli esistenti; 1 credito ogni 5 minuti iniziati di trascrizione AI. Le trascrizioni fallite non si addebitano.
- È la **riserva per le trascrizioni** quando un attore Apify non restituisce i sottotitoli (dossier 01). Non in uso.
- Il sito ufficiale `transcriptfetch.com` non si è raggiunto (errore DNS): l'API HTTP non è verificata.

## Dati chiave

| Dato | Valore | [V]/[NV] | Data |
|---|---|---|---|
| Crediti gratuiti | 50 al mese, senza carta (README su GitHub, letto dal dossier 01) | V (README) | 2026-12-04 |
| Crediti gratuiti, altre fonti | 100 al mese (aisotools e maggioranza), 50 (publicapis, stork.ai) | NV, conflitto | 2026-12-04 |
| Trascrizione con sottotitoli esistenti | 1 credito | V (README, commit 0.2.8 del 2026-10-02) | 2026-12-04 |
| Trascrizione AI | 1 credito ogni 5 minuti iniziati | V (README; il dossier 01 corregge una formula precedente) | 2026-12-04 |
| Fallimenti | non addebitati | V (più fonti) | 2026-12-04 |
| Piano Basic | 5 $ al mese per 500 crediti (aisotools) oppure per 1.000 (AI Agent Index) | NV, conflitto | 2026-12-04 |
| Ricarica | circa 10 $ ogni 1.000 crediti | NV | 2026-12-04 |
| Prezzo per sottotitoli, altra fonte | 0,01 $ a caption | NV | 2026-12-04 |
| MCP server | `TranscriptFetch/youtube-tiktok-instagram-transcript-mcp`, MIT, 7 stelle, 2 fork | V | 2026-12-04 |
| Ultimo commit MCP | 2026-10-28, commit "0.3.0" con sette strumenti sulla API v2 | V | 2026-12-04 |
| Release MCP | nessuna release taggata | V | 2026-12-04 |
| Strumento principale MCP | `get_transcript`: YouTube, TikTok, Instagram o URL diretto, con fallback AI | V | 2026-12-04 |
| API HTTP | `transcriptfetch.com/api/v2/transcripts/` con bearer token; `POST /api/v2/transcripts/video` (da snippet di terzi) | NV (docs non raggiungibili) | 2026-12-04 |

## Per noi
- Non in uso. Il server MCP gira **in locale** via stdio e chiama l'API ospitata con la chiave dell'utente: adatto a test sul PC, non al Worker finché l'API HTTP non è documentata.
- Quando serve, la chiave va chiesta all'utente e salvata come segreto (mai nel repo). Va chiesto anche il consenso per un servizio a crediti.
- Piano di test: 20 video (TikTok e Instagram pubblici) per misurare il consumo reale dei crediti e la qualità della trascrizione.
- Il progetto è vivo (ultimo commit ottobre 2026) ma poco noto (7 stelle): rischio di abbandono. Si lega a [Apify](apify.md) come piano B, non come base.
- I dati di salute dell'utente non vanno inviati a servizi di terzi: i video inviati sono solo contenuti pubblici dei creator.

## Contraddizioni e dubbi
- **Crediti gratuiti:** 50 (README letto dal dossier 01, e Stork.ai localizzato, e publicapis.io) contro 100 (aisotools, citato come maggioranza dal dossier 10). Il dossier 10 chiude con "prevale 100", senza fonte primaria. La pagina ufficiale non si è raggiunta. Il dossier 60 lo segna come conflitto ad alta priorità. Nel dossier 61 il dato è "da verificare".
- **Formula AI:** dossier 01 corregge "+1 ogni 5 minuti" in "1 credito per ogni 5 minuti iniziati". La correzione vale solo se il README è aggiornato.
- **Piano Basic:** 500 o 1.000 crediti per 5 $ (fonti in conflitto).
- **API HTTP:** il nome della base `transcriptfetch.com/api/v2` viene da snippet di terzi, non dal sito.
- **Versione del server MCP:** nessuna release taggata, nonostante il commit 0.3.0.

## Collegamenti
- Pagine wiki: [Crediti gratuiti](../concetti/crediti-gratuiti.md), [Apify](apify.md), [Supadata](supadata.md), [ScrapeCreators](scrapecreators.md), [MCP server](mcp-server.md), [Windsor AI](windsor-ai.md), [Trascrizione video](../concetti/trascrizione-video.md), [Sottotitoli nativi](../concetti/sottotitoli-nativi.md), [YouTube](youtube.md), [Instagram](instagram.md), [TikTok](tiktok.md)
- Analisi e operativi: [strategia-social](../analisi/strategia-social.md), [costi](../costi.md), [fonti da monitorare](../fonti-da-monitorare.md)
- Sintesi delle fonti: [01 MCP e integrazioni](../fonti/01-mcp-claude.md), [10 verifica incrociata](../fonti/10-verifica-incrociata.md), [19 crediti gratuiti](../fonti/19-crediti-gratuiti.md), [25 Windsor e MCP trascrizioni](../fonti/25-windsor-ai-e-mcp-trascrizioni.md), [41 sottotitoli nativi](../fonti/41-sottotitoli-nativi.md), [27 censimento connettori](../fonti/27-censimento-connettori-mcp.md)
- Raw: [raw/divisione-social/01-mcp-claude.md](../../raw/divisione-social/01-mcp-claude.md), [raw/divisione-social/10-verifica-incrociata.md](../../raw/divisione-social/10-verifica-incrociata.md), [raw/divisione-social/19-crediti-gratuiti.md](../../raw/divisione-social/19-crediti-gratuiti.md)
