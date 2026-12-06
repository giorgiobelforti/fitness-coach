# Strategie ibride a costo 0 € – ondata 3 (2026-12-04)

Obiettivo: far imparare il coach dai contenuti di trainer e nutrizionisti senza pagare e senza rischiare l'account principale.

**Nota sul metodo (importante).** Il budget di ricerca web di questa sessione si è esaurito dopo 10 ricerche riuscite (su 14 tentate). Non sono quindi state fatte le 20 query previste. Le sezioni su Facebook Reels, Threads, pipeline "solo testo" e pipeline indie (punti 3 e 4 del brief) restano **[NV] non verificate**: vanno completate in una sessione successiva. Non sono state aperte pagine: le informazioni vengono da snippet di ricerca e da `youtube.md` / `social-instagram-tiktok.md`.

## Sintesi
- Il canale YouTube dei creator conta più del previsto: Jeff Nippard, Renaissance Periodization (rpstrength) e Squat University pubblicano Shorts. Per questi la conoscenza si ottiene con YouTube Data API + Gemini, senza Instagram o TikTok. [V] per l'esistenza dei canali e degli Shorts (fonti terze); [NV] per la quota esatta.
- Su 12 handle Instagram, solo 3 sono confermati con Shorts su YouTube, più Menno Henselmans (canale presente, Shorts non verificati). Stima: **circa un quarto dei creator**, ma una quota di contenuti più alta, perché i canali grandi producono molti Shorts. [NV]
- I podcast (Stronger by Science, The Jeff Nippard Podcast) e i blog (RP, Menno, Stronger by Science) sono testo gratuito, senza rischio di ban. Il formato lungo contiene protocolli.
- Non serve scaricare video per tutto. La priorità va a YouTube (gratis, stabile), poi ai blog e ai podcast, e solo per i post IG/TikTok senza copia altrove si usa la pipeline a pagamento già prevista.
- Cosa consiglio: la combinazione "YouTube (Data API) + Gemini con URL" come pipeline principale, più un feed RSS di podcast e le pagine del blog come secondo binario.

## Strumenti/fonti (tabella)

| # | Piattaforma / strumento | Creator coperti | Costo | Affidabilità | Rischio ban | Stato |
|---|---|---|---|---|---|---|
| 1 | YouTube Shorts + canale lungo (Data API + Gemini con URL) | Nippard, RP (rpstrength), Squat University; Menno (canale presente) | 0 € entro quota (Data API 10.000 unità/giorno; playlistItems 1 unità; da youtube.md) | Alta per i video pubblici. Rischio: quota Gemini free [NV], problema "User location not supported" dal Worker (da youtube.md) | Nessuno per IG/TikTok. YouTube blocca lo scraping diretto, ma non si usa | Funziona per i canali esistenti [V] |
| 2 | Podcast con RSS gratuito (Stronger by Science, Jeff Nippard Podcast) | Nippard, Stronger by Science (Helms, Israetel come ospiti), Menno (interviste) | 0 € (feed pubblici) | Media: il feed di Stronger by Science è su Simplecast (Podnews) [NV URL]; trascrizioni ufficiali non trovate | Nessuno | Incerto |
| 3 | Blog e sito dei creator | RP (compilazione "Expert advice" dei post di Israetel dal 2017; mini-guide, articoli), Menno (mennohenselmans.com: articoli, interviste podcast), Stronger by Science (strongerbyscience.com: articoli e pagine episodio) | 0 € | Alta: testo HTML normale | Basso (pagine pubbliche, rispettare robots.txt) | Pagine trovate [V] |
| 4 | Trascrizioni podcast di terzi (Metacast, Tapesearch) | Nippard, altri | Metacast dichiara trascrizioni per ogni episodio, ma il piano gratuito non è chiaro. Tapesearch: testo bloccato dopo le prime righe | Bassa/incerta. Tapesearch avverte che le trascrizioni automatiche non sono sempre accurate | Nessuno | Non verificato [NV] |
| 5 | Facebook Reels | probabilmente i reel crosspost dei creator | ? | ? | ? | [NV] non cercato (budget esaurito) |
| 6 | Threads | ? | ? | ? | ? | [NV] non cercato |
| 7 | Patreon pubblico | ? | ? | ? | ? | [NV] non cercato |
| 8 | Instagram/TikTok con pipeline a pagamento (Apify, già in produzione) | tutti | ~1,5 $/mese (da social-instagram-tiktok.md) | Media, dipende dagli attori | Basso (no account proprio) | Già previsto |

## Dettagli

### 1. Crosspost su YouTube (la scoperta principale)
- **Jeff Nippard**: canale grande (OutlierKit: circa 8,7 milioni di iscritti e 2,2 miliardi di visualizzazioni, dati di terzi [NV]). Secondo lo stesso sito, circa il 79% delle visualizzazioni arriva dagli Shorts. È una stima generata da un'AI, quindi va trattata con cautela [NV]. Un profilo di settore descrive i suoi Shorts come consigli concisi su come ottimizzare gli esercizi [NV, fonte debole].
- **Renaissance Periodization (rpstrength)**: canale con circa 3,9 milioni di iscritti (Socialblade [NV]). Ha Shorts; un esempio ("Good Genetics ≠ Good Advice", giugno 2025) risulta a circa 530k visualizzazioni (aggregatore [NV]). Su Instagram l'account è @rpstrength [V, BarBend].
- **Squat University (squatuniversity)**: circa 6,9 milioni di iscritti (Social Blade, data non indicata [NV]). Ha una scheda Shorts con clip di un minuto, da circa 177k a 1,1 milioni di visualizzazioni (specchio non ufficiale [NV]). Dice che le sue Q&A #AskSquatU sono su Instagram e YouTube.
- **Menno Henselmans (@menno.henselmans)**: canale presente e dedicato alla scienza dell'allenamento, nutrizione e ipertrofia [V, snippet]. Non ho verificato gli Shorts.
- **Dr Andy Galpin**: nessun canale Shorts proprio trovato. I suoi contenuti sono in podcast altrui (Huberman Lab, Peter Attia) [V]. Quindi non è coperto dal crosspost.
- **Adam Meakins**: non trovato. Il risultato "Analytics with Adam" è un altro canale [V].
- **The Prehab Guys, e3rehab, thebodyweightwarrior, dr.ariele.foster, drandygalpin, rehabscience, Milo Wolf (drmilowolf_)**: non verificati (ricerca non eseguita o senza risultati). Milo Wolf ha un canale Wolf Coaching [V, citato in un episodio di podcast].

**Quota stimata coperta**: 3 creator su 12 Instagram (Nippard, RP, Squat U) con Shorts confermati, più Menno (canale). Il numero di contenuti coperti può essere più alto, perché sono i profili più attivi. [NV]

**Quota di chiamate YouTube (stima)**: con `playlistItems.list` (1 unità a chiamata) per 5 canali ogni 84 ore è irrilevante. Controllare per canale la playlist "uploads" (UU…) per i nuovi Shorts. Il limite reale è Gemini (vedi sotto).

**Problemi da verificare prima di costruire**
- Gemini accetta URL `youtube.com/shorts/…`? Non verificato. Se non accetta, si usa l'URL `watch?v=` dello stesso ID.
- Dalla Free tier: 8 ore di video al giorno [non verificato, da youtube.md]. Un Short dura pochi secondi, quindi il limite è largo.
- Il Worker ha dato `User location is not supported` (da youtube.md): la chiamata a Gemini va fatta da GitHub Actions (riserva già indicata).

### 2. Altre piattaforme con gli stessi contenuti
- **Podcast**: The Jeff Nippard Podcast (Apple, iHeart, TuneIn mostrano descrizioni e capitoli, non trascrizioni complete [V]). Stronger by Science: podcast su Simplecast, feed RSS pubblico secondo Podnews [NV URL], e pagine articolo su strongerbyscience.com [V]. Non ho trovato un feed con trascrizioni ufficiali. Il feed "Evidence Strong" con trascrizioni è di un altro show (Weightlifting Science): non serve.
- **Blog**: RP ha una compilazione dei post di Israetel dal 2017 e dice che molti contenuti (video, mini-guide, ebook, articoli) sono gratuiti [V]. Menno ha mennohenselmans.com con articoli e interviste podcast [V]. Questi sono testo puro e il metodo è il più economico.
- **Facebook Reels, Threads, Patreon**: non verificati [NV].

### 3. Pipeline "solo testo" (didascalie e sottotitoli, senza video)
Non ho potuto fare una ricerca dedicata (budget esaurito). Ragionamento [NV]:
- Le didascalie IG/TikTok spesso riassumono il protocollo (serie, ripetizioni, RIR). Ma non sempre: il dettaglio della tecnica sta nel parlato o nel video.
- I sottotitoli nativi di YouTube (auto-generati) danno la trascrizione senza scaricare l'mp4. Gemini con URL la fa già.
- Perdita attesa: esercizi con correzioni visive (forma, posizione) si perdono; i consigli a voce si tengono.
- Da verificare: confronto su 10 post reali di un creator (didascalia vs video).

### 4. Pipeline indie (dev.to, Medium, HN, GitHub 2025-2026)
Non ricercato (budget esaurito). Non posso dire quanto durano queste combinazioni. Da fare in una sessione successiva: cercare "tiktok transcript free", "instagram reel transcription groq", "tikwm", "oEmbed instagram 2026" e annotare la data di ogni pipeline.

### 5. Cache e deduplica (proposta di progetto, non ricerca)
Basata sulla pipeline già descritta in `social-instagram-tiktok.md`:
- Chiave di deduplica: `piattaforma + ID stabile` (ID video YouTube; `shortCode` IG; ID video TikTok). Un post già visto non si riscarica.
- Una tabella "visti" con data, esito e hash della didascalia. Se la didascalia cambia, si rielabora solo il testo.
- Priorità (in ordine): YouTube (gratis e stabile) > podcast/blog (testo) > IG/TikTok via Apify (costo, link scaduti). Gli URL firmati di Apify scadono in circa un giorno: scaricare subito o riprendere il post.
- Budget: un tetto mensile di chiamate per piattaforma, come nel piano Apify da 5 $/mese.

## Classifica (dal più conveniente)
1. **YouTube (Data API + Gemini con URL)** per i canali con Shorts: 0 €, nessun rischio su IG/TikTok, stabile. Limite: Gemini e posizione dal Worker.
2. **Blog RP, Menno, Stronger by Science** (testo HTML): 0 €, rischio basso, già pubblici.
3. **Podcast con feed RSS** (Stronger by Science, Nippard): 0 €, lungo, trascrizione da verificare.
4. **Pipeline IG/TikTok via Apify** (già prevista): ~1,5 $/mese, copre gli altri creator.
5. **Facebook, Threads, Patreon**: non verificati.

## Cosa consiglio
- Costruire per primo il flusso YouTube: Data API per trovare i nuovi Shorts/video dei canali (Nippard, RP, Squat U, Menno), poi Gemini con URL. Prima verificare su un Short reale che Gemini accetta l'URL `/shorts/`.
- Aggiungere le pagine blog di RP, Menno e Stronger by Science come fonte di testo (con controllo di robots.txt).
- Per i creator senza YouTube (Galpin, Meakins, The Prehab Guys?) restare sulla pipeline Apify, con un controllo mensile.
- Prima di spendere tempo, fare la sessione successiva con le ricerche mancanti: Facebook Reels/Threads, pipeline indie (punto 4), confronto didascalia vs video (punto 3). Obiettivo: 20 query.
- Chiedere all'utente, se serve: un profilo social dedicato (regola 4 di CLAUDE.md) è necessario solo per le fonti che richiedono un login; per YouTube e blog non serve.

## Fonti (URL)
- https://www.youtube.com/@squatuniversity (scheda Shorts via specchio non ufficiale: https://invidious.cleberg.net/channel/UCyPYQTT20IgzVw92LDvtClw/shorts) [NV]
- https://socialblade.com/youtube/handle/squatuniversity/achievements [NV]
- https://barbend.com/news/best-fitness-content-creators-to-follow-in-2024/ [V]
- https://heepsy.com/youtube-profile/JeffNippard [V, profilo]
- https://outlierkit.com/channel/jeffnippard (stima AI, Shorts 79%) [NV]
- https://www.jeffnippard.com/About [V]
- https://renaissanceperiodization.com/expert-advice/dr-mike-israetel-compilation [V]
- https://rpstrength.com/pages/science [V]
- https://socialblade.com/youtube/handle/renaissanceperiodization/similar [NV]
- https://mennohenselmans.com/about/ [V]
- https://app.thoughtleaders.io/youtube/menno-henselmans [NV]
- https://www.strongerbyscience.com/podcast-episode-41/ [V]
- https://media.rss.com/evidence-strong/feed.xml (feed di un altro show, non usare) [V]
- https://podnews.net/podcast/i9588 (Stronger by Science: Simplecast) [V]
- https://metacast.app/podcast/the-stronger-by-science-podcast/VDRz1ltI [NV]
- https://tapesearch.com/episode/episode-14-interview-with-6x-world-champion-brian-whitacre/VxotH34wgAWkwJtZkPwa3g [NV, paywall]
- https://summify.io/discover/entities/person/andy-galpin [NV]
- Documentazione interna: `docs/knowledge/youtube.md`, `docs/knowledge/social-instagram-tiktok.md`.
