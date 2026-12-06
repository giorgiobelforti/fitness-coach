---
tipo: fonte
aggiornato: 2026-12-06
fonti: [raw/divisione-social/13-endpoint-web-instagram.md]
stato: attuale
---

# Endpoint web pubblici di Instagram senza login

**In breve**
- Per Instagram non esiste un'API pubblica per leggere un reel altrui senza login. Gli endpoint web sono non documentati e cambiano spesso.
- `?__a=1` non compare più nel codice di yt-dlp, instaloader e gallery-dl: va considerato morto o non verificato.
- Anonimo funziona solo a tratti. yt-dlp salta la richiesta anonima senza impersonation. La pagina `/p/{shortcode}` è il fallback più solido. `web_profile_info` dà 401 in alcuni casi.
- Un Cloudflare Worker da IP datacenter è un rischio non verificato. Didascalie e sottotitoli Instagram non sono esposti via API.
- Ricerca web esaurita a metà. Nessun test pratico da IP di casa.

**Dati chiave**

| Dato | Valore | [V]/[NV] | Data |
|---|---|---|---|
| Post singolo via GraphQL anonimo (yt-dlp) | doc_id 27130156389949648. Senza impersonation la richiesta viene saltata | [V] (codice letto, snapshot) | 2026-12-04 (ultimo commit del file 21 luglio 2026) |
| Pagina /p/{shortcode} | JSON nei tag data-sjs. Anonimo, con rate limit | [V] (codice di instaloader e yt-dlp) | 2026-12-04 |
| web_profile_info | 401 "wait a few minutes" anche da anonimo (PR #2533, merge 8 novembre 2025). Poi "stopped working" | [V] (pagina PR). Data ultimo commento: [NV] | 2026-12-04 |
| ?__a=1 | Nessuna traccia nel codice dei tre progetti. Segnalazioni vecchie (2018) | [V] codice | 2026-12-04 |
| /api/v1/media/{pk}/info/ | Richiede cookie nel codice di instaloader. Anonimo: [NV] | [V] (codice) | 2026-12-04 |
| Didascalie e sottotitoli | Nessun campo pubblico. Sottotitoli solo in app, non si possono caricare SRT | [V] per la conclusione (RNIB). Dettagli tecnici [NV] | 2026-12-04 |
| Header web | X-IG-App-ID 936619743392459 (iPhone: 124024574287414) | [V] (codice) | 2026-12-04 |
| Rate controller instaloader | Finestra di 660 secondi: 75 richieste "other", 200 altre. GraphQL: 600 secondi, massimo 275 | [V] (codice) | 2026-12-04 |
| Commit recenti yt-dlp | 28 giugno, 1 luglio, 3 luglio, 21 luglio 2026. Nessuno sul doc_id | [V] (pagina commit) | 2026-12-04 |
| Cloudflare Worker da datacenter | Non provato | [NV] | 2026-12-04 |
| Issue cobalt #1587 (IG, 23 agosto 2026) | Risposta 403 login_required senza login. Indizio | [NV] | 2026-12-04 |
| Rischio legale Meta | Scraping non autorizzato vietato dai termini (non letti) | [NV] | 2026-12-04 |

**Conclusioni e raccomandazioni della fonte**
- Per il download del reel, la strada più solida è yt-dlp da PC di casa, con `--impersonate chrome`, senza login. Fallback: `/p/{shortcode}` di instaloader.
- Per il profilo con gli ultimi post: provare web_profile_info da casa. Se dà 401, usare Apify come fonte principale.
- Non portare la logica Instagram nel Worker finché non c'è un test positivo sia da casa sia da Cloudflare. Il Worker può fare l'analisi con Gemini, non il download.
- Non usare account reali né cookie. Le storie richiedono cookie: vanno escluse.
- Costo: 0 euro per questi endpoint. Il costo sta nell'IP (VPS) o in Apify.

**Correzioni successive**
- **Verifica ondata 2-bis (2026-12-04):**
  - Il doc_id di yt-dlp è ancora valido? Non verificato: serve un confronto del diff.
  - Cronologia commit di yt-dlp confermata. Nessun commit 2026 cita il doc_id.
  - Issue yt-dlp #17959 (reel con login restituisce HTML invece di JSON): chiusa il 2 novembre 2026.
  - Frequenza di cambio del doc_id: non trovata.
  - Cloudflare Worker e IP datacenter: [NV], nessuna prova.
  - instaloader #2816 (2 dicembre, "cookie, non funziona più"): non riletta.
  - Indizio negativo su cobalt per Instagram (issue #1587). Non è una prova definitiva.

**Pagine wiki collegate**
- [Instagram](../entita/instagram.md), [yt-dlp](../entita/yt-dlp.md), [instaloader](../entita/instaloader.md), [cobalt](../entita/cobalt.md), [Apify](../entita/apify.md), [Gemini](../entita/gemini.md)
- [Blocco IP datacenter](../concetti/blocco-ip-datacenter.md), [Sottotitoli nativi](../concetti/sottotitoli-nativi.md), [Trascrizione video](../concetti/trascrizione-video.md), [Termini e rischi legali](../concetti/termini-e-rischi-legali.md)

**Fonte grezza**
- [13-endpoint-web-instagram.md](../../raw/divisione-social/13-endpoint-web-instagram.md)
