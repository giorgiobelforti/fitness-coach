---
tipo: fonte
aggiornato: 2026-12-06
fonti: [raw/divisione-social/06-tutorial-casi.md]
stato: attuale
---

# Tutorial e casi d'uso di AI con Instagram e TikTok (ricerca del 2026-12-04)

## In breve
- Non esiste un tutorial ufficiale di Anthropic su AI e Instagram o TikTok.
- I casi pronti sono quasi tutti template n8n, Make o Apify, con OpenAI o Gemini come motore AI.
- Il caso più vicino alla nostra architettura è reel-relay: un server personale con MCP, che riceve i link dalla condivisione iOS o da un bot Telegram.
- Consiglio: non costruire un agente con browser per leggere i reel. Usare Apify per metadati e sottotitoli, come previsto.

## Dati chiave
| Dato | Valore | [V]/[NV] | Data |
|---|---|---|---|
| Template n8n 20912 | Telegram, poi Apify, poi OpenAI, poi risposta su Telegram, cache 24 ore. NON scrive su Notion | [NV] | 2026-12-04 |
| Template Notion | è il template 21770 | [NV] | 2026-12-04 |
| Costo per reel con Apify (template) | circa 0,01 $ | [NV] | 2026-12-04 |
| Pipeline ColdIQ | circa 0,05 $ per reel (dichiarato) | [NV] | 2026-12-04 |
| reel-relay | MIT, self-hosted, MCP; Groq gratis solo se il reel non ha sottotitoli | [NV] | 2026-12-04 |
| SousVid | MIT, 18 stelle, 20 commit; usa OpenRouter | [V] (licenza e chiavi) | 2026-12-04 |
| ClawdBites | MIT, 0 stelle; la scansione automatica di ClawHub lo segnala come sospetto | [NV] | 2026-12-04 |
| App consumer "salva i reel" | prodotti a pagamento o freemium, dati di marketing | [NV] | 2026-12-04 |

## Conclusioni e raccomandazioni della fonte
1. Non costruire un agente con browser per i reel. Instagram blocca headless e automazioni.
2. Usare attori Apify per metadati e sottotitoli. Tenere due attori TikTok e due per Instagram come riserva.
3. Copiare il formato di scheda (autore, data, URL, hook, consigli, livello di prova, tag) dal benchmark delle app. Il formato è nostro, il prodotto no.
4. Valutare reel-relay come riferimento per un canale a più vie. Per l'app serve il Worker, non un tunnel verso casa. Se il Worker venisse bloccato su Instagram, reel-relay sul PC di casa sarebbe la riserva.
5. Aggiungere il bot Telegram come fonte di ingresso: è gratis, risponde subito e non richiede revisione.
6. Non usare il webhook IFTTT "nuovo post": scatta alla pubblicazione, non alla condivisione.

## Contraddizioni e dubbi
- **Template n8n 20912:** la prima ricerca diceva che scrive su Notion. La verifica ha corretto: è il 21770.
- **Pagine bloccate:** n8n, Make, Apify e browser-use non si aprono da questo ambiente. Prezzi e stato dei template restano non verificati.
- **ClawdBites:** rischio di sicurezza da leggere prima dell'uso.

## Pagine wiki collegate
- [Apify](../entita/apify.md), [Make](../entita/make.md), [Comando rapido iOS](../entita/comando-rapido-ios.md)
- [MCP server](../entita/mcp-server.md), [Claude](../entita/claude.md), [Browser agentici](../entita/browser-agentici.md)
- [Instagram](../entita/instagram.md)
- [Proposte per l'app](../analisi/proposte-app.md)

## Correzioni successive
- **Verifica ondata 2 (2026-12-04):** il template 20912 non scrive su Notion (corretto). La versione con Notion è il 21770.
- **Verifica ondata 2-bis (2026-12-04):** SousVid ha licenza MIT e usa chiavi OpenRouter. ClawdBites è parziale: Whisper locale senza chiave, ma la scansione lo segnala.

## Fonte grezza
[raw/divisione-social/06-tutorial-casi.md](../../raw/divisione-social/06-tutorial-casi.md)
