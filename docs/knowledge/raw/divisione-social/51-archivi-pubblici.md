# 51 – Archivi pubblici del web come fonte di metadati di reel e TikTok

Data: **2026-12-04**. Ricercatore: `ricercatore-social`. Budget: 14 ricerche web e 3 pagine tentate.

[V] = verificato con fonte primaria o snippet concordi. [NV] = non verificato.

> **Limite di questa ricerca.** Da questa sessione non si risolvono `index.commoncrawl.org` e `web.archive.org` (errore DNS e blocco dello strumento). Quindi **nessuna query CDX è stata eseguita**. Non sappiamo se Common Crawl o Wayback contengano davvero reel o video TikTok recenti. Tutto ciò che segue viene da snippet di ricerca e documentazione citata.

## Sintesi

1. Common Crawl ha un indice CDX pubblico e gratuito, con record WARC leggibili per byte range [V snippet]. Non sappiamo se contiene le pagine dei reel o dei video TikTok [NV].
2. Common Crawl crawla senza eseguire JavaScript [NV, deduzione]: le pagine TikTok che contengono i dati in HTML (`__UNIVERSAL_DATA_FOR_REHYDRATION__`, già noto da `14-endpoint-web-tiktok.md`) potrebbero essere salvate, ma con una data di crawl vecchia di settimane o mesi.
3. Wayback Machine ha API CDX e availability documentate [V], ma copre solo URL già catturati, senza controllo sulla freschezza, e ha limiti di richiesta non chiari [NV].
4. Bing Search API è stata ritirata l'11/08/2025 [V, pagina Microsoft]. Brave Search ha tolto il piano gratuito a febbraio 2026 [NV, fonti in conflitto]. SerpApi dà 250 ricerche/mese gratis [NV, da snippet].
5. Per i contenuti recenti dei creator questi archivi valgono poco: sono in ritardo e non danno didascalie complete in modo affidabile [NV]. **Non sostituiscono Apify o YouTube.**

## Strumenti e fonti

| # | Fonte | Cosa offre | Costo / limiti | Stato | Valore per noi |
|---|---|---|---|---|---|
| 1 | **Common Crawl index** (`index.commoncrawl.org/CC-MAIN-AAAA-SS-index`) | Ricerca CDX per URL o dominio, output JSON. Campi attesi: url, timestamp, filename, offset, length [V snippet] | Gratis. Il file `collinfo.json` elenca i crawl [V snippet] | Non testato: host non raggiungibile [NV] | Basso-medio. Solo se la copertura di reel/TikTok esiste |
| 2 | **Common Crawl WARC via range** (`data.commoncrawl.org` + `Range: bytes=offset-(offset+length-1)`) | Un solo record WARC, senza scaricare il file intero [V: blog Common Crawl e gruppo ufficiale] | I bucket S3 sono Requester Pays [V snippet]: si paga la richiesta e il traffico in uscita (il costo reale è [NV]) | Non testato | Il record è gzip a sé stante: si decomprime da solo [V snippet] |
| 3 | **Wayback CDX API** (`web.archive.org/cdx/search/cdx?url=...&output=json`) | Elenco di tutte le catture di un URL; filtri per status e data [V doc README] | Gratis; limiti: default 24 richieste/minuto nella libreria Python `wayback` [V secondario, v0.5.1]; un blog del 2026 parla di HTTP 429 [NV] | Non testato: bloccato | Basso. Utile per un controllo puntuale di un URL noto |
| 4 | **Wayback availability API** | Dice se esiste una cattura vicina a una data | Gratis; un client avverte di lentezza, non confermato [NV] | Non testato | Basso |
| 5 | **Bing Search API** | — | **Ritirata l'11/08/2025** [V pagina Microsoft lifecycle]. Sostituto ufficiale: Grounding with Bing (solo agenti Azure) [V] | Chiusa | Nessuno |
| 6 | **Brave Search API** | Ricerca web via API, con indice proprio | Piano gratuito (2.000/mese) tolto a febbraio 2026 secondo più fonti [NV, in conflitto]. Oggi: 5 $ di crediti/mese, circa 1.000 ricerche, carta richiesta [NV] | Non verificato sul sito ufficiale | Medio per trovare URL di reel. Non dà i metadati video |
| 7 | **SerpApi** | Risultati Google/Bing in JSON | Piano gratuito: 250 ricerche/mese, 50/ora [NV, snippet; sito ufficiale non aperto]. Piani a pagamento: circa 25 $/mese per 1.000 [NV] | Non verificato | Medio, con il limite dei 250 |
| 8 | **Google "key moments"** | Segmenti di video con timestamp | Vale solo per pagine del proprio sito, con dati strutturati `Clip` o `SeekToAction` [V doc Google] | Nessuna fonte dice se vale per TikTok o Instagram [NV] | Nullo per i nostri creator |
| 9 | **Archive-It / Archive Team** | Cattura TikTok con Brozzler; consiglio di usare `m.tiktok.com/v/<id>` [V wiki Archive Team] | Servizio a pagamento (Archive-It) [NV costo] | Vecchio | Nullo per l'app |

## Dettagli

### 1 e 2. Common Crawl

- **Frequenza:** i crawl sono mensili nel 2026 (`CC-MAIN-2026-04` a gennaio, `-08` a febbraio, `-12` in una pagina di statistiche). Non c'è un calendario pubblico verificato [NV].
- **Dimensione:** il crawl di gennaio 2026 conta circa 2,3 miliardi di pagine [V snippet].
- **Avvisi:** annunci di maggio e agosto 2026 riportano un errore: alcuni contenuti sono troncati [V snippet]. Questo conta: una didascalia troncata sarebbe un dato falso.
- **Robot:** CCBot rispetta robots.txt e la direttiva Crawl-delay [V FAQ Common Crawl, snippet]. Se instagram.com o tiktok.com vietano CCBot, quelle pagine non ci sono. Il robots.txt di tiktok.com contiene regole su ricerca e API, ma non sono state lette le regole sui video [NV].
- **Termini d'uso:** la pagina Terms of Use di Common Crawl non è stata letta [NV]. Dicono solo che le restrizioni sono minime e servono a evitare usi abusivi o illegali [V snippet FAQ].
- **Copertura di reel e TikTok:** nessuna fonte lo conferma. La ricerca su "instagram reel" in Common Crawl non ha dato risultati [NV]. Si può verificare solo con l'indice, cioè con la query di esempio sotto.
- **Range da un Worker:** le fonti dicono che un `fetch` con `Range` funziona [V]. Un post Cloudflare avverte che il 206 può arrivare compresso: si verifica prima di decomprimere [V snippet]. Non provato da Workers [NV]. Non sappiamo se l'origine di Common Crawl accetta il traffico dei Cloudflare Worker [NV].

### 3 e 4. Wayback Machine

- **Docs:** il README ufficiale del CDX server (GitHub `internetarchive/wayback`) è la fonte. Risposta gzip di default, JSON su richiesta, resumptionKey per grandi risultati [V snippet].
- **Availability API:** risponde con l'ultima cattura vicina, oppure `{"archived_snapshots":{}}` [V snippet].
- **Termini:** le condizioni d'uso di archive.org non sono state lette [NV]. Un blog di settembre 2026 dice che la Internet Archive ha aggiunto protezioni contro il traffico automatico massiccio [NV, secondario].

### 5 e 6 e 7. Ricerca web via API

- **Bing:** ritirata; non usare per nuovi progetti [V].
- **Brave e SerpApi** sono i più citati come sostituti. I prezzi variano da una fonte all'altra. Vanno riletti sulle pagine ufficiali prima di spendere [NV].

## Query di esempio (non eseguite)

```
# Common Crawl: CDX per profilo TikTok, un crawl (da verificare, host non raggiungibile)
https://index.commoncrawl.org/CC-MAIN-2026-12-index?url=tiktok.com/@squatuniversity/*&output=json

# Poi, per ogni riga: range sul record WARC
GET https://data.commoncrawl.org/<filename>
Range: bytes=<offset>-<offset+length-1>

# Wayback: tutte le catture di un video noto
https://web.archive.org/cdx/search/cdx?url=tiktok.com/@squatuniversity/video/*&output=json&filter=statuscode:200

# Wayback: un solo URL
https://archive.org/wayback/available?url=tiktok.com/@squatuniversity/video/<id>
```

Il formato CDX ha questi campi (da snippet) [V]: `urlkey`, `timestamp`, `url`, `mime`, `status`, `digest`, `length`, più `filename`, `offset`, `length` per Common Crawl [V].

## Novità e tendenze

- Common Crawl: crawl mensili con errori di troncamento annunciati ad agosto 2026 [V snippet].
- Bing Search API: ritirata nell'agosto 2025 [V].
- Brave: piano gratuito tolto a febbraio 2026 [NV].
- Strumenti di Common Crawl (ccdown, ccrawl-cli, NeMo Curator) leggono i record per range [V snippet]. Sono utili come riferimento di codice.

## Cosa consiglio

1. **Non metterlo nella pipeline ora.** Il valore è basso e non è stato verificato: non sappiamo se i reel o i TikTok di creator sono nell'indice, né quanto sono aggiornati.
2. **Se si vuole un test (costo zero, circa 20 minuti):** con `index.commoncrawl.org` abilitato in rete, eseguire la query CDX per due profili TikTok e un reel Instagram. Se restano zero righe, chiudere la strada. Se ci sono righe, leggere un record con Range e controllare se contiene la didascalia. Segnare il risultato in questo file.
3. **Wayback:** utile solo per un controllo puntuale di un video già noto, per esempio per recuperare una didascalia cancellata. Non come motore di ricerca.
4. **Ricerca di URL di reel:** Brave Search (piano a pagamento leggero) o SerpApi (250/mese gratis), dopo aver riletto i prezzi sulle pagine ufficiali. Non Bing.
5. **Rischio:** non usare archivi per copiare trascrizioni o didascalie complete nel repo. Le regole del progetto valgono anche qui.

## Domande aperte

- Common Crawl contiene pagine `instagram.com/reel/*` o `tiktok.com/@*/video/*`? Serve la query CDX.
- Il robots.txt di instagram.com e tiktok.com blocca CCBot sui video? Serve lettura diretta di `instagram.com/robots.txt` e `tiktok.com/robots.txt`.
- Costo reale di Requester Pays per record: [NV].
- Testo dei Terms of Use di Common Crawl e archive.org: [NV].

## Fonti

- Common Crawl, indice e CDXJ: https://commoncrawl.org/cdxj-index ; https://index.commoncrawl.org/ [snippet]
- Common Crawl, range da browser: https://commoncrawl.org/blog/you-can-now-build-directly-on-common-crawl-from-the-browser [snippet]
- Common Crawl FAQ e CCBot: https://commoncrawl.org/faq ; https://commoncrawl.org/ccbot [snippet]
- Common Crawl, annunci mensili 2026 (errori di troncamento): https://commoncrawl.org/blog/may-2026-crawl-archive-now-available ; https://commoncrawl.org/blog/august-2026-crawl-archive-now-available [snippet]
- Wayback CDX server README: https://github.com/internetarchive/wayback/blob/ARI-4010/wayback-cdx-server/README.md [snippet]
- Wayback API: https://archive.org/help/wayback_api.php [snippet]
- Libreria `wayback` (limiti di richiesta): https://wayback.readthedocs.io/en/latest/release-history.html [snippet, secondario]
- Bing Search API ritirata: https://learn.microsoft.com/en-us/lifecycle/announcements/bing-search-api-retirement ; https://www.theregister.com/2025/05/15/bing_search_apis_retired/ [snippet]
- Brave Search API, prezzi (fonti in conflitto): https://api-dashboard.search.brave.com/documentation/pricing [non aperta]; https://www.activepieces.com/blog/brave-search-api-pricing-plans-limits-cost-2026 [snippet]
- SerpApi, piano gratuito: https://serpapi.com/pricing [snippet, non aperta]
- Google, key moments e Clip: https://developers.google.com/search/docs/data-types/video [snippet]
- Cloudflare, origin range requests: https://blog.cloudflare.com/origin-range-requests/ [snippet]
- Archive Team, TikTok: https://wiki.archiveteam.org/index.php/TikTok [snippet]
- Esempio di range su WARC (gruppo Common Crawl): https://groups.google.com/g/common-crawl/c/7nVhY9D1qa0 [snippet]
- Host non raggiunti: index.commoncrawl.org (DNS), web.archive.org (bloccato).
