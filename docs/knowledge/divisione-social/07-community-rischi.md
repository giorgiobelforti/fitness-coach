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

## Ondata 5: fonti nuove (YouTube, Gemini, Skool, podcast) – 2026-12-04

Non sono un avvocato: sotto ci sono le fonti e le letture. Da far verificare da un professionista prima di qualunque uso diverso da quello personale.

**Limite di questa ondata.** Le pagine ufficiali (developers.google.com, www.youtube.com, www.skool.com, substack.com, ai.google.dev) non si risolvono dalla rete della sessione (errore DNS). Quindi il testo primario di YouTube, Gemini, Skool e Substack non è stato letto: qui ci sono snippet di ricerca e fonti secondarie. Per chiudere i [NV] serve abilitare questi domini nella rete della sessione. archive.org non è stato provato. Ricerche web usate: 12 su 18.

| Affermazione | Esito | Fonte | Nota |
|---|---|---|---|
| YouTube API: dati come titoli, nomi creator, descrizioni e testo dei commenti devono seguire la regola di refresh e cancellazione ogni 30 giorni (Sez. III(4)) | Confermata da snippet [V], testo primario NV | Pagina "derived metrics policy" (developers.google.com) | Il limite è sul dato grezzo dell'API, non sull'analisi |
| YouTube API: metriche statistiche (views, like, iscritti, commenti) e metriche derivate (es. sentiment) conservabili fino a 36 mesi, solo con l'accettazione dell'emendamento | Confermata da snippet [V], condizioni NV | Developer Policies e pagina derived metrics | Richiede di accettare l'emendamento; vale per il client accettato |
| YouTube API: divieto di creare metriche che sostituiscono o modificano i dati restituiti dall'API | Confermata da snippet [V] | Developer Policies | Se combiniamo dati YouTube con altri dati, va detto chiaramente all'utente |
| YouTube API: divieto di addestrare modelli AI con i dati API | NON TROVATO [NV] | Nessun clausola trovata nelle ricerche | Non concludere che è permesso: il silenzio non è un via libera |
| YouTube API: download per uso offline fuori da YouTube Premium vietato; niente modifica audio/separazione | Snippet [V], testo primario NV | Developer Policies (snippet) | Vale per le app che usano l'API |
| YouTube ToS (consumo): vietato accesso con mezzi automatici (robot, scraper) salvo eccezioni (motori di ricerca che rispettano robots.txt, permesso scritto) | Confermata da snippet [V] (versione UK) | youtube.com/static/terms (snippet) | Versione attuale USA/IT NV |
| YouTube ToS: download solo se YouTube mostra un link "download" | Versione 2017 archiviata [V], versione attuale NV | Wayback Machine (snippet) | Testo vecchio: non usarlo come regola attuale |
| YouTube: trascrizioni e caption, regole specifiche | NON TROVATO [NV] | - | Lacuna aperta |
| Gemini API: accetta URL YouTube come input video; nessuna sezione YouTube specifica nei termini aggiuntivi | Dal forum sviluppatori [NV]; pagina docs non aperta | discuss.ai.google.dev (2 thread) | Lo staff ha rimandato a un parere scritto, non ha dato una risposta |
| Gemini API, termini aggiuntivi (archivio 10/2025): l'utente è responsabile dei contenuti generati e del loro uso | Confermata da snippet [V] | ai.google.dev/gemini-api/terms-archive (versione 07/10/2025) | Versione attuale NV |
| Gemini API, uso dei dati: nel piano gratuito Google usa input e output per migliorare i prodotti; nel piano a pagamento no | Confermata da snippet [V] (archivio 2025) | Stessa fonte | Decisivo: vedi "Cosa consiglio" |
| Gemini API: chi passa un URL YouTube deve avere i diritti sul video | Irrisolto [NV] | Forum, senza risposta definitiva | Lacuna aperta |
| Skool: la Platform Policy vieta scraping ed eccessiva automazione | Confermata da snippet [V] | help.skool.com/article/179-platform-policy | Termini completi NV; "download in blocco" vietato: solo affermazione di un vendor [NV] |
| Skool: i creator mantengono la proprietà dei loro contenuti | Secondaria [NV] | Blog di un vendor (CopyrightShark) | Non verificata sulla pagina Skool |
| Skool: diversi attori Apify vendono "downloader" di contenuti Skool | Dato di mercato [V] | Pagine Apify | Non è un parere legale: sono prodotti di terzi |
| Substack ToS: vietato "crawl", "scrape", "spider" di pagine e dati con mezzi manuali o automatici | Confermata da tracker secondario [NV] | ConductAtlas (copia) | Testo Substack NV |
| Substack: il creator può disattivare l'uso dei suoi contenuti per addestrare modelli AI; vale solo per gli strumenti AI che rispettano l'impostazione | Confermata da supporto Substack (snippet) [V] | support.substack.com/hc/en-us/articles/20382615953556 | Un vendor dice che aggiunge una regola robots.txt: NV |
| Alcune newsletter vietano l'uso per addestrare AI o strumenti AI senza permesso scritto | Clausole di singoli creator [V] (snippet) | Pagine tos di newsletter | Vale per quella newsletter, non per tutta la piattaforma |
| Art. 70-quater L. 633/1941: estrazione di testo e dati da reti o banche dati a cui si ha accesso legittimo, salvo art. 70-ter | Confermata [V] (snippet Brocardi) | brocardi.it (art. 70-quater) | Il testo della riserva espressa (opt-out) non è stato letto |
| Art. 70-septies (L. 132/2025): l'estrazione con sistemi di IA segue gli artt. 70-ter e 70-quater | Confermata [V] (snippet) | brocardi.it (art. 70-septies) | Già nel dossier precedente |
| Art. 70 L. 633/1941, uso personale (trascrivere e riassumere per sé) | NON TROVATO [NV] | - | Non concludere: serve il testo vigente su Normattiva |
| TDMRep: opt-out con header `tdm-reservation: 1`; file `/.well-known/tdmrep.json`; `tdm-policy` può puntare a una policy | Confermata [V] (pagina W3C Community Group, rapporto finale 2024) | w3.org/community/reports/tdmrep | Che il file JSON abbia la priorità sull'header è NV (fonte secondaria dice il contrario per la forza) |
| TDMRep: nessun crawler maggiore ha pubblicamente promesso di rispettarlo come robots.txt | Secondaria [NV] | Guida di un vendor | Non verificato |
| Meta-tag `noai`: proposto ma non standard | Confermata dal gruppo TDMRep [V] | W3C TDMRep | Non è uno standard |
| Google-Extended (token robots.txt): `User-agent: Google-Extended` + `Disallow: /` blocca l'uso per addestrare Gemini e per il grounding; non incide sulla ricerca Google | Confermata da snippet [V]; pagina Google non aperta [NV] | developers.google.com/crawling/docs/google-extended (snippet) | Non retroattivo |
| IETF AIPREF (robots.txt e header per preferenze AI): bozze in corso, nessuno standard | Confermata [V] (bozze) | ietf.org (bozze 2025-2026) | Non ancora uno standard |
| Come un crawler rileva l'opt-out TDM (in pratica) | Parziale [NV] | Nessuna fonte affidabile sul rilevamento dei crawler | Pratica sotto (controllo esplicito) |

**Rispetto dell'opt-out TDM in pratica (cosa controllare, in ordine).** Metodo di verifica, non parere legale:
1. `robots.txt` del dominio: cercare il token `Google-Extended` e altri token AI (`GPTBot`, `CCBot`, ecc.) con `Disallow`. Cercare anche regole generali `Disallow` sui percorsi che ci interessano.
2. `/.well-known/tdmrep.json`: se presente, leggere le regole (`tdm-reservation: 1` = riserva).
3. Header HTTP della pagina: `tdm-reservation: 1` e `tdm-policy` (una richiesta HEAD o GET).
4. Meta tag nella pagina: `<meta name="tdm-reservation" content="1">`, `<meta name="robots" content="noai">`. Il `noai` non è standard, ma va letto come segnale.
5. Termini del sito o della newsletter: cercare "AI", "training", "scrap", "crawl".
Se uno qualsiasi dei segnali riserva il diritto, non recuperare il testo per l'app. Se il sito non dichiara nulla, resta il rischio residuo (vedi sopra). Nessuna di queste fonti dice che i crawler obbediscono sempre: il controllo è un atto di correttezza, non una garanzia.

**Cosa consiglio (regole pratiche per l'app, uso personale)**
1. **Gemini: usare il piano a pagamento** (o un account di fatturazione) per ogni chiamata che contiene contenuti di terzi, come da termini archiviati 2025 [V]. Nel piano gratuito Google può usare input e output per migliorare i prodotti. Confermare sul testo attuale prima di attivarlo. Non mandare dati personali nostri nelle chiamate.
2. **YouTube API: tenere solo i metadati minimi** (ID, titolo, canale, data, durata) e cancellarli entro 30 giorni (refresh). I numeri aggregati (view, like) possono restare fino a 36 mesi solo se accettiamo l'emendamento; per l'app non serve.
3. **Niente download offline e niente modifica audio** attraverso l'API. Per le trascrizioni: non trovato un permesso esplicito [NV]. Trattare le trascrizioni come contenuto altrui: salvare solo consigli distillati con autore, link e data.
4. **Skool: nessuno scraping e nessun download in blocco.** Si usano solo contenuti visibili a un utente autorizzato, e solo con un account dedicato (mai il principale). Un downloader Apify su Skool non è un via libera: è un prodotto di terzi. Da evitare fino a parere.
5. **Substack e blog: rispettare subito la riserva.** Controllare robots.txt, tdmrep.json, header e meta prima di ogni recupero. Se c'è riserva, non recuperare. Se la newsletter vieta l'AI nei termini, non usarla.
6. **Podcast: trascrizione e riassunto solo per uso personale**, senza ripubblicare il testo. La base giuridica dell'uso personale (art. 70 e art. 68) non è verificata [NV]: da leggere su Normattiva prima di ampliare l'uso.
7. **Prova di conformità.** Per ogni fonte salvare nel database la data del controllo e l'esito dei segnali (robots, tdmrep, header, termini). Così si può dimostrare cosa si è verificato e quando.
8. **Rimozione su richiesta** del creator: cancellare i consigli e i metadati collegati.
9. **Decisione dell'utente.** Le fonti nuove aumentano il rischio contrattuale (ToS di YouTube, Gemini, Skool, Substack) più che quello penale. Va comunicato come scelta consapevole. Da rivedere prima di qualunque uso pubblico.

**Domande aperte.** Abilitare developers.google.com, youtube.com, skool.com, substack.com, ai.google.dev. Leggere Normattiva (art. 70 e art. 68 L. 633/1941). Verificare la riserva opt-out dell'art. 70-quater nel testo di legge. Sapere se la trascrizione di un video altrui è un "uso" coperto dai termini YouTube.

## Voci dalla community, giugno–dicembre 2026 (ondata 6)

Ricerca del 2026-12-04: 16 ricerche web e 2 pagine (1 letta, 1 non risolta: apify.com non raggiungibile da questa rete). Hacker News: nessun Show HN 2026 su Instagram, TikTok o trascrizioni trovato; una sola pagina HN, vecchia. Reddit, X e Bluesky: non raggiunti (nessun risultato utile). Quasi tutte le voci 2026 vengono da blog di fornitori, quindi sono indicazioni, non prove.

| Data | Fonte | Piattaforma | Cosa dice |
|---|---|---|---|
| 29/06 – 26/07/2026 | PR #2706 instaloader | GitHub | [V] doc_id Instagram cambiato (già nel dossier). Fix unito il 26/07 |
| 2026, data NV | Scrapfly, panoramica scraper open source | Blog (vendor) | Scraper self-hosted si rompono ogni 2–4 settimane per il cambio di doc_id. Instaloader v4.15.3, ultimo commit 26/07/2026 [NV] |
| Apr 2026 | socialcrawl.dev | Blog (vendor) | Doc_id ruotano ogni 2–4 settimane; librerie HTTP bloccate da fingerprint TLS. Cifra del vendor [NV] |
| 2026, data NV | Issue Apify instagram-scraper "Request blocked" | Apify | Reels di profili pubblici bloccati; l'attore riprova con nuove sessioni [NV] |
| 25/11/2026 (da snippet) | Changelog Apify instagram-scraper | Apify | Fix per più attori Instagram, incluso hashtag [NV]: pagina non aperta, apify.com non raggiungibile |
| 2026, data NV | Docs Apify instagram-scraper | Apify | Con `sessionCookie` di un account loggato la copertura migliora. Non usare: è un account personale [V snippet] |
| 2026, data NV | Vari (Apify, Scrapfly, Cyberyozh) | Blog | Hashtag pubblici richiedono login; script HTTP semplici non funzionano più [NV] |
| 11/11/2026, commento 28/11 | Obscura issue #1526 | GitHub | [V] X-Bogus = 1, risposta 200 vuota (già nel dossier). Segnalazione singola |
| Luglio 2026 | Thunderbit (guida) | Blog (vendor) | La maggior parte degli scraper TikTok su GitHub è morta: 403 e output zero [NV] |
| Metà 2026 | davidteather/TikTok-Api (release) | GitHub | Progetto ancora mantenuto; avverte che TikTok blocca le richieste, servono proxy o browser [NV] |
| 11–13/03/2026 | yt-dlp issue #16199 (letta) | GitHub | [V] TikTok "Unable to extract universal data for rehydration". Chiusa come risolta con PR #16223 in due giorni. Fuori finestra, ma mostra che yt-dlp si corregge in fretta |
| Agosto 2026 | VideoProc (guida) | Blog (vendor) | Errore 403 di yt-dlp, ma su YouTube, non TikTok. Il rimedio è aggiornare [NV] |
| 2026, data NV | yt-dlp e gallery-dl (issue) | GitHub | Per TikTok 403: impersonare Chrome (`--impersonate`, curl-cffi) o usare i cookie del browser. Fonti singole [NV] |
| 2026, data NV | Supadata, feedback board | Utente | Una segnalazione: crediti 101/100 e richieste bloccate. Un solo caso [NV] |
| 2026, data NV | Confronto di un concorrente su Supadata | Blog (concorrente) | Risposta HTTP 206 ("trascrizione non disponibile") addebitata a 1 credito; richieste in timeout contate [NV] |
| 2026, data NV | G2, ScrapeCreators | G2 | Utenti: facile da automatizzare, ma più caro di alternative. Blog del vendor dichiara il proprio conflitto di interessi |
| 14/02/2026 (ultimo aggiornamento) | fahimai.com, recensione ScrapeCreators | Blog | Solo intestazione letta: conclusioni non verificate [NV] |
| 2026, data NV | G2 e Trustpilot, Windsor.ai | G2, Trustpilot | G2 4.4 (88 recensioni) e 4.5 (76). Lamentele ricorrenti su fatturazione, rimborsi e rinnovi; poi supporto e connettori apprezzati [NV] |
| 28/04/2026 | Resident, articolo su visualizzatori anonimi | Blog | Instagram: profili privati restano bloccati; le storie richiedono login. Nessuna funzione nativa per vedere le storie senza account [NV] |
| 07/01/2026 (da snippet) | daily.dev | Notizia | Dataset di 17,5 milioni di record Instagram pubblicato su un forum di data breach [NV]. Contesto, non prova di scraping |
| 2026, data NV | Vari (vendor, TikTok API) | Blog | API ufficiale TikTok: app review richiesta, costo zero dichiarato, token che scadono in 24 ore, Research API solo per ricercatori qualificati [NV] |

### Cinque conclusioni pratiche
1. **TikTok via yt-dlp: nessuna rottura nuova nel periodo.** L'unico caso datato (marzo) è stato risolto in due giorni. Regola: aggiornare yt-dlp prima di ogni diagnosi, e trattare il 403 come problema da controllare, non come blocco definitivo.
2. **Instagram: il rischio concreto è il cambio dei doc_id, non il login.** L'ultima rottura documentata è di luglio (PR #2706). Un attore di terzi con fix rapido resta la scelta giusta. Non usare il `sessionCookie` di un account personale.
3. **Prezzi e recensioni: nessun prezzo nuovo verificato per il 2026.** Windsor, Supadata e ScrapeCreators hanno recensioni miste e spesso sono fonti di parte. Prima di abbonarsi, leggere le condizioni di rinnovo e rimborso (lamentele frequenti su Windsor).
4. **Login e accesso anonimo: nessuna novità oltre il dossier.** I profili pubblici si leggono in parte senza login; storie, hashtag e paginazione richiedono login. Quindi il recupero va fatto via fornitore, non da account nostri.
5. **Lacune da chiudere.** Hacker News, Reddit, X e Bluesky non sono stati letti in questo turno. apify.com non si risolve da questa rete: per verificare il changelog del 25/11 serve abilitarlo. Le voci 2026 sono quasi tutte di vendor: ogni dato di rottura va confermato con una run di prova prima di usarlo.

## Ondata 11 – testi dei termini (terzo passaggio)

Data: 2026-12-04. Ricerche web: 11 su 18 (poi nessun WebFetch riuscito). Non sono un avvocato: le voci legali restano con la fonte.

**Limite principale.** Le pagine primarie non si risolvono dalla rete della sessione (errore DNS `ENOTFOUND`): ai.google.dev, help.instagram.com, www.tiktok.com, developers.google.com, help.skool.com. Per chiuderle serve abilitare questi host nella rete della sessione. Non è stato provato archive.ph e non sono state trovate trascrizioni di talk datate.

**Strategie provate:**
- OpenTermsArchive: esistono repository GitHub di versioni (`pga-versions`, `contrib-versions`). Nessun repository dedicato a Instagram o TikTok confermato [NV]. Il feed Facebook indica `pga-versions` come probabile contenitore dei documenti Meta [NV].
- ToS;DR: esiste la classificazione (tosdr.org/classification), ma nessun voto per Instagram o Meta trovato.
- ConductAtlas e archivi di terze parti: usati solo come fonti secondarie.

| Punto | Versione / data | Citazione breve | Fonte | Fiducia |
|---|---|---|---|---|
| 1. Gemini API, clausola SEE/CH/UK "solo Paid Services" | Versione 17/10/2025 (archivio). Versione indicizzata "Effective March 23, 2026" (snippet): le regole UE/CH/UK restano | "You may use only Paid Services when making API Clients available to users in the European Economic Area, Switzerland, or the United Kingdom." (archivio 17/10/2025). Snippet 2026: per SEE/CH/UK si applicano i termini "How Google uses Your Data" della sezione Paid Services a tutti i servizi, anche AI Studio e quota gratuita | ai.google.dev/gemini-api/terms-archive/terms_10_17_25 (snippet); ai.google.dev/terms (snippet, versione 23/03/2026 non aperta) | Media. Testo 2026 esatto della clausola non letto |
| 2. Instagram, raccolta automatizzata | Testo 2019 confermato da più fonti. Versione 2026: NV, nessuna data trovata | "creare account o raccogliere informazioni in modo automatico senza permesso espresso" (testo 2019, copia in atti giudiziari e snippet help center). La frase "prior permission" compare solo nella Instagram Platform Policy per sviluppatori, non nei termini consumer | lb7.uscourts.gov (2019); help.instagram.com/581066165581870 (snippet) | Alta per 2019 e per il senso. Bassa per il 2026. Irrisolvibile da qui: help.instagram.com non risolve |
| 3. TikTok (versione SEE), estrazione automatica | Versione SEE: NV. Termini statunitensi/globali tracciati: ultimo aggiornamento dichiarato 05/05/2026 (terza parte) | "Users and third-party systems are prohibited from using automated methods to extract, scrape, or export TikTok data or content unless they obtain written approval from TikTok USDS Joint Venture." (ConductAtlas, non è il testo EEA). Termini SEE per creator (aprile 2026) non contengono questa clausola nell'estratto letto | conductatlas.com (prohibition-on-scraping-and-data-extraction); tiktok.com/legal/page/eea/terms-of-service/en non aperta | Bassa per la versione SEE. Irrisolvibile da qui: tiktok.com non risolve |
| 4. YouTube API, conservazione dei dati (30 giorni) | Developer Policies: regola in Sez. III(4), confermata da più versioni in snippet. Revisione del 04/05/2026: uso di metriche derivate fino a 36 mesi se la richiesta è approvata | Parafrasi da snippet (non citazione diretta): i dati non statistici dell'API (titoli, nomi dei creator, descrizioni, testo dei commenti) vanno aggiornati o cancellati entro 30 giorni. Le metriche statistiche/derivate possono restare fino a 36 mesi solo con approvazione. Clausola sull'addestramento AI: NON trovata | developers.google.com/youtube/terms/developer-policies (snippet); /derived-metrics-policy (snippet); /revision-history (snippet) | Media-alta per i 30 giorni. Media per i 36 mesi (dipende dall'approvazione). Testo primario NV |
| 5. Skool, scraping | Policy della piattaforma: data NV, testo non letto | Nessuna citazione primaria. Un vendor dichiara che la policy vieta bot, download in blocco e scraping (solo affermazione commerciale). Sul web ci sono molti attori Apify che vendono scraper Skool: sono prodotti di terzi, non un permesso | Snippet di ricerca 2026-12-04 (help.skool.com non risolve). Già in ondata 5: "Platform Policy vieta scraping ed eccessiva automazione" (snippet) | Bassa. Irrisolvibile da qui: help.skool.com e skool.com/legal non risolvono |

**Extra.** YouTube, termini consumer (versione UK del 17/03/2025, snippet): vietato accedere con robot, botnet o scraper, con eccezioni per motori di ricerca che rispettano robots.txt e con permesso scritto. La versione USA/IT 2026 non è stata trovata [NV]. Gemini: nel piano gratuito Google usa input e output per migliorare i prodotti (archivio 2025, già in ondata 5): confermato di nuovo da snippet, ma la versione 2026 va letta.

**Conclusione pratica.** Resta valido il consiglio di ondata 5: Gemini con piano a pagamento per i contenuti di terzi; YouTube solo metadati e cancellazione entro 30 giorni; Skool e Substack mai senza verifica. Nessuna di queste cinque voci è chiusa in modo definitivo: quattro su cinque richiedono l'abilitazione dei domini primari.
