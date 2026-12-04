# 12 – oEmbed e pagine embed di Instagram e TikTok come accesso gratuito

> **Nota v4 (2026-12-04), dal brief del capo divisione:** oEmbed **non va usato nella pipeline** (termini Meta, solo front-end; autore e miniatura rimossi). Le pagine embed restano escluse. Le scelte aggiornate sono in `00-brief-capo-divisione.md`.

Ricerca del 2026-12-04 (ricercatore-social, ondata 3, tema "oEmbed e pagine embed").

**Nota sul metodo.** In questa sessione `developers.facebook.com`, `developers.tiktok.com`, `www.tiktok.com` e `web.archive.org` non si aprono (DNS non risolto o bloccato). Il limite di ricerche web della sessione è stato raggiunto dopo **12 ricerche riuscite** (obiettivo: almeno 20). Quindi questo dossier è **incompleto**. Tutto ciò che è sulle pagine ufficiali viene da snippet di ricerca, non letto direttamente, e viene marcato [NV] salvo doppia conferma. Da fare: rileggere le pagine ufficiali e fare le prove della sezione finale da una rete che le raggiunge.

## Sintesi
1. **oEmbed Instagram è senza token dal 2026, ma restituisce quasi solo HTML di embed.** Le fonti dicono che `author_name`, `author_url` e i campi miniatura sono stati tolti dalla risposta di Facebook/Instagram. Il nostro file 04 diceva "miniatura, autore": è da correggere (vedi Dettagli). Non dà il link del video, né la trascrizione.
2. **oEmbed TikTok è senza autenticazione.** Restituisce `html`, miniatura e, da esempio di documentazione, `title`, `author_name`, `author_url`, `embed_product_id`. Un link per volta. Non dà il link diretto del video.
3. **Le pagine `embed/captioned` e `embed/` di Instagram: non ho trovato alcuna fonte che confermi `video_url` o `contextJSON` nel 2025-2026.** Restano non verificate.
4. **TikTok `embed/v2` e `playAddr`/`downloadAddr`:** solo da guide di terzi. Dicono che i dati stanno in uno script di rehydration e che i link video scadono. È il tipo di scraping che viola i termini d'uso. Non verificato.
5. **Termini degli embed:** Meta dice che gli endpoint oEmbed servono a mostrare contenuti in una vista front-end; usare metadati o contenuti per altro è "strictly prohibited". Questo chiude la strada "embed come fonte dati" per l'app, almeno sul piano dei termini. Da valutare con cura.

## Strumenti/fonti
| Strumento | Cosa dà | Senza token? | Limite / costo | Per noi (coach) | Stato |
|---|---|---|---|---|---|
| **Instagram oEmbed** `GET https://graph.facebook.com/v25.0/instagram_oembed?url=<link>` | `html` (blockquote + embed.js), `version`, `type`, `width`, `provider_name`, `provider_url`. Nessun `title` nell'esempio ufficiale; didascalia probabilmente assente [NV] | **Sì** dal 2026 (changelog 15 mag 2026; blog Meta 15 giu 2026) [V snippet] | 1.000 richieste per endpoint all'ora senza token [V snippet] | Metadati di un link singolo. Non elenca i post di un profilo | Funziona [NV su risposta reale] |
| **Facebook oEmbed video / post** | `html`, `height`, `width`, `provider_name`, `provider_url`, `type`, `version` | Sì (tokenless) | 1.000/ora per endpoint senza token; con token approvato 5 milioni/giorno [V snippet] | Utile solo se i trainer pubblicano anche su Facebook | Funziona [NV] |
| **Threads oEmbed** `GET /oembed?url=` (`maxwidth` 320-658) | `html`, `type`, `version`, `provider_name`, `provider_url`, `width`. **Nessun `author_name`** | Sì dal 2026 (changelog Threads 21 apr 2026 per una fonte; blog 15 giu) [NV sulla data] | [NV] | Solo se il trainer è su Threads | Funziona [NV] |
| **TikTok oEmbed** `GET https://www.tiktok.com/oembed?url=<link>` | `version`, `type`, `html`, `thumbnail_url`, `provider_url`, `provider_name` (esempio video, snippet). `title` e `author_*` NON nell'esempio video; presenti solo nell'esempio profilo. `embed_product_id` non confermato | **Sì**, nessuna autenticazione (lo dice il nostro file 04) | [NV] | Metadati di un link singolo, titolo incluso | Funziona [NV su risposta reale] |
| **TikTok Embed Player** `https://www.tiktok.com/player/v1/{id}` | Solo visualizzazione (parametri: fullscreen, timestamp, loop, music_info, description) | Sì | – | Non analizzabile | Funziona [NV] |
| **TikTok `embed/v2/{id}`** (pagina embed) | Dati del video in uno script JSON (`__UNIVERSAL_DATA_FOR_REHYDRATION__`), `playAddr`, `downloadAddr` | Non verificato | – | Scraping: rischio ToS alto | **Incerto**, solo da guide di terzi |
| **Instagram `/p/{code}/embed/captioned/`** e `/reel/{code}/embed/` | Didascalia? `video_url`? JSON? | Non verificato | – | Scraping: rischio ToS alto | **Non trovato**: nessuna fonte |
| **InstaFix** (wikidepia, GitHub; fork InstaFixRe su Codeberg) | Proxy che serve embed/media di Instagram (prefisso `dd`, `d.dd` solo media, `g.dd` autore+media). Self-host con Docker | Sì | Gratis, self-host; server pubblico instabile [NV] | Mostra media; non è un'API per i dati | Segnalati reel bloccati e uptime variabile (issue GitHub) [NV] |

## Dettagli

### Instagram oEmbed (senza token)
- **Cambiamento:** il changelog Instagram Platform dice che l'oEmbed API si può chiamare senza access token, con rinvio alla pagina "Embed an Instagram Post". Data nel changelog: 15 maggio 2026. Il blog di Meta "Introducing Tokenless Access to Meta oEmbed APIs" è del 15 giugno 2026 e dice che non serve più App Review per incorporare contenuti pubblici. Le approvazioni già date restano valide e il token dà limiti più alti [V: due fonti indipendenti, changelog e blog, snippet]. Le date non coincidono: per noi conta che sia già attivo.
- **Esempio dal blog (snippet):** `GET https://graph.facebook.com/v25.0/instagram_oembed?url={content-url}` (nessun token). Il blog riporta anche che le API "restituiscono gli stessi dati tecnici della versione con token" [V snippet].
- **Campi:** il riferimento Graph API (snippet) dice che `author_name` e `author_url` non vengono più restituiti da `/oembed_post` e `/oembed_video`, e che la pagina oEmbed Read indica la stessa cosa, con rimozione completa dal 3 nov 2025 e in lista anche `thumbnail_url`, `thumbnail_width`, `thumbnail_height`. I campi rimasti sono `height`, `html`, `provider_name`, `provider_url`, `type`, `version`, `width` [V: due snippet concordi, non letti]. **Conseguenza:** il nostro file 04 ("Restituisce HTML embed, miniatura, autore") è sbagliato sui campi autore e miniatura. Il `title` (didascalia) non compare nei campi elencati: va verificato su una risposta vera.
- **Limiti:** 1.000 richieste per endpoint all'ora senza token; con token approvato, fino a 5 milioni al giorno per endpoint [V snippet]. Le restrizioni per l'uso client (browser) sono più basse [V snippet].
- **Termini:** l'uso è limitato a "provide front-end views" di pagine, post e video di Facebook e Instagram. Usare metadati o contenuti dall'endpoint per altri scopi è vietato [V snippet, Meta platform terms citati]. Un'app che mostra i reel dei trainer alla sola utente potrebbe rientrarci; un'analisi con Gemini sul contenuto probabilmente no. Da chiedere a un legale o da leggere sulla pagina completa.

### Pagina embed Instagram (`embed/captioned` e `embed/`)
- **Non trovato.** Ben tre ricerche su GitHub, yt-dlp e snippet non hanno dato nessun progetto che citi `embed/captioned` o `contextJSON` come fonte di `video_url`. yt-dlp non è stato confermato per questo percorso.
- Ci sono prove indirette: InstaFix (sopra) lavora su embed/proxy di Instagram per servire i media; un progetto Go (lux) ha riscritto l'estrattore Instagram attorno alle pagine embed e ne estrae URL di immagini e video [NV]. Un fornitore Apify dice di leggere dati da payload `data-sjs` nella pagina [NV]. Non sappiamo se sia la stessa cosa.
- **Da testare** (vedi lista): se la pagina contiene didascalia e `video_url` da un IP di datacenter (Worker Cloudflare) senza login.
- **Rischio:** scaricare o analizzare il video passando dalla pagina embed è scraping. Viola i termini di Instagram, come già scritto nei file 02 e 03. Non consigliato come fonte primaria.

### TikTok oEmbed
- Endpoint `GET https://www.tiktok.com/oembed?url=<link>`, senza autenticazione. Risposta secondo la specifica oembed.com. L'esempio di documentazione per i video (snippet, ondata 2-bis) mostra `version`, `type`, `html`, `thumbnail_url`, `provider_url`, `provider_name`: niente `title` né `author_*`. Il `title`, `author_name` e `author_url` compaiono solo nell'esempio di profilo creator. `embed_product_id` non confermato in nessuno snippet [NV].
- **`author_unique_id`:** non trovato come campo di primo livello. Il nome utente compare solo nell'HTML degli embed di profilo (`data-unique-id`) [V snippet]. Per il nostro caso si può ricavare da `author_url` (`https://www.tiktok.com/@handle`).
- **Limiti e stabilità:** nessun limite pubblico trovato [NV]. La documentazione in cinese dice che "Embed Videos" sarà deprecato e raccomanda Embed Player per le nuove integrazioni [NV, da snippet].

### TikTok embed v2 e player v1
- **Player v1:** `https://www.tiktok.com/player/v1/{post_id}` con l'ID numerico dal link (es. dal link `/@utente/video/<id>`). Parametri per interfaccia. Nessuna informazione sui cookie [NV].
- **`embed/v2/{id}`:** una guida di terzi (in ceco) dice che la pagina contiene un grande JSON nello script `__UNIVERSAL_DATA_FOR_REHYDRATION__`, e che il parser si rompe se TikTok cambia id o struttura. La stessa guida dice che il JSON copre solo la prima caricamento, circa 30 video per profilo [NV, terzi].
- **`playAddr` e `downloadAddr`:** le guide li descrivono come link diretti a file .mp4. `playAddr` sarebbe più pulito, `downloadAddr` con filigrana. Scaricarli richiede header corretti. Una issue di uno scraper dice che i `downloadAddr` smettono di funzionare dopo alcuni mesi, quindi scadono [NV, terzi].
- **Sottotitoli:** fonti in conflitto. Alcune citano un array `subtitles` con il campo `language`; altre dicono che TikTok non ha tracce di sottotitoli e che serve la trascrizione dell'audio [NV].
- **Cookie:** non trovato nulla su se il link video funzioni senza cookie. Va provato.
- **Rischio:** TikTok blocca spesso richieste di scraping (403, anti-bot). Le issue di yt-dlp e gallery-dl parlano di "Unable to extract universal data for rehydration" e di 403 crescenti [NV]. Non è stato trovato un fix confermato.

### Threads e Facebook (stesso contenuto cross-post)
- **Threads oEmbed:** `GET /oembed?url=...`, con `maxwidth` 320-658. Campi: `type`, `version`, `html`, `provider_name`, `provider_url`, `width`. Nessun `author_name` [V: due snippet]. Il sito Meta dice che l'uso è solo per embed, e che usare metadati per altro è vietato [V snippet].
- **Facebook:** vedi tabella. Stessi campi ridotti e stesso limite 1.000/ora senza token.
- **Utilità:** i trainer che pubblicano anche su Facebook o Threads hanno lo stesso contenuto. Ma il loro oEmbed dà meno dati degli altri.

## Volume, rischio, costo
- **Volume sostenibile (oEmbed, tokenless):** 1.000 richieste all'ora per endpoint. Per ~300 video al mese (~10 al giorno) il limite non è un problema. Il rischio è la fase di "scoperta" (migliaia di link). [V snippet sul limite; volume del progetto dal brief.]
- **Rischio blocco:** oEmbed ufficiale: basso se si rispetta il limite. Scraping delle pagine embed o di `embed/v2`: alto, e non verificabile senza prove (IP datacenter, anti-bot).
- **Costo:** oEmbed Instagram/TikTok/Threads/Facebook: 0 €. Pagine embed: 0 € ma con rischio tecnico e legale. Da annotare in `docs/knowledge/costi.md`: 0 €.
- **Termini d'uso degli embed:** Meta vieta l'uso dei dati degli endpoint oEmbed oltre la vista front-end. Non c'è una sezione simile per TikTok letta [NV]. Nessuna delle due fonti dice che l'embed sia un canale per l'analisi AI. Non posso dire se il nostro uso sia consentito: va chiesto a un legale.

## Novità e tendenze
| Data | Cosa | Fonte / stato |
|---|---|---|
| 3 nov 2025 | Facebook/Instagram oEmbed: rimozione completa di `author_name`, `author_url`, campi miniatura | Pagina oEmbed Read e riferimento Graph API, snippet [V, due fonti] |
| 15 mag 2026 | Instagram oEmbed senza token (changelog) | Changelog Instagram, snippet [V] |
| 21 apr 2026 | Threads oEmbed senza token (changelog Threads) | Changelog Threads, snippet [NV] |
| 15 giu 2026 | Blog Meta: accesso tokenless agli endpoint oEmbed (Facebook, Threads, Instagram); niente App Review per contenuti pubblici | Blog Meta, snippet [V] |
| – | TikTok: "Embed Videos" dichiarato in deprecazione, consigliato Embed Player | Documentazione TikTok, versione cinese, snippet [NV] |

**Tendenza:** Meta apre gli endpoint oEmbed (senza token) ma riduce i metadati che restituiscono (niente autore, niente miniatura). Cioè: più accesso, meno dati. Coerente con quanto scritto nel file 04.

## Cosa consiglio
1. **Usare oEmbed Instagram senza token per i singoli link** (quando l'utente condivide un reel). È gratis, lecito per la vista front-end, e dà `html` e forse `title`. Costo 0 €. Verificare prima su una risposta vera se `title` contiene la didascalia.
2. **Usare oEmbed TikTok senza token** per il link singolo. Titolo e autore per i video non confermati (verifica 2-bis). Gratis, nessun token.
3. **Non usare le pagine embed né `embed/v2` per estrarre video o didascalie** come fonte primaria. Rischio ToS e tecnico alto, nessuna prova che funzionino. Restano uno scraper a pagamento (file 03), con rischio ToS già scritto.
4. **Correggere il file 04:** oEmbed Instagram non dà più `author_name` né miniatura (fonti concordi, da confermare).
5. **Business Discovery (file 04) resta il percorso più pulito** per la lista dei reel recenti. oEmbed non sostituisce la lista, serve solo un link alla volta.
6. **Chiedere a un legale** se l'uso di `html`/`title` oEmbed in un'app personale, a vista front-end, rispetta i termini. Non è una questione tecnica.

## Lista di prove pratiche (da fare da una rete che raggiunge Meta, TikTok e Cloudflare)
1. Chiamare `GET https://graph.facebook.com/v25.0/instagram_oembed?url=<link reel pubblico>` senza token. Salvare i campi esatti. Verificare se `title` contiene la didascalia.
2. Ripetere la stessa chiamata dal Worker Cloudflare (IP di datacenter): risponde? Riceve un errore di rate limit?
3. Chiamare `https://www.tiktok.com/oembed?url=<link video pubblico>` senza cookie. Salvare `title`, `author_name`, `author_url`, `embed_product_id`.
4. Aprire `https://www.instagram.com/p/<shortcode>/embed/captioned/` da un browser senza login e da un IP di datacenter. Cercare nel sorgente le stringhe `video_url`, `contextJSON`, `gql_data`, didascalia. Registrare quello che c'è davvero.
5. Aprire `https://www.tiktok.com/embed/v2/<id>` da un browser senza cookie, poi da datacenter. Cercare `__UNIVERSAL_DATA_FOR_REHYDRATION__`, `playAddr`, `subtitles`, `desc`.
6. Aprire `https://www.tiktok.com/player/v1/<id>` senza cookie e vedere se il video parte.
7. Misurare il limite reale di oEmbed Instagram: quante chiamate prima di un errore, e con quale intestazione.
8. Confermare con la pagina ufficiale oEmbed Instagram e TikTok (da rete che le raggiunge): lista campi, termini d'uso, deprecazioni.
9. Solo se le prove 4-5 danno risultati: valutare il rischio ToS con un legale prima di usarle.

## Domande aperte
- oEmbed Instagram restituisce la didascalia nel campo `title`? [NV]
- L'uso dei metadati oEmbed in un'app personale a vista front-end rientra nei termini? [NV, da legale]
- Le pagine `embed/captioned` contengono `video_url` oggi, da datacenter? [NV, da provare]
- `embed/v2` di TikTok contiene ancora `playAddr` e la rehydration? [NV, da provare]
- Il limite di 1.000/ora per endpoint è per IP, per app o per utente? [NV]

## Verifica ondata 2-bis (2026-12-04)

**Metodo.** Ricerche web di questa ondata incluse nel budget condiviso (15). Pagine Meta non raggiungibili (DNS); `instagram.com` non aperto di proposito, per non fare scraping. Esiti da snippet.

| Punto | Esito | Fonte | Nota |
|---|---|---|---|
| oEmbed IG: risposta 2026 con `title`? | ancora NV; esempio ufficiale senza `title` | Doc Meta oEmbed, v25.0 (snippet) | Campi: version, provider_name, provider_url, type, width, html |
| Didascalia nel `html` oEmbed IG | ancora NV, probabile no | Thread WordPress.org (una fonte) | Output senza didascalia; Iframely la include solo con opzione |
| `author_name` e miniatura tolti | confermata | Doc oEmbed Read, Graph API (snippet); changelog 8 apr 2025 | Un snippet cita ancora `author_name` nei campi: discordanza |
| oEmbed IG senza App Review | discordante | Blog 15 giu 2026 (no review) vs pagina oEmbed Read (snippet: richiede App Review) | Da leggere nella pagina completa |
| Uso solo front-end, metadati vietati per altri scopi | confermata | Doc Meta oEmbed (snippet): "strictly prohibited", analitiche incluse | Testo nei Platform Terms non trovato direttamente; parere legale |
| `/p/<code>/embed/captioned/` con `video_url` nel 2026 | ancora NV, non trovato | Nessun progetto GitHub con questo pattern | Elfsight: `data-instgrm-captioned` è un'opzione del blockquote di embed, non una pagina |
| Progetti GitHub recenti che parsano `embed/captioned` | non trovati | Ricerca GitHub/yt-dlp | Solo InstaFix (proxy, scraping, uptime variabile) |
| TikTok oEmbed: `title`, `author_name`, `author_url`, `embed_product_id` | parziale: NO nell'esempio video; sì nell'esempio profilo | Doc TikTok oEmbed (snippet) | Video: version, type, html, thumbnail_url, provider_url, provider_name. `embed_product_id` non confermato |

**Correzioni in linea:** riga Instagram oEmbed (niente `title` nell'esempio), riga e sezione TikTok oEmbed (`title`/`author_*` solo nel profilo), Cosa consiglio punto 2.

## Fonti
Lette solo come snippet di ricerca (non aperte direttamente):
- Embed an Instagram Post (oEmbed Instagram): https://developers.facebook.com/docs/instagram-platform/oembed
- Changelog Instagram Platform: https://developers.facebook.com/documentation/instagram-platform/changelog.md
- Blog Meta, tokenless access (15 giu 2026): https://developers.facebook.com/blog/post/2026/06/15/tokenless-access-to-meta-oembed-apis/
- oEmbed Read (Facebook): https://developers.facebook.com/docs/features-reference/oembed-read
- Graph API oembed-video: https://developers.facebook.com/docs/graph-api/reference/oembedvideo/
- Threads oEmbed (riferimento): https://developers.facebook.com/documentation/threads/reference/oembed
- Embed a Threads Post: https://developers.facebook.com/docs/threads/tools-and-resources/embed-a-threads-post
- TikTok Embed Videos: https://developers.tiktok.com/docs/en/embed-videos
- TikTok Embed Player: https://developers.tiktok.com/doc/embed-player/
- TikTok Embed creator profiles: https://developers.tiktok.com/docs/en/embed-creator-profiles
- oembed.com (specifica): https://oembed.com/
- InstaFix (GitHub): https://github.com/wikidepia/instafix
- InstaFixRe (Codeberg, fork): https://codeberg.org/catsoft/InstaFixRe
- Issue yt-dlp su rehydration TikTok (#16199, #14434, #15506): https://github.com/yt-dlp/yt-dlp/issues/16199
- Issue yt-dlp TikTok, JSON feed (#9506): https://redirect.github.com/yt-dlp/yt-dlp/issues/9506
- Apify, TikTok subtitle e transcript (solo come segnale di mercato): https://apify.com/scrapers-hub/tiktok-subtitle-scraper.md

Non riuscite ad aprire (DNS bloccato): developers.facebook.com, developers.tiktok.com, www.tiktok.com, web.archive.org.
Ricerca precedente: `04-api-ufficiali.md`, `02-open-source.md`, `03-api-commerciali.md` in questa cartella.
