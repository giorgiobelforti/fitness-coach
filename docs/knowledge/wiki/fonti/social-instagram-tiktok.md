---
tipo: fonte
aggiornato: 2026-12-06
fonti: [raw/ricerche-2026-12/social-instagram-tiktok.md]
stato: attuale
---

# Instagram e TikTok per la conoscenza del coach (ricerca del 2026-12-03)

## In breve
- Classifica delle vie: 1) Comando Rapido iOS + Apify (credito gratuito) + Whisper su Workers AI, circa 0 $ al mese; 2) Supadata; 3) ScrapeCreators; 4) EnsembleData; 5) fai-da-te con yt-dlp o instaloader, solo da IP di casa e con rischio di ban.
- Implementazione scelta (2026-12-04): Apify, senza account social dell'utente. Il Worker lancia una run per piattaforma ogni 84 ore.
- Costo stimato circa 1,5 $ al mese, dentro i 5 $ gratuiti di Apify.
- Rischi: i ToS vietano lo scraping; gli attori si rompono; serve un secondo fornitore come riserva.

## Dati chiave
| Dato | Valore | [V]/[NV] | Data |
|---|---|---|---|
| Apify Free | 5 $/mese di credito, senza carta; scade ogni mese | [NV] | 2026-12-03 |
| Apify Instagram Reel Scraper | circa 2,30 $/1000 (o "da 1 $/1000") | [NV] | 2026-12-03 |
| Clockworks TikTok | 2,50–4 $/1000; attori sottotitoli 1–2 $/1000 | [NV] | 2026-12-03 |
| Whisper large-v3-turbo | 46,63 neuroni/min; circa 214 min/giorno gratis; poi 0,011 $/1000 neuroni | [NV] | 2026-12-03 |
| Supadata | 1 credito per trascrizione esistente; 2 al minuto se generata; free 100 crediti al mese (o 25) | [NV] | 2026-12-03 |
| ScrapeCreators | 100 crediti gratis; 47 $ = 25.000 crediti senza scadenza | [NV] | 2026-12-03 |
| EnsembleData | free 50 unità al giorno, solo metadati; piani da 100 $/mese | [NV] | 2026-12-03 |
| Groq Whisper | 0,04 $/ora; free con limite di 25 MB | [NV] | 2026-12-03 |
| OpenAI gpt-4o-mini-transcribe | circa 0,003 $/min | [NV] | 2026-12-03 |
| Costo stimato Apify | circa 1,1 $ Instagram + 0,3 $ TikTok = circa 1,5 $/mese | [NV] stima | 2026-12-04 |
| oEmbed Instagram | senza token da metà 2026; senza autore e miniatura; non va usato nella pipeline | [NV] | 2026-12-04 |
| Run sincrona (link scaduto) | circa 0,003 $ a post | [NV] | 2026-12-04 |

## Conclusioni e raccomandazioni della fonte
- Comando Rapido: prende l'URL e fa POST `{url}` al Worker con header segreto. Funziona da Instagram e TikTok. Riserva: bot Telegram con webhook.
- Implementazione: `apify~instagram-reel-scraper` (fino a 4 post per creator) e `clockworks~tiktok-scraper`. L'mp4 di TikTok resta nel key-value store di Apify.
- Analisi: il Worker scarica l'mp4. Fino a 18 MB lo manda a Gemini in base64; oltre usa la Files API. Se il link è scaduto, una run sincrona riprende il singolo post.
- Da verificare alla prima run: i nomi dei campi di output. Se mancano, i post vengono scartati (vedere nei log `instagram: N post trovati`).
- Architettura proposta: Comando Rapido → `POST /ingest` → coda D1 → Cron ogni 15 min → oEmbed → sottotitoli o Whisper → Haiku distilla in JSON → D1 e Vectorize.
- Fai-da-te: Instagram blocca subito gli IP dei datacenter (Cloudflare, GitHub Actions). I cookie non bastano. Non è la via principale.

## Contraddizioni e dubbi
- L'architettura proposta usa Whisper per la trascrizione; l'implementazione usa Gemini sull'mp4. La scelta finale è l'implementazione.
- L'architettura include oEmbed al passo 3; la nota del 2026-12-04 lo esclude dalla pipeline.
- Il dossier [63](63-revisione-brief-v4.md) (n. 6) segnala che le fonti sul prezzo del reel Instagram non concordano (1,00–2,70 $). Il dossier [63](63-revisione-brief-v4.md) (n. 5) dubita che `lurkapi` e `mu0i` stiano nel credito gratuito.
- Il dossier 63 (n. 32) dice che il costo di 0,003 $ per post è senza fonte: 37 e 42 danno circa 0,006 $.

## Pagine wiki collegate
- [Instagram](../entita/instagram.md), [TikTok](../entita/tiktok.md), [Apify](../entita/apify.md), [Workers AI](../entita/workers-ai.md), [Gemini](../entita/gemini.md)
- [ScrapeCreators](../entita/scrapecreators.md), [Supadata](../entita/supadata.md)
- [oEmbed](../concetti/oembed.md), [Blocco IP datacenter](../concetti/blocco-ip-datacenter.md), [Termini e rischi legali](../concetti/termini-e-rischi-legali.md), [Crediti gratuiti](../concetti/crediti-gratuiti.md)
- [Strategia social](../analisi/strategia-social.md), [Costi](../costi.md), [Roadmap](../roadmap.md)

## Fonte grezza
[raw/ricerche-2026-12/social-instagram-tiktok.md](../../raw/ricerche-2026-12/social-instagram-tiktok.md)
