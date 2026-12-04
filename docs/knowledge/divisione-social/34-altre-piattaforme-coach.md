# 34 – Altre piattaforme dove pubblicano i coach (fitness, fisioterapia, nutrizione)

Data: **2026-12-04**. Ricerca di un ricercatore Haiku (14 WebSearch, 0 WebFetch riusciti).
Legenda: [V] = verificato da fonte primaria o da più fonti; [NV] = non verificato.

> **Limite di rete.** Da questa sessione non si risolvono `strongerbyscience.com`, `mennohenselmans.com`, `t.me`, `www.patreon.com`. Ogni URL di feed indicato come "candidato" è quindi **[NV]**. Per sbloccarlo: aggiungere questi host alla rete della sessione (vedi `09-permessi-e-limiti.md`).
>
> **Nessun accesso automatizzato è stato provato dal vivo.** Tutto quello che segue viene da snippet di ricerca e da documentazione, non da test.

---

## Sintesi (5 righe)
1. Le piattaforme **a pagamento/chiuse** (Skool, Circle, Kajabi, Whop, Mighty, Facebook Groups, Discord) non offrono un accesso lecito e gratuito ai contenuti: o sono dietro login, o non hanno RSS, o i termini vietano lo scraping.
2. **Substack** è la fonte più utile: ogni pubblicazione espone un feed `/feed` [V pattern, più fonti]. Le newsletter gratuite sono leggibili senza login.
3. **Blog con articoli** (Stronger by Science, Menno Henselmans, RP) sono la via più semplice, se il feed `/feed/` esiste: **non ancora verificato** [NV].
4. **Telegram** ha una pagina pubblica `t.me/s/<canale>` per i canali pubblici [V, documentazione Telegram]: utile per canali di coach, ma non verificata da qui.
5. Non ho trovato RSS né API per **Patreon, Skool, Circle, Kajabi, Thinkific, Teachable, Whop, Discord, Facebook Groups**. Per questi serve un accesso manuale dell'utente o si lasciano fuori.

---

## Tabella delle piattaforme

| Piattaforma | Contenuti pubblici | Accesso (RSS/API) | Termini | Esempi di coach | Utilità (1-5) |
|---|---|---|---|---|---|
| **Substack** | Newsletter gratuite; anteprime dei post a pagamento | **Feed `https://<pubblicazione>.substack.com/feed`** [V, più fonti]. Per i post a pagamento serve un link personale con token: non usarlo, non è lecito condividerlo | Non trovati da questa ricerca [NV] | Non verificati: Brad Schoenfeld non ha un Substack trovato [NV]. Rehab Science ha un Substack citato nel dossier 22 [NV] | **5** |
| **Blog personali / siti con articoli** | Articoli liberi | RSS se WordPress: `/feed/` [NV, ipotesi] | Robots e termini del sito, non verificati [NV] | Stronger by Science (pagina "about" esiste; feed non confermato) [NV]; Menno Henselmans (WordPress, feed non confermato) [NV]; RP blog (feed non trovato) [NV] | **4** se il feed esiste |
| **Telegram** (canali pubblici) | Post dei canali pubblici, visibili anche senza account | Pagina HTML `https://t.me/s/<canale>`, ~20 post per pagina, paginazione con `?before=` [V documentazione Telegram; dettagli da guide di terzi] | Telegram la indica come pagina pubblica e indicizzabile [V]. Uso automatico: non verificato [NV] | Nessun canale di coach verificato da questa ricerca [NV] | **3** |
| **Patreon** | Post pubblici (testo, video) | **Nessun feed ufficiale per i post**. Il Public RSS copre solo gli episodi podcast [V, supporto Patreon] | Non verificati [NV] | Non verificati | **2** |
| **Skool** | Post di community, spesso dietro login | Nessuna API ufficiale trovata. Scraper di terze parti (Apify) dicono cose contrastanti: alcuni dicono che i post pubblici si leggono senza login, altri che servono i cookie di un membro [NV, contrasto tra fonti] | Termini di Skool **non letti** [NV]. Gli scraper dichiarano che la responsabilità è dell'utente | Non verificati | **1** |
| **Circle, Mighty Networks** | Community a pagamento | Nessun RSS né API pubblica trovata [NV] | Non cercati [NV] | Non verificati | **1** |
| **Kajabi, Teachable, Thinkific** | Lezioni gratuite (anteprime) | Nessun RSS trovato. L'anteprima gratuita richiede un account per alcuni corsi [V, help Thinkific] | Non cercati [NV]. Tutte e tre hanno tolto il piano gratuito (solo prova) [V, confronto di terzi] | Non verificati | **1** |
| **Whop, Discord** | Server Discord pubblici (alcuni) | Nessuna API per leggere i messaggi di server altrui [V, regole Discord: Developer Policy]. Discord ha bloccato a fine 2025 un sito di scraping (Spy.pet) [V, stampa] | ToS Discord: scraping e uso per AI vietati di fatto [V, cronaca del caso]. Termini Whop non letti [NV] | Non verificati | **1** |
| **Facebook Groups** | Gruppi pubblici | Groups API: accesso ristretto e non più utile per gruppi altrui [NV, fonti in conflitto]. Meta Content Library: solo ricercatori accreditati [V] | Policy Meta sullo scraping non trovata [NV] | Non verificati | **1** |
| **Threads** | Post pubblici | API ufficiale per l'account proprio (pubblicare, insight). Per leggere post altrui: scraper di terze parti, non verificati [NV] | Lo scraper stesso dice che Meta vieta la raccolta automatica senza permesso [NV, claim di terzi] | Non verificati | **2** |
| **X (Twitter)** | Post pubblici | API a consumo (pay-per-use) dal 2026 [V, docs X]. Piani fissi vecchi in dismissione: fonti in conflitto [NV] | Termini X non letti [NV] | Non verificati | **2** |
| **LinkedIn** | Post pubblici di coach | Non cercato [NV] | Non cercato [NV] | Non verificati | **1** (stima) |

---

## Dettagli

### Substack: la piattaforma più utile
- Pattern del feed: `https://<pubblicazione>.substack.com/feed` [V, più fonti concordi].
- I post gratuiti sono nel feed. Per i post a pagamento il feed mostra solo l'anteprima; il feed completo richiede un token personale. **Il token non va mai usato né salvato nel repo.**
- Non ho potuto aprire nessun feed reale da questa sessione. Prima di usarli, controllare ogni URL.

### Blog con RSS
- Stronger by Science e Menno Henselmans sono probabilmente su WordPress, quindi `/feed/` è l'ipotesi standard [NV].
- Il feed Simplecast "Stronger By Science Subscriber Q&A" è a pagamento per i sottoscrittori: **escluso**.
- Alan Aragon (AARR): il sito ha un indice delle uscite; nessun Substack trovato [NV].

### Telegram
- Telegram indica che il contenuto dei canali pubblici è visibile sul web senza account e indicizzato dai motori [V, telegram.org].
- Esempio ufficiale nella pagina: `t.me/s/FinancialTimes` [V]. Non l'ho aperto da qui (host bloccato).
- Limiti: i canali privati e i gruppi non si leggono; commenti e reazioni spesso non compaiono [NV, scraper].

### Piattaforme chiuse
- Skool, Circle, Mighty, Kajabi, Thinkific, Teachable, Whop, Discord: nessun accesso gratuito e lecito trovato. Usarli richiederebbe un account (vietato per noi: l'utente deve usare solo profili dedicati, come da CLAUDE.md, e io non mi registro).
- Discord: lo scraping per AI è stato contrastato in modo esplicito (caso Spy.pet, 2025-2026) [V, stampa]. **Non toccare.**

---

## Novità e tendenze
- Molti coach spostano i contenuti gratuiti su Substack e YouTube, e lasciano il materiale a pagamento nelle community chiuse [NV, osservazione generale].
- X ha passato le API a pagamento per uso: costo non trascurabile per chi legge molti post [V].
- Le piattaforme chiuse tolgono il piano gratuito: il materiale utile resta su canali aperti.

## Cosa consiglio
Le 10 fonti testuali gratuite da aggiungere all'app. Il feed è **[NV]** finché non si apre da una rete che lo permette. Da aggiungere solo dopo verifica dal vivo.

| # | Fonte | Tipo | Feed candidato | Stato |
|---|---|---|---|---|
| 1 | Stronger by Science | Blog, evidence-based forza | `https://www.strongerbyscience.com/feed/` | [NV] |
| 2 | Menno Henselmans | Blog, evidence-based ipertrofia | `https://mennohenselmans.com/feed/` | [NV] |
| 3 | Renaissance Periodization (blog) | Blog, allenamento | feed non trovato; provare `/feed/` sul sito | [NV] |
| 4 | Rehab Science (Tom Walters) | Substack, riabilitazione | `https://rehabscience.substack.com/feed` (ipotesi, dal nome del Substack citato nel dossier 22) | [NV] |
| 5 | Alan Aragon Research Review | Sito AARR (nessun Substack trovato) | Nessun feed trovato | [NV] |
| 6 | Examine | Riassunti di studi (solo in parte gratuiti) | Nessun RSS trovato | [NV] |
| 7 | Canale Telegram pubblico di un coach evidence-based | Telegram | `https://t.me/s/<canale>` (da scegliere) | [NV] |
| 8 | Brad Schoenfeld | Newsletter, se esiste | Non trovata | [NV] |
| 9 | Substack di coach italiani di fisioterapia o nutrizione | Substack | Da cercare con ricerca in italiano | Da fare |
| 10 | Patreon: post pubblici di un coach | Patreon | Nessun feed ufficiale: non aggiungere | Escluso |

**Azione proposta:** ricerca mirata in una seconda ondata, con rete aperta a `strongerbyscience.com`, `mennohenselmans.com`, `t.me`, `substack.com`, per chiudere i [NV] di questa tabella.

## Fonti
- Telegram, pagina tour canali: https://telegram.org/tour/channels (snippet di ricerca, [V])
- Guide sul preview pubblico Telegram: https://dev.to/perufitlife/how-to-scrape-public-telegram-channels-without-the-api-login-or-mtproto-4438 (terza parte, [NV])
- Patreon Public RSS: https://support.patreon.com/hc/en-us/articles/40246824144269 ([V] solo podcast)
- Patreon sicurezza feed: https://support.patreon.com/hc/en-us/articles/360001830391-RSS-feed-security-protection
- Substack feed pattern: https://docs.feedly.com/article/645-how-to-find-substack-rss-feeds ([V] pattern, più fonti)
- Stronger by Science, pagina about: https://strongerbyscience.com/about/ (non aperta)
- Examine, Research Feed: https://examine.com/articles/new-feature-continuous-research-feed
- Thinkific, anteprima gratuita: https://support.thinkific.com/hc/en-us/articles/360030722473
- Discord ToS: https://discord.com/tos
- Discord, caso Spy.pet: https://www.pcgamer.com/software/discord-drops-the-hammer-on-data-scraping-spypet-website-says-it-is-considering-appropriate-legal-action
- Meta Content Library: https://developers.facebook.com/docs/content-library-and-api/content-library-api/overview
- X API pricing: https://docs.x.com/x-api/getting-started/pricing
- Threads changelog: https://developers.facebook.com/docs/threads/changelog
