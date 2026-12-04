# 36 – Export dei dati personali come canale di raccolta (GDPR art. 20)

Aggiornato il **2026-12-04**. Ricercatore: Divisione Social. Budget usato: 9 ricerche web, 3 pagine aperte. Legenda: [V] = verificato su fonte primaria (codice o documentazione letta); [NV] = non verificato.

> **Limite della sessione.** Non sono raggiungibili dalla rete di ricerca: `help.instagram.com`, `support.tiktok.com`, `developers.tiktok.com`, `support.google.com` (errore DNS, `ENOTFOUND`). Menu, nomi dei file e tempi delle pagine ufficiali sono quindi presi da guide di terzi e restano [NV]. Per chiuderli serve aggiungere questi host alla rete dell'ambiente.

---

## Sintesi

1. Instagram e TikTok permettono a ogni utente di scaricare i **propri dati in JSON**. Dentro ci sono i post salvati (Instagram) e i preferiti e i Mi piace (TikTok), **solo come link e data**, non come video. [V per Instagram: nomi dei file letti dal codice di un parser; NV per il resto].
2. Il flusso è **manuale**: l'utente richiede l'export, lo scarica e lo carica nel coach. Nessuna piattaforma offre un export programmato. Programmarlo con uno script significherebbe automatizzare l'account: **da escludere**.
3. Il tempo di attesa va da minuti a qualche giorno (fonti discordanti). Il canale è quindi un **recupero settimanale**, non un sistema in tempo reale. In tempo reale resta la condivisione dal telefono.
4. Costo: **0 €**. Rischio per i termini: basso, perché si tratta di un'azione manuale dell'utente sul proprio account, prevista dalla piattaforma.
5. TikTok Data Portability API: approvazione lunga (3–4 settimane dichiarate), solo per utenti dello Spazio economico europeo, uso personale **non verificato**. Per ora **non** la consiglio.

---

## Strumenti e fonti (tabella)

| # | Strada | Cosa contiene | Formato | Tempi | Costo | Automatizzabile? | Stato della verifica | Rilevanza per noi |
|---|---|---|---|---|---|---|---|---|
| 1 | **Instagram**: Accounts Center → Informazioni e autorizzazioni → esporta. Scegliere solo **Salvati**, JSON, periodo "tutto" | Post salvati (link, autore, data) in `saved_posts.json`; raccolte con nome in `saved_collections.json` | JSON, in ZIP o cartella | Da minuti a 48 h; una guida dice fino a 30 giorni [NV] | 0 € | **No**: nessuna programmazione nativa; si richiede a mano | File: [V dal parser PR #26]. Menu e tempi: [NV] | **Alta**: le raccolte permettono di isolare la raccolta "Coach" |
| 2 | **TikTok**: Impostazioni → Account → Scarica i tuoi dati → JSON. Scegliere **Tutti i dati** (una selezione personalizzata può perdere i preferiti) | Sezione "Favorite Videos" con link e data di ogni video salvato; anche Mi piace, cronologia e condivisioni | JSON | Da minuti a qualche giorno; link valido circa 4 giorni [NV] | 0 € | **No**, come sopra | Menu e nome della sezione: [NV]. Nome esatto delle chiavi JSON: non verificato | **Media-alta** |
| 3 | **Google Takeout (YouTube)**: playlist create dall'utente | Un CSV per playlist, con ID video e data di aggiunta; titoli: [NV] | CSV in ZIP | [NV] | 0 € | Takeout ha una funzione di esportazione periodica [NV, non verificata] | Fonti discordanti. La pagina Google non è raggiungibile | Media. Usare una playlist "Coach" creata a mano |
| 3b | **YouTube "Guarda più tardi"** | Incerto: alcune fonti dicono che non c'è in Takeout, altre che compare come ID. Workaround dichiarato: copiarla in una nuova playlist e poi esportarla | CSV | – | 0 € | – | [NV]. Dall'API non si legge dal 2016 (fonte secondaria) | Bassa: non farci affidamento |
| 4 | **TikTok Data Portability API** (Login Kit + Data Portability: due approvazioni separate) | Dati dell'utente, letti dopo il consenso via login | API con OAuth | Approvazione dichiarata 3–4 settimane | [NV] | Sì, ma serve un'app approvata e il consenso dell'utente a ogni collegamento | Disponibile solo per utenti dell'EEA (annuncio TikTok 2024). Uso personale: [NV], una fonte secondaria lo esclude per le app di pubblicazione | Bassa per ora. **Watchlist** |
| 5 | **Parser GitHub per l'export Instagram**: `max-lutz/instasaved` (PR #26, Kotlin, unito il 2026-10-03) | Legge `saved_posts.json` e `saved_collections.json`; ripara il Latin-1; accetta solo etichette in **inglese o francese** | Codice | – | 0 € | – | [V: letto dalla PR] | Utile come riferimento, ma **rifiuta le etichette italiane**: serve un parser nostro |
| 6 | `Jayc0007/my-archive` (Node.js) | Importa `saved_posts.json`; elimina i duplicati per permalink, quindi reimportare lo stesso file è sicuro | Codice | – | 0 € | – | [NV]: letto solo dal riassunto di ricerca | Idea utile: dedup per link |
| 7 | `davidkeipert/tikfav` | Legge l'export TikTok e scarica i video tramite un'API esterna su RapidAPI | Codice | – | Chiave RapidAPI: 150 richieste/mese gratis, poi 12 $/mese [V da pagina GitHub] | – | [V: letto]. **Senza licenza dichiarata** | **Non usare**: scarica video da terzi e dipende da un servizio a pagamento |
| 8 | `dhillrigo/Tiktok-dl` | Legge la sezione "Favorite Videos" e scarica con yt-dlp; cookie facoltativi | Codice | – | 0 € | I cookie vanno tenuti fuori dal repo | [V: letto]. Data dell'ultimo commit: non mostrata | Riferimento per il parsing TikTok |
| 9 | Jq one-liner (in `tejashah88/tiktok-mass-archiver`) | Estrae i link dei preferiti in un file di testo | Comando | – | 0 € | – | [NV] | Sufficiente per il nostro caso: solo link |
| – | **Escluse**: `IG_Saved_Scrapper` (API privata), `Instagram-Saved-Controller` (rimuove i salvati: scrive sull'account), `kjagsadvisors/instagram-saved` (browser con profilo: login), `wtsd/ig-saved-downloader` (Playwright con login) | – | – | – | – | **No**: sono automazioni sull'account | – | Da non usare |

---

## Flusso proposto

1. **Gesto naturale (manuale):** l'utente salva i reel utili in una raccolta Instagram chiamata **"Coach"**. Su TikTok salva come fa già (preferiti).
2. **Export settimanale (manuale, circa 2 minuti):** su Instagram chiede solo "Salvati", JSON, tutto il periodo. Su TikTok chiede il JSON. Scarica entrambi subito, perché i link scadono.
3. **Upload nell'app:** l'utente carica i file dalla pagina dell'app (o con il Comando Rapido di iOS). Il file **non va mai nel repo** e non viene salvato dopo l'elaborazione.
4. **Worker (Cloudflare):**
   - legge il JSON; per Instagram tiene solo i salvati della raccolta "Coach";
   - estrae shortcode/ID e URL pubblico, deduplica con quelli già noti e scarta il resto;
   - conserva solo URL, ID, data di salvataggio e autore pubblico.
5. **Analisi:** per ogni link nuovo si usa la pipeline già prevista: Apify su **il singolo post pubblico** (non sulla lista salvata, che è privata e Apify non la può leggere senza login), oppure il PC di casa (piano B).
6. **Notifica nell'app:** "N nuovi reel dalla tua raccolta Coach".

**Latenza:** circa una settimana per il batch. Per un reel importante la condivisione dal telefono dà risultato in pochi minuti.

**Fatica:** circa 2 minuti a settimana (due export, due upload).

---

## Dettagli

- **Instagram.** Il file è composto da link, nomi degli autori e date di salvataggio. Le raccolte sono in un file separato (`saved_collections.json`), quindi si può filtrare per nome ("Coach") senza toccare il resto [V dal parser PR #26]. Una nota della PR #26 dice che un export del 2 ottobre conteneva solo il post salvato dal 1 ottobre. Se gli export siano incrementali resta **aperto** [V dalla PR, nota non confermata].
- **TikTok.** Il file contiene un elenco per ciascun tipo (preferiti, Mi piace, cronologia). Per noi conta solo la sezione dei preferiti. Il nome esatto della chiave JSON non è verificato: il primo import va fatto con un file di prova e con un controllo "0 link = allarme".
- **Parser di terzi.** Il parser di `instasaved` (PR #26) riconosce solo etichette inglesi e francesi. Se l'export di un account in italiano usa etichette italiane, il file viene rifiutato. Serve un parser nostro, che legge le chiavi JSON e non le etichette.
- **Prezzo di Apify (verifica incrociata).** Una fonte del 2026 indica 2,70 $/1000 per lo scraper Instagram ufficiale; il brief indica 2,30 $/1000. Il dato va controllato nella scheda *Pricing* dell'attore prima di fare conti.

---

## Rischi

| Rischio | Gravità | Mitigazione |
|---|---|---|
| **Termini d'uso:** richiedere o scaricare l'export in automatico, o leggere la lista salvata con cookie o login | Alta | Vietato dal progetto. Solo export manuali, senza cookie né credenziali |
| **Dati personali:** la lista dei salvati rivela interessi, e possibilmente dati di salute | Alta | Chiedere solo le categorie che servono ("Salvati" e "Preferiti"). Il file non va nel repo pubblico. Dopo l'elaborazione si cancella, come per i video |
| **Scadenza del link di download** (circa 4 giorni [NV]) | Media | Scaricare subito, nello stesso giorno dell'export |
| **Formato che cambia** (nomi dei file, etichette, chiavi) | Media | Test sul file reale; allarme se il parsing dà 0 link |
| **Lingua delle etichette** | Media | Parser basato sulle chiavi, non sulle etichette |
| **Watch Later di YouTube** non esportabile in modo affidabile | Bassa | Non usarlo: playlist "Coach" creata a mano |
| **Apify non può leggere la lista privata** | Certa | Apify riceve solo URL pubblici di singoli post |
| **Diritto d'uso dei codici di terzi:** `tikfav` non ha licenza dichiarata | Media | Non copiare codice: scriviamo il nostro parser |
| **Uso personale e GDPR:** art. 20 (portabilità) tutela l'utente, non l'app. Se l'app diventasse pubblica, la base giuridica cambia | Media | Uso personale. Un legale prima di qualsiasi uso per altri utenti (come già scritto in dossier 07) |

**Nota legale (non è un parere).** Scaricare il proprio export è un diritto dell'interessato (art. 20 GDPR, portabilità). Il rischio per i termini è basso perché l'azione è manuale e prevista dalla piattaforma. L'automazione dell'account, anche soltanto della richiesta, resta fuori dal perimetro.

---

## Novità e tendenze

- **2026-10-03:** `instasaved` ha unito il primo parser open source per l'export Instagram con le raccolte (PR #26) [V].
- Le guide del 2026 descrivono il menu di Instagram come "Esporta le tue informazioni" nelle app nuove, e come "Scarica le tue informazioni" in quelle vecchie [NV].
- Nessuna piattaforma offre export programmati. Nessun limite noto sulle richieste manuali; Instagram potrebbe limitare richieste molto frequenti [NV].
- TikTok ha annunciato la Data Portability API nel 2024, con uso per utenti EEA [V dall'annuncio, letto come citazione di terzi].

---

## Cosa consiglio

1. **Sì, come canale di recupero settimanale, a 0 €**, con export fatti a mano dall'utente.
2. **Nessuna automazione:** niente programmazione dell'export, niente cookie, niente login del coach sull'account. Coerente con la regola "mai automatizzare l'account principale".
3. **Instagram:** export solo "Salvati", JSON, tutto il periodo. Il coach filtra la raccolta **"Coach"**.
4. **TikTok:** export JSON con "Tutti i dati", il coach legge solo i preferiti.
5. **YouTube:** creare a mano una playlist "Coach" e usare Takeout per esportarla. Non affidarsi a "Guarda più tardi".
6. **Non implementare la TikTok Data Portability API adesso.** Metterla in `watchlist.md`: verificare uso personale, tempi di approvazione e disponibilità fuori dall'EEA.
7. **Scrivere un parser nostro**, basato sulle chiavi JSON, con un test sul file reale. Non copiare `tikfav` (senza licenza) né usare `instasaved` per le etichette italiane.
8. **Riusare l'endpoint di upload** già previsto nel Piano B (`POST /ingest-file`) per caricare i file esportati. Il file resta sul server, mai nel repo.
9. **Chiedere all'utente** di aggiungere alla rete dell'ambiente `help.instagram.com`, `support.tiktok.com`, `developers.tiktok.com` e `support.google.com`, per verificare menu, nomi dei file e tempi sulle pagine ufficiali.
10. **Priorità bassa ma utile:** la raccolta "Coach" serve anche per la fase di prova. Con 10–20 reel salvati si può già verificare il parser sul file reale.

---

## Domande aperte

1. Nomi esatti delle chiavi JSON di TikTok per i preferiti (serve un file reale, senza condividerlo).
2. Etichette e nomi dei file in un export in italiano (serve un export di prova dell'utente).
3. Tempi reali di preparazione dell'export Instagram e TikTok (da misurare una volta).
4. Se Takeout include titoli e Watch Later per le playlist create (pagine Google non raggiunte).
5. Uso personale della TikTok Data Portability API e tempi di approvazione (pagine TikTok non raggiunte).

---

## Fonti (URL)

Pagine ufficiali **non raggiunte** dalla rete di ricerca: help.instagram.com, support.tiktok.com, developers.tiktok.com, support.google.com.

Pagine lette con successo (fonti primarie per il codice):
- https://github.com/max-lutz/instasaved/pull/26 (parser export Instagram, PR #26, unito 2026-10-03)
- https://github.com/davidkeipert/tikfav (export TikTok con API RapidAPI; piano gratuito 150 richieste/mese)
- https://github.com/dhillrigo/Tiktok-dl (sezione "Favorite Videos", yt-dlp, cookie facoltativi)

Ricerche e guide di terzi (fonti secondarie, [NV] salvo dove indicato):
- https://github.com/max-lutz/instasaved
- https://github.com/Jayc0007/my-archive
- https://github.com/naqviabuza3d2y-ops/Instagram-Saved-Controller
- https://github.com/shokdot/IG_Saved_Scrapper
- https://github.com/wtsd/ig-saved-downloader
- https://github.com/kjagsadvisors/instagram-saved
- https://github.com/tejashah88/tiktok-mass-archiver
- https://github.com/dinoosauro/tiktok-to-ytdlp
- https://stashr.me/blog/export-tiktok-data
- https://scroll-back.com/guides/how-to-download-your-tiktok-data
- https://www.marqly.com/blog/export-instagram-saved-posts
- https://stashr.me/blog/export-instagram-data
- https://hooleft.me/blog/how-long-does-instagram-data-export-take
- https://dontfollowback.com/blog/2026-02-14-how-long-does-instagram-export-take-2026-guide
- https://developers.tiktok.com/blog/2024-introducing-tiktok-data-portability-api (citato dalla ricerca; pagina non aperta)
- https://www.blotato.com/blog/tiktok-api-pricing (sostiene che le linee guida escludono l'uso privato; fonte secondaria, non verificata)
- https://www.myfreshtools.com/blog/google-takeout-youtube-playlist-export (Takeout, playlist CSV; fonte commerciale)
- https://www.marqly.com/blog/export-youtube-watch-later (Watch Later e workaround; fonte commerciale)
- https://stashr.me/blog/youtube-watch-later-guide (Watch Later solo ID; fonte commerciale)
- https://use-apify.com/docs/how-to-use-apify/scrape-instagram (prezzo 2,70 $/1000; fonte secondaria)
- https://ryandoser.com/social-media-scraper/ (prezzo 2,70 $/1000; fonte secondaria)
