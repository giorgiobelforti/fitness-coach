---
tipo: analisi
aggiornato: 2026-12-06
fonti: [raw/divisione-social/, raw/ricerche-2026-12/]
stato: attuale
---
# Panoramica

Lo stato delle cose in una pagina. Dettagli nelle pagine collegate; elenco completo in [index.md](index.md).

## L'app
Coach personale di salute (PWA su iPhone) per allenamento, alimentazione e spesa, con un coach AI (Claude). Il server è un Cloudflare Worker sul piano gratuito. La "Biblioteca" impara dai video dei trainer:
- **YouTube** tramite Gemini con l'URL ([youtube](entita/youtube.md));
- **Instagram e TikTok** tramite [Apify](entita/apify.md), che scarica l'mp4 poi analizzato da [Gemini](entita/gemini.md).

## Decisioni prese
| Data | Decisione | Dove |
|---|---|---|
| 2026-12-04 | Instagram/TikTok via Apify, due run a settimana, tetto di spesa per run | [strategia-social](analisi/strategia-social.md) |
| 2026-12-04 | Niente oEmbed nella pipeline (termini Meta) | [oembed](concetti/oembed.md) |
| 2026-12-04 | Il Piano B è il PC Windows di casa | [pc-windows](entita/pc-windows.md) |
| 2026-12-06 | **Gemini a pagamento** (≈2–3 $/mese): il free tier è limitato a 20 richieste/giorno e i termini SEE/UK prevedono solo Paid Services | [gemini-free-tier-ue](concetti/gemini-free-tier-ue.md), [costi](costi.md) |
| 2026-12-06 | La base di conoscenza adotta il modello LLM Wiki | [../CLAUDE.md](../CLAUDE.md), [log](log.md) |

## Strategia per l'accesso ai contenuti (in breve)
- **Piano A:**
  - YouTube prima (11 creator attivi su 13 hanno un canale);
  - Apify Free mirato ai contenuti solo Instagram/TikTok e ai link condivisi dall'utente con il [Comando Rapido](entita/comando-rapido-ios.md);
  - [filtro delle didascalie](concetti/filtro-didascalie.md) e [trascrizione](concetti/trascrizione-video.md) con [Workers AI](entita/workers-ai.md);
  - misura della [sovrapposizione reel↔Short](concetti/deduplica-reel-short.md).
- **Piano B:** [PC Windows](entita/pc-windows.md) con [yt-dlp](entita/yt-dlp.md), modalità "pull", anonimo.
- **Piano C:** [crediti gratuiti](concetti/crediti-gratuiti.md) di ScrapeCreators, Supadata, TranscriptFetch.
- Classifica completa: [classifica-strade-accesso](analisi/classifica-strade-accesso.md). Modifiche proposte al codice: [proposte-app](analisi/proposte-app.md).

## Decisioni aperte (servono all'utente)
1. **Token Apify** nelle impostazioni dell'app.
2. **Profilo Instagram dedicato + Pagina Facebook** per le didascalie via [Make](entita/make.md). Chi amministra la Pagina? `CLAUDE.md` vieta l'account principale. Vedi [profilo-dedicato](concetti/profilo-dedicato.md).
3. **Prove dal vivo** (Worker di prova o host di rete): [limiti-ambiente-ricerca](concetti/limiti-ambiente-ricerca.md).
4. Approvazione delle [proposte-app](analisi/proposte-app.md).
5. Piano di test: [piano-test-utente](analisi/piano-test-utente.md).

## Dubbi principali ancora aperti
Elenco completo nelle sezioni "Contraddizioni" delle pagine; registro in [log](log.md).
- Prezzo reale degli attori Apify, soprattutto Clockworks per TikTok, e se girano sul piano Free.
- Errore 400 "User location" di Gemini dal Worker: si risolve con la fatturazione? Va verificato nei log.
- Quanti reel coincidono con gli Shorts di YouTube: lo misurerà il Worker.
- Testo 2026 dei termini di Gemini, Instagram e TikTok, che non è stato possibile leggere.
