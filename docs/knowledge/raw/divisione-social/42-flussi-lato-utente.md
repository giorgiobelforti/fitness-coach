# 42 - Flussi lato utente: l'utente "passa" i contenuti al coach (2026-12-04)

## Sintesi
- Obiettivo: far arrivare al coach reel e TikTok di trainer e nutrizionisti con il minimo sforzo dell'utente, a costo zero, senza automazione sul suo account principale.
- Il flusso più semplice è il **Comando Rapido "Condividi → Coach"** che manda al Worker il **link** più la **didascalia** (incollata o copiata). Il download e la trascrizione li fa il server, non il telefono [NV sui dettagli iOS].
- Lo **screenshot** della didascalia è un ottimo piano B: poco peso, leggibile da Gemini. La **registrazione schermo** dà audio e testo a schermo, ma pesa molto (circa 2-3 MB al secondo [NV]) e ha un rischio legale più alto: solo a richiesta.
- Le **estensioni Chrome** non inviano a un webhook. Chi le usa lo fa dentro il browser dell'utente, con la sua sessione Instagram: va evitato. Reel Transcribe chiede una chiave OpenAI propria [V].
- Il **bot Telegram verso il Worker** è gratis e ben documentato (setWebhook su Cloudflare Worker) [V]. Il bot self-host FlyingFathead gira in locale, ma serve un PC acceso e i cookie di Instagram spesso [NV].
- **WhatsApp Business API**: a pagamento per messaggio. Il bot su WhatsApp personale ha rischio di ban. Da scartare.

## Confronto dei flussi

| # | Flusso | Fatica per l'utente (tocchi) | Qualità del testo | Costo | Rischio | Stato |
|---|---|---|---|---|---|---|
| 1a | Comando Rapido: condivido il link (+ didascalia incollata) al Worker | 2-3 tocchi: Condividi, Coach, incolla didascalia (opzionale) | Buona se la didascalia è completa; la trascrizione audio la fa il server (Whisper o Apify) | 0 sul telefono; costo server solo se si usa Apify (circa 0,006 $ a reel [NV]) | Basso: nessun login, solo link pubblico | Fattibile. Il Worker riceve POST JSON [NV sui dettagli Apple] |
| 1b | Comando Rapido: screenshot della didascalia | 3 tocchi: screenshot, Condividi, Coach | Buona per testo scritto (esercizi, grammi, ricette). Nessun audio | 0 + Gemini a consumo [NV] | Molto basso | Fattibile. Apple: la scorciatoia riceve immagini dallo share sheet [V snippet] |
| 2 | Registrazione schermo del reel, poi invio del file | 5-6 tocchi per ogni reel (registra, ferma, salva, condividi, invia). File da 150 MB al minuto [NV] | Ottima: audio e testo a schermo (Gemini legge circa 1 fotogramma al secondo) | 0 se piccolo; Gemini a consumo [NV] | Medio-alto: ToS di Instagram, redistribuzione del contenuto [NV] | Fattibile ma pesante. Whisper accetta 25 MB: serve estrarre l'audio con ffmpeg [V snippet OpenAI] |
| 3 | Estensione Chrome (Reel Transcribe, Instagram Transcript Generator, Scrivi) | 1-2 tocchi per reel, nel browser | Buona con sottotitoli; Reel Transcribe usa Whisper [V] | Reel Transcribe: chiave OpenAI propria, pagata a consumo [V]. Scrivi: gratis solo con sottotitoli [V snippet] | Alto: gira nel browser con la sessione Instagram dell'utente. Nessun invio a webhook trovato. Autore sconosciuto (circa 30-47 utenti) [V] | Da evitare. Non provato |
| 4a | Bot Telegram verso il Worker (Condividi → Telegram → bot) | 2-3 tocchi: Condividi, scegli il bot, invia (con didascalia) | Come 1a | 0 (Telegram e Cloudflare Workers free) [V] | Basso: il bot riceve solo ciò che l'utente invia | Consigliato come alternativa a 1a se il Comando dà problemi |
| 4b | Bot self-host FlyingFathead (Whisper locale su PC) | 2 tocchi: Condividi, invia al bot | Buona (Whisper locale, modello turbo) [V dal README] | 0 con GPU/CPU; serve PC acceso | Medio: link Instagram non confermati nel bot; cookie spesso necessari [NV]. Limite 20 MB per file caricati [V] | Non provato sul PC Windows dell'utente |
| 5 | WhatsApp Business API | 2-3 tocchi | Buona | Circa 4-5 centesimi a messaggio per il Business Agent (Meta) [V snippet, NV] | Alto: account da gestire, costi | Da scartare |
| 5b | WhatsApp personale con bot non ufficiale | 2-3 tocchi | Buona | 0 + server | Molto alto: rischio ban dell'account personale [NV] | Da scartare |

## Dettagli per flusso

### 1. Comando Rapido "Condividi → Coach"
- Apple: la scorciatoia può comparire nel foglio di condivisione con tipo di input "URL" o "Qualsiasi", e riceve l'input con "Input Scorciatoia" [V snippet Apple].
- Instagram: non ho trovato conferma che il link di un reel arrivi dallo share sheet in forma utile. Il test va fatto sul telefono [NV].
- Didascalia: non c'è un modo documentato per leggerla da Instagram. L'utente la copia (tieni premuto sul testo → Copia) e la incolla nella richiesta del Comando, oppure il Comando chiede "Testo" in ingresso [NV].
- Invio: "Ottieni contenuti dell'URL" in POST con corpo JSON verso il Worker [NV, da provare].
- Miglioria: il Comando può ricevere anche **immagini** (screenshot) e **testo**. Un solo Comando gestisce i tre casi.

### 2. Registrazione schermo
- Audio: la registrazione dello schermo di iOS cattura l'audio di sistema, quindi anche quello del reel [V snippet vendor].
- Peso: circa 2-3 MB al secondo a 1080p [NV, stima vendor]; un minuto è quindi circa 120-180 MB. Non passa il limite di 25 MB di Whisper: va estratto solo l'audio (mono, Opus a bassa frequenza, circa 240 KB al minuto [NV]).
- Gemini: il limite di 20 MB per richieste dirette è superato; si usa il File API (fino a 2 GB per file, conservazione 48 ore) [V snippet Google].
- Caricare 150 MB dal telefono con un Comando Rapido: rischio di timeout e di memoria [NV].
- Legale: Instagram vieta lo scraping e il riuso non autorizzato. Il registro ad uso personale non è coperto da un permesso esplicito; l'help di Instagram parla solo di cattura incidentale [V snippet]. Il contenuto non va ripubblicato né salvato nel repo (CLAUDE.md).

### 3. Estensioni Chrome/Edge su Windows
- Reel Transcribe: il listing dice che la chiave OpenAI resta in locale e va solo a OpenAI; la privacy policy però parla di sincronizzazione della chiave in Chrome sync [V snippet, contraddittorio]. Pagina del Chrome Web Store e privacy policy non aperte (rete non consentita) [NV].
- Instagram Transcript Generator & 1-Click Copy: "gratis e illimitato", SRT con un clic. Probabilmente usa solo i sottotitoli, non l'audio [NV].
- Scrivi: gratis solo per video con sottotitoli; la trascrizione AI è a pagamento [V snippet].
- Nessuna estensione trovata che invii il video o la trascrizione a un webhook. Web Clipper Webhook e Sync Webhooks sono generiche e non leggono Instagram [V snippet].
- Rischio: l'estensione lavora nel browser dove l'utente è loggato su Instagram. Un'estensione con permessi ampi può leggere quella sessione. Se mai, usare un profilo Chrome separato senza login Instagram.

### 4. Bot Telegram
- Verso il Worker: setWebhook su Cloudflare Worker, con più template open source e tutorial gratuiti [V snippet]. Limiti del piano free non verificati [NV].
- FlyingFathead (MIT, Python): trascrizione locale con openai-whisper, GPU CUDA o CPU; ffmpeg; token del bot; cookie per Instagram in config.ini (file cookies.txt o profilo del browser) [V pagina GitHub]. Data dell'ultimo commit non visibile; release più recente senza data [NV]. Su Windows: possibile con Python e ffmpeg, non provato.
- Per i reel Instagram il bot dipende da yt-dlp e dai cookie. Un server di casa ha IP residenziale; un datacenter ha più blocchi [NV, fonti generiche].
- Cookie: scadono in circa 2 settimane [NV, fonte generica]. Non usare il cookie dell'account principale.

### 5. WhatsApp
- Business API: nessun costo di licenza, si paga per messaggio inviato dall'azienda; i messaggi ricevuti dall'utente sono gratuiti. Le soglie di messaggi gratuiti cambiano tra le fonti [NV, verificare sul sito Meta].
- Personale: i bot su WhatsApp Web collegano l'account personale. Meta non copre questo uso: rischio di blocco dell'account [NV, conoscenza generale].

## Novità e tendenze
- Le app "reel to notes" usano quasi tutte un link incollato e una trascrizione Whisper [V, dalla ricerca 37].
- Gemini può leggere file video caricati, con campionamento a circa 1 fotogramma al secondo [V snippet].
- Telegram come punto di ingresso è la scelta più diffusa per bot personali [NV].

## Cosa consiglio
Il flusso migliore per l'utente (iPhone + PC Windows), a costo zero e senza account:

1. **Comando Rapido "Coach" sull'iPhone**, con tipo di input "URL" e "Testo" e "Immagini". Mandare al Worker POST JSON con `url`, `didascalia` (testo opzionale), `immagine` (opzionale). Nessun download sul telefono.
2. **Uso quotidiano**: apri il reel → Condividi → Coach → (se serve) incolla la didascalia → Invia. Circa 3 tocchi.
3. **Se la didascalia non c'è o è corta**: fai uno screenshot della parte con il testo, poi Condividi → Coach. Il Worker usa Gemini per leggere l'immagine.
4. **Piano B senza Comando Rapido**: la stessa cosa via bot Telegram verso il Worker (setWebhook su Cloudflare Worker, gratis).
5. **Registrazione schermo**: solo su richiesta, per reel senza audio o senza testo utile. Estrai l'audio con ffmpeg prima della trascrizione. Non salvarla, non ripubblicarla.
6. **Non usare**: estensioni Chrome con la sessione Instagram, WhatsApp personale, Reel Transcribe con la chiave OpenAI personale finché il rischio sulla chiave non è chiarito.
7. **Da verificare prima di costruire** (test sul telefono reale, con 3 reel pubblici di creator che hanno dato il permesso o con contenuti pubblici): (a) il link arriva dallo share sheet di Instagram; (b) il POST JSON dal Comando funziona; (c) i limiti di tempo di un Comando in background. Il bot FlyingFathead sul PC resta un'opzione di riserva.

## Fonti
- https://developers.facebook.com/docs/ios/sharing-to-reels-instagram/ (Meta, share a Reels da iOS)
- https://support.apple.com/guide/shortcuts/receive-whats-onscreen-apd350ce757a/5.0/ios (Apple, Shortcuts)
- https://support.apple.com/guide/shortcuts/apd7644168e1/ios (Apple, tipi di input)
- https://community.zapier.com/featured-articles-65/how-to-send-photos-from-ios-to-zaps-using-shortcuts-webhooks-by-zapier-12951 (POST immagini da Shortcuts)
- https://chromewebstore.google.com/detail/dgcojnjcefoaomelpnnnakjfpeddfeem (Reel Transcribe, snippet; pagina non aperta)
- https://chromewebstore.google.com/detail/ieehemjfcmoilmollhjkdofgbklfgohc (Instagram Transcript Generator/Extractor, snippet)
- https://chromewebstore.google.com/detail/ljcppajpegilafaojmikmhmkconjicpb (Instagram Transcript Generator & 1-Click Copy, snippet)
- https://chromewebstore.google.com/detail/lpnfijdeiiidplpipbnkfhflfpkeohaj (Scrivi, snippet)
- https://chromewebstore.google.com/detail/gettranscribe/domndhpkkjiolaicepbcgnjpcabjlmck (GetTranscribe, snippet)
- https://lekerashi.github.io/reel-transcribe/privacy-policy.html (privacy Reel Transcribe, snippet; pagina non aperta)
- https://github.com/FlyingFathead/whisper-transcriber-telegram-bot/ (letto con WebFetch)
- https://core.telegram.org/bots/webhooks (Telegram, webhook)
- https://github.com/cvzi/telegram-bot-cloudflare (esempio bot su Cloudflare Worker, snippet)
- https://ai.google.dev/gemini-api/docs/video-understanding (Gemini, video, snippet)
- https://discuss.ai.google.dev/t/files-api-paid-limit-conflict-20gb-documented-5gb-rejected-with-2gib-maximum/196212 (limiti File API, forum non ufficiale)
- https://community.openai.com/t/whisper-api-increase-file-limit-25-mb/566754 (limite 25 MB Whisper, snippet)
- https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing (WhatsApp Business, snippet)
- https://support.apple.com/en-us/127765 (compressione video iPhone, snippet)
- https://help.instagram.com/581066165581870 (Instagram, uso dei contenuti, snippet)
- https://www.socialmediaexaminer.com/reshare-instagram-posts-legally/ (riuso di post, snippet)
- https://glasp.co/posts/best-youtube-transcript-generators (Glasp, snippet; la copertura Instagram/TikTok non è confermata)
- https://fireflies.ai/blog/transcript-extensions/ (panoramica estensioni, snippet)

## Limiti di questa passata
- Ricerche web usate: 17 su 18. Pagine aperte: 1 (GitHub FlyingFathead). Chromewebstore.google.com e lekerashi.github.io non si risolvono dalla sessione (rete non consentita): i dati su Reel Transcribe sono [NV] o da snippet.
- Nessun test pratico su iPhone o su PC Windows.
