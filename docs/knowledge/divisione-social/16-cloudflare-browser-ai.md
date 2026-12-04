# 16 – Cloudflare Browser Rendering, Workers AI e servizi gratuiti per leggere Instagram/TikTok

Data: 2026-12-04 · Ondata 3 · Ricercatore: `ricercatore-social`

## Sintesi
- **Browser Rendering (ora chiamato Browser Run nella documentazione)** identifica le sue richieste con firma Web Bot Auth (header `Signature`, `Signature-input`, `Signature-agent`) e le classifica come "signed agent". Instagram e TikTok quindi possono riconoscerlo come agente Cloudflare: non è un browser che si nasconde. [V] per la documentazione sugli header.
- **Il limite gratuito di Browser Run (minuti browser al giorno, browser concorrenti, richieste REST al minuto) NON è stato confermato**: le pagine di limiti e prezzi della documentazione non si sono aperte. [NV]
- **Workers AI** ha 10.000 neuroni gratuiti al giorno; Whisper large-v3-turbo costa circa 46,63 neuroni per minuto di audio, quindi il gratuito copre circa 214 minuti di audio al giorno. [V] fonte pagina prezzi, ma le fonti non concordano sull'unità (vedi Dettagli).
- **Containers e Sandbox SDK**: la documentazione dice che Containers e Sandbox richiedono il piano Workers Paid (5 $ al mese). I materiali di marketing elencano una quota gratuita, ma è in conflitto. Per yt-dlp su Cloudflare serve quindi il piano a pagamento. [NV] sul gratuito.
- **Testimonianze di uso con Instagram/TikTok tramite Browser Rendering**: non trovate (ricerca web esaurita). [NV]
- **Verdetto provvisorio**: Cloudflare non è la strada gratuita per scaricare i video. Può servire per leggere pagine pubbliche e fare la trascrizione (Whisper), ma per i video di Instagram e TikTok resta il problema dei dati di accesso e dei blocchi anti-bot.

## Strumenti/fonti

| Servizio | Cosa fa per noi | Piano gratuito | Stato | Rilevanza |
|---|---|---|---|---|
| Browser Run / Browser Rendering (endpoint Quick Actions: markdown, screenshot, pdf, json, scrape, links, snapshot, crawl; CDP con Puppeteer/Playwright) | Apre una pagina come browser reale, restituisce testo, HTML o screenshot | Limiti non confermati [NV] | Funziona (documentato) | Media: pagine pubbliche sì, login Instagram/TikTok da verificare |
| Web Bot Auth / signed agents | Il sito sa che la richiesta viene da Cloudflare Browser Run | Incluso | [V] | Alta per capire il rischio di blocco |
| Workers AI (Whisper large-v3-turbo, LLM e modelli di visione) | Trascrive audio e analizza fotogrammi/testo | 10.000 neuroni/giorno | [V] | Alta per la trascrizione a costo zero |
| Containers | Esegue immagini Linux (yt-dlp) in microVM | Non disponibile secondo la documentazione (Paid) | [V] docs; marketing in conflitto | Alta, ma serve il piano a pagamento |
| Sandbox SDK | Sandbox per codice, costruito su Containers | Richiede Workers Paid | [V] | Come sopra |
| Cron Triggers (Workers Free) | Esecuzione pianificata | 5 trigger per account, 10 ms CPU, 15 min per invocazione | [V] | Già usato dalla app (cron ogni minuto) |
| Queues | Coda di lavoro | 1 milione di operazioni al mese | [V] | Utile per distribuire il lavoro |
| R2 (Standard) | Archiviazione file, es. fotogrammi o audio | 10 GB-mese, 1 M Class A, 10 M Class B, egress gratuito | [V] | Utile per i file temporanei |
| D1 | Database SQL | Limiti di lettura/scrittura non letti [NV] | [NV] | Bassa: la app usa già Durable Object SQLite |

## Dettagli

### 1. Browser Rendering / Browser Run
- **Endpoint REST** (Quick Actions, secondo la pagina della documentazione): `markdown`, `screenshot`, `pdf`, `snapshot`, `links`, `scrape`, `json`, `crawl`. Il nome `content` citato nella richiesta non compare nel testo letto. [V] per l'elenco reale, [NV] per `content`.
- **Binding Puppeteer/Playwright**: esistono, ma il dettaglio non è stato letto. [NV]
- **User-Agent**: personalizzabile per Quick Actions (parametro `userAgent`) e per CDP (configurazione del client). Non personalizzabile per l'endpoint `crawl`. Il valore di default è `CloudflareBrowserRenderingCrawler/1.0` per il crawl e una stringa Chrome per le altre modalità. [V]
- **Header automatici non rimovibili**: `Signature-agent`, `Signature`, `Signature-input`. Il sito di destinazione può verificarli con la directory `/.well-known/http-message-signatures-directory` del dominio Cloudflare. [V]
- **Cookie e proxy**: non confermati dalla documentazione letta. [NV] Per Instagram e TikTok la sessione loggata sarebbe necessaria per i contenuti non pubblici, e questo richiederebbe cookie. Da testare.
- **Come lo trattano Instagram/TikTok**: non trovato nessun dato specifico. Cloudflare dice che Browser Run è un "signed agent" e che un cliente con Bot Management vede bot score 1. Questo significa che i siti che bloccano i bot possono identificarlo, e che non è un modo per aggirare il blocco. [V] per la classificazione, [NV] per il comportamento reale di Meta e TikTok.
- **Rischio**: alto per gli account. Lo scraping di contenuti dietro login viola le condizioni dei servizi di Meta e TikTok. Va usato solo per pagine pubbliche o per il contenuto che l'utente stesso può vedere con un profilo dedicato, mai con l'account principale.

### 2. Workers AI
- **Piano Free**: 10.000 neuroni al giorno, reset alle 00:00 UTC. [V]
- **Piano Paid**: 0,011 $ per 1.000 neuroni oltre la quota. [V]
- **Whisper**: `@cf/openai/whisper` 41,14 neuroni per minuto di audio; `@cf/openai/whisper-large-v3-turbo` 46,63 neuroni per minuto. [V] Un'altra ricerca riporta una tariffa di 0,00051 $ al minuto per il modello turbo: le due unità non concordano, da verificare nel dashboard. [NV]
- **Visione (LLM con immagini)**: `@cf/meta/llama-3.2-11b-vision-instruct` costa 4.410 neuroni per milione di token in input e 61.493 in output. [V] Per un reel di 1 minuto con alcuni fotogrammi il costo è probabilmente sotto i 10 neuroni; da verificare con un test. [NV]
- **Alcuni modelli richiedono il piano Paid** (es. kimi, glm, deepseek v4). [V]
- **Limiti di richieste al minuto**: riconoscimento vocale 720/min; generazione di testo 300/min (20/min per modelli a pagamento). [V]
- **Dimensione massima file audio**: non trovata. [NV]

### 3. Containers e Sandbox SDK
- **Containers**: la pagina dei prezzi indica "N/A" per il piano Free su memoria, CPU e disco. Il consumo è incluso nei 5 $ al mese del piano Workers Paid. Tariffe: memoria 0,0000025 $/GiB-secondo, CPU 0,000020 $/vCPU-secondo, disco 0,00000007 $/GB-secondo; egress 1 TB incluso, poi 0,025 $/GB. [V] per la documentazione, ma le pagine plans/marketing riportano 25 GiB-ore e 375 vCPU-minuti gratuiti: conflitto. [NV]
- **Istanze in anteprima**: `lite` (1/16 vCPU, 256 MiB, 2 GB disco), `basic` (1/4 vCPU, 1 GiB, 4 GB disco). [V] anteprima, cambiabile.
- **IP di uscita**: la documentazione dice che ogni istanza è una microVM con rete propria. Un IP fisso non è stato trovato. Il controllo della rete in uscita (`enableInternet`) si fa nel codice. [V] per il controllo, [NV] per l'IP.
- **Sandbox SDK**: richiede Workers Paid. [V]
- **Conclusione per yt-dlp**: serve il piano Paid (5 $ al mese). È il costo minimo per eseguirlo su Cloudflare. Un'alternativa gratuita resta il computer dell'utente o un servizio già in uso (vedi dossier 02).

### 4. Altri servizi del piano gratuito
- **Workers Free**: 100.000 richieste al giorno, 50 subrequest per invocazione, 10 ms CPU, 128 MB di memoria, 5 cron trigger. [V] Cron di 15 minuti max.
- **Queues**: 1 milione di operazioni gratuite al mese; oltre circa 0,40 $ per milione (stima dall'esempio della pagina). [V] per il gratuito, [NV] per la tariffa.
- **R2 Standard**: 10 GB-mese, 1 M Class A, 10 M Class B, egress gratuito. Non vale per Infrequent Access. [V]
- **D1**: limiti non letti. [NV]

### 5. Rischio di ban e volume
- Browser Run: classificato come signed agent, quindi molto probabilmente bloccato o sfidato da Instagram/TikTok nei contenuti non pubblici. Nessuna testimonianza trovata. [NV]
- Volume: la quota gratuita di Browser Run non è nota, quindi non si può stimare il numero di video al mese. Per 300 video/mese la trascrizione Whisper a 46,63 neuroni/min richiede circa 300 × (1 min) × 46,63 ≈ 14.000 neuroni al mese, cioè circa 467 al giorno: sotto il limite gratuito di 10.000 al giorno. [V] calcolo sui dati citati, ipotesi di 1 minuto medio per video.

## Novità e tendenze
- Cloudflare ha rinominato Browser Rendering in Browser Run, e lo ha inserito tra i "signed agents" con Web Bot Auth. [V]
- Workers AI passa a prezzi "unit" nella documentazione, ma la pagina prezzi usa ancora i neuroni. Potrebbe cambiare. [NV]
- Containers e Sandbox sono in beta pubblica; la documentazione è in aggiornamento. [V]

## Cosa consiglio
1. Non usare Browser Run per scaricare i video di Instagram o TikTok. Ha un'identità riconoscibile e le sessioni loggate sono a rischio.
2. Usare Workers AI (Whisper) per la trascrizione dell'audio che l'app ottiene già da un altro canale (es. sottotitoli, oppure audio caricato dall'utente). Costo stimato sotto il gratuito.
3. Per yt-dlp su Cloudflare serve Workers Paid (5 $/mese) più Containers. Valutare dopo i test sotto.
4. Se si cerca un passo gratuito, restare sul computer dell'utente o su servizi già in uso, come documentato nel dossier 02.

## Test pratici (con un token Cloudflare, mai nel repo)
Sostituire `ACCOUNT_ID` e `TOKEN` con i valori dei segreti; non salvarli nel repo.
1. **Limiti Browser Run**: aprire il dashboard Browser Run e leggere "browser hours" e "concurrent browsers" del piano Free. Poi:
   `curl -s -X POST "https://api.cloudflare.com/client/v4/accounts/ACCOUNT_ID/browser-run/markdown" -H "Authorization: Bearer TOKEN" -H "Content-Type: application/json" -d '{"url":"https://example.com"}'`
   (verificare il percorso esatto nella pagina Quick Actions prima del test).
2. **User-Agent e firma**: stessa chiamata con `"userAgent":"TestAgent/1.0"` nel corpo, poi controllare che il sito di test riceva gli header `Signature-agent` e `Signature`.
3. **Pagina pubblica Instagram**: `https://www.instagram.com/<profilo_pubblico_di_test>/` con l'endpoint `markdown`. Annotare codice HTTP, testo ricevuto, eventuale pagina di login o "challenge". Non usare account dell'utente.
4. **Whisper**: caricare un audio di 60 secondi e chiamare `POST /accounts/ACCOUNT_ID/ai/run/@cf/openai/whisper-large-v3-turbo` con il file binario. Leggere il consumo di neuroni nel dashboard prima e dopo.
5. **Containers**: creare un Worker di prova e verificare se il piano Free accetta il deploy di un container; annotare l'errore se lo rifiuta.

## Fonti
- https://raw.githubusercontent.com/cloudflare/cloudflare-docs/production/src/content/docs/browser-run/reference/automatic-request-headers.mdx (header e User-Agent: letto via WebFetch, contenuto riassunto)
- https://raw.githubusercontent.com/cloudflare/cloudflare-docs/production/src/content/docs/workers-ai/platform/pricing.mdx (prezzi e neuroni Workers AI: letto via WebFetch)
- https://raw.githubusercontent.com/cloudflare/cloudflare-docs/production/src/content/docs/workers-ai/platform/limits.mdx (limiti richieste Workers AI: letto via WebFetch)
- https://raw.githubusercontent.com/cloudflare/cloudflare-docs/production/src/content/docs/workers/platform/limits.mdx (limiti Workers Free: letto via WebFetch)
- https://raw.githubusercontent.com/cloudflare/cloudflare-docs/production/src/content/docs/r2/pricing.mdx (R2: letto via WebFetch)
- https://raw.githubusercontent.com/cloudflare/cloudflare-docs/production/src/content/docs/queues/platform/pricing.mdx (Queues: letto via WebFetch)
- https://raw.githubusercontent.com/cloudflare/cloudflare-docs/production/src/content/docs/browser-run/index.mdx (endpoint Quick Actions: letto via WebFetch)
- https://raw.githubusercontent.com/cloudflare/cloudflare-docs/production/src/content/docs/sandbox/index.mdx (Sandbox e Containers: letto via WebFetch)
- https://developers.cloudflare.com/containers/pricing/ (prezzi Containers, da risultato di ricerca, non aperta)
- https://developers.cloudflare.com/workers-ai/platform/pricing/ (da risultato di ricerca)
- https://blog.cloudflare.com/signed-agents/ (signed agents, da risultato di ricerca)
- https://developers.cloudflare.com/bots/concepts/bot/signed-agents (da risultato di ricerca)
- https://radar.cloudflare.com/bots/directory/cloudflare-browser-rendering (da risultato di ricerca)

Non aperte (404 o DNS non risolto, in questa sessione): pagine limiti e prezzi di Browser Rendering/Run su GitHub e su developers.cloudflare.com. Ricerca web: solo 3 ricerche riuscite su 6 tentativi, poi il limite di ricerca del turno è stato raggiunto. Mancano le ricerche su limiti Browser Run gratuiti, testimonianze Instagram/TikTok e dimensione massima audio Whisper: da completare con un nuovo turno. Totale query in questo turno: circa 20 tra ricerche e pagine aperte, di cui molte 404.
