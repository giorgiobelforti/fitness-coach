# 52 – Altre piattaforme video: dove i coach ripubblicano gli stessi reel

Data: **2026-12-04**. Ricerca di un ricercatore Haiku su tema assegnato dal capo divisione. Budget: 18 WebSearch, poi WebFetch.
Legenda: [V] = verificato da fonte primaria o da più fonti; [NV] = non verificato.

> **Limite di rete.** Da questa sessione non si risolvono `player.rumble.com`, `rumble.com`, `developers.dailymotion.com`, `developers.pinterest.com`, `developers.snap.com`. Tutti i WebFetch su questi host sono falliti (DNS). Quindi i dettagli su Rumble, Snapchat, Pinterest e Dailymotion vengono **solo da snippet di ricerca e da siti terzi**: tutto è [NV] salvo dove indicato. Per sbloccare: aggiungere questi host alla rete della sessione (vedi `09-permessi-e-limiti.md`).
>
> **Nessun accesso automatico è stato provato dal vivo.** Nessun creator è stato confermato su una piattaforma diversa da YouTube/Instagram/TikTok.

---

## Sintesi (5 righe)
1. **Squat University su Rumble non è confermata.** Le pagine Rumble trovate (titoli "squat secrets…", "stop doing squats like this…") non sono collegate in modo verificabile a un canale ufficiale: la ricerca non ha trovato un canale Rumble di Squat University, e il canale principale resta YouTube [V, BarBend e pagine ufficiali].
2. **Rumble**: nessun RSS ufficiale per i canali. Esiste una Platform API (filtro per canale) ma non l'ho potuta leggere [NV]. yt-dlp supporta Rumble, ma Rumble risponde 403 alle richieste semplici e serve "impersonation" [NV, da un actor Apify]. I termini vietano l'automazione senza permesso scritto [NV, parafrasi di terzi].
3. **Snapchat Spotlight**: l'API Public Profile è solo su allowlist, e non risulta un'API per leggere i video Spotlight [V, docs Snap via snippet]. La pagina "squat tips" trovata è di un profilo generico, non di un nostro creator [NV].
4. **Pinterest, Dailymotion, Odysee, Bluesky** hanno accesso pubblico in lettura o un'API gratuita, ma **nessun creator fitness evidence-based è stato trovato** su queste piattaforme durante la ricerca.
5. **Lemon8** (i termini dicono che i video pubblici possono apparire anche su TikTok) e **LinkedIn** (video non scaricabili via API) non sono utili. **X** è a consumo.

---

## Tabella

| Piattaforma | Creator trovati (nostri o fitness evidence-based) | Accesso | Da Cloudflare Worker? | Rischio e termini | Cosa consiglio |
|---|---|---|---|---|---|
| **Rumble** | Nessun canale ufficiale confermato. Squat University: URL Rumble trovati, ma attribuzione non verificata [NV]. Jeff Nippard, E3 Rehab, Prehab Guys: nessun Rumble trovato [NV] | Nessun RSS ufficiale per canale [NV]. RSS di terzi (rss.app, rumblerss su GitHub) [V, pagine di terzi]. Platform API: esiste, accesso e limiti non letti [NV]. oEmbed non ufficiale: `wn0.rumble.com/api/Media/oembed.json` [NV, blog] | **Probabilmente no** (403 e possibile blocco IP datacenter) [NV]. yt-dlp funziona, ma con impersonation [NV] | **Alto**: termini vietano bot e scraping senza permesso scritto [NV, ConductAtlas, parafrasi] | Non automatizzare. Se un nostro creator posta lì, usare solo lettura manuale. Test con yt-dlp solo da PC dell'utente, dopo il suo ok |
| **Snapchat Spotlight / Public Profiles** | Profili fitness generici trovati (es. @squats, glute fitness) [V che esistono]. Nessun creator nostro [NV] | Public Profile API: **solo allowlist**, con OAuth e serve un contatto Snap [V, snippet docs Snap]. Nessuna API per scaricare video Spotlight [NV]. Ayrshare dice di avere un'integrazione propria [NV, vendor] | No (accesso web con login Snapchat) [NV] | Medio-alto: contenuti pubblici ma Snap non espone un diritto di lettura. Termini Spotlight: pubblici e remixabili da altri [V, snippet] | Saltare. Non c'è un accesso gratuito lecito |
| **Pinterest** (Idea Pins / video Pins) | Nessun creator fitness trovato in questa ricerca [NV] | API v5: nessun costo pubblicato [V, più guide di terzi]. Trial: pin privati, 1.000 chiamate/giorno [NV, cifra discordante]. Standard: pin pubblici, dopo revisione con demo video [NV, guide di terzi]. Scope `pins:read` [NV] | Sì, come API (non serve IP residenziale) [NV] | Basso per API. Scraping: non letto [NV] | Non ora. Utile solo come canale di pubblicazione per noi, non per leggere |
| **Dailymotion** | Nessun creator fitness trovato [NV] | API pubblica: letture senza chiave per titolo, descrizione, lista video di un profilo (endpoint `api.dailymotion.com`) [V, snippet docs; NV, doc non letta]. Registrazione gratuita [NV, solo sito terzo]. Limiti non trovati [NV] | Sì, probabile (API pubblica) [NV] | Basso-medio: termini non letti [NV] | Verificare a mano se un creator ripubblica lì. Se sì, valutare l'API: è il candidato più pulito per una lettura automatica |
| **Odysee (LBRY)** | Nessun creator fitness trovato [NV] | API keyless su gateway pubblico per alcuni scraper [NV]. Un wrapper richiede una chiave [NV, conflitto]. RSS non nativo [V, siti terzi] | Probabile sì [NV] | Basso-medio: scraper non ufficiali [NV] | Ignorare, a meno che un creator lo usi davvero |
| **Bluesky** | Non cercato [NV] | Lettura pubblica senza autenticazione su `public.api.bsky.app` [V, docs Bluesky]. oEmbed e widget embed [V, docs]. Non confermato se il JSON dà un URL video riproducibile [NV] | Sì, per lettura [NV] | Basso: API aperta [V] | Ignorare per ora: nessun creator nostro trovato |
| **Lemon8** | Nessun creator trovato [NV] | Nessuna API ufficiale [V, ricerca]. Scraper Apify di terzi [NV] | No, probabilmente [NV] | Alto: termini legati a TikTok. I post pubblici possono apparire su TikTok [V, termini Lemon8 US] | Ignorare: è copia di TikTok, già coperto |
| **LinkedIn** (video) | Non cercato [NV] | API legacy: il video del post non si può scaricare; le miniature no [V, docs Microsoft]. Termini: scraping probabilmente vietato [NV, versione attuale non letta] | No | **Alto**: rischio di perdere l'accesso API [V, docs compliance] | Escludere |
| **X (Twitter)** | Non cercato [NV] | API a consumo (pay-per-use), senza abbonamento [V, docs X]. Il video è nell'oggetto media del tweet [NV, guida terza]. Prezzi discordanti: ~0,005 $ per lettura post [NV] | Sì, a pagamento [NV] | Medio: costi, termini non letti [NV] | Escludere per ora: costo e nessun creator nostro |

---

## Dettagli essenziali

### Rumble (la più rilevante, ma rischiosa)
- Il sito dice che qualunque script o bot richiede **permesso scritto** di Rumble [NV, parafrasi di terzi; fetch del sito fallito].
- yt-dlp ha un estrattore per i canali Rumble (commit di un mirror: "[ie/RumbleChannel] Fix extractor") [NV, mirror]. Un actor Apify dice che Rumble dà 403 alle richieste semplici e che serve `--impersonate` con curl_cffi (non 0.15+) [NV].
- Nessun RSS ufficiale per canali. Gli RSS di terzi (rss.app, rumblerss) si appoggiano allo stesso sito e possono rompersi [V, siti terzi].

### Snapchat
- Public Profile API: allowlist, OAuth, dati completi solo con consenso del creator [V, snippet docs Snap].
- Spotlight: la pagina "squat tips" non è stata trovata. Il profilo "@squats" è glute-focused, non un nostro creator [V che esiste, NV il contenuto].

### Pinterest, Dailymotion, X
- Pinterest: il costo API non è pubblicato, ma la revisione per i pin pubblici sì [NV].
- Dailymotion: la lettura pubblica senza chiave è l'opzione gratuita più pulita da verificare [V, snippet docs].
- X: il modello è a consumo [V]; il costo per media non è chiaro [NV].

---

## Novità e tendenze
- Nessuna novità specifica del 2026-12 sulle piattaforme qui elencate è stata verificata da fonte primaria. Le fonti sono in gran parte terze.

## Cosa consiglio
1. **Non costruire nulla per Rumble, Snapchat, Lemon8, LinkedIn o X adesso.** Costo o termini sfavorevoli, e nessun nostro creator confermato.
2. **Rumble: prima verifica manuale.** Chiedere all'utente di controllare a mano (senza automazione) se Squat University, E3 Rehab, Prehab Guys o Jeff Nippard hanno canali Rumble e se ripubblicano gli stessi reel. Solo se sì, valutare yt-dlp, **da PC dell'utente** e non da Worker, dopo il suo ok e con lettura dei termini.
3. **Dailymotion**: è il candidato più economico da testare, se un creator lo usa. Stesso passo: verifica manuale prima.
4. **Non usare Snapchat o Pinterest per la lettura**: nessun accesso gratuito e lecito per i video Spotlight, e Pinterest è solo per pubblicare.
5. **Sbloccare la rete** (rumble.com, developers.dailymotion.com, developers.pinterest.com, developers.snap.com) per chiudere le [NV] di questo file, prima di prendere decisioni.
6. Aggiornare `watchlist.md` con Rumble (canali dei creator) e Dailymotion. Aggiungere a `changelog.md` la nota "Squat University su Rumble: non confermato".

## Fonti (URL, da snippet di ricerca)
- Squat University su Rumble (ricerca, non confermato): https://rumble.com/v6t8xh3-squat-secrets-fix-mobility-depth-and-common-mistakes-start-here-part-1.html
- Canale YouTube ufficiale di Squat University (BarBend): https://barbend.com/squat-university-podcast
- Rumble Platform API: https://player.rumble.com/developers/Rumble-Platform-API.html
- rumblerss (terzo): https://www.github.com/porjo/rumblerss
- rss.app per Rumble (terzo): https://rss.app/blog/post/how-to-create-rss-feeds-from-rumble-794kV4
- Commit yt-dlp RumbleChannel (mirror): https://github.com/yt-dlp/yt-dlp/pull/8040 (riferimento, NV)
- Actor Apify Rumble (impersonation, 403): https://apify.com/abuzar_saleem/rumble-video-downloader
- Termini Rumble (parafrasi): https://conductatlas.com/platform/rumble/rumble-terms-of-service/provision/CA-P-070101/prohibition-on-automated-software-without-permission/
- Termini Rumble (originale, non letto): https://rumble.com/s/terms
- Snapchat Public Profile API: https://developers.snap.com/marketing-api/Public-Profile-API/Introduction
- Snapchat Spotlight (guida): https://quso.ai/blog/snapchat-spotlight
- Pinterest access tiers (non letto): https://developers.pinterest.com/docs/key-concepts/access-tiers/
- Dailymotion Platform API (non letto): https://developers.dailymotion.com/api/platform-api/getting-started
- Odysee scraper (terzo): https://apify.com/hipersoft/odysee-scraper
- Bluesky API docs: https://docs.bsky.app/blog/tags/guide
- Lemon8 termini US: https://www.lemon8-app.com/legal/supplemental-terms-of-use?region=us
- LinkedIn UGC Post API (legacy): https://learn.microsoft.com/en-us/linkedin/marketing/integrations/community-management/shares/ugc-post-api
- X API pricing (ufficiale): https://docs.x.com/x-api/getting-started/pricing.md
