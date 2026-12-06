---
tipo: entita
aggiornato: 2026-12-06
fonti: [raw/divisione-social/16-cloudflare-browser-ai.md, raw/divisione-social/09-permessi-e-limiti.md, raw/divisione-social/10-verifica-incrociata.md, raw/divisione-social/61-revisione-brief-v3.md, raw/divisione-social/changelog-2026-12-04.md]
stato: attuale
---

# Cloudflare Browser Run (ex Browser Rendering)

## In breve
- Browser headless di Cloudflare, chiamabile dal Worker o via REST. Si chiamava Browser Rendering; ora **Browser Run**.
- Le sue richieste sono **firmate** (Web Bot Auth): il sito le riconosce come "signed agent". Non è un browser che si nasconde.
- Piano gratuito: 10 minuti al giorno, pochi browser in parallelo, 5 job `/crawl` al giorno.
- **Verdetto (2026-12-04): non serve per scaricare video di Instagram o TikTok.** Rischio di blocco e di sessioni loggate. Escluso dal piano.

## Dati chiave

| Dato | Valore | Fonte | [V]/[NV] | Data |
|---|---|---|---|---|
| Piano Free, tempo browser | 10 minuti al giorno; poi errore 429 fino al giorno UTC successivo | [16](../fonti/16-cloudflare-browser-ai.md), [10](../fonti/10-verifica-incrociata.md) | [V] pagina limiti | 2026-12-04 |
| Browser concorrenti, Free | 3 (solo per le Browser Sessions) | [16](../fonti/16-cloudflare-browser-ai.md) | [V] changelog; in conflitto | 2026-12-04 |
| Browser concorrenti, pagina limiti | 1 | [10](../fonti/10-verifica-incrociata.md) | [NV] | 2026-12-04 |
| Ritmo | 1 istanza ogni 20 secondi; 1 richiesta REST ogni 10 secondi | [16](../fonti/16-cloudflare-browser-ai.md) | [V] | 2026-12-04 |
| Crawl, Free | 5 job al giorno, 100 pagine a job | [16](../fonti/16-cloudflare-browser-ai.md) | [V] | 2026-12-04 |
| Header firmati | Signature, Signature-input, Signature-agent: non rimovibili | [16](../fonti/16-cloudflare-browser-ai.md) | [V] docs | 2026-12-04 |
| Token del progetto via REST | errore 10000: il token non può usare Browser Rendering | [09](../fonti/09-permessi-e-limiti.md) | [V] prova | 2026-12-04 |
| Comportamento su Instagram e TikTok | nessun dato trovato | [16](../fonti/16-cloudflare-browser-ai.md) | [NV] | 2026-12-04 |
| yt-dlp su Cloudflare | serve Workers Paid (5 $ al mese) più Containers | [16](../fonti/16-cloudflare-browser-ai.md) | [V] pricing | 2026-12-04 |

## Per noi
- **Escluso** dal piano per i video. Motivi: identità riconoscibile, sessioni loggate a rischio, IP di datacenter.
- **Utile solo** per pagine pubbliche che non servono un login e non hanno un'alternativa più semplice. Oggi non ce ne sono nel piano.
- Se si dovesse pagare il Workers Paid per altri motivi, il costo di Containers è 5 $ al mese: la decisione va presa con la strategia in mano ([strategia-social](../analisi/strategia-social.md)).

## Contraddizioni e dubbi
- **Browser concorrenti:** 3 (changelog 2025 e dossier 16) contro 1 (pagina limiti, dossier 10). La 16 dice che 3 vale solo per le Browser Sessions.
- **Nota del dossier 16:** dice che il "10 minuti al giorno" del vecchio blog è superato per Whisper. Ma il limite dei 10 minuti è di Browser Run, non dei neuroni di Workers AI. Il riferimento è poco chiaro: da chiarire.
- **Comportamento su Instagram e TikTok:** nessun test. Il divieto è per scelta di rischio, non per prova.

## Collegamenti
- Pagine wiki: [Workers AI](workers-ai.md), [Cloudflare Media Transformations](cloudflare-media-transformations.md), [Instagram](instagram.md), [TikTok](tiktok.md), [yt-dlp](yt-dlp.md)
- Concetti: [blocco-ip-datacenter](../concetti/blocco-ip-datacenter.md), [crediti-gratuiti](../concetti/crediti-gratuiti.md), [termini-e-rischi-legali](../concetti/termini-e-rischi-legali.md)
- Analisi e operativi: [strategia-social](../analisi/strategia-social.md), [costi](../costi.md)
- Fonti: [09](../fonti/09-permessi-e-limiti.md), [10](../fonti/10-verifica-incrociata.md), [16](../fonti/16-cloudflare-browser-ai.md), [61](../fonti/61-revisione-brief-v3.md)
- Grezzi: [raw/divisione-social/16-cloudflare-browser-ai.md](../../raw/divisione-social/16-cloudflare-browser-ai.md)
