# Siti ufficiali dei creator: blog, feed, librerie gratuite – 2026-12-04

Ricercatore: `ricercatore-social`. Tema: fonti ufficiali fuori dai social (sito, blog, RSS, newsletter, librerie di esercizi, app, PDF, podcast) per i 12 creator abilitati in `worker/src/creators.ts`.

## Sintesi
- **Limite di questa sessione**: i domini dei creator non si risolvono dalla sessione (errore DNS su e3rehab.com, mennohenselmans.com, squatuniversity.com, jeffnippard.com, library.theprehabguys.com, renaissanceperiodization.com, thesports.physio, rehabscience.com). Quindi **nessun feed è stato aperto né verificato**. Tutti i feed sotto sono ipotesi [NV] da provare. Serve che l'utente abiliti i domini nelle impostazioni di rete della sessione.
- Le ricerche (18 WebSearch) hanno confermato l'esistenza di articoli, blog e newsletter per 7 creator su 12 (snippet [V]).
- Librerie di esercizi: quella di Prehab Guys è a pagamento (solo clinici). Non è una fonte gratuita.
- Milo Wolf e Dr. Andy Galpin: nessun sito o newsletter trovato. Restano [NV].
- Il contenuto scritto dei creator è più denso dei reel: le fonti migliori per il coach sono Menno, E3 Rehab, Squat University e Rehab Science.

## Tabella per creator

| Creator (id) | Fonte ufficiale | Tipo | Aggiornamento | Accesso automatizzabile | Termini / costo | Valore per il coach | Stato |
|---|---|---|---|---|---|---|---|
| Jeff Nippard (`jeff-nippard`) | jeffnippard.com, sezione blog `https://www.jeffnippard.com/blogs/news` | Blog (sito Shopify) con articoli lunghi | [NV] | Probabile feed Shopify `…/blogs/news.atom` [NV] | Il sito vende programmi e MacroFactor; non è chiaro se gli articoli siano gratuiti [NV] | Medio: tecnica e scienza, ma molto commerciale | Blog esiste [V, snippet]; feed [NV] |
| Mike Israetel / RP (`rp-strength`) | rpstrength.com/pages/science [V, snippet]; compilazione articoli di Israetel su renaissanceperiodization.com/expert-advice/dr-mike-israetel-compilation [V, snippet] | Pagina scienza + compilazione di post | Non chiaro [NV] | Nessun feed trovato. Prova `renaissanceperiodization.com/feed` [NV] | Gratuito [NV] | Alto per volume e periodizzazione, ma è materiale di terzi o di post vecchi | Feed non trovato |
| Menno Henselmans (`menno-henselmans`) | mennohenselmans.com: sezione "Articles & more" e "Videos & podcasts" [V, snippet]; corso email gratuito [V, snippet] | Blog WordPress con articoli, newsletter e corso | Non chiaro [NV]; alcune pagine di menu sono del 2019 [V, snippet] | Probabile `https://mennohenselmans.com/feed` [NV] | Corso email gratuito; iscrizione alla newsletter [V, snippet] | Alto: lettura rigorosa della letteratura | Sito e newsletter [V]; feed [NV] |
| Dr. Milo Wolf (`milo-wolf`) | Non trovato. Solo handle social (YouTube @DrMiloWolf, Instagram drmilowolf_) da creators.ts | – | – | – | – | – | Non verificato: nessun sito trovato. Cercare su YouTube la pagina "about" |
| Squat University (`squat-university`) | squatuniversity.com: blog con articoli e tag [V, snippet]. Sidebar con "RSS Squat University" (link non visibile) [V, snippet] | Blog con articoli. Podcast su digitalpodcast.com con RSS [V, snippet] | Ultimo post visto: 17 maggio 2026 [V, snippet]. Potrebbe essere vecchio | Feed presente (sidebar). Indirizzo non visto. Prova `https://squatuniversity.com/feed/` [NV] | Libreria gratuita non confermata [NV] | Alto: meccanica di squat, stacco, panca, dolore | Feed presente; URL da trovare |
| E3 Rehab (`e3-rehab`) | e3rehab.com/articles/ [V, snippet]. Newsletter con riscaldamento gratuito in regalo [V, snippet] | Blog WordPress con articoli su muscoli e riabilitazione | Non chiaro [NV] | Prova `https://e3rehab.com/feed/` [NV] | Newsletter gratuita; corsi e programmi a pagamento [V, snippet] | Alto: carico progressivo, fonti citate | Articoli [V]; feed [NV] |
| The Prehab Guys (`prehab-guys`) | Libreria esercizi: library.theprehabguys.com. App "Prehab" gratuita con acquisti in-app [V, snippet] | Libreria video per clinici (a pagamento) + app consumer | Aggiornata [NV] | Nessun feed trovato. Pagine demo gratuite tipo `…/vimeo-video/squat-mobility-prep-routine` [V, URL nei risultati] | Clinici: $16/mese o $189/anno [V, snippet]. App: 199,99 € /anno, legacy 34,99 €/mese [V, snippet]. Prova gratuita: 7 o 10 giorni (fonti discordanti) [V] | Medio. Solo un uso mirato e a pagamento, non "gratis" | Libreria a pagamento; non usare come fonte gratuita |
| Tom Merrick / Bodyweight Warrior (`tom-merrick`) | bodyweightwarrior.co.uk [V, snippet]; community su Trybe [V, snippet]; intervista Lattice Training 2022 [V, snippet] | Sito, community a pagamento (probabile [NV]), eBook 2018 | eBook vecchio. Intervista del 2022 | Nessun feed trovato [NV] | Non ho trovato newsletter gratuita. Le copie dell'eBook su siti terzi (studylib, pdfcoffee) non sono ufficiali: non usarle | Medio: flessibilità per chi solleva | Sito [V]; feed non trovato |
| Dr. Ariele Foster (`ariele-foster`) | yogaanatomyacademy.com (blog e mentorship) [NV]; wellilo.com [NV]; blog precedente sacredsourceyoga.com [V, snippet] | Blog e corsi (a pagamento) | Non chiaro [NV] | Nessun feed trovato. Prova `/feed` su yogaanatomyacademy.com [NV] | Corsi a pagamento [V, snippet] | Medio: anatomia e sicurezza delle posizioni yoga | Sito [NV]; feed non trovato |
| Adam Meakins (`adam-meakins`) | thesports.physio [V, snippet]; articoli su physio-network.com/author/adammeakins [V, snippet] | Sito e articoli su piattaforma per fisioterapisti | Non chiaro [NV] | Nessun feed trovato. Prova `https://www.thesports.physio/feed` [NV] | Nessuna newsletter trovata [NV] | Alto: fisioterapia pratica, smonta i miti | Sito [V]; feed [NV] |
| Tom Walters / Rehab Science (`rehab-science`) | rehabscience.com [V, snippet]; Substack @rehabscience [V, snippet]; podcast Rehab Science [V, snippet] | Substack (articoli, spesso gratuiti [NV]) + sito + podcast | Non chiaro [NV] | Substack ha feed standard (`…substack.com/feed`), ma il sottodominio non è stato verificato [NV] | Libro a pagamento [V, snippet] | Alto: spiegazioni chiare di riabilitazione | Substack [V, URL]; feed [NV] |
| Dr. Andy Galpin (`andy-galpin`) | Non trovato. Nessuna newsletter o sito nei risultati | – | – | – | – | – | Non verificato. Cercare la pagina ufficiale da YouTube |

## Cosa consiglio
Da aggiungere all'app come fonti testuali (una per una, dopo aver verificato il feed dalla sessione con il dominio abilitato):
1. **Menno Henselmans**: `https://mennohenselmans.com/feed` [NV]. Ottimo rapporto qualità/costo.
2. **E3 Rehab**: `https://e3rehab.com/feed/` [NV]. Articoli leggibili, gratuiti in parte.
3. **Rehab Science**: feed Substack `https://<sottodominio>.substack.com/feed` [NV]; verificare prima il sottodominio reale.
4. **Squat University**: trovare il link RSS nella sidebar del blog, poi aggiungerlo. La data dell'ultimo post va controllata.
5. **Jeff Nippard**: provare `…/blogs/news.atom` [NV]. Solo se gli articoli sono gratuiti.
6. **Adam Meakins**: provare `https://www.thesports.physio/feed` [NV].
7. **RP**: nessun feed trovato. Non aggiungere finché non si trova.

Non aggiungere: Prehab Guys (libreria a pagamento), eBook di Tom Merrick su siti terzi, Milo Wolf e Andy Galpin (nessuna fonte trovata).

Prossimi passi:
- L'utente abilita nella rete della sessione: `e3rehab.com`, `mennohenselmans.com`, `squatuniversity.com`, `jeffnippard.com`, `library.theprehabguys.com`, `renaissanceperiodization.com`, `thesports.physio`, `rehabscience.com`. Poi si verificano i feed e i termini (robots.txt, TDM).
- Controllare anche i `robots.txt` di ogni sito prima di automatizzare.

## Fonti
- https://rpstrength.com/pages/science [V, snippet]
- https://renaissanceperiodization.com/expert-advice/dr-mike-israetel-compilation [V, snippet]
- https://mennohenselmans.com/?p=6237 (Articles & more) [V, snippet]
- https://mennohenselmans.com/rebranding-free-course-updates/ (corso gratuito) [V, snippet]
- https://squatuniversity.com/tag/squat-university/ [V, snippet]
- https://www.digitalpodcast.com/feeds/82142-squat-university [V, snippet]
- https://e3rehab.com/articles/24/ [V, snippet]
- https://library.theprehabguys.com/?p=2681 (Prehab Exercise Library) [V, snippet]
- https://apps.apple.com/app/id1626839977 (app Prehab) [V, snippet]
- https://tom-merrick-sbc2.squarespace.com/about [V, snippet]
- https://www.latticetraining.com/blog/tom-merrick [V, snippet]
- https://www.physio-network.com/author/adammeakins [V, snippet]
- https://substack.com/@rehabscience [V, snippet]
- https://www.jeffnippard.com/blogs/news (listing, non aperto) [V, snippet]
- https://yogaanatomyacademy.com [NV]
- Domini non risolti dalla sessione: e3rehab.com, mennohenselmans.com, squatuniversity.com, jeffnippard.com, library.theprehabguys.com, renaissanceperiodization.com, thesports.physio, rehabscience.com
