# Instagram e TikTok → conoscenza del coach – ricerca del 2026-12-03

Prezzi presi da snippet di ricerca; quelli marcati [non verificato] vanno ricontrollati sulle pagine prezzi (bloccate dalla rete di questo ambiente).

## Classifica (dal più economico affidabile)
1. **Comando Rapido iOS "Condividi → Worker" + Apify (credito gratuito) + Whisper su Cloudflare Workers AI** ≈ 0 $/mese.
   - Apify Free: 5 $/mese di credito, senza carta; scade ogni mese.
   - Reel Instagram: Apify Instagram Reel Scraper ~2,30 $/1000 (o "da 1 $/1000") [non verificato]; attori della community ≤0,49 $/1000.
   - TikTok: scraper Clockworks 2,50–4 $/1000; attori sottotitoli/trascrizioni 1–2 $/1000.
   - 300 video/mese ≈ 0,30–1,20 $ → dentro il credito gratuito.
   - Trascrizione: Workers AI `whisper-large-v3-turbo` = 46,63 neuroni/minuto; gratis 10.000 neuroni/giorno ≈ **214 minuti audio/giorno gratis**. Poi 0,011 $/1000 neuroni.
   - Se l'attore TikTok restituisce già i sottotitoli, niente trascrizione.
2. **Supadata**: 1 credito per trascrizione esistente, 2/minuto se generata. Free 100 crediti/mese (oppure 25) [non verificato]; Basic ~5 $/mese.
3. **ScrapeCreators**: 100 crediti gratis; 47 $ = 25.000 crediti senza scadenza [non verificato].
4. EnsembleData: free 50 unità/giorno, solo metadati; piani da 100 $/mese.
5. **Fai-da-te (yt-dlp, instaloader con account secondario)**: Instagram blocca subito gli IP dei datacenter (Cloudflare, GitHub Actions); i cookie non bastano. Funziona solo da IP di casa, con rischio ban dell'account. TikTok: yt-dlp `--impersonate chrome` (curl_cffi). **Non è la via principale.**

## API ufficiali
- Instagram Business Discovery: legge media pubblici di account Business/Creator (didascalia, view_count), niente trascrizioni. Serve un proprio account professionale + pagina Facebook + app Meta.
- **oEmbed Instagram senza token** (da metà 2026) → didascalia. **oEmbed TikTok** pubblico → titolo/didascalia, autore, miniatura. Metadati gratis.
- TikTok Display API: solo i propri video. Research API: solo ricercatori.

## Raccolta link dall'iPhone
- Le PWA su iOS **non** supportano Web Share Target (bug WebKit 194593, aperto dal 2019).
- **Comando Rapido** nel foglio di condivisione: prende l'URL → POST `{url}` al Worker con header segreto. Gratis, un tocco, funziona da Instagram e TikTok.
- Alternativa: **bot Telegram** (gratis) con webhook verso il Worker, che può anche rispondere ("salvati 3 consigli").

## Trascrizione: prezzi
| Opzione | Prezzo |
|---|---|
| CF Workers AI whisper-large-v3-turbo | ~214 min/giorno gratis, poi ~0,0005 $/min |
| Groq whisper-large-v3-turbo | 0,04 $/ora audio; free con limite 25 MB [non verificato] |
| Gemini 2.5 Flash | free tier; a pagamento audio 1 $/M token, video 0,30 $/M |
| OpenAI gpt-4o-mini-transcribe | ~0,003 $/min |

Gemini accetta come URL **solo YouTube**: per TikTok/Instagram bisogna scaricare e caricare il file.

## Progetti esistenti (codice di riferimento)
TranscriptFetch MCP, Clipscript MCP, SociaVault MCP (servizi a pagamento dietro); media-mcp (github.com/woosal1337/media-mcp, self-hosted con Cobalt + Whisper). Nessuno crea una base di conoscenza persistente.

## Rischi
- I ToS di Instagram/TikTok vietano lo scraping; con Apify/ScrapeCreators non si usa un proprio account. Uso personale a basso volume → rischio pratico basso.
- Salvare consigli distillati con fonte e link, non i video interi (copyright).
- Gli attori si rompono quando le piattaforme cambiano: tenere un secondo fornitore come riserva.

## Architettura proposta
1. Raccolta: Comando Rapido → `POST /ingest` sul Worker (opzionale bot Telegram).
2. Coda in D1; Cron ogni ~15 min.
3. oEmbed (gratis) → attore Apify per URL video o sottotitoli.
4. Sottotitoli se presenti, altrimenti Whisper su Workers AI (riserva: Groq).
5. Claude Haiku distilla in JSON: consigli, protocolli, qualità delle prove, tag, autore, URL.
6. D1 (+ Vectorize free) → il coach recupera i consigli pertinenti con citazione.
7. Facoltativo: Cron settimanale sui nuovi post dei creator seguiti, con budget mensile massimo.
