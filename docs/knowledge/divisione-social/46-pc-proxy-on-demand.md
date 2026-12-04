# PC di casa come esecutore su richiesta del Worker (2026-12-04)

Tema: invece di un job a orari sul PC Windows, il Worker chiede un video quando serve. Due strade: **push** (il Worker chiama il PC tramite Cloudflare Tunnel) e **pull** (il PC chiede al Worker se c'è lavoro ogni N minuti). Ricerca fatta il 2026-12-04 con 16 ricerche web e 2 pagine lette. Le pagine `developers.cloudflare.com` **non si sono risolte** da questo ambiente (errore DNS): tutto ciò che riguarda Cloudflare viene da snippet di ricerca, quindi è [NV] sulla formulazione esatta.

Legenda: [V] = verificato con lettura diretta di una pagina primaria; [NV] = non verificato o solo da snippet.

## Sintesi
1. **Consiglio la strada pull.** Il PC fa solo connessioni in uscita (HTTPS verso il Worker). Niente porte aperte, niente tunnel, niente dominio, niente Cloudflare Access da configurare. Costo: 0 €. Latenza: il video arriva entro il prossimo giro di polling (es. 5 minuti) [ragionamento, non misurato].
2. **Il push è vero "on demand" ma richiede un dominio.** Un Tunnel con hostname pubblico vuole un dominio con DNS su Cloudflare [snippet, NV sul costo del dominio]. Il Quick Tunnel (`trycloudflare`) non lo richiede, ma cambia URL a ogni riavvio, è solo per test, non supporta SSE e non è adatto a un servizio Windows [snippet Cloudflare, NV].
3. **cloudflared come servizio Windows** esiste per il Tunnel con token (`cloudflared.exe service install <TOKEN>`) [snippet Cloudflare, NV]. Il Quick Tunnel no.
4. **Un server tipo cobalt espone un'API con chiave** (`Authorization: Api-Key`) e risponde con `tunnel`/`redirect`/`error` [V, docs/api.md su GitHub]. Va protetto: senza chiave chiunque lo userebbe come downloader gratis a casa tua.
5. **Su IP domestico:** per TikTok nel 2026 ci sono molte segnalazioni di 403 con yt-dlp anche da IP normali; la mitigazione è `--impersonate chrome` + aggiornare yt-dlp [snippet GitHub/blog, NV]. Per Instagram non ho trovato nulla di affidabile sul 429 da IP residenziale [NV]. Volume basso = rischio basso (ipotesi, non verificata).
6. **Il fallback quando il PC è spento è Apify** (prezzi da listing della community, molto variabili: da circa 0,001 $ a oltre 3 $ ogni 1.000 risultati) [NV, verificare nel Cost tab dell'attore].

## Confronto push vs pull

| Criterio | PUSH (Worker → PC via Tunnel) | PULL (PC → Worker ogni N minuti) |
|---|---|---|
| Porte aperte sul PC | No (il tunnel è in uscita) [snippet, NV] | No |
| Serve dominio | Sì per hostname stabile; Quick Tunnel no ma è solo test [NV] | No: usa l'URL del Worker già esistente |
| Servizio Windows | `cloudflared service install` con token [NV] | Task Pianificato con lo script PowerShell già previsto |
| Protezione | Cloudflare Access con service token (header `CF-Access-Client-Id` / `CF-Access-Client-Secret`) + chiave API del server [snippet, NV sulla policy esatta] | Segreto condiviso (`INGEST_SECRET`, variabile d'ambiente, già nel piano) |
| Latenza | Secondi | Fino a N minuti (5 min = ok per un coach) |
| Carico del PC | Sempre in ascolto (cloudflared leggero; misura reale da fare, [NV]) | Un controllo ogni N minuti: trascurabile |
| Complessità | Alta: tunnel, dominio, Access, server Docker, aggiornamenti | Bassa: un ciclo PowerShell + una coda nel Worker |
| Rischio principale | Se esposto male, diventa un downloader aperto (abuso) | Ritardo; job bloccati se il PC muore a metà (serve timeout) |

**Verdetto:** pull. Il push conviene solo se serve una risposta in pochi secondi, cosa che un coach non richiede.

## Ricetta consigliata (pull)
1. **Worker:** nuova tabella/coda nel Durable Object `CoachDO` (la stessa usata per i job): `POST /queue` (il coach mette un URL), `GET /queue/next` (il PC prende un job e riceve un *lease* di 10 minuti), `POST /queue/:id/file` (upload mp4, come già previsto con `/ingest-file`), `POST /queue/:id/fail`. Se il lease scade, il job torna in coda; dopo 2 ore senza successo, il Worker lo passa ad Apify (fallback). [progetto, non verificato]
2. **PC:** `scarica.ps1` (già previsto in `28-windows-piano-b.md`, passo 4) cambia solo la sorgente: invece di leggere `links.txt` chiede `GET /queue/next` con `X-Ingest-Secret`, scarica con `yt-dlp --impersonate chrome`, carica il file, chiama `/complete`.
3. **Pianificazione:** Task Pianificato ogni 5 minuti (o ogni 15 per risparmiare), con "Riattiva il computer" solo se serve davvero. Il PC non deve essere sveglio di notte: se è spento, il Worker usa Apify.
4. **Limiti di sicurezza nello script:** solo domini in allowlist (`tiktok.com`, `instagram.com`, `youtube.com`, `youtu.be`), durata massima e `--max-filesize 30M` (già nel piano), nessun URL che non viene dalla coda del Worker.
5. **Chiave:** `INGEST_SECRET` diversa dal token dell'app. Ruotarla con `setx`. Nessun valore nel repo (repo pubblico).

## Ricetta alternativa (push, solo se serve)
1. Dominio con DNS su Cloudflare (costo: non verificato [NV]).
2. Server: **cobalt** in Docker (`ghcr.io/imputnet/cobalt`, porta 9000 nella guida di terzi; tag da controllare) con API key impostata, legato a `127.0.0.1`.
3. `cloudflared` con tunnel nominato, `cloudflared.exe service install <TOKEN>`, hostname `download.<dominio>` → `http://localhost:9000`.
4. Cloudflare Access: applicazione per `download.<dominio>` con policy **Service Auth** per un service token dedicato (non "Allow" [snippet, NV]).
5. Il Worker chiama `POST https://download.<dominio>/` con `Authorization: Api-Key ...` e gli header del service token, poi scarica il risultato `tunnel`.

## Esempi esistenti (solo quanto visto nei risultati)
- **cobalt** (imputnet): API documentata nel repo, `GET /tunnel` restituisce 429 oltre il limite [V]. Supporta chiavi API e Turnstile per le istanze pubbliche [V nel doc]. Il progetto avvisa che l'istanza ufficiale non è per altri progetti [V]. Che supporti Instagram: [NV].
- **nbr23/youtube-dl-server**: web e REST su Starlette, yt-dlp o youtube-dl, immagini Docker [snippet, NV sullo stato attuale].
- **difyz9/yt-dlp-api** (FastAPI, porta 8000, aggiornamento settimanale di yt-dlp) [snippet, NV]. **thedrhax/yt-dlp-api** e **vasysik/yt-dlp-host**: esistono, poco verificati.
- **ytdl-sub** (jmbannon): non è un server on demand. Gestisce *iscrizioni* in YAML e le scarica a intervalli; ultima release nei risultati 2026.07.17 [snippet, NV]. Utile per archivi periodici, non per il nostro caso.
- **MeTube** (alexta69, `ghcr.io/alexta69/metube`): interfaccia web per yt-dlp, immagine aggiornata a ogni release stabile di yt-dlp [snippet]. È pensato per l'uso a mano, non come API per un Worker: poco adatto.
- **Coda pull:** lo schema "il worker chiede il lavoro in uscita" è usato da AWS Deadline Cloud e da jobd (broker FastAPI + SQLite) [snippet, NV sui dettagli].

## Consumo del PC
- cloudflared da solo: nessuna cifra verificata [NV]. Misurare con Gestione attività per 24 ore senza traffico.
- yt-dlp per un mp4: dipende dalla rete e dalla dimensione (limite 30 MB nel piano).
- Pull ogni 5 minuti: una chiamata HTTPS, trascurabile.
- Elettricità: non misurata [NV].

## Costi
| Voce | Costo | Stato |
|---|---|---|
| Cloudflare Tunnel (uso base) | 0 € [snippet] | [NV] |
| Cloudflare Zero Trust (Access) | 0 € fino a 50 utenti [snippet, NV] | [NV] |
| Tunnel: 1.000 gratuiti per account, poi 4,50 $/mese per tunnel [snippet] | 0 € per noi | [NV] |
| Dominio | Non verificato. Da considerare un costo annuo basso | [NV] |
| Apify (fallback) | Variabile, centesimi per 1.000 risultati o più, con credito gratuito da 5 $ mensile [snippet, NV] | [NV] |
| Il PC | 0 € (già in casa) | — |

**Da annotare in `docs/knowledge/costi.md` solo se si sceglie il push (dominio). Con il pull: nessuna voce nuova oltre al fallback Apify.**

## Rischi
1. **Termini Cloudflare sul video:** la guida video di Cloudflare dice che i video non ospitati su un suo servizio (Stream, R2, Images) non sono previsti sulla CDN; per il piano free Cloudflare può limitare o reindirizzare il traffico e scrivere un'email [snippet, NV sulla formulazione]. Il Tunnel passa dal proxy Cloudflare, quindi il push ha questo rischio. Anche il pull lo ha se l'mp4 passa dal Worker: il file è pochi MB, non uno streaming. Da ricontrollare sulle pagine ufficiali quando la rete le consentirà.
2. **Esposizione:** un server di download senza chiave è un proxy aperto. Mitigazione: chiave API, Access, allowlist domini.
3. **Blocco IP di casa:** basso a basso volume [ipotesi]. Se appare "Please wait" o 429: fermare il PC per ore, non cambiare IP a caso.
4. **403 TikTok:** è il problema più probabile [snippet, NV]. Aggiornare yt-dlp (`-U`, o il canale nightly/master con `--update-to`) e cambiare target di impersonation da `--list-impersonate-targets`.
5. **Sveglia Windows:** già segnalata nel dossier 28 [V, community].
6. **Legale e account:** nessun login, nessun cookie, nessun account principale (regola del progetto). Uso personale, non parere legale.
7. **Dipendenza dal PC:** se è spento, la coda aspetta: serve il fallback Apify con timeout, altrimenti i video non arrivano mai.

## Cosa consiglio
1. Partire con **pull**: coda nel Worker + `scarica.ps1` che chiede il lavoro ogni 5–15 minuti. Nessun dominio.
2. Tenere **yt-dlp.exe** con `--impersonate chrome` (come nel dossier 28), con aggiornamento settimanale.
3. Aggiungere il **fallback Apify** nel Worker, attivato dopo un timeout della coda.
4. Il **push con cobalt** solo se in futuro serve una risposta in secondi: a quel punto comprare il dominio e seguire la ricetta alternativa.
5. Misurare su PC reale: consumo, tempo medio di un mp4, 403 o 429 per una settimana, prima di decidere.

## Cosa non ho potuto verificare
- Pagine ufficiali Cloudflare (Tunnel, Access, service token, policy video): non risolte da questo ambiente. Tutto ciò che viene da Cloudflare è da snippet [NV].
- Costo del dominio: non cercato.
- Policy Access esatta per collegare un service token a un hostname Tunnel: non trovata [NV].
- Supporto Instagram in cobalt: non verificato.
- Consumo reale di cloudflared su Windows: non trovato.
- Nessun dato su 429 di Instagram da IP residenziale: non trovato in questa passata.

## Fonti
- yt-dlp, README (letto con WebFetch): https://github.com/yt-dlp/yt-dlp
- cobalt, docs/api.md (letto con WebFetch): https://github.com/imputnet/cobalt/blob/main/docs/api.md
- cloudflared, pagina GitHub (letta con WebFetch, solo informazioni generali): https://github.com/cloudflare/cloudflared
- Cloudflare Quick Tunnels (snippet; pagina ufficiale non risolta): https://developers.cloudflare.com/cloudflare-one/networks/connectors/cloudflare-tunnel/do-more-with-tunnels/trycloudflare/
- Cloudflare, servizio Windows (snippet; non letto): https://developers.cloudflare.com/tunnel/advanced/local-management/as-a-service/windows/
- Cloudflare, service token (snippet): https://developers.cloudflare.com/cloudflare-one/access-controls/service-credentials/service-tokens/
- Cloudflare, video e CDN (snippet): https://developers.cloudflare.com/fundamentals/reference/policies-compliances/delivering-videos-with-cloudflare/
- Cloudflare, blog termini (snippet): https://blog.cloudflare.com/updated-tos/
- Cloudflare, limiti account Zero Trust (snippet): https://developers.cloudflare.com/cloudflare-one/account-limits/
- yt-dlp-server e varianti (snippet): https://github.com/nbr23/youtube-dl-server ; https://hub.docker.com/r/difyz9/yt-dlp-api
- ytdl-sub (snippet): https://github.com/jmbannon/ytdl-sub
- MeTube (snippet): https://github.com/alexta69/metube
- Apify, attori Instagram (listing community, prezzi variabili): https://apify.com/khadinakbar/instagram-reels-scraper
- Coda pull, AWS Deadline Cloud (snippet): https://docs.aws.amazon.com/deadline-cloud/latest/developerguide/cmf-network.md
- Segnalazioni 403 TikTok (snippet): https://github.com/yt-dlp/yt-dlp/issues/15782 ; https://github.com/yt-dlp/yt-dlp/issues/17395
