---
tipo: entita
aggiornato: 2026-12-06
fonti: [raw/divisione-social/02-open-source.md, raw/divisione-social/13-endpoint-web-instagram.md, raw/divisione-social/07-community-rischi.md, raw/divisione-social/10-verifica-incrociata.md, raw/divisione-social/28-windows-piano-b.md, raw/divisione-social/60-proposta-watchlist.md, raw/ricerche-2026-12/social-instagram-tiktok.md, tools/ricerca-trainer/raccogli.py, tools/ricerca-trainer/LEGGIMI.md]
stato: da-verificare
---

# instaloader

## In breve
- Libreria e comando Python per scaricare profili, post e storie di Instagram. Ha una documentazione chiara sui limiti.
- In modalità **anonima** funziona su profili pubblici, ma con limiti più stretti, soprattutto da IP "promiscui" (cloud, VPN, proxy).
- Ultima release vista: 4.16.1 (29 novembre 2026), che rende esplicito `LoginRequiredException`.
- Ha molte issue aperte nel 2026 (400, 403, 429, "profile does not exist"). Un cambio del doc_id Instagram è stato corretto nel progetto (PR #2706).
- Non gira nel Worker. Nel repo è già usato dallo script dei trainer, in modo facoltativo.

## Dati chiave

| Dato | Valore | Fonte | [V]/[NV] | Data |
|---|---|---|---|---|
| Ultima release | 4.16.1 (29 novembre 2026). 4.16 (26 ottobre) corregge `Profile.get_posts()` e `Profile.from_id()`, sia loggati sia in anonimo | [02](../fonti/02-open-source.md) | [V] | 2026-12-04 |
| Release 4.16.1 | Aggiunge `LoginRequiredException` esplicita invece di un errore silenzioso | [02](../fonti/02-open-source.md) | [V] | 2026-11-29 |
| Modalità anonima | Limiti più stretti da IP cloud, VPN e proxy (documentazione troubleshooting) | [02](../fonti/02-open-source.md), [13](../fonti/13-endpoint-web-instagram.md) | [V] documentazione. Effetto pratico [NV] | 2026-12-04 |
| "Too many queries" | Avviso di avvicinamento al limite interno, non un errore | [02](../fonti/02-open-source.md) | [V] | 2026-12-04 |
| Rate controller | Finestra di 660 secondi: 75 richieste "other", 200 altre. GraphQL: 600 secondi, massimo 275 | [13](../fonti/13-endpoint-web-instagram.md) (codice) | [V] | 2026-12-04 |
| Sessione salvata | Di solito non scade. Il file di sessione non va caricato da percorsi condivisi (rischio CWE-502) | [02](../fonti/02-open-source.md) | [V] | 2026-12-04 |
| PR #2706 | doc_id Instagram deprecato; il fix usa un nuovo doc_id | [07](../fonti/07-community-rischi.md) | [V] | 2026-06-29 / 2026-07-26 |
| `web_profile_info` | 401 "wait a few minutes" anche in anonimo (PR #2533, unita l'8 novembre 2025). Poi "stopped working" | [13](../fonti/13-endpoint-web-instagram.md) | [V] PR. Data dell'ultimo commento [NV] | 2026-12-04 |
| `/p/{shortcode}` | JSON nei tag `data-sjs`. Anonimo, con rate limit. È il fallback più solido | [13](../fonti/13-endpoint-web-instagram.md) (codice) | [V] | 2026-12-04 |
| `/api/v1/media/{pk}/info/` | Richiede cookie nel codice. In anonimo: [NV] | [13](../fonti/13-endpoint-web-instagram.md) | [V] codice / [NV] anonimo | 2026-12-04 |
| Issue aperte rilevanti | #2661 (403 `login_required` su API iPhone, aperta dal 20 febbraio 2026); #2698 (400, 10 giugno); #2714 (profilo inesistente, 14 luglio); #2720 (storie, crash dopo login); #2726, #2750, #2786 (429); #2816 (cookie non più funzionanti, 2 dicembre, non letta) | [02](../fonti/02-open-source.md), [13](../fonti/13-endpoint-web-instagram.md) | [V] titoli | 2026-12-04 |
| Costo | 0 € | [28](../fonti/28-windows-piano-b.md) | [V] | 2026-12-04 |

## Per noi
- **Uso consigliato:** solo in modalità anonima, su profili pubblici, a bassa frequenza, da IP di casa. Non per le storie e non con cookie (vedi [Instagram](instagram.md)).
- **Account:** nessun account reale e nessun account secondario per scraping continuo, come consiglia [02](../fonti/02-open-source.md). Il login aumenta il rischio sull'account.
- **Strategia v5:** la fonte principale per Instagram resta Apify. instaloader è una riserva sul PC (vedi [PC Windows](pc-windows.md)).
- **Script dei trainer** (`tools/ricerca-trainer/raccogli.py`): con `--instagram N` usa instaloader. Senza `--ig-utente` la lettura è anonima, come vuole la strategia. Con `--ig-utente` usa una sessione salvata di un account secondario. Il `LEGGIMI.md` (sezione 4) però consiglia proprio l'account secondario. Vedi le contraddizioni.
- `avvia.bat` installa o aggiorna instaloader a ogni avvio (`pip install --upgrade`). Ha senso dato il ritmo delle release.
- Un profilo Instagram di terzi letto con l'API ufficiale (Business Discovery) è un'altra strada, non instaloader (vedi [Instagram](instagram.md)).

## Contraddizioni e dubbi
- **Account secondario:** [02](../fonti/02-open-source.md) lo sconsiglia per scraping continuo. [LEGGIMI](../../../../tools/ricerca-trainer/LEGGIMI.md) lo raccomanda per le sessioni di `--instagram`. La strategia v5 vuole la modalità anonima. Va deciso e allineato: lo script oggi lo permette ma non lo impone.
- **Blocco di IP datacenter:** [ricerche](../fonti/social-instagram-tiktok.md) scrive che Instagram blocca subito gli IP datacenter. [02](../fonti/02-open-source.md) dice che la documentazione parla solo di limiti più stretti e che la "chiusura quasi totale" non è confermata.
- **`web_profile_info`:** [13](../fonti/13-endpoint-web-instagram.md) lo dà come morto o instabile. [02](../fonti/02-open-source.md) elenca comunque "profili pubblici in anonimo" come uso valido. Serve una prova da casa.
- **Watchlist:** [60](../fonti/60-proposta-watchlist.md) segnala instaloader tra le voci da correggere. Il testo della correzione non è nella fonte.
- **Versione:** [10](../fonti/10-verifica-incrociata.md) non ha verificato instaloader. [02](../fonti/02-open-source.md) sì. Vale 02.

## Collegamenti
- Wiki: [yt-dlp](yt-dlp.md), [cobalt](cobalt.md), [Instagram](instagram.md), [Apify](apify.md), [PC Windows](pc-windows.md), [Blocco IP datacenter](../concetti/blocco-ip-datacenter.md), [Termini e rischi legali](../concetti/termini-e-rischi-legali.md), [Strategia social](../analisi/strategia-social.md).
- Fonti wiki: [02](../fonti/02-open-source.md), [07](../fonti/07-community-rischi.md), [13](../fonti/13-endpoint-web-instagram.md), [28](../fonti/28-windows-piano-b.md), [60](../fonti/60-proposta-watchlist.md).
- Raw: [02](../../raw/divisione-social/02-open-source.md), [13](../../raw/divisione-social/13-endpoint-web-instagram.md), [07](../../raw/divisione-social/07-community-rischi.md).
- Repo: [`raccogli.py`](../../../../tools/ricerca-trainer/raccogli.py), [`LEGGIMI.md`](../../../../tools/ricerca-trainer/LEGGIMI.md).
