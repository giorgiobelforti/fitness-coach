---
tipo: fonte
aggiornato: 2026-12-06
fonti: [raw/divisione-social/02-open-source.md]
stato: attuale
---

# Strumenti open source per scaricare e leggere Instagram e TikTok (ricerca del 2026-12-04)

## In breve
- yt-dlp è lo strumento più attivo (ultima release 2026.11.23). Per TikTok c'è un guasto aperto (issue #17604) con un workaround da provare.
- Per Instagram, yt-dlp e instaloader funzionano con post pubblici in modo anonimo, con limiti e a bassa frequenza.
- instagrapi va escluso, perché richiede il login e le challenge sono frequenti.
- Nessuno di questi strumenti gira dentro Cloudflare Workers. Serve un host: il PC di casa (costo 0) oppure un VPS, che però è un IP di datacenter.

## Dati chiave
| Dato | Valore | [V]/[NV] | Data |
|---|---|---|---|
| yt-dlp: ultima release | 2026.11.23 | [V] | 2026-12-04 |
| yt-dlp TikTok, issue #17604 | rotto dal 1 set 2026; `chrome-146` funziona (circa 400 KB), `chrome-150` no (537 byte) | [V] (issue); causa [NV] | 2026-12-04 |
| yt-dlp TikTok, issue #16199 | chiusa il 13 mar 2026 con PR #16223 | [V] | 2026-03-13 |
| yt-dlp Instagram | release 2026.07.04 e 2026.08.19 con correzioni al login; storie con cookie rotte più volte | [V] | 2026 |
| instaloader: ultima release | 4.16.1 (con `LoginRequiredException`) | [V] | 2026-11-29 |
| instaloader: anonimo | limiti più stretti da IP "promiscui" (cloud, VPN, proxy) | [V] (documentazione) | 2026-12-04 |
| instagrapi: ultima release | 3.2.25, con login e challenge frequenti | [V] | 2026-12-03 |
| TikTok-Api | v7.3.6, serve `ms_token` e Playwright | [V] | 2026-11-28 |
| cobalt | codice con Instagram e TikTok; issue #1587 e #1553 aperte senza risposta | [NV] | 2026-12 |
| Blocco IP datacenter | non verificato in nessuna prova | [NV] | 2026-12-04 |
| Costo PC di casa / VPS | 0 euro / circa 4-6 euro al mese | [V] / [NV] | 2026-12-04 |

## Conclusioni e raccomandazioni della fonte
1. Non usare instagrapi, né login con l'account principale, né account secondari per scraping continuo.
2. TikTok: yt-dlp con `--impersonate` su un target esplicito, dal PC di casa, solo video pubblici e senza login. Come riserva, gallery-dl per i profili.
3. Instagram: yt-dlp anonimo per i reel pubblici, oppure instaloader anonimo per i profili, a bassa frequenza. Evitare storie e cookie. Apify resta la fonte principale, perché scarica dal suo IP.
4. Architettura: il download non può stare nel Worker (è Python). Serve un PC di casa con un cron leggero che scarica e invia i reel al Worker con `POST`.
5. Prima di decidere: una prova con 3 reel pubblici dal PC di casa (yt-dlp con e senza impersonation, instaloader anonimo). Annotare esito, tempi e codici di errore.

## Contraddizioni e dubbi
- **Blocco da datacenter:** nessuna issue lo cita per yt-dlp o instaloader. Un blog (una sola fonte) dice che il cloud riceve 403. Da provare dal PC di casa.
- **Accesso anonimo Instagram:** la "chiusura quasi totale" non è confermata. La documentazione parla solo di limiti più stretti.
- **Cobalt:** il codice ha Instagram e TikTok, ma non si sa se il servizio pubblico funziona oggi.

## Pagine wiki collegate
- [yt-dlp](../entita/yt-dlp.md), [instaloader](../entita/instaloader.md), [cobalt](../entita/cobalt.md)
- [Instagram](../entita/instagram.md), [TikTok](../entita/tiktok.md), [Apify](../entita/apify.md), [PC Windows](../entita/pc-windows.md)
- [Blocco IP datacenter](../concetti/blocco-ip-datacenter.md)
- [Strategia social](../analisi/strategia-social.md)

## Correzioni successive
- **Verifica ondata 2 (2026-12-04):** la release 2026.10.21, 2026.10.26 e 2026.11.23 non contiene modifiche a Instagram o TikTok (sono in 2026.08.19). Le release di marzo 2026.03.13 e 2026.03.17 erano mancanti.
- **Correzione:** la release yt-dlp 2026.08.19 contiene "Fix logged-in extraction", ma il commit è del 21 luglio 2026.
- **Verifica ondata 2-bis (2026-12-04):** issue #18045 chiusa il 18 nov e riaperta il 19. Non risulta che il workaround dipenda dal datacenter. instaloader: nuova issue #2816 (2 dic). Non caricare file di sessione da percorsi condivisi (CWE-502).

## Fonte grezza
[raw/divisione-social/02-open-source.md](../../raw/divisione-social/02-open-source.md)
