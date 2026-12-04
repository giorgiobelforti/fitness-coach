# 04 – API ufficiali Meta e TikTok: quali leggono i reel dei trainer?
Ricerca del 2026-12-04 (ricercatore-social, tema "API ufficiali e strade lecite").

**Nota sul metodo.** In questo ambiente `developers.facebook.com` e `developers.tiktok.com` non sono raggiungibili (DNS bloccato dalla rete della sessione). Tutto ciò che segue sulle pagine ufficiali viene dagli snippet dei motori di ricerca, che puntano alle pagine di Meta e TikTok. Ogni dettaglio non letto direttamente dalla documentazione è marcato [NV]. Prima di costruire qualcosa, rileggere le pagine ufficiali da una rete che le raggiunge.

## Sintesi
1. **Nessuna API ufficiale permette di scaricare o trascrivere reel pubblici di terzi per un privato.** Le API ufficiali leggono metadati (didascalia, data, link, conteggi) e, solo in parte, l'URL del video. Non danno trascrizioni.
2. **Meta, la via più utile e gratuita:** Business Discovery (Graph API) con un account Instagram *dedicato* (Creator o Business) e un token. Restituisce didascalie, permalink, data, like/commenti e a volte `media_url` (URL video, firmato e a scadenza). È la base lecita per "elenco dei reel recenti del trainer + didascalia". Costo: 0 €.
3. **TikTok, nessuna via utile per un privato.** Display API legge solo i *propri* video. Research API è riservata a ricercatori di università non profit (USA/Europa). Commercial Content API riguarda solo le inserzioni pubblicitarie. Resta oEmbed, che dà metadati di un singolo link, e l'Embed Player, che mostra il video ma non lo rende analizzabile.
4. **Cambiamenti 2025-2026 rilevanti:** Instagram Basic Display API è spenta (4 dic 2024, [NV]); oEmbed Instagram è senza token (maggio/giugno 2026, [V]); Business Discovery ha restrizioni su `media_url` (giugno/luglio 2026, [V]), mentre `view_count` è stato ampliato e non ristretto (aprile 2026, [V]). Threads ha la ricerca per parola chiave, ma richiede App Review.
5. **Per il coach:** combinare Business Discovery (lista + didascalie, gratis, lecito) con il fornitore a pagamento già previsto (Apify) solo per i video, ammettendo il rischio ToS. Le trascrizioni restano il pezzo non coperto da nessuna API ufficiale.

## Strumenti/fonti
| Strumento | Cosa dà | Serve | Costo | Per i reel di terzi? | Stato |
|---|---|---|---|---|---|
| **Instagram Graph API – Business Discovery** | Account Business/Creator di terzi: didascalia, permalink, timestamp, like/commenti, view_count, `media_url` quando disponibile | Account IG professionale *interrogante* (dedicato), Facebook Login con Pagina Facebook collegata [NV], token | 0 € | **Sì, solo metadati e URL video a scadenza** | Funziona su account propri [V]; su account di terzi in modalità sviluppo: probabilmente no, serve App Review [NV] |
| **Instagram oEmbed** | Per un singolo URL pubblico: HTML embed, miniatura, autore (titolo/didascalia [NV]) | Nessun token dal 2026 (vedi Novità) | 0 € | Sì, un link per volta; niente elenco | Funziona (tokenless) |
| **Instagram Hashtag Search** | Media recenti/popolari per hashtag (ID, permalink, caption, tipo) | App Review per *Public Content Access* + `instagram_basic`; max 30 hashtag uniche/7 giorni | 0 € | Per scoprire, non per leggere un profilo | Richiede review [NV] |
| **Instagram Content Publishing** | Pubblicare sul *proprio* account | Account professionale | 0 € | **No** (scrittura) | Non utile |
| **Instagram Basic Display API** | – | – | – | **No: dismessa il 4 dic 2024** | Rotta/spenta |
| **Instagram API with Instagram Login** | Account proprio (e in parte altri) | App; login IG | 0 € | Non verificato per Business Discovery [NV] | Esiste; sostituto di Basic Display |
| **Meta Content Library / API** | Dati pubblici di Facebook e Instagram per ricerca | Affiliazione universitaria o ente di ricerca no profit | 0 € (ambiente di Meta) | **No** per un privato | Accesso riservato |
| **Threads API – keyword search** | Post pubblici per parola chiave | `threads_keyword_search`, App Review | 0 € | Solo Threads (non Instagram/TikTok) | Richiede review |
| **TikTok Display API** | Solo i *propri* video pubblici (`video.list`), profilo (`user.info.basic`) | App TikTok, approvazione prodotto, login dell'utente per i suoi dati | 0 € | **No** (solo i propri) | Funziona |
| **TikTok Research API (ora "Research Tools")** | Query su video pubblici, commenti, metadati (`research.data.basic`) | Ricercatore di università non profit USA/Europa, progetto approvato, comitato etico | Gratis per i ricercatori approvati | **No** per un privato | Accesso ristretto |
| **TikTok Commercial Content API** | Inserzioni pubblicitarie pubbliche (con domanda e approvazione) | Applicazione approvata; ricerca/pubblico | – | **No**: riguarda gli annunci, non i post organici dei creator | Non utile |
| **TikTok oEmbed** (`/oembed?url=`) | HTML embed, miniatura, dimensioni, provider; titolo/autore [NV] | Nessuno | 0 € | Un link per volta; niente video | Funziona |
| **TikTok Embed Player** (`/player/v1/{id}`) | Video incorporabile in una pagina | Nessuno | 0 € | Visualizzazione, non analisi | Funziona |

## Dettagli

### Meta (Instagram, Facebook, Threads)

**Business Discovery** (il percorso più utile).
- Si interroga un altro account Business/Creator con `business_discovery.username(<handle>)` dentro la chiamata del proprio account IG professionale. Si ottengono i media pubblici del profilo.
- Campi che lo snippet ufficiale indica: `caption`, `permalink`, `timestamp`, `media_type`, `like_count`, `comments_count`, `view_count`, `media_url`, `thumbnail_url` [NV sulla lista completa].
- **Limiti noti:**
  - `media_url` manca per i video con audio protetto o coperto da copyright (anche audio della libreria Instagram). Dal 30 lug 2026 manca in altri casi; per i caroselli la restrizione colpisce solo i video figli [NV sulla lista completa]. La risposta è comunque 200. Meta consiglia di trattare `media_url` come campo opzionale e ripiegare su `permalink` o `thumbnail_url`.
  - Chi pubblica può nascondere like, commenti, visualizzazioni, condivisioni: i campi non tornano.
  - Gli account con verifica dell'età non compaiono.
  - I reel con download disattivato dal titolare non restituiscono i dati di download.
  - Il controllo su download e copyright per `business_discovery{media}` risulta dal changelog del 22 giu 2026 (non dal 28 set): `id`, `permalink`, `caption` e `timestamp` tornano normali [V, snippet]. La data del 28 set 2026 e `config_issue: CAPTION_NOT_ATTACHED` non sono stati trovati [NV].
  - Limite di frequenza: 1.000 query per utente all'ora per la Discovery API, da 240 (changelog Meta, 22 giu 2026) [V, snippet]. Il "200 chiamate/ora" non ha fonte Meta: l'unico "200 ogni ora" trovato è di un connettore AWS Glue per Instagram Ads, quindi è smentito per Business Discovery. Il regime (Business Use Case o Platform rate limit) è discordante tra le fonti [NV]. L'intestazione `X-Business-Use-Case` indica il tempo di attesa stimato per le chiamate BUC. La formula "4800 × impressioni" non è verificata.
- **Cosa NON dà:** trascrizione, sottotitoli, file video stabile. Il `media_url` è un link firmato che scade in circa un giorno (la CDN non restituisce più il contenuto dopo la cancellazione o la scadenza).
- **Ci serve scaricare il video?** Il `media_url` è pensato per mostrare il contenuto nell'app, non per scaricarlo. Scaricare e analizzare il file va contro i termini di Instagram [NV sul testo dei termini]. È il punto grigio già segnalato in `../social-instagram-tiktok.md`.

**Procedura passo per passo (Business Discovery, account dedicato).**
1. Creare un account Instagram nuovo, dedicato al progetto, separato dall'account principale. Con questo profilo non si seguono né si interagisce con i trainer.
2. Passarlo ad account **Creator** o **Business** (gratuito, nelle impostazioni dell'app IG). Business Discovery lavora solo con account professionali, anche quello che interroga [NV].
3. Creare una **Pagina Facebook** gratuita e collegarla al profilo IG. Il percorso "Facebook Login" lo richiede; il percorso "Instagram Login" potrebbe non avere Business Discovery [NV].
4. Su developers.facebook.com (da una rete che lo raggiunge), creare un'app di tipo Business, aggiungere il prodotto Instagram, collegare l'account dedicato come ruolo di test/amministratore.
5. In modalità sviluppo, verificare con Graph API Explorer che `business_discovery` funzioni su un profilo pubblico di prova. Non è chiaro se in modalità sviluppo funzioni anche su profili di terzi senza App Review [NV]: è il primo test da fare. Le linee guida App Review di Meta dicono che l'accesso a dati di account non posseduti né gestiti richiede App Review e Business Verification: quindi probabilmente no [NV, inferenza].
6. Generare un token di accesso a lunga durata (circa 60 giorni, da rinnovare) [NV sulla durata attuale]. Salvarlo come segreto del Worker (mai nel repo).
7. Chiamata tipo (da confermare): `GET /{ig-user-id}?fields=business_discovery.username(<handle>){media.limit(4){caption,permalink,timestamp,media_type,media_url,like_count,comments_count,view_count}}`.
8. Se servono più di pochi profili o più volte al giorno, controllare il limite di frequenza nelle intestazioni.

**Costo:** 0 € per le API. Il tempo è la parte costosa: il token va rinnovato e l'app può richiedere revisione se si chiedono più permessi.

**oEmbed Instagram (senza token).**
- Dal 2026 è chiamabile senza token: il changelog di Instagram riporta 15 maggio 2026, il post del blog di Meta del 15 giugno 2026 [le date non coincidono]. Il post dice anche che Meta oEmbed non richiede più App Review per incorporare contenuti pubblici. Le approvazioni esistenti restano valide, e il token dà limiti di frequenza più alti.
- Parametro: `url`. Endpoint Graph: `GET https://graph.facebook.com/v25.0/instagram_oembed?url=...` [V, esempio nel blog Meta; snippet]. Nel 2025 Meta ha tolto `thumbnail_url`, `thumbnail_width`, `thumbnail_height` e `author_name` da `/instagram_oembed` [NV, snippet del post 8 apr 2025, non letto]. Nessuna fonte cita `title`. Quindi la didascalia probabilmente NON arriva da oEmbed: il dato precedente è smentito [NV], da confermare con una risposta reale.
- Solo contenuti pubblici. Serve un link per volta: non elenca i post di un profilo.
- Per un privato è la via più semplice per "dammi la didascalia di questo reel" senza account dedicato, ma non va usata in massa senza un limite di frequenza.

**Hashtag Search.** Richiede App Review con la funzione *Public Content Access* e `instagram_basic`. Limite: 30 hashtag uniche per 7 giorni. Gli usi dichiarati sono campagne, sentiment di un brand e concorsi; un coach che cerca "allenamento gambe" dovrà descrivere lo scopo in modo coerente. Non dà il video, ma permalink e didascalia. Utile per scoprire nuovi trainer, non per monitorare quelli già scelti.

**Content Publishing.** Serve a pubblicare sul proprio account. Non ci serve.

**Instagram Basic Display API.** Dismessa il 4 dicembre 2024. Non deve comparire in nessun piano. Il successore è l'API with Instagram Login, che riguarda gli account propri e non la lettura di terzi [NV].

**Meta Content Library / API.** Richiede affiliazione a un'università o a un ente di ricerca no profit. Accesso tramite Research Tools Manager; revisione da parte di CASD; ambienti Meta Secure Research Environment o SOMAR. Nessun costo. Per Instagram copre post di account Business/Creator e di profili personali verificati o con 100+ follower [fonti discordanti]. Non è accessibile a un privato. Dato che è ricerca accademica, non fa al caso nostro.

**Threads.** Ricerca per parola chiave: `GET /keyword_search?q=…`, con permesso `threads_keyword_search`. Senza review cerca solo nei propri post. Con review cerca nei post pubblici. Limiti di pubblicazione: 250 post API e 1.000 risposte API per 24 ore (scorrevoli). Il quota dei post si legge con `threads_publishing_limit`. Non è una fonte per i reel di Instagram o TikTok; può diventare utile per i trainer che pubblicano anche su Threads [NV sulla copertura dell'API di lettura profili].

### TikTok

**Display API.** Permette di leggere solo i propri video pubblici (scope `video.list`) e il profilo (`user.info.basic`). Richiede l'accesso di login dell'utente per i suoi dati. Endpoint: `/v2/user/info/`, `/v2/video/list/`, `/v2/video/query/`. Il limite è di 600 richieste per endpoint, con finestra [NV]. Non serve per i trainer, a meno che non siano loro a dare il consenso.

**Research API ("Research Tools").** Riservata a ricercatori di università non profit in USA ed Europa. Richiede progetto approvato, sicurezza dei dati, approvazione etica e il Terms of Service dei Research Tools. Un privato non può farne parte. Quota maggiore su richiesta a Research-API@tiktok.com. La query video (`POST /v2/research/video/query/`, scope `research.data.basic`) restituisce campi come `video_description`, `create_time`, visualizzazioni, commenti, `favorites_count` (dal 21 mag 2026). I sottotitoli non risultano dagli snippet [NV]. I dati sono archiviati, non in tempo reale.

**Commercial Content API.** Dà accesso alle inserzioni pubbliche con approvazione. Non riguarda i reel organici dei creator. Un'altra fonte dice che i commercianti, i creator e gli inserzionisti non sono ammessi [NV]. Non utile.

**Commercial Content Disclosure (utile come segnale).** Il post con contenuto commerciale ha l'etichetta "Contenuto commerciale" o "Partnership a pagamento". Un post non dichiarato può essere escluso dal feed For You. Il filtro può servire per separare i consigli sponsorizzati da quelli neutrali. Le fonti sono in parte contraddittorie sulla norma USA di riferimento (FTC Endorsement Guides, secondo la versione inglese) [NV].

**oEmbed TikTok.** `GET https://www.tiktok.com/oembed?url=<link video>`, nessuna autenticazione. Restituisce `html` (embed), `thumbnail_url`, dimensioni, `provider_name: TikTok`, `embed_type: video`. Titolo e autore (`title`, `author_name`, `author_url`) non si vedono negli snippet e vanno verificati su una risposta vera [NV]. Un link per volta.

**Embed Player.** `https://www.tiktok.com/player/v1/{post_id}` (l'ID si ricava dall'URL). Per mostrare il video in una pagina, non per analizzarlo.

### Procedura per un privato sulle API TikTok
- Non esiste una procedura ufficiale per leggere i video organici di un creator di terzi senza essere un ricercatore accreditato. Le sole mosse lecite sono oEmbed per singoli link e l'embed per mostrare il video. Il profilo dedicato non cambia nulla qui: TikTok non offre un'API per elencare i post di un account altrui a un privato.

## Novità e tendenze (2025-2026)

| Data | Cambiamento | Fonte / stato |
|---|---|---|
| 4 dic 2024 | Instagram Basic Display API spenta; le richieste danno errore | Changelog Instagram; annuncio 4 set 2024 |
| 2025 (scadenza 20 mag 2025) | Graph API v22: oggetti `Instagram User/Media/Carousel/Comment` sostituiti da `IG User/IG Media/IG Comment` | Changelog; scadenza estesa, nessun altro rinvio |
| 6 feb 2026 | Parametro `enable_fb_login` in OAuth di Instagram; raccomandato `force_reauth` nel flusso Business Login | Changelog Instagram |
| 13 mar 2026 | Aggiornamento della documentazione Business Login | Documentazione [NV] |
| 30 apr 2026 | Documentazione Meta Content Library aggiornata | Pagina transparency.meta.com |
| 15 mag 2026 (changelog) / 15 giu 2026 (blog) | oEmbed Meta senza token; App Review non più richiesta per incorporare contenuti pubblici | Date discordanti; verificare |
| 21 mag 2026 | TikTok Research: Query Videos restituisce `favorites_count` | Changelog TikTok |
| 1 giu 2026 | Instagram Audio API per app con Facebook Login | Changelog Instagram [NV] |
| feb 2026 | TikTok: Query User Info con `author_profile_URL` | Changelog TikTok |
| 4 ago 2026 | Pagina "About" dei Research Tools TikTok aggiornata (solo accademici non profit) | Pagina TikTok |
| 12 ago 2026 | Documentazione Business Discovery aggiornata; limite di frequenza per l'API Discovery a 1.000 query per utente/ora [NV] | Changelog e snippet |
| 19 ago 2026 | Aggiornamento della documentazione TikTok Research (Query Videos) | Changelog TikTok |
| 22 giu 2026 | Accetta/rifiuta inviti di collaborazione nell'API IG (Facebook Login) | Changelog Instagram [NV] |
| 30 lug 2026 | `media_url` omesso in più casi (audio protetto, segnalazioni copyright) | Changelog Instagram |
| 28 set 2026 | Business Discovery: media con protezioni di download e copyright; `CAPTION_NOT_ATTACHED` | Changelog Instagram |
| – | Threads: ricerca per parola chiave con App Review; limite di 250 post API/24 ore | Documentazione Threads [NV su dettagli] |

**Tendenza:** Meta apre di più i metadati (oEmbed senza token) e chiude di più i media (`media_url` condizionato, copyright, download). TikTok restringe ai ricercatori. Nessuna delle due apre una lettura di video per privati.

## Cosa consiglio
1. **Ora, gratis, lecito: Business Discovery con account dedicato.** Fornisce la lista dei reel recenti, le didascalie (spesso con esercizi e protocolli in forma scritta), i conteggi e, dove c'è, l'URL video. Procedura sopra. Primo test: un profilo di prova e una chiamata con Graph API Explorer.
2. **Usare oEmbed per i link che arrivano a mano** (condivisione da iPhone): metadati gratis, nessun token. Verificare su una risposta vera se contiene `title` o didascalia.
3. **Non scaricare il video con questo percorso senza un'analisi legale.** Per l'analisi del video (trascrizione o Gemini) restare sul fornitore a pagamento già previsto (Apify), con il rischio ToS segnalato, oppure usare sottotitoli o didascalie come fonte primaria, che evitano il download.
4. **TikTok: nessuna API ufficiale utile.** Usare oEmbed per i singoli link e il fornitore esterno per il resto. Non chiedere la Research API: i requisiti non si applicano a un privato.
5. **Scartare:** Basic Display API (spenta), Content Library (solo accademici), Research API e Commercial Content API (non adatte).
6. **Prossimi passi di verifica (da fare da una rete che raggiunge Meta e TikTok):**
   - leggere la pagina ufficiale Business Discovery e il changelog Instagram (per i campi esatti e le restrizioni in modalità sviluppo);
   - verificare la durata del token e il limite di frequenza Business Use Case;
   - testare oEmbed TikTok e Instagram su un link reale per vedere se restituiscono titolo e autore;
   - controllare se il percorso "Instagram Login" ha Business Discovery.
7. **Annotare i costi** in `docs/knowledge/costi.md`: le API Meta e TikTok qui descritte costano 0 €; il costo vero è il fornitore esterno per i video.

## Domande aperte
- Business Discovery funziona in modalità sviluppo su account di terzi, senza App Review? [NV]
- oEmbed Instagram restituisce la didascalia nel campo `title` o solo `html`? [NV]
- Il rischio ban di un account dedicato usato solo per leggere è basso? Non è verificato.
- Quanti profili si possono interrogare con il limite Business Use Case? [NV]
- Il termine "scaricare" nei termini Instagram vieta anche il download del `media_url` a scopo di analisi privata? [NV]

## Fonti
- Instagram Platform – IG Media: https://developers.facebook.com/documentation/instagram-platform/reference/instagram-media (riferimento, da snippet)
- Instagram Platform – Business Discovery: https://developers.facebook.com/documentation/instagram-platform/instagram-api-with-facebook-login/business-discovery (da snippet)
- Changelog Instagram Platform: https://developers.facebook.com/documentation/instagram-platform/changelog (da snippet)
- Embed an Instagram Post / oEmbed: https://developers.facebook.com/docs/instagram-platform/oembed (da snippet)
- Blog Meta, "Tokenless access to Meta oEmbed APIs" (15 giu 2026): https://developers.facebook.com/blog/post/2026/06/15/tokenless-access-to-meta-oembed-apis/
- Hashtag Search: https://developers.facebook.com/documentation/instagram-platform/instagram-api-with-facebook-login/hashtag-search (da snippet)
- Instagram Public Content Access: https://developers.facebook.com/docs/features-reference/instagram-public-content-access (da snippet)
- App Review per Instagram API: https://developers.facebook.com/docs/instagram-platform/app-review (da snippet)
- Rate Limits Graph API: https://developers.facebook.com/docs/graph-api/overview/rate-limiting/ (da snippet)
- Threads – Keyword search: https://developers.facebook.com/documentation/threads/keyword-search (da snippet)
- Threads – Posts (limiti di pubblicazione): https://developers.facebook.com/documentation/threads/posts (da snippet)
- Basic Display API, aggiornamento del 4 set 2024: https://developers.facebook.com/blog/post/2024/09/04/update-on-instagram-basic-display-api
- Meta Content Library and API: https://transparency.meta.com/researchtools/meta-content-library
- Research Tools TikTok (pagina prodotto): https://developers.tiktok.com/products/research-api (da snippet, non letta)
- TikTok Research API FAQ: https://developers.tiktok.com/docs/en/research-api-faq (da snippet)
- TikTok Research API – Query Videos: https://developers.tiktok.com/docs/en/research-api-specs-query-videos (da snippet)
- TikTok Commercial Content API: https://developers.tiktok.com/products/commercial-content-api (da snippet, non letta)
- TikTok Embed videos: https://developers.tiktok.com/docs/en/embed-videos (da snippet)
- TikTok Display API overview: https://developers.tiktok.com/docs/en/display-api-overview (da snippet)
- Changelog TikTok (ultimo agg. 19 ago 2026): https://developers.tiktok.com/docs/en/changelog (da snippet)
- Commercial Content Disclosure (ads.tiktok.com): https://ads.tiktok.com/resources/help/article/about-the-commercial-content-disclosure-setting-for-advertisers (da snippet)
- Ricerca precedente: /home/user/fitness-coach/docs/knowledge/social-instagram-tiktok.md
