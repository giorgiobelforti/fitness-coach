# 45 – Attori Apify: confronto per Instagram e TikTok (2026-12-04)

Ricerca del 2026-12-04 (ricercatore-social). Tema: attori Apify (anche della community) per (a) reel IG di un profilo con URL video, (b) video TikTok di un profilo con download, (c) trascrizione/sottotitoli di reel e TikTok, (d) singolo post da URL.

Budget usato: 16 ricerche web, 1 tentativo di apertura di apify.com (non risolve: `getaddrinfo ENOTFOUND`). Non ritentato. Tutti i prezzi vengono da snippet di ricerca e da pagine di terzi. Nessun dato è stato letto dalla pagina prezzi ufficiale. Per questo quasi ogni riga è **[NV]** o **[V-snippet]**. Prima di spendere, ricontrollare ogni attore sulla sua pagina Apify.

## Sintesi
1. Per 300 risultati al mese il costo è basso con quasi tutti gli attori: sotto 1 $ al mese per IG e per TikTok metadati, circa 1-3 $ per i download TikTok più cari.
2. Il credito gratuito Apify (5 $/mese) basta per tutto il nostro uso (IG + download + trascrizione), se si scelgono gli attori giusti. Il credito non si riporta al mese dopo.
3. Il punto debole è il **link video firmato di Instagram**: scade in poche ore. Va scaricato o salvato subito nel key-value store del run.
4. Il TikTok di Clockworks è il più rischioso sul costo (pay-per-event, aumenti segnalati). Non usarlo come principale senza un tetto di spesa.
5. Per le trascrizioni TikTok esistono attori che leggono i sottotitoli del video senza AI (mu0i, fetchrail, crawlerbros). Per i reel IG non ho trovato un attore di trascrizione con prezzo verificato: resta da fare.

## Strumenti e prezzi (ordinati per costo per 1000 risultati)

Costo mensile = 300 risultati × prezzo/1000. [V-snippet] = visto in uno snippet di listing. [NV] = non verificato.

| Attore (ID Apify) | Uso | Prezzo per 1000 | Costo per 300/mese | Download video | Stato e problemi | Esito |
|---|---|---|---|---|---|---|
| esdrasdw/tiktok-scraper | b, metadati | da 0,04 $ (free 0,05 $) [NV] | ~0,01 $ | NV | Commenti extra 0,025 $/1000 [NV] | Economico, da testare |
| igolaizola/tiktok-scraper | b, metadati | da 0,18 $ [NV] | ~0,05 $ | NV | Listing "$0.2 per 1000" [NV] | Economico, da testare |
| dami_studio/instagram-post-scraper | d | 0,18 $ "No Login" [NV] | ~0,05 $ | n/a | Solo snippet | Da testare per (d) |
| insta_scrapper/instagram-reels-scraper | a | 0,49 $ [NV] | ~0,15 $ | Dichiara URL video [NV] | Listing di autopromozione ("il più economico") | Riserva IG economica |
| apidojo/instagram-scraper | a, d | 0,50 $ (0,47 $ da piano Gold) [V-snippet] | ~0,15 $ | Output con link [NV] | Accetta URL di post e reel: 1 URL = 1 item (~0,0005 $). Su piano Free gira in **Demo** (5 run/mese, 10 item per run) | Ottimo per (d); per (a) serve piano a pagamento |
| apidojo/tiktok-scraper | b, metadati | 0,30 $ per 1000 post [V-snippet] | ~0,09 $ | NV | Issues aperte su errori API | Metadati economici |
| apidojo/tiktok-profile-scraper | b, profilo | 0,30 $ per 1000 post [V-snippet] | ~0,09 $ | No | Lista profili | Per la lista creator |
| mscraper/tiktok-scraper | b, metadati | da 0,25 $ [NV] | ~0,08 $ | NV | Addebiti per retry e lookup profili | Da testare |
| dami_studio/tiktok-scraper | b, metadati | 0,25 $ (pay per event) [NV] | ~0,08 $ | NV | Solo listing | Da testare |
| zaver.api/instagram-reel-scraper | a | 0,99 $ [NV] | ~0,30 $ | **Sì**: `video_url` MP4 diretto (dichiarato) [NV] | Solo listing | Riserva IG con video diretto |
| lurkapi/tiktok-video-downloader | b, download | **1,00 $ per download riuscito** [NV] | ~0,30 $ | **Sì**, senza filigrana (dichiarato) | Una pagina dice "0,001 $ al secondo di video": billing non chiaro | Candidato principale per TikTok con download |
| fetchrail/tiktok-transcript | c | da 0,80 $ [NV] | ~0,24 $ | No (testo, SRT, VTT) | MCP dichiarato per agenti | Economico per trascrizione |
| panix/tiktok-scraper | b, c | da 0,80 $ per video [NV] | ~0,24 $ | NV | Paga solo le righe consegnate | Da testare |
| maximedupre/tiktok-transcript-scraper | c | 0,0009 $ per trascrizione [NV] | ~0,27 $ | No | Pay per event | Economico, NV |
| **apify/instagram-reel-scraper** (ufficiale) | a | **2,30 $** [V-snippet, confermato da una listing]. Altre pagine dicono "da 1,00 $" o "da 1,30 $" [conflitto] | **~0,69 $** | **Sì**: `videoUrl` firmato | Issue ufficiali su scadenza di `videoUrl` (titoli "videourl-expire"). Non c'è risposta chiara | Principale per IG (ufficiale) |
| reapx/instagram-reel-scraper | a | 1,99 $ (free) [NV] | ~0,60 $ | NV | Solo listing | Non prioritario |
| social-fetch/instagram-post-scraper | d | 1,98 $ [NV] | ~0,59 $ | No | Fattura anche i "not_found" | Non prioritario per (d) |
| apify/instagram-post-scraper (ufficiale) | d | da 1,00 $ [NV] | ~0,30 $ | No | Issue "got very little result" | Per (d) è un'alternativa |
| scraptik/tiktok-api (ScrapTik) | b | **2,00 $ per 1000 richieste** (prezzo fisso per richiesta, non per risultato) [V-snippet] | ~0,60 $ se 300 richieste | NV | Richieste live che a volte falliscono: il fix è riprovare | Utile per profili grandi |
| nifty.codes/tiktok-videos-scraper | b | 2,00 $ [NV] | ~0,60 $ | NV | Solo listing | Da testare |
| scrape-creators/best-tiktok-scraper | b | 1,88 $ [NV] | ~0,56 $ | NV | Il vendor è ScrapeCreators (già nel dossier) | Riserva |
| **mu0i/tiktok-transcripts** | c | **da 1,80 $** (prezzo piano free) [V-snippet] | ~0,54 $ | No | Solo sottotitoli del video (niente AI). Output: testo, segmenti, VTT, SRT. Sconti per piano | Principale per trascrizione TikTok |
| clockworks/tiktok-transcript-extractor | c | da 1,70 $ per 1000 video [NV] | ~0,51 $ | No | Sottotitoli + Whisper per i video senza sottotitoli | Riserva |
| lofomachines/tiktok-transcription-ai | c | 1,50 $ per 1000 video [NV] | ~0,45 $ | No | Solo titolo del listing | Da testare |
| tubetext/tiktok-transcript | c | da 2,20 $ per 1000 [NV] | ~0,66 $ | No | Sottotitoli, poi Whisper come fallback | Fallback per video senza sottotitoli |
| memo23/tiktok-video-downloader | b, download | 2,00 $ per 1000 post + piccolo extra per il file [NV] | ~0,60 $+ | **Sì** | Errori per post privati/cancellati (1 item di errore) | Riserva download |
| novi/fast-tiktok-scraper | b | 3,00 $ per 1000 video [NV] | ~0,90 $ | NV | Listing "pay per video" | Riserva |
| clockworks/tiktok-video-scraper | b | **Conflitto**: 3,00 $ oppure 10,00 $ per 1000 video [NV] | 0,90–3,00 $ | Sì (dichiarato) | Il prezzo cambia tra pagina e tutorial | Da verificare sulla pagina |
| clockworks/free-tiktok-scraper | b | "Pay 4,00 $ per 1000" [NV, pagina attore]; un commento dice "da 2,00 $" | ~0,60–1,20 $ | NV | Listing di terzi: 40.001 utenti, 4,70/5 (57 recensioni); la stessa fonte è incoerente (2,0 stelle nel testo). Issue "scraper failing" | Da testare, dati incerti |
| clockworks/tiktok-scraper | b, c | **Pay-per-event**: 0,006 $ per risultato (free), 0,0035 $ (Gold), più 0,001 $ per download [NV] | ~2,10 $ (free) | Sì, con extra 0,001 $ per file [NV] | Issue chiuse su aumenti "40x" e "1900–7900%" (segnalazioni utenti, non ufficiali). 142.750 utenti, 4,69/5 (227 recensioni) [terze, NV] | **Rischio costo**: solo con tetto di spesa |
| seemuapps/tiktok-video-scraper | b | 7,00 $ per 1000 [NV] | ~2,10 $ | Sì (link diretti dichiarati) | Solo listing | Costoso |
| wilcode/fast-tiktok-downloader | b, download | 5,00 $ per 1000 [NV] | ~1,50 $ | Sì (senza filigrana) | Solo listing | Costoso |
| dltik/tiktok-video-downloader | b, download | 0,005 $ per video + 0,02 $ per MP4 salvato (≈25 $/1000 con file) [NV] | ~7,50 $ | Sì | Solo listing | Troppo costoso per 300/mese |
| truefetch/tiktok-video-downloader | b, download | 0,05 $ metadati, 0,25 $ download [NV] | ~75 $ con download | Sì | Solo listing | Scartato |

Nota sul costo per IG reel (a): il prezzo ufficiale (2,30 $) è il più alto del gruppo principale. I prezzi di 1,00 $ e 1,30 $ trovati altrove possono essere vecchi o riferiti a un piano diverso. [conflitto da verificare].

## Dettagli

### (a) Reel Instagram di un profilo con URL video
- **apify/instagram-reel-scraper** (ufficiale): input `username`, `resultsLimit`. Output con `videoUrl`, `caption`, `timestamp`, `videoPlayCount`, `ownerUsername` (già in uso nel progetto). Il file è firmato e scade: le issue ufficiali lo confermano. Scaricare subito o salvare nel key-value store.
- **zaver.api/instagram-reel-scraper** (0,99 $): dichiara `video_url` come MP4 diretto. Riserva economica, da testare.
- **insta_scrapper/instagram-reels-scraper** (0,49 $): autodichiarato "il più economico". Da verificare su un run di 20 reel.

### (b) Video TikTok di un profilo con download
- **lurkapi/tiktok-video-downloader** (1,00 $ per download): il prezzo più basso dichiarato per il download vero, senza filigrana. Il billing è incerto (per download o per secondo). Test: 20 video, controllare il costo reale.
- **Clockworks tiktok-scraper** (`shouldDownloadVideos`): è quello già noto nel dossier, ma il costo pay-per-event può salire molto. Se si usa, impostare un tetto (`maxTotalChargeUsd`).
- **ScrapTik** (`scraptik/tiktok-api`): 2 $ per 1000 richieste, indipendente dal numero di risultati. Utile per profili grandi. Il download non è chiaro: NV.

### (c) Trascrizione e sottotitoli
- **TikTok, solo sottotitoli del video**: mu0i/tiktok-transcripts (da 1,80 $ per 1000, piano free, niente AI, output VTT/SRT). Alternative: fetchrail (0,80 $), crawlerbros (prezzo NV).
- **TikTok, con Whisper per i video senza sottotitoli**: tubetext (2,20 $), clockworks/tiktok-transcript-extractor (1,70 $).
- **Reel Instagram**: nessun attore di trascrizione con prezzo verificato trovato in questa ricerca. [NV, da fare].

### (d) Singolo post da URL
- **apidojo/instagram-scraper**: accetta `/p/{code}/` e `/reel/{code}/`. Un URL = 1 item (~0,0005 $ al prezzo free). Duplicati non fatturati. Su piano Free: Demo (5 run/mese, 10 item per run).
- **dami_studio/instagram-post-scraper** (0,18 $ per 1000, "No Login"): economico, solo snippet. [NV]
- **apify/instagram-post-scraper** (ufficiale, da 1,00 $): alternativa ufficiale. [NV]

## Credito gratuito Apify (5 $/mese)
- Fonti concordi (terze, due o più) dicono: 5 $ di uso al mese, senza carta, ricorrente ogni ciclo, non riportato. A credito finito l'accesso si blocca fino al ciclo successivo. [V da più snippet; pagina ufficiale non letta]
- Limite di concorrenza in conflitto: 5 (pagina prezzi) o 25 (docs). [NV]
- Piano Starter: 19 $ o 29 $ secondo la fonte. [NV]

**Stima copertura con 5 $ al mese** (prezzo per 1000 → item coperti):
- IG reel ufficiale (2,30 $/1000): ~2.170 reel al mese.
- IG reel zaver.api (0,99 $/1000): ~5.050 reel.
- TikTok download lurkapi (1,00 $/1000): ~5.000 video.
- TikTok trascrizione mu0i (1,80 $/1000): ~2.780 trascrizioni.
- TikTok Clockworks pay-per-event (~7 $/1000 con download, NV): ~700 video.

Per 300 video al mese, IG ufficiale + download lurkapi + trascrizione mu0i = circa 0,69 + 0,30 + 0,54 = **1,53 $/mese**. Dentro il credito gratuito, con margine.

## Novità e tendenze
- Gli attori TikTok passano sempre più a pay-per-event (Clockworks). Questo rende il costo meno prevedibile. Segnalazioni di utenti di forti aumenti: NV come dato ufficiale.
- Molti attori dichiarano "senza filigrana" e "URL diretto MP4". Non ho trovato test indipendenti.
- Gli attori IG hanno scadenza dei link: il problema è reale, non solo teorico.

## Cosa consiglio
**Instagram reel (a)**
- **Principale**: `apify/instagram-reel-scraper` (ufficiale, ~0,69 $/mese per 300). Costo più alto ma affidabile e mantenuto. Salvare il file subito dopo il run.
- **Riserva**: `zaver.api/instagram-reel-scraper` (0,99 $, dichiara MP4 diretto). Oppure `apidojo/instagram-scraper` (0,50 $) se si passa a piano a pagamento.

**TikTok video con download (b)**
- **Principale**: `lurkapi/tiktok-video-downloader` (1,00 $ per download, ~0,30 $/mese). Test di 20 video prima dell'uso.
- **Riserva**: `clockworks/tiktok-scraper` solo con `maxTotalChargeUsd` impostato e controllo dei costi. Evitare di usarlo senza tetto.

**Trascrizione (c)**
- **TikTok principale**: `mu0i/tiktok-transcripts` (sottotitoli del video, niente AI, ~0,54 $/mese).
- **TikTok riserva (Whisper)**: `clockworks/tiktok-transcript-extractor` (1,70 $) o `tubetext/tiktok-transcript` (2,20 $).
- **IG trascrizione**: da cercare (NV).

**Singolo post (d)**: `apidojo/instagram-scraper` (1 URL = 1 item). Per il piano free, usare la Demo per prova.

Prima di tutto: un test di 20 risultati per ciascun attore, con un tetto di spesa per run. Poi aggiornare questo file con i prezzi letti dalla pagina Apify.

## Fonti (URL)
Snippet di ricerca e pagine di terzi, 2026-12-04. Nessuna pagina apify.com letta direttamente.
- Apify Instagram Reel Scraper (issues, prezzo): https://apify.com/apify/instagram-reel-scraper/issues/open , https://apify.com/apify/instagram-reel-scraper/pricing (listing, snippet)
- Issue scadenza videoUrl: https://apify.com/apify/instagram-reel-scraper/issues/videourl-expire-time-1Y3jrSQQiDdSPij5k , https://apify.com/apify/instagram-reel-scraper/issues/videourl-expire-very-60KhKzvoKckb829xj
- Reel di terze parti: https://apify.com/insta_scrapper/instagram-reels-scraper.md , https://apify.com/zaver.api/instagram-reel-scraper , https://apify.com/reapx/instagram-reel-scraper
- apidojo Instagram Scraper: https://apify.com/apidojo/instagram-scraper/pricing , https://apify.com/apidojo/instagram-scraper
- Post IG: https://apify.com/dami_studio/instagram-post-scraper , https://apify.com/social-fetch/instagram-post-scraper
- TikTok download: https://apify.com/lurkapi/tiktok-video-downloader/pricing , https://apify.com/memo23/tiktok-video-downloader , https://apify.com/dltik/tiktok-video-downloader , https://apify.com/wilcode/fast-tiktok-downloader-without-watermark/api/cli
- TikTok metadati: https://apify.com/esdrasdw/tiktok-scraper , https://apify.com/igolaizola/tiktok-scraper , https://apify.com/mscraper/tiktok-scraper , https://apify.com/dami_studio/tiktok-scraper , https://apify.com/panix/tiktok-scraper , https://apify.com/apidojo/tiktok-scraper/issues/scraper-request-ui3ym3bBg7WZmzs9T , https://apify.com/nifty.codes/tiktok-videos-scraper/pricing , https://apify.com/seemuapps/tiktok-video-scraper/pricing , https://apify.com/novi/fast-tiktok-scraper/pricing , https://apify.com/scrape-creators/best-tiktok-scraper/pricing
- Clockworks TikTok: https://apify.com/clockworks/tiktok-scraper/pricing , https://apify.com/clockworks/tiktok-scraper/issues/unsustainable-price-bnhNrBZ9RVGFmTAuq , https://apify.com/clockworks/tiktok-scraper/issues/pricing-structure-GgJ2G0RqYUCNMHEpp , https://apify.com/clockworks/free-tiktok-scraper/api/endpoints , https://apify.com/clockworks/tiktok-video-scraper/pricing
- ScrapTik: https://apify.com/scraptik/tiktok-api/pricing , https://apify.com/scraptik/tiktok-api
- Trascrizione TikTok: https://apify.com/mu0i/tiktok-transcripts.md , https://apify.com/fetchrail/tiktok-transcript , https://apify.com/crawlerbros/tiktok-transcript-scraper/pricing , https://apify.com/tubetext/tiktok-transcript , https://apify.com/clockworks/tiktok-transcript-extractor/pricing , https://apify.com/lofomachines/tiktok-transcription-ai , https://apify.com/maximedupre/tiktok-transcript-scraper
- Piano free Apify: https://use-apify.com/docs/what-is-apify/apify-free-plan , https://apify.com/pricing.md , https://www.capterra.com/p/150854/Apify/pricing/ (terza)
- Confronto terzi: https://apify.com/igolaizola/tiktok-scraper (snippet "$0.2 per 1000")
