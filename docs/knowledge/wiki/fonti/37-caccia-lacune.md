---
tipo: fonte
aggiornato: 2026-12-06
fonti: [raw/divisione-social/37-caccia-lacune.md]
stato: attuale
---

# 37 - Caccia alle lacune (strumenti per trascrivere reel)

## In breve
- Sono state fatte 15 ricerche. Strumenti nuovi rispetto all'indice: app iOS per reel (ReSerch, Simmr), estensioni Chrome, bot Telegram self-hosted, MCP YouTube, Skool Classroom Scraper, servizi "knowledge base per reel".
- Nessun servizio ufficiale di Instagram o TikTok permette di esportare i contenuti salvati o di farli leggere a un'AI.
- Gemini e ChatGPT non leggono in modo affidabile un link Instagram o TikTok: serve prima scaricare o trascrivere. Un caso riportato di trascrizione inventata da Gemini è [NV].
- Nessun prodotto 2026 costruisce un coach AI dai video di influencer. Il progetto AthleanX (hobby) usa un RAG su YouTube, non su Instagram o TikTok.

## Dati chiave

| Dato | Valore | [V]/[NV] | Data |
|---|---|---|---|
| Apify, attori di trascrizione reel | Circa 0,006 $ a reel (una scheda); altre a 6 $ ogni 1.000 | [NV] | 2026-12-04 |
| Skool Classroom Scraper (Apify) | Circa 0,005 $ a lezione. Per i corsi privati serve il cookie di un membro | [NV] | 2026-12-04 |
| YouTube MCP (open source) | Gratis in locale. Versioni remote con 50 crediti gratis o abbonamento | [NV] | 2026-12-04 |
| Reel Transcribe (Chrome) | Chiave OpenAI propria, pagata a consumo | [NV] (la fonte 42 la marca [V], con contraddizioni) | 2026-12-04 |
| Recall, RecapIt e simili | Piano free o a pagamento. Solo post pubblici | [NV] | 2026-12-04 |
| Gemini con link Instagram o TikTok | Nessuna conferma di lettura diretta | [NV] | 2026-12-04 |
| Servizi web di trascrizione | Gratis con limiti, a pagamento per file | [NV] | 2026-12-04 |

## Conclusioni e raccomandazioni della fonte
1. Provare Apify (trascrizione reel) su 3 reel pubblici di creator che hanno dato il permesso. Misurare costo reale e successi o fallimenti. Aggiornare il dossier 03 e 05, senza duplicare.
2. Aggiungere il YouTube MCP al dossier 05 per la parte YouTube.
3. Chiedere all'utente di abilitare in rete `apps.apple.com`, `docs.recall.it`, `apify.com` e `chromewebstore.google.com`.
4. Non usare Gemini o ChatGPT con il link diretto: scaricare o trascrivere prima e incollare il testo.
5. Scartare per il progetto: Recall, RecapIt, Simmr e Pestle, perché non servono a far leggere l'AI.

Per il progetto, i rischi sono questi: i termini di Instagram, TikTok e Skool vietano in genere lo scraping. Le estensioni Chrome lavorano nel browser dove l'utente è loggato. Le trascrizioni di contenuti protetti non vanno nel repo pubblico.

## Correzioni successive
Nessuna sezione di correzione in questa fonte. Domande aperte: se ReSerch copre Instagram e quanto costa; se Skool permette l'esportazione; i prezzi reali di Apify per reel.

## Pagine wiki collegate
- [Apify](../entita/apify.md)
- [YouTube](../entita/youtube.md)
- [MCP server](../entita/mcp-server.md)
- [Gemini](../entita/gemini.md)
- [Skool](../entita/skool.md)
- [Instagram](../entita/instagram.md)
- [TikTok](../entita/tiktok.md)
- [yt-dlp](../entita/yt-dlp.md)
- [Trascrizione video](../concetti/trascrizione-video.md)
- [Termini e rischi legali](../concetti/termini-e-rischi-legali.md)

## Fonte grezza
[raw/divisione-social/37-caccia-lacune.md](../../raw/divisione-social/37-caccia-lacune.md)
