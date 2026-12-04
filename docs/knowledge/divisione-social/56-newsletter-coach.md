# 56 – Newsletter gratuite dei coach evidence-based (EN e IT)

Data: **2026-12-04**. Ricercatore `ricercatore-social` (Haiku). Ricerca: 15 WebSearch, **0 WebFetch riusciti**: 4 tentativi su siti ufficiali (developers.cloudflare.com, beehiiv.com, strongerbyscience.com, peterattiamd.com) hanno dato errore DNS, cioè dominio non raggiungibile dalla sessione. Tutto quello che segue viene da snippet di ricerca, non da pagine aperte.
Legenda: [V] = confermato da snippet di fonte ufficiale o da più fonti; [NV] = non verificato.

> **Limite di rete.** Per verificare i feed servono questi host nella rete della sessione: `strongerbyscience.com`, `peterattiamd.com`, `www.beehiiv.com`, `developers.cloudflare.com`, `sigmanutrition.com`, `barbellmedicine.com`, `rpstrength.com`, `examine.com`, `*.substack.com`. Vedi `09-permessi-e-limiti.md`.

---

## Sintesi (5 righe)
1. Quasi tutte le newsletter dei coach evidence-based sono **gratuite via email**, ma il contenuto forte sta in abbonamenti a pagamento (MASS, Sigma Premium, Barbell Medicine Plus, Examine+, Attia Premium). Il gratuito è utile ma sottile [V, snippet].
2. Il **feed RSS** è il canale più semplice e gratuito: Substack e Ghost lo offrono per default [V, pattern e help Ghost]; beehiiv lo genera nelle impostazioni [V, snippet]. Per Kit, Stronger by Science e la maggior parte dei siti dei coach **non ho trovato un feed pubblico** [NV].
3. Il testo completo nel feed **non è garantito**: va controllato per ogni fonte [NV].
4. L'idea "email dedicata + Cloudflare Email Worker" è **tecnicamente fattibile e gratuita nel piano base**, ma con limiti stretti di CPU (10 ms per richiesta nel piano gratuito) e con un costo nascosto: serve un **dominio** su Cloudflare [NV, costo del dominio non verificato].
5. Consiglio: prima i feed RSS (Substack, Ghost, beehiiv, siti WordPress) dove esistono; l'email route solo per le newsletter senza feed, dopo test.

---

## Strumenti/fonti (tabella)

### A. Newsletter in inglese

| # | Newsletter (coach) | Piattaforma | Archivio web | Feed RSS | Frequenza | Testo nel feed | Gratuita? | Stato |
|---|---|---|---|---|---|---|---|---|
| 1 | Stronger by Science (Greg Nuckols) | Kit (`strongerbyscience.kit.com`) | `strongerbyscience.com` (articoli, Q&A) [V] | Non trovato [NV] | Non chiara; ultima uscita vista feb 2025 [V, snippet] | [NV] | Email gratuita; **MASS Research Review a pagamento** [V] | Feed: no. Archivio: sì |
| 2 | Stronger by Science Research Spotlight | Non chiara [NV] | Pagina su summify.io [V] | [NV] | Settimanale, un solo studio alla volta [V, snippet] | [NV] | Gratuita [V, snippet] | Da verificare |
| 3 | Menno Henselmans | WordPress [NV] | `mennohenselmans.com/posts` [V] | `…/feed` probabile [NV] | Non chiara | [NV] | Iscrizione e corso email gratuiti [V] | Feed da provare |
| 4 | Sigma Nutrition (Eric Trexler appare come ospite) | Sito proprio | `sigmanutrition.com/blog` [V] | Podcast aperto su Libsyn/Castbox [V]; feed blog **non trovato** [NV] | Settimanale (podcast) | [NV] | Email gratuita [V]; **Premium** a pagamento, con feed privato [V] | Podcast sì; blog da verificare |
| 5 | Barbell Medicine | Sito proprio | `barbellmedicine.com/articles` [V] | [NV] | **Mensile** (Barbell Medicine Review) [V] | [NV] | Articoli e piani d'azione gratuiti [V]; Plus a pagamento [V] | Da verificare |
| 6 | Examine (Examine.com) | Sito proprio | `examine.com/articles` [V] | Non trovato [NV] | Settimanale o mensile, a scelta [V] | No (solo riassunti) [NV] | Email gratuita; ricerca completa in **Examine+** a pagamento [V] | Feed: no |
| 7 | Peter Attia (newsletter) | Sito proprio (non Substack) [V] | `peterattiamd.com` [V] | [NV] | Settimanale [V, snippet] | [NV] | Newsletter gratuita; **Premium** a pagamento [V] | Feed: da cercare |
| 8 | RP / Mike Israetel | Non trovata newsletter generale [NV] | `rpstrength.com/pages/science` [V] | Non trovato [NV] | – | – | Guide gratuite in cambio di email [V] | Non è una newsletter |
| 9 | Rehab Science (Tom Walters) | Substack `@rehabscience` [V] | `rehabscience.substack.com` (ipotesi) [NV] | `…/feed` standard Substack [V pattern] | [NV] | [NV] | Articoli spesso gratuiti [NV] | Feed da provare |
| 10 | Dr. Cameron Sepah | Substack `doc.substack.com` [V, URL] | `doc.substack.com/archive` [NV] | `…/feed` standard [V pattern] | [NV] | [NV] | [NV] | Candidato, contenuto non letto |
| 11 | Rachel Pojednic (Strong Process) | Substack [V, URL] | `rachelepojednic.substack.com` [V] | `…/feed` standard [V pattern] | [NV] | [NV] | [NV] | Candidato, contenuto non letto |
| 12 | Muscle Hacking | Substack [V, URL] | `musclehacking.substack.com/archive` [V] | `…/feed` standard [V pattern] | [NV] | [NV] | [NV] | Candidato, contenuto non letto |

### B. Newsletter in italiano

| # | Newsletter | Piattaforma | Archivio web | Feed RSS | Frequenza | Testo nel feed | Gratuita? | Stato |
|---|---|---|---|---|---|---|---|---|
| 13 | Ultranerd (Davide Ambrosini) – corsa di resistenza e scienza | Substack [V, snippet] | Archivio Substack [V pattern] | `…/feed` standard [V pattern] | Settimanale [V, snippet] | [NV] | Sì, parte gratuita [NV] | Candidato forte per la scienza, ma focus corsa |
| 14 | Elena Casiraghi, PhD – scienza dello sport e nutrizione | Substack [V, URL] | `elenacasiraghi.substack.com` [V] | `…/feed` standard [V pattern] | [NV] | [NV] | [NV] | Candidato |
| 15 | Pasto Libero (Jacopo Tadini) | Substack [V, URL] | `jacopotadini.substack.com` [V] | `…/feed` standard [V pattern] | [NV] | [NV] | [NV] | Focus non confermato: da controllare |

### C. Piattaforme (per chi ha un sito del coach)

| Piattaforma | Feed RSS | Note | Fonte |
|---|---|---|---|
| **Substack** | `https://<nome>.substack.com/feed` [V, più fonti] | Post gratuiti nel feed; post a pagamento con token personale: **non usare né salvare il token** | [V pattern] |
| **Ghost** | `https://<sito>/rss/` [V, help Ghost] | Feed di default su tutti i siti Ghost. Se il sito è privato, il feed non è pubblico | [V, help Ghost] |
| **beehiiv** | URL unico per pubblicazione, finisce in `.xml`; si genera in Impostazioni > Publication > RSS Feed [V, snippet; nomi dei menu NV] | Rigenerare il feed cambia URL. Esiste anche RSS-to-Send per inviare email da un feed | [V, snippet] |
| **Kit (ex ConvertKit)** | Creator Profile con archivio pubblico [V]. **Feed RSS dell'archivio non confermato** [NV] | Kit usa il feed in entrata (RSS-to-email), non in uscita | [NV] |
| **WordPress** | `/feed/` standard [NV, ipotesi comune] | Vale per Menno Henselmans, E3 Rehab, ecc. da verificare | [NV] |

### D. Email dedicata + Cloudflare Email Worker (l'idea da valutare)

| Voce | Valore | Stato |
|---|---|---|
| Email Routing (gratuito sul piano Free) | Disponibile su Free e a pagamento; inoltra o passa a un Worker [V, snippet Cloudflare] | [V] |
| Dimensione massima messaggio | 25 MiB [V, snippet Cloudflare] | [V] |
| Regole e indirizzi | 200 per ciascuno [V, snippet Cloudflare] | [V] |
| CPU Worker, piano Free | 10 ms di CPU per richiesta; le email contano come richieste Worker [V, snippet Cloudflare] | [V] |
| Errore se si supera la CPU | `EXCEEDED_CPU`, messaggio non elaborato [V, snippet Cloudflare] | [V] |
| Invio di email | Gratis solo verso indirizzi verificati; verso altri serve il piano a pagamento [V, snippet Cloudflare] | [V] |
| Email Sending gratuito (novembre 2026) | Indicato da un blog terzo, non confermato [NV] | [NV] |
| Costo del dominio | Serve un dominio gestito da Cloudflare. Costo annuo non verificato [NV] | [NV] |
| Parser email (es. PostalMime) | Citato in una guida terza; `message.raw` è leggibile una sola volta, quindi va bufferizzato [NV] | [NV] |

---

## Dettagli

### Feed o email? Confronto
- **Feed RSS** (Substack, Ghost, beehiiv, WordPress): gratuito, nessun server, il Worker legge solo un URL con `fetch`. Limite: non tutte le newsletter lo hanno, e il testo può essere solo un estratto [NV].
- **Email dedicata + Worker**: copre le newsletter senza feed (Stronger by Science, Barbell Medicine, Examine, Attia). Costi: dominio, tempo di CPU del piano Free molto basso, parsing delle email HTML che può superare 10 ms. Probabilmente serve il piano a pagamento per l'uso reale [NV].

### Rischi e regole del progetto
- **Repo pubblico**: nessun testo di newsletter e nessun indirizzo email nel repo. Il testo estratto va solo sul server (Cloudflare), come previsto da CLAUDE.md.
- **Diritti d'autore**: le newsletter a pagamento sono protette. Il coach può usare solo il riassunto e il link, non il testo integrale salvato [NV, da confermare con i termini di ogni fonte].
- **Termini d'uso**: non letti per nessuna newsletter [NV].
- **Account**: iscriversi con un indirizzo dedicato, mai con l'account principale dell'utente (CLAUDE.md). Non usare credenziali di abbonamenti a pagamento.
- **Token dei feed privati** (Sigma Premium, Substack a pagamento): non usare, non salvare.

### Novità e tendenze
- I coach spostano il contenuto gratuito verso Substack e email, e il materiale approfondito verso abbonamenti (MASS, Sigma Premium, Examine+, Attia Premium) [V, snippet].
- Kit e beehiiv sono in crescita come piattaforme per newsletter, ma il feed in uscita non è sempre pubblico [NV].

---

## Cosa consiglio

**Fase 1 (subito, costo zero, dopo test con la rete aperta):**
1. **Menno Henselmans**: `https://mennohenselmans.com/feed/` [NV]. Ottimo rapporto qualità/costo.
2. **Rehab Science**: `https://rehabscience.substack.com/feed` [NV, sottodominio da verificare].
3. **Cameron Sepah, Rachel Pojednic, Muscle Hacking**: feed Substack standard [V pattern], contenuto da leggere prima di aggiungere.
4. **Ultranerd** e **Elena Casiraghi** (italiani, Substack): feed standard, da verificare.
5. **Sigma Nutrition**: il podcast ha un feed aperto [V]; il blog no. Aggiungere solo il podcast come fonte audio.

**Fase 2 (solo se serve, dopo verifica):**
6. **Stronger by Science, Barbell Medicine, Examine, Attia**: nessun feed pubblico trovato. Valutare l'email route con dominio Cloudflare. Prima chiedere all'utente se vuole pagare o usare il gratuito.

**Non fare:**
- Non usare token di feed a pagamento.
- Non iscrivere l'account principale dell'utente.
- Non salvare testo integrale di newsletter a pagamento nel repo.

**Azione proposta:** aprire la rete della sessione per `strongerbyscience.com`, `peterattiamd.com`, `www.beehiiv.com`, `developers.cloudflare.com`, `sigmanutrition.com`, `barbellmedicine.com` e `*.substack.com`, poi ripetere la verifica dei feed (Fase 1) e dei limiti Cloudflare. Aggiungere il costo dell'email route (dominio) in `docs/knowledge/costi.md` solo dopo la verifica.

---

## Fonti
- Stronger by Science, about (snippet): https://strongerbyscience.com/about/ [V, snippet]
- Stronger by Science, Kit: https://strongerbyscience.kit.com [V, snippet]
- Stronger by Science Research Spotlight: https://summify.io/discover/entities/software/stronger-by-science-research-spotlight-newsletter [V, snippet]
- Stronger by Science, email list (snippet): https://www.strongerbyscience.com/?p=50148 [V, snippet]
- Eric Trexler, Sigma Nutrition podcast: https://sigmanutrition.com/episode-list [V, snippet]
- Sigma Nutrition, premium: https://sigmanutrition.com/premium-members-area [V, snippet]
- Sigma Nutrition, feed podcast e Premium: https://sigmanutrition.com/category/podcasts/ [V, snippet]
- Barbell Medicine, articoli: https://www.barbellmedicine.com/articles/ [V, snippet]
- Barbell Medicine, newsletter mensile: https://www.barbellmedicine.com/?p=24903 [V, snippet]
- Menno Henselmans, articoli: https://mennohenselmans.com/posts/ [V, snippet]
- Menno Henselmans, corso e aggiornamenti: https://mennohenselmans.com/rebranding-free-course-updates/ [V, snippet]
- Examine, feed di ricerca: https://examine.com/articles/new-feature-continuous-research-feed [V, snippet]
- Examine, newsletter (LinkedIn/Milled): https://milled.com/examine/examine-newsletter-october-2026-updates--zF8NW_GEiQhlMEA [V, snippet]
- Peter Attia, newsletter: https://peterattiamd.com/newsletter/ [V, snippet]
- RP Strength, guide gratuite: https://rpstrength.com/pages/dr-mike-free-guides [V, snippet]
- Rehab Science, Substack: https://substack.com/@rehabscience [V, snippet]
- Ultranerd: https://reletter.com/publications/ultranerd-studiare-tanto-correre-troppo [V, snippet]
- Elena Casiraghi: https://elenacasiraghi.substack.com/about [V, snippet]
- Pasto Libero (Jacopo Tadini): https://jacopotadini.substack.com/about [V, snippet]
- Dr. Cameron Sepah: https://doc.substack.com [V, snippet]
- Strong Process (Rachel Pojednic): https://rachelepojednic.substack.com [V, snippet]
- Muscle Hacking: https://musclehacking.substack.com/archive [V, snippet]
- Feed Substack (pattern): https://docs.feedly.com/article/645-how-to-find-substack-rss-feeds [V pattern, già in 34-altre-piattaforme-coach.md]
- beehiiv, RSS: https://www.beehiiv.com/support/article/9363537272215-how-to-enable-and-use-rss [V, snippet]
- Ghost, dove trovare il feed RSS: https://ghost.org/help/where-can-i-find-my-rss-feed [V, snippet]
- Kit, archivio newsletter: https://help.kit.com/en/articles/7002581-how-to-migrate-your-newsletter-archive-to-your-kit-creator-profile [V, snippet]
- Cloudflare, limiti Email Routing: https://developers.cloudflare.com/email-routing/limits/ [V, snippet; pagina non aperta]
- Cloudflare, limiti Workers (CPU piano Free): https://developers.cloudflare.com/workers/platform/limits/ [V, snippet; pagina non aperta]
- Cloudflare, Email Workers: https://developers.cloudflare.com/email-service/platform/pricing/ [V, snippet]
- Guida terza sull'invio gratuito (apidog): https://apidog.com/blog/is-cloudflare-email-sending-free/ [NV, terza parte]
- Riferimento terzo su Email Workers (jsdelivr): https://cdn.jsdelivr.net/npm/memory-journal-mcp@8.0.1/skills/cloudflare/references/email-workers/README.md [NV, contiene cifre non coerenti con Cloudflare]
- Domini non risolti dalla sessione: developers.cloudflare.com, www.beehiiv.com, strongerbyscience.com, peterattiamd.com
