---
tipo: operativo
aggiornato: 2026-12-06
fonti: []
stato: attuale
---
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

- **Apify** (Instagram/TikTok): piano Free con 5 $/mese di credito, senza carta. Uso stimato ≈ 1,5 $/mese (vedi social-instagram-tiktok.md). Tetto per run: `maxTotalChargeUsd=0.5`.

- **Accesso gratuito a Instagram/TikTok** (Divisione Social, 2026-12-04). Nessuna nuova spesa adottata. Riferimenti per il piano B e il piano C:
  - Instagram oEmbed e Business Discovery: 0 €;
  - Workers AI Whisper: 0 € fino a ≈214 min/giorno;
  - PC Windows di casa con yt-dlp: 0 € (l'utente ha Windows, non un Mac);
  - ScrapeCreators: 100 crediti gratis, poi 47 $ per 25.000 crediti senza scadenza (riserva);
  - Supadata: 100 crediti/mese gratis.

  Con la deduplica YouTube l'uso di Apify stimato scende a ≈0,6–1 $/mese, dentro i 5 $ gratuiti. Dettagli in `divisione-social/00-brief-capo-divisione.md`.
- **Workers AI Whisper** (verificato dal vivo il 2026-12-04): 0,000513 $/min = 46,6 neuroni/min; ≈214 min/giorno gratis. Accetta l'mp4 diretto. Cloudflare Browser Run Free: 10 min/giorno. Containers: solo Workers Paid (5 $/mese), non previsto.
- **Aggiornamento 2026-12-04 sera (Divisione Social, brief v4):**
  - **Gemini:** in UE il free tier potrebbe non essere consentito dai termini. Prevedere ≈2–3 $/mese (Flash-Lite, prepagamento minimo 5–10 $, cap di progetto) oppure Workers AI (0 € entro 10.000 neuroni/giorno). Dettagli in `divisione-social/58-gemini-a-pagamento-guida.md`.
  - **oEmbed:** NON usarlo nella pipeline (termini Meta).
  - **Make Free** (1.000 crediti/mese) e **Windsor Free** (1 profilo): 0 €, servono profilo Instagram dedicato e Pagina Facebook.
  - **Cloudflare Media Transformations:** 5.000 operazioni gratis al mese, ma serve un dominio su Cloudflare (≈10 €/anno [NV]).
- **Gemini API a pagamento** (attivata dall'utente il 2026-12-06): il free tier di `gemini-3.8-flash` ha un limite di **20 richieste/giorno** (errore 429 `generate_content_free_tier_requests`). Il tetto del Worker resta `dailyCap` 40 video/giorno. Stima ≈ 2–3 $/mese (vedi divisione-social/05). La fatturazione risolve anche la clausola "solo Paid Services" per gli utenti SEE/UK.

## Video AI degli esercizi (dicembre 2026, fonti di terze parti da verificare su ai.google.dev/pricing)
- Veo 3.1 via API Gemini: ~0,40 $/s; Fast ~0,10–0,12 $/s; Lite ~0,05–0,08 $/s (720p–1080p). Un clip da 8 s Lite ≈ 0,40–0,65 $; 77 esercizi ≈ 30–50 $ senza rigenerazioni.
- Gemini app: niente video sul piano gratuito; abbonamenti Google AI 2–5 video/giorno.
- Google Flow: segnalati ~50 crediti/giorno gratuiti senza abbonamento.
- Kling / Hailuo: crediti gratuiti limitati (clip ~5 s), buoni sul movimento umano.
- **Trascrizione integrale con Gemini** (misurata il 2026-12-06): uno Short di circa 1 minuto costa circa 3.000 token di input e 150 di output. L'intero canale di Mattia Pieri (1.184 video, in gran parte Shorts) costa pochi dollari; i video lunghi pesano circa 100 token al secondo a bassa risoluzione [NV]. Tetto della coda: 1.000 video al giorno (`tr:dailyCap`). Fonte: `raw/divisione-social/2026-12-06-test-mattia-pieri.md`.
