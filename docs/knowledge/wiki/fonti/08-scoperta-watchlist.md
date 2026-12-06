---
tipo: fonte
aggiornato: 2026-12-06
fonti: [raw/divisione-social/08-scoperta-watchlist.md]
stato: attuale
---

# Scoperta di creator e watchlist (ricerca del 2026-12-04)

## In breve
- Per scoprire creator su Instagram e TikTok non esiste una via gratuita e ufficiale che funzioni per il nostro uso.
- La via pratica è una lista fissa di creator (creator.md) letta via Apify, più una ricerca per hashtag a basso volume su una lista chiusa (circa 1-2 $ al mese).
- Per valutare un creator bastano quattro regole semplici, calcolabili con i dati che Apify già restituisce.
- La watchlist settimanale guarda changelog Meta e TikTok, changelog Apify, repo GitHub degli scraper e registri MCP.

## Dati chiave
| Dato | Valore | [V]/[NV] | Data |
|---|---|---|---|
| Apify, registro MCP ufficiale | presente come `com.apify/apify-mcp-server` | [V] | 2026-12-04 |
| Apify MCP, versione | 0.23.3 del 2026-12-03 (repo GitHub) | [V] | 2026-12-03 |
| Apify, hashtag scraper | 2,30 $ ogni 1.000 (store) oppure "da 1,90 $" (pagina prezzi) | [NV] | 2026-12-04 |
| yt-dlp, ultima release | 2026.11.23 | [V] | 2026-11-23 |
| instaloader, ultima release | 4.16.1 (la watchlist diceva 4.15.3, superata) | [V] | 2026-11-29 |
| TikTok-Api | attivo: v7.3.6 del 2026-11-28 (smentisce "fermo dal 2026-04") | [V] | 2026-11-28 |
| Smithery, chiusura del proxy | 31 ottobre 2026, da snippet | [NV] | 2026-12-04 |
| Abbonamenti per valutare creator (Modash, HypeAuditor) | "da circa 47 $ al mese" oppure "120 $ o più" (fonte incoerente) | [NV] | 2026-12-04 |
| Creative Center TikTok | fonte gratuita, ma la pagina non si apre | [NV] | 2026-12-04 |

## Conclusioni e raccomandazioni della fonte
1. Non costruire un motore di scoperta automatica. La lista fissa più una ricerca per hashtag a basso volume dà quasi tutto il valore a costo minimo.
2. Tenere Creative Center come fonte manuale settimanale per i trend di nicchia.
3. Usare CreatorDB o Social Blade solo come controllo manuale. Non abbonarsi a Modash o HypeAuditor.
4. Aggiungere al Worker una verifica di anomalia semplice (mediana delle visualizzazioni, rapporto commenti su follower), come nota per il revisore umano.
5. Verificare la documentazione di ScrapeCreators prima di usare l'endpoint hashtag: cerca post indicizzati da Google, non il feed.
6. Aggiornare il prezzo Apify reale alla prima esecuzione.
7. Sui post utili conta la competenza di chi parla e la presenza di un contenuto pratico (durata da 15 secondi a 10 minuti), più che l'engagement.

## Contraddizioni e dubbi
- **Prezzo hashtag Apify:** 2,30 $ oppure 1,90 $ ogni 1.000.
- **Modash e HypeAuditor:** la sintesi dice "da circa 47 $ al mese", la raccomandazione dice "120 $ o più".
- **Smithery:** se la data del 31 ottobre è vera, la chiusura è già avvenuta. Da verificare subito. La fonte 01 la dà per confermata.
- **Fonti di ricerca:** gli URL di topic GitHub (`instagram-scraper`, `tiktok-scraper`) danno 404. Vanno tolti dalla watchlist.

## Pagine wiki collegate
- [Apify](../entita/apify.md), [ScrapeCreators](../entita/scrapecreators.md), [Instagram](../entita/instagram.md), [TikTok](../entita/tiktok.md)
- [MCP server](../entita/mcp-server.md), [yt-dlp](../entita/yt-dlp.md), [Instaloader](../entita/instaloader.md), [YouTube](../entita/youtube.md)
- [Qualità dei consigli](../concetti/qualita-dei-consigli.md)
- [Strategia social](../analisi/strategia-social.md)
- [Creator](../creator.md), [Fonti da monitorare](../fonti-da-monitorare.md)

## Correzioni successive
- **Verifica ondata 2 (2026-12-04):** Apify è nel registro MCP ufficiale (confermato). instaloader va aggiornato a 4.16.1. TikTok-Api è attivo, non fermo. Il feed Messenger di Meta non è il changelog Instagram.
- **Correzioni proposte per watchlist.md:** aggiungere la verifica del registro MCP per `apify`; aggiungere il repo `apify/apify-mcp-server` con il suo feed; aggiornare instaloader; rimuovere i topic GitHub che danno 404; verificare subito Smithery.

## Fonte grezza
[raw/divisione-social/08-scoperta-watchlist.md](../../raw/divisione-social/08-scoperta-watchlist.md)
