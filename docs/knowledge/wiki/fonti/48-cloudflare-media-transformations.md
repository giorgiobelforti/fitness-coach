---
tipo: fonte
aggiornato: 2026-12-06
fonti: [raw/divisione-social/48-cloudflare-media-transformations.md]
stato: attuale
---

# Cloudflare Media Transformations: fotogrammi e audio da un video (2026-12-04)

## In breve
- Media Transformations può estrarre da un mp4 remoto un fotogramma, uno spritesheet o l'audio, dando solo un URL. Niente ffmpeg nel Worker [V].
- Funziona solo con una zona (dominio) Cloudflare con la funzione attiva. Su `workers.dev` non è documentato [NV].
- Requisito critico: la sorgente deve rispondere a HEAD e range con `Content-Range`. Molti link CDN di Instagram e Apify potrebbero non farlo [NV].
- Piano gratuito: 5.000 operazioni al mese, condivise con Cloudflare Images; poi 0,50 $ ogni 1.000 [V].
- Prima di decidere: una chiamata di prova su un mp4 di test.

## Dati chiave
| Dato | Valore | [V]/[NV] | Data |
|---|---|---|---|
| Modalità | `frame` (fotogramma), `spritesheet`, `audio` da un mp4 remoto | [V] docs su GitHub | 2026-12-04 |
| Limiti di input | file fino a 100 MB; durata massima 10 minuti; larghezza e altezza tra 10 e 2.000 px | [V] docs | 2026-12-04 |
| Prezzo | 5.000 gratuite al mese, poi 0,50 $ ogni 1.000; un fotogramma conta 1; video o audio conta 1 per secondo di output | [V] pagina prezzi su GitHub | 2026-12-04 |
| Zona richiesta | serve un dominio con Transformations attivo; `workers.dev` non documentato | [NV] | 2026-12-04 |
| Binding Workers `env.MEDIA` | open beta; la fatturazione è contraddittoria nella stessa pagina | [NV] | 2026-12-04 |
| Stato GA o beta del servizio URL | non dichiarato | [NV] | 2026-12-04 |
| Requisito della sorgente | HEAD, range e `Content-Range`; i link Instagram e Apify da verificare | [NV] | 2026-12-04 |
| Inizio fatturazione | un risultato dice 1 novembre 2025 | [NV] | 2026-12-04 |
| Spritesheet: quante operazioni | non dichiarato | [NV] | 2026-12-04 |

## Conclusioni e raccomandazioni della fonte
1. **Provare con una chiamata sola** su un mp4 di test: verificare che la sorgente risponda a HEAD e range. Non dipendere da un CDN di Instagram o Apify finché non è verificato.
2. **Non usare il binding Workers** come soluzione definitiva: è in beta e la fatturazione non è chiara.
3. **Se la sorgente non supporta range:** scaricare il mp4 sul telefono o sul PC e fare il fotogramma nel browser con `<video>` e `<canvas>`. È il piano B gratuito, senza server.
4. **Budget:** 5.000 operazioni bastano per migliaia di fotogrammi al mese, ma il conteggio condiviso con Images va controllato nel pannello.
5. **Da chiarire prima di adottare:** GA o beta del servizio URL, zona per `workers.dev`, origini ammesse, inizio della fatturazione.

## Correzioni successive
Nessuna nel testo.

## Pagine wiki collegate
- [Cloudflare Media Transformations](../entita/cloudflare-media-transformations.md)
- [Video esercizi](../concetti/video-esercizi.md)
- [Instagram](../entita/instagram.md), [Apify](../entita/apify.md)
- [Costi](../costi.md)

## Fonte grezza
- [48-cloudflare-media-transformations.md](../../raw/divisione-social/48-cloudflare-media-transformations.md)
