# Costi mensili

| Servizio | Uso | Costo atteso |
|---|---|---|
| GitHub Pages | app | 0 |
| Cloudflare Workers + Durable Object (free) | server, promemoria | 0 |
| Anthropic API (chiave dell'utente) | coach | variabile; da ridurre con Haiku/Sonnet + caching |
| Gemini API free tier (proposto) | analisi video YouTube | 0 fino a 8 h video/giorno |
| YouTube Data API (proposto) | nuovi video dei canali | 0 |
| Apify Free (proposto) | reel Instagram, TikTok | 0 (5 $/mese di credito) |
| Workers AI Whisper (proposto) | trascrizione audio | 0 fino a ~214 min/giorno |
| fal.ai Wan-Animate (proposto) | video esercizi con l'utente | 0,04–0,08 $/s; ~75–150 $ una tantum per ~80 esercizi |
| Kling 3.0 Motion Control (riserva) | video con attrezzi difficili | 0,126 $/s |
| Cloudflare R2 (proposto) | video privati | 0 fino a 10 GB |
| Cloudflare D1 free (Divisione Nutrizione) | base di conoscenza di nutrizione `fitness-coach-kb` | 0 (limiti gratuiti: 5 GB, 5 milioni di righe lette e 100.000 scritte al giorno [NV, da ricontrollare alla creazione]) |
| PubMed E-utilities, Europe PMC, Crossref | ricerca e controllo delle fonti | 0, senza registrazione (PubMed: 3 richieste al secondo senza chiave) |

- **Apify** (Instagram/TikTok): piano Free con 5 $/mese di credito, senza carta. Uso stimato ≈ 1,5 $/mese (vedi social-instagram-tiktok.md). Tetto per run: `maxTotalChargeUsd=0.5`.

- **Accesso gratuito a Instagram/TikTok** (Divisione Social, 2026-12-04). Nessuna nuova spesa adottata. Riferimenti per il piano B e il piano C:
  - Instagram oEmbed e Business Discovery: 0 €;
  - Workers AI Whisper: 0 € fino a ≈214 min/giorno;
  - Mac di casa con yt-dlp: 0 €;
  - ScrapeCreators: 100 crediti gratis, poi 47 $ per 25.000 crediti senza scadenza (riserva);
  - Supadata: 100 crediti/mese gratis.

  Con la deduplica YouTube l'uso di Apify stimato scende a ≈0,6–1 $/mese, dentro i 5 $ gratuiti. Dettagli in `divisione-social/00-brief-capo-divisione.md`.
- **Workers AI Whisper** (verificato dal vivo il 2026-12-04): 0,000513 $/min = 46,6 neuroni/min; ≈214 min/giorno gratis. Accetta l'mp4 diretto. Cloudflare Browser Run Free: 10 min/giorno. Containers: solo Workers Paid (5 $/mese), non previsto.
- **Aggiornamento 2026-12-04 sera (Divisione Social, brief v4):**
  - **Gemini:** in UE il free tier potrebbe non essere consentito dai termini. Prevedere ≈2–3 $/mese (Flash-Lite, prepagamento minimo 5–10 $, cap di progetto) oppure Workers AI (0 € entro 10.000 neuroni/giorno). Dettagli in `divisione-social/58-gemini-a-pagamento-guida.md`.
  - **oEmbed:** NON usarlo nella pipeline (termini Meta).
  - **Make Free** (1.000 crediti/mese) e **Windsor Free** (1 profilo): 0 €, servono profilo Instagram dedicato e Pagina Facebook.
  - **Cloudflare Media Transformations:** 5.000 operazioni gratis al mese, ma serve un dominio su Cloudflare (≈10 €/anno [NV]).

- **Divisione Nutrizione (2026-12-06):** nessuna nuova spesa in denaro. Il costo vero è il consumo dell'abbonamento Claude: la settimana di studio prevede circa 84 sessioni programmate (una ogni 2 ore) con ricercatori Sonnet e verificatori Opus; il consumo per sessione va misurato con il pilota prima di avviarla. Aggiornamento mensile: 1 sessione al mese.
