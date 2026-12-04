# Alternative a Windsor.ai per dati pubblici di Instagram/TikTok/YouTube di terzi – 2026-12-04

Ricerca del ricercatore-social su incarico del capo divisione. Obiettivo: servizi che leggono **profili pubblici di terzi** (competitor, creator) tramite API ufficiali o app approvate, con piano gratuito. Budget usato: 15 ricerche web. Diverse pagine dei fornitori non erano raggiungibili dalla sessione (rete bloccata), quindi i prezzi e i limiti sono presi da snippet e da pagine di confronto di terzi: quasi tutto è [NV] finché non lo verifichiamo sul sito del fornitore.

## Sintesi
1. Per **didascalie di post pubblici di Instagram Business/Creator** l'unica fonte ufficiale è la **Business Discovery** di Meta. Quasi tutti i servizi (Windsor, Supermetrics, Coupler, Dataslayer e simili) la usano con la **loro** app approvata: noi non dobbiamo fare App Review.
2. **Nessun servizio trovato dà i video di terzi o le trascrizioni** tramite Business Discovery. Per i video serve ancora Apify/yt-dlp (vedi `03` e `05`).
3. **TikTok di terzi**: nei servizi gratuiti visti (Supermetrics, Coupler, Porter) i dati TikTok sono solo per **account che collegano** (OAuth). Non abbiamo trovato un "TikTok Public" per creator altrui. [NV]
4. Il **piano gratuito più utile** per noi resta quello di **Windsor.ai** (1 fonte, 1 account, 30 giorni di storico). Il secondo è **Dataslayer** (piano Free permanente, ma non abbiamo verificato che includa la fonte Instagram Public). Entrambi richiedono un profilo Instagram Business/Creator **dedicato** da collegare.
5. Le piattaforme a pagamento per competitor (Socialinsider, Rival IQ, Keyhole, Iconosquare) costano da decine a centinaia di € al mese. Non servono in questa fase.

## Strumenti/fonti

| Servizio | Fonte dati | Didascalie | Video / trascrizioni | TikTok di terzi | Piano gratuito | API | Prezzo minimo | Stato |
|---|---|---|---|---|---|---|---|---|
| **Windsor.ai** (Instagram Public) | Business Discovery (app Windsor) | Sì [V] | No [V] | No [V] | 1 fonte, 1 account, 30 giorni, senza carta [V doc Windsor] | Sì, con chiave (piano da verificare) [NV] | da 19 $/mese [NV] | Funziona [V] |
| **Supermetrics** "Instagram Public Data" | Business Discovery | Dà like/commenti/post per post; didascalie [NV] | No [NV] | No [NV] | Nessun piano gratis; trial 14 giorni [V snippet] | Sì (API Supermetrics) [V] | piani Pro, prezzo non trovato [NV] | Funziona, costoso [V] |
| **Coupler.io** "Instagram Public Data" | Business Discovery non citata nelle pagine viste [NV] | [NV] | No [NV] | Coupler ha "TikTok Public" in docs; dettagli non aperti [NV] | 1 fonte, 1 account, 100 righe per run; refresh manuale [V Porter, NV Coupler] | Sì [NV] | da 24 $/mese [NV] | Incerto [NV] |
| **Dataslayer** "Instagram Insights" | Insights (dati propri) [V]; Public non verificato [NV] | Non verificato | No | No | **Free permanente**: 1 connettore, 1 utente, 1 account, 1 refresh al giorno [V snippet] | Limitata [NV] | Prezzi pagina non aperta [NV] | Da verificare per il caso pubblico |
| **Make** (app Instagram for Business) | "Watch public user posts", "List Public User Media", "Get Public User Info" [V snippet] | Non confermato [NV] | No | No | Piano Make gratis, limiti [NV] | Sì (webhook/moduli) [V] | Piano a pagamento per uso regolare [NV] | Funziona come trigger [V] |
| **Zapier** Instagram for Business | Solo il proprio account (pubblicazione) [V snippet] | No | No | No | Gratis con limiti [NV] | Sì | — | Non adatto |
| **n8n** | Nessun nodo "Business Discovery" trovato [NV] | — | — | — | Self-host gratis [NV] | — | — | Non confermato |
| **Composio** (Instagram) | Business Login, azioni su account proprio (insights, risposte, DM) [V snippet] | Non per terzi [V snippet] | No | No | Gratis con limiti [NV] | Sì | — | Non per dati di terzi |
| **Metricool** | Analisi competitor (Instagram, Facebook, X, YouTube per Iconosquare; TikTok in disputa) [NV] | Non verificato | No | Contestato [NV] | Free: fino a 5 profili competitor [NV] | Sì [NV] | da circa 22 $/mese [NV] | Incerto su TikTok |
| **Socialinsider** | Competitor su Instagram, TikTok, LinkedIn, Facebook, X, YouTube [V blog] | Sì [NV] | No | Sì per competitor (dichiarato) [NV] | Solo trial [V] | Sì [NV] | 83 $ o 99 $/mese, cifra incerta [NV] | Pagamento, non per noi ora |
| **Iconosquare** | Competitor Instagram [V] | Sì | No | No | Free limitato (2 profili, 1 mese) o trial 14 giorni [NV] | Sì [NV] | da 18 $/mese [NV] | Incerto sul free |
| **Rival IQ** | Benchmark competitor, 14 giorni di trial [V sito] | Sì [NV] | No | Sì [NV] | Solo trial 14 giorni [V] | Sì [NV] | 199–239 $/mese [V] | Costoso |
| **Keyhole** | Analytics social, dati pubblici [NV] | Non verificato | No | No | Solo trial 14 giorni [NV] | Sì [NV] | da 89 $ o 179 $/mese, cifre discordanti [NV] | Incerto |
| **Two Minute Reports** | Insights propri [V snippet] | No (per terzi non verificato) | No | No | Solo trial, no carta [V snippet] | Sì [NV] | Prezzo non trovato [NV] | Non per terzi |
| **Catchr** | Non trovato per Instagram public [NV] | — | — | — | Incerto [NV] | — | Solo su richiesta [V Capterra] | Non verificato |
| **Porter Metrics** | Insights; Instagram Public non verificato [NV] | Non verificato | No | No | Free con account illimitati [V snippet] | Sì [NV] | 15 $/account/mese [V snippet] | Da verificare |
| **Social Blade** | Statistiche pubbliche YouTube/TikTok/Instagram [V sito] | No | No | Sì, sul web [V] | **Web free** con ads e storico breve [V] | API solo a crediti/vendita [V] | da 59,99 $/anno (web) o 99 $/mese (API, cifra incerta) [NV] | Web utile, API da contattare |
| **Modash** | Indice pubblico di creator (no login) [V snippet] | Sì [NV] | No | Sì [V snippet] | Nessuno [V] | Discovery API [V] | 16.200 $/anno (Discovery) [V] | Troppo caro |
| **HypeAuditor** | Dati creator, API [V snippet] | Sì [NV] | No | Sì [NV] | Nessuno [V] | Sì [V] | da 299 $/mese o su richiesta [NV] | Troppo caro |
| **Phyllo** | Consenso OAuth del creator [V snippet] | Sì con consenso | Sì (con consenso) [V changelog] | Sì (con consenso) | No [V snippet] | Sì [V] | Circa 199 $/mese, uso [NV] | Non serve: richiede il consenso del creator |
| **InsightIQ** | Dati pubblici (dichiarato dal concorrente) [NV] | Sì [NV] | No [NV] | Sì [NV] | No [NV] | Sì [NV] | Su richiesta [NV] | Non verificato |
| **Ayrshare** | Pubblicazione e analytics del proprio account [V snippet] | — | — | — | Trial 28 giorni; free tier contestato [NV] | Sì [V] | da 149 $/mese (piani business) [NV] | Non per terzi |

Nota: i servizi sono raggruppati per fonte dati, non per importanza. "Didascalie" = testo del post (utile per capire il protocollo).

## Dettagli

### Business Discovery (la fonte che conta)
- Meta: si può leggere un profilo **Business o Creator pubblico** tramite `business_discovery`. Account con limite d'età: campi vuoti [V doc Meta, snippet].
- Campi media: `caption`, `permalink`, `timestamp` restano disponibili. `media_url` è stato **omesso in certi casi** dal 30 luglio 2026 (changelog Meta) [V snippet].
- Carousel: alcuni campi valgono solo per il post principale, non per le slide [V snippet].
- Il proprietario può nascondere le metriche di engagement: in quel caso i campi mancano [V snippet].
- Non abbiamo trovato la lista completa dei campi per la versione attuale: verificare sulla pagina Business Discovery di Meta [NV].

### Windsor.ai (come già nel file 25)
- Piano gratis: 1 fonte, 1 account, 1 utente, 30 giorni di storico [V doc Windsor; Whatagraph conferma dicembre 2025].
- Un connettore conta una volta anche con più account [V guida conteggio Windsor].
- Account sopra il limite: vengono **sospesi, non cancellati** [V].
- Non è chiaro se "Instagram Public" conti come fonte separata nel piano gratis [NV].

### Supermetrics e Coupler
- Supermetrics "Instagram Public Data": Business o Creator con Facebook login; no account con limite d'età o privati [V snippet]. Nessun piano gratis, trial 14 giorni [V snippet].
- Coupler: piano gratis 1 fonte, 1 account. Il refresh automatico per Instagram parte solo sui piani a pagamento [V blog Coupler, snippet].

### Dataslayer
- Piano Free permanente: dopo il trial si scende al piano gratuito, con 1 connettore e 1 refresh manuale al giorno [V snippet]. Il trial del connettore Instagram è di 15 giorni [V snippet].
- Non abbiamo confermato che il connettore Instagram **pubblico** sia nel piano gratis [NV].

### TikTok di terzi
- Supermetrics, Coupler e Porter danno dati TikTok solo per account **collegati e autorizzati**. Requisiti diversi tra fornitori (Business, Creator o personale con 100 follower) [V snippet, discordanti].
- Social Blade offre statistiche pubbliche TikTok sul sito, ma niente API gratuita [V].
- Esistono attori Apify "Social Blade scraper" non ufficiali: rischio legale e di affidabilità [V snippet].

### Prezzi e limiti dei piani a pagamento
- Modash: Discovery API da 16.200 $/anno (3000 crediti/mese) [V pagina prezzi].
- Rival IQ: 199–239 $/mese, trial 14 giorni [V].
- Socialinsider: 83 $ o 99 $ secondo fonti diverse [NV].
- Keyhole: 89 $ o 179 $ secondo fonti diverse [NV].

## Novità e tendenze
- Il mercato spinge verso MCP e connettori AI (Windsor, Supermetrics, Coupler, Composio, Make): quasi tutti annunciano un collegamento a Claude nel 2026 [V snippet].
- Il dato pubblico via Business Discovery è sempre più limitato (omissioni di `media_url`, campi opzionali): i fornitori cambiano spesso [V changelog Meta].
- Modelli "consenso del creator" (Phyllo, InsightIQ) crescono, ma non fanno al nostro caso: servono i creator a collaborare [V].

## Cosa consiglio
1. **Tenere Windsor.ai Free** come test (già in `25`): profilo Creator dedicato, 2–3 creator solo Instagram, controllo settimanale delle didascalie. Costo 0 €. [NV] sul conteggio della fonte Public.
2. **Provare Dataslayer Free** solo se Windsor non include Instagram Public nel piano gratis. Costo 0 €. Verificare prima la pagina del connettore pubblico.
3. **Make Free** con il trigger "Watch public user posts": se regge, è il modo più economico per avere un feed automatico di nuovi post pubblici verso Apify o Google Sheets. Verificare che il campo caption sia nell'output.
4. **Non usare** Modash, HypeAuditor, Rival IQ, Keyhole, Socialinsider ora: costano troppo per il nostro uso.
5. **Non usare** Phyllo o InsightIQ per il competitor: richiedono il consenso del creator.
6. **Social Blade** solo come controllo manuale (sito gratuito) per confrontare crescita di follower; non come API.
7. Prima di decidere: aprire le pagine prezzi di Windsor, Dataslayer e Supermetrics (non raggiungibili da questa sessione) e verificare la lista campi di Business Discovery.

## Fonti
- Windsor.ai, piani e conteggio fonti: https://windsor.ai/documentation/reference/pricing/ , https://windsor.ai/pricing/data-sources-and-accounts/ (snippet di ricerca) [V snippet]
- Windsor.ai Instagram Public: https://windsor.ai/connectors/instagram-public/ [V snippet]
- Supermetrics Instagram Public Data: https://supermetrics.com/connectors/instagram-public-data , https://supermetrics.com/blog/instagram-public-data-connector [V snippet]; https://docs.supermetrics.com/docs/instagram-public-data non raggiungibile [NV]
- Coupler.io Instagram Public: https://www.coupler.io/sources/instagram-public-data-connector ; TikTok Public: https://docs.coupler.io/sources/category/social-media/tiktok-public [V snippet]
- Dataslayer, piani: https://www.dataslayer.ai/new-pricing e pagina Instagram Insights [V snippet]; sito non raggiungibile [NV]
- Porter Metrics: https://portermetrics.com/en/connectors/instagram-insights/ [V snippet]
- Make, Instagram for Business: https://www.make.com/en/help/app/instagram-business [V snippet]
- Zapier, Instagram for Business: https://zapier.com/apps/instagram-for-business [V snippet]
- Composio, Instagram: https://composio.dev/toolkits/instagram [V snippet]
- Meta, Business Discovery: https://developers.facebook.com/docs/instagram-platform/instagram-api-with-facebook-login/business-discovery ; changelog: https://developers.facebook.com/documentation/instagram-platform/changelog [V snippet]
- Meta, IG Media: https://developers.facebook.com/docs/instagram-platform/reference/instagram-media [V snippet]
- Metricool, competitor: https://metricool.com/llms.txt ; confronto Socialinsider: https://www.socialinsider.io/compare/socialinsider-vs-metricool [V snippet, di parte]
- Socialinsider, competitor: https://www.socialinsider.io/blog/socialinsider-vs-metricool/ [V snippet]
- Iconosquare, confronto: https://iconosquare.com/compare/metricool [V snippet, di parte]
- Rival IQ, prezzi: https://www.rivaliq.com/pricing/ [V snippet]
- Keyhole: https://www.g2.com/products/keyhole/pricing [V snippet]
- Social Blade: https://socialblade.com/developers , https://socialblade.com/business-api , confronto OutlierKit [V snippet, prezzi discordanti]
- Modash: https://modash.io/influencer-marketing-api/pricing ; HypeAuditor: https://www.hypeauditor.com/pricing [V snippet]
- Phyllo: https://www.getphyllo.com/pricing , https://www.getphyllo.com/whats-new-archive [V snippet]
- Ayrshare: https://www.ayrshare.com/pricing [V snippet, free tier contestato]
- Fonti di terzi non verificate (confronti, blog, G2, Capterra): usate solo per i range di prezzo, marcate [NV].
</content>
