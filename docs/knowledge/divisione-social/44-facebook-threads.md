# 44 – Facebook (Reels di Pagina) e Threads: ci sono vie più aperte?

> **Nota v4 (2026-12-04), dal brief del capo divisione:** oEmbed **non va usato nella pipeline** (termini Meta, solo front-end). Le scelte aggiornate sono in `00-brief-capo-divisione.md`.

Ricerca del 2026-12-04 (ricercatore-social, tema "Facebook e Threads").

**Metodo e limiti.** 14 ricerche web (budget 18). `developers.facebook.com` non risolve da questa sessione (DNS bloccato): 2 tentativi di lettura diretta falliti. Tutto ciò che segue viene da snippet di motori di ricerca, quindi è [NV] salvo dove indicato. Prima di costruire qualsiasi cosa, rileggere le pagine Meta da una rete che le raggiunge. Da aggiungere alla rete della sessione: `developers.facebook.com` (per la lettura diretta).

## Sintesi
1. **Facebook: nessuna via aperta per scaricare i reel di terzi.** Leggere i contenuti pubblici di Pagine che non gestiamo richiede Page Public Content Access (PPCA), App Review e Business Verification. Senza, l'app vede solo le Pagine di cui un admin ha un ruolo sull'app [V, snippet].
2. **Il file video (`source`, mp4) di una Pagina di terzi non è confermato in nessuna fonte 2026.** Non si sa se `/{page-id}/videos` lo restituisca con PPCA [NV].
3. **yt-dlp su facebook.com/reel** è fragile: esistono segnalazioni 2026 di errore "Cannot parse data" (issue #15161), e la soluzione è aggiornare lo strumento. Usarlo sui reel di trainer è un download contro i termini d'uso [NV sul testo dei termini].
4. **Threads ha più aperture di Facebook, ma con App Review.** Ricerca per parola chiave (`threads_keyword_search`) e lista post di profili pubblici (`threads_profile_discovery`) richiedono entrambe la review. Threads oEmbed funziona senza token per i post singoli, ma non dà il file video [V/NV, vedi sotto].
5. **I nostri creator non sono presenti su Threads** (nelle ricerche non trovati). Su Facebook alcuni hanno una Pagina, ma verificare a mano. Valore pratico basso.

## Strumenti/fonti
| Strada | Cosa dà | Serve | Costo | Per i reel di terzi? | Stato |
|---|---|---|---|---|---|
| **Facebook PPCA** (Page Public Content Access) | Lettura dei contenuti pubblici di Pagine non gestite | App Review, Business Verification, use case e screencast; ultimo aggiornamento della guida 30 giu 2026 | 0 € | Non verificato per i video (`source`) | Richiede review [V, snippet] |
| **Page Public Metadata Access** | Metadati di Pagine pubbliche | Sostituita da PPCA: non si può richiedere separatamente se c'è PPCA | 0 € | Solo metadati | Superata [V, snippet] |
| **Graph API `/{page-id}/videos`** | Video di una Pagina; campo `source` descritto come URL mp4 in una pagina vecchia | Permessi di Pagina; PPCA per Pagine di terzi | 0 € | Non verificato [NV] | Incerto; la pagina Page Videos in arabo indica che Read non è permesso su questo endpoint [NV] |
| **yt-dlp (extractor Facebook)** | Scaricamento del reel pubblico | Nessun account; cookie per contenuti chiusi | 0 € | Tecnicamente sì, ma contro i termini | Fragile: issue #15161 "Cannot parse data"; aggiornare la versione [V, snippet GitHub] |
| **Facebook oEmbed** (Meta oEmbed Read) | HTML embed di post, video e Reel pubblici | Senza token per contenuti pubblici (blog 15 giu 2026); con token serve App Review (reference 1 lug 2026) | 0 € | Un link per volta; niente mp4 | Funziona [V per l'HTML, NV per i campi] |
| **Threads keyword search** (`/keyword_search?q=`) | Post pubblici per parola chiave | `threads_keyword_search`; senza review cerca solo nei propri post | 0 € | Post pubblici di Threads, non Instagram o TikTok | Richiede review [V, snippet]; limite 2.200 query/24 h (doc 21 gen 2026) [V]; altra versione della doc indica 25/100 risultati [NV] |
| **Threads Profile Discovery** (`profile_lookup`, `profile_posts`) | Profilo pubblico e lista dei suoi post | `threads_profile_discovery`; soglia 100 follower (aprile 2026, prima 1.000); con standard access solo alcuni account Meta | 0 € | Post e profili Threads: sì se la review passa | Richiede review [V, snippet]; campi video e `media_url` non verificati [NV] |
| **Threads oEmbed** (`/oembed?url=`) | HTML embed di post e profili pubblici; video supportati | Senza token (3 mar 2026 nel changelog, 15 giu 2026 nel blog: date discordanti) | 0 € | Un link per volta; niente file video | Funziona come embed [V, snippet]; profili embeddabili dal changelog 3 nov 2026 [V] |

## Dettagli

### Facebook
- **PPCA.** Il percorso ufficiale per leggere i contenuti pubblici di Pagine altrui passa da App Review. Prima della review, l'app vede solo le Pagine su cui un admin ha un ruolo sull'app. Serve almeno una chiamata riuscita per ogni permesso richiesto entro 30 giorni dall'invio [V, snippet guida 30 giu 2026]. La richiesta di permessi non necessari è una causa comune di rifiuto [V, snippet]. La review soddisfa anche il rinnovo annuale dell'accesso ai dati [V, snippet FAQ].
- **Video delle Pagine.** Nessuna fonte 2026 dice che `source` (mp4) sia leggibile su Pagine di terzi, né che sia bloccato. Un thread della community Meta dice che i media devono essere URL diretti senza reindirizzamenti per la pubblicazione: riguarda la pubblicazione, non il download [NV].
- **yt-dlp.** Issue #15161 segnala "Cannot parse data" su un ID simile a reel. Il consiglio standard è aggiornare yt-dlp e, se serve, passare i cookie del browser per i contenuti chiusi. I trucchi (sostituire `/reel/` con `/watch/?v=`, cambiare user agent) non sono documentati [NV]. Non testato dal vivo.
- **oEmbed Facebook/Instagram.** Il blog Meta del 15 giu 2026 dice che gli oEmbed sono chiamabili senza token e senza App Review per contenuti pubblici. La pagina di riferimento (aggiornata 1 lug 2026) dice ancora che l'accesso con token richiede App Review [V discordanza]. Le doc oEmbed vietano l'uso dei dati per scopi diversi dalla vista front-end, analisi inclusa [V, snippet; testo dei Platform Terms non letto: parere legale].

### Threads
- **Keyword search.** Con `threads_keyword_search` e App Review la ricerca copre i post pubblici. Un changelog del 22 dic 2025 segnala la modifica del limite. La doc aggiornata il 21 gen 2026 indica 2.200 query per 24 ore mobili, per utente, su tutte le app; le query senza risultati non contano [V, snippet]. Forum: errori HTTP 500 costanti su `/keyword_search` [V, un thread].
- **Profile discovery.** `profile_lookup` restituisce profili pubblici con almeno 100 follower (abbassata da 1.000 nell'aprile 2026). `profile_posts` elenca i post di un profilo con paginazione [V, snippet della pagina Threads Profiles, aggiornata 13 apr 2026]. Con standard access, secondo lo snippet, la lookup funziona solo per alcuni account Meta (@meta, @threads, @instagram, @facebook); l'accesso a profili di terzi richiede review [NV, inferenza]. Campi video e `media_url` non trovati [NV].
- **Video nei post.** Le doc oEmbed citano i post video, ma nessun parametro video specifico [V, snippet]. Il campo video della risposta API non è verificato.

### Creator: pagine Facebook e Threads
| Creator | Facebook | Threads | Nota |
|---|---|---|---|
| Jeff Nippard | `@jeffnippard` (fonte: aggregatore Beacons.ai) [NV] | Non trovato | Verificare il profilo a mano |
| Squat University | `facebook.com/SquatUniversity/` (note di podcast) [NV] | Non trovato | Sito e social sidebar senza Threads |
| The Prehab Guys (ora "Prehab") | Non confermata; circa 130K "Page Likes" nell'header della library, non chiaro se è la Pagina [NV] | Non trovato | Usare theprehabguys.com e i link "Follow [P]rehab" |
| E3 Rehab | `facebook.com/e3rehab` (listing di podcast) [NV] | Non trovato; la privacy policy vecchia non elenca Threads (inferenza) [NV] | Verificare su e3rehab.com |
| Adam Meakins | Non trovato | Non trovato | Nessun risultato utile |
| Rehab Science | Non trovato | Non trovato | Solo Substack `@rehabscience` (Dr. Tom Walters) [V, esistenza] |

## Novità e tendenze
| Data | Cambiamento | Fonte / stato |
|---|---|---|
| 22 dic 2025 | Modifica del limite di keyword search | Changelog Threads [V, snippet] |
| 21 gen 2026 | Doc keyword search: 2.200 query/24 h | Doc Threads [V, snippet] |
| 3 mar 2026 | oEmbed Threads senza token (changelog) | Changelog Threads; data discordante [NV] |
| 13 apr 2026 | Threads Profile Discovery: soglia 100 follower | Blog Meta 14 apr 2026 [V, snippet] |
| 15 giu 2026 | Oembed Meta senza token e senza review per contenuti pubblici | Blog Meta [V, snippet] |
| 30 giu 2026 | Guida submission App Review aggiornata | Doc Meta [V, snippet] |
| 1 lug 2026 | Reference oEmbed Read ancora con App Review per token | Doc Meta [V, snippet] |
| 3 nov 2026 | Threads oEmbed: profili pubblici embeddabili | Changelog Threads [V, snippet] |

**Tendenza:** Meta apre gli embed (oEmbed senza token) e chiude la lettura dei media (review, verifica d'impresa). Nessuna delle due apre il download dei video a un privato.

## Cosa consiglio
1. **Non puntare su Facebook per i video.** PPCA richiede review e Business Verification, e non c'è conferma che restituisca l'mp4. Il download con yt-dlp è fragile e contro i termini.
2. **Threads: non prioritario.** I creator principali non risultano su Threads. Se in futuro servisse, `profile_lookup` + `profile_posts` è la via ufficiale per i post, ma richiede review: da valutare solo se la review è realistica.
3. **Usare oEmbed (Facebook e Threads) per i link singoli**, come già proposto per Instagram: gratis, senza token, ma solo embed HTML, senza file video.
4. **Verificare a mano** su Facebook (Squat University, E3 Rehab, Prehab, Jeff Nippard) quali Pagine esistono e se pubblicano gli stessi reel. Per Adam Meakins e Rehab Science non abbiamo trovato nulla.
5. **Test da fare** da una rete che raggiunge Meta: una chiamata a `/{page-id}/videos` con un token di test (solo sulle Pagine proprie) per vedere se `source` c'è; una risposta reale di `threads/oembed` per confermare i campi.
6. **Costi:** tutte le API qui sono gratis; il costo vero resta il fornitore esterno (Apify) per i video. Annotare in `docs/knowledge/costi.md` solo se si sceglie una di queste strade.

## Domande aperte
- `source` (mp4) è restituito per le Pagine di terzi con PPCA approvato? [NV]
- Il campo video di Threads (post e profilo) contiene un URL scaricabile? [NV]
- `threads_profile_discovery` con standard access: serve review anche per profili di terzi? [NV]
- Data reale dell'oEmbed Threads senza token: 3 mar o 15 giu 2026? [NV]
- Esiste una Pagina Facebook attiva per Adam Meakins e Rehab Science? Non trovata.

## Fonti
- Page Public Content Access: https://developers.facebook.com/docs/features-reference/page-public-content-access (snippet; pagina non letta, DNS bloccato)
- Page Public Metadata Access: https://developers.facebook.com/documentation/development/features-reference/page-public-metadata-access (snippet)
- App Review submission guide: https://developers.facebook.com/documentation/resp-plat-initiatives/individual-processes/app-review/submission-guide (snippet, aggiornata 30 giu 2026)
- Page Videos (Graph API): https://developers.facebook.com/docs/graph-api/reference/page/videos/ (snippet)
- Threads keyword search: https://developers.facebook.com/documentation/threads/keyword-search (snippet)
- Threads Profiles: https://developers.facebook.com/documentation/threads/threads-profiles (snippet)
- Threads changelog: https://developers.facebook.com/documentation/threads/changelog (snippet)
- Threads embed / oEmbed: https://developers.facebook.com/documentation/threads/tools-and-resources/embed-a-threads-post (snippet)
- Meta oEmbed Read: https://developers.facebook.com/docs/features-reference/meta-oembed-read (snippet)
- Blog Meta, tokenless oEmbed (15 giu 2026): https://developers.facebook.com/blog/post/2026/06/15/tokenless-access-to-meta-oembed-apis/ (snippet)
- Blog Meta, Threads API (14 apr 2026): https://developers.facebook.com/blog/post/2026/04/14/whats-new-in-the-threads-api/ (snippet)
- yt-dlp issue #15161: https://github.com/yt-dlp/yt-dlp/issues/15161 (snippet)
- Forum Threads, HTTP 500 su keyword_search: https://developers.facebook.com/community/threads/1035498375647628/ (snippet)
- Creator: podcast e pagine ufficiali citate nella tabella (E3 Rehab, Squat University, Prehab, Beacons.ai per Jeff Nippard, Substack Rehab Science)
- Ricerca precedente: /home/user/fitness-coach/docs/knowledge/divisione-social/04-api-ufficiali.md
