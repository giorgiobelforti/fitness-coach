# Open source per scaricare e leggere Instagram e TikTok – ricerca del 2026-12-04

Tema: strumenti open source (libreria, CLI o self-hosted) per ottenere video, sottotitoli e metadati di Instagram e TikTok.
Metodo: issue e release lette direttamente su GitHub (yt-dlp, instaloader, instagrapi, gallery-dl, TikTok-Api, pyktok, cobalt). Ricerche web e Reddit: Reddit non raggiungibile da questo ambiente; i blog di fornitori sono stati usati solo come indizio.
Test pratici: nessuno. Questo ambiente non può verificare da un IP di datacenter, quindi tutto ciò che riguarda il blocco dei datacenter è [NV].

## Sintesi
1. **yt-dlp è lo strumento più vivo** (release stabili a marzo, giugno, luglio, agosto, ottobre e novembre 2026, ultima 2026.11.23). Per TikTok il guasto di marzo è stato corretto (issue #16199 chiusa il 13 marzo via PR #16223), ma a inizio settembre ne è comparso uno nuovo (#17604, ancora aperta) [V]. Per Instagram funziona bene su contenuti pubblici, ma gli estrattori con cookie sono cambiati più volte e le storie con cookie si sono rotte a ripetizione (ott 2026).
2. **instagrapi (API privata Instagram) è da escludere per noi**: richiede un account che fa login, con rischio di challenge e ban alto. Le issue di novembre 2026 parlano di `challenge_required`, 429 al login e login che cade dopo il primo invio.
3. **instaloader** è maturo ma con molti problemi aperti nel 2026 (400, 403, "login required", "profile does not exist"). Funziona meglio in modalità anonima su profili pubblici, con limiti più stretti; con login il rischio sull'account sale.
4. **TikTok-Api, pyktok e gallery-dl** funzionano a tratti: TikTok cambia la struttura spesso e le issue aperte (ms_token, risposte vuote, 403) restano senza risposta. Sono riserve, non la via principale.
5. **Nessuno di questi strumenti gira dentro Cloudflare Workers** (sono Python o Node con binari). Serve un host separato: il PC di casa (già previsto nel progetto) o un VPS. Un VPS è un IP di datacenter: il rischio di blocco è [NV] ma probabile, come per Apify e GitHub Actions. Costo: 0 se è il PC di casa.

## Strumenti/fonti

| Strumento | Stato a fine 2026 | Login / cookie | Funziona da IP datacenter? | Rischio ban account | Manutenzione | Rilevanza per noi |
|---|---|---|---|---|---|---|
| **yt-dlp (TikTok)** | Funziona in generale. Corretto il problema del rehydration (#16199, chiuso 13 mar 2026). Aperti: #17604 "Unexpected response" (funzionava 31 ago, rotto 1 set 2026 [V]; causa discussa: impersonation, target chrome-150 bloccato, curl_cffi 0.16.0 risolve per alcuni), #17500 profili senza ID secondario (21 ago), #18045 i cookie funzionano solo con lo stesso user-agent del browser (13 nov) | Non necessario per un singolo video pubblico. Per profili interi i cookie aiutano; usare un browser con sessione dedicata | [NV] Vendor: 403 senza `--impersonate`; in pratica da VPN spesso funziona, da datacenter no | Basso per sola lettura senza login | Altissima: release stabili ogni 1–2 mesi | **Alta**: migliore candidato per il download dei reel TikTok di creator pubblici |
| **yt-dlp (Instagram)** | Parziale. Release 2026.07.04 "Rework extractor" e "Detect when cookies are invalidated"; 2026.08.19 "Fix logged-in extraction". Chiuse: #17683 profilo pubblico rotto sulla stabile (14 set), #17959 reel con login restituiva HTML (2 nov), storie con cookie rotte più volte (set–ott). Non ho trovato issue aperte su 429/datacenter | Opzionale per post pubblici; cookie necessari per storie e per alcuni contenuti. I cookie scadono in fretta | [NV] Non verificato; i vendor dicono di no | Basso senza login; medio-alto con account reale | Altissima | **Media**: buona per singoli reel pubblici da PC di casa; storie e login da evitare |
| **yt-dlp `--impersonate` / curl_cffi** | Richiesto dal 2026 per TikTok e utile per Instagram. Release 2026.10.26 supporta curl_cffi 0.17.x. Su Android (Seal, issue #2566) manca il target, quindi il pacchetto va installato | Nessuno | [NV] | Nessuno | Dipende da yt-dlp | Installare `yt-dlp[default,curl-cffi]`; verificare `--list-impersonate-targets`. Per TikTok (#17604, verificato 4 dic 2026): `chrome-146:macos-26` funziona (~400 KB), `chrome-150:macos-26` no (537 byte) |
| **instaloader** | Funziona in anonimo per profili pubblici, con limiti. Release recenti 4.16 (26 ott), 4.16.1 (29 nov, aggiunge `LoginRequiredException`). Aperte: #2720 storie crash dopo login (22 lug), #2714 "profile does not exist" (14 lug), #2711 4.15.2 uguale alla precedente (6 lug), #2698 errore 400 (10 giu), #2661 iPhone API 403 con retry per ogni post (aperta, proposta di fix pronta). Chiuse: #2585 "no longer works when logged in" (22 mar), #2716 (26 lug) | Opzionale. Anonimo: limiti più stretti. Con login: la sessione va salvata (di solito non scade) [V]; il rischio sull'account non è nel testo letto [NV] | [V] La documentazione dice che IP "promiscui" (cloud, VPN, proxy) possono avere limiti anonimi più stretti. Nelle issue non c'è citazione di datacenter; 429 in #2726, #2750, #2786 (ago–ott 2026), non chiaro se loggati | Basso anonimo; medio-alto loggato | Alta (release ogni 1–2 mesi) | **Media**: per profili pubblici in anonimo, un job settimanale. Non loggare con l'account dell'utente |
| **instagrapi** (v3.2.25, 3 dic 2026) | Funziona, ma l'API privata cambia spesso. Aperte: #2840 403 su direct_send (28 set), #2979 login fresco che cade dopo il primo invio (24 nov), #2971 "out of date" al login (22 nov). Chiuse: #2890 challenge_required nel warmup (16 nov), #2874 challenge automatica (13 ott), #2852 429 al login (11 ott) | Sì, obbligatorio (login). Usa API privata | [NV] Il login da IP di datacenter è il primo a essere bloccato secondo i vendor | **Alto**: è il modo che Instagram vede come app mobile; le challenge e le restrizioni sono frequenti | Altissima (release settimanali) | **Da escludere** per l'app. Solo per un account di test con cui accettiamo il rischio |
| **gallery-dl** (1.32.x, ottobre 2026 per il mirror) | TikTok: #8772 chiusa il 26 gen 2026 via PR #8850 (sfida JavaScript, dipendente dalla regione: l'Australia colpita, Germania e Svizzera no). #9180 aperta il 4 mar 2026: v1.31.7 non scarica, 403, nessuna risposta del maintainer. Instagram: fix `doc_id` ottobre 2026 (mirror, [NV]) | Cookie via `extractor.instagram.cookies` (file Netscape o nome del browser) | [NV] | Basso per pubblici | Alta | **Bassa-media**: utile come riserva di yt-dlp, soprattutto per profili |
| **TikTok-Api** (davidteather) | Libreria Python per dati, non per download di file. Ultime release: v7.3.6 (28 nov) e v7.3.5 (14 nov), ma sono quasi solo aggiornamenti del README e dei dipendenti. Il README avverte che TikTok cambia struttura. Un `EmptyResponseException` significa "bloccato, sei rilevato come bot" | Sì: serve `ms_token` (cookie di tiktok.com) e Playwright. Il token scade in ore | Il README dice che potrebbe servire un proxy; consiglia proxy residenziali a pagamento. Datacenter gratis: possibile, ma peggio | Medio: rate limit e blocchi per traffico veloce | Media: codice poco toccato da fine 2025 [NV] | **Bassa-media**: meglio di niente per i metadati di un profilo, ma fragile |
| **pyktok** (dfreelon, v0.0.31) | Incerto. Il README avverte che "può smettere di funzionare di colpo" e che alcune funzioni richiedono login e un browser (Chrome/Firefox) non disponibile sui server cloud. Il download video è dichiarato ma non confermato come funzionante | Alcune funzioni sì; a volte serve un browser headed | No (richiede browser) | Medio: TikTok può bloccare chi va troppo veloce (il README consiglia sleep più lunghi) | Bassa-media: nessuna data di release visibile [NV] | **Bassa**: meglio yt-dlp |
| **cobalt** (self-hosted, imputnet/cobalt) | Installazione Docker Compose documentata; AGPL-3.0. Il server pubblico cobalt.tools non fa più YouTube da metà 2025 (fonte secondaria). Il README di installazione non cita Instagram né TikTok [V], ma nel codice esistono `instagram.js` e `tiktok.js` [V]. Issue #1258 (YouTube, cookie) aperta dal 2 mag 2025, senza soluzione | `cookies.json` per i servizi che richiedono autenticazione (nel file d'esempio, [NV] per Instagram) | Il server lo ospitate voi: l'IP è quello del VPS o di casa | Basso per pubblici | Alta (il README dice di usare Watchtower) | **Media-bassa**: utile se serve un'API HTTP semplice, ma va verificata su Instagram e TikTok con un test reale. Indizi negativi (ago–nov 2026): issue #1587 (IG, aperta, nessuna risposta dei maintainer) e #1553 (TikTok, aperta) |
| **snscrape** | Non mantenuto dal novembre 2023 (fonte secondaria). Anche se ha un nome legato a più piattaforme, si usa soprattutto per X | — | — | — | Abbandonato | **Da evitare** |
| **tiktok-scraper (drawrowfly)** | Ultimo push maggio 2023 (fonte secondaria). Le issue sul "non funziona" restano senza risposta [NV] | — | — | — | Abbandonato | **Da evitare** |
| **Mytiktok, tiktokdl, TikTokPy, Gibsol/tiktokdl** | Non verificati | — | — | — | Sconosciuta | **Non valutati** |
| **insta-dl** (CLI) | Dipende da backend di terzi (HikerAPI, aiograpi). Quindi non è davvero open source end-to-end | Dipende dal backend | Dipende dal backend | Dipende dal backend | [NV] | **Bassa**: rimanda al fornitore a pagamento |
| **InstaDownload (Android, F-Droid)** | Applicazione per il download manuale di reel, /p/ e /tv/ | Nessuno | [NV] | Basso | [NV] | Non per l'app: serve un flusso automatico |

**Non ancora valutati in questa passata**: librerie Node, Go e Rust per Instagram/TikTok, proxy gratuiti, Cobalt Instagram (conferma diretta) e Pyktok nella versione attuale. Rimandare a una seconda passata con il limite di tempo.

## Dettagli

### yt-dlp
- Release stabili verificate: 2026.03.13, 2026.03.17, 2026.06.09, 2026.07.04, 2026.08.19, 2026.10.21, 2026.10.26, 2026.11.23 [V, pagina releases]. Nelle note di 2026.10.21, 2026.10.26 e 2026.11.23 non ci sono voci su Instagram o TikTok (una fonte). Le note di 2026.10.21 sono tagliate nella pagina: alcune voci potrebbero mancare [NV].
- Changelog rilevanti: 2026.07.04 (Instagram: "Rework extractor", "Detect when cookies are invalidated"); 2026.08.19 (Instagram: "Fix logged-in extraction"; TikTok: "Fix extractor", "Fix formats extraction", "Support share URLs"; "Support curl_cffi 0.16.x"); 2026.10.26 (curl_cffi 0.17.x).
- Issue TikTok chiuse: #16199 "Unable to extract universal data for rehydration", aperta l'11 mar 2026, chiusa il 13 mar via PR #16223 ("Fix challenge solving"). La causa: il cookie di sfida scadeva in circa due secondi. Il fix è in master: `yt-dlp --update-to master`.
- Issue TikTok aperte da tenere d'occhio: #17604 (rotto dal 1 set 2026), #17500 (profili senza ID secondario), #18045 (cookie legati allo user-agent del browser), #17725 (episodi short drama non supportati).
- Issue Instagram aperte ma vecchie: #11900 (cookie di Firefox, 24 dic 2024), #8256 (429 nelle storie, 1 ott 2023).
- Nota pratica: dopo un aggiornamento di yt-dlp conviene ricaricare i cookie se sono stati esportati prima.

### instaloader
- Release: 4.15.5 (24 ott), 4.16rc1 e 4.16b1 (ott), 4.16 (26 ott), 4.16.1 (29 nov, latest).
- 4.16 e 4.16.1 correggono `Profile.get_posts()` e `Profile.from_id()` sia loggati sia in anonimo. Cambiamento 4.16.1: `LoginRequiredException` esplicito invece di un fallimento silenzioso.
- Documentazione [V] (troubleshooting.rst, letto da raw GitHub): anonimo può avere limiti molto più stretti, soprattutto da IP "promiscui" (cloud, VPN, proxy). "Too many queries" è un avviso di avvicinamento al limite interno, non un errore. La sessione va salvata: di solito non scade. Il rischio sull'account con login non è nel testo letto [NV].
- Issue aperte di rilievo: #2720, #2714, #2711, #2698, #2661.

### instagrapi
- Release: 3.2.21 (25 nov), 3.2.22 (26 nov), 3.2.23 (29 nov, diagnostica di login), 3.2.24 (30 nov), 3.2.25 (3 dic). Un vecchio riferimento alla 2.18.x è superato: la linea 3.x è quella attuale.
- Il tracker mostra login problematici: #2979 (24 nov, aperta), #2971 (22 nov, aperta), #2840 (403 su direct_send, 28 set, aperta), #2957 (registrazione USDID, aperta).
- Il messaggio "Your version of Instagram is out of date" è segnalato in più issue (#2807 chiusa, #2971 aperta).

### gallery-dl
- Issue TikTok: #8772 chiusa il 26 gen 2026 (PR #8850). Il contributore CasualYT31 ha trovato che la sfida è JavaScript e dipende dalla regione. Cookie e cambi di user-agent aiutano solo in parte.
- Issue #9180 (aperta il 4 mar 2026): v1.31.7 non scarica video TikTok; v1.31.1 parziale con 403. Nessuna risposta del maintainer nella pagina.

### TikTok-Api e pyktok
- TikTok-Api: installazione con Python 3.9+; il README indica ms_token dai cookie e l'uso di Playwright. Il README dice che un proxy può essere necessario e consiglia proxy residenziali a pagamento. Non è un downloader di video.
- pyktok: il README dichiara la funzione di download video, ma non conferma che funzioni oggi; il codice dipende da TikTokApi>=7.1.

### cobalt
- Docker Compose è il percorso consigliato; `cookies.json` nella stessa cartella del compose per i servizi che richiedono autenticazione (file d'esempio in `docs/examples/cookies.example.json`).
- Issue #1258 (cookie e YouTube, aperta dal 2 mag 2025) senza soluzione.
- [V] Presenza nel codice: `api/src/processing/services/instagram.js` e `tiktok.js` (lettura del 4 dic 2026). Instagram: post senza cookie (cookie solo come fallback); storie: serve il cookie `instagram`, altrimenti `link.unsupported`. TikTok: scraping della pagina (JSON di rehydration), video, foto e audio; non è un'API ufficiale. Funziona oggi da un host reale: [NV].

## Novità e tendenze
- **Il cambio più importante del 2026 è la sfida JavaScript di TikTok** (yt-dlp #16199, gallery-dl #8772): una richiesta semplice riceve una pagina di verifica. Gli strumenti che la risolvono sono quelli che sopravvivono.
- **Instagram ha reso più difficile l'accesso anonimo** [NV sulla "chiusura quasi totale": la documentazione instaloader parla di limiti più stretti [V]]. Errori 400/403/429 compaiono in più issue di instaloader tra luglio e dicembre 2026 [V].
- **Le versioni vecchie sono morte**: snscrape (2023), tiktok-scraper (2023). Non va proposto nulla che non abbia commit nel 2026.
- **Il login è il vero rischio**: instagrapi, instaloader loggato e i cookie di un account reale portano a challenge o a ban.

## Cosa consiglio
1. **Non usare instagrapi, né login con l'account dell'utente**, né account secondari per scraping continuo. Va contro la regola del progetto (mai l'account principale) e il rischio è alto anche con un account secondario.
2. **Per TikTok**: yt-dlp con `--impersonate` su un target esplicito, da provare prima (curl_cffi installato, target `chrome-146:macos-26`; in #17604 `chrome-150` risulta bloccato; se non basta, user-agent di Chrome recente), su PC di casa, solo per video pubblici, senza login. Come riserva, gallery-dl per i profili. Eseguire dopo `yt-dlp --update-to master` o nightly.
3. **Per Instagram**: yt-dlp anonimo per reel pubblici, o instaloader anonimo per profili pubblici, a bassa frequenza. Evitare le storie e i cookie. Tenere Apify (vedi la sezione "Implementazione scelta" in `../social-instagram-tiktok.md`) come fonte principale, perché scarica dal suo IP.
4. **Architettura**: il download non può stare nel Worker (Python). Serve un host: il PC di casa con un cron leggero, che scarica i reel e li manda al Worker (`POST`). Testare prima da casa, poi decidere; un VPS sarebbe un IP di datacenter, con rischio di blocco.
5. **Da fare prima di decidere**: una prova con 3 reel pubblici da PC di casa (yt-dlp con e senza impersonation, instaloader anonimo). Annotare esito, tempi e codici di errore in questo file.
6. **Costo**: 0 € con il PC di casa. Un VPS costa circa 4–6 €/mese [NV]: da evitare per ora. Aggiungere la voce a `docs/knowledge/costi.md` solo se si sceglie il VPS.

## Verifica ondata 2 (2026-12-04)

Metodo: letti file sorgente e pagine GitHub (raw e HTML) con WebFetch. Le API GitHub (api.github.com) danno 403 da qui: le liste di issue sono state lette dalle pagine HTML, quindi sono parziali (25 di 33 issue aperte per yt-dlp su Instagram, 25 di 44 per instaloader). Il budget di ricerca web (WebSearch) è esaurito in questa sessione dopo poche query: le domande su nuovi strumenti 2026 in Node/Go/Rust e su IP datacenter restano [NV]. Reddit e i siti dei vendor non sono stati riletti.

| Affermazione | Esito | Fonte | Nota |
|---|---|---|---|
| yt-dlp: release a giugno, luglio, agosto, ottobre, novembre 2026; ultima 2026.11.23 | confermata | https://github.com/yt-dlp/yt-dlp/releases | Mancavano le release di marzo: 2026.03.13 e 2026.03.17 |
| yt-dlp 2026.10.21, 2026.10.26, 2026.11.23 con modifiche su IG/TikTok | smentita | https://github.com/yt-dlp/yt-dlp/releases | Le modifiche IG/TikTok citate sono in 2026.08.19 |
| yt-dlp #16199 chiusa il 13 mar via PR #16223 | confermata | https://github.com/yt-dlp/yt-dlp/issues/16199 | Chiusa come "completed in #16223" ("Fix challenge solving") |
| yt-dlp #17604 aperta, funzionava 31 ago, rotta 1 set 2026 | confermata | https://github.com/yt-dlp/yt-dlp/issues/17604 | Causa discussa: impersonation, target chrome-150 bloccato; curl_cffi 0.16.0 risolve per alcuni. Un commento dice che il risultato dipende dall'IP (non si parla di datacenter) |
| yt-dlp #18045 aperta, cookie legati allo user-agent (13 nov) | confermata | https://github.com/yt-dlp/yt-dlp/issues/18045 | Chiusa il 18 nov, riaperta il 19 da bashonly. I maintainer sconsigliano user-agent personalizzati |
| yt-dlp: issue su IG con datacenter, 429 o 403 | ancora NV (nessuna trovata) | https://github.com/yt-dlp/yt-dlp/issues?q=is%3Aissue+is%3Aopen+instagram | Nei titoli delle 25 issue IG aperte visibili nessun riferimento a datacenter, 429 o 403. Corpo delle issue non letto |
| instaloader docs: limiti anonimi più stretti da IP "promiscui" | confermata | https://raw.githubusercontent.com/instaloader/instaloader/master/docs/troubleshooting.rst | Cloud, VPN e proxy citati esplicitamente. Nessun limite numerico |
| instaloader docs: sessione da salvare, di solito non scade | confermata | troubleshooting.rst (stessa fonte) | Se il file c'è, `--login` evita il login fragile |
| instaloader: "Too many queries" è un avviso | confermata | troubleshooting.rst | Avvicinamento al limite interno, non errore |
| instaloader: 429 aperti | confermata | https://github.com/instaloader/instaloader/issues?q=is%3Aissue+is%3Aopen | #2726 (7 ago), #2750 (10 ott), #2786 (21 ott, ancora aperta al 28 nov). Non dicono se erano loggati né su cloud |
| instaloader: #2661 (403 API iPhone) aperta | confermata | https://github.com/instaloader/instaloader/issues/2661 | Aperta 20 feb 2026, ancora aperta; 403 con `login_required`, retry per ogni post. Nessun cenno a IP/datacenter |
| instaloader: #2720, #2714, #2711 aperte | confermata (titoli) | https://github.com/instaloader/instaloader/issues?q=is%3Aissue+is%3Aopen | #2698 (400, 10 giu) e #2585 non verificate |
| instaloader: 4.16.1 (29 nov, latest); 4.16 (26 ott); 4.16rc1 e 4.16b1 (ott); 4.15.5 (24 ott) | confermata | https://github.com/instaloader/instaloader/releases | 4.16.1 sistema il login e introduce `LoginRequiredException` per i campi che richiedono login |
| instaloader: rischio di ban dell'account con login più alto | ancora NV | — | Non nel testo letto |
| instaloader: nuove issue di dicembre | nuova informazione | issues list | #2816 (2 dic, "cookie, non funziona più"); #2809 (30 nov): caricamento di una sessione pickle da percorso prevedibile (CWE-502). Non caricare file di sessione da percorsi condivisi |
| TikTok-Api: v7.3.6 (28 nov) e v7.3.5 (14 nov) quasi solo README/dipendenze | confermata | https://github.com/davidteather/TikTok-Api/releases | 7.3.6 e 7.3.4 sono aggiornamenti sponsor; 7.3.5 è una dipendenza (proxyproviders) |
| cobalt: IG e TikTok nel codice | confermata (presenza) | https://github.com/imputnet/cobalt/tree/main/api/src/processing/services | `instagram.js` e `tiktok.js` esistono. Funzionamento oggi: ancora NV |
| cobalt: il README non cita IG/TikTok | confermata | https://raw.githubusercontent.com/imputnet/cobalt/main/docs/run-an-instance.md | Cookie per i servizi con autenticazione, senza elenco |
| cobalt: post IG senza cookie, storie con cookie | confermata (codice) | https://raw.githubusercontent.com/imputnet/cobalt/main/api/src/processing/services/instagram.js | Vedi sezione Dettagli |
| cobalt: TikTok senza cookie | ancora NV | https://raw.githubusercontent.com/imputnet/cobalt/main/api/src/processing/services/tiktok.js | Il codice aggiorna un oggetto cookie dalle risposte: non dice se serve login |
| cobalt #1258 aperta dal 2 mag 2025, solo YouTube | confermata | https://github.com/imputnet/cobalt/issues/1258 | Non riguarda IG/TikTok |
| gallery-dl #8772 chiusa il 26 gen 2026 via PR #8850 | confermata | https://github.com/mikf/gallery-dl/issues/8772 | Riaperta il 23 gen per dipendenza dalla PR |
| gallery-dl #9180 aperta il 4 mar 2026, senza risposta | confermata | https://github.com/mikf/gallery-dl/issues/9180 | v1.31.7 non scarica; v1.31.1 con 403. Nessun commento su proxy/IP |
| instagrapi 3.2.21–3.2.25 (25 nov – 3 dic 2026) | confermata | https://github.com/subzeroid/instagrapi/releases | Issue #2979, #2971, #2840, #2957 non verificate |
| Datacenter: yt-dlp o instaloader funzionano da IP datacenter? | ancora NV | — | Nessuna issue trovata. Un blog (una fonte) dice 403 o redirect al login da cloud. Da provare da PC di casa |
| Nessuno strumento gira dentro Cloudflare Workers | ancora NV | — | Ragionamento, non verificato sui doc Cloudflare |
| Nuovi strumenti open source 2026 in Node, Go o Rust | ancora NV | — | Ricerca web esaurita |
| yt-dlp `--impersonate` e curl_cffi 0.17.x in 2026.10.26 | ancora NV | — | Non riletto nelle note |
| Pyktok nella versione attuale; proxy gratuiti | ancora NV | — | Non valutati in questa passata |

**Domande aperte rimaste**: (1) un VPS o il PC di casa vengono bloccati da Instagram o TikTok? (serve un test a 3 reel); (2) quale target `--impersonate` funziona oggi per TikTok (#17604); (3) cobalt scarica davvero reel e post Instagram oggi?; (4) esistono strumenti 2026 in Node, Go o Rust con commit recenti?

## Fonti
- https://github.com/yt-dlp/yt-dlp/releases
- https://github.com/yt-dlp/yt-dlp/issues/16199
- https://github.com/yt-dlp/yt-dlp/issues?q=is%3Aissue+instagram+sort%3Acreated-desc
- https://github.com/yt-dlp/yt-dlp/issues?q=is%3Aissue+tiktok+sort%3Acreated-desc
- https://github.com/yt-dlp/yt-dlp/issues?q=is%3Aissue+instagram+is%3Aopen
- https://github.com/instaloader/instaloader/releases
- https://github.com/instaloader/instaloader/issues?q=is%3Aissue+datacenter+OR+cloud+OR+%22login+required%22+OR+%22403%22
- https://github.com/instaloader/instaloader/issues/2661
- https://instaloader.github.io/troubleshooting.html (non raggiungibile da questo ambiente [NV])
- https://github.com/subzeroid/instagrapi/releases
- https://github.com/subzeroid/instagrapi/issues?q=is%3Aissue+datacenter+OR+proxy+OR+challenge_required
- https://github.com/mikf/gallery-dl/issues/8772
- https://github.com/mikf/gallery-dl/issues/9180
- https://github.com/davidteather/TikTok-Api
- https://github.com/davidteather/TikTok-Api/releases
- https://github.com/dfreelon/pyktok
- https://github.com/imputnet/cobalt/blob/main/docs/run-an-instance.md
- https://github.com/imputnet/cobalt/issues/1258
- Fonti secondarie (vendor, usate solo come indizio): https://app.cyberyozh.com/blog/instagram-scraping-guide/ ; https://thunderbit.com/blog/best-tiktok-scraper-alternatives ; https://www.xpoz.ai/blog/guides/open-source-social-media-scrapers-what-still-works-2026/ ; https://railway.com/deploy/cobalt-tools-updated-dec-26--cobalt-tools-setup.md


## Verifica ondata 2-bis (2026-12-04)

Metodo: WebFetch su pagine GitHub (issue, commit, file raw), 5 WebSearch su 15 usate. Nessun test pratico da IP di casa o datacenter. tikwm.com: DNS non risolto (ENOTFOUND) da questa sessione.

| Punto | Esito | Fonte | Nota |
|---|---|---|---|
| 1. yt-dlp #17604 (TikTok) | Parziale: workaround trovato, causa ancora NV | https://github.com/yt-dlp/yt-dlp/issues/17604 | Aperta. `chrome-150:macos-26` dà 537 byte (riportato come bloccato). `chrome-146:macos-26` dà circa 400 KB con nightly 2026.08.30 e curl_cffi 0.16.0. Workaround: curl_cffi 0.16.0, user-agent di Chrome o Firefox recente, `--user-agent ""` in un log. Ultimo commento 25 set; un fork collegato il 5 ott. Dipendenza dall'IP: non chiarita |
| 1b. yt-dlp #18045 (cookie e user-agent) | Aggiornata | https://github.com/yt-dlp/yt-dlp/issues/18045 | Aperta; chiusa "not planned" il 18 nov, riaperta il 19 come `site-bug`. Workaround riportato dall'autore: user-agent con la versione esatta di Chrome installata. Nessun IP datacenter citato |
| 1c. Altre issue TikTok nov–dic 2026 | Parziale | https://github.com/yt-dlp/yt-dlp/issues?q=is%3Aissue+tiktok+sort%3Acreated-desc | Visibili: #18045 (13 nov), #17725 (24 set, short drama, aperta). Nessuna creata a dicembre nella prima pagina |
| 1d. Issue Instagram nov–dic 2026 | Parziale | https://github.com/yt-dlp/yt-dlp/issues?q=is%3Aissue+instagram+created%3A%3E2026-11-01 | #17959 chiusa il 2 nov (reel con login: arriva HTML invece di JSON). #18121 aperta 23 nov (view count, non download). Nessuna su 429, 403 o datacenter |
| 2. Lista video profilo senza firma | Codice confermato; comportamento NV, instabile | https://raw.githubusercontent.com/yt-dlp/yt-dlp/master/yt_dlp/extractor/tiktok.py | Nel codice: `embed/@user` (`__FRONTITY_CONNECT_STATE__`) → secUid → `https://www.tiktok.com/api/creator/item_list/` con `secUid`. Usato da yt-dlp (`TikTokUserIE`). Issue #17500 (21 ago, aperta, PR #17548 aperta): errore 'secondary user ID' su alcuni profili, circa 1 volta su 3; il retry sta solo in un fork (12 e 27 ott) |
| 3. tikwm.com | Non verificato | — | www.tikwm.com non risolve (ENOTFOUND). Wrapper Go mehanon/tikwm: 14 commit, 9 stelle, 4 fork, nessun limite nel README, nessuna data. Il limite 5.000 al giorno trovato è di un altro servizio (tik.tools), non di tikwm |
| 4. cobalt (IG e TikTok) | Indizi negativi, stato del servizio pubblico NV | https://github.com/imputnet/cobalt/issues/1587 ; https://github.com/imputnet/cobalt/issues/1553 | #1587 (23 ago 2026, self-hosted Docker, aperta, nessun maintainer): carosello IG sempre restituito come cover; l'autore sospetta che l'API mobile IG dia 403 `login_required` senza login e che il fallback embed non funzioni più. #1553 (5 mag 2026, aperta): TikTok 'age-restricted, non accessibile in modo anonimo' su un video; nessun maintainer. #1579 (29 lug): storie IG di account business non scaricabili |
| 5. doc_id Instagram: cronologia commit | Parziale | https://github.com/yt-dlp/yt-dlp/commits/master/yt_dlp/extractor/instagram.py ; https://github.com/instaloader/instaloader/commits/master/instaloader/instaloadercontext.py | yt-dlp, `instagram.py`: commit 2026 del 28 giu, 1 lug, 3 lug (2), 21 lug (ultimo visibile). Nessuno dopo il 21 lug nella pagina letta. Non verificato se il `doc_id` è cambiato nei diff. Instaloader: 21 ott "Query logged-in profile posts through api/graphql", 23 ott "Allow api/graphql queries when not logged in", 29 nov "Check login and get own profile"; nessun messaggio 2026 cita doc_id. L'ultimo "Use new doc_id" è del 10 ago 2024 |
| 6. Nuovi strumenti Node, Go, Rust | Scarsi, NV | https://github.com/code3-dev/reelflow ; https://github.com/njyeung/reels | reelflow (TypeScript, MIT): 6 stelle, 6 commit, nessuna release, nessuna data, badge 'Instagram-Compatible' senza prove: NV, da non usare ancora. njyeung/reels (Go): client da terminale, non un downloader per la nostra app; ultimo push 4 mag 2026 (indice terzo). Nessun Rust valido trovato |

Correzione: la release yt-dlp 2026.08.19 contiene "Fix logged-in extraction", ma il commit è del 21 lug 2026.

**Domande ancora aperte**: (1) cause e IP di #17604 (serve test da casa); (2) cobalt pubblico funziona per IG e TikTok?; (3) cambio del `doc_id` nel 2026 (serve il diff dei commit); (4) strumenti Node, Go o Rust con commit 2026 verificati.
