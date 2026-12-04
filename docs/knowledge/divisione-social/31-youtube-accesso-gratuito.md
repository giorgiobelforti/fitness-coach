# 31 – YouTube: accesso gratuito ai contenuti di trainer e nutrizionisti

Data: 2026-12-04. Ricerca del ricercatore-social. Legenda: [V] = verificato su una fonte leggibile; [NV] = non verificato (solo snippet di ricerca, sito Google non raggiungibile da questo ambiente, o fonte di terze parti in conflitto).

**Limite di questa ricerca:** ai.google.dev e developers.google.com non si risolvono da questo ambiente (errore DNS). I numeri Google qui sono da snippet di ricerca: vanno ricontrollati su AI Studio e sulle pagine ufficiali prima di costruire qualcosa. Vedi anche `../youtube.md` (ricerca del 2026-12-03).

## Sintesi
1. La via più economica resta **Gemini con URL YouTube** (una chiamata = trascrizione + analisi visiva). Il free tier copre circa 8 ore di video al giorno [V snippet, NV doc ufficiale].
2. Il punto debole è il **Worker Cloudflare**: Gemini risponde spesso `400 User location is not supported` da alcuni data center [V: molti thread di sviluppatori]. Da PC di casa il problema probabilmente non c'è [NV].
3. Le trascrizioni dirette da IP cloud sono **bloccate**: youtube-transcript-api da AWS fallisce (issue #593, chiusa 2026-05-05) [V]. Il free tier di Webshare non basta (407) [V].
4. La **YouTube Data API** è gratis e ha quota sufficiente per la lista dei nuovi video (10.000 unità/giorno, playlist uploads = 1 unità) [V snippet Google].
5. **Non esiste** una via gratuita e legale per scaricare sottotitoli di video altrui via API ufficiale: `captions.download` richiede permesso di modifica sul video (cioè è per i propri video) [V snippet Google, 200 unità].
6. Per centinaia di video al mese, il conto torna: circa 75 ore/mese (300 video da 15 min) stanno dentro il tetto gratuito di 8 h/giorno, se la fonte è Gemini e la risoluzione è bassa [NV, da verificare sul tetto reale].

## Strumenti/fonti (tabella)

| Via | Costo | Limite | Da Worker o da PC | Stato 2026 |
|---|---|---|---|---|
| Gemini API con URL YouTube pubblico (`file_data.file_uri`) | Free tier; a pagamento circa 0,17–0,20 $/ora di video con Gemini 3 Flash [NV, terza parte] | Free: 8 h di video YouTube/giorno; paid: nessun limite di durata [V snippet]. Solo video pubblici. Fino a 10 video per richiesta (Gemini 2.5+) [V snippet] | Worker: spesso `400 location not supported` [V]. PC: probabile OK [NV] | Funziona [V doc in snippet]. Errore location noto [V] |
| Gemini Flash-Lite free (modello economico) | Gratis | Circa 500 richieste/giorno e 10 RPM per Flash-Lite [NV, fonti in conflitto]. Limiti per modello non pubblicati nei doc [V snippet] | Vedi sopra | Incerto: numeri diversi tra fonti. Controllare in AI Studio |
| Gemini con `mediaResolution: LOW` | Gratis nel free tier | Riduce i token per frame (esempio Vertex: `MEDIA_RESOLUTION_LOW`) [V snippet] | Come sopra | Riduce il consumo; utile per video lunghi [V snippet] |
| YouTube Data API v3 – `playlistItems.list` (playlist uploads `UU…`) | Gratis | Quota 10.000 unità/giorno, reset a mezzanotte PT. Costo 1 unità a chiamata [V snippet] | Entrambi (non è bloccata) | Funziona [V] |
| YouTube Data API v3 – `search.list` | Gratis (dentro la quota) | 100 unità a chiamata [NV] | Entrambi | Costoso: evitarlo per il monitoraggio |
| YouTube Data API v3 – `captions.list` | Gratis | 50 unità [V snippet] | Entrambi | Lista le tracce; non scarica il testo |
| YouTube Data API v3 – `captions.download` | Gratis, 200 unità | Richiede permesso di modifica sul video (solo i propri video) [V snippet] | Solo per i propri video | Non utile per i creator altrui |
| youtube-transcript-api (libreria Python) | Gratis | Bloccata dagli IP cloud (AWS) [V, issue #593] | Da PC di casa: OK con IP residenziale [NV] | Rotta da cloud. Serve proxy residenziale [V] |
| Webshare proxy (residenziale) | Circa 3,50 $/GB [da youtube.md, NV] | Piano free: solo datacenter, bloccati; endpoint residenziale dà 407 senza piano [V issue #593] | Solo con la libreria | Costo per GB: difficile da stimare sul volume |
| Supadata (API trascrizioni, anche YouTube) | Free: 100 crediti/mese [V snippet, NV pagina prezzi]; paid da circa 5 $/mese [NV] | 1 richiesta/secondo nel free [V snippet] | Da Worker: OK (non usa il tuo IP) [NV] | Funziona: l'autore dell'issue la trova affidabile, ma costa e dipende da terzi [V issue #593] |
| TranscriptAPI / ScrapeCreators / altri | Vedi `../youtube.md` (crediti gratuiti limitati) [NV] | Vedi `../youtube.md` | Da Worker [NV] | Usati come riserva. Non ri-verificati oggi |
| yt-dlp (sottotitoli) | Gratis | Richiede PO Token (BotGuard) legato al singolo video; token scade dopo ore [V guida yt-dlp, snippet] | Da PC: più affidabile che dal cloud [NV] | Fragile: serve plugin per il token |
| Feed RSS canale (`feeds/videos.xml?channel_id=UC…`) | Gratis | Ultimi ~15 video [V snippet]. 404 intermittenti segnalati nel 2026 [V thread community] | Entrambi | Incerto: da riserva, non da fonte primaria |
| NotebookLM con link YouTube | Gratis (app). API ufficiale in preview con OAuth, sorgenti YouTube incluse [NV, fonti tardive di novembre 2026] | API: niente domande al notebook né Audio Overview in preview [NV] | Richiede account Google | Non adatta a una pipeline di estrazione ora |
| Note di Huberman Lab (hubermanlab.com) | Gratis | Show note e capitoli con timestamp presenti; trascrizione completa non confermata [V pagine Apple; NV sito] | Non serve IP | Utile come fonte complementare, non come trascrizione. Non copiare testi integrali |
| GitHub Actions come scheduler | Gratis per repo pubblico (limiti minuti) [NV] | YouTube blocca lo scraping diretto dagli IP GitHub [da youtube.md, NV]. Gemini da GitHub: Google non blocca quegli IP [NV] | Pianificazione, non estrazione | Buona come cron, ma va verificato su Gemini |

## Dettagli
- **Gemini e la location.** I thread sul forum Google parlano di richieste da Cloudflare Workers che finiscono in data center (es. HKG) non supportati. Non c'è una risposta ufficiale. Soluzioni proposte: Durable Objects con location hint, oppure chiamare Gemini da un altro servizio (GitHub Actions o PC) [V snippet forum, NV efficacia].
- **Trascrizioni dal cloud.** Il problema non è solo l'IP: YouTube richiede anche il PO Token sulle richieste di sottotitoli (timedtext). Senza token la risposta può essere HTTP 200 con corpo vuoto [V guida yt-dlp, snippet]. Quindi anche cambiando IP la libreria può tornare vuota.
- **Quota Data API.** 480 chiamate al giorno (20 canali ogni ora) costano 480 unità su 10.000: si può fare molto di più. Il costo grosso è `search.list` (100 unità): evitarlo.
- **Conto per volume (ipotesi).** 300 video da 15 min = 75 h/mese ≈ 2,5 h/giorno: sotto il tetto di 8 h/giorno, se il tetto è davvero quello [NV]. Se il paid costa ~0,17 $/h, sono ~13 $/mese per 75 h [NV].

## Cosa consiglio
1. **Non cambiare il Worker per l'estrazione.** Spostare la chiamata Gemini a un job esterno (GitHub Actions o PC di casa) che scrive il JSON nel Worker o su storage. Prima verificare su AI Studio che Flash-Lite con URL YouTube risponda da GitHub Actions.
2. **Trovare i video con la Data API** (playlist uploads, 1 unità a chiamata). Cache per ID video: non rielaborare mai due volte lo stesso video.
3. **Priorità:** prima i trainer e nutrizionisti più usati; poi il resto. Video più lunghi con `mediaResolution: LOW`.
4. **Solo trascrizioni già pronte:** Supadata free (100/mese) per i casi a bassa frequenza; per il volume, valutare il piano paid.
5. **Test rapido da fare (da PC):** un URL Gemini, un URL Shorts, un video di 15 minuti; misurare token e tempo. Nessun dato personale nei test.
6. **Non usare** l'account principale dell'utente né NotebookLM come pipeline. Non salvare trascrizioni integrali di contenuti protetti: solo sintesi con timestamp e consigli.
7. **Chiedere all'utente** di abilitare `ai.google.dev` e `developers.google.com` nelle impostazioni di rete della sessione, per verificare i limiti ufficiali.

## Novità e tendenze
- YouTube sta chiudendo lo scraping diretto e lega i sottotitoli al PO Token [V snippet].
- Google tende a vendere l'accesso (Gemini a consumo) come via ufficiale [NV].
- Il free tier Gemini cambia spesso; i numeri vanno riletti ogni mese [V snippet].

## Fonti
- Gemini video understanding (snippet): https://ai.google.dev/gemini-api/docs/video-understanding (non raggiungibile da qui)
- Limiti Gemini (snippet): https://ai.google.dev/gemini-api/docs/rate-limits (non raggiungibile da qui)
- Forum Google, YouTube URL e termini: https://discuss.ai.google.dev/t/terms-for-passing-public-youtube-urls-to-gemini-api-in-a-commercial-app-which-document-governs-this/189597
- Forum Gemini da Cloudflare Workers (location): https://discuss.ai.google.dev/t/gemini-api-location-error-400-when-called-from-cloudflare-workers/188368
- Issue youtube-transcript-api #593 (consultata il 2026-12-04): https://github.com/jdepoix/youtube-transcript-api/issues/593
- youtube-transcript-api #592: https://github.com/jdepoix/youtube-transcript-api/issues/592
- Quota Data API (snippet): https://developers.google.com/youtube/data/determine_quota_cost (non raggiungibile da qui)
- Captions download (snippet): https://developers.google.com/youtube/v3/docs/captions/download
- Supadata piani (snippet): https://supadata.ai/pricing
- yt-dlp PO Token Guide: https://github.com/yt-dlp/yt-dlp/wiki/PO-Token-Guide
- RSS YouTube 404 (forum): https://discuss.ai.google.dev/t/youtube-rss-feed-endpoint-returns-404-errors/113379
- NotebookLM e YouTube (blog Google, snippet): https://blog.google/technology/ai/notebooklm-audio-video-sources/
- Huberman Lab (pagine Apple Podcasts, snippet): https://podcasts.apple.com/us/podcast/huberman-lab/id1545953110
