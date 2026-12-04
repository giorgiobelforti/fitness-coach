# 11 – Instagram Business Discovery con un profilo dedicato
Ricerca del 2026-12-04 (ricercatore-social, ondata 3, tema "Business Discovery").

**Nota sul metodo.** `developers.facebook.com` non si apre da questa rete (DNS non risolto: WebFetch fallito). Tutto ciò che segue viene dagli snippet dei motori di ricerca, che puntano alle pagine Meta. Il limite di ricerche della sessione è stato raggiunto dopo 20 query riuscite (3 query fallite per limite d'uso), quindi alcune domande restano aperte. Le date nelle pagine Meta negli snippet non sempre coincidono tra loro: quando ci sono contraddizioni, sono marcate [NV]. Prima di costruire, rileggere le pagine ufficiali da una rete che le raggiunge.

## Sintesi
1. **Business Discovery funziona con un account Instagram Business o Creator dedicato e con l'app Meta.** Le fonti lo collocano nel percorso "Instagram API with Facebook Login" (`graph.facebook.com`, account IG collegato a una Pagina Facebook). Il percorso con "Instagram Login" (`graph.instagram.com`) non è confermato [NV]. In modalità sviluppo l'accesso vale solo per i propri account o per quelli con ruolo. Per account professionali non tuoi serve Advanced Access (App Review e Business Verification): regola generale di Meta [V]; applicazione esplicita a Business Discovery non trovata [NV, ma probabile].
2. **Media_url non è più garantito.** Dal 30 lug 2026 (changelog, snippet) è omesso per i video, reel compresi, quando si leggono media di altri utenti. Risposta comunque 200. Resta `permalink` e `thumbnail_url` come ripiego. **Per scaricare i reel dei trainer questo percorso è inaffidabile.**
3. **Limiti:** Business Discovery è fuori dai limiti "Business Use Case" e sta nei "Platform rate limits" (finestra mobile di un'ora). Il numero "200 chiamate/ora × utenti attivi" viene da un blog terzo [NV]. Il valore reale va letto dalle intestazioni delle risposte.
4. **Token:** token utente di breve durata (1 h), scambiabile in uno di 60 giorni; si rinnova solo se ha almeno 24 ore e non è scaduto, e ogni rinnovo riparte da 60 giorni. Un token "non scadente" per un utente di sistema non è confermato per Instagram [NV]. Serve un job di rinnovo.
5. **Costo: 0 €.** Il tempo è la parte costosa: profilo dedicato, pagina, app, eventuale App Review, rinnovo token.

## Strumenti/fonti
| Strumento / punto | Cosa dice la fonte | Stato | Per noi |
|---|---|---|---|
| Business Discovery (Facebook Login) | Dati di base e metriche di altri account Business o Creator; esclude account con verifica dell'età | Documentato (snippet); aggiornamento agosto 2026 [NV] | **Sì, è il percorso principale** |
| Business Discovery con Unified Login | Lo snippet dice "disponibile con Facebook Login e Unified Login" (agg. ago 2026) | [NV] | Da verificare |
| Business Discovery con Instagram Login | Non trovato nelle pagine lette; tabella di confronto con cella vuota | [NV] | Non contare su di esso |
| `media_url` (video, reel) | Omesso per i video su endpoint che leggono media altrui (dal 30 lug 2026); omesso anche per copyright o se il titolare disattiva i download dei reel | Changelog (snippet) | **Critico, non affidabile** |
| `view_count` | 22 giu 2026: visualizzazioni Instagram + Facebook per i video crossposted; uno snippet successivo dice che resta solo Instagram per questo endpoint | Contraddittorio [NV] | Dato secondario |
| `media_product_type` | AD, FEED, STORY, REELS; solo con Facebook Login | Documentato | Utile per distinguere i reel |
| Hashtag Search | 30 hashtag uniche per 7 giorni (finestra mobile); `top_media` e `recent_media` contano anche con ID già noto; ID statici e globali | Documentato (snippet) | Scoperta, non monitoraggio |
| Hashtag `top_media` (cambi) | Max 50 per pagina oggi; dal 16 feb 2027: max 200, algoritmo nuovo, include Reel | Pagina agg. 18 nov 2026 [NV] | Da controllare |
| Rate limit Business Discovery | Platform rate limit, finestra di 1 h; "200 × DAU/ora" da AdaptlyPost (terzo) [NV]; cifre 1.000/5.000 riferite al Creator Marketplace Discovery, non a Business Discovery [NV] | Incerto | Misurare sul campo |
| Token 60 giorni | Long-lived 60 giorni, rinnovabile dopo 24 h; dashboard app: 60 giorni | Documentato (snippet) | Job di rinnovo |
| Token utente di sistema | Flag `set_token_expires_in_60_days` opzionale: implica che senza flag non scada, ma per IG non confermato | [NV] | Da provare |
| App Review / sviluppo | Ruoli e test user funzionano solo per account tuoi; dati di terzi richiedono App Review e poi Live mode; creazione di test user temporaneamente sospesa, massimo 10 | Documentato (snippet) | Vincolo principale |
| Codice GitHub con Business Discovery | `imakashsahu/Instagram-Graph-API-Python` (`business_discovery.py`, da CSV); gist breim (Ruby) [NV, non letti] | Esempi minimi | Solo come punto di partenza |
| Downloader reel su GitHub | Ananya-0306, neeel99, reelscraper, inadvertently: scraping, non Business Discovery | Rischio ToS alto | **Non usare** |

## Dettagli

### Requisiti (a fine 2026)
- **Account interrogante:** account Instagram professionale (Creator o Business) collegato a una Pagina Facebook, con app Meta. L'ID dell'account interrogante va nella chiamata: il dato non è anonimo.
- **Account interrogati:** la fonte attuale dice che Business Discovery legge account Business **e** Creator. Una vecchia discussione del forum Meta diceva che i Creator potevano solo interrogare e non essere interrogati: superata secondo la documentazione recente [NV].
- **Account con verifica dell'età:** non restituiti.
- **Trainer famosi:** nessuna fonte affidabile dice quali account sono Creator o Business. Uno snippet indica Creator per chi costruisce un marchio personale [NV]. Probabile che la maggior parte dei trainer sia Creator, ma va verificato profilo per profilo.
- **Passaggio tra tipi:** un forum riporta chiamate che falliscono dopo il passaggio da Business a Creator dell'account interrogato [NV, segnalazione singola].

### Query esatta
Forma documentata (da snippet, versione v25.0 del riferimento):
```
GET https://graph.facebook.com/v25.0/{ig-user-id}?fields=business_discovery.username(<handle>){followers_count,media_count,media{caption,media_type,media_product_type,permalink,timestamp,like_count,comments_count,view_count,media_url,thumbnail_url}}
```
- `{ig-user-id}` è l'ID dell'account dedicato, non quello del trainer.
- Errore "Invalid user id" (code 110) segnalato in un forum, anche per l'esempio della documentazione [NV].
- **Paginazione:** i cursori `before` e `after` arrivano nella risposta quando ci sono più pagine. Non ci sono `next` né `previous`: si costruisce la query a mano. Non trovato un esempio con `limit(N).after(CURSOR)` dentro l'espansione: va provato [NV].

### Rischio di blocco
- **Nessuna fonte ufficiale dice che usare Business Discovery con un account dedicato porti a un ban.**
- Le regole Meta sulla raccolta automatica dei dati dicono che aggirare le protezioni della piattaforma è una violazione dei termini, anche se il tentativo fallisce. Lo scraping di profili pubblici o l'aggiramento di login, limiti di frequenza o CAPTCHA rientra qui. Il centro assistenza Instagram dice che gli account possono essere limitati quando il sistema rileva raccolta non autorizzata.
- Le conseguenze descritte (ban permanente, revoca dell'API) vengono da blog di fornitori: non verificate.
- **Lettura pratica:** Business Discovery via API ufficiale, con pochi profili e volume basso, ha un rischio basso. Scaricare i video per analizzarli è un'altra cosa e rientra nel rischio già segnalato in `../social-instagram-tiktok.md`.

### Hashtag Search come scoperta
- Richiede App Review per la funzione "Instagram Public Content Access" e per `instagram_basic`. Senza review non si può usare in produzione [NV sul dettaglio].
- 30 hashtag uniche per 7 giorni: con 3 o 4 termini di allenamento a settimana il budget basta. Gli ID si possono salvare nel repo o nel Worker (sono globali).
- L'edge `recently_searched_hashtags` aiuta a contare il consumo (limite 30 per pagina).

### Procedura passo-passo per l'utente
Tempi stimati per una persona che non ha mai usato Meta for Developers.
1. **Profilo Instagram dedicato** (10 min). Nuovo account, non quello principale. Non seguire né interagire con i trainer da questo profilo. Passarlo ad account **Creator** (gratuito, Impostazioni → Tipo di account). 
2. **Pagina Facebook** (10 min). Crearne una gratuita e collegarla al profilo IG (Impostazioni → Account → Centro account, o dalla pagina).
3. **Account developer Meta** (10 min). Registrarsi su developers.facebook.com con l'account Facebook dedicato, non quello principale. Verificare l'identità se richiesto [NV].
4. **Creare l'app** (20 min). Tipo "Business", aggiungere il prodotto Instagram (percorso Facebook Login). Aggiungere il profilo dedicato come ruolo di tester o admin dell'app.
5. **Primo test in modalità sviluppo** (20 min). Con Graph API Explorer, chiamare `business_discovery` su un profilo pubblico di prova (un account che l'utente controlla, o un trainer con permesso). Verificare che risponda con `media` e che le intestazioni di rate limit compaiano.
6. **Se il test su terzi fallisce o chiede permessi avanzati:** richiedere l'App Review (1–4 settimane di attesa [NV], video di dimostrazione, descrizione d'uso, come da guida Meta). Il caso "solo per la mia attività" può non richiederla, ma interrogare trainer di terzi probabilmente sì [NV].
7. **Token:** generare un token utente, scambiarlo per uno di 60 giorni (5 min). Salvarlo come segreto del Worker, mai nel repo. Aggiungere al Worker un cron che rinnova il token ogni 30 giorni (1–2 ore di lavoro).
8. **Tempo totale stimato:** 1–2 ore senza App Review; 2–5 settimane con App Review; più 1–2 ore di manutenzione al mese per token e intestazioni.

### Volume sostenibile (stima)
- Con 12 creator IG, 1 chiamata per creator a settimana per `media` con `limit=4`, siamo sotto 100 chiamate al mese: ampiamente dentro qualsiasi limite noto [NV sui limiti reali].
- Il rischio vero è la perdita di `media_url`, non il volume.

## Novità e tendenze (2026)
| Data | Cambiamento | Stato |
|---|---|---|
| 22 giu 2026 | `view_count` su Business Discovery: visualizzazioni combinate con Facebook per i crossposted | Contraddetto da un altro snippet [NV] |
| 30 lug 2026 | `media_url` omesso per i video, reel compresi, su endpoint che leggono media altrui | Changelog (snippet) |
| ago 2026 | Pagina Business Discovery aggiornata: disponibile con Facebook Login e Unified Login | [NV] |
| 28 set 2026 | Media di Business Discovery con protezioni di download e copyright; `CAPTION_NOT_ATTACHED` se la didascalia non passa il controllo (vedi anche 04-api-ufficiali.md) | Snippet, da riconfermare |
| 5 ott 2026 | Voce di changelog su copyright e impostazione di download dei reel: omissione anche per reel con download disattivati | Snippet [NV sulla data] |
| 18 nov 2026 | Pagina `top_media`: dal 16 feb 2027 max 200 risultati, algoritmo nuovo, Reel inclusi | Snippet [NV] |

**Tendenza:** Meta apre la lettura dei metadati e chiude i file video. Il percorso di Business Discovery resta lecito, ma sempre meno utile per scaricare i reel.

## Ci serve scaricare il video dal Worker?
- **Non risulta documentato** per quanto tempo `media_url` resti valido [NV]. Il file 04 riportava circa un giorno: non confermato qui.
- **Non sempre disponibile:** omesso per i reel con copyright, con download disattivati o nei caroselli con video figli.
- **Cloudflare Worker:** non verificato se il CDN accetti richieste da IP di datacenter. Per Instagram, il file 04 e la ricerca precedente indicano blocchi da IP datacenter [NV].
- **Conclusione:** `media_url` non è una base affidabile per l'analisi video. Usare Business Discovery per elenco, didascalia, data e permalink; il video resta sul fornitore a pagamento già previsto (Apify) o su sottotitoli/didascalie.

## Valutazione
| Criterio | Giudizio |
|---|---|
| Affidabilità dei metadati (didascalia, data, permalink, conteggi) | Buona, con campi opzionali (incerta: conteggi nascosti su alcuni profili) |
| Affidabilità del video (`media_url`) | Bassa: omesso spesso, scade [NV] |
| Rischio ban del profilo dedicato | Basso con volume basso e uso dell'API ufficiale [NV, nessuna fonte diretta] |
| Rischio ban dell'app | Medio se servono permessi di terzi senza review; l'App Review richiede dimostrazione d'uso |
| Volume sostenibile | Alto per i metadati; limiti reali da misurare |
| Costo | 0 € per le API; tempo di setup e rinnovo token |

## Cosa consiglio
1. **Provare Business Discovery** come fonte di elenco e didascalie per i 12 creator IG, con il profilo dedicato, in modalità sviluppo. Test di un giorno: se risponde per profili di terzi senza review, il percorso è pronto; altrimenti, App Review o ripiego su Apify per l'elenco.
2. **Non costruire il download dei video sopra `media_url`:** è omesso proprio per i reel più interessanti e scade. Tenere Apify per i video e i sottotitoli.
3. **Costruire il rinnovo dei token fin dall'inizio** (60 giorni) e registrare le intestazioni di rate limit per misurare il volume reale.
4. **Non usare i downloader GitHub** che fanno scraping: rischio ToS più alto e senza beneficio rispetto all'API.
5. **Prima di scegliere, rileggere da una rete che raggiunge Meta:** pagina Business Discovery (campi e permessi), changelog Instagram (`media_url`, `view_count`), pagina rate limit, pagina App Review.

## Domande aperte
- Business Discovery su profili di terzi funziona in modalità sviluppo, senza App Review? [NV] Ondata 2-bis: probabilmente no (vedi verifica).
- Funziona con il percorso "Instagram Login" (`graph.instagram.com`)? [NV]
- Il token utente di sistema per Instagram può essere non scadente? [NV]
- Qual è il limite reale per ora (intestazioni `x-app-usage`/Platform)? [NV]
- Per quanto resta valido `media_url` quando è presente? [NV]
- `view_count`: restano solo visualizzazioni Instagram? (fonti contraddittorie)

## Verifica ondata 2-bis (2026-12-04)

**Metodo.** Ricerche web di questa ondata incluse nel budget condiviso (15). `developers.facebook.com` non risolve da questa sessione: dati da snippet. Nessun Stack Overflow utile trovato.

| Punto | Esito | Fonte | Nota |
|---|---|---|---|
| Modalità sviluppo su account di terzi senza App Review | risolta: probabilmente no | Guida App Review Meta (snippet) | Standard Access solo per account propri o con ruolo; altri account professionali: Advanced Access |
| Advanced Access per `instagram_basic` / `instagram_manage_insights` | parziale | Doc App Review; doc Business Discovery (snippet) | Regola confermata. Il reading request usa `instagram_basic`, `instagram_manage_insights`, `pages_read_engagement` (snippet) |
| Advanced Access per `instagram_business_basic` | segnalazione singola, non ufficiale | Thread community Meta | Pulsante assente con account di test |
| Esperienze 2025-2026 (Stack Overflow, GitHub, forum) | nessun SO; forum Meta | Thread Meta | "Invalid user id" (code 110, subcode 2207013); `media_url` mancante su alcuni account. Nessun fix confermato |
| `media_url` omesso (30 lug 2026, copyright, download reel off) | confermata | Changelog 30 lug 2026; doc copyright detection | Risposta 200. Campo `copyright_check_information` per diagnosi |
| `view_count` (22 giu 2026) | ancora contraddittorio | Snippet diversi | Dato secondario |
| Business Discovery con percorso Instagram Login | ancora NV | Non cercato | Non contare su di esso |

**Correzioni in linea:** Sintesi punto 1 e domanda aperta sulla modalità sviluppo aggiornate con la regola Advanced Access.

## Fonti (dagli snippet di ricerca, non lette direttamente)
- Business Discovery (Facebook Login): https://developers.facebook.com/documentation/instagram-platform/instagram-api-with-facebook-login/business-discovery
- IG User – Business Discovery (riferimento): https://developers.facebook.com/documentation/instagram-platform/instagram-graph-api/reference/ig-user/business_discovery
- IG Media (riferimento, `media_url` e `media_product_type`): https://developers.facebook.com/documentation/instagram-platform/reference/instagram-media
- Changelog Instagram Platform: https://developers.facebook.com/documentation/instagram-platform/changelog
- Hashtag Search: https://developers.facebook.com/documentation/instagram-platform/instagram-api-with-facebook-login/hashtag-search
- IG Hashtag – Top Media: https://developers.facebook.com/documentation/instagram-platform/instagram-graph-api/reference/ig-hashtag/top-media
- Recently Searched Hashtags: https://developers.facebook.com/docs/instagram-platform/instagram-graph-api/reference/ig-user/recently_searched_hashtags
- App Review per Instagram API: https://developers.facebook.com/docs/instagram-platform/app-review
- Ruoli e test user, modalità app: https://developers.facebook.com/documentation/development/build-and-test/app-roles
- Rate limits Graph API: https://developers.facebook.com/docs/graph-api/overview/rate-limiting/
- Token Instagram (long-lived, refresh): https://developers.facebook.com/documentation/instagram-platform/reference/refresh_access_token
- Politica di raccolta automatica dei dati: https://developers.facebook.com/documentation/development/terms-and-policies/automated-data-collection
- Forum Meta, "API Access for Creator Accounts": https://developers.facebook.com/community/threads/2304038256500777/ (segnalazione singola)
- Codice di esempio (non letto): https://github.com/imakashsahu/Instagram-Graph-API-Python
- Stima rate limit di terzi (non attendibile): https://adaptlypost.com/blog/instagram-api-rate-limit-4800-impressions
- Ricerche precedenti: `04-api-ufficiali.md`, `../social-instagram-tiktok.md`
