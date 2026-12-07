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
| **Gemini API: Nano Banana 2.1 + Omni 1.2 Flash (piano A, 2026-12-06)** | video esercizi con l'utente | pilota back squat < 2 $; 77 esercizi ≈ 35–50 $ una tantum |
| fal.ai Wan-Animate (riserva) | video esercizi con l'utente | 0,04–0,08 $/s [NV] |
| Kling v3 Motion Control su fal (piano B) | esercizi dove il piano A sbaglia | 0,126 $/s Standard [NV]; serve chiave `FAL_KEY` prepagata |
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

## Video AI: spesa reale del pilota back squat (2026-12-06 sera)
- Conteggio dai log: **32 immagini** Nano Banana (≈1,3 $) + **6 video** Omni da 6 s (≈2,5 $) + 24 controlli Gemini (≈0,2 $) ≈ **4 $** [NV, stima dai prezzi], senza un video buono. La stima iniziale era 1–2 $.
- Perché di più: 4 video su 6 con la variante V1, che non poteva funzionare (Omni ignora il fotogramma in mezzo); 1 video ripetuto per un deploy a metà giro; fotogrammi rifatti fino a 5 volte per un revisore troppo severo; il tetto di 3 $ per esercizio non scattava perché ogni riavvio azzerava il costo.
- Correzioni (7/12): spesa accumulata anche tra i riavvi, al massimo 3 tentativi sui fotogrammi e 2 sui video; niente deploy durante una generazione. Prossimo tentativo (V3): ≈0,5 $ (1 video) – 1 $ (2 video). Il 6/12 alle 19:41 UTC i **crediti prepagati Gemini sono finiti** (errore 402): da ricaricare in AI Studio.
- D1 `fitness-coach-review` (copie di revisione dei video dell'atleta inventato): livello gratuito di D1, 0 $.
- Dettagli: [prove dal vivo](fonti/video-ai-pilota-prove-dal-vivo.md).

## Video AI degli esercizi: aggiornamento del 2026-12-06 (sostituisce la sezione sotto)
Dettagli in [Strategia video AI](analisi/strategia-video-ai.md).

| Voce | Prezzo | Stato |
|---|---|---|
| `gemini-omni-1.2-flash` | 0,07 $/s a 720p (6 s = 0,42 $); 360p ≈ 0,023; 1080p ≈ 0,104; 4K ≈ 0,209 $/s | [NV] blog ufficiale e terze parti; nessun livello gratuito |
| `gemini-nano-banana-2.1` | ≈ 0,034 $ (1K), 0,050 $ (2K), 0,113 $ (4K) per immagine; Batch −50% | [NV] |
| `gemini-decision-1` (controllo qualità) | non trovato; stimato pochi centesimi per esercizio | [NV] |
| Kling v3 Motion Control (fal) | 0,126 $/s Standard, 0,168 $/s Pro | [NV] |
| Wan 2.2 Animate (fal) | 0,04–0,08 $/s | [NV] |
| Runway Act-Two | 0,05 $/s | [NV] |
| Veo 3.1 GA (Vertex) | ≈ 0,40 $/s | [NV]; Veo preview chiuso nell'API Gemini il 22/10/2026 |

Stima con il piano A:
- per esercizio: in movimento ≈ 0,75 $ con i rifacimenti; posa statica ≈ 0,40 $;
- **77 esercizi (49 in movimento, 28 statici): ≈ 35–50 $**;
- **pilota sul back squat: < 2 $**.

Tetti proposti: 5 $ per il pilota, 60 $ in totale, 5 $ al giorno.

## Video AI degli esercizi (dicembre 2026, SUPERATO: Veo non è più nell'API Gemini)
- Veo 3.1 via API Gemini: ~0,40 $/s; Fast ~0,10–0,12 $/s; Lite ~0,05–0,08 $/s (720p–1080p). Un clip da 8 s Lite ≈ 0,40–0,65 $; 77 esercizi ≈ 30–50 $ senza rigenerazioni.
- Gemini app: niente video sul piano gratuito; abbonamenti Google AI 2–5 video/giorno.
- Google Flow: segnalati ~50 crediti/giorno gratuiti senza abbonamento.
- Kling / Hailuo: crediti gratuiti limitati (clip ~5 s), buoni sul movimento umano.

## Commercializzazione: costo per utente (stima CTO, 2026-12-06)
- Prezzi Anthropic correnti per milione di token: Opus 5.5 4 $ in entrata, 20 $ in uscita, 0,20 $ in cache; Sonnet 5.5 2 $ / 10 $; Haiku 5.5 0,10 $ / 0,50 $.
- Ipotesi: 60 messaggi al mese (≈12k token di contesto, ≈80 % in cache, ≈1,5k in uscita) più 4 piani (≈15k in uscita). Risultato: **Opus 5.5 ≈ 3–5 $ per utente al mese**, Sonnet 5.5 ≈ 1,5–2,5 $. Serve un tetto per utente.
- Infrastruttura proposta: Workers Paid 5 $/mese con le quote incluse [NV]; R2 0 € fino a 10 GB; dominio ≈10 €/anno; pagamenti con merchant of record ≈5 % + 0,50 $ a transazione [NV]. Dettagli in `docs/azienda/audit-tecnico.md`.

## Commercializzazione: costo per utente (business-strategist, 2026-12-06)
Dettagli in [analisi/business.md](analisi/business.md) e `docs/azienda/audit-business.md`.

| Voce | Costo | Stato |
|---|---|---|
| Coach su Opus 5.5 (oggi) | ≈ 5 $/utente attivo/mese (60 messaggi, 2 piani) | stima su listino [V] |
| Coach su Sonnet 5.5 | ≈ 2,5 $/utente/mese | stima |
| **Coach mix Haiku 5.5 (chat) + Sonnet 5.5 (piani)** | **≈ 0,65 $/utente/mese** (utente intenso ≈ 2 $) | stima, proposta |
| Cloudflare Workers Paid (serve per molti utenti) | 5 $/mese fissi + < 0,02 $/utente | [NV] |
| Stripe UK | 1,5% + 20p + Billing 0,7% (≈ 0,38 £ su 7,99 £) | [NV] |
| Merchant of record (gestisce l'IVA) | Paddle ≈ 5% + 50¢ [M]; Stripe Managed Payments +0,4% | [NV] |
| Apple App Store (se si passa all'app) | 15% + 99 $/anno | [V] |
| Repo privato: GitHub Pro con Pages | 4 $/mese | [NV] |
| Repo privato: hosting su Cloudflare (raccomandato) | 0 + dominio ≈ 10 £/anno | [NV] |
| Registrazione ICO | ≈ 52 £/anno | [M] |
| Revisione legale iniziale | ≈ 1–3k £ una tantum | [M] |
| Video "con il tuo volto" per utente | 35–50 $ per 77 esercizi; 5–10 $ per i soli esercizi del piano | da costi video sopra |
- **Trascrizione integrale con Gemini** (misurata il 2026-12-06): uno Short di circa 1 minuto costa circa 3.000 token di input e 150 di output. L'intero canale di Mattia Pieri (1.184 video, in gran parte Shorts) costa pochi dollari; i video lunghi pesano circa 100 token al secondo a bassa risoluzione [NV]. Tetto della coda: 1.000 video al giorno (`tr:dailyCap`). Fonte: `raw/divisione-social/2026-12-06-test-mattia-pieri.md`.

## CI GitHub Actions (CTO, 2026-12-06)
- `verify.yml`: circa 4 minuti per push o PR su Linux. Repo pubblico: gratis senza limiti [V]. Repo privato (decisione S0): 2.000 minuti al mese gratis sul piano Free, cioè circa 500 corse al mese [NV]; oltre, 0,008 $/minuto [NV].

## Hosting dell'app su Cloudflare (CTO, 2026-12-06)
- App servita dal Worker `fitness-coach-api` con i file nel bundle: ogni file statico è una richiesta del Worker (100.000 al giorno gratis sul piano Free [V]; un avvio a freddo dell'app ≈ 10 richieste, poi lavora il service worker). Costo aggiunto oggi: 0 €. Con gli static assets veri (deploy da CI con token) i file statici sarebbero gratis e fuori dal conteggio [NV].

## Piano del primo avvio (S9, misurato il 2026-12-06)
- Una generazione reale in produzione (`POST /onboarding/plan`, `claude-sonnet-5-5`, effort `low`, profilo di prova: massa, 4 giorni da 60 min, palestra, onnivoro): **12.225 token in entrata, 12.029 in uscita, 0,157 $, 58 s** [V]. Prezzi usati: Sonnet 5.5 2 $ / 10 $ per milione.
- Tetto in codice (`worker/src/onboarding.ts`): 1 $/giorno e 10 $/mese (≈ 6 piani al giorno), 5 richieste per IP al giorno; prenotazione del caso peggiore (20.000 token in uscita ≈ 0,23 $) prima della chiamata. Oltre il tetto l'app usa il piano costruito sul telefono (costo 0).
- Per ridurre: togliere la bozza dal prompt (−8k token in entrata, ≈ −0,016 $) o far scrivere al modello solo le parti che cambiano (cue, howTo, pasti): stima −50 % sull'uscita.

## Registro unico della spesa AI (CTO, 2026-12-06)
- Tetto: **25 $/mese per tutte le chiamate AI a pagamento** (coach, piani, Gemini, immagini e video), variabile `AI_MONTHLY_USD`; la chiamata si ferma **prima** del tetto (prenotazione del caso peggiore). Codice: `worker/src/spend.ts`; totale in Impostazioni › Avanzate.
- Prezzi usati per le stime: Anthropic Opus 4/20, Sonnet 2/10, Haiku 0,10/0,50 $ per milione (cache 0,1× in lettura, 1,25× in scrittura); Gemini Flash 0,50 $ in entrata e 3 $ in uscita per milione [NV, prezzo prudente]; immagini 0,04 $, video 0,07 $/s (stime di `videoGen.ts`) [NV]. Prenotazione per una chiamata Gemini: 0,15 $.
- Non incluso: Apify (credito gratuito di 5 $/mese con tetto per run), Cloudflare (gratis). La fattura dei fornitori resta la fonte di verità: il registro è una stima prudente.
