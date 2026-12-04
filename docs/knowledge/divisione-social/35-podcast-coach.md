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
