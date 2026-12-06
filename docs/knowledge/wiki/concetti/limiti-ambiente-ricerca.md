---
tipo: concetto
aggiornato: 2026-12-06
fonti: [raw/divisione-social/09-permessi-e-limiti.md, raw/divisione-social/02-open-source.md, raw/divisione-social/10-verifica-incrociata.md, raw/divisione-social/13-endpoint-web-instagram.md, raw/divisione-social/14-endpoint-web-tiktok.md, raw/divisione-social/36-export-dati-personali.md, raw/divisione-social/18-ip-residenziale-iphone-mac.md, raw/divisione-social/05-trascrizione-video.md, raw/divisione-social/65-piano-test-utente.md, raw/divisione-social/changelog-2026-12-04.md]
stato: attuale
---

# Limiti dell'ambiente di ricerca

## In breve
- Le ricerche del 3–4 dicembre 2026 sono state fatte in un ambiente con rete filtrata, permessi limitati e un budget di ricerca web.
- Molti siti chiave non si sono aperti: Instagram, TikTok, YouTube, Apify, RSSHub, siti di sviluppatori di Meta e Google, Apple, Cloudflare docs, Reddit.
- Il budget di ricerca web era di 200 per turno, condiviso da tutti gli agenti. Quasi tutti l'hanno esaurito.
- Di conseguenza molti numeri sono [NV] e nessuna prova dal vivo su Instagram o TikTok è stata fatta.
- Per sbloccare le prove servono scelte dell'utente (vedi sotto).

## Dati chiave

| Dato | Valore | Fonte | [V]/[NV] | Data |
|---|---|---|---|---|
| Limite di ricerche web | 200 per turno, condiviso tra gli agenti | [09](../fonti/09-permessi-e-limiti.md) | [V] | 2026-12-04 |
| Esaurimento | 19 agenti hanno esaurito il limite dopo circa 10 ricerche ciascuno | [09](../fonti/09-permessi-e-limiti.md) | [V] | 2026-12-04 |
| Variabile per alzare il limite | `CLAUDE_CODE_MAX_WEB_SEARCHES_PER_SESSION` | [09](../fonti/09-permessi-e-limiti.md) | [NV] | 2026-12-04 |
| Ricerca per dossier 10 | 16 ricerche su 24 pianificate | [10](../fonti/10-verifica-incrociata.md) | [V] | 2026-12-04 |
| Ricerca per dossier 02 | Budget WebSearch esaurito dopo poche query. Reddit non raggiungibile | [02](../fonti/02-open-source.md) | [V] | 2026-12-04 |
| Ricerca per dossier 14 | Ricerca web esaurita dopo 5 risultati utili | [14](../fonti/14-endpoint-web-tiktok.md) | [V] | 2026-12-04 |
| Ricerca per dossier 36 | 9 ricerche web e 3 pagine aperte | [36](../fonti/36-export-dati-personali.md) | [V] | 2026-12-04 |
| Host bloccati dal proxy | Circa 20 host con 403 "connect_rejected": tra gli altri instagram.com, tiktok.com, apify.com, youtube.com, rsshub | [09](../fonti/09-permessi-e-limiti.md) | [V] provati con curl | 2026-12-04 |
| Raggiungibili | `api.cloudflare.com` e `*.workers.dev`. Raw e pagine di GitHub con WebFetch. `api.github.com` dà 403 | [09](../fonti/09-permessi-e-limiti.md), [02](../fonti/02-open-source.md) | [V] | 2026-12-04 |
| Token Cloudflare | Può gestire Workers e Workers AI, non Browser Rendering (errore 10000) | [09](../fonti/09-permessi-e-limiti.md) | [V] | 2026-12-04 |
| Azione negata 1 | Pubblicazione di un Worker di prova temporaneo, poi cancellato | [09](../fonti/09-permessi-e-limiti.md) | [V] | 2026-12-04 |
| Azione negata 2 | WebFetch di 10 URL pubblici (TikTok, Instagram, tikwm) | [09](../fonti/09-permessi-e-limiti.md) | [V] | 2026-12-04 |
| Modo di fallimento | DNS non risolto (Apify, tikwm, rsshub.app) oppure 403 del proxy: sono cause diverse | [10](../fonti/10-verifica-incrociata.md), [14](../fonti/14-endpoint-web-tiktok.md), [09](../fonti/09-permessi-e-limiti.md) | [V] | 2026-12-04 |

## Per noi
- **Ogni dato [NV] che viene da questo ambiente va verificato** dal PC di casa, dal Worker o dall'uso reale. È la regola della base di conoscenza ([schema](../../CLAUDE.md)).
- **Le prove da fare** (elenco di [09](../fonti/09-permessi-e-limiti.md), sezione 8): tre reel o profili pubblici, con i test su Instagram, TikTok e tikwm. Dal PC Windows con yt-dlp, dal Worker, da casa.
- **Scelte per l'utente** (vedi [piano test utente](../analisi/piano-test-utente.md)):
  1. consentire un Worker di prova temporaneo su Cloudflare, poi cancellato (l'opzione più utile, perché misura l'IP di Cloudflare);
  2. aggiungere alla rete della sessione gli host bloccati (le prove partirebbero però dall'IP di sessione, non da casa);
  3. fare i test da casa e incollare gli esiti.
- **Budget di ricerca:** per le prossime ricerche va alzato il limite con la variabile, oppure si divide il lavoro in più sessioni. Non ripetere le ricerche già fatte: si leggono prima le pagine di [fonti](../fonti/README-knowledge-2026-12-04.md).
- **Errore da evitare:** non trattare un fallimento di rete come un dato sulla piattaforma. Un 403 del proxy non dice nulla su come risponde Instagram.

## Contraddizioni e dubbi
- **tikwm:** [14](../fonti/14-endpoint-web-tiktok.md) dice "dominio non raggiunto" (DNS). [09](../fonti/09-permessi-e-limiti.md) dice che il WebFetch è stato negato per permesso. Cause diverse, stesso esito.
- **Accesso a GitHub:** le pagine raw e HTML di GitHub sono leggibili, le API no. Le liste di issue sono quindi parziali (25 di 33 per yt-dlp, 25 di 44 per instaloader; vedi [02](../fonti/02-open-source.md)).
- **Apple e Cloudflare docs:** non raggiungibili. Le info su Shortcuts e Cloudflare Tunnel sono da snippet ([18](../fonti/18-ip-residenziale-iphone-mac.md)).
- **Pagine YouTube e Gemini:** `ai.google.dev` e `eur-lex.europa.eu` non raggiungibili: i limiti di Gemini e la clausola 2026 sono [NV] ([05](../fonti/05-trascrizione-video.md), [65](../fonti/65-piano-test-utente.md)).
- **Esito:** i test rimandati non sono ancora stati fatti. Lo stato del changelog ([changelog](../fonti/changelog-2026-12-04.md)) lo conferma come aperto.

## Collegamenti
- Wiki: [Strategia social](../analisi/strategia-social.md), [Piano test utente](../analisi/piano-test-utente.md), [yt-dlp](../entita/yt-dlp.md), [PC Windows](../entita/pc-windows.md), [Cloudflare Browser Run](../entita/cloudflare-browser-run.md), [Instagram](../entita/instagram.md), [TikTok](../entita/tiktok.md), [Apify](../entita/apify.md), [Blocco IP datacenter](blocco-ip-datacenter.md), [Crediti gratuiti](crediti-gratuiti.md).
- Fonti wiki: [02](../fonti/02-open-source.md), [05](../fonti/05-trascrizione-video.md), [09](../fonti/09-permessi-e-limiti.md), [10](../fonti/10-verifica-incrociata.md), [13](../fonti/13-endpoint-web-instagram.md), [14](../fonti/14-endpoint-web-tiktok.md), [18](../fonti/18-ip-residenziale-iphone-mac.md), [36](../fonti/36-export-dati-personali.md), [65](../fonti/65-piano-test-utente.md), [changelog](../fonti/changelog-2026-12-04.md).
- Raw: [09](../../raw/divisione-social/09-permessi-e-limiti.md), [02](../../raw/divisione-social/02-open-source.md), [10](../../raw/divisione-social/10-verifica-incrociata.md), [65](../../raw/divisione-social/65-piano-test-utente.md).
