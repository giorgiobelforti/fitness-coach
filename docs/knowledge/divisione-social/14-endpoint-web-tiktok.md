# Endpoint web pubblici e API gratuite di terzi per TikTok – ricerca del 2026-12-04

Tema (ondata 3): endpoint web pubblici di TikTok e servizi gratuiti di terzi per ottenere URL video, descrizione, sottotitoli e lista video di un profilo.

**Limiti di questa passata (importante):**
- Il budget di ricerca web di questa sessione è esaurito dopo 5 ricerche riuscite. Altre 4 sono state bloccate. Quindi tikwm, ssstik, snaptik, musicaldown, tikmate, lovetik, RSS per profili TikTok **non sono stati verificati** con ricerche dedicate.
- `www.tiktok.com` e `www.tikwm.com` non si risolvono da questo ambiente (errore DNS: host non nella allowlist di rete della sessione). Quindi **nessun test diretto** sugli endpoint TikTok, e nessuna verifica della pagina tikwm. Per sbloccare: aggiungere `www.tiktok.com` e `www.tikwm.com` alle impostazioni di rete della sessione e rifare i test.
- Le informazioni sugli endpoint vengono dal **codice** di yt-dlp e cobalt (letto su GitHub) e da issue GitHub del 2026. Sono fonti buone per la struttura, non per il comportamento attuale del server.
- Conteggio: 5 ricerche web riuscite, 4 bloccate, 9 pagine GitHub lette con successo, 2 pagine bloccate da DNS. La soglia dei 20 query non è stata raggiunta per questo motivo, non per scelta.

## Sintesi
1. **Il percorso più usato dal codice aperto è la pagina web del video**, non un'API JSON. Il codice di cobalt apre `https://www.tiktok.com/@i/video/{postId}` e legge il blob `__UNIVERSAL_DATA_FOR_REHYDRATION__` (percorso `__DEFAULT_SCOPE__` → `webapp.video-detail` → `itemInfo.itemStruct`). Dal JSON si prendono `video.playAddr` (URL video senza filigrana nel caso di cobalt, da verificare), `music.playUrl` e `subtitleInfos` (WebVTT). Nessuna firma richiesta per questo percorso, secondo il codice.
2. **Il rischio principale è la sfida JavaScript (proof-of-work) di TikTok**. Nel 2026 la pagina può restituire una risposta di 500 byte o 537 byte invece di circa 400 KB (yt-dlp #16199 aperta l'11 mar 2026 e chiusa il 13 mar con PR #16223; yt-dlp #17604 rotta dal 1 set 2026, ancora aperta). Il fix è in `master`, ma un IP considerato sospetto (es. datacenter) può comunque ricevere la pagina di sfida [NV].
3. **Endpoint API interni** (`api/item/detail`, `api/post/item_list`, `aweme/v1/feed` su `api16-normal-c-useast1a.tiktokv.com`): il codice di yt-dlp non li usa per i video singoli. Usa `aweme/v1/multi/aweme/detail/` su host API con parametri di dispositivo generati e senza `X-Bogus`. Per le liste di profilo usa `www.tiktok.com/api/creator/item_list/` con `secUid` e `cursor`, con `verifyFp` casuale. Non ho verificato che questi endpoint funzionino oggi.
4. **Le firme (X-Bogus, msToken) sono il punto debole delle librerie**: TikTok-Api richiede `ms_token` dai cookie di tiktok.com e Playwright, e restituisce `EmptyResponseException` quando rileva un bot. Il valore di msToken cambia ogni pochi secondi (issue #1115 del 2024, nessuna risposta del maintainer nel thread).
5. **Cookie `tt_chain_token`**: non compare nel codice letto di yt-dlp né di cobalt. Non posso confermare il suo ruolo [NV].
6. **tikwm.com**: il wrapper Go dichiara `GetPost` (URL, ID o vm.tiktok.com) e `GetUserFeed` (profilo). Il README non dichiara limiti. Un progetto terzo cita 5.000 richieste al giorno per IP per il tier gratuito, ma è una fonte secondaria, senza data [NV]. Il limite "1 richiesta al secondo" della domanda non è verificato. Stato 2026: non verificato (dominio non raggiungibile).
7. **Per Instagram nulla cambia**: questa passata riguarda solo TikTok.

## Strumenti/fonti

Legenda: **[V]** verificato nel codice o in una fonte primaria letta; **[NV]** non verificato.

| # | Voce | URL / endpoint | Cosa restituisce | Firma | Cookie | Da datacenter? | Limiti | Stato 2026 | Esito |
|---|---|---|---|---|---|---|---|---|---|
| 1 | Pagina video + rehydration (cobalt) | `https://vt.tiktok.com/{short}` (redirect), poi `https://www.tiktok.com/@i/video/{postId}` | JSON `itemStruct`: `video.playAddr`, `music.playUrl`, `imagePost.images`, `subtitleInfos` (webvtt) | Nessuna (codice cobalt) [V] | Cookie dagli header Set-Cookie della risposta [V] | [NV] (non verificato, DNS bloccato) | Non dichiarati. Errori: `content.post.unavailable` (statusMsg), `content.post.age` | Funziona nel codice di cobalt. Stato attuale [NV] | **Più promettente** |
| 2 | Pagina video + rehydration (yt-dlp) | `https://www.tiktok.com/@{user}/video/{id}` | Stesso blob `webapp.video-detail`. Formati, sottotitoli (`subtitleInfos`, `cla_info`, `utterances`) | Nessuna. Usa la sfida JS (proof-of-work SHA-256, fino a 1.000.000 iterazioni) [V] | Cookie di sfida `_wafchallengeid` (e `waforiginalreid` / `rci`); scadono in circa 2 secondi [V] | Probabile difficoltà: issue #17604 (IP e VPN) [V] | Il solver Python può fallire; serve impersonation `curl_cffi` [V] | Rotta il 1 set 2026 per alcuni utenti, workaround con `--user-agent`; fix in master da marzo [V] | **Buona base, fragile** |
| 3 | `www.tiktok.com/api/item/detail/?itemId=` | — | Dettagli video | Richiede X-Bogus/msToken [NV] | Sì [NV] | [NV] | [NV] | Non trovato nel codice letto di yt-dlp né di cobalt [V] | **Non verificato** |
| 4 | `www.tiktok.com/api/creator/item_list/` (lista profilo) | Parametri: `secUid`, `cursor`, `count` | Lista video del profilo, paginata | Nessuna nel codice yt-dlp (`verifyFp` casuale) [V]. Il codice TikTok-Api suggerisce firme [NV] | Sì (sessione) [NV] | [NV] | Finestra di 7 giorni nel codice di paginazione di yt-dlp [V] | Non verificato | **Da provare** |
| 5 | `www.tiktok.com/api/post/item_list` | — | Lista profilo (nome usato in TikTok-Api) | Firma X-Bogus richiesta [NV] | Sì [NV] | [NV] | [NV] | Nome non trovato in yt-dlp [V] | **Non verificato** |
| 6 | API mobile `api16-normal-c-useast1a.tiktokv.com/aweme/v1/multi/aweme/detail/` | `aweme_ids`, parametri device (iid, device_id, cdid, openudid, _rticket, ts) | Dettagli del video, formati | Nessuna X-Bogus. X-Argus vuoto. Versione app fissa 35.1.3 [V] | Cookie `odin_tt` casuale, `sid_tt` se presente [V] | [NV] | Non dichiarati | Usata in yt-dlp (`api_hostname` configurabile) [V]. Issue #14031 sul loop con device_id [V] | **Da provare, rischio alto** |
| 7 | API mobile `aweme/v1/feed/?aweme_id=` | Host `api16-normal-*` | Feed o dettaglio (non confermato) | [NV] | [NV] | [NV] | [NV] | Non trovato nel codice yt-dlp [V]. Hostname visti in esempi di scraper; nessuna fonte primaria [NV] | **Non verificato** |
| 8 | Embed v2 | `https://www.tiktok.com/embed/v2/{id}` | Non letto [NV] | Nessuna [NV] | Nessuna [NV] | [NV] | [NV] | Non letto | **Non verificato** |
| 9 | Embed profilo (usato da yt-dlp) | `https://www.tiktok.com/embed/@{user}` | `__FRONTITY_CONNECT_STATE__` con `sec_uid` | Nessuna [V] | Nessuna [V] | [NV] | Non dichiarati | Presente in yt-dlp [V] | **Utile per ricavare secUid** |
| 10 | Player v1 | — | Non letto | — | — | — | — | Non verificato | **Non verificato** |
| 11 | oEmbed | `https://www.tiktok.com/oembed?url=` | Titolo, autore, thumbnail, html (no URL video) [NV] | Nessuna [NV] | Nessuna [NV] | [NV] | [NV] | Test non eseguito (DNS) | **Da provare, solo metadati** |
| 12 | tikwm `/api/?url=` | `https://www.tikwm.com/api/?url=` | Link video (`play`, `hdplay`, `wmplay`: [NV] sui nomi) | Non richiesta [NV] | Nessuna [NV] | [NV] | Un terzo cita 5.000/giorno per IP (free) [NV] | Dominio non raggiungibile. Non verificato | **Da provare, rischio dipendenza** |
| 13 | tikwm `/api/user/posts` | `https://www.tikwm.com/api/user/posts` | Lista profilo (nome da [NV]) | [NV] | [NV] | [NV] | [NV] | Non verificato | **Da provare** |
| 14 | tikwm wrapper Go (mehanon/tikwm) | GitHub | Funzioni `GetPost`, `GetUserFeed`, `Download()`, CLI `tikmeh` | — | — | — | Nessun limite dichiarato [V] | 14 commit, nessuna release, 9 stelle, nessuna licenza visibile [V] | **Piccolo progetto, non affidabile da solo** |
| 15 | ssstik | — | — | — | — | — | — | Ricerca non eseguita (budget) | **Non verificato** |
| 16 | snaptik | — | — | — | — | — | — | Ricerca non eseguita | **Non verificato** |
| 17 | musicaldown | — | — | — | — | — | — | Ricerca non eseguita | **Non verificato** |
| 18 | tikmate | — | — | — | — | — | — | Ricerca non eseguita | **Non verificato** |
| 19 | lovetik | — | — | — | — | — | — | Ricerca non eseguita | **Non verificato** |
| 20 | RSS di profili TikTok (RSSHub, rss.app) | — | — | — | — | — | — | Vedi `15-rsshub-mirror-viewer.md` (RSSHub: route TikTok non trovata; rss.app non verificato) | **Non verificato** |
| 21 | TikTok-Api (davidteather) | Libreria Python, `ms_token` + Playwright | Metadati, trending, utente | X-Bogus/msToken generati nel browser [NV] | `ms_token` da cookie [V] | Il README suggerisce proxy residenziali; IP datacenter gratis possibile [V] | `EmptyResponseException` = bloccato [V] | Ultima release v7.3.6 (28 nov 2026), molti aggiornamenti minori [per 02-open-source.md] | **Fragile** |
| 22 | Sottotitoli via Apify (già noti) | Vedi `03-api-commerciali.md` | Caption da `subtitleInfos` | — | — | Sì (IP Apify) | A pagamento | Issue Apify: campo `subtitleInfos` con format, lingua, source [V, snippet] | **Già in uso, vedi sezione Apify** |

## Dettagli

### Pagina video e rehydration (cobalt e yt-dlp) [V]
- Cobalt: `GET https://www.tiktok.com/@i/video/{postId}` con user-agent generico. Il segmento `@i` è un segnaposto. Lo script `<script id="__UNIVERSAL_DATA_FOR_REHYDRATION__" type="application/json">` contiene il JSON. Percorso: `__DEFAULT_SCOPE__` → `webapp.video-detail` → `itemInfo.itemStruct`.
- Campi usati da cobalt: `video.playAddr` (video), `video.bitrateInfo` con codec H.265 se richiesto, `music.playUrl` (audio, fallback), `imagePost.images` (foto, filtro `.jpeg?`), `subtitleInfos` (formato `webvtt`, filtro per lingua).
- yt-dlp usa lo stesso percorso, ma prima risolve la sfida. Se la pagina è sotto circa 1 KB, è la pagina di sfida: è l'errore "Unable to extract universal data for rehydration".
- Il cookie di sfida scade in circa 2 secondi. Un proxy lento o un orologio sbagliato rendono il cookie inutile (osservazione di un maintainer di yt-dlp).
- Su un IP con reputazione bassa la sfida può non essere superata. Un utente ha scritto che il download funziona solo con VPN [V, thread #16199]. Non ho dati su datacenter [NV].

### Sottotitoli
- Tre percorsi nel codice yt-dlp: JSON con `utterances` (auto-caption), `cla_info.caption_infos` (feed), `subtitleInfos` (pagina web) [V].
- Sono URL diretti a file WebVTT. Non servono firma [V, da codice]. Non ho testato se il link scade [NV].
- Per l'app: i sottotitoli automatici sono la via più economica per il coach, invece della trascrizione con Gemini (da confermare con `05-trascrizione-video.md`).

### Lista profilo
- yt-dlp: `creator/item_list` con `secUid` (ricavato da `embed/@user`), `cursor` e paginazione. Il codice limita la ricerca a 7 giorni [V].
- TikTok-Api e servizi commerciali: usano anche `post/item_list` con firme. Non ho verificato il comportamento attuale [NV].
- Il `secUid` si ricava dall'embed senza firma: è il punto più sicuro del percorso [V da codice].

### API mobile
- `api16-normal-c-useast1a.tiktokv.com/aweme/v1/multi/aweme/detail/` è usato da yt-dlp per i dettagli. Richiede parametri di dispositivo e un cookie `odin_tt` casuale. Non richiede X-Bogus [V].
- `aweme/v1/feed` e `api/item/detail` non sono nel codice letto. Nelle fonti di scraper si vedono hostname `tiktokv.us/.eu` e `aweme_id` come identificatore [NV, da snippet].
- Rischio: un'app mobile falsificata è più facile da riconoscere per TikTok rispetto a una pagina web. Non verificato.

### tikwm.com
- Dichiarazioni del wrapper Go: `GetPost` accetta URL, URL corto `vm.tiktok.com` o ID; il flag `hd` richiede la sorgente HD. `GetUserFeed` con filtri per periodo e tipo [V].
- Limiti dichiarati: nessuno nel README del wrapper [V]. Un progetto Python terzo cita 5.000 richieste al giorno per IP nel tier gratuito [NV, fonte secondaria].
- Il limite "1 richiesta al secondo" non è confermato: non ho trovato una fonte [NV].
- Affidabilità 2026: non verificata. Il dominio non si è risolto da questa sessione.
- Rischi: è un servizio di terzi non ufficiale; può chiudere o cambiare condizioni senza preavviso. Le condizioni d'uso non sono state lette [NV]. Il video resta di chi l'ha pubblicato: il download per uso personale va valutato sul piano legale (vedi `07-community-rischi.md`).

### Altri servizi gratuiti (ssstik, snaptik, musicaldown, tikmate, lovetik)
- Ricerca non eseguita. Non so se hanno API usabili. Sono siti con pubblicità e spesso cambiano dominio; questo è un rischio noto per siti di questo tipo [NV].
- Non consiglio di integrarli nel codice senza un test e senza leggere le condizioni.

### RSS di profili TikTok
- RSSHub: non ho trovato una route TikTok ufficiale per il profilo. Il pattern Puppeteer esiste, ma la comunità riporta successi bassi [NV] (vedi `15-rsshub-mirror-viewer.md`).
- rss.app: non verificato (ricerca non eseguita).

## Novità e tendenze
- **Sfida JavaScript su TikTok** (marzo 2026, fix in yt-dlp): la pagina video è protetta. Gli estrattori che la risolvono restano in piedi.
- **Rottura del 1 settembre 2026** (yt-dlp #17604): la pagina restituisce 537 byte con impersonation `chrome-150`. Workaround: `curl_cffi` 0.16.0 o user-agent esplicito. Non è un fix ufficiale.
- **Cookie legati allo user-agent** (yt-dlp #18045, 13–19 nov 2026): il cookie funziona solo con lo stesso user-agent del browser che l'ha generato. Aperta.
- **TikTok-Api** è ancora pubblicata (v7.3.6, 28 nov 2026), ma i problemi di msToken restano.

## Cosa consiglio
1. **Non fare affidamento su tikwm o siti di download** come fonte principale: il dominio non è verificato, i limiti non sono dichiarati, il rischio di chiusura è alto e il download di contenuti altrui è un tema legale da chiarire.
2. **Via principale da provare: la pagina video (punto 1 della tabella) con sottotitoli `subtitleInfos`.** È il percorso che il codice aperto usa di più e non richiede firme. Va testato da PC di casa, non da Cloudflare Worker (IP datacenter).
3. **Per la lista di un profilo: `embed/@user` per il `secUid`, poi `creator/item_list`.** Va testato con 1 profilo pubblico, senza login.
4. **Non usare account reali o cookie di login.** Usare una sessione anonima; se servono cookie, usare un profilo di browser dedicato (come già previsto da `02-open-source.md`).
5. **Riserva: Apify** (`03-api-commerciali.md`), già in uso, che scarica da IP propri.

## Test pratici da fare (in ordine)
1. Aggiungere `www.tiktok.com` e `www.tikwm.com` alla allowlist della sessione (o farlo da PC di casa) e rifare il test DNS.
2. Con 3 video pubblici di creator della lista: aprire `https://www.tiktok.com/@i/video/{id}` con user-agent di Chrome recente, senza cookie. Annotare: byte di risposta, presenza di `__UNIVERSAL_DATA_FOR_REHYDRATION__`, presenza di `subtitleInfos`. Ripetere da PC di casa e da Cloudflare Worker per confrontare l'IP.
3. Con lo stesso video: `yt-dlp --impersonate chrome --write-subs --sub-langs it,en --skip-download` e annotare esito, versione di yt-dlp e di curl_cffi.
4. Con 1 profilo pubblico: `https://www.tiktok.com/embed/@{user}` e controllare che `sec_uid` sia presente. Poi `creator/item_list` con 10 video.
5. oEmbed su 3 video per verificare solo titolo e autore.
6. tikwm: 5 chiamate in 10 secondi e poi 50 in 1 minuto, annotando codici HTTP e messaggi di errore; leggere le condizioni del sito prima di qualunque uso.
7. Registrare tutto in questo file (sezione "Esiti test"), senza dati personali né URL di account privati.

Costo: 0 € per i test. Se si sceglie tikwm o Apify, annotare il costo in `docs/knowledge/costi.md` (Apify è già lì).

## Fonti
- Codice yt-dlp, estrattore TikTok: https://raw.githubusercontent.com/yt-dlp/yt-dlp/master/yt_dlp/extractor/tiktok.py
- Codice cobalt, servizio TikTok: https://raw.githubusercontent.com/imputnet/cobalt/main/api/src/processing/services/tiktok.js
- yt-dlp issue #16199 (rehydration, chiusa 13 mar 2026): https://github.com/yt-dlp/yt-dlp/issues/16199
- yt-dlp issue #17604 (rotta dal 1 set 2026): https://github.com/yt-dlp/yt-dlp/issues/17604
- yt-dlp issue #18045 (cookie e user-agent, nov 2026): https://github.com/yt-dlp/yt-dlp/issues/18045
- TikTok-Api README: https://github.com/davidteather/TikTok-Api/blob/master/README.md
- TikTok-Api discussione ms_token (2024): https://github.com/davidteather/TikTok-Api/discussions/1115
- Wrapper tikwm (terzo): https://github.com/mehanon/tikwm
- Snippet di ricerca (non verificati, usati solo come indizio): tikwm rate limit 5.000/giorno (progetto Python terzo su GitHub), HasData guide 2026 sul rehydration, Apify issue su `subtitleInfos`, webscraping.ai FAQ su rate limit TikTok.
- Non raggiunti: https://www.tikwm.com/api/ (DNS non risolto), https://www.tiktok.com/oembed (DNS non risolto).
