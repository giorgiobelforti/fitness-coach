# 48 - Cloudflare Media Transformations: fotogrammi e audio da un video (2026-12-04)

## Sintesi
- Cloudflare Media Transformations può estrarre da un mp4 remoto **un fotogramma** (`mode=frame`), **uno spritesheet** (`mode=spritesheet`) o **l'audio** (`mode=audio`). Lo fa con un URL, senza ffmpeg nel Worker. [V, docs letta su GitHub]
- Il servizio funziona **solo con un dominio (zona) Cloudflare** su cui è attivata la funzione Transformations. Su `workers.dev` non è documentato [NV, la pagina non lo dice e l'URL richiede una zona]. Il Worker può usare il binding `env.MEDIA`, che però è in beta.
- Limiti letti: file fino a 100 MB, durata massima 10 minuti, larghezza e altezza tra 10 e 2000 px. [V]
- Piano gratuito: 5.000 trasformazioni uniche al mese, poi 0,50 $ ogni 1.000. Un fotogramma conta 1. Il gratuito è condiviso con Cloudflare Images. [V dalla pagina pricing letta su GitHub; date di inizio fatturazione NV]
- Requisito critico: la sorgente deve rispondere a richieste HEAD e range e restituire l'header `Content-Range`. Molti link CDN di Instagram e Apify potrebbero non farlo, e i link firmati scadono [NV, da verificare con una chiamata di prova].
- Il binding Workers è in "public open beta". La pagina dice anche che le operazioni nel beta non vengono fatturate, ma nella sezione fatturazione dice il contrario. Non è chiaro quale vale [NV].
- Su iPhone Safari, estrarre fotogrammi con `<video>` + `<canvas>` è possibile ma fragile. WebCodecs non risulta supportato su Safari iOS in tutte le fonti lette [NV, dato da verificare su caniuse].

## Strumenti e opzioni

| Opzione | Cosa fa | Gratis? | Requisiti | Stato | Rilevanza per noi |
|---|---|---|---|---|---|
| Media Transformations, URL `/cdn-cgi/media/` | frame, spritesheet, audio, video da mp4 remoto | 5.000 op./mese (condivise con Images), poi 0,50 $/1.000 | zona Cloudflare con Transformations attivo; sorgente con HEAD + range + Content-Range | open beta / stato GA non dichiarato [NV] | Alta, se la sorgente supporta range |
| Media Transformations, binding Workers `env.MEDIA` | come sopra, da R2 o fetch | in beta: operazioni non fatturate (dichiarato, ma contraddetto in fatturazione) | Worker; non serve URL pubblico | open beta | Alta, se si usa R2 come cache |
| Cloudflare Stream | video ospitato e transcodificato | a pagamento | account Stream | a pagamento (non letto in dettaglio) | Bassa: serve solo per ospitare video |
| Cloudflare Images | immagini (non video) | 5.000 trasformazioni/mese gratis, condivise | zona | GA | Nulla per estrarre da video |
| Canvas `<video>` nel browser (iPhone) | fotogramma da un video caricato dall'utente | 0 € (nessun server) | Safari iOS; test su memoria e seek | stabile ma fragile su Safari [NV] | Media: piano B senza costi |
| WebCodecs (browser) | frame per frame | 0 € | Safari iOS non supportato in tutte le fonti [NV] | incerto | Bassa per ora |
| getVideoFrames.js (open source) | frame con WebCodecs, solo mp4 | 0 € | browser con WebCodecs | libreria terza parte [NV] | Bassa per ora |

## Esempi di URL di trasformazione
Sostituire `example.com` con un dominio della propria zona Cloudflare. Esempi costruiti dalla sintassi documentata. Non provati. [NV]

- Fotogramma al secondo 5, larghezza 500, formato jpg:
  `https://example.com/cdn-cgi/media/mode=frame,time=5s,width=500,format=jpg/https://example.com/videos/clip.mp4`
- Spritesheet dal secondo 2 per 10 secondi, larghezza 300:
  `https://example.com/cdn-cgi/media/mode=spritesheet,time=2s,duration=10s,width=300/https://example.com/videos/clip.mp4`
- Solo audio, primi 15 secondi, m4a:
  `https://example.com/cdn-cgi/media/mode=audio,time=0s,duration=15s,format=m4a/https://example.com/videos/clip.mp4`

Opzioni con nome esatto: `mode`, `time` (0-10m), `duration` (1s-60s), `fit` (contain, scale-down, cover), `width`/`height` (10-2000), `audio` (solo mode video), `format` (jpg/png per frame; m4a per audio), `filename`.

## Dettagli
- Fonte primaria: `src/content/docs/stream/transform-videos/index.mdx` del repo `cloudflare/cloudflare-docs` (letta). Pagina binding: `stream/transform-videos/bindings.mdx` (letta). Pagina prezzi: `stream/pricing.mdx` (letta).
- Il post del blog del 2025-03-06 annuncia il servizio, ma non dichiara beta o GA e non elenca limiti. [V]
- `developers.cloudflare.com` non è risolvibile da questo ambiente. Le pagine sono state lette solo su GitHub raw. Le fonti su `developers.cloudflare.com` viste nei risultati di ricerca sono snippet, non letture.
- Dato contrastante: un risultato dice che la fatturazione Media Transformations parte dal 1 novembre 2025. Non verificato [NV].
- Un fotogramma statico conta 1 trasformazione. Un video o audio conta 1 per ogni secondo di output [V].

## Novità e tendenze
- Cloudflare ha aggiunto il binding Workers per frame, spritesheet e audio (changelog di febbraio-marzo 2026, date da snippet [NV]).
- Il limite di 100 MB per l'input è stato confermato nel changelog di giugno 2025 (snippet) [NV].

## Cosa consiglio
1. **Provare con una chiamata sola prima di decidere.** Creare o usare una zona con Transformations attivo, poi chiedere un fotogramma a un mp4 di test. Verificare che la sorgente risponda a HEAD e range. Non dipendere da un CDN di Instagram o Apify finché non è verificato.
2. **Non usare il binding Workers come soluzione definitiva.** È in beta e la fatturazione non è chiara.
3. **Se la sorgente non supporta range**, scaricare il mp4 sul telefono o sul PC e fare il fotogramma nel browser con `<video>` + `<canvas>` (piano B gratuito, senza server).
4. **Budget**: 5.000 operazioni gratis bastano per circa 5.000 fotogrammi al mese, condivisi con Images. Per decine di reel al giorno (qualche migliaio di operazioni al mese) il gratuito può bastare, ma va controllato nel pannello.
5. **Da chiarire prima di adottare**: stato GA o beta del servizio URL, zona richiesta per workers.dev, origini ammesse, inizio fatturazione.

## Domande aperte
- Funziona su `workers.dev` o serve un dominio proprio? [NV]
- I link CDN di Instagram o Apify rispondono a HEAD e range? Quanto durano i link firmati? [NV]
- Il binding in beta viene fatturato o no? La pagina si contraddice. [NV]
- Lo spritesheet conta come 1 operazione o come più operazioni? Non dichiarato. [NV]

## Fonti (URL)
- Docs Media Transformations (raw GitHub, letta): https://raw.githubusercontent.com/cloudflare/cloudflare-docs/production/src/content/docs/stream/transform-videos/index.mdx
- Docs binding Workers (raw GitHub, letta): https://raw.githubusercontent.com/cloudflare/cloudflare-docs/production/src/content/docs/stream/transform-videos/bindings.mdx
- Prezzi Stream (raw GitHub, letta): https://raw.githubusercontent.com/cloudflare/cloudflare-docs/production/src/content/docs/stream/pricing.mdx
- Annuncio open beta (blog, snippet + raw changelog letto): https://blog.cloudflare.com/media-transformations-for-video-open-beta/
- Changelog 2025-03-06 (raw, letta): https://raw.githubusercontent.com/cloudflare/cloudflare-docs/production/src/content/changelog/stream/2025-03-06-media-transformations.mdx
- Pagina prezzi Stream (developers.cloudflare.com, NON raggiungibile da questo ambiente): https://developers.cloudflare.com/stream/pricing
- WebKit bug su seek e canvas su iOS (snippet): https://bugs.webkit.org/show_bug.cgi?id=236604
- Video processing con WebCodecs (snippet): https://developer.chrome.com/docs/web-platform/best-practices/webcodecs
- getVideoFrames.js (snippet): https://github.com/josephrocca/getVideoFrames.js
