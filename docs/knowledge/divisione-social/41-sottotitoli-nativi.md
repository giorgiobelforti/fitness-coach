# Sottotitoli automatici nativi di Instagram e TikTok – ricerca del 2026-12-04

Tema: i sottotitoli già generati dalle piattaforme (didascalie automatiche dei reel su Instagram, auto-captions e `subtitleInfos` su TikTok). In quali campi compaiono, se si ottengono senza login, quale quota di video li ha, se gli attori Apify e i servizi di trascrizione li usano. Obiettivo: ottenere il testo senza scaricare il video.

Metodo: 12 ricerche web (budget condiviso) e 2 pagine GitHub lette con WebFetch (`yt_dlp/extractor/tiktok.py` su branch master). La pagina Apify `apify/instagram-reel-scraper` non è raggiungibile da questa sessione (DNS), quindi i campi degli attori Apify sono [NV]. Nessun test pratico su instagram.com o tiktok.com: questa sessione non li risolve.

## Sintesi
1. **TikTok ha sottotitoli nativi leggibili senza login.** Il codice di yt-dlp (letto oggi) li prende da tre punti: `subtitleInfos` della pagina web, `cla_info.caption_infos` del feed e `auto_video_caption_info.auto_captions` dell'API app. Nel codice non c'è alcun login richiesto. La via web (`subtitleInfos`, file WebVTT) è la più semplice, ma passa dalla sfida JavaScript di TikTok [V codice, vedi 14-endpoint-web-tiktok.md].
2. **Instagram non espone i sottotitoli automatici dei reel.** Né la Graph API ufficiale né il codice di yt-dlp hanno un campo per la trascrizione generata da Instagram. Il campo `caption` della Graph API è il testo scritto dal creator, non la trascrizione [V documentazione Meta, NV sull'assenza totale]. Chi dice il contrario (attori Apify) lo fa con dati non documentati.
3. **Quota di video con sottotitoli: non misurata.** Non ho trovato statistiche pubbliche né su TikTok né su Instagram. Instagram dichiara che la funzione è automatica ma non per tutti i video; TikTok non dà percentuali. Per saperlo bisogna contare i `subtitleInfos` non vuoti su un campione di creator (vedi test sotto).
4. **Gli attori Apify e i servizi a pagamento esistono e sono la strada già pronta, ma costano.** Per TikTok, gli attori Clockworks restituiscono `videoMeta.subtitleLinks[].downloadLink`. Per Instagram, gli attori dichiarano di usare i sottotitoli nativi se presenti e la trascrizione AI come riserva [NV, dichiarazioni dei venditori].
5. **ScrapeCreators e TranscriptFetch esistono e restituiscono il testo, ma richiedono una chiave API a pagamento o a crediti limitati.** Non sono "senza login" nel senso di gratuito illimitato.

## Strumenti/fonti

| Campo / endpoint | Piattaforma | Come si ottiene | Senza login? | Fonte | [V]/[NV] |
|---|---|---|---|---|---|
| `subtitleInfos` (lista di `{Url, LanguageCodeName, Format, Source}`) | TikTok | Pagina `https://www.tiktok.com/@{user}/video/{id}`, JSON `__UNIVERSAL_DATA_FOR_REHYDRATION__` → `video.subtitleInfos`. Filtro: `Url` presente. `Format` = `webvtt` (yt-dlp rimuove il prefisso `web` per l'estensione `vtt`) | Sì, da codice. Serve impersonation (`curl_cffi`) per superare la sfida JS | yt-dlp `tiktok.py`, Path C, letto oggi; issue yt-dlp #17604 (fine settembre 2026) per la sfida | Codice [V]; funzionamento attuale [NV] |
| `source` / `Source: ASR` dentro `subtitleInfos` | TikTok | Nel JSON grezzo di una web API (campione di un issue Apify) | Sì, stesso percorso | Issue apidojo/tiktok-scraper (snippet, non letto per intero) | Campo visto in un issue [V da snippet]. **yt-dlp NON legge `Source`**: lo ignora [V codice] |
| `cla_info.caption_infos[]` (`url`, `Format`, `lang`) | TikTok | Risposta del feed `aweme` dentro `video.cla_info` | Sì, da codice (API app, cookie `odin_tt` casuale) | yt-dlp `tiktok.py`, Path B [V] | Codice [V]; funzionamento attuale [NV] |
| `auto_video_caption_info.auto_captions[]` (`utterances[]` con `start_time`, `end_time`, `text`) | TikTok | Campo in `interaction_stickers`, risposta dell'API app `aweme/detail` | Sì, da codice; richiede `app_info` configurato | yt-dlp `tiktok.py`, Path A [V] | Codice [V]; funzionamento [NV] |
| Nome `captionInfos` | TikTok | Cercato nel codice | — | yt-dlp `tiktok.py` | **Non esiste** nel codice [V]: il nome giusto è `subtitleInfos` |
| `videoMeta.subtitleLinks[].downloadLink` | TikTok (output Apify) | Attore Clockworks (`clockworks/tiktok-scraper`, `tiktok-profile-scraper`, `tiktok-transcript-extractor`); il file è nel key-value store Apify | No: serve un account Apify e crediti | Pagine e issue Apify di Clockworks (snippet) | [V] per il nome del campo dalla documentazione Apify (snippet); [NV] sulla copertura |
| `videoMeta.transcriptionLink` | TikTok (output Apify) | Attore Clockworks transcript extractor, trascrizione AI | No: a pagamento | Pagina Apify `clockworks/tiktok-transcript-extractor` (snippet) | [NV] |
| `api.scrapecreators.com/v1/tiktok/video/transcript` (`url`, `language`; header `x-api-key`; risposta con `id`, `url`, `transcript`) | TikTok | Chiamata GET con chiave API; AI fallback opzionale e a pagamento | No: chiave API obbligatoria | Pagina ScrapeCreators e confronto del blog ScrapeCreators (fonte del venditore) | [NV] (non letto il sito docs) |
| `transcriptfetch.com/api/v2/transcripts/` (bearer token) | TikTok, Instagram, YouTube | API a crediti; 1 credito per trascrizione riuscita | No: API key | Scheda publicapis.io e stork.ai | [NV]. **Conflitto sul gratis**: 50 crediti/mese per una fonte, 100 per un'altra. Prezzo dichiarato $0,01 a caption |
| Caption `caption` (testo scritto dal creator) | Instagram | Graph API IG Media, campo pubblico, solo per account che autorizzano l'app | Non per reel altrui: serve un token dell'account (non verificato per i profili di terzi) | developers.facebook.com, reference `instagram-media` | [V] che è il testo del creator; [NV] che non sia la trascrizione |
| Sottotitoli automatici dei reel (in-app) | Instagram | Solo nell'app: "Manage reels and video captions", generati dalla voce | Non esposti via API | help.instagram.com/iphone-app/225479678901832; blog Instagram 2022 sulle caption automatiche | [V] che esistono nell'app; [NV] che non siano esposti via API (nessun campo trovato) |
| Campo tipo `video_subtitles_uri`, `has_auto_captions`, `clips_metadata` | Instagram | Cercati nelle ricerche | — | Solo `clips_metadata` citato come campo annidato in un attore Apify (`krazee_kaushik/instagram-profile-reels-scraper`) | `clips_metadata` [NV] come contenitore di sottotitoli. Gli altri due **non trovati** |
| `preferNativeCaptions` (opzione) | Instagram (attore Apify `ethereal_wool`/altri) | Opzione di un attore che "usa prima le caption native di Instagram" | No: Apify | Snippet di ricerca su attore Apify | [NV] |
| Caricamento di file SRT su un reel | Instagram | Non possibile secondo RNIB | — | developer.rnid.org.uk (Instagram captions) | [V] da fonte di accessibilità, data non verificata |
| `/{video-id}/captions` (Graph API) | Facebook Video (non IG Media) | Upload di file caption su un Video | Token | developers.facebook.com `video/captions` | [V] che serve per caricare, non per leggere quelli di IG |

Copertura e percentuali:

| Dato | Piattaforma | Valore | Stato |
|---|---|---|---|
| Quota di video con sottotitoli | TikTok | Non trovata | [NV]: si misura contando `subtitleInfos` non vuoti su 50-100 video di creator |
| Quota di reel con didascalie automatiche | Instagram | Non trovata; Apify dichiara che "Instagram non genera caption per tutti i video" | [NV] |
| Caption automatiche per default | Instagram | Dal 2022 le auto-caption sono attive per i creator di default nei video caricati (blog Instagram) | [V] fonte Instagram, data 2022 |
| Auto-caption TikTok | TikTok | Lanciate ad aprile 2021 per l'inglese americano e il giapponese (newsroom TikTok), poi estese | [V] fonte TikTok; estensione attuale [NV] |
| Ordine di preferenza delle tracce TikTok (creator > ASR > MT) | TikTok | Dichiarato da uno scraper; yt-dlp ordina per formato (`EXT_MAP`), non per Source | [NV] per lo scraper, [V] per l'ordine di yt-dlp |

## Dettagli

### TikTok: dove stanno i sottotitoli (codice yt-dlp, letto oggi)
- Tutto passa da `TikTokBaseIE._get_subtitles`, che prova tre fonti in ordine e passa alla successiva solo se la precedente è vuota.
- Path A (app API, `aweme/detail`): `interaction_stickers[].auto_video_caption_info.auto_captions[]`. Il JSON ha `utterances` con `start_time`/`end_time` in millisecondi e `text`. Yt-dlp converte in SRT. Richiede che `app_info` sia configurato.
- Path B (feed): `video.cla_info.caption_infos[]` con `url` e `Format`.
- Path C (pagina web): `video.subtitleInfos[]` con `Url`, `LanguageCodeName`, `Format`. Se `Url` manca, la voce viene scartata.
- Yt-dlp in `flat` (es. profili) non scarica i sottotitoli: `subtitles: None if extract_flat`. Quindi la lista di un profilo non porta i sottotitoli, serve un download per video.
- Nessun login è richiesto dal codice. Il cookie `odin_tt` è casuale; `sid_tt` si copia dalla pagina se presente. Un redirect a `/login` produce solo un avviso.

### TikTok: formati e lingue
- Formato: WebVTT (`webvtt` in `subtitleInfos`, `vtt` in yt-dlp). Le voci `cla_info` possono avere formati diversi, mappati in `EXT_MAP`.
- Lingua: `LanguageCodeName` (es. codice a due lettere o locale). Yt-dlp usa `'en'` come default se manca.
- Scadenza URL: uno scraper (issue apidojo, snippet) segnala che l'URL può scadere. Non verificato [NV]. Il test pratico dice quanto dura.

### Instagram: perché non c'è un percorso pulito
- Il codice di yt-dlp per Instagram non produce mai sottotitoli (già in 05-trascrizione-video.md) [V].
- La Graph API ufficiale non ha un campo di trascrizione. Il `caption` è il testo del creator [V da documentazione Meta, snippet].
- Gli attori Apify dichiarano di leggere le caption native e, se mancano, di trascrivere l'audio. Non ho potuto leggere la pagina dell'attore ufficiale `apify/instagram-reel-scraper` (DNS): il suo issue "subtitle-links" esiste (titolo visto nei risultati), ma il contenuto non è verificato [NV].
- Quindi per il coach, su Instagram, il testo con la sua qualità reale viene dalla trascrizione dell'audio (Gemini), come già previsto in 05. Le caption native di Instagram sono un bonus che non si può contare.

### Chi usa cosa
- yt-dlp: legge `subtitleInfos`, `cla_info`, `auto_captions` per TikTok; niente per Instagram.
- Apify Clockworks (TikTok): `videoMeta.subtitleLinks` e `transcriptionLink`. Problemi noti dagli issue (snippet): alcuni video senza `subtitleLinks`; con l'opzione "Include subtitles" a volte arriva solo l'mp4; risultati diversi tra Console e API. Sono segnalazioni, non verificate.
- Apify apidojo tiktok-scraper: issue che chiede se `subtitleInfos` può essere incluso nell'output. Nessuna risposta visibile nello snippet [NV].
- ScrapeCreators e TranscriptFetch: wrapper a pagamento. Il testo dello script non è il file SRT nativo ma una trascrizione; per ScrapeCreators l'AI è opt-in e a parte, quindi la distinzione tra nativo e generato va verificata sulla risposta [NV].

### Rischi
- Il repo è pubblico: niente trascrizioni integrali di contenuti altrui committate (regola di CLAUDE.md). I test vanno fatti fuori dal repo e le risposte non si committano.
- Gli endpoint web TikTok cambiano spesso (vedi 14-endpoint-web-tiktok.md): la pagina con `subtitleInfos` può smettere di funzionare da un giorno all'altro.
- Termini d'uso di TikTok e Meta: non letti in questa sessione [NV].

## Novità e tendenze
- Instagram: le caption automatiche sono una funzione dell'app dal 2022, default per i creator. Nessuna API pubblica le espone (fino a dicembre 2026, per quanto trovato).
- TikTok: il percorso `subtitleInfos` e `cla_info` è ancora nel codice di yt-dlp; il fix della sfida JS è del marzo 2026, con rottura parziale a settembre 2026 (vedi 14-endpoint-web-tiktok.md) [V].
- Gli attori Apify per le trascrizioni si moltiplicano: segno di domanda alta, ma qualità e prezzo variano molto [NV].

## Cosa consiglio
1. **TikTok, prima scelta a costo zero:** provare il percorso `subtitleInfos` della pagina web con `yt-dlp --impersonate chrome --write-subs --sub-langs it,en --skip-download` (o `--list-subs` per vedere se ci sono), da PC di casa, senza login. Se la pagina non risponde, il fallback è `cla_info`. Non usare il Cloudflare Worker per questo (IP datacenter, vedi 14).
2. **Misurare la quota:** su 50 video di creator pubblici, contare quanti hanno `subtitleInfos` non vuoti e quanti `Source: ASR`. È il dato che manca e decide se conviene questa strada. Registrare il risultato qui, senza URL di persone.
3. **Instagram:** non contare sulle caption native. Per il testo usare la trascrizione dell'audio con Gemini (piano già in 05), oppure l'attore Apify di trascrizione solo se il budget lo permette. Annotare il costo in `docs/knowledge/costi.md`.
4. **Non usare ScrapeCreators o TranscriptFetch per ora:** serve una chiave API e i crediti gratuiti non sono chiari (50 o 100). Va letta la pagina prezzi ufficiale prima di qualunque uso.
5. **Apify Clockworks:** se serve un fallback TikTok già pronto, `videoMeta.subtitleLinks[].downloadLink` è il campo da usare. Costo a consumo, già in uso per il progetto (vedi 03-api-commerciali.md).

## Fonti
- yt-dlp, estrattore TikTok (letto con WebFetch, branch master, oggi): https://raw.githubusercontent.com/yt-dlp/yt-dlp/master/yt_dlp/extractor/tiktok.py
- yt-dlp issue #17604 (rottura sfida JS, settembre 2026, dal dossier 14): https://github.com/yt-dlp/yt-dlp/issues/17604
- Issue apidojo/tiktok-scraper "subtitle information" (snippet): https://apify.com/apidojo/tiktok-scraper/issues/subtitle-information-vcTYiQYcPwz5SHXJj
- Issue Clockworks "subtitlelinks" e pagina transcript extractor (snippet): https://apify.com/clockworks/tiktok-profile-scraper/issues/subtitlelinks-missin-fLAhHfHwHeGc2rFr7 ; https://apify.com/clockworks/tiktok-transcript-extractor
- Issue Apify `apify/instagram-reel-scraper` "subtitle-links" (solo titolo, pagina non raggiunta): https://apify.com/apify/instagram-reel-scraper/issues/subtitle-links-EWq7JbZbxB46iKqWX
- Attore Apify Instagram transcript (snippet): https://apify.com/crawlerbros/instagram-transcript-scraper
- ScrapeCreators, pagina TikTok transcript e confronto (fonte del venditore): https://scrapecreators.com/tiktok-transcript-api ; https://scrapecreators.com/blog/best-tiktok-transcript-apis
- TranscriptFetch (fonti terze, conflitto sul gratis): https://publicapis.io/transcriptfetch-api ; https://www.stork.ai/en/transcriptfetch
- Instagram Help, video captions: https://help.instagram.com/iphone-app/225479678901832
- Instagram, blog accessibilità (caption automatiche di default dal 2022): https://about.instagram.com/blog/tips-and-tricks/advancing-accessibility-on-instagram
- RNID, sottotitoli Instagram (nessun upload SRT): https://developer.rnid.org.uk/information-and-support/technology-and-products/social-media-captions/instagram/
- Meta, Instagram Media reference (campo `caption`): https://developers.facebook.com/documentation/instagram-platform/reference/instagram-media
- Meta, Video captions (upload, non IG): https://developers.facebook.com/docs/graph-api/reference/video/captions/
- TikTok newsroom, auto captions (aprile 2021): https://newsroom.tiktok.com/introducing-auto-captions
- Non raggiunti: apify.com (DNS non risolto per WebFetch), docs.scrapecreators.com, sito TranscriptFetch ufficiale.
