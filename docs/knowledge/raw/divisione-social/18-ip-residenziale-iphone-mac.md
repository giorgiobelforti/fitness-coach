# Usare iPhone o Mac come IP residenziale gratuito – ricerca del 2026-12-04

> **Nota v4 (2026-12-04), dal brief del capo divisione:** vale anche la nota sul PC Windows qui sotto. Ricetta Windows in `28` e `46`. Le scelte aggiornate sono in `00-brief-capo-divisione.md`.


> **Nota del capo divisione (2026-12-04):** l'utente ha un **PC Windows**, non un Mac. Le ricette con launchd vanno lette come "Utilità di pianificazione di Windows + PowerShell" (vedi il Piano B nel brief).

Tema (ondata 3): far scaricare i reel e i video TikTok di creator pubblici dal telefono o dal Mac dell'utente, cioè da un IP di casa, invece che da un server o da un IP di datacenter. Il file `02-open-source.md` copre già gli strumenti (yt-dlp, instaloader); qui si valuta **dove** girano e **come** arrivano i file al nostro Worker.

## Nota di metodo (leggere prima)
- **Limite di ricerca raggiunto.** Durante questa passata il budget di ricerca web è finito dopo circa 10 query riuscite (più 3 pagine lette). Il minimo di 20 query **non è stato raggiunto**. Le ricerche mancanti sono elencate in fondo, da fare in una seconda passata.
- **Siti non raggiungibili da questo ambiente:** support.apple.com (guida Shortcuts), developers.cloudflare.com (installazione cloudflared), instaloader.github.io (troubleshooting). Le informazioni su Apple e Cloudflare vengono quindi dagli snippet di ricerca e restano [NV].
- Nessun test pratico: questo ambiente non ha un iPhone né un Mac. Tutto ciò che riguarda il comportamento reale sul telefono è [NV].

## Sintesi
1. **Il telefono può scaricare i video con yt-dlp, ma solo con a-Shell** (app terminale gratuita con Python). Il percorso esiste ed è documentato da più guide (FairyTailzMI6/yt-dlp-ios, tucomel/yt-dlp-ios, guida Instructables). Il Comando Rapido "Ottieni contenuti dell'URL" da solo **non** è un downloader di reel: scarica la pagina, non il file video [NV].
2. **I Comandi Rapidi di terze parti (RoutineHub) esistono** (Instagram Download, R⤓Download, DTikTok, All Media Downloader, Snap Video) ma: non verifico il loro funzionamento a fine 2026, spesso chiamano servizi di terzi, e molti si rompono quando Instagram o TikTok cambiano. Vanno trattati come riserva, non come base.
3. **Le automazioni personali a orario possono girare senza conferma** (opzione "Chiedi prima di eseguire" disattivabile), ma su iOS 26 solo per alcuni trigger (Ora del giorno, Sveglia, Sonno, Modalità Concentrazione, Batteria, Caricatore, ecc.). Wi-Fi, posizione, Messaggi ed Email non partono da sole [V da snippet Apple; NV sulla pagina intera].
4. **Su iPhone un'automazione a orario in background è fragile.** Fonti della community: con lo schermo bloccato o cambiando app il Comando si interrompe. Non c'è un limite di tempo documentato da Apple per le automazioni personali [NV]. Per un job che scarica più file, il telefono non è affidabile da solo.
5. **Il Mac è la scelta più solida** per il download: yt-dlp e launchd (`StartInterval` 3600 per una corsa all'ora) girano senza interazione, con consumo basso. Il rischio è che il Mac dorma (vedi sotto).
6. **Il rischio di blocco dell'IP di casa è reale ma minore che sul datacenter** (la documentazione instaloader dice che IP di cloud, VPN e proxy pubblici subiscono limiti anonimi più stretti; l'IP residenziale non è citato) [V per la citazione; NV per l'effetto]. Il rischio sale se si fanno molte richieste anonime dallo stesso IP, e lo stesso IP è usato dall'utente per Instagram.
7. **Consiglio:** partire con il **Mac di casa** (o un PC) e un job a bassa frequenza, con yt-dlp anonimo su reel pubblici. Il "Condividi → Comando Rapido" con l'utente come filtro resta il piano B a fatica zero per l'utente. Il telefono da solo per l'automazione completa non lo consiglio.

## Strumenti e fonti

| Opzione | Dove gira | Come arriva il file al Worker | Costo | Affidabilità | Rischio IP | Fatica utente | Stato |
|---|---|---|---|---|---|---|---|
| **a-Shell + yt-dlp** (`pip install -U yt-dlp`) | iPhone | Share sheet → script → upload (POST multipart da Comandi Rapidi) [NV] | 0 | Media: dipende da app in primo piano | IP mobile/Wi-Fi di casa | Media: un tocco per link | Funziona secondo guide e review (GIGAZINE, giugno 2026 [V snippet]) |
| **yt-dlp-ios** (tucomel / FairyTailzMI6) | iPhone | Shortcut installato da iCloud, chiama `main.py` in a-Shell; poi condivisione | 0 | Media, dipende da a-Shell | Come sopra | Bassa: si condivide il link | Repo con 13 commit, nessuna data di aggiornamento visibile [NV] |
| **RoutineHub: Instagram Download** (gluebyte) | iPhone | Condividi reel → comando, scarica il file | 0 [NV] | Bassa-media, dipende dal servizio di terzi | Dipende dal servizio | Bassa | Non verificato su iOS 26; una guida 2026 avverte di non usarlo per prendere contenuti altrui in massa |
| **RoutineHub: R⤓Download** (r07qxo) | iPhone | Share sheet, scarica media generici | 0 [NV] | [NV] | Dipende | Bassa | Dichiara iOS 15–18; compatibilità con iOS 26 non verificata |
| **RoutineHub: DTikTok, Mav Export** | iPhone | Share sheet TikTok | 0 [NV] | [NV] | Dipende | Bassa | Mav Export ottimizzato per iOS 14 (Gadget Hacks) [NV] |
| **Mac + yt-dlp + launchd** | Mac di casa | Script → `curl -F` / upload al Worker (HTTPS) | 0 (Mac già in casa) | Alta se il Mac è acceso | IP di casa | Bassa, dopo la configurazione | Metodo standard; piano consigliato |
| **Mac + instaloader anonimo** | Mac di casa | Come sopra | 0 | Media | IP di casa; limiti anonimi più stretti | Bassa | Per profili pubblici a bassa frequenza |
| **Cloudflare Tunnel (cloudflared)** | Mac o Raspberry | Espone un endpoint locale; il Worker chiama il Mac | 0 (piano gratuito, dichiarato in 06 per reel-relay) [NV sulla pagina] | Media | IP di casa | Media: setup iniziale | Non verifico i limiti del piano gratuito (pagina bloccata). Serve solo se il Mac deve ricevere richieste, non per scaricare |
| **Raspberry Pi come host sempre acceso** | Casa | Come Mac | Hardware una tantum, circa 50–100 € [NV, prezzo di mercato] | Alta (non dorme) | IP di casa | Bassa dopo setup | Alternativa se il Mac dorme spesso |
| **Vecchio Android + Termux** | Casa | Come Mac (`pip install yt-dlp` in Termux) [NV] | 0 se c'è un telefono in disuso; alimentazione e batteria | Media | IP di casa | Media | Non verificato in questa passata; Termux su Android ha limiti di rete e di sospensione da ottimizzare |
| **Pythonista / iSH / Scriptable + yt-dlp** | iPhone | — | — | Bassa: gist Pythonista del 2021 dichiara che non funzionava; nessun dato per Scriptable e iSH | — | — | Da scartare. Non trovato nulla di recente |

## Dettagli

### 1. Comandi Rapidi iOS
- **"Ottieni contenuti dell'URL"** invia una richiesta HTTP (GET di default, POST con corpo) e restituisce il contenuto. Per un reel restituisce la pagina HTML o un JSON, non l'mp4 utilizzabile [NV, sulla base dello snippet Apple e delle guide che usano servizi di terzi].
- I downloader RoutineHub passano il link a un servizio esterno (API di terzi), che restituisce un URL diretto al file; poi il Comando scarica il file. Il servizio cambia spesso; le guide notano che i link diretti Instagram scadono in fretta.
- **Caricare un mp4 al Worker** (POST multipart) da Comandi Rapidi è possibile con l'azione "Ottieni contenuti dell'URL" in modalità POST e corpo "Modulo" [NV, non verificato in questa passata]. Un file grande (decine di MB) può superare la memoria del Comando: il limite non è documentato [NV].
- **Automazioni personali:** l'opzione "Chiedi prima di eseguire" si disattiva per automazione. Trigger che possono partire da soli su iOS 26, dagli snippet Apple: Ora del giorno, Sveglia, Sonno, CarPlay, Allenamento Apple Watch, NFC, App, Modalità aereo, Non disturbare, Risparmio energia, Livello batteria, Caricatore. Non partono da sole: Arrivo, Partenza, Prima di spostarmi, Email, Messaggi, Wi-Fi, Bluetooth [V snippet; pagina Apple non aperta].
- **Limiti di tempo e memoria:** non ho trovato una cifra ufficiale per le automazioni personali. Le segnalazioni della community dicono che il Comando si ferma quando lo schermo si blocca o l'app esce dal primo piano. Per un widget o una estensione il limite di memoria è più basso (fonte Apple Community/Developer, vecchia) [NV].

### 2. App iOS: a-Shell, Scriptable, iSH, Pythonista
- **a-Shell** (gratuita, iOS 14+): ha Python. `python3 -m pip install -U yt-dlp` [V da più guide]. Pitfall: il download predefinito può salvarsi in **.mkv**, che l'app File non riproduce; la soluzione riportata è scaricare con il formato **mp4** (review GIGAZINE del 1 giugno 2026).
- Dove finiscono i file: in a-Shell, cartella `Documents`, visibile in File → "Sul mio iPhone" → a-Shell [V da guida Instructables].
- Un Comando che condivide il video e lo invia a yt-dlp-ios esiste, ma la cartella temporanea e le opzioni di formato non sono documentate [NV].
- **Pythonista:** il gist di yt-dlp risale al 2021 e dichiara che non funzionava; una guida più recente avverte di errori 403 da risolvere aggiornando lo script. Non lo consiglio.
- **Scriptable e iSH:** nessun risultato utile in questa passata. Non è possibile dire se yt-dlp giri lì [NV].
- **Conclusione sull'iPhone:** può farlo con a-Shell, ma il download avviene solo se l'app è in primo piano o se il Comando la apre; a orario in background non è affidabile [NV].

### 3. Mac: yt-dlp e launchd
- **launchd** è il sistema consigliato da Apple per i lavori periodici (cron è ancora presente ma non raccomandato) [V dalla community Apple e dal blog Eclectic Light, 2021].
- Plist in `~/Library/LaunchAgents/`, `StartInterval` = 3600 per una corsa ogni ora, `chmod +x` sullo script, `launchctl load -w`. Log con `StandardOutPath` e `StandardErrorPath` [V].
- **Pitfall:** `StartInterval` conta il tempo dal caricamento, non le ore esatte. Per orari fissi serve `StartCalendarInterval` [V].
- **Pitfall 2:** macOS può bloccare l'accesso a Documenti e Immagini per i processi lanciati da launchd. Scrivere in una cartella dedicata (es. `~/yt-dlp-out`) e dare il permesso di accesso se serve [V dalla community Apple; NV sull'esito attuale su macOS 26].
- **Ambiente:** lo script deve usare il percorso completo di `yt-dlp` e di Python (Homebrew o pip utente), perché launchd non carica la shell dell'utente [V].
- **Consumo:** un download di reel 720p pesa qualche decina di MB; CPU bassa; il collo di bottiglia è la rete. Valore stimato, non misurato [NV].
- **Mac che dorme:** un job launchd non parte con il Mac in stop. Soluzioni: "Impedisci la sospensione automatica" nelle impostazioni energia quando è collegato alla corrente; oppure `caffeinate` nel job; oppure un Raspberry sempre acceso [NV sui nomi esatti dei menu di macOS 26].

### 4. Rischio ban e volumi
- **Cosa dice la documentazione instaloader** (pagina troubleshooting, letta tramite WebFetch, nessuna citazione diretta): le richieste anonime da IP di cloud, VPN o proxy pubblici subiscono limiti più stretti; l'accesso loggato non sembra toccato. Riavviare o ricreare l'istanza spesso in poco tempo può causare 429. Aggiornare la versione è il primo passo [V].
- **Messaggio "Please wait a few minutes before you try again":** una guida consumer lo definisce un blocco temporaneo dell'IP, di qualche ore fino a 24 ore [NV, fonte non tecnica]. Un forum riporta lo stesso messaggio con uno stato di restrizione dell'account [NV].
- **IP di casa condiviso:** più dispositivi dietro lo stesso IP possono essere trattati come un unico utente che fa molto traffico (nota da forum) [NV]. Il telefono su 4G/5G usa spesso un IP condiviso dal gestore: stesso problema, a volte peggio.
- **Volume:** non ho trovato un numero ufficiale. Una segnalazione della community riporta errori "Too many queries" anche a circa 110 richieste all'ora [NV]. Per una prova iniziale: **pochi reel, al massimo qualche decina al giorno, con pause di alcuni secondi tra un download e l'altro** [NV, consiglio prudenziale, da confermare con prova reale].
- **Instagram e l'utente:** se l'app Instagram dell'utente sulla stessa rete viene limitata, il sintomo è un blocco temporaneo dell'IP, non dell'account. Il rischio sull'account si alza solo se si fa login con l'account reale (da evitare, come da CLAUDE.md del progetto) [V dal ragionamento sulle fonti; NV per l'entità].
- **Il download da casa non cambia il profilo dell'account:** l'anonimo non tocca l'account dell'utente. Il login con cookie di sessione sì, e quello va evitato.

### 5. Il "Condividi → Comando Rapido" come filtro manuale
- Pro: fatica quasi zero per l'utente (un tocco), nessun Mac acceso, nessun rischio di automazione a orario.
- Contro: l'utente deve ricordarsi di farlo, il Comando può fallire senza avviso, e il download dipende dal servizio di terzi se si usa RoutineHub.
- Variante consigliata: il Comando invia **solo il link** al Worker (come già previsto nel progetto). Il Worker o il Mac scarica. Così il Comando resta semplice e non fa download pesanti dal telefono.

### 6. Costi
- Mac di casa: 0 € in più (elettricità: stima bassa, non misurata [NV]).
- Raspberry Pi: hardware una tantum, circa 50–100 € [NV].
- Vecchio Android con Termux: 0 € (hardware in disuso), ma richiede alimentazione e rete sempre attive.
- Cloudflare Tunnel: gratuito per uso personale dagli snippet e dalla nota in 06; limiti non verificati [NV].
- a-Shell, Comandi Rapidi, Mac: 0 € (vedi `docs/knowledge/costi.md`; nessuna voce nuova da aggiungere per ora).
- VPS: vedi `02-open-source.md`, circa 4–6 €/mese [NV], da evitare per ora.

## Novità e tendenze
- a-Shell è diventato il modo più citato per portare yt-dlp su iPhone; guide e repo nel 2026 lo confermano [V da snippet].
- I Comandi Rapidi per reel su RoutineHub cambiano spesso; le classifiche 2026 li mostrano ma non verificano il funzionamento su iOS 26 [NV].
- La community parla di blocchi per IP di datacenter più che di IP domestici [V dalle fonti, NV sulla proporzione].

## Cosa consiglio
1. **Non costruire la fase 1 sull'iPhone.** Il telefono va bene per condividere il link, non per scaricare a orario.
2. **Mac di casa come host di download**, con yt-dlp e launchd, a bassa frequenza, solo reel pubblici, senza login.
3. **Piano B:** Raspberry Pi o vecchio Android con Termux, se il Mac dorme troppo.
4. **Il Comando Rapido manda solo il link** al Worker: nessun download dal telefono. Il Worker poi accoda il lavoro.
5. **Non usare** Pythonista, iSH, Scriptable per yt-dlp: nessun dato recente.
6. **Non usare** downloader RoutineHub di terzi per il flusso automatico: dipendono da servizi che cambiano e non si possono verificare dal telefono di un tester.

## Ricetta passo-passo (da provare con 3 reel pubblici)
1. Sul Mac: installare yt-dlp (`brew install yt-dlp` o `pip install -U yt-dlp`) e annotare il percorso completo con `which yt-dlp`.
2. Provare un reel pubblico di un creator della lista, **in anonimo** (nessun cookie), con formato mp4: `yt-dlp -f "mp4" -o "~/yt-dlp-out/%(id)s.%(ext)s" <URL>`. Annotare esito e codice di errore.
3. Ripetere con `--impersonate chrome` se serve (vedi `02-open-source.md`).
4. Creare uno script `scarica.sh` che legge una lista di link, fa una pausa di 10–30 secondi tra un download e l'altro, e invia il file o il link al Worker. Nessuna credenziale nello script: il token del Worker va in una variabile d'ambiente locale, non nel repo.
5. Creare il plist in `~/Library/LaunchAgents/` con `StartInterval` 3600, caricarlo con `launchctl load -w`, controllare i log.
6. Impostare il Mac in modo che non dorma quando è collegato alla corrente.
7. Su iPhone: creare un Comando "Condividi" che invia solo il link al Worker (POST JSON). Testare con un reel pubblico.
8. Dopo 3–5 giorni annotare: quanti download riusciti, quanti 429, quanti minuti di ritardo. Solo allora decidere il volume.
9. Se compaiono 429 ripetuti, fermare il job per 24 ore e rivalutare (non cambiare IP a caso).

Il segreto del Worker non va scritto in questo file né nel repo (il repo è pubblico, vedi regole in CLAUDE.md).

## Ricerche non completate (da fare nella seconda passata)
- Apple: guida Shortcuts completa su "Chiedi prima di eseguire" e limiti (pagina non raggiungibile).
- Comando Rapido POST multipart con mp4: esempi concreti su RoutineHub o forum.
- Limite memoria dei Comandi Rapidi con file da decine di MB.
- Cloudflare: piano gratuito di Tunnel e limiti (pagina non raggiungibile).
- Caso concreto di Mac che dorme durante job launchd su macOS 26.
- Discussioni recenti (2026) su 429 o blocchi IP residenziali per Instagram anonimo (yt-dlp e instaloader issues).
- Stato di R⤓Download, DTikTok e Instagram Download su iOS 26.

## Fonti
- FairyTailzMI6/yt-dlp-ios (letto con WebFetch): https://github.com/FairyTailzMI6/yt-dlp-ios
- tucomel/yt-dlp-ios (snippet di ricerca): https://github.com/tucomel/yt-dlp-ios
- yt-dlp su a-Shell, wiki community (snippet): https://lr.us.psf.lt/r/youtubedl/wiki/howdoiinstallytdlpinashellonios
- Guida Instructables, yt-dlp su iPhone con a-Shell (snippet): https://www.instructables.com/Download-YouTube-Videos-or-Extract-MP3s-on-IPhone-
- GIGAZINE, a-Shell, 1 giugno 2026 (snippet): https://gigazine.net/gsc_news/en/20260601-a-shell/
- Apple, Shortcuts, automazioni personali (snippet, pagina non aperta): https://support.apple.com/guide/shortcuts/enable-or-disable-a-personal-automation-apd602971e63/5.0/ios/15.0
- Apple, Shortcuts iOS 26, novità (snippet): https://support.apple.com/en-gb/125148
- Apple Discussions, limiti delle automazioni (snippet): https://discussions.apple.com/thread/256157859
- Apple Developer Forums, App Intents e memoria (snippet): https://developer.apple.com/forums/thread/832257
- RoutineHub tramite classifiche mensili su talk.automators.fm (snippet): https://talk.automators.fm/t/monthly-top-shortcuts-on-routinehub-2026-03-01/19102
- Gadget Hacks, TikTok senza filigrana (snippet): https://ios.gadgethacks.com/how-to/download-tiktok-videos-without-watermarks-your-iphone-0384272
- Instaloader, troubleshooting 429 (letto con WebFetch da una copia, nessun testo citato): https://github.com/instaloader/instaloader/blob/master/docs/troubleshooting.rst ; pagina ufficiale non raggiungibile: https://instaloader.github.io/troubleshooting.html
- Guida consumer sui 429 Instagram (snippet, non tecnica): https://app.cyberyozh.com/blog/instagram-scraping-guide/
- Scrapfly, scraping Instagram (snippet): https://scrapfly.io/blog/posts/how-to-scrape-instagram
- DEV Community, IP cloud vs residenziale (snippet): https://dev.to/osovsky/i-was-building-a-cloud-video-service-youtube-turned-me-into-an-ip-trafficker-1l9o
- Eclectic Light, launchd (snippet, 2021): https://eclecticlight.co/2021/09/13/running-software-automatically-using-launchd/
- Gist Pythonista, yt-dlp (snippet, 2021): https://gist.github.com/elepopp/8546243c1d548a335f9551cf0967544c
- Reel-relay e Cloudflare Tunnel: vedi `06-tutorial-casi.md` (già letto nelle passate precedenti).

## Approfondimento ondata 3-bis (2026-12-04)

**Metodo e limiti.** 11 ricerche web più lettura di pagine: `support.apple.com` e `docs.github.com` non si risolvono da questa sessione (errore DNS), quindi le informazioni Apple sono solo snippet [V snippet] o [NV]. Nessun test pratico.

### Tabella rapida (volume, rischio, fragilità)

| Opzione | Volume sostenibile | Rischio IP / account | Fragilità |
|---|---|---|---|
| Mac di casa + yt-dlp + launchd | Pochi reel all'ora, pause tra i download [NV] | IP di casa, anonimo: basso-medio. Si alza con molte richieste [NV] | Media: Mac che dorme, yt-dlp da aggiornare |
| Mac + instaloader anonimo | Pochi profili, a bassa frequenza [NV] | Limiti anonimi più stretti su IP di cloud; casa meglio [V doc instaloader] | Media |
| iPhone: Comando che manda solo il link | Quanti link l'utente condivide | Nessuno sul download; il Worker o il Mac scaricano | Bassa per il link; alta se il Comando fa il download |
| iPhone: Comando che scarica e fa POST | Pochi file, con l'app in primo piano [NV] | Come sopra, più limiti di memoria e timeout | Alta: schermo bloccato, nessun limite documentato |
| a-Shell + yt-dlp (+ curl_cffi) | Pochi reel al giorno [NV] | IP mobile/Wi-Fi di casa; TikTok 403 senza impersonation [NV] | Alta: yt-dlp cambia spesso, 403 diffusi di recente [NV] |
| RoutineHub (Instagram Download, R⤓Download, DTikTok) | Dipende dal servizio terzo | Non verificato; i servizi terzi cambiano [NV] | Alta: non verificati su iOS 26 |
| Raspberry Pi sempre acceso | Come il Mac, senza sonno | Come il Mac | Bassa dopo il setup |

### Dettagli per opzione

**1. Comandi Rapidi.**
- Prendere il link: sì [V]. Scaricare la pagina dall'IP del telefono: sì, ma Instagram e TikTok spesso mostrano muri di login [NV].
- Regex sul JSON: possibile, non verificato [NV].
- POST multipart: Corpo = **Modulo**, campo `file` [V snippet: indieweb, Medium, FileMaker]. Evitare "File" come corpo: spesso non va [V snippet Apple Community].
- Automazioni a orario senza conferma: sì, con "Chiedi prima di eseguire" disattivato [V snippet Apple]. Overnight con telefono in carica: un aneddoto segnala un'automazione mai partita, poi risolta da sola [NV]. Con schermo bloccato: segnalato che non parte [NV].
- Memoria e tempo: non documentati [NV]. Un upload grande può far scadere l'intent intorno ai 30 secondi [NV].

**2. a-Shell + yt-dlp.**
- `curl-cffi` è disponibile in a-Shell [V App Store]. Impersonation su iOS per Instagram e TikTok: non confermata [NV]. TikTok senza impersonation dà 403 (blog), `chrome-131` suggerito [NV].
- Formato: mp4, perché il default può essere .mkv [V GIGAZINE, giugno 2026].
- Lanciare da Comando Rapido: sintassi non trovata [NV]. Pythonista e iSH: da scartare (nessun dato recente).

**3. Mac + launchd.**
- `StartInterval` non recupera le corse perse; `StartCalendarInterval` sì, quando il Mac è di nuovo sveglio [NV, snippet].
- Il Mac che dorme non esegue i job; `caffeinate` vale solo con alimentatore; `pmset -c sleep 0` è permanente [V snippet; NV su macOS 26].
- Launchd non carica la shell: usare percorsi completi di yt-dlp e Python [V].

**4. Rischio blocco IP.** Il messaggio "Please wait a few minutes" è un blocco temporaneo dell'IP, di ore o di un giorno [NV, fonte non tecnica]. Il download anonimo non tocca l'account dell'utente; il login con cookie sì, e va evitato [V regole del progetto].

### Ricetta consigliata
1. Mac di casa, launchd ogni ora, yt-dlp anonimo, mp4, pause di 10-30 secondi, log locale, nessun cookie. Partire con pochi reel al giorno [NV].
2. Mac sempre in corrente con `pmset -c sleep 0` e `caffeinate` nel job.
3. iPhone: Comando "Condividi" che manda **solo il link** al Worker in POST (modulo o JSON). Nessun download sul telefono.
4. Test: 3 reel pubblici; dopo 3-5 giorni contare riusciti, 403, 429 e ritardi, poi decidere il volume.
5. Se compaiono 429 ripetuti: fermare per 24 ore, non cambiare IP a caso.
6. Piano B: Raspberry Pi sempre acceso. Non usare RoutineHub né Pythonista nel flusso automatico.
