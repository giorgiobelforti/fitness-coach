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

## Fonti (URL)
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
