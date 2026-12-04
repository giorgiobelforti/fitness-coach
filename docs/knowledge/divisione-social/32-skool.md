# 32 – Skool come fonte di conoscenza dei coach

Data: **2026-12-04**. Ricercatore: `ricercatore-social`. Tema assegnato dall'utente: Skool (community + Classroom con corsi video).

> **Limite di questa ricerca.** La rete dell'ambiente non risolve `skool.com`, `www.skool.com` e `help.skool.com` (errore DNS). Quindi le regole ufficiali di Skool (termini, policy, pagina prezzi) **non sono state lette direttamente**. Le informazioni sulle regole vengono da snippet di ricerca e da fonti terze: sono marcate [NV]. Su GitHub (serpapps/skool-downloader) è stata letta la pagina del progetto. Le ricerche usate: 13 WebSearch su 15 consentiti.

---

## Sintesi

1. Skool è una piattaforma **a pagamento prima di tutto**: community con feed, Classroom (corsi video), eventi e pagamenti in un unico prodotto. Le community gratuite esistono e sono spesso usate come "funnel" verso quelle a pagamento. [V, fonti multiple]
2. **Nessuna API pubblica e nessun webhook nativo.** L'unica via ufficiale è l'integrazione Zapier, che richiede un piano a pagamento. [V, snippet Zapier e blog Skool]
3. Esiste un hosting video **nativo** (powered by Mux, dal 2025), ma la documentazione supporta ancora YouTube, Vimeo, Loom e Wistia. Non ho trovato trascrizioni o sottotitoli esportabili. [V parziale, blog Mux; NV sulle trascrizioni]
4. Gli scraper e i downloader per i corsi esistono (Apify, estensioni, GitHub), ma **scaricare i corsi a pagamento dietro login viola, quasi certamente, i termini e il diritto d'autore dei creator**. Per noi è una strada da escludere. [NV sui termini: testo non letto]
5. La via lecita è l'**iscrizione con un account dedicato alle community gratuite**, con lettura personale e uso didattico per il coach, senza scaricare né automatizzare. Per i contenuti che il creator pubblica anche su YouTube, si usa già la pipeline YouTube (dossier 00 e 11).

---

## Strumenti e fonti

| Strumento / fonte | Cosa fa | Accesso | Costo | Stato | Rilevanza per noi |
|---|---|---|---|---|---|
| **Skool stesso** (community, Classroom) | Piattaforma dei creator | Iscrizione; gruppi pubblici visibili anche senza login (snippet help) | Community gratuite: 0 € per il membro. Piani del creator: Hobby ≈ 9 $/mese, Pro ≈ 99 $/mese [NV, fonti terze] | Attivo | Fonte di contenuti solo come membro |
| **Zapier (integrazione Skool)** | Trigger e azioni su gruppi Skool (nuovi membri, sblocco corsi) | Chiave API del gruppo, piano Pro del gruppo | Piano Pro del creator [NV prezzo] | Attivo, poco rilevante | Nessuna: serve al creator, non a noi |
| **serpapps/skool-downloader** (GitHub) | Estensione Chrome/Edge: pulsante di download e salvataggio MP4 | Login via email con codice monouso; deve riprodurre il video nel proprio browser | Gratis 3 download/settimana; poi abbonamento [V pagina progetto] | Ultima voce changelog 2.0.0 del 2025-08-09 [V pagina]; non supporta Firefox, Safari, mobile | **Da escludere**: scarica contenuti a pagamento |
| **Crustapi skool-content-scraper** (Apify) | Esporta link video di ogni lezione; `video-urls.txt` per `yt-dlp` | Serve login o cookie del membro [NV] | Pay-per-result, fascia 1–10 $ / 1.000 risultati [NV, snippet] | [NV] | **Da escludere** per i corsi |
| **Scrapers Delight skool-classroom-scraper** (Apify) | Corsi, moduli, lezioni, URL video, trascrizioni | Login o cookie [NV] | Vedi sopra [NV] | [NV] | **Da escludere** per i corsi |
| **Skool Scraper Pro (dz_omar)** (Apify) | Archivia la libreria corsi, ripartenza automatica | [NV] | [NV] | [NV] | **Da escludere** |
| **Skool Community / Group / Member Scraper** (decine di attori Apify) | Dati di gruppi e membri, post, commenti, leaderboard. Molti leggono il JSON `__NEXT_DATA__` delle pagine pubbliche | Alcuni solo pagine pubbliche (dichiarato dai vendor); altri usano il login del membro | Da 0,97 $ a 10 $ / 1.000 risultati; alcuni a evento. Apify Free: 5 $/mese [V snippet] | Molti [NV]; alcuni "in manutenzione" | **Non usare**: dati di persone e contenuti dei creator |
| **cristiantala/skool-api (Apify + MCP)** | Wrapper non ufficiale di lettura e scrittura, con 41 azioni | Usa token Apify e login Skool dentro l'attore | ~0,005 $ per lettura, ~0,01 $ per scrittura [NV, dichiarato dal vendor] | Dichiarato funzionante; non indipendente | **Non usare**: tiene le credenziali Skool e può scrivere sull'account |
| **cotletdev/skool-api-mcp-server** (MCP) | Strumenti Skool locali via Chrome con la sessione dell'utente | Cookie di sessione dell'utente [NV] | Gratis, licenza non commerciale [NV] | [NV] | **Non usare**: come un login su un account |
| **Mux (hosting video di Skool)** | Hosting video nativo per le lezioni | Interno a Skool | Incluso [V, blog Mux, sett. 2025] | Attivo | Nessuna azione: i video restano dietro login |

---

## Dettagli

### 1. Cos'è Skool e come funzionano le community
- Una community ha un feed, una sezione Classroom con moduli e lezioni, un calendario eventi e pagamenti. [V, più fonti]
- **Gratuita**: chiunque si iscrive senza pagare. Spesso è pubblica e indicizzabile dai motori di ricerca (dichiarato dalla guida Skool, via snippet). [V parziale]
- **A pagamento**: abbonamento mensile o annuale. Il creator può anche chiudere contenuti dietro un paywall o sbloccarli con milestone di partecipazione (punti, post, tempo). [V, più fonti]
- Un creator può avere più tier, ma le fonti dicono che Skool lo gestisce in modo rigido. [NV]

### 2. Cosa si vede senza iscrizione
- **Gruppi pubblici**: chiunque vede chi è nel gruppo e i post, che possono essere trovati dai motori di ricerca. [V, snippet help.skool.com]
- **Pagina "about"**: è la pagina di atterraggio del gruppo, pensata per essere vista prima di iscriversi. Per essere in Skool Discovery deve essere compilata. [V snippet help]
- **Gruppi privati**: non ho verificato se la pagina "about" è visibile senza iscrizione. [NV]
- **Corsi e lezioni**: dietro login. Nessuna fonte affidabile dice il contrario. [V, implicito dalla struttura]

### 3. Accesso tecnico
- **API ufficiale**: non esiste. Skool non ha documentazione per sviluppatori. [V, blog Skool e fonti terze concordi]
- **Webhook nativi**: non esistono. [V, blog Skool]
- **Zapier**: è l'unico canale ufficiale di automazione, per il piano Pro. Ha trigger di iscrizione e di risposte alle domande d'ingresso, e l'azione di sblocco corso. [V snippet Zapier; elenco esatto NV]
- **JSON della pagina**: molti attori di terzi dichiarano di leggere il JSON `__NEXT_DATA__` delle pagine pubbliche, quindi Skool sarebbe un'app Next.js. È un'affermazione dei vendor. [NV]
- **Nessun 2026-specifico**: non ho trovato annunci di nuove API o webhook nel 2026. [NV, assenza nella ricerca]

### 4. Video e trascrizioni
- **Hosting nativo**: Mux (blog Mux, settembre 2025), gratuito per tutti i piani secondo il blog. [V, fonte del vendor]
- **Altri hosting supportati** (aiuto Skool, via snippet): YouTube (video non in elenco con embed abilitato), Vimeo (embed solo sui domini indicati, con www.skool.com in whitelist), Loom, Wistia. [V snippet]
- **MP4 diretto**: un post della community dice che Skool non supporta l'upload diretto. Il dato potrebbe essere superato dall'hosting nativo. [NV]
- **Trascrizioni o sottotitoli**: non ho trovato nessuna funzione nativa. [NV]

### 5. Prezzi della piattaforma (per il creator)
- **Hobby ≈ 9 $/mese**: commissione ≈ 10% + 0,30 $ per pagamento. **Pro ≈ 99 $/mese**: commissione ≈ 2,9% + 0,30 $. Pro conviene sopra circa 1.268 $/mese di incassi. Annuale: circa 7,50 $ e 82 $/mese. Prova gratuita di 14 giorni. [NV, fonti terze, non verificate sul sito ufficiale]
- Non c'è un piano gratuito per il creator. Le **community gratuite** esistono perché il creator paga la piattaforma. [V, fonti concordi]

### 6. Termini d'uso su scraping e download (rischio)
- **Policy spam** (help.skool.com/article/179, via snippet): lo scraping dei dati e le richieste di automazione eccessiva sono elencati come esempi di spam. [NV, testo non letto]
- **Proprietà dei contenuti**: secondo un vendor di tutela del copyright, i creator restano titolari dei contenuti che caricano, e Skool riceve una licenza non esclusiva limitata al funzionamento della piattaforma. [NV, fonte di parte]
- **Sospensioni**: Skool può escludere persone per comportamenti passati, anche fuori dalla piattaforma. [NV, snippet "rules"]
- **Cancellazione**: il creator o Skool possono chiudere l'abbonamento in qualsiasi momento. [NV, snippet help pagamenti]
- **Diritto d'autore**: il corso è opera del creator. Scaricarlo, anche solo per uso personale, può violare i termini e il copyright. Un tool di terzi che usa il login o i cookie di un membro, in più, **accede a un account altrui**. [V principio generale; applicazione NV]

### 7. Rischi per noi
- **Legale**: scaricare o automatizzare contenuti di corsi a pagamento = rischio concreto di violazione di termini e copyright del creator. Scraper di dati di membri = anche GDPR. [V principio; applicazione NV]
- **Account**: usare l'account principale dell'utente o un account di terzi con i suoi cookie espone a un ban. [V regola del progetto]
- **Sicurezza**: dare il login Skool a un attore Apify o a un MCP di terzi significa affidare le credenziali a un servizio non noto. Un audit ClawHub ha segnalato l'attore cristiantala come "esfiltrazione" con confidenza 88–92%. È un segnale da scanner, non una prova. [NV]
- **Fragilità**: le API non ufficiali cambiano senza preavviso. [V, dichiarato dagli stessi autori]

### 8. Differenza community gratuite vs a pagamento (per noi)
- **Gratuite e pubbliche**: possono essere lette come un normale sito pubblico, da un account dedicato, senza download. Il rischio è basso se ci si limita alla lettura personale. Non è un via libera a scraping o download. [NV sui termini]
- **A pagamento o private**: non vanno lette con strumenti di terzi né con cookie. Il rischio è alto. Si accede solo con l'iscrizione dell'utente, senza automazione. [V principio]

---

## Novità e tendenze
- Skool ha introdotto l'hosting video nativo (Mux) nel 2025. [V, blog Mux]
- Crescita di scraper e MCP non ufficiali per Skool, anche di tipo "Apify + MCP" (2026). [V snippet, numero non misurato]
- Zapier è il canale ufficiale di automazione, legato al piano Pro. [V snippet]

---

## Cosa consiglio

1. **Non usare** downloader, scraper o MCP con cookie sui corsi Skool. Non ci sono dati sufficienti a dire che siano leciti, e il rischio è su di noi.
2. **Via lecita, a basso costo**:
   - creare un **account Skool dedicato** (non quello principale), con nome neutro;
   - iscriversi alle **community gratuite** di trainer e nutrizionisti, leggere e prendere appunti a mano (o nel nostro coach, con testi scritti da noi, non copiati);
   - non copiare trascrizioni integrali né far girare automazioni.
3. **Per l'app**: Skool non va nella pipeline. Se un creator pubblica già video su YouTube o Instagram, si usa quel canale (divisione YouTube e Instagram, dossier 00, 11, 22).
4. **Chiedere al creator**: se un contenuto serve davvero, chiedere il permesso per un estratto o per un export. È l'unica strada certa.
5. **Verifica da fare**: leggere di persona `skool.com/legal` e `help.skool.com/article/179-platform-policy` (non raggiunti da questa rete). Se l'utente abilita `skool.com` e `help.skool.com` nelle impostazioni di rete, si può rifare la verifica dei punti 6 e 5 con il testo originale.
6. **Costi**: nessun costo per la lettura gratuita. Per i pacchetti Apify, il tetto resta quello del piano Free (5 $/mese), se mai servisse un test su pagine pubbliche.

---

## Fonti

- Snippet di ricerca (2026-12-04), senza lettura integrale:
  - Skool, "about putting members behind a paywall and plan tiers" – https://www.skool.com/educate/about-putting-members-behind-a-paywall-and-plan-tiers
  - Skool help, "Discovery FAQs" e "How to set up my group's About page" – https://help.skool.com/article/153-discovery-faqs , https://help.skool.com/article/123-how-to-set-up-my-group-s-about-page
  - Skool help, "Platform policy" – https://help.skool.com/article/179-platform-policy
  - Skool help, "Payment terms and policy" – https://help.skool.com/article/227-payment-terms-and-policy
  - Skool help, "How to add videos" – https://help.skool.com/article/58-video
  - Mux, Skool case study e blog (settembre 2025) – https://mux.com/blog/skool , https://mux.com/case-studies/skool
  - Zapier, Skool integrations – https://zapier.com/apps/skool/integrations/webhook , https://help.zapier.com/hc/en-us/articles/10458381459341-How-to-get-started-with-Skool-on-Zapier
  - Apify, Skool actors (prezzi e descrizioni dai vendor): https://apify.com/crustapi/skool-content-scraper , https://apify.com/scrapersdelight/skool-classroom-scraper , https://apify.com/dz_omar/skool-scraper-pro/examples/archive-skool-classroom-lessons-videos , https://apify.com/sourabhbgp/skool-scraper
  - API non ufficiale: https://skool-api.cristiantala.com/learn/skool-api/
  - MCP non ufficiali: https://mcpservers.org/servers/cotletdev/skool-api-mcp-server , https://skool-api.cristiantala.com/integrations/skool-mcp/
  - Prezzi (fonti terze): https://www.uscreen.tv/blog/skool-pricing.md , https://www.learningrevolution.net/skool-pricing/
- Pagine lette direttamente:
  - GitHub, serpapps/skool-downloader – https://github.com/serpapps/skool-downloader
- Non raggiunte (errore DNS): `skool.com/legal`, `help.skool.com/article/179-platform-policy`, `help.skool.com/article/58-video`, `skool.com/educate/about-putting-members-behind-a-paywall-and-plan-tiers`, `skool.com/pricing`.
