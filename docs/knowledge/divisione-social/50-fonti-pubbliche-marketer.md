# 50 – Fonti pubbliche e gratuite di TikTok e Instagram per marketer – ricerca del 2026-12-04

Tema: fonti pensate per marketer che possiamo usare come canale di scoperta e lettura (trend, creator, annunci), senza login e a costo zero.
Legenda: **[V]** = verificato in una pagina letta o in un risultato di ricerca attendibile; **[NV]** = non verificato (solo snippet di ricerca, fonti di terzi o pagine ufficiali non raggiungibili).

**Limiti di questa passata (importante):**
- Ricerche web usate: 9 su 15 (budget rispettato). Tre `WebFetch` su pagine ufficiali (`ads.tiktok.com`, `developers.facebook.com`, `developers.google.com`) non si sono risolte da questa sessione (DNS, host fuori dalla allowlist). Quindi **nessuna pagina ufficiale è stata letta direttamente**: tutto ciò che è ufficiale è [NV] e viene da snippet.
- Per sbloccare: aggiungere `ads.tiktok.com`, `developers.facebook.com` e `developers.google.com` alle impostazioni di rete della sessione e rifare la verifica.

## Sintesi
1. **TikTok Creative Center (Trends)** è la fonte gratuita più utile: hashtag in classifica per Paese, settore e periodo (7, 30, 120 giorni). Accesso senza login per la parte generale; il login sblocca altri dati. Per i creator in classifica i dati sono ristretti ai membri della Creator Marketplace [NV, da snippet].
2. **TikTok One / Creator Marketplace** serve a chi compra campagne: la ricerca creator richiede un account TikTok One o business verificato. Non è una fonte pubblica. Da escludere.
3. **TikTok Symphony Creative Studio** è uno strumento per creare video con AI, gratis con account TikTok for Business. Non è una fonte di dati su creator: utile solo se un giorno vogliamo produrre materiale. Non ci serve ora.
4. **Meta Ad Library** (annunci, Facebook e Instagram) è consultabile senza login dal sito pubblico [NV, da snippet]. Per l'API `ads_archive` servono un'app Meta, un token e, secondo fonti di terzi, la verifica d'identità: ma l'API copre soprattutto annunci politici e sociali, non gli annunci dei fitness creator. Utile solo per controllare chi paga pubblicità, non per scoprire contenuti.
5. **Google Trends**: nessuna API ufficiale aperta. L'API è in alpha su domanda (luglio 2025) [V, da snippet del blog Google]. Il sito Trends resta gratuito e manuale.
6. **Instagram Reels**: non esiste una fonte ufficiale per creator o trend di nicchia accessibile a un marketer esterno. Le app di terzi per l'audio sono commerciali o con versione gratuita limitata.

## Strumenti/fonti (tabella)

| Fonte | Cosa offre gratis | Accesso senza login? | API / JSON | Dà link ai video? | Utile per scoprire trainer e argomenti? | Rischio | Stato |
|---|---|---|---|---|---|---|---|
| **TikTok Creative Center – Trends, hashtag** | Hashtag in classifica per Paese, settore (es. Health & Wellness / fitness [NV] sulla categoria esatta), periodo 7/30/120 giorni | Sì [NV, da snippet e guide di terzi] | Nessuna API pubblica verificata; nessun export confermato [NV] | No, di solito solo nomi e statistiche [NV] | **Alta** per argomenti (es. hashtag di nicchia in crescita) | Basso: pagina pubblica, nessun account | Attivo [NV: pagina ufficiale non letta] |
| **TikTok Creative Center – Creator e video** | Classifiche creator e video top | Parziale: i creator in classifica sono quelli della Creator Marketplace, soglie di engagement, pubblicazione e follower [NV, da snippet] | Non verificato | Non verificato | **Media**: mostra solo creator già sotto contratto con TikTok, quindi vicini al mercato pubblicitario, non alla nicchia "prove scientifiche" | Basso | [NV] |
| **TikTok One / Creator Marketplace** | Ricerca creator per parola chiave, nicchia, pubblico, engagement | **No**: serve account TikTok One o business verificato [NV, da snippet] | No | — | Alta per i brand, nulla per noi senza account business | Alto se usiamo un account: viola la regola "no account principale" | Da escludere |
| **TikTok Symphony Creative Studio** | Generatore video AI per account TikTok for Business; disponibile a tutti gli utenti loggati (non US per alcune funzioni a pagamento) [NV] | No, serve account business | No | No | Nulla per la scoperta | Basso, ma è un account business | Attivo [NV] |
| **Meta Ad Library (sito pubblico)** | Ricerca annunci attivi e archiviati di Facebook e Instagram, per parola chiave, Paese, pagina | Sì, senza login Facebook [NV, da snippet] | Sito; scraper di terzi su Apify (non ufficiali) | Sì, link allo snapshot dell'annuncio [NV] | **Media-bassa**: vedi chi fa pubblicità a fitness/integratori. Le pagine dei creator non sono separate dai brand: controllo manuale | Basso per uso manuale. Scraping: vietato dai termini [NV] | Attivo [NV] |
| **Meta Ad Library API (`ads_archive`)** | Dati annunci via API | No: serve app Meta, token con `ads_read`, accettazione dei termini "Authorized Access to Public Information" e, secondo fonti di terzi, verifica d'identità personale [NV] | Sì (JSON) | Link allo snapshot [NV] | Bassa: copre soprattutto annunci politici e sociali, non i reel dei creator | Medio: richiede un'app e un'identità (no per il nostro vincolo) | [NV, pagina ufficiale non letta] |
| **Google Trends (sito)** | Andamento di ricerche per parola chiave e Paese; confronto tra termini | Sì | No | No | **Alta** per capire quanto cerca la gente "zona 2", "mobilità anca", ecc. | Basso | Attivo |
| **Google Trends API** | Dati di ricerca via API | No: alpha su domanda (luglio 2025) [V, snippet del blog Google] | Sì, ma solo per ammessi | No | Media, se mai accettati | Basso | Alpha. Stato 2026 non confermato |
| **Instagram: audio di tendenza (Professional Dashboard)** | Lista audio di tendenza per account professionali | No: serve account professionale; disponibile in alcuni Paesi (US) [NV] | No | No | Bassa | Account professionale da evitare | [NV] |
| **Instagram: account ufficiale Creators / Creator Trend Report** | Articoli e report di tendenze | Sì | No | No | Media per tendenze generali, non per creator di nicchia | Nullo | [NV] |
| **App di terzi per audio Reels** (Trending Reels Analytics, ReelTrends, ReelsAudio) | Analisi audio, numero di reel, plays | Sì, dopo installazione | No | Non verificato | Bassa | Basso: versione gratuita limitata; non affiliate a Meta | [NV] (descrizioni dello store) |
| **Virlo, Heepsy, Modash, IQfluence (classifiche di creator, siti di terzi)** | Classifiche pubbliche di creator per nicchia e Paese | Sì, parziale | Non verificato | Non verificato | **Media**: liste utili come punto di partenza per candidati. Metodo e periodo diversi tra siti | Basso; sono dati di terzi, non verificati | Attivi [NV] (es. Virlo: finestra 15 set – 10 nov 2026, dato di terzi) |

## Dettagli

### 1. TikTok Creative Center
- Gratuito. Trend di hashtag per Paese e settore. Filtri: periodo, settore, "New to Top 100" [NV].
- Per la nicchia fitness: cercare in Health & Wellness / fitness; le liste di hashtag di terzi (es. #fitness, #gym, #workout, #fittok) sono statiche e non vanno prese come dato del momento [NV].
- Per i creator, il dato è limitato a chi è nella Creator Marketplace: quindi non è una lista di nostri candidati, ma un segnale di chi lavora con i brand.

### 2. TikTok One / Creator Marketplace
- Ricerca creator con filtri (nicchia, pubblico, engagement, località) e funzioni AI solo per clienti selezionati [NV].
- Richiede login business. Non lo usiamo: conflitto con la regola del progetto (niente account principale, niente account che non sia dedicato).

### 3. Meta Ad Library e API
- Il sito pubblico si consulta senza login [NV]. È utile per verificare se un trainer o un nutrizionista fa pubblicità a integratori o kit: il criterio "niente vendita" in `creator.md`.
- L'API `ads_archive`: fonti di terzi dicono che servono app, token e verifica d'identità, e che copre annunci politici e sociali. Non l'abbiamo letta sulla pagina Meta. Per il nostro uso non è prioritaria.
- Gli scraper su Apify per la Ad Library sono di terzi, non ufficiali. Usarli solo dopo aver letto i termini Meta [NV].

### 4. Google Trends
- Il sito è gratuito e senza login. L'API è in alpha con domanda di accesso (blog Google, luglio 2025) [V]. Una fonte di terzi dice "ancora alpha" a ottobre 2026: data non confermata [NV].
- Fonti a pagamento (DataForSEO, SerpApi) esistono: non sono consigliate per il nostro costo.

### 5. Instagram
- Per tendenze audio e creator, l'unica fonte ufficiale è dentro l'app con account professionale: da evitare.
- Le app di terzi sono commerciali e la versione gratuita è limitata. Non ho verificato prezzi né accuratezza.

## Novità e tendenze
- TikTok Symphony: a giugno 2025 TikTok ha presentato lo studio creativo AI, gratuito per account business [NV, da snippet]. Nuove funzioni (agente per annunci, modelli video di terzi) con possibili costi aggiuntivi [NV].
- Meta: la Ad Library resta pubblica; la pagina per sviluppatori non è stata letta da questa sessione.
- Google Trends API: ancora in alpha secondo le fonti trovate; nessun annuncio di apertura generale [NV].

## Cosa consiglio
1. **Usare Creative Center – Trends (hashtag) come fonte settimanale manuale**, come già previsto in `08-scoperta-watchlist.md`. È gratis, senza login, senza rischio di ban. Serve per scegliere argomenti dei contenuti del coach.
2. **Usare Google Trends (sito) per le parole chiave di nicchia** ("zona 2", "mobilità anca", ecc.). Gratis, senza login.
3. **Controllare la Meta Ad Library (sito pubblico) a mano** per i candidati creator: se fanno pubblicità a integratori, escluderli. Niente scraping.
4. **Non usare TikTok One, Creator Marketplace, Symphony né l'Instagram Professional Dashboard**: richiedono un account business, e la regola del progetto vieta di usare account non dedicati.
5. **Non aprire un'app Meta per l'API `ads_archive`** adesso: non copre i contenuti che ci servono.
6. **Prima di tutto, sbloccare la rete** (`ads.tiktok.com`, `developers.facebook.com`, `developers.google.com`) e rileggere le pagine ufficiali. Questa passata è in gran parte [NV].

## Domande aperte
- Il Creative Center mostra davvero la categoria fitness e i dati senza login? [NV] Serve la pagina ufficiale.
- Esiste un export o una API pubblica del Creative Center? [NV]
- Qual è il limite di "soglie" per i creator in classifica nel Creative Center? [NV]
- Lo stato 2026 dell'API Google Trends: ancora alpha? [NV]

## Fonti (URL)
- TikTok, guida Trends (Creative Center), come usarlo: https://ads.tiktok.com/help/article/how-to-use-trends (non raggiunta, DNS; snippet [NV])
- TikTok Creative Center, Health & Wellness: https://ads.tiktok.com/business/creativecenter/quicktok/online/Health_Wellness/pc/en (snippet)
- TikTok One, accesso alle informazioni sui creator: https://ads.tiktok.com/resources/help/article/how-to-access-creator-information-on-tiktok-one (snippet [NV])
- TikTok One, trovare creator: https://ads.tiktok.com/resources/help/article/how-to-find-creators-who-work-with-tiktok-one (snippet)
- TikTok Creator Marketplace (guida di terzi): https://later.com/blog/tiktok-creator-marketplace/ [NV]
- TikTok Symphony Creative Studio (blog TikTok): https://ads.tiktok.com/business/en-CA/blog/symphony-creative-studio (snippet [NV])
- Meta, Authentication Marketing API: https://developers.facebook.com/docs/marketing-api/get-started/authentication (snippet)
- Meta, Ads Archive (ads_archive) reference: https://developers.facebook.com/docs/graph-api/reference/ads_archive/ (non raggiunta, DNS)
- Meta, Ad Library pubblica: https://www.facebook.com/ads/library/ (snippet [NV])
- Meta Ad Library API, guida di terzi sui requisiti: https://apidog.com/blog/facebook-ad-library-api [NV]
- Google Trends API, annuncio alpha: https://developers.google.com/search/blog/2025/07/trends-api (snippet [V])
- Google Trends API, accesso anticipato: https://developers.google.com/search/apis/trends (non raggiunta, DNS)
- Virlo, classifica wellness TikTok (dato di terzi): https://virlo.ai/data/wellness-influencers [NV]
- Heepsy, fitness TikTok US (dato di terzi): https://www.heepsy.com/en/find-influencers/tiktok/fitness/united-states [NV]
- Trending Reels Analytics (App Store): https://apps.apple.com/us/app/id6450431652 [NV]
