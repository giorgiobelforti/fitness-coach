---
tipo: entita
aggiornato: 2026-12-06
fonti: [raw/divisione-social/02-open-source.md, raw/divisione-social/13-endpoint-web-instagram.md, raw/divisione-social/14-endpoint-web-tiktok.md, raw/divisione-social/28-windows-piano-b.md, raw/divisione-social/46-pc-proxy-on-demand.md, raw/divisione-social/10-verifica-incrociata.md, raw/divisione-social/18-ip-residenziale-iphone-mac.md, raw/divisione-social/64-verifica-brief-v5.md, raw/ricerche-2026-12/social-instagram-tiktok.md, tools/ricerca-trainer/raccogli.py]
stato: da-verificare
---

# yt-dlp

## In breve
- Programma open source (Python) per scaricare video e sottotitoli da molti siti, anche Instagram e TikTok. È lo strumento più attivo del gruppo.
- Su TikTok funziona solo con `--impersonate` (curl_cffi) e un target Chrome ancora accettato. Dal 1 settembre 2026 `chrome-150` è bloccato; `chrome-146` risulta funzionare in una issue.
- Su Instagram funziona per i reel pubblici senza login. Storie e contenuti con cookie sono instabili.
- Non gira dentro Cloudflare Workers (è Python): va eseguito sul PC di casa, nel Piano B.
- Oggi non è in produzione. Il Piano B non è ancora costruito.

## Dati chiave

| Dato | Valore | Fonte | [V]/[NV] | Data |
|---|---|---|---|---|
| Ultima release | 2026.11.23. Release stabili anche a marzo, giugno, luglio, agosto e ottobre 2026 | [02](../fonti/02-open-source.md) | [V] | 2026-12-04 |
| Release 2026.08.19 | "Fix logged-in extraction" (Instagram); supporto curl_cffi 0.16.x; correzioni TikTok | [02](../fonti/02-open-source.md) | [V] | 2026-12-04 |
| Release 2026.10.21, 2026.10.26, 2026.11.23 con modifiche IG/TikTok | Smentita: le modifiche sono in 2026.08.19 | [02](../fonti/02-open-source.md) (verifica ondata 2) | [V] | 2026-12-04 |
| Ultima release (versione precedente) | 2026.08.19, "nulla dopo agosto" | [10](../fonti/10-verifica-incrociata.md) | [NV] superato da 02 | 2026-12-04 |
| TikTok, issue #16199 | Rehydration rotto; chiuso il 13 marzo 2026 con PR #16223 | [02](../fonti/02-open-source.md) | [V] | 2026-03-13 |
| TikTok, issue #17604 | Rotto dal 1 settembre 2026. `chrome-150`: pagina di 537 byte. `chrome-146`: circa 400 KB | [02](../fonti/02-open-source.md), [14](../fonti/14-endpoint-web-tiktok.md) | [V] issue; causa [NV] | 2026-12-04 |
| TikTok, cookie legati allo user-agent | Issue #18045, riaperta il 19 novembre 2026 | [14](../fonti/14-endpoint-web-tiktok.md) | [V] | 2026-12-04 |
| TikTok, profili | Issue #17500: lista utenti fallisce circa 1 volta su 3 | [14](../fonti/14-endpoint-web-tiktok.md) | [V] issue | 2026-08-21 |
| TikTok senza impersonation | 403 (segnalazioni da blog) | [18](../fonti/18-ip-residenziale-iphone-mac.md) | [NV] | 2026-12-04 |
| Instagram, post singolo | Richiesta GraphQL anonima con doc_id 27130156389949648. Senza impersonation viene saltata | [13](../fonti/13-endpoint-web-instagram.md) | [V] codice (snapshot) | 2026-12-04 |
| Instagram, release | 2026.07.04 "Rework extractor"; 2026.08.19 "Fix logged-in extraction" | [02](../fonti/02-open-source.md) | [V] | 2026 |
| Instagram, issue #17959 | Reel con login restituiva HTML invece di JSON; chiusa il 2 novembre 2026 | [13](../fonti/13-endpoint-web-instagram.md) | [V] | 2026-11-02 |
| Installazione con impersonation | `pip install "yt-dlp[default,curl-cffi]"`. Il `yt-dlp.exe` 64-bit include curl_cffi | [28](../fonti/28-windows-piano-b.md) | [V] README | 2026-12-04 |
| Costo | 0 € (software libero) | [28](../fonti/28-windows-piano-b.md) | [V] | 2026-12-04 |
| Volume prudente | Massimo 5 link per esecuzione, 2 esecuzioni a settimana | [28](../fonti/28-windows-piano-b.md) | [NV] (prudenza) | 2026-12-04 |

## Per noi
- È il motore del Piano B sul PC Windows (vedi [PC Windows](pc-windows.md)). Schema "pull": il PC chiede la coda al Worker, scarica con `yt-dlp --impersonate` e carica l'mp4 con `POST /ingest-file`.
- Solo reel e video pubblici, in modo anonimo, senza cookie e senza login. Nessun account reale sul PC (vedi [Termini e rischi legali](../concetti/termini-e-rischi-legali.md)).
- Prima di ogni prova: aggiornare (`yt-dlp -U` o il canale nightly, oppure `--update-to master`), poi controllare i target con `--list-impersonate-targets`. Se una prova con un link pubblico fallisce due volte, aggiornare prima di cambiare strategia.
- Il target da usare va scelto con una prova sul PC: il suffisso `:macos-26` citato nelle fonti non è verificato su Windows.
- Su YouTube la via principale resta la YouTube Data API con Gemini (strategia v5). yt-dlp non è previsto nella pipeline del Worker per YouTube.
- Lo script [`tools/ricerca-trainer/raccogli.py`](../../../../tools/ricerca-trainer/LEGGIMI.md) usa yt-dlp per i sottotitoli YouTube dei trainer (pausa di 1 secondo tra le richieste, 3 tentativi). È un uso diverso dal Piano B: è sul canale YouTube, non su Instagram o TikTok.
- Rischio di rottura alto: il progetto cambia spesso. Vanno messe in watchlist le release e le issue #17604, #18045 e #17500 (vedi [fonti da monitorare](../fonti-da-monitorare.md)).

## Contraddizioni e dubbi
- **Ultima release:** [10](../fonti/10-verifica-incrociata.md) dice 2026.08.19 come ultima. [02](../fonti/02-open-source.md), nella verifica di ondata 2, conferma 2026.11.23. Vale 02.
- **Target `chrome-146` su Windows:** [02](../fonti/02-open-source.md) lo dà per funzionante (con suffisso `macos-26`). [28](../fonti/28-windows-piano-b.md) lo marca [NV] e segnala `chrome-131`. [64](../fonti/64-verifica-brief-v5.md) chiede di testarlo su Windows. Non è chiaro quale target usare.
- **Blocco da IP datacenter:** nessuna issue di yt-dlp lo cita (verifica di 02). La ricerca di `raw/ricerche-2026-12/social-instagram-tiktok.md` lo scrive come fatto. Non è verificato: va provato dal PC di casa.
- **doc_id Instagram:** [13](../fonti/13-endpoint-web-instagram.md) non sa se il doc_id è ancora valido e non ha trovato la frequenza di cambio. [07](../fonti/07-community-rischi.md) segnala che instaloader ha già cambiato il suo doc_id nel 2026 (PR #2706). Il rischio di rottura è concreto.
- **Funzionamento da IP di casa:** nessuna prova dal vivo. Tutto il comportamento descritto viene da codice e issue.

## Collegamenti
- Wiki: [instaloader](instaloader.md), [cobalt](cobalt.md), [PC Windows](pc-windows.md), [GitHub Actions](github-actions.md), [Instagram](instagram.md), [TikTok](tiktok.md), [YouTube](youtube.md), [Apify](apify.md), [Blocco IP datacenter](../concetti/blocco-ip-datacenter.md), [Limiti dell'ambiente di ricerca](../concetti/limiti-ambiente-ricerca.md), [Strategia social](../analisi/strategia-social.md).
- Fonti wiki: [02](../fonti/02-open-source.md), [13](../fonti/13-endpoint-web-instagram.md), [14](../fonti/14-endpoint-web-tiktok.md), [18](../fonti/18-ip-residenziale-iphone-mac.md), [28](../fonti/28-windows-piano-b.md), [46](../fonti/46-pc-proxy-on-demand.md), [64](../fonti/64-verifica-brief-v5.md).
- Raw: [02](../../raw/divisione-social/02-open-source.md), [13](../../raw/divisione-social/13-endpoint-web-instagram.md), [14](../../raw/divisione-social/14-endpoint-web-tiktok.md), [28](../../raw/divisione-social/28-windows-piano-b.md), [46](../../raw/divisione-social/46-pc-proxy-on-demand.md).
