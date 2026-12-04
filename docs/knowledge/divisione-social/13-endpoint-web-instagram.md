# Endpoint web pubblici di Instagram senza login – ricerca del 2026-12-04

Tema: quali endpoint web di Instagram rispondono senza login (video, didascalia, durata, ultimi post), da quale IP funzionano, quali limiti hanno, e se si possono chiamare da un Cloudflare Worker.
Metodo: codice sorgente letto direttamente su GitHub (yt-dlp, instaloader, gallery-dl) tramite fetch della pagina raw, più issue GitHub e qualche snippet di ricerca. Il budget di ricerca web di questa sessione è finito a metà, quindi alcune domande restano [NV]. Nessun test pratico: questo ambiente non ha accesso a instagram.com e non è un IP residenziale.

## Sintesi
1. **Gli endpoint "pubblici" sono quasi tutti non documentati e cambiano.** Il codice di yt-dlp e instaloader usa `www.instagram.com/api/graphql` (con `doc_id`), `/p/{shortcode}` (HTML con JSON incorporato) e `/api/v1/media/{pk}/info/`. Per Instagram non esiste un'API pubblica per leggere un reel altrui senza login.
2. **`?__a=1` non compare più nel codice dei tre progetti verificati.** Le segnalazioni che lo danno morto o dietro login sono vecchie (2018 e seguenti). `web_profile_info` esiste ancora nel codice di instaloader, ma una sua issue (PR #2533) descrive risposte 401 "Please wait a few minutes" anche in anonimo [V codice, NV stato a dicembre 2026].
3. **Anonimo funziona solo a tratti e con limiti stretti.** Instaloader documenta che IP "promiscui" (cloud, VPN, proxy pubblici) ricevono limiti anonimi molto più stretti [V, pagina di documentazione letta tramite fetch]. Le storie e i profili con cookie richiedono sempre login.
4. **Didascalie e sottotitoli automatici dei reel: nessun campo pubblico trovato.** I sottotitoli generati da Instagram esistono solo nell'app, non sono esposti via API, e Instagram non accetta file di sottotitoli caricati (fonte RNIB). Per il nostro coach la trascrizione va fatta con Gemini sul video [V per la conclusione, NV per il dettaglio tecnico].
5. **Cloudflare Worker: non verificato.** Un Worker può fare `fetch` verso questi endpoint (il Worker è JavaScript, non Python). Ma gli IP Cloudflare sono di datacenter, quindi il rischio di 401/429 o redirect al login è alto. Nessuna prova trovata in questa sessione. Va testato.
6. **Rischio legale: medio.** I termini d'uso di Meta vietano lo scraping non autorizzato [NV: la ricerca sui termini non è stata completata]. Usare dati pubblici a bassa frequenza, senza login e senza conservare i contenuti, riduce il rischio ma non lo elimina.

## Strumenti/fonti

| Endpoint | Cosa restituisce (dove si usa) | Anonimo? | Header richiesti | Da IP datacenter? | Stato a dicembre 2026 | Chi lo usa nel codice |
|---|---|---|---|---|---|---|
| `https://www.instagram.com/api/graphql` + `doc_id` | Post singolo: video_versions (URL), didascalia, durata, utente, conteggi (`data.xig_polaris_media`). yt-dlp usa `doc_id` 27130156389949648 (`PolarisLoggedOutDesktopWWWPostRootContentQuery`) | **Sì** in yt-dlp, dopo fetch della home per `csrftoken` e `lsd`. Senza impersonation viene saltato | `x-ig-app-id: 936619743392459`, `x-csrftoken`, `x-fb-lsd`, `x-instagram-ajax` (valore variabile), `Referer` | [NV] Sospetto di blocco, nessuna prova | **Parziale** (doc_id nel codice di yt-dlp: ultimo commit del file visibile 21 lug 2026, non verificato se il valore è cambiato; dipende dall'impersonation) | yt-dlp (`extractor/instagram.py`, verificato via fetch) |
| `https://www.instagram.com/graphql/query/` + `query_hash` | Timeline utente e media hashtag (`edges[].node`) | Parziale | `X-Instagram-GIS` | [NV] | **Morto per il profilo**: in yt-dlp `InstagramUserIE` è disabilitato (`_WORKING = False`) | yt-dlp (disabilitato), instaloader, gallery-dl |
| `https://www.instagram.com/p/{shortcode}/` (HTML) | JSON nei tag `data-sjs` con video, didascalia, utente | **Sì** (fallback anonimo) | User-Agent di browser | [NV] | Funziona in anonimo, con rate limit: un redirect a login genera `LoginRequiredException` | instaloader (fallback), yt-dlp |
| `https://i.instagram.com/api/v1/users/web_profile_info/?username=` | Profilo: bio, id, ultimi post (il codice usa `www.instagram.com/api/v1/...`, non `i.`) | Dichiarato anonimo da fonti terze (ScrapFly, DEV 2026). Issue PR #2533 instaloader: 401 "wait a few minutes" anche in anonimo, merge a novembre 2025, poi "stopped working" nei commenti | `x-ig-app-id: 936619743392459` | [NV] | **Incerto, fragile** | instaloader (`api/v1/users/web_profile_info/`); non usato da yt-dlp; usato da vendor e Apify |
| `https://www.instagram.com/api/v1/media/{pk}/info/` | Video versions, manifest DASH, didascalia, durata, utente. Con `pk` numerico, non shortcode | **No** nel codice di instaloader: il percorso è loggato e usa il cookie jar | `x-ig-app-id`, `x-csrftoken`, `x-ig-www-claim` | [NV] | Richiede cookie nel codice; anonimo [NV] | instaloader (percorso loggato); yt-dlp (`{API}/media/{pk}/info/`) |
| `https://www.instagram.com/api/v1/feed/user/{user_id}/` | Ultimi post di un profilo | **Probabilmente no** [NV], non verificato | `x-ig-app-id`, `x-csrftoken` | [NV] | [NV] | instaloader (REST) |
| `https://www.instagram.com/api/v1/clips/user/` (POST) | Reel di un profilo | No [NV] | Come sopra | [NV] | [NV] | instaloader (REST) |
| `https://www.instagram.com/?__a=1&__d=dis` | Nessuna occorrenza nel codice di yt-dlp, instaloader, gallery-dl. Segnalazioni 2018 (cookie necessari) | Segnalato con cookie | — | — | **Morto/non verificato** | Nessuno dei tre |
| `https://www.instagram.com/reel/{id}/embed/captioned/` | Pagina di embed con video e didascalia (la fonte è un vendor Apify, non verificata) | Sì [NV] | User-Agent di browser | [NV] | [NV] | Vendor Apify (fonte secondaria) |
| `og:video` nella pagina del reel | Nessuna prova trovata | [NV] | — | — | [NV] | Nessuno dei tre progetti verificati |
| Didascalia automatica / sottotitoli | Nessun campo pubblico trovato. Solo in-app (help Instagram, RNIB) | — | — | — | Non esposto | — |
| `https://www.instagram.com/api/v1/tags/{tag}/sections/` (POST) | Feed hashtag | No [NV] | Come sopra | [NV] | [NV] | instaloader |

Tutti gli header di riferimento (valori verificati nel codice):
- `X-IG-App-ID: 936619743392459` (web, default di yt-dlp, instaloader, gallery-dl). Per iPhone: `124024574287414`.
- `X-ASBD-ID: 129477` (REST) o `198387` (GraphQL): valori usati da instaloader.
- `X-Instagram-AJAX: 1006267176` (GraphQL, instaloader).
- `User-Agent`: un User-Agent di browser desktop. yt-dlp avvisa che con User-Agent non-Chrome la qualità video scende.

## Dettagli

### yt-dlp (`yt_dlp/extractor/instagram.py`, letto dal ramo master via raw)
- Endpoint: `https://www.instagram.com/api/graphql` per i post anonimi, con `doc_id` 27130156389949648. Il codice dice che la richiesta anonima "needs impersonation or it is skipped": senza `--impersonate` viene saltata.
- Endpoint loggati: `{API}/media/{pk}/info/` e storie tramite `/api/v1/feed/reels_media/`, che richiedono cookie (altrimenti `AuthRequired`).
- App ID: `936619743392459` (web, default), `124024574287414` (ios). Un argomento `app_id` può sovrascriverlo.
- Nessun `web_profile_info`, nessun `__a=1`.
- Cookie: se la risposta del media info reindirizza al login, il codice avvisa che i cookie non sono più validi, cancella `sessionid` e torna in anonimo.
- Nota: il file è stato letto da una snapshot del ramo master; la data del commit non è stata verificata [NV]. Verificare con `git log -- yt_dlp/extractor/instagram.py`.

### instaloader (`instaloader/instaloadercontext.py`, letto via raw)
- Endpoint REST con prefisso `https://www.instagram.com/api`: `/v1/media/{id}/info/`, `/v1/users/web_profile_info/?username=`, `/v1/feed/user/{id}/`, `/v1/clips/user/`, `/v1/feed/reels_media/`, eccetera.
- Endpoint GraphQL: `https://www.instagram.com/api/graphql` (web) e `https://www.instagram.com/graphql/query`.
- Un solo `doc_id` letterale nel codice: `27937681195819736`, usato in `test_login()` per la query del profilo. Non ci sono `query_hash` fissi: li passa il chiamante.
- Rate controller: finestra di 660 s, 75 richieste per tipo "other" e 200 per gli altri; finestra GraphQL di 600 s con massimo 275; finestra iPhone di 1800 s. Ritardo casuale esponenziale fino a 15 s per richiesta. Su 429 aspetta la fine della finestra (non è backoff esponenziale). [V codice]
- Errori 400 `feedback_required`, `checkpoint_required`, `challenge_required` interrompono subito il download.
- Documentazione (pagina troubleshooting, letta tramite fetch del file .rst): "promiscuous IP addresses" come cloud, VPN e proxy pubblici hanno limiti anonimi molto più stretti. Le richieste loggate "do not seem to be affected in the same way" [V documentazione, ma la frase dice anche che il comportamento cambia tra versioni].
- Issue PR #2533 "Fix anonymous fetch of users and posts" (aperta 13 mar 2025, merge 8 nov 2025 su `upcoming/v4.15`): anonimo su `api/v1/users/web_profile_info/` e `graphql/query` dava 401 "Please wait a few minutes before you try again". Alcuni utenti riportano 401 anche loggati. Commenti successivi: il fix ha smesso di funzionare [V dalla pagina della PR, NV per la data dell'ultimo commento]. Nota: uno snippet di ricerca la dava ancora come aperta: la pagina della PR è più affidabile.

### gallery-dl (`gallery_dl/extractor/instagram.py`, letto via raw)
- Endpoint: `https://www.instagram.com/api/graphql` e `/graphql/query`, REST `/api/v1/...`, e `https://i.instagram.com/{path}` per il percorso iPhone.
- Il `doc_id` `27937681195819736` è usato in `test_login()` per la query del profilo.
- `query_hash` (GraphQL legacy): highlights, media singolo `9f8827793ef34641b2fb195d4d41151c`, hashtag, clip utente, feed utente, post taggati.
- Anonimo: profilo (search, web scrape, `web_profile_info`) funziona "with limits" secondo il codice. Storie e highlights richiedono cookie (`AuthRequired`). Login username/password disabilitato: "Use browser cookies instead".
- Intervallo tra richieste: `request_interval = (6.0, 12.0)` secondi.
- Cookie via `extractor.instagram.cookies` (file Netscape o nome del browser).

### web_profile_info
- Fonti terze (ScrapFly, DEV Community 2026, Apify actor) lo descrivono come anonimo con il solo header `x-ig-app-id`. È la fonte di maggior rilievo per "profilo + ultimi post" senza login, ma nessuna fonte confermata a dicembre 2026.
- Il codice di instaloader lo chiama, ma la sua PR #2533 mostra 401 anonimi. Quindi il rischio di "funziona una volta e poi no" è alto.
- Non usato da yt-dlp né da gallery-dl per il singolo reel.

### Reel HTML e og:video
- Nessuna prova che `og:video` sia presente nelle pagine di reel anonime. Gli Apify actor elencano `og:title`, `og:description`, `og:image`, `og:url`, non `og:video` [NV].
- Il metodo di instaloader per post singoli è `/p/{shortcode}` con JSON in `data-sjs`. Questo è il metodo più solido tra quelli verificati, perché è quello che usano due progetti.

### Didascalie e sottotitoli
- Nessun campo `caption_url`, `subtitles` o simile nei tre progetti verificati. La didascalia testuale (`caption`) esiste nel JSON del post.
- Instagram genera sottotitoli in-app (help Instagram, RNIB): non esposti via API. Non esiste upload di file SRT/VTT nativo (RNIB).
- Strada pratica per il progetto: scaricare il video e farlo trascrivere da Gemini sul Worker, come già previsto.

### Cloudflare Worker
- Il Worker può chiamare `fetch` su `www.instagram.com` e `i.instagram.com`. Il Worker non può eseguire yt-dlp né instaloader (Python), ma può riprodurre le richieste HTTP (JavaScript).
- Rischio: gli IP Cloudflare sono di datacenter. La documentazione instaloader descrive i cloud come IP "promiscui" con limiti anonimi più stretti [V].
- Prove specifiche su Cloudflare Workers: nessuna trovata. Una ricerca su questo punto è rimasta senza risultati per il limite di budget [NV].
- Il rischio più probabile non è il login-redirect, ma un 401/429 "wait a few minutes" come nella PR #2533 [V come ipotesi, NV come fatto].

### Doc_id: quanto cambiano
- Il `doc_id` è un identificativo interno di una query GraphQL. Cambia quando Instagram cambia query. Nessuna fonte ufficiale.
- Un vendor (fonte terza, NV) scrive che uno scraper basato su `doc_id` si rompe ogni 2–4 settimane. Non è verificato.
- Dai tre progetti: yt-dlp e gallery-dl hanno doc_id diversi per query diverse, a conferma che non sono universali.
- Come si trova il doc_id corrente: non verificato in questa sessione. Di solito si legge il bundle JavaScript della home o di una pagina di post e si cerca il nome dell'operazione (es. `PolarisPostActionLoadPostQueryQuery`). Ricerca fallita per il budget [NV].

### `?__a=1`, `api/v1/media/{id}/info/`, `feed/user`
- `__a=1`: nessuna traccia nei tre progetti verificati. Segnalazioni vecchie (2018) dicono che richiede cookie validi, con redirect 302 al login per IP diverso da quello dell'account [V fonte di forum, dato vecchio].
- `media/{pk}/info/`: richiede il `pk` numerico, non lo shortcode. Usa il cookie jar in instaloader. Nessuna prova di funzionamento anonimo.
- `feed/user/{id}/`: usato da instaloader, nessuna prova di anonimo [NV].

### Rischio legale e tecnico
- Tecnico: cambi frequenti di endpoint, doc_id e risposte 401/429. Il rischio di blocco dell'IP è alto da datacenter, medio da casa con poche richieste. Login: rischio ban dell'account.
- Legale: i termini di Meta vietano lo scraping non autorizzato [NV, non letti in questa sessione]. Per il progetto: dati pubblici, nessun login, nessuna conservazione integrale dei contenuti, nessuna ripubblicazione. Le regole del repo (niente trascrizioni integrali di contenuti protetti) restano valide.
- Dati personali: i profili contengono nomi e biografie. Il repo è pubblico, quindi non si committano risposte reali.

## Novità e tendenze
- Instagram ha ridotto gli endpoint anonimi negli ultimi anni: `__a=1` è sparito e `web_profile_info` dà 401 in alcuni casi [V issue, NV 2026].
- Il codice di yt-dlp ha un approccio "impersonation" (curl_cffi) per i post anonimi: senza di esso la richiesta viene saltata. Questo spiega perché l'impersonation conta anche per Instagram.
- Le API ufficiali Meta sono cambiate: oEmbed senza token dal 15 maggio 2026 (changelog Meta, fonte ricerca, [NV] sul dettaglio). Non copre i reel di terzi per contenuto.

## Cosa consiglio
1. **Non usare `?__a=1`.** Non è nel codice dei progetti verificati, quindi non è una base affidabile.
2. **Per il download del reel, la strada più solida resta yt-dlp** (già in `02-open-source.md`), eseguito da PC di casa con `--impersonate chrome`, senza login. Il fallback è il `/p/{shortcode}` HTML di instaloader, anonimo.
3. **Per il profilo con ultimi post**, provare `web_profile_info` da casa. Se dà 401, usare Apify (vedi `03-api-commerciali.md`) come fonte principale, come già previsto in `02-open-source.md`.
4. **Non portare la logica nel Worker per Instagram** finché non c'è un test positivo da un IP di casa e da un IP Cloudflare. Il Worker può fare l'analisi con Gemini, non il download.
5. **Non usare account reali né cookie.** Le storie richiedono cookie: vanno escluse.
6. **Costo**: 0 € per questi endpoint. Il costo sta nell'IP (VPS) o nell'Apify, già annotato in `docs/knowledge/costi.md` se usato.

### Test pratici da IP residenziale (PC di casa), con URL e header
Sostituire `<SHORTCODE>` con un reel pubblico di un creator della lista, e `<CREATOR>` con il suo username pubblico. Non committare le risposte.

1. **Profilo, anonimo:**
   `curl -s -o /dev/null -w "%{http_code}\n" -H "x-ig-app-id: 936619743392459" -H "User-Agent: Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36" "https://i.instagram.com/api/v1/users/web_profile_info/?username=<CREATOR>"`
   Atteso: 200 con JSON, oppure 401/429/redirect. Annotare il codice e il tempo.
2. **Stesso test con `www.instagram.com`:** cambiare l'host in `https://www.instagram.com/api/v1/users/web_profile_info/?username=<CREATOR>`.
3. **`?__a=1&__d=dis`:** `curl -s -I -H "User-Agent: Mozilla/5.0 ..." "https://www.instagram.com/<CREATOR>/?__a=1&__d=dis"`. Annotare se c'è redirect (`Location`) al login.
4. **Post HTML:** `curl -s -H "User-Agent: Mozilla/5.0 ..." "https://www.instagram.com/p/<SHORTCODE>/" -o post.html`, poi `grep -o 'video_url' post.html | head -1` e `grep -o 'og:video' post.html | head -1`. Il file `post.html` va in una cartella di prova fuori dal repo.
5. **Embed:** `curl -s -o /dev/null -w "%{http_code}\n" -H "User-Agent: Mozilla/5.0 ..." "https://www.instagram.com/reel/<SHORTCODE>/embed/captioned/"`.
6. **GraphQL post (doc_id di yt-dlp):** prima `curl -s -c jar.txt -H "User-Agent: Mozilla/5.0 ..." https://www.instagram.com/ -o home.html` per il cookie `csrftoken`. Poi:
   `curl -s -b jar.txt -H "x-ig-app-id: 936619743392459" -H "x-csrftoken: <CSRF>" -H "Referer: https://www.instagram.com/" -H "User-Agent: Mozilla/5.0 ..." -X POST "https://www.instagram.com/api/graphql" --data-urlencode "doc_id=27130156389949648" --data-urlencode 'variables={"shortcode":"<SHORTCODE>"}'`
   Il valore `<CSRF>` è il cookie `csrftoken` in `jar.txt`. Annotare la risposta: la chiave `xig_polaris_media` o un errore.
7. **Media info con pk:** `curl -s -H "x-ig-app-id: 936619743392459" -H "User-Agent: Mozilla/5.0 ..." "https://www.instagram.com/api/v1/media/<PK>/info/"`. Il `pk` si ricava dalla risposta del punto 4 o da yt-dlp.
8. **yt-dlp anonimo, senza e con impersonation:**
   `yt-dlp --simulate --print "%(id)s %(duration)s" "https://www.instagram.com/reel/<SHORTCODE>/"`
   `yt-dlp --impersonate chrome --simulate --print "%(id)s %(duration)s" "https://www.instagram.com/reel/<SHORTCODE>/"`
   Annotare quale dei due funziona e il codice di errore.
9. **instaloader anonimo, un post:** `instaloader --count=1 --no-pictures --no-video-thumbnails --dirname-pattern=<CARTELLA_PROVA>/{profile} <CREATOR>`. Non usare `--login`. Annotare exit code e se compare "wait a few minutes" o "401" o "429".
10. **Cloudflare Worker (test da fare dopo):** un Worker di prova che fa `fetch` ai punti 1 e 6 e restituisce status e header. Da fare solo con approvazione dell'utente, senza salvare cookie.

Per ogni test annotare: data, IP (casa o Cloudflare, senza indirizzo), codice HTTP, presenza di `Location`, tempo, esito. Niente dati personali nel repo.

## Fonti
- https://raw.githubusercontent.com/yt-dlp/yt-dlp/master/yt_dlp/extractor/instagram.py (letto via fetch; snapshot non datata)
- https://raw.githubusercontent.com/instaloader/instaloader/master/instaloader/instaloadercontext.py (letto via fetch)
- https://raw.githubusercontent.com/mikf/gallery-dl/master/gallery_dl/extractor/instagram.py (letto via fetch)
- https://raw.githubusercontent.com/instaloader/instaloader/master/docs/troubleshooting.rst (letto via fetch; la versione HTML instaloader.github.io non risolve da questo ambiente)
- https://github.com/instaloader/instaloader/issues/2533 (PR "Fix anonymous fetch of users and posts", letta via fetch)
- https://github.com/yt-dlp/yt-dlp/issues?q=is%3Aissue+instagram+doc_id (ricerca in fetch: solo #11151, chiusa 7 ott 2024)
- https://scrapfly.io/blog/how-to-scrape-instagram (snippet di ricerca, fonte terza, indizio)
- https://dev.to/vhub_systems_ed5641f65d59/how-to-scrape-instagram-profile-data-without-the-graph-api-in-2026-2jch (snippet di ricerca, fonte terza, indizio)
- https://auth0.com/docs/troubleshoot/product-lifecycle/past-migrations/instagram-connection-deprecation (snippet, deprecazione Instagram Basic Display, non diretta)
- https://developers.facebook.com/documentation/instagram-platform/changelog.md (snippet: oEmbed senza token dal 15 mag 2026, [NV] sul dettaglio)
- https://www.kapwing.com/resources/a-complete-guide-to-instagram-subtitles/ e https://developer.rnid.org.uk/information-and-support/technology-and-products/social-media-captions/instagram/ (snippet: sottotitoli solo in-app, no upload SRT)
- Vendor Apify (fonte secondaria, [NV]): https://apify.com/themineworks/instagram-reel-scraper.md (endpoint embed, no cookie)
- Non verificati per limite di ricerca: termini d'uso Meta, prove su Cloudflare Workers, doc_id rotation, ulteriori issue yt-dlp 2026.

## Verifica ondata 2-bis (2026-12-04)

Metodo: WebFetch su commit e issue GitHub. Nessun test da IP di casa o datacenter, nessuna prova su Cloudflare Workers.

| Punto | Esito | Fonte | Nota |
|---|---|---|---|
| `doc_id` 27130156389949648 in yt-dlp: ancora valido? | NV | https://raw.githubusercontent.com/yt-dlp/yt-dlp/master/yt_dlp/extractor/instagram.py | Il valore è nel codice letto. Ultimo commit del file visibile: 21 lug 2026 ("Fix logged-in extraction"). Non verificato se il valore è cambiato in quei commit |
| Cronologia commit di yt-dlp (`instagram.py`) nel 2026 | Confermata | https://github.com/yt-dlp/yt-dlp/commits/master/yt_dlp/extractor/instagram.py | 28 giu "Rework extractor" (#17075); 1 lug "Add fallback for when impersonation is unavailable" (#17113); 3 lug "Detect when cookies are invalidated" (#17126) e "Avoid unnecessary API call" (#17127); 21 lug "Fix logged-in extraction" (#17278). Nessun commit successivo nella pagina |
| Cronologia commit di instaloader (contesto GraphQL) | Confermata | https://github.com/instaloader/instaloader/commits/master/instaloader/instaloadercontext.py | 21 ott 2026 "Query logged-in profile posts through the web app's api/graphql endpoint"; 23 ott "Allow api/graphql queries when not logged in"; 29 nov "Check login and get own profile with the profile query". Nessun messaggio 2026 cita `doc_id`. Ultimo "Use new doc_id based query" del 10 ago 2024 |
| Frequenza di cambio del `doc_id` nel 2026 | Non trovata | — | Con i dati letti non si può dire quanto spesso cambi. Stima utile: almeno un anno senza cambi visibili in instaloader, ma non è prova |
| Cobalt, carosello IG e API mobile | Indizio negativo | https://github.com/imputnet/cobalt/issues/1587 | 23 ago 2026, self-hosted, aperta, nessun maintainer. L'autore dice che l'API mobile IG risponde 403 `login_required` senza login e che il fallback embed sembra rotto. Non è prova definitiva, ma è coerente con la sezione Sintesi 1 |
| yt-dlp: issue IG su login e HTML invece di JSON | Confermata | https://github.com/yt-dlp/yt-dlp/issues?q=is%3Aissue+instagram+sort%3Acreated-desc | #17959 (reel con login restituisce HTML invece di JSON), chiusa il 2 nov 2026. Nessuna issue IG nov–dic su 429, 403 o datacenter nella prima pagina |
| instaloader #2816 (2 dic, "cookie, non funziona più") | Non riletta | — | Citata nella versione precedente; non riverificata in questa passata |
| Endpoint anonimi (`web_profile_info`, `media/{pk}/info`, `feed/user`) | NV | — | Non riverificati. Nessun cambiamento di codice trovato per `web_profile_info` nei commit 2026 letti |
| Cloudflare Worker e IP datacenter | NV | — | Nessuna prova trovata in questa passata |

**Domande aperte rimaste**: (1) il `doc_id` attuale è ancora `27130156389949648`? (serve confronto diff); (2) un IP di casa riceve 200 su `/p/{shortcode}`? (test pratico); (3) il fallimento di cobalt è reale per tutti i post o solo per i caroselli?
