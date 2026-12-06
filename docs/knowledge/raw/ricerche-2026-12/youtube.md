# YouTube → conoscenza del coach – ricerca del 2026-12-03

ai.google.dev e youtube.com erano bloccati dalla rete di questo ambiente: i numeri vengono da snippet di ricerca. [non verificato] = da ricontrollare.

## 1. Gemini API con l'URL YouTube (scelta migliore)
- Gemini accetta un URL YouTube pubblico come input video (`file_data.file_uri`): Google scarica il video, quindi **il blocco degli IP datacenter non conta**. Una sola chiamata dà trascrizione + analisi visiva della tecnica.
- Free tier: fino a **8 ore di video YouTube al giorno**; solo video pubblici; un video per richiesta.
- Dal 2026-04-01 il free tier avrebbe solo modelli Flash/Flash-Lite [non verificato]; i limiti giornalieri di richieste sono contraddittori (250 vs ~20/giorno) → controllare in AI Studio.
- Token: Gemini 3 ≈ 70 token/fotogramma (1 fps, risoluzione default), audio ≈ 25 token/s → ~340k token per ora di video. Video lunghi: `mediaResolution: LOW`.
- A pagamento: Gemini 3 Flash ~0,50 $/M token input → **~0,17–0,20 $ per ora di video**; un video di 15 min ≈ 0,05 $ [terza parte].
- **Problema noto**: dai Cloudflare Workers capita `400 User location is not supported` (dipende dal data center). AI Gateway non risolve. Riserva: chiamare Gemini da **GitHub Actions** (Google non blocca quegli IP).
- Da verificare prima di costruire: ID modelli attuali, limiti free, se `mediaResolution` va insieme a `file_uri` YouTube.

## 2. Trovare i nuovi video
- **YouTube Data API v3**: quota gratuita 10.000 unità/giorno; `playlistItems.list` sulla playlist uploads (`UC…` → `UU…`) costa 1 unità; `search.list` 100. 20 canali ogni ora ≈ 480 unità/giorno.
- RSS `feeds/videos.xml`: ultimi ~15 video, 404 intermittenti nel 2026 → usarlo solo come riserva.

## 3. API di trascrizioni (solo testo, raggiungibili dal Worker)
| Servizio | Gratis | A pagamento |
|---|---|---|
| TranscriptAPI | 100 crediti | 5 $/mese per 1.000; ha un server MCP |
| Supadata | 100/mese | 5 $/mese per 300; 17 $/mese per 3.000 |
| ScrapeCreators | 100 crediti | 47 $ per 25k, non scadono |
| SearchAPI | 100 richieste | da 40 $/mese |
| Apify | 5 $/mese di credito | 0,5–5 $/1000 |
| youtube-transcript.io | ~25/mese | ~9,99 $/mese per 1.000 [terza parte] |

## 4. Proxy residenziali propri
Webshare 3,50 $/GB (il piano gratuito dà errore 407); youtube-transcript-api ha `WebshareProxyConfig`. yt-dlp richiede anche il plugin PO token. Più manutenzione, poco risparmio.

## 5. GitHub Actions
YouTube blocca ancora lo scraping diretto dagli IP di GitHub. Va bene come **scheduler** che chiama Gemini o un'API di trascrizioni.

## 6. NotebookLM
Nessuna API ufficiale per account personali. Client non ufficiali (notebooklm-py, notebooklm-mcp-2026) basati su cookie: fragili, non adatti a una pipeline automatica.

## 7. Claude / MCP
- MCP locali (hancengiz/youtube-transcript-mcp, kimtaeyoon83/mcp-server-youtube-transcript) funzionano dal PC di casa, sono bloccati nel cloud.
- MCP ospitati (TranscriptAPI MCP) si aggiungono come connettore personalizzato su claude.ai, con chiave API.
- In questa sessione cloud youtube.com è bloccato; Claude non guarda video.

## Script esistente
`tools/ricerca-trainer/` (yt-dlp sul PC Windows di casa): funziona, ma serve il PC acceso. Resta utile per raccolte in blocco.

## Raccomandazione
Cron sul Worker: Data API (gratis) → Gemini Flash con URL YouTube → JSON (trascrizione riassunta, consigli, tecnica esercizi con timestamp) → archivio → il coach lo usa. Gratis fino a 8 h di video al giorno. Riserva: TranscriptAPI/ScrapeCreators + Claude per riassumere.
