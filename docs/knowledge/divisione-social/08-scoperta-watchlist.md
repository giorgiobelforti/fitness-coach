# 08 – Scoperta di creator e contenuti + watchlist – ricerca del 2026-12-04

Tema: come trovare automaticamente creator e post utili su Instagram e TikTok (nicchia: fitness basato sulle prove, fisioterapia, nutrizione), come valutarli e cosa controllare ogni settimana.
Legenda: **[NV]** = non verificato (snippet di ricerca, pagine prezzi o docs non aperte per limiti di rete o perché il dato è contraddittorio). Le pagine di prezzo di apify.com, supadata.ai e ai.google.dev erano bloccate già in precedenza, quindi i prezzi qui sono da snippet.

## Sintesi
1. Per **scoprire** creator su IG/TikTok non esiste una via gratuita e ufficiale che funzioni per il nostro uso. Le API ufficiali Meta (`ig_hashtag_search`, Business Discovery) richiedono un account professionale proprio, App Review e un'app Meta; la TikTok Research API è riservata a enti accademici in USA, SEE, UK, Svizzera e i creator commerciali sono esclusi.
2. La via pratica resta quella già scelta nella dossier 00 e nel codice: **lista fissa di creator** (creator.md) letta via Apify, più una **ricerca per hashtag via Apify** solo su una lista chiusa di hashtag, a basso volume (≈1–2 $/mese).
3. Per **valutare** un creator in modo automatico servono segnali comportamentali (rapporto visualizzazioni/mediana dei post, engagement per post, crescita anomala dei follower, qualità dei commenti). I tool a pagamento li calcolano (Modash, HypeAuditor, CreatorDB), ma costano da ~47 $/mese in su. Per la nostra scala si può fare in proprio con 4 regole (vedi "Dettagli").
4. Sui **post utili** le fonti sono in conflitto (carosello vs reel, formule ER diverse) e non abbiamo trovato studi su lunghezza della didascalia. Il criterio più solido per il coach è la competenza di chi parla e la presenza di un contenuto pratico (tutorial, durata 15 s–10 min), non l'engagement.
5. Watchlist settimanale: changelog Meta, TikTok e Apify, i repo GitHub degli scraper, i registri MCP, le newsletter, Creative Center. Lista operativa in `watchlist.md`.

## Strumenti/fonti (tabella)

### A. Ricerca per hashtag / parole chiave
| Strumento | Cosa fa | Prezzo / limiti | Stato | Rilevanza |
|---|---|---|---|---|
| Meta `ig_hashtag_search` + `/{hashtag}/recent_media` e `top_media` | ID di un hashtag e post recenti/top | Serve account Business/Creator, App Review per Instagram Public Content Access e `instagram_basic`. Limite: 30 hashtag unici ogni 7 giorni (docs aggiornate il 2026-08-17, snippet) | Funziona, con approvazione | Bassa: non è pubblico e richiede il nostro account professionale, che vogliamo evitare |
| Apify `apify/instagram-hashtag-scraper` | Post per hashtag senza account | 2,30 $/1000 risultati (pagina API) oppure da 1,90 $/1000 (pagina prezzi) [NV, prezzi discordanti]. Altri attori 0,50–1,25 $/1000 (terze parti) | Attivo; changelog 2026-11-25: migliorato il numero di risultati con `resultsLimit` piccolo | **Alta**, da usare con lista fissa di hashtag |
| Apify `apify/instagram-hashtag-analytics-scraper` | Statistiche e post per hashtag, nuovo input per l'hashtag esatto | Prezzo [NV] | Changelog attivo | Media: utile per capire quali hashtag sono vivi |
| Apify `scrape-creators/best-tiktok-hashtag-scraper` | Video per hashtag TikTok | ~2 $/1000 risultati (snippet) | Attivo; TikTok limita a ~400–800 risultati per tag [NV] | Media: per TikTok |
| ScrapeCreators `GET /v1/instagram/search/hashtag` | Post pubblici Instagram/Reel indicizzati da Google, **non** il feed hashtag | 1 credito per richiesta (cache gratis); credito ≈0,001 $ da fonte terza [NV]; piani non verificati (pagina /pricing non aperta) | Da verificare sulla doc ufficiale: un esempio della doc non è per forza una ricerca hashtag | Media-bassa; prima verificare la doc |
| TikTok Creative Center (Trends) | Hashtag trend, creator e video in classifica per regione e settore | Gratuito, pubblico; login sblocca altri dati (help TikTok for Business) | Attivo | **Alta** per il trending, gratis e senza scraping. Nota: i video in trend sono solo di creator della Creator Marketplace |
| TikTok Research API | Dati pubblici TikTok per ricerca | Solo enti accademici in USA/SEE/UK/CH (o no-profit UE); creator e utenti commerciali esclusi; richiede approvazione per progetto | Riservato | Nulla per noi (ma utile sapere che esiste) |
| Hacker News / Reddit / X per segnalazioni di strumenti | Scoperta di nuovi tool | Gratis | — | Bassa per i creator, alta per gli strumenti |

### B. Analisi dei creator
| Strumento | Prezzo (snippet di siti concorrenti, [NV]) | Note |
|---|---|---|
| **Social Blade** | Statistiche pubbliche gratis (YouTube, Twitch, leaderboard TikTok); Premium da 59,99 $/anno; API nei piani a pagamento | Le pagine Instagram mostrano un login prima delle statistiche. Ottimo per controllare la crescita di un canale YouTube/TikTok |
| **Modash** | Entry da ~120 $/mese (sito Modash) o ~199 $/mese (terzi). Piano base: 300 profili aperti, 150 esportazioni/email condivise, 100 creator tracciati | Copre IG, TikTok, YouTube; contatti e liste |
| **HypeAuditor** | Da 299 $/mese (terzi) o 399 $ (confronto Modash). Enterprise >1000 $/mese | Ha un "Audience Quality Score" e antifrode; API con X/Twitch/Snapchat |
| **CreatorDB** | Piano non verificato. Ha un **checker gratuito dei follower falsi** (punteggio 0–100) | Heuristica: un post è sospetto se le visualizzazioni sono ≥1,5× la mediana e l'engagement cala ≥30%; servono ≥5 post recenti; dati aggiornati circa ogni settimana. Copre YouTube, IG, TikTok in API. Nessuna metrica di qualità del pubblico (dichiarato dal concorrente, da verificare) |
| ViralMango | "da 47 $/mese" (terzi) [NV] | Economico, da valutare |
| ClickAnalytic | Entry 79 $/mese (confronto del concorrente) [NV] | — |
| Audit su Apify ("Audience Authenticity Audit", "Fake Follower Checker") | Da 50 $/1000 audit (generico); versione TikTok da 490 $/1000 [NV] | Community, poche recensioni. Non consigliato senza prova |
| Emplifi | Enterprise | Non per noi |

### C. Trending e segnali
- TikTok Creative Center: gratuito (vedi sopra).
- Product Hunt: nuovi tool di analisi creator (es. Analyze Insta, lancio 2026-01-05 da snippet; Streamforge, Microinfluencer, ClipSonar, Brika: date non confermate). Nessun feed RSS ufficiale; esistono feed di terzi (producthunt-rss, RSS API), non verificati.
- Google Trends per keyword di nicchia (es. "zona 2", "mobilità anca"): gratuito [NV, non cercato in questa sessione].

## Dettagli

### 1. Scoperta automatica: cosa funziona davvero con il nostro vincolo (nessun account personale, costo minimo)
- **Lista fissa di creator** (già in `creator.md`) letta con Apify ogni 84 h. È il canale principale. Scoperta di *nuovi* creator = ricerca per hashtag, poi revisione umana con la checklist sotto.
- **Hashtag fissi** (IT e EN), 5–10 per nicchia, con `resultsLimit` basso (es. 20): costo stimato < 1 $/mese con l'attore a 2,30 $/1000 [NV]. Tenerli dentro il credito gratis di Apify (5 $/mese).
- **Trending**: lettura manuale settimanale del Creative Center (hashtag e creator in classifica per "Health & Fitness" o categoria simile [NV]). Nessun costo.
- **Meta/TikTok ufficiali**: non per la scoperta. Il modello "Business Discovery" serve solo a leggere profili di account che ci accettano, e richiede un nostro account professionale (contrario alla regola del progetto). Lo lasciamo come opzione futura.

### 2. Valutare un creator in modo automatico (regole semplici da codificare)
Usare i dati pubblici di Apify (`caption`, `timestamp`, `videoPlayCount` o `view_count` dove esistono) e confrontare con la mediana dei post dello stesso creator.
1. **Credenziali** (non automatizzabile): titolo di studio verificabile (PhD, DPT, RD, nutrizionista iscritto all'albo). È la regola principale già in `creator.md`.
2. **Stabilità dei post**: mediana delle visualizzazioni dei post ultimi 3 mesi. Se un singolo post supera 1,5× la mediana, non è un problema in sé: è un segnale di possibile spinta a pagamento o di fortuna. Se *tutti* i post crescono in modo anomalo senza motivo, sospetto (stesso schema della heuristic CreatorDB).
3. **Engagement per post** (like+commenti)/follower: riferimenti da Instastatistics (metodo mediano, per post): 3,06% per 1k–10k follower, 1,02% per 10k–100k, 0,81% per 100k–1M [NV, formula da verificare]. Confrontare il creator con il suo pari, non con gli altri.
4. **Commenti**: commenti concreti e variegati vs commenti generici ("great!", emoji) ripetuti da pochi account. Segnale di bot. Verificabile solo a occhio.
5. **Sponsor e vendita**: se il creator vende integratori o kit, escluderlo (regola già in `creator.md`).
Regola pratica: passare il creator al coach solo se 1 e 5 sono ok e almeno 2 degli altri non sono anomali.

### 3. Scegliere i post più utili
- **Engagement**: fonti contraddittorie. Social Insider dà carosello 0,50% vs reel 0,48% (con dato interno incoerente); Dash Social 2026 H1 dà reel ~2,7% ma su visualizzazioni (non confrontabile). Non usare l'engagement come criterio di qualità.
- **Lunghezza video**: nessun dato affidabile. Il criterio già in uso (15 s–10 min) resta.
- **Didascalie**: non trovato alcuno studio su lunghezza della didascalia e engagement. Non usare.
- **Criterio consigliato per il coach**: presenza di un contenuto pratico (protocollo, esercizio con tecnica, riferimento a uno studio), qualità della fonte, assenza di vendita. È quello che il punteggio "tutorial" già fa (vedi `social-instagram-tiktok.md`).
- **Limiti tecnici**: Business Discovery non restituisce `saved_count`, `shares_count`, `total_comments_count` (docs Meta, snippet). Il proprietario può nascondere like, commenti e visualizzazioni. Quindi non avremo mai un "tasso di salvataggi" affidabile.

## Novità e tendenze (ultime settimane, da snippet)
- **Meta**: `top_media` degli hashtag cambierà dal 2027-02-16 con un nuovo algoritmo di ricerca e includerà i Reel (docs `ig-hashtag/top-media`, snippet). Il changelog Instagram Platform del 2026-06-22 non parla di hashtag; quello del 2026-07-30 riguarda `media_url` omesso per download disattivati o copyright (Business Discovery). Graph API v26.0 rilasciata il 2026-07-29 [NV, contenuto non letto].
- **TikTok**: changelog Research Tools di maggio-giugno 2026 (campi favoriti, nomi dei commenti). Data pipeline ampliata nel febbraio 2026. Le due versioni della changelog (inglese e cinese) hanno date diverse: verificare sulla pagina ufficiale.
- **Apify**: changelog degli attori Instagram ufficiali con una correzione il 2026-11-25. Un attore TikTok di terze parti ha rimosso la modalità "account" nella versione 1.2 (2026-05-22) perché TikTok non espone più le liste video nell'HTML pubblico: conferma che gli scraper per profili TikTok si rompono spesso.
- **Registri MCP**: il registro ufficiale (Model Context Protocol) è la fonte canonica (solo metadati, nessuna recensione). Smithery: secondo uno snippet, il proxy e gli host `run.tools` / `server.smithery.ai` finiscono il 2026-10-31, dopo l'acquisizione da parte di Arcade.dev (agosto 2026) [NV]. Glama ha circa 111–125k server, mcp.so ~21k [NV, conteggi molto diversi tra fonti]. Server MCP di Apify: **verificato** nel registro MCP ufficiale come `com.apify/apify-mcp-server` (vedi "Verifica ondata 2").
- **Newsletter**: TLDR AI (gratuita, feriale, per tecnici); Ben's Bites: ci sono dubbi su proprietà e frequenza (2 uscite/settimana o giornaliera) e la fonte dice che è cambiata la proprietà nel 2024: verificare su bensbites.com prima di iscriversi.
- **Reddit**: GummySearch (strumento di ricerca dei subreddit) avrebbe chiuso a dicembre 2026 secondo una sola fonte [NV, non confermato]. F5Bot per gli alert su parole chiave (gratis).

## Cosa consiglio
1. **Non costruire un motore di scoperta automatica.** Per la nostra scala la lista fissa più una ricerca per hashtag a basso volume dà il 90% del valore a costo quasi zero.
2. **Tenere Creative Center come fonte settimanale manuale** per trend di nicchia (gratis, nessun rischio di ban).
3. **Usare CreatorDB o Social Blade solo come controllo manuale** di un nuovo candidato, non come abbonamento. Un abbonamento Modash/HypeAuditor (≥120 $/mese) non è giustificato dal nostro uso.
4. **Aggiungere al Worker una verifica di anomalia semplice** (mediana visualizzazioni, rapporto commenti/follower) da mostrare come nota per il revisore umano. Costo zero: calcolo sui dati che Apify già restituisce.
5. **Verificare la doc ScrapeCreators** prima di usare l'endpoint hashtag: lo snippet dice che cerca post indicizzati da Google, non il feed.
6. **Aggiornare la nota sui prezzi Apify** (2,30 vs 1,90 $/1000) con il prezzo reale della pagina dell'attore, alla prima run.

## Domande aperte
- Qual è il prezzo corrente di apify/instagram-hashtag-scraper (2,30 o 1,90 $/1000)? [NV] Ancora discordante: la pagina prezzi di apify.com non si apre da qui.
- Il registro ufficiale MCP ha un server Apify? Sì: `com.apify/apify-mcp-server` [V] (vedi verifica ondata 2).
- Esiste un feed RSS per i changelog Meta e TikTok? Per Instagram Platform non confermato. Per il changelog Messenger di Meta esiste un feed (snippet). TikTok non raggiungibile: [NV].
- Il checker CreatorDB è affidabile? Non trovato alcun test indipendente.

## Verifica ondata 2 (2026-12-04)

Limiti di questa sessione: molti host non si risolvono da qui (apify.com, docs.apify.com, developers.facebook.com, developers.tiktok.com, ads.tiktok.com, glama.ai, mcp.so, smithery.ai, bensbites.com, news.ycombinator.com). Il limite di ricerche web per questo turno è stato raggiunto dopo 3 ricerche riuscite; le altre sono state fatte solo con lettura diretta di URL (GitHub, registro MCP). Quindi molte voci restano [NV] e vanno riprese con un nuovo giro.

| Affermazione | Esito | Fonte | Nota |
|---|---|---|---|
| Prezzo di `apify/instagram-hashtag-scraper`: 2,30 $/1000 oppure da 1,90 $/1000 | Ancora NV (discordante) | Snippet di ricerca: store e doc API dicono 2,30 $/1000; la pagina prezzi dice "da 1,90 $/1000". Pagina non aperta | Non risolto. Altri attori per hashtag (snippet): 0,50 $, 1,25 $, 4,99 $ per 1000, terze parti |
| Apify ha un server nel registro MCP ufficiale | **Confermata [V]** (2 fonti) | Registro: `registry.modelcontextprotocol.io/v0/servers?search=apify` (lista include `com.apify/apify-mcp-server`). GitHub: `raw.githubusercontent.com/apify/apify-mcp-server/master/server.json` (name `com.apify/apify-mcp-server`, endpoint `https://mcp.apify.com/`, Streamable HTTP) | Correzione: il dossier diceva "nessuna fonte". Nel registro c'è anche `ai.xomia/xomiadata-apify-actors`, che NON è di Apify |
| Versione del server Apify MCP | Confermata [V] | `github.com/apify/apify-mcp-server/releases.atom`: release 0.23.3 del 2026-12-03, 0.23.2 e 0.23.1 (2026-12-02). `server.json` su main: 0.23.4 (non ancora in release) | Il server cambia spesso: 5 release in 2 settimane. Nell'ultima release è stato tolto lo strumento di documentazione (0.23.2) e poi ripristinato con limiti (0.23.3) |
| Il pacchetto npm `@apify/actors-mcp-server` esiste | Confermata [V] | README su GitHub (raw) | Avvio locale con `npx`, richiede Node 22+ |
| Feed RSS/Atom changelog Meta Instagram Platform | Ancora NV (non confermato) | Ricerca: la pagina changelog ha un'opzione "Get notified"; nessun URL di feed Instagram trovato. La pagina non si apre da qui | Esiste un feed RSS per il changelog Messenger di Meta: `developers.facebook.com/documentation/business-messaging/messenger-platform/changelog/rss/` (solo snippet). Le date della changelog Instagram nelle fonti sono discordanti (22 giugno e 5 ottobre 2026) |
| Feed RSS/Atom changelog TikTok | Ancora NV | `developers.tiktok.com` non raggiungibile | — |
| Feed Apify changelog (`apify.com/change-log`) | Ancora NV | Host non raggiungibile | Per il server MCP Apify c'è il feed GitHub sopra [V] |
| `yt-dlp/yt-dlp` releases feed | Confermata [V] | `github.com/yt-dlp/yt-dlp/releases.atom` | Ultima release 2026.11.23 (23 nov 2026) |
| `instaloader/instaloader` releases feed | Confermata [V], dato da correggere | `github.com/instaloader/instaloader/releases.atom` | Ultima release 4.16.1 (29 nov 2026). La watchlist dice 4.15.3 (luglio): dato superato |
| `davidteather/TikTok-Api` ultimo push 2026-04-01, "se fermo non usarlo" | **Smentita** (per le release) | `github.com/davidteather/TikTok-Api/releases.atom` | Ultima release v7.3.6 del 2026-11-28, prima v7.3.5 (14 nov). Il progetto è attivo. Che funzioni ancora con TikTok è [NV] |
| `AlbertoQuian/instagram-tiktok-scraper`, v2.0.1 (2026-05-01) | Confermata [V] | `github.com/AlbertoQuian/instagram-tiktok-scraper/releases.atom` | Ultima release v2.0.1 del 2026-05-01; v1.0.0 del 2026-03-16 |
| `github.com/topics/instagram-scraper` e `.../topics/tiktok-scraper` | **Smentita** (URL non valido da qui) | Lettura diretta: HTTP 404 | Da sostituire o togliere dalla watchlist |
| Registro MCP: "Nuovi server per Instagram, TikTok" | Ancora NV | La pagina `registry.modelcontextprotocol.io` si carica vuota (lista caricata via JS). L'API `v0/servers` funziona | Usare l'API con `?search=` nella procedura settimanale |
| Glama, mcp.so | Ancora NV | Host non raggiungibili | Conteggi del dossier non verificati |
| Smithery: proxy chiuso il 2026-10-31 dopo acquisizione da Arcade.dev | Ancora NV | Host non raggiungibile | Se la data è vera, è già passata (oggi è 2026-12-04): verificare subito |
| Ben's Bites: proprietà e frequenza | Ancora NV | Host non raggiungibile | — |
| TikTok Creative Center: categoria Salute/Fitness e dati gratuiti | Ancora NV | `ads.tiktok.com` non raggiungibile | — |
| GummySearch chiude a dicembre 2026 | Ancora NV | Ricerca non eseguita (limite) | — |
| Meta `top_media` cambia dal 2027-02-16 e include i Reel; Graph API v26.0 del 2026-07-29 | Ancora NV | Docs Meta non raggiungibili | — |
| Apify hashtag: correzione changelog del 2026-11-25 | Ancora NV | Changelog Apify non raggiungibile | — |
| Creator di fitness/nutrizione con prove scientifiche (liste, classifiche 2025-2026), e chi pubblica anche su YouTube | Ancora NV (non fatto) | Ricerca non eseguita: il limite di ricerche è stato raggiunto e le liste sono su host non raggiungibili | Da riprendere in un nuovo giro, con query su liste curate e su canali YouTube dei singoli creator |
| Prezzi Modash, HypeAuditor, CreatorDB, Social Blade, Instastatistics, benchmark Social Insider/Dash Social | Ancora NV | Pagine non aperte | — |

### Correzioni proposte per watchlist.md
1. Riga "Registro MCP ufficiale": aggiungere la verifica con `https://registry.modelcontextprotocol.io/v0/servers?search=apify` (namespace `com.apify/apify-mcp-server`). Aggiungere la riga "Repo GitHub": `apify/apify-mcp-server`, feed `https://github.com/apify/apify-mcp-server/releases.atom`.
2. Repo `instaloader/instaloader`: aggiornare la versione da 4.15.3 a 4.16.1 (29 nov 2026).
3. Repo `davidteather/TikTok-Api`: rimuovere "ultimo push 2026-04-01 da fonte terza; se fermo non usarlo". Scrivere: "attivo: v7.3.6 del 2026-11-28; verificare che lo scraping funzioni".
4. Topic GitHub (`instagram-scraper`, `tiktok-scraper`): URL risultati 404. Sostituire o togliere.
5. "Registri MCP": per Smithery, verificare subito la data di chiusura del proxy (2026-10-31, già passata se vera).
6. "Community": il feed Messenger (`/messenger-platform/changelog/rss/`) è l'unico feed Meta trovato: non è il changelog Instagram. Non usarlo come sostituto senza verifica.
7. Aggiungere in "Repo GitHub" la riga per `yt-dlp`: ok, nessuna correzione.

## Fonti (URL)
- Registro MCP, API server (ricerca apify): https://registry.modelcontextprotocol.io/v0/servers?search=apify
- Apify MCP, server.json: https://raw.githubusercontent.com/apify/apify-mcp-server/master/server.json
- Apify MCP, README: https://raw.githubusercontent.com/apify/apify-mcp-server/master/README.md
- Apify MCP, release feed: https://github.com/apify/apify-mcp-server/releases.atom
- yt-dlp release feed: https://github.com/yt-dlp/yt-dlp/releases.atom
- instaloader release feed: https://github.com/instaloader/instaloader/releases.atom
- TikTok-Api release feed: https://github.com/davidteather/TikTok-Api/releases.atom
- AlbertoQuian release feed: https://github.com/AlbertoQuian/instagram-tiktok-scraper/releases.atom
- Meta changelog Messenger RSS (solo snippet): https://developers.facebook.com/documentation/business-messaging/messenger-platform/changelog/rss/
- Ricerca prezzo hashtag scraper (snippet, store e doc API): https://apify.com/apify/instagram-hashtag-scraper/pricing (non aperta)

- Apify hashtag scraper, prezzi: https://apify.com/apify/instagram-hashtag-scraper/pricing (snippet; pagina non aperta)
- Apify hashtag analytics, changelog: https://apify.com/apify/instagram-hashtag-analytics-scraper/changelog
- Apify Instagram changelog (attori ufficiali): https://apify.com/apify/instagram-scraper/changelog
- Apify TikTok hashtag (Scrape Creators): https://apify.com/scrape-creators/best-tiktok-hashtag-scraper
- ScrapeCreators docs/pricing: https://scrapecreators.com/pricing , https://scrapecreators.com/llms.txt [NV]
- Meta, Hashtag Search: https://developers.facebook.com/docs/instagram-platform/instagram-api-with-facebook-login/hashtag-search
- Meta, IG Hashtag top_media: https://developers.facebook.com/documentation/instagram-platform/instagram-graph-api/reference/ig-hashtag/top-media
- Meta, Business Discovery: https://developers.facebook.com/docs/instagram-platform/instagram-api-with-facebook-login/business-discovery
- Meta, changelog Instagram Platform: https://developers.facebook.com/docs/instagram-platform/changelog
- Meta, changelog Graph API v26: https://developers.facebook.com/docs/graph-api/changelog/version26.0
- TikTok, changelog: https://developers.tiktok.com/docs/en/changelog
- TikTok, Research API FAQ: https://developers.tiktok.com/docs/en/research-api-faq
- TikTok Creative Center (help): https://ads.tiktok.com/help/article/how-to-use-trends
- Social Blade: https://socialblade.com/tiktok/ (pagina pubblica)
- Modash alternatives e prezzi (concorrenti, da verificare): https://www.modash.io/modash-vs-hypeauditor
- HypeAuditor vs CreatorDB (concorrente, da verificare): https://hypeauditor.com/api-integration/hypeauditor-api-vs-creatordb-api/
- CreatorDB, fake follower checker: https://creatordb.app/free-tools/free-fake-follower-checker/
- Instastatistics, benchmark ER: https://instastatistics.com/instagram-engagement-rate-benchmarks [NV]
- Social Insider, benchmark Instagram 2026: https://www.socialinsider.io/blog/instagram-carousel-posts-study/
- Dash Social, report H1 2026: https://pages.dashsocial.com/hubfs/social-media-benchmark/2026/H1/instagram.pdf
- MCP registry, panorama: https://www.apideck.com/blog/mcp-server-directories
- Glama: https://glama.ai/mcp/servers [NV, URL di memoria]
- mcp.so: https://mcp.so [NV]
- Smithery (stato): https://smithery.ai [NV]
- TLDR AI: https://tldr.tech/ai (iscrizione: https://signup.tldr.tech/ai)
- Ben's Bites: https://bensbites.com
- Hacker News RSS: https://news.ycombinator.com/rss
- GitHub Atom releases (pattern): https://github.com/OWNER/REPO/releases.atom
- Product Hunt (feed di terzi, non ufficiali): https://github.com/kenodressel/producthunt-rss
- Analyze Insta (Product Hunt): https://www.producthunt.com/products/analyze-insta [NV, data 2026-01-05 da snippet]
