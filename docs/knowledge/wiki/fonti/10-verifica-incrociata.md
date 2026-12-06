---
tipo: fonte
aggiornato: 2026-12-06
fonti: [raw/divisione-social/10-verifica-incrociata.md]
stato: attuale
---

# Verifica incrociata indipendente: prezzi, crediti e limiti

**In breve**
- Secondo controllo fatto da zero, con ricerche web e senza leggere i dossier 01-08. Data: 2026-12-04.
- Il budget di ricerca è finito: 16 ricerche su 24 pianificate. Molti dati vengono da snippet e da siti di terzi, non da pagine ufficiali.
- Le discrepanze più forti: prezzi Apify (anche per lo stesso attore), tre modelli di prezzo di clockworks/tiktok-scraper, crediti gratis di ScrapeCreators e TranscriptFetch.
- Dati più solidi: Workers AI (10.000 neuroni al giorno), Media Transformations (5.000 unità gratis al mese), GitHub Actions gratis su repo pubblici, oEmbed Instagram senza token.
- Le ondate successive (2-bis, 5, 7, 9, 11) hanno chiuso o precisato alcuni punti. Vedi "Correzioni successive".

**Dati chiave**

| Dato | Valore | [V]/[NV] | Data |
|---|---|---|---|
| Apify Free: crediti | 5 $ al mese, senza carta, non riportati. A esaurimento i servizi si bloccano fino al ciclo successivo | [V] (due fonti concordi) | 2026-12-04 |
| apify/instagram-reel-scraper | 2,30 $ per 1.000 reel. Il "da 1,00 $" non è confermato | 2,30: [V] medio. 1,00: [NV] | 2026-12-04 |
| apify/instagram-scraper | "da 1,50 $" per 1.000 in pagina prezzi; 2,30 $ in issue e concorrente | [NV] | 2026-12-04 |
| clockworks/tiktok-scraper | Pay per event. Tre modelli di prezzo nello stesso periodo. Valore finale non trovato | [NV] | 2026-12-04 |
| ScrapeCreators: crediti gratis | 100 una tantum, non mensili, non scadono. Trascrizione TikTok: 1 credito (più 10 con fallback AI sotto i 2 minuti) | [V] medio-alto. Il "1.000" è [NV] | 2026-12-04 |
| ScrapeCreators: pacchetti | 47 $ per 25.000 crediti; 497 $ per 500.000 | [NV] (fonti terze) | 2026-12-04 |
| Supadata: piano gratis | 100 crediti al mese. Trascrizione esistente: 1 credito. AI senza sottotitoli: 2 crediti al minuto | [NV] (snippet di terzi) | 2026-12-04 |
| TranscriptFetch: crediti gratis | 100 al mese, senza riporto. Una fonte minoritaria dice 50 | [V] medio per 100 | 2026-12-04 |
| Cloudflare Workers AI | 10.000 neuroni al giorno gratis. Oltre: 0,011 $ per 1.000 neuroni | [V] (snippet della pagina prezzi) | 2026-12-04 |
| Whisper large-v3-turbo | 46,63 neuroni per minuto di audio, circa 214 minuti al giorno gratis. Il "10 min al giorno" è superato | [V] medio-alto | 2026-12-04 |
| Cloudflare Browser Rendering, Free | 10 minuti browser al giorno. Browser concorrenti: 1 o 3, non chiaro | 10 min: [V]. Concorrenti: [NV] | 2026-12-04 |
| Gemini: limite richiesta inline | 100 MB (50 MB per i PDF) da gennaio 2026. File API: 2 GB per file, 48 ore | [V] medio-alto (blog Google) | 2026-12-04 |
| Gemini: richieste al giorno (free) | Non pubblicate in modo verificabile. Nessun numero è affidabile | [NV] | 2026-12-04 |
| Instagram oEmbed senza token | Attivo dal 15 giugno 2026. Rimossi dal 3 novembre 2025: thumbnail_url, thumbnail_width, thumbnail_height, author_name | [V] (due fonti, pagina non aperta) | 2026-12-04 |
| GitHub Actions, repo pubblico | Runner standard gratis e senza limite. Repo privato: Free 2.000 min al mese, Pro 3.000 | Pubblico: [V]. Privato: [NV] | 2026-12-04 |
| Runner GitHub: IP | Ubuntu e Windows usano range Azure; il pool espanso usa anche altri IP | [V] parziale (snippet) | 2026-12-04 |
| yt-dlp: ultima release trovata | 2026.08.19 (master 2026.08.20). Nulla dopo agosto | [NV] | 2026-12-04 |
| instaloader, TikTok oEmbed, Groq, tikwm | Non verificati (ricerca non eseguita) | [NV] | 2026-12-04 |

**Conclusioni e raccomandazioni della fonte**
- Prima di budgetare Apify, leggere la tabella prezzi live di ogni attore: le fonti non concordano nemmeno sullo stesso attore.
- Il costo di clockworks/tiktok-scraper su grandi volumi può essere molto più alto del previsto.
- I crediti gratis di ScrapeCreators e TranscriptFetch vanno verificati sul sito ufficiale.
- Il vero limite gratuito di Browser Rendering è 10 minuti al giorno.
- Non fidarsi di nessun numero trovato per le richieste giornaliere di Gemini.
- oEmbed Instagram non dà più autore né miniatura: chi genera miniature deve leggere i meta tag della pagina.

**Correzioni successive**
- **Ondata 2-bis (2026-12-04):** Apify Free risolto (ricorrente, senza carta). Limiti di concorrenza in conflitto (5 o 25). ScrapeCreators: 100 una tantum (risolto, fonti terze). TranscriptFetch resta a 100 (sito ufficiale non raggiunto). Prezzi hashtag Instagram ed EnsembleData: ancora [NV].
- **Ondata 5 (2026-12-04):** confermati Windsor Free (1 fonte, 30 giorni di storico, senza carta), yt-dlp.exe con curl_cffi (README letto) e il blocco dei IP cloud per youtube-transcript-api. Restano [NV]: limiti di Dataslayer, Gemini 8 ore al giorno su YouTube (media-bassa), API pubblica di Skool (Zapier richiede il piano Pro), PowerShell 5.1 con -Form.
- **Ondata 7 (2026-12-04):** nessuna pagina Apify aperta (DNS non risolto). Tutti i prezzi degli attori vengono da snippet. Il piano Free non fa girare attori a pagamento di terzi oltre la prova. Attori rental in dismissione (anno [NV]).
- **Ondata 9 (2026-12-04):** Media Transformations confermato (5.000 unità gratis, poi 0,50 $ ogni 1.000 unità uniche). Bing Search API ritirata l'11/08/2025 (media-alta). Brave: resta un credito di 5 $ al mese, quindi "nessun piano gratuito" è vero solo in parte. n8n su npm riparato dalla 2.48.0 (alta, dalla PR). Make Core in conflitto (9 o 16 $).
- **Ondata 11 (2026-12-04, terzo passaggio sui prezzi):** reel-scraper 2,30 $ per 1.000 (media); "da 1,00" resta [NV]. clockworks: valore finale non trovato (bassa). ScrapeCreators: 100 una tantum (media-alta). TranscriptFetch: 100 al mese (media). Make Free: 1.000 crediti, 2 scenari attivi, intervallo minimo 15 minuti (alta). Windsor Free: 1 fonte, 1 account, 1 utente, 30 giorni (alta). Il conteggio del profilo di terzi resta non risolvibile.

**Pagine wiki collegate**
- [Apify](../entita/apify.md), [ScrapeCreators](../entita/scrapecreators.md), [Supadata](../entita/supadata.md), [TranscriptFetch](../entita/transcriptfetch.md), [Windsor.ai](../entita/windsor-ai.md), [Make](../entita/make.md)
- [Gemini](../entita/gemini.md), [Workers AI](../entita/workers-ai.md), [Cloudflare Media Transformations](../entita/cloudflare-media-transformations.md), [GitHub Actions](../entita/github-actions.md)
- [oEmbed](../concetti/oembed.md), [Crediti gratuiti](../concetti/crediti-gratuiti.md), [Trascrizione video](../concetti/trascrizione-video.md), [Blocco IP datacenter](../concetti/blocco-ip-datacenter.md)
- [Costi](../costi.md), [Strategia social](../analisi/strategia-social.md)

**Fonte grezza**
- [10-verifica-incrociata.md](../../raw/divisione-social/10-verifica-incrociata.md)
