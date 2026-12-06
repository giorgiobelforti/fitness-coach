# Podcast dei coach basati sulle prove: feed RSS gratuiti – 2026-12-04

## Sintesi
- **Limite di questa ricerca**: da questa sessione non si risolvono `itunes.apple.com`, `feeds.megaphone.fm`, `sigmanutrition.com`, `feeds.simplecast.com`. Quindi nessun feed è stato letto né verificato. Gli URL sotto vengono da snippet di ricerca e sono marcati [NV]. Per sbloccare: consentire questi host nelle impostazioni di rete della sessione.
- **Scoperta importante**: il podcast principale *The Stronger by Science Podcast* risulta in pausa a tempo indeterminato (Podscan [V, snippet]). Il feed Simplecast trovato (`x0Y0_z_f`) è invece il Q&A per gli abbonati alla newsletter, non il podcast principale [V, snippet]. Non usarlo come fonte principale.
- Feed trovati con URL: Huberman Lab (Megaphone) [NV], Sigma Nutrition Radio (`/feed/podcast`) [NV]. Per Peter Attia, Barbell Medicine, RP Strength e Revive Stronger il feed non è stato trovato.
- Trascrizioni: il tag `<podcast:transcript>` (Podcasting 2.0) esiste ed è supportato da Apple Podcasts e Spotify secondo un articolo [V, snippet; da controllare]. Non ho potuto controllare quali feed lo usano.
- **Costo trascrizione** (Workers AI Whisper): un episodio di 60 min costa circa 2.468 neuroni (modello `whisper`) o 2.798 neuroni (`whisper-large-v3-turbo`). Con 10.000 neuroni gratis al giorno, sono circa 3-4 episodi al giorno gratis. Oltre, circa 0,03 $ per episodio [V, pagina prezzi Cloudflare, snippet].
- **Podcast Index API**: gratuita, con chiave da api.podcastindex.org. Richiede uno User-Agent personalizzato [V, snippet].
- **Cosa consiglio**: usare Sigma Nutrition e Huberman come feed da verificare per primi, con un test su un episodio. Per i trainer, cercare prima le trascrizioni ufficiali (`podcast:transcript`) prima di trascrivere con Whisper.

## Strumenti/fonti (tabella)

Qualità 1-5 è una mia valutazione per il nostro scopo (trainer e nutrizionisti basati sulle prove). Frequenza e durata sono [NV]: non verificate in un feed letto.

| # | Podcast | feedUrl | Frequenza | Durata media | Trascrizione | Qualità | Cosa consiglio |
|---|---|---|---|---|---|---|---|
| 1 | Sigma Nutrition Radio (Danny Lennon) | `https://sigmanutrition.com/feed/podcast` [NV] | [NV] | [NV] | Non verificata | 4 | Feed da testare: nutrizione basata sulle prove. Controllare se ha `podcast:transcript` |
| 2 | Huberman Lab | `https://feeds.megaphone.fm/hubermanlab` [NV]; alternativa Omny: `https://www.omnycontent.com/d/playlist/3e8197bc-43df-4bcf-835b-add3005e7857/5885e792-b114-48a3-b293-afd9008d9249/ba217d62-ad63-4c36-acef-afd9008d926f/podcast.rss` [NV] | [NV] | [NV] | Show notes sul sito [NV] | 3 | Utile ma non solo per trainer; tenere come fonte secondaria. Testare quale feed è aggiornato |
| 3 | The Peter Attia Drive | non trovato. Hosting Libsyn [V, Podnews i4gt] | [NV] | [NV] (lunghi) | Non verificata | 4 | Feed da cercare su Podnews i4gt o Learn Out Loud. Ospiti di scienza dell'allenamento |
| 4 | Barbell Medicine | non trovato. Hosting RedCircle [V, Podnews ij13] | [NV] | [NV] | Non verificata | 4 | Feed da cercare su redcircle.com/shows/barbell-medicine-podcast |
| 5 | RP Strength Podcast (Renaissance Periodization) | non trovato. Presente su TuneIn [V] | [NV] | [NV] | Non verificata | 4 | Feed da cercare sul sito RP |
| 6 | Revive Stronger | non trovato. Presente su Podnews i fpld [V] | [NV] | [NV] | Non verificata | 3 | Feed da cercare su Podnews ifpld |
| 7 | The Stronger by Science Podcast | Feed Simplecast principale: non trovato. Feed Q&A abbonati: `https://feeds.simplecast.com/x0Y0_z_f` (non è il principale) [V, snippet] | Pausa a tempo indeterminato [V, Podscan] | – | – | 3 | Show in pausa. Usare solo gli articoli di strongerbyscience.com |
| 8 | The Jeff Nippard Podcast | non verificato in questa sessione | [NV] | [NV] | Non verificata | 4 | Già citato in `20-strategie-ibride.md`. Verificare il feed |
| 9 | Iron Culture, Physio Network, Mind Pump | non cercati (budget) | – | – | – | – | Da fare in una sessione successiva |
| 10 | Podcast italiani sul fitness e la nutrizione | non cercati (budget) | – | – | – | – | Da fare: vedi `24-nuovi-creator-italiani.md` |

## Dettagli

### Feed RSS
- Gli URL di iTunes Search API (`itunes.apple.com/search?term=...&entity=podcast`) sono il metodo previsto, ma l'host non si risolve da questa sessione. Alternativa: Podcast Index (`api.podcastindex.org`) con chiave gratuita.
- I feed di directory (Podnews, Player FM, TuneIn, Castbox, digitalpodcast) mostrano la pagina dello show. Spesso non riportano l'URL del feed nello snippet.
- Il feed Simplecast di Stronger by Science è un altro show (Q&A): non usarlo.
- Il feed "Evidence Strong" (`media.rss.com/evidence-strong/feed.xml`) è di un altro show (Weightlifting Science): non usarlo. Già segnalato in `20-strategie-ibride.md`.

### Trascrizione: costo
- Cloudflare Workers AI, pagina prezzi (snippet): $0,011 ogni 1.000 neuroni; 10.000 neuroni gratis al giorno [V].
- `whisper`: 41,14 neuroni per minuto di audio. `whisper-large-v3-turbo`: 46,63 neuroni per minuto [V, snippet].
- Per 60 minuti: 2.468 neuroni (base) o 2.798 neuroni (turbo). Il brief di 2.800 corrisponde al turbo.
- La tabella dei prezzi riporta anche $0,0005 al minuto: è un valore arrotondato. Le pagine dei modelli danno $0,000453 (base) e $0,00051 (turbo). Confermare sulla pagina live prima di fare budget.
- `docs/knowledge/costi.md` dice "fino a ~214 min/giorno" gratis: è il calcolo con il turbo (10.000 / 46,63 ≈ 214). Con il modello base il limite sale a circa 243 min/giorno.

### Podcast Index
- Gratuita. Registrazione su api.podcastindex.org per chiave e segreto [V, snippet].
- Richiede uno User-Agent personalizzato; senza, le richieste sono rifiutate [V, README di un client, 2020; NV per la documentazione attuale].
- Autenticazione: header `X-Auth-Key`, `X-Auth-Date` e `Authorization` = SHA-1 di chiave, segreto e data [V, 2020; NV].
- Alcuni endpoint (es. aggiunta di un feed per URL) richiedono una chiave read-write [V, snippet].
- Ricerca per argomento: utile per trovare nuovi podcast con tag `podcast:transcript`. Non verificato con una chiamata reale.

### Podcasting 2.0: trascrizioni
- Il tag `<podcast:transcript url="..." type="text/vtt">` punta a un file di trascrizione o sottotitoli [V, specifica 1.0 su GitHub, snippet].
- Supportato da Apple Podcasts e Spotify secondo un articolo [V, snippet; controllare la documentazione delle piattaforme].
- Un feed con questo tag evita la trascrizione con Whisper: il testo è già pronto e gratuito.

## Novità e tendenze
- Stronger by Science, uno dei punti di riferimento sulla forza, è in pausa [V, Podscan]. Meglio puntare su altre fonti.
- Molti podcast di coach hanno anche un blog o newsletter con testo gratuito. Questo è più facile da usare del parlato.

## Cosa consiglio
1. **Consentire** agli host `itunes.apple.com`, `feeds.megaphone.fm`, `sigmanutrition.com`, `feeds.simplecast.com` nella rete della sessione, poi rifare la verifica dei feed (tabella, colonne feedUrl, frequenza, durata, trascrizione).
2. **Ordine di priorità** per i podcast: (a) controllare `podcast:transcript` nei feed; (b) se non c'è, usare Whisper con il modello base, circa 2.500 neuroni per episodio di 60 min; (c) altrimenti, saltare il podcast.
3. **Test**: prendere 1 episodio di Sigma Nutrition e 1 di Huberman, trascrivere con Whisper e valutare la qualità del parlato (nomi di esercizi, numeri).
4. **Fonti da cercare** prima di costruire: feed di Peter Attia (Libsyn), Barbell Medicine (RedCircle), RP Strength, Jeff Nippard, Iron Culture, podcast italiani.
5. Per Podcast Index: creare la chiave (gratis) solo quando serve; non è necessaria per leggere un singolo feed.
6. Nessun account o profilo sociale serve per i podcast: sono RSS pubblici.

## Fonti (URL)
- https://podnews.net/podcast/i9588 (Stronger by Science, Simplecast) [V, snippet]
- https://feeds.simplecast.com/x0Y0_z_f (Q&A abbonati, non il principale) [V, snippet]
- https://podscan.fm/podcasts/the-stronger-by-science-podcast (pausa) [V, snippet]
- https://podnews.net/podcast/i4pk1 (Huberman Lab) [V, snippet]
- https://feeds.megaphone.fm/hubermanlab [NV, non letto]
- https://www.omnycontent.com/d/playlist/3e8197bc-43df-4bcf-835b-add3005e7857/5885e792-b114-48a3-b293-afd9008d9249/ba217d62-ad63-4c36-acef-afd9008d926f/podcast.rss [NV, non letto]
- https://sigmanutrition.com/feed/podcast [NV, non letto]
- https://podnews.net/podcast/i4gt (Peter Attia Drive, Libsyn) [V, snippet]
- https://podnews.net/podcast/ij13 (Barbell Medicine, RedCircle) [V, snippet]
- https://podnews.net/podcast/ifpld (Revive Stronger) [V, snippet]
- https://tunein.com/podcasts/p1270809 (RP Strength) [V, snippet]
- https://developers.cloudflare.com/workers-ai/platform/pricing/ (prezzi Whisper) [V, snippet]
- https://developers.cloudflare.com/workers-ai/models/whisper/ [V, snippet]
- https://github.com/Podcastindex-org/podcast-namespace/blob/main/docs/1.0.md (tag podcast:transcript) [V, snippet]
- https://api.podcastindex.org (registrazione, chiave gratuita) [V, snippet]
- Documentazione interna: `docs/knowledge/costi.md`, `docs/knowledge/divisione-social/20-strategie-ibride.md`

## Feed verificati (ondata 5)

Data: 2026-12-04. Budget: 12 WebSearch usate (su 18). 8 WebFetch hanno ricevuto `ENOTFOUND` (host non risolto): strongerbyscience.com, mennohenselmans.com, rpstrength.com, sigmanutrition.com, feeds.megaphone.fm, rppodcast.libsyn.com, rehabscience.substack.com, feed.pod.space. Per regola della sessione, non ho insistito.

**Risultato onesto: 0 feed letti dal vivo [V letto].** Gli stati sotto sono:
- **[V fonte]**: l'URL è comparso nei risultati di ricerca come XML o come elenco di una directory. Non ho letto il contenuto.
- **[NV]**: URL ipotizzato o trovato in snippet senza conferma. Da testare dopo aver consentito gli host.
- Obiettivo di 25 feed con URL: **non raggiunto**. Ne ho 22 con URL. Le righe senza URL sono in fondo.

| # | Tipo | Titolo | feedUrl | Ultimo elemento | Transcript / testo | Stato | Note |
|---|---|---|---|---|---|---|---|
| 1 | Blog | Stronger by Science | `https://www.strongerbyscience.com/feed/` | non letto | non verificato | [NV] | Sito elencato da feeder.co [V fonte]. Host non risolto |
| 2 | Blog | Menno Henselmans | `https://mennohenselmans.com/feed/` | non letto | non verificato | [NV] | Pattern WordPress. Host non risolto |
| 3 | Blog | RP Strength articoli | `https://rpstrength.com/blogs/articles.atom` | non letto | non verificato | [NV] | Atom, pattern Shopify. Host non risolto |
| 4 | Substack | Rehab Science (Tom Walters) | `https://rehabscience.substack.com/feed` | non letto | non verificato | [NV] | Dal dossier 34. Host non risolto |
| 5 | Substack | To The Point Nutrition | `https://tothepointnutrition.substack.com/feed` | non letto | non verificato | [NV] | Pattern Substack. Newsletter nutrizione, RD/PhD |
| 6 | Substack | The Science of Nutrition (Seth Yoder) | `https://thescienceofnutrition.substack.com/feed` | non letto | non verificato | [NV] | Pattern Substack |
| 7 | Substack | Calories in Context (Dylan Klein) | `https://dylanklein.substack.com/feed` | non letto | non verificato | [NV] | Pattern Substack |
| 8 | Substack | Kylie's Substack (nutrizione) | `https://nutritionbykylie.substack.com/feed` | non letto | non verificato | [NV] | Pattern Substack |
| 9 | Substack | Build Up Dietitians Newsletter | `https://buildupdietitians.substack.com/feed` | non letto | non verificato | [NV] | Pattern Substack. Notizie per dietisti |
| 10 | Substack | The Nutrition Tea | `https://thenutritiontea.substack.com/feed` | non letto | non verificato | [NV] | Pattern Substack |
| 11 | Substack | The Evidence-Based Bite (Tom) | `https://priceytom.substack.com/feed` | non letto | non verificato | [NV] | Pattern Substack |
| 12 | Substack | Drguess (RD, PhD) | `https://drguess.substack.com/feed` | non letto | non verificato | [NV] | Pattern Substack |
| 13 | Substack | The Nutrition D-List | `https://vitamindina.substack.com/feed` | non letto | non verificato | [NV] | Pattern Substack |
| 14 | Feed | Stronger Weekly (pod.space) | `https://feed.pod.space/strongerweekly` | non letto | non verificato | [V fonte] | XML visto in ricerca. Tema: salute per genitori. Rilevanza bassa |
| 15 | Blog | Breaking Muscle, tag science | `https://breakingmuscle.com/tag/science/feed/` | non letto | non verificato | [V fonte] | RSS 2.0 visto in ricerca. Mix di autori |
| 16 | Articoli | Harvard Health, autore Nolan Edwards DPT CSCS | `https://www.health.harvard.edu/authors/nolan-edwards-dpt-cscs/feed/atom` | non letto | non verificato | [V fonte] | Atom visto in ricerca. Fisioterapia e forza |
| 17 | Blog | MySportScience | `https://www.mysportscience.com/blog-feed.xml` | non letto | non verificato | [V fonte] | XML visto in ricerca. Scienza dello sport |
| 18 | Podcast | Sigma Nutrition Radio | `https://sigmanutrition.com/feed/podcast` | non letto | non verificato | [NV] | Pagina "Get RSS" esiste. Non confermato che sia il feed grezzo. Hosting Libsyn [V fonte] |
| 19 | Podcast | Huberman Lab | `https://feeds.megaphone.fm/hubermanlab` | non letto | no transcript | [V fonte] | Elencato come feed su directory Podbean, circa 398 episodi. Relevanza parziale |
| 20 | Podcast | RP Strength Podcast | `https://rppodcast.libsyn.com/rss` | non letto | non verificato | [V fonte] | Directory Libsyn con id `rppodcast` [V fonte]. Verificare il feed |
| 21 | Podcast | Absolute Strength (ep. con Nick Shaw) | `https://absolutestrength.libsyn.com/rss` | non letto | non verificato | [NV] | Pattern Libsyn. Proprietario del show non verificato |
| 22 | Podcast | Rocket Podcast (Italiano, Rocket Performance) | `https://www.spreaker.com/show/rocket-podcast` (pagina show; feed da verificare) | non letto | non verificato | [NV] | Spreaker. Allenamento, nutrizione, mindset. Italiano |

**Alternativa non contata:** Huberman Lab via Omny (dal dossier 35): `https://www.omnycontent.com/d/playlist/3e8197bc-43df-4bcf-835b-add3005e7857/5885e792-b114-48a3-b293-afd9008d9249/ba217d62-ad63-4c36-acef-afd9008d926f/podcast.rss` [NV].

**Scartati:**
- `https://feeds.simplecast.com/x0Y0_z_f`: è il Q&A per abbonati di Stronger by Science, non il podcast principale [V fonte].
- `https://media.rss.com/evidence-strong/feed.xml`: è un altro show (Weightlifting Science).
- `https://feeds.megaphone.fm/NPTNI6430941370`: è "Andrew Huberman - Biography Flash", un altro show.

**Senza URL feed (non contati nelle 22):**
- Barbell Medicine (RedCircle): URL non trovato. Podnews dice che usa Podcasting 2.0 e include trascrizioni [V fonte]. Priorità alta da cercare.
- The Peter Attia Drive (Libsyn): host confermato da Podnews [V fonte]. URL non trovato.
- The Jeff Nippard Podcast (Libsyn per un aggregatore): URL non trovato. Ultimo episodio visto 2026-02-01 per un aggregatore [V fonte, da verificare].
- The Stronger by Science Podcast (Simplecast): show fermo, 165 episodi tra 2019 e 2024 [V fonte, Apple]. URL principale non trovato.
- Stronger by Science, solo articoli: usare il feed del sito quando l'host sarà consentito.
- Revive Stronger, Mind Pump, Nerd Training Podcast, Metodo Sostenibile (Italiano): pagina trovata, URL feed non trovato.
- Luke Smith Nutrition Podcast: pagina `https://rss.com/it/podcasts/lukesmithnutrition/` [V fonte]. Feed da verificare.

**Prossimo passo:** consentire nella rete della sessione `www.strongerbyscience.com`, `mennohenselmans.com`, `rpstrength.com`, `sigmanutrition.com`, `feeds.megaphone.fm`, `rppodcast.libsyn.com`, `rehabscience.substack.com`, `feed.pod.space`, e i domini `*.substack.com` per i feed. Poi rileggere i feed uno per uno e aggiornare le colonne "Ultimo elemento" e "Transcript".
