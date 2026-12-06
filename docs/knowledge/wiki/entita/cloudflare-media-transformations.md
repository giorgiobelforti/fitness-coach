---
tipo: entita
aggiornato: 2026-12-06
fonti: [raw/divisione-social/48-cloudflare-media-transformations.md, raw/divisione-social/10-verifica-incrociata.md, raw/divisione-social/63-revisione-brief-v4.md, raw/divisione-social/64-verifica-brief-v5.md, raw/ricerche-2026-12/social-instagram-tiktok.md]
stato: da-verificare
---

# Cloudflare Media Transformations

## In breve
- Servizio Cloudflare che estrae da un video remoto (mp4) un **fotogramma**, uno **spritesheet** o l'**audio**, dando solo un URL. Servirebbe per dare immagini a Gemma 4 senza ffmpeg nel Worker.
- Piano gratuito: **5.000 operazioni al mese**, condivise con Cloudflare Images; poi 0,50 $ ogni 1.000.
- **Problema:** richiede una **zona** (un dominio Cloudflare) con la funzione attiva. Il nostro account oggi non ne ha uno. Su `workers.dev` non è documentato.
- **Non ancora adottato.** Prima va fatta una chiamata di prova su un mp4 di test.

## Dati chiave

| Dato | Valore | Fonte | [V]/[NV] | Data |
|---|---|---|---|---|
| Modalità | `frame`, `spritesheet`, `audio` da un mp4 remoto | [48](../fonti/48-cloudflare-media-transformations.md) | [V] docs | 2026-12-04 |
| Dimensione massima dell'input | 100 MB (salita da 40 MB il 10/06/2025) | [10](../fonti/10-verifica-incrociata.md) | [V] | 2026-12-04 |
| Durata massima dell'input | 10 minuti | [48](../fonti/48-cloudflare-media-transformations.md) | [V] docs | 2026-12-04 |
| Larghezza e altezza | tra 10 e 2.000 px | [48](../fonti/48-cloudflare-media-transformations.md) | [V] docs | 2026-12-04 |
| Piano gratuito | 5.000 operazioni al mese, condivise con Images; poi 0,50 $ ogni 1.000 | [10](../fonti/10-verifica-incrociata.md), [48](../fonti/48-cloudflare-media-transformations.md) | [V] pagina prezzi | 2026-12-04 |
| Costo per operazione | un fotogramma conta 1; video o audio conta 1 per secondo di output | [48](../fonti/48-cloudflare-media-transformations.md) | [V] | 2026-12-04 |
| Zona richiesta | sì, con trasformazioni attive; `workers.dev` non documentato | [10](../fonti/10-verifica-incrociata.md), [48](../fonti/48-cloudflare-media-transformations.md) | [V] zona obbligatoria; [NV] workers.dev | 2026-12-04 |
| Binding Workers `env.MEDIA` | open beta; fatturazione contraddittoria nella stessa pagina | [48](../fonti/48-cloudflare-media-transformations.md) | [NV] | 2026-12-04 |
| Requisito della sorgente | risposta a HEAD e alle richieste di range con `Content-Range` | [48](../fonti/48-cloudflare-media-transformations.md) | [NV] | 2026-12-04 |
| Link CDN di Instagram e Apify | da verificare: possono non rispondere a range | [48](../fonti/48-cloudflare-media-transformations.md) | [NV] | 2026-12-04 |
| Inizio della fatturazione | 1 novembre 2025, da un risultato | [48](../fonti/48-cloudflare-media-transformations.md) | [NV] | 2026-12-04 |
| Dominio per una zona | circa 10 € l'anno | [costi](../costi.md) | [NV] | 2026-12-04 |

## Per noi
- **Serve solo per i fotogrammi.** L'audio e la trascrizione stanno già su [Workers AI](workers-ai.md) (Whisper con l'mp4 diretto).
- **Condizione per usarlo:** un dominio su Cloudflare e una sorgente che risponda a range. Il link firmato di Instagram scade in poche ore: il video va scaricato subito, poi analizzato.
- **Alternative se non funziona:** canvas nel browser del telefono (`<video>` e `<canvas>`, non testato su iPhone), miniature fornite da Apify, o il PC Windows ([piano B](../analisi/strategia-social.md)).
- **Budget:** 5.000 operazioni bastano per migliaia di fotogrammi al mese, ma il conteggio condiviso con Images va controllato nel pannello.

## Contraddizioni e dubbi
- **Zona obbligatoria:** la ricerca 48 la dice non documentata per `workers.dev`; la verifica 10 la dà per obbligatoria. Il test deve dire quale vale.
- **Stato del servizio:** GA o beta per l'URL non dichiarato (48).
- **Fatturazione:** la pagina dice cose diverse sul binding e sulla data di inizio.
- **Nessuna prova dal vivo:** tutto è da documentazione. Nessun mp4 è stato processato.

## Collegamenti
- Pagine wiki: [Workers AI](workers-ai.md), [Gemini](gemini.md), [Cloudflare Browser Run](cloudflare-browser-run.md), [Instagram](instagram.md), [Apify](apify.md)
- Concetti: [video-esercizi](../concetti/video-esercizi.md), [trascrizione-video](../concetti/trascrizione-video.md), [filtro-didascalie](../concetti/filtro-didascalie.md)
- Analisi e operativi: [strategia-social](../analisi/strategia-social.md), [costi](../costi.md), [roadmap](../roadmap.md)
- Fonti: [10](../fonti/10-verifica-incrociata.md), [48](../fonti/48-cloudflare-media-transformations.md), [63](../fonti/63-revisione-brief-v4.md), [64](../fonti/64-verifica-brief-v5.md)
- Grezzi: [raw/divisione-social/48-cloudflare-media-transformations.md](../../raw/divisione-social/48-cloudflare-media-transformations.md)
