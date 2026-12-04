# Community, rischi e legale: Instagram e TikTok con l'AI – ricerca del 2026-12-04

## Sintesi
1. Le rotture più citate riguardano il **cambio dei doc_id GraphQL** di Instagram (documentato in una PR di Instaloader) e la **firma X-Bogus** di TikTok, che a volte degrada a un valore placeholder e fa rispondere il server con HTTP 200 e corpo vuoto. Un fallimento silenzioso è il rischio più concreto.
2. Gli IP di datacenter vengono bloccati subito; gli scraper che funzionano usano browser impersonation o servizi terzi. Le cifre sui limiti (per IP, per ora) arrivano quasi solo da fornitori di proxy e non sono verificate.
3. Gli URL dei video (CDN firmate) scadono in ore o al massimo in un giorno, e spesso richiedono gli stessi cookie o header della sessione che li ha risolti: il file va scaricato subito, non memorizzato come link.
4. Legale: il rischio principale è contrattuale (ToS), non penale. Meta contro Bright Data (2024) e hiQ v. LinkedIn indicano che leggere contenuti pubblici senza login è stato tutelato nei casi USA, ma sono sentenze specifiche. In UE contano GDPR e diritto d'autore (art. 70 e seguenti della legge 633/1941): non ho trovato fonti sufficienti sul caso dell'uso personale.
5. Per un uso personale a basso volume, con un fornitore terzo e senza account propri, il rischio pratico è basso ma non zero. Consiglio: mai account personali o dedicati in automazione, pochi post a settimana, salvare solo i consigli distillati con fonte, cancellare i file video dopo l'analisi.

## Strumenti e fonti
| Fonte / tema | Cosa dice | Data | Stato | Rilevanza per noi |
|---|---|---|---|---|
| Instaloader PR #2706 (GitHub) | Instagram ha reso deprecato il doc_id `8845758582119845` (xdt_shortcode_media); il fix usa `27128499623469141` (PolarisPostRootQuery) | aperta 29/06/2026, unita 26/07/2026 | Verificata [V] (pagina GitHub della PR) | Alta: spiega perché gli scraper restituiscono `null`. Con Apify non tocca a noi |
| Instagram `web_profile_info` | Su un sottoinsieme di profili pubblici risponde HTTP 400 "make sure you are logged in", anche senza sessione | 2026 | Vendor, [NV] | Media: il profilo va letto via attore, non direttamente |
| Login wall Instagram | Il HTML pubblico in alcuni casi mostra solo il muro di login | 2026 | Vendor, [NV] | Media |
| TikTok X-Bogus (issue #1526 su h4ckf0r0day/obscura) | X-Bogus diventa `1` (placeholder) mentre X-Gnarly/msToken restano validi; l'API risponde 200 con corpo vuoto | aperta 11/11/2026; commento del 28/11/2026 [V] | Segnalazione singola su repo di terzi (Obscura) [V], non confermata da altri | Alta: un 200 vuoto va trattato come errore |
| TikTok msToken / X-Gnarly (go-tiktok, carcabot, JWally) | Dipendono da un runtime JavaScript vero; senza msToken valido la richiesta firmata riceve 200 vuoto | 2026 | Comunità, [NV] | Alta per chi scrive scraper proprie; per noi è un problema del fornitore |
| bovi/tiktok-scraper (Apify) | La firma viene riofuscata ogni 2–4 settimane; in quel caso alcune modalità (ricerca, hashtag, commenti) danno errore di "signed probe" | 2026 | Documentazione del fornitore, [NV] | Alta: conferma la necessità di un secondo fornitore |
| clockworks/tiktok-scraper (issue) | Su circa metà dei profili indicati l'attore si ferma | 2026 | Issue Apify, [NV] | Media: controllare le run di prova |
| Apify issue `apify/instagram-reel-scraper` "videoUrl expire time" | Staff Apify ha chiesto chiarimenti; nessuna risposta ufficiale sulla durata | 2026 | Aperta | Alta: il Worker deve scaricare il file subito |
| Apify issue `instagram-tagged-scraper` "videourl expiring" | Stesso problema su un altro attore | 2026 | Aperta | Media |
| Test di comunità sugli URL Instagram | Un link scaduto dopo circa 31 ore, poi 403 | 2026 | Un test, [NV] | Alta: conferma la nostra strategia di download immediato |
| Download TikTok senza cookie | La CDN richiede Referer, Origin e Cookie coerenti; senza, 403. Le fonti discordano sulla durata (da ore a 48 ore) | 2026 | Vendor, [NV] | Alta |
| Proxy residenziali per Instagram/TikTok | Consigliati da quasi tutti i vendor per ridurre i ban | 2026 | Interessati alla vendita, nessun dato misurato | Bassa per noi: non servono con un attore terzo |
| Limiti TikTok (pubblici) | Limiti più stretti nel 2026; "Rate Limit Exceeded" dopo poche richieste senza login | 2026 | Vendor, [NV] | Media |
| Ban da scraping su Instagram | Instagram dichiara team dedicati a rilevare e bloccare pattern di scraping; i ban riguardano l'account o l'IP | Help Center Instagram | Divieto di raccolta automatica confermato [V] su due fonti (copia dei termini 2019 in atti giudiziari e snippet dell'help center); "team dedicati" [NV] | Alta per chi usa account propri |
| Meta contro Bright Data (2024) | Vedi sezione Legale | Gen–feb 2024 | Verificato da più fonti | Alta |
| hiQ v. LinkedIn (9° Circuito, 2022) | Vedi sezione Legale | aprile 2022 | Verificato: ingiunzione preliminare, non sentenza di merito [V] | Media |
| Linee guida EDPB sullo scraping | Vedi sezione Legale | 2026 (versione finale [NV]) | Fonte secondaria | Alta per i dati personali dei creator |
| Termini Meta sulla raccolta automatizzata | Facebook ToS 3.2.3 vieta raccogliere dati con mezzi automatici senza permesso, loggati o no | ToS, data [NV] | Citazione secondaria | Alta |
| Legge 633/1941, art. 70-ter/70-quater/70-septies | 70-ter: ricerca, senza opt-out. 70-quater: generale, con opt-out. 70-septies: stesse regole per l'IA | L. 132/2025, art. 25 | Confermata [V] da due fonti secondarie (il dossier sul 70-ter era errato); testo di legge non letto | Media |

## Dettagli

### Cosa si rompe e perché
- **Instagram**: i doc_id delle query GraphQL cambiano senza preavviso. Gli scraper fai-da-te si rompono in genere ogni poche settimane (stima dei vendor, [NV]). Il sintomo tipico è `null` o una risposta vuota con 200, non un errore: va monitorato il conteggio dei risultati.
- **TikTok**: la firma (X-Bogus, X-Gnarly, msToken, a_bogus) cambia spesso. Il sintomo è un 200 con corpo vuoto. Non esiste un annuncio ufficiale di TikTok su questi cambi.
- **Difese comuni**: impronta TLS e del browser (fingerprinting), controllo dell'IP (datacenter sospetti), JavaScript challenge, CAPTCHA su attività anomale da un singolo IP.
- **Fix citati dalla comunità**: impersonare Chrome (curl_cffi, yt-dlp `--impersonate chrome`), proxy residenziali, aggiornare la libreria. Sono interventi continui: per noi conviene delegarli al fornitore dell'attore e tenerne un secondo come riserva.

### Profili dedicati e rischio di ban
- Le fonti concordano su pochi punti: l'automazione con un account loggato si fa bannare in fretta; IP condivisi o che cambiano spesso fanno scattare il sistema; la creazione di account in modo automatico è vietata dai ToS.
- Il riscaldamento (warm-up) e i ritmi "5–20 secondi tra richieste" sono consigli di vendor senza dati misurati [NV].
- **Per il nostro caso non serve un profilo dedicato**: leggere pagine pubbliche tramite attore non richiede login. Un profilo dedicato andrebbe creato a mano e usato per nulla in automazione. Se un giorno servisse un login, sarebbe un passo da valutare a parte.
- Non ho trovato dati su ban di profili usati solo per lettura tramite terzi. Mancano anche fonti dirette da r/webscraping, r/ClaudeAI e Hacker News (vedi Lacune).

### Durata degli URL video
- Instagram: link CDN firmati, scadenza tra qualche ora e circa 1 giorno. Dopo, 403.
- TikTok: link legati alla sessione che li ha risolti; senza gli stessi header o cookie, 403. Durata incerta (ore o 48 ore).
- Conseguenza: scaricare l'mp4 nello stesso ciclo in cui si riceve il link (già previsto nel nostro piano); se scade, rilanciare l'attore sul singolo post. Non salvare il link come riferimento.

### Aspetti legali
**Termini di servizio.** Instagram e TikTok vietano la raccolta automatica non autorizzata. Il testo di Instagram citato da fonti secondarie vieta "creare account o accedere/raccogliere informazioni in modo automatico senza permesso espresso" (testo confermato da due fonti indipendenti per il 2019; versione 2026 ancora [NV], help center non raggiungibile da qui). I ToS sono un contratto: la conseguenza è il blocco dell'account o, in casi estremi, una causa civile, non una sanzione penale. Fonte: Help Center Instagram. TikTok: una fonte di tracciamento (ConductAtlas, copia datata 2026-05-05) riporta la clausola che vieta di estrarre dati con mezzi automatici senza approvazione scritta di TikTok USDS Joint Venture; testo primario non raggiunto [NV].

**Meta contro Bright Data (2024).** Il giudice Chen (N.D. Cal.) ha concesso a Bright Data il giudizio sommario nel gennaio 2024: i termini di Meta regolano "l'uso" dei prodotti da parte di chi è iscritto, quindi lo scraping senza login di dati pubblici non è coperto dal divieto. Il giudice ha anche respinto l'argomento di Meta sulla clausola di sopravvivenza; la distinzione Facebook/Instagram che avevo scritto non è verificata [NV]. A febbraio 2024 Meta ha ritirato la causa (TechCrunch, 26/02/2024) [V]; che sia stata senza pregiudizio e che Meta abbia rinunciato all'appello è [NV] (una sola fonte, un post LinkedIn). La sentenza è specifica: non stabilisce che ogni scraping di dati pubblici sia lecito. Bright Data la presenta come una vittoria ampia; il testo della decisione è più stretto.

**hiQ v. LinkedIn.** Il 9° Circuito (aprile 2022) ha confermato un'ingiunzione preliminare: il CFAA probabilmente non si applica allo scraping di dati pubblici LinkedIn [V]. Non è una sentenza di merito. Il caso si è poi chiuso a favore di LinkedIn su un punto contrattuale (violazione dello User Agreement) [NV]. Una fonte meno autorevole parla di un accordo da 500.000 dollari e della chiusura di hiQ [NV].

**Meta, termini sulla raccolta automatizzata.** Il divieto (Facebook ToS 3.2.3) copre la raccolta con mezzi automatici senza permesso, loggati o no. Una fonte secondaria (Thunderbit) indica che le Automated Data Collection Terms di Meta, efficaci dal 7 ottobre 2024, vietano bot e scraper senza permesso scritto: testo primario non raggiunto [NV]. Nel 2026 Meta ha aggiornato i termini commerciali per i siti aziendali (efficaci dal 30 ottobre 2026, fonti secondarie [NV]): riguarda Meta che scansiona, non chi scansiona Meta.

**Diritto d'autore (Italia e UE).**
- Un reel è un'opera audiovisiva protetta. Scaricare l'mp4 è una riproduzione. Analizzarlo a fini di studio personale senza diffonderlo è un uso a basso impatto, ma non ho trovato fonti che dicano esplicitamente che rientri nelle eccezioni.
- L'art. 70-ter (ricerca scientifica, per organismi di ricerca) non ha opt-out [V]. L'art. 70-quater (estrazione generale, anche commerciale) ammette l'estrazione solo se i titolari non hanno riservato l'uso [V]. Il 70-septies (introdotto dalla L. 132/2025, art. 25) applica le stesse regole alle estrazioni fatte con sistemi di IA [V]. Il testo dell'art. 70 sull'uso personale non l'ho trovato [NV]: va letto su Normattiva.
- Regola prudente: conservare i consigli distillati con autore, link e data; non conservare trascrizioni integrali; cancellare i file video dopo l'analisi; non ridistribuire il materiale.

**GDPR.**
- Il nome utente, la didascalia e il volto di un creator sono dati personali. Lo scraping di contenuti pubblici non li rende fuori dal GDPR.
- Le linee guida EDPB sullo scraping (2026, fonte secondaria, versione finale [NV]) indicano: base giuridica di interesse legittimo (art. 6(1)(f)) con test caso per caso; il blocco tecnico (robots.txt, login) pesa nel test; l'esenzione dall'informativa individuale (art. 14(5)(b)) non va usata in modo sistematico.
- L'esenzione per uso domestico (art. 2(2)(c)) non è stata verificata per lo scraping; per un servizio che raccoglie dati di terzi a fini di un'app personale è un punto da chiarire [NV].
- Pratica: nel database tenere il minimo (handle, titolo, URL, data, consiglio estratto); non raccogliere commenti, follower o dati dei commentatori; cancellare su richiesta del creator.

## Novità e tendenze
- Gli scraper di terze parti (Apify, ScrapeCreators, SociaVault, EnsembleData) si spostano dall'HTML al GraphQL e alla firma riprodotta in browser. Le rotture sono frequenti e il fornitore le corregge: serve un secondo fornitore.
- Diverse fonti (vendor) segnalano limiti più stretti di TikTok sugli endpoint pubblici nel 2026 [NV].
- Meta ha rivisto i termini nel 2026 (vedi Legale) [NV].
- Più che ban su larga scala, le fonti parlano di blocchi di account e IP quando un account loggato è in automazione.

## Cosa consiglio (uso personale, basso volume)
1. **Nessun account personale e nessun account dedicato in automazione.** Il login non serve per la lettura pubblica tramite attore. Non automatizzare la creazione di account.
2. **Solo fornitori terzi per il recupero dei post.** Niente scraping diretto dal Worker o da datacenter. Tenere un secondo fornitore come riserva (il piano già prevede questo).
3. **Basso volume:** poche decine di post a settimana; tetto di spesa per run (già `maxTotalChargeUsd=0.5`); 2 run a settimana come nel piano attuale.
4. **Trattare il vuoto come errore.** Se un attore restituisce 0 elementi o un video senza `videoUrl`, registrare un allarme e non segnare la coda come completata. Controllare con cadenza il conteggio "N post trovati".
5. **Download immediato.** Scaricare l'mp4 nello stesso ciclo; se 403, rilanciare il singolo post; non memorizzare il link.
6. **Dati minimi.** Salvare solo consigli distillati con autore, link, data e tag. Cancellare l'mp4 dopo l'analisi, o non conservarlo. Nessuna trascrizione integrale nel repository (già previsto nelle regole del progetto).
7. **Rimozione su richiesta.** Un creator che chiede di essere tolto va rimosso dal database e dalla watchlist.
8. **Decisione dell'utente.** Il rischio residuo (ToS, copyright, GDPR) è basso ma non nullo. Va comunicato all'utente come scelta consapevole, non come un punto già risolto. Non ho trovato un parere legale: se l'app diventasse pubblica o usata da altri, andrebbe rivisto.

## Lacune (cosa non ho potuto verificare)
- **Reddit (r/webscraping, r/ClaudeAI, r/n8n, r/automation, r/SaaS) e Hacker News: non raggiungibili** da questo ambiente (il dominio reddit.com è bloccato dal web search). Le fonti sono blog di vendor, documentazione e issue GitHub/Apify. Da rifare appena il dominio è accessibile.
- **X/Twitter e forum Apify**: non cercati direttamente per questa sessione; le issue Apify citate vengono dalle ricerche generiche.
- **developers.facebook.com non risolto** dalla rete di questo ambiente: il testo esatto dei termini Meta sulla raccolta automatizzata non è verificato.
- **Testo dell'art. 70 L. 633/1941** non trovato.
- **Durata esatta URL TikTok**: fonti contraddittorie.

## Verifica ondata 2 (2026-12-04)

Limite incontrato: il budget di ricerca web del turno (200 chiamate, condiviso tra agenti) si è esaurito. Hanno funzionato 9 ricerche web e 2 pagine (GitHub). Non si risolvono da qui: eur-lex.europa.eu, normattiva.it, brocardi.it, help.instagram.com, hn.algolia.com, edpb.europa.eu, opentermsarchive.org, conductatlas.com, techcrunch.com. Quindi sono **circa 11 ricerche effettive, non le 20 richieste**. Reddit non è stato cercato. Non sono un avvocato: le voci legali sono riportate con le fonti, da verificare con un professionista.

| Affermazione | Esito | Fonte | Nota |
|---|---|---|---|
| Instaloader PR #2706: doc_id `8845758582119845` deprecato, fix con `27128499623469141` (PolarisPostRootQuery) | Confermata | github.com/instaloader/instaloader/pull/2706 | Aperta 29/06/2026, unita 26/07/2026 |
| TikTok, issue #1526: X-Bogus diventa `1`, risposta 200 con corpo vuoto | Confermata (segnalazione singola) | github.com/h4ckf0r0day/obscura/issues/1526 | Aperta 11/11/2026, citata il 28/11/2026. Il repo è di un browser di terzi (Obscura), non di un fornitore. Nessuna seconda fonte |
| Instagram: divieto di raccolta automatica "senza permesso espresso" | Confermata per il testo 2019; versione attuale NV | Copia dei termini in atti giudiziari (lb7.uscourts.gov, 2019); snippet di help.instagram.com | Due fonti indipendenti per il testo storico |
| Instagram: account limitato e segnalato per scraping | Confermata (una fonte) | Snippet di help.instagram.com | Nessun dato sulla frequenza dei ban |
| Instagram: "team dedicati" a rilevare lo scraping | Ancora NV | - | Non trovato |
| TikTok: termini vietano la raccolta automatica senza approvazione scritta | Ancora NV | ConductAtlas e una testata (secondarie), copia del 08/2024 | Testo primario non raggiunto. Le fonti secondarie concordano |
| Meta, termini: divieto di raccolta automatica (ToS 3.2.3) | Ancora NV | Solo citazione secondaria | Testo ufficiale non raggiunto |
| Meta v. Bright Data: decisione del giudice Chen il 23/01/2024, N.D. Cal. 3:23-cv-00077 | Confermata | Più fonti di stampa e studi legali (MediaPost, Courthouse News, Bloomberg Law, Quinn Emanuel) | Sentenza su caso specifico |
| Meta v. Bright Data: i termini valgono per chi è loggato; lo scraping di dati pubblici da non loggati non è coperto | Confermata | Più fonti come sopra | Non dice che ogni scraping pubblico sia lecito |
| Meta v. Bright Data: clausola di sopravvivenza respinta | Confermata in generale. Distinzione Facebook/Instagram: NV, corretta nel testo | Più fonti come sopra | Il dossier aveva scritto "per Instagram non c'era": non verificato |
| Meta ritira la causa nel febbraio 2024 | Confermata | Titolo TechCrunch del 26/02/2024 | - |
| Meta rinuncia all'appello e ritiro "senza pregiudizio" | Ancora NV | Solo un post LinkedIn | - |
| hiQ v. LinkedIn, 9° Circuito 2022 | Confermata, ma è un'ingiunzione preliminare | Studio legale (ropesdataphiles) | Corretto nel testo |
| hiQ: accordo da 500.000 dollari, chiusura con LinkedIn su violazione contrattuale | Ancora NV | - | Non trovato |
| Art. 70-ter L. 633/1941: solo ricerca, senza opt-out | Confermata. **Correzione**: il dossier diceva "salvo opt-out" | Brocardi (snippet), commentari | Testo di legge non letto |
| Art. 70-quater: estrazione generale, con opt-out | Confermata | Brocardi (snippet), commentari | Testo della Direttiva art. 4(3) non letto (EUR-Lex non raggiungibile) |
| Art. 70-septies (L. 132/2025, art. 25): stesse regole per l'IA | Confermata | Brocardi, Hogan Lovells, IusLetter (snippet) | Il decreto D.Lgs. 177/2021 non è stato aperto |
| Art. 70 L. 633/1941, uso personale | Ancora NV | - | Normattiva e Brocardi non raggiungibili |
| AI Act art. 53(1)(c): i fornitori di modelli GPAI devono rispettare l'opt-out dell'art. 4(3) | Confermata da commenti | Commentari e materiali UE (snippet) | Testo del Regolamento non letto |
| Opt-out in linguaggio naturale nei termini è "leggibile da macchina" (sentenza tedesca) | Ancora NV | Un solo riassunto | Non è un caso verificato |
| EDPB, linee guida sullo scraping: stato finale e contenuti | Ancora NV | Link EDPB non raggiungibile | Il nome del file (`v1`, 2026-07) fa pensare a una versione di consultazione [NV] |
| Hacker News: discussioni su Instagram scraping e TikTok scraper bloccati | Non verificabile | hn.algolia.com non risolve da qui; la ricerca generale non ha trovato discussioni HN | Da rifare |
| Reddit (r/webscraping, r/ClaudeAI) | Non verificabile | Non cercato: budget esaurito | Da rifare |

**Domande aperte dopo questa verifica**
- Testo attuale dei termini Instagram e TikTok (help.instagram.com, TikTok legal).
- Testo di Direttiva 2019/790 art. 4 e D.Lgs. 177/2021 su EUR-Lex e Normattiva.
- Stato finale delle linee guida EDPB, e se l'uso personale rientra nell'art. 2(2)(c) GDPR.
- Durata degli URL TikTok e Instagram (resta una questione di fonti contrastanti).
- Discussioni della community su HN e Reddit.

## Verifica ondata 2-bis (2026-12-04)

Budget: 9 ricerche web su 15 e 4 pagine lette (GitHub, social-vision, SousVid, ClawdBites). Non raggiungibili da questo ambiente (DNS bloccato): eur-lex.europa.eu, legislation.gov.uk, tiktok.com, help.instagram.com, tikneuron.com. Per chiuderle serve abilitarle nella rete della sessione. Non sono un avvocato: le voci legali restano con la fonte.

| Affermazione | Esito | Fonte | Nota |
|---|---|---|---|
| Instagram ToS: divieto di raccolta automatica "senza permesso espresso" | Risolta per il testo 2019; versione 2026 ancora NV | Copia in atti giudiziari (lb7.uscourts.gov, 2019) e snippet help center | Help center non apribile |
| TikTok ToS: divieto di estrazione automatica senza approvazione scritta | Parziale: fonte terza, testo primario NV | ConductAtlas (ultimo aggiornamento dichiarato 2026-05-05); copia US 08/2024 (GMU) | Anche i termini pubblicitari (TikTok Promote, TikTok One) vietano lo scraping |
| Meta: Automated Data Collection Terms, efficaci dal 7/10/2024 | Parziale, testo primario NV | Thunderbit (secondaria) | Meta non ha messo nei termini una clausola sul rispetto di robots.txt (Nieman Lab, snippet) |
| Direttiva 2019/790 art. 4: testo e opt-out | Struttura confermata; testo NV | Commentari (snippet): eccezione TDM salvo riserva espressa dei diritti | EUR-Lex non raggiungibile. La formula "leggibile da macchina" non è stata letta nel testo ufficiale |
| Meta: opt-out TDM dichiarato | Non trovato [NV] | Meta indica robots.txt come canale; crawler meta-externalagent (fonte secondaria) | Non ho letto robots.txt di Instagram |
| TikTok: opt-out TDM dichiarato | Non trovato [NV] | robots.txt esiste (contenuto non letto); opt-out AI training via impostazioni e modulo (Redact, secondaria) | Nessun effetto sul training dichiarato |
| AI Act art. 53(1)(c) e Code of Practice | Quadro risolto; testo del Regolamento NV | Commentari e materiali UE (snippet) | L'obbligo è del fornitore del modello GPAI, non dell'utente. Per uso personale questa norma non crea obblighi diretti (mia lettura, non parere legale) |
| TikNeuron: prezzo | Parziale | TrustMRR (terza parte): Free 20 crediti; Pro 7,49 $/mese, 500 crediti; Business 24 $/mese, 1.800 crediti | tikneuron.com non raggiungibile. Non chiaro se l'MCP ha un costo a parte |
| social-vision: motore di trascrizione | Ancora NV | Pagina GitHub: "sceglie il miglior motore"; topic "whisper" | Nessuna chiave richiesta (dichiarato). Codice in scripts/ non letto |
| SousVid: stato | Parziale | GitHub: MIT, 18 stelle, 20 commit, nessuna data | Chiave OpenRouter richiesta; se la didascalia contiene la ricetta, salta Whisper. Data ultimo commit NV |
| ClawdBites: stato | Parziale | GitHub kylelol/clawdbites: MIT, 0 stelle, 8 commit, Whisper locale senza chiave | Chiave del modello visione NV. ClawHub segnala lo skill come sospetto (snippet): leggere il codice prima di usarlo |

Domande aperte: abilitare eur-lex, tiktok.com, help.instagram.com, tikneuron.com; leggere robots.txt di Instagram; leggere scripts/ di social-vision per il motore.

## Fonti (URL)
- Instaloader PR #2706 (doc_id): https://github.com/instaloader/instaloader/pull/2706
- Issue TikTok X-Bogus (obscura #1526): https://github.com/h4ckf0r0day/obscura/issues/1526
- go-tiktok (msToken/X-Gnarly): https://github.com/go-tiktok/tiktok
- JWally/dfp-redteam-tiktok-web (nota su X-Bogus): https://github.com/JWally/dfp-redteam-tiktok-web
- Issue Apify videoUrl expire (instagram-reel-scraper): https://apify.com/apify/instagram-reel-scraper/issues/videourl-expire-time-1Y3jrSQQiDdSPij5k
- Issue Apify videoUrl expiring (instagram-tagged-scraper): https://apify.com/apify/instagram-tagged-scraper/issues/videourl-expiring-af-ZFpbKX4Nh2hMHNP0S
- Issue Apify clockworks/tiktok-scraper (stop su metà profili): https://apify.com/clockworks/tiktok-scraper/issues/i-want-to-scrape-cer-fLSo5opFhTvFQLnXS
- Attore bovi/tiktok-scraper (nota su firma ogni 2–4 settimane): https://apify.com/bovi/tiktok-scraper
- Help Center Instagram (scraping): https://help.instagram.com/740480200552298
- Meta v. Bright Data, sintesi: https://www.quinnemanuel.com/the-firm/news-events/client-alert-meta-v-bright-data-significant-decision-for-web-scraping-industry/
- Meta v. Bright Data, fine del caso: https://techcrunch.com/2024/02/26/meta-drops-lawsuit-against-web-scraping-firm-bright-data-that-sold-millions-of-instagram-records
- hiQ v. LinkedIn (9° Circuito, 2022): https://www.ropesdataphiles.com/2022/04/ninth-circuit-affirms-preliminary-injunction-in-hiq-labs-inc-v-linkedin-corporation-reasoning-that-cfaa-is-unlikely-to-bar-access-to-public-linkedin-data/
- EDPB, linee guida sullo scraping (sintesi di studio legale): https://www.reedsmith.com/our-insights/blogs/technology-law-dispatch/102nbqu/edpb-web-scraping-guidelines-for-ai-making-the-impossible-possible/
- EDPB, documento (2026-07): https://www.edpb.europa.eu/system/files/2026-07/edpb_guidelines_2020603_webscraping_v1_en_0.pdf
- Brocardi, legge 633/1941 art. 70-ter: https://brocardi.it/legge-diritto-autore/titolo-i/capo-v/sezione-i/art70ter.html
- Brocardi, art. 70-quater: https://www.brocardi.it/legge-diritto-autore/titolo-i/capo-v/sezione-i/art70quater.html
- Brocardi, art. 70-septies: https://brocardi.it/legge-diritto-autore/titolo-i/capo-v/sezione-i/art70septies.html
- Termini Meta, raccolta automatizzata (citazione secondaria): https://conductatlas.com/platform/meta/meta-terms-of-service/provision/CA-P-017687/no-automated-data-collection-without-permission/
- Vendor (non affidabili da soli, usati solo per indicare tendenze): https://scrapfly.io/blog/posts/how-to-scrape-instagram ; https://dev.to/olams/scraping-instagram-without-getting-banned-what-actually-works-in-2026-3jfh ; https://dev.to/agenthustler/best-tiktok-scrapers-in-2026-which-apify-actor-actually-works-3h01
- (ondata 2) Instaloader PR #2706, verifica diretta: https://github.com/instaloader/instaloader/pull/2706
- (ondata 2) Obscura issue #1526, verifica diretta: https://github.com/h4ckf0r0day/obscura/issues/1526
- (ondata 2) Copia dei termini Instagram 2019 in atti giudiziari: https://www.lb7.uscourts.gov/documents/19-1861URL1Termsofuse.pdf
- (ondata 2) Meta v. Bright Data, decisione del 23/01/2024 (MediaPost): https://www.mediapost.com/publications/article/392920/judge-sides-against-meta-in-battle-over-scraping-p.html
- (ondata 2) Meta v. Bright Data, ritiro della causa (TechCrunch, titolo): https://techcrunch.com/2024/02/26/meta-drops-lawsuit-against-web-scraping-firm-bright-data-that-sold-millions-of-instagram-records
- (ondata 2) Meta v. Bright Data, analisi del giudice Chen (Eric Goldman, guest post): https://blog.ericgoldman.org/archives/2024/01/game-on-bright-data-scores-major-victory-in-web-scraping-dispute-with-meta-guest-blog-post.htm
- (ondata 2) Hogan Lovells, copyright e nuova legge italiana sull'IA: https://www.hoganlovells.com/en/publications/copyright-provisions-in-the-new-italian-ailaw-reinforcing-human-authorship-and-text-and-data-mining
- (ondata 2) Confcommercio Milano, estratto L. 633/1941: https://www.confcommerciomilano.it/export/sites/unione/doc/supporto_legale/servizi_argomenti_legali/2025/Allegati/news47_Estratto-Legge-633-del-1941.pdf

Ondata 2-bis (fonti aggiunte):
- https://help.instagram.com/581066165581870 (snippet)
- https://www.lb7.uscourts.gov/documents/19-1861URL1Termsofuse.pdf
- https://conductatlas.com/platform/tiktok/tiktok-terms-of-service/prohibition-on-scraping-and-data-extraction/
- https://www.law.gmu.edu/assets/files/academics/schedule/2024/fall/law102_r04_first_reading_part_two.pdf
- https://ads.tiktok.com/help/article/tiktok-promote-terms
- https://thunderbit.com/blog/is-scraping-instagram-legal
- https://www.niemanlab.org/legal-experts-warn-metas-new-terms-still-grant-broad-scraping-permissions-despite-language-changes
- https://redact.dev/blog/how-to-opt-out-of-tiktoks-ai-training
- https://digital-strategy.ec.europa.eu/en/faqs/stakeholder-consultation-ai-and-copyright-compliance
- https://www.cliffordchance.com/insights/resources/blogs/ip-insights/2025/10/copyright-compliance-under-the-eu-ai-act-for-gpai-model-providers.html
- https://trustmrr.com/startup/tikneuron
- https://github.com/Shivang0/social-vision
- https://github.com/leshicodes/SousVid
- https://github.com/kylelol/clawdbites
- https://clawhub.ai/kylelol/clawdbites (snippet della scansione)
