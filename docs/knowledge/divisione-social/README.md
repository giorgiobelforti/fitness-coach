# Divisione Social – AI × Instagram/TikTok

Sotto-divisione del progetto dedicata **solo** a come far interagire l'AI con Instagram e TikTok. Creata il 2026-12-04.

## Organizzazione
- **Capo divisione**: agente `capo-divisione-social` (`.claude/agents/capo-divisione-social.md`). Coordina, verifica, sintetizza, decide cosa proporre per l'app.
- **Ricercatori**: agenti `ricercatore-social` (modello Haiku, economici), uno per tema, in parallelo.
- **Aggiornamento**: ogni settimana una sessione programmata controlla la `watchlist.md`, aggiorna i dossier e scrive in `changelog.md`.

## Indice dei dossier
| File | Tema |
|---|---|
| `00-brief-capo-divisione.md` | Brief strategico: stato dell'arte, classifica, raccomandazioni |
| `01-mcp-claude.md` | MCP server, skill e integrazioni Claude/LLM per IG e TikTok |
| `02-open-source.md` | Scraper/downloader open source (instaloader, yt-dlp, TikTok-Api, instagrapi, cobalt…) |
| `03-api-commerciali.md` | API e scraper a pagamento (Apify, ScrapeCreators, EnsembleData, RapidAPI, Bright Data…) |
| `04-api-ufficiali.md` | API ufficiali Meta e TikTok, oEmbed, policy |
| `05-trascrizione-video.md` | Sottotitoli, trascrizione, comprensione video con l'AI |
| `06-tutorial-casi.md` | Tutorial, video YouTube, blog, flussi n8n/Make, agenti con browser |
| `07-community-rischi.md` | Cosa dicono Reddit/HN/X: cosa si rompe, anti-bot, ban, legale |
| `08-scoperta-watchlist.md` | Trovare creator/contenuti migliori + fonti da monitorare |
| `watchlist.md` | Fonti da controllare a ogni aggiornamento |
| `changelog.md` | Novità, settimana per settimana |

Conoscenza precedente: `../social-instagram-tiktok.md` (ricerca del 2026-12-03 e implementazione con Apify).
