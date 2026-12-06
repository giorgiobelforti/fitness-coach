---
tipo: concetto
aggiornato: 2026-12-06
fonti: [raw/divisione-social/01-mcp-claude.md, raw/divisione-social/02-open-source.md, raw/divisione-social/06-tutorial-casi.md, raw/divisione-social/07-community-rischi.md, raw/divisione-social/09-permessi-e-limiti.md, raw/divisione-social/10-verifica-incrociata.md, raw/divisione-social/13-endpoint-web-instagram.md, raw/divisione-social/17-github-actions.md, raw/divisione-social/18-ip-residenziale-iphone-mac.md, raw/divisione-social/46-pc-proxy-on-demand.md]
stato: da-verificare
---

# Blocco IP di datacenter

## In breve
- Molte fonti dicono che Instagram e TikTok bloccano o limitano gli IP di datacenter (Cloudflare Workers, GitHub Actions, VPS). Ma nessuna prova è stata fatta: è un'affermazione [NV].
- Il rischio è reale per il Worker: se il download avviene da un IP Cloudflare, il fallimento può essere silenzioso.
- Un IP di casa è considerato meno rischioso, anche se non è stato testato. Il PC di casa è la strada scelta per il download.
- Non confondere con un altro problema: la rete della sessione di ricerca blocca molti host (403 del proxy). È un limite dell'ambiente, non del datacenter.

## Dati chiave

| Dato | Valore | Fonte | [V]/[NV] | Data |
|---|---|---|---|---|
| Instagram blocca gli IP datacenter | affermazione in più fonti; nessun test | [01](../fonti/01-mcp-claude.md), [06](../fonti/06-tutorial-casi.md), [07](../fonti/07-community-rischi.md) | [NV] | 2026-12-04 |
| yt-dlp da datacenter | un blog (una fonte) dice 403 o redirect al login da cloud. Nessuna issue trovata | [02](../fonti/02-open-source.md) | [NV] | 2026-12-04 |
| VM cloud gratuita | l'autore di un tutorial dice che funziona per uso personale. Dichiarazione, non test | [06](../fonti/06-tutorial-casi.md) | [NV] | 2026-12-04 |
| Runner GitHub | range IP condivisi con Azure. Nessun blocco di Instagram trovato | [10](../fonti/10-verifica-incrociata.md) | range [V]; blocco [NV] | 2026-12-04 |
| Cloudflare e runner GitHub | nel 2025 Cloudflare bloccava i runner in un caso riportato | [17](../fonti/17-github-actions.md) | [V] caso; Instagram/TikTok [NV] | 2025 |
| Cloudflare Worker su Instagram | non provato. Gli IP Cloudflare sono di datacenter | [13](../fonti/13-endpoint-web-instagram.md) | [NV] | 2026-12-04 |
| Cloud, per instaloader | IP di cloud, VPN e proxy pubblici hanno limiti anonimi più stretti. IP di casa non citato | [18](../fonti/18-ip-residenziale-iphone-mac.md) | citazione [V] doc; effetto [NV] | 2026-12-04 |
| Messaggio "Please wait a few minutes" | blocco temporaneo dell'IP: da ore fino a 24 ore | [18](../fonti/18-ip-residenziale-iphone-mac.md) | [NV] (fonte non tecnica) | 2026-12-04 |
| Volume prudenziale | pochi reel, pause di 10–30 secondi. "Too many queries" segnalato anche a circa 110 richieste all'ora | [18](../fonti/18-ip-residenziale-iphone-mac.md) | [NV] | 2026-12-04 |
| TikTok con yt-dlp | 403 diffusi; mitigazione: `--impersonate chrome` e aggiornamento | [46](../fonti/46-pc-proxy-on-demand.md) | [NV] | 2026-12-04 |
| youtube-transcript-api (analogia) | il README dice che YouTube blocca la maggior parte degli IP cloud (AWS, GCP, Azure). Nessuna data | [10](../fonti/10-verifica-incrociata.md) | [NV] | 2026-12-04 |
| Rete della sessione di ricerca | host bloccati dal proxy (403): Instagram, TikTok, Apify, YouTube e altri. Problema diverso dal datacenter | [09](../fonti/09-permessi-e-limiti.md) | [V] curl | 2026-12-04 |

## Per noi
- **Il Worker non scarica** video o endpoint di Instagram e TikTok finché non c'è un test positivo sia da casa sia da Cloudflare. Il Worker può fare l'analisi, non il download ([13](../fonti/13-endpoint-web-instagram.md)).
- **Il PC di casa** è il piano B: yt-dlp anonimo, pianificato, con pull dalla coda del Worker ([46](../fonti/46-pc-proxy-on-demand.md)). Va misurato per una settimana.
- **Test proposto (tre passi):**
  1. tre reel pubblici da PC di casa, con yt-dlp anonimo;
  2. la stessa chiamata dal Worker Cloudflare, se si vuole provarlo;
  3. dopo 3–5 giorni, contare download riusciti, 403 e 429.
- **Se i 429 si ripetono:** fermarsi per 24 ore, senza cambiare IP a caso ([18](../fonti/18-ip-residenziale-iphone-mac.md)).
- **GitHub Actions:** sconsigliato per lo scraping, anche per l'IP ([17](../fonti/17-github-actions.md)).
- **Apify:** non è chiaro se i suoi IP siano di datacenter. Resta la fonte principale, ma va tenuto il secondo fornitore come riserva.

## Contraddizioni e dubbi
- **Affermazione contro esperienza:** un tutorial dice che una VM gratuita funziona per uso personale. Un altro dice che Instagram blocca i datacenter. Nessuno dei due è un test ([06](../fonti/06-tutorial-casi.md), [01](../fonti/01-mcp-claude.md)).
- **Runner GitHub:** un blocco da Instagram non è stato trovato, ma il caso Cloudflare del 2025 esiste ([10](../fonti/10-verifica-incrociata.md), [17](../fonti/17-github-actions.md)).
- **Causa dei 403 su TikTok:** la fonte 02 dice che l'impersonation e la versione del browser contano più dell'IP. Un commento su yt-dlp dice che il risultato dipende dall'IP, senza parlare di datacenter ([02](../fonti/02-open-source.md)).
- **IP di casa:** "meno rischioso" ma non testato ([18](../fonti/18-ip-residenziale-iphone-mac.md)).
- **Errori Gemini dal Worker:** un 400 "User location is not supported" da alcuni data center è un problema di località, non di IP bloccato ([64](../fonti/64-verifica-brief-v5.md)). Non confonderlo con il blocco.
- **Limite del test:** le prove dal vivo non sono state fatte, né da casa né da Cloudflare ([13](../fonti/13-endpoint-web-instagram.md)).

## Collegamenti
- Pagine wiki: [Instagram](../entita/instagram.md), [TikTok](../entita/tiktok.md), [yt-dlp](../entita/yt-dlp.md), [PC Windows](../entita/pc-windows.md), [GitHub Actions](../entita/github-actions.md), [Apify](../entita/apify.md), [cobalt](../entita/cobalt.md), [Workers AI](../entita/workers-ai.md).
- Concetti: [Sottotitoli nativi](sottotitoli-nativi.md), [Termini e rischi legali](termini-e-rischi-legali.md), [Limiti ambiente ricerca](limiti-ambiente-ricerca.md).
- Analisi e operativi: [Strategia social](../analisi/strategia-social.md), [Piano test utente](../analisi/piano-test-utente.md), [Roadmap](../roadmap.md).
- Fonti: [13](../fonti/13-endpoint-web-instagram.md), [17](../fonti/17-github-actions.md), [18](../fonti/18-ip-residenziale-iphone-mac.md), [46](../fonti/46-pc-proxy-on-demand.md), [09](../fonti/09-permessi-e-limiti.md).
- Raw: [18-ip-residenziale-iphone-mac.md](../../raw/divisione-social/18-ip-residenziale-iphone-mac.md), [46-pc-proxy-on-demand.md](../../raw/divisione-social/46-pc-proxy-on-demand.md), [17-github-actions.md](../../raw/divisione-social/17-github-actions.md).
