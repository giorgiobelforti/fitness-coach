# GitHub Actions come motore gratuito per Instagram e TikTok – ricerca del 2026-12-04

> **Nota v4 (2026-12-04), dal brief del capo divisione:** l'utente ha un **PC Windows**, non un Mac: il runner self-hosted andrebbe su Windows, ma resta sconsigliato. La via consigliata è il "pull" del dossier `46`. Le scelte aggiornate sono in `00-brief-capo-divisione.md`.


Tema: usare GitHub Actions per scaricare o leggere contenuti di Instagram e TikTok (cron, runner, minuti gratuiti, rischi).
Metodo: ricerca web (6 query riuscite, con snippet dei risultati) e tentativo di lettura diretta delle pagine ufficiali.

**Limiti di questa passata (importante):**
- Il budget di ricerca web del turno è esaurito dopo 6 query. Le 14 query pianificate non sono state eseguite. Queste aree restano da fare: limiti di durata dei job, ritardi del cron, pricing 2026 preciso, issue yt-dlp/instaloader con IP di runner, Tor e proxy, Socket report, sicurezza dei log. Sono segnate [NV].
- `docs.github.com` e `github.blog` non si risolvono da questo ambiente (rete della sessione). Le informazioni ufficiali GitHub qui sono solo snippet di ricerca, non pagine lette per intero.
- Nessun test pratico: questo ambiente non può verificare da un IP di runner GitHub.

## Sintesi
1. **Repo pubblico e Actions**: i runner standard su repo pubblici sono gratuiti [V, snippet]. Ma il repo pubblico è un rischio per log, artifact e fork (vedi sotto).
2. **Cron non affidabile**: le workflow programmate di un repo pubblico si disattivano dopo 60 giorni senza attività [V, snippet della documentazione]. I ritardi e i salti del cron sono segnalati dagli utenti, ma non ho confermato la nota ufficiale [NV].
3. **IP di datacenter**: i runner GitHub girano su IP cloud (Azure). Ci sono segnali che Cloudflare e i siti social li trattino peggio di un IP domestico [V, caso Simon Willison Feb 2025, snippet; vendor Apify, indizio]. Per Instagram e TikTok è probabile un blocco o un muro di login [NV, non verificato su issue reali 2025-2026].
4. **Il problema più grave è la sicurezza**: un self-hosted runner su repo pubblico è pericoloso (codice di un fork PR eseguito sulla propria macchina) [V, fonti concordi]. Il runner di casa su repo pubblico è da escludere.
5. **Nessun workflow yt-dlp per TikTok trovato** che funzioni. Non ho trovato prove che Actions scarichi TikTok o Instagram con successo.

## Strumenti/fonti

| Tema | Cosa ho trovato | Stato | Rilevanza per noi |
|---|---|---|---|
| Minuti gratuiti repo pubblico | Runner standard gratuiti su repo pubblici (snippet GitHub) | [V] snippet | Alta: costo 0 se il repo è pubblico |
| Minuti repo privato 2026 | Piani: Free 2.000 min/mese, Pro 3.000 (cifre precedenti, da verificare). Un blog terzo dice che da fine ottobre 2026 ci sarebbe un "pool" in dollari (Free $12, Pro/Team $18, Enterprise $300) e che Copilot code review consuma minuti da giugno 2026 | [NV] contrastante, nessuna conferma dal sito GitHub | Media: prima di usare un repo privato, verificare il pricing sulla pagina di fatturazione |
| Self-hosted runner: addebito piattaforma | Annunciato un addebito per runner self-hosted su repo privati dal 1 marzo 2026. Stato attuale [NV] | [NV] | Bassa per noi: il runner di casa non deve stare su un repo pubblico |
| Cron (schedule) | Repo pubblico: disattivazione dopo 60 giorni senza attività; re-attivazione manuale o via API; i fork partono con i cron disattivati [V, snippet] | [V] | Alta: serve un "keepalive" o un commit periodico, oppure il job muore in silenzio |
| Cron: ritardi e salti | Thread della community: job programmati saltati senza errore (aneddotico) | [NV] | Alta: non usare Actions per orari precisi |
| Durata massima job | Non verificato in questa passata (valore noto in passato: 6 ore per job su runner GitHub-hosted) | [NV] | Bassa: un download di pochi reel dura pochi minuti |
| Repo pubblico: log e artifact | Log e artifact di un repo pubblico sono leggibili da chiunque, anche senza login [NV, da verificare] | [NV] | Alta: il download di contenuti altrui finisce in chiaro |
| Termini GitHub (AUP) | Lo scraping non è vietato in sé. La policy regola l'uso dei dati (Privacy Statement), vieta il bulk automatico eccessivo e lo spam. Testo letto da una copia archiviata; il testo attuale [NV] | [V] archivio / [NV] attuale | Media: non usare l'account GitHub per scraping massivo di terzi |
| yt-dlp + TikTok in Actions | Nessun workflow funzionante trovato. Il fork di un workflow TikTok con yt-dlp ha manutenzione incerta | [NV] | Media: se si prova, usare yt-dlp fissato a una versione |
| yt-dlp: setup action | `AnimMouse/setup-yt-dlp` installa yt-dlp nel runner (action composita). Aria2 è già presente nei runner | [V] snippet | Bassa: utile solo per test |
| instaloader da runner | Snippet e post vendor: il runner rischia login richiesto o muro anti-bot anche su profili pubblici [NV] | [NV] | Alta: se il runner è bloccato, nulla funziona |
| Sicurezza: tag di action compromesse | Un report di Socket segnala due action compromesse ripristinate con tag malevoli. Consiglio: fissare le action a uno SHA completo [V, snippet secondario] | [V] | Alta se si usano action di terzi |
| Self-hosted runner su repo pubblico | Un fork può far eseguire codice sul proprio runner tramite PR. Una PR "innocua" fa da cavallo di Troia. I runner mantengono stato tra i job. GitHub sconsiglia l'uso su repo pubblici [V, fonti concordi, Equinor, Poutine, Palo Alto, Datadog, SecurityWeek] | [V] | Critica: vietato su repo pubblico |
| Self-hosted runner di casa come soluzione | Il PC di casa con IP residenziale è la combinazione più interessante, ma solo su un repo privato dedicato, senza fork e senza PR esterne. Costo: 0 se il PC è già acceso [NV sul pricing] | [NV] | Media: meglio il cron locale descritto in 02-open-source.md |
| Tor dentro Actions | Non verificato | [NV] | Bassa: gli exit node Tor sono spesso bloccati o sfidati; è uso ai limiti dei termini |
| Proxy gratuiti dentro Actions | Non verificato. Sconsiglio: i proxy pubblici gratuiti possono leggere o alterare il traffico, e le credenziali di sessione finirebbero lì | [NV] | Da evitare |
| Tailscale exit node | Usato da Simon Willison (Feb 2025) per uscire da un IP non datacenter quando Cloudflare bloccava i runner. È una soluzione tecnica con un nodo casalingo, non gratuita in senso pieno | [V, snippet] | Media: dipende da un PC acceso |

## Dettagli

### Repo pubblico o privato
- **Pubblico**: runner standard gratuiti, ma log e artifact pubblici, fork con cron disattivati, rischio di PR malevole su self-hosted. Il repo di questo progetto è pubblico (regola del CLAUDE.md): nessun segreto, nessun dato personale.
- **Privato separato**: i minuti sono limitati e il pricing 2026 non è confermato [NV]. Un repo privato dedicato solo al download (senza dati personali) eviterebbe la pubblicazione dei log, ma i minuti vanno verificati prima.

### IP dei runner e blocchi
- I runner GitHub-hosted usano IP cloud. Cloudflare e i siti social rispondono spesso con sfide o muri di login a questi IP. Il caso Simon Willison (2025) riguarda un altro scraper, ma descrive lo stesso meccanismo.
- Apify, che scarica da suo IP, è la scelta già in uso nel progetto (vedi `../social-instagram-tiktok.md`). Il vendor dice che un IP datacenter viene bloccato per più tempo [indizio, non verificato].

### Login e account
- Instaloader e yt-dlp con cookie di un account reale portano a rischio di ban. Mettere la sessione in un secret di Actions non riduce il rischio: l'IP resta quello del runner. Non usare l'account principale (regola del progetto).

## Novità e tendenze
- I runner GitHub restano gratuiti su repo pubblici, ma il modello di costo sui repo privati cambia nel 2026 [NV].
- Le supply chain attack su action di terzi sono in aumento: fissare le versioni a SHA.
- Le issue yt-dlp e instaloader del 2026 sono in `02-open-source.md`: lì non c'è alcun riferimento a GitHub Actions.

## Cosa consiglio
1. **Non usare GitHub Actions per scaricare Instagram o TikTok**. L'IP è di datacenter, il cron è inaffidabile, e i log di un repo pubblico espongono il download. Non è stato dimostrato che funzioni.
2. **Non usare un self-hosted runner su questo repo pubblico**. Mai, per nessun motivo.
3. **Se si vuole provare comunque**: repo privato dedicato, senza fork, senza PR esterne, action fissate a SHA, yt-dlp fissato a una versione, un solo reel di test, e annotare esito e codici di errore qui.
4. **Strada più sicura**: il PC di casa con cron locale (vedi `02-open-source.md`), con Apify come fonte principale.
5. **Da fare con una nuova sessione** (quando ci sono più query): durata job, ritardi cron, pricing 2026 preciso, issue con IP di runner, Socket report, Tor e proxy.
6. **Costo**: 0 € se il repo è pubblico e si usa solo il PC di casa. Un repo privato va controllato sulla pagina di fatturazione GitHub prima di decidere.

## Fonti
- Ricerca web (snippet, 6 query): GitHub docs "How use of GitHub Actions is measured" (https://docs.github.com/en/billing/concepts/product-billing/github-actions) – letta come snippet, non in pagina intera
- GitHub changelog Dec 2025 pricing (https://github.blog/changelog/2025-12-16-coming-soon-simpler-pricing-and-a-better-experience-for-GitHub-Actions/) – snippet, non letto
- Blog terzo sul pricing 2026 (https://dev.to/kalemi/github-actions-pricing-changes-in-2026-4g0j) – fonte secondaria, non confermata
- Disabilitazione automatica dei cron (https://docs.github.com/en/actions/how-tos/manage-workflow-runs/disable-and-enable-workflows) – snippet
- Thread community cron (https://github.com/orgs/community/discussions/185355) – aneddotico
- Simon Willison, Tailscale e GitHub Actions, 23 feb 2025 (https://simonwillison.net/2025/Feb/23/tailscale-github-actions/) – snippet
- Apify, Instagram e IP datacenter (https://blog.apify.com/scrape-instagram-python/) – vendor
- AUP GitHub (https://docs.github.com/en/site-policy/acceptable-use-policies/github-acceptable-use-policies) – snippet, copia archiviata per alcune clausole
- SecurityWeek, attacco CI/CD su self-hosted (https://www.securityweek.com/major-it-crypto-firms-exposed-to-supply-chain-compromise-via-new-class-of-ci-cd-attack/)
- Poutine, regola pr_runs_on_self_hosted (https://boostsecurityio.github.io/poutine/rules/pr_runs_on_self_hosted)
- Equinor, linee guida runner (https://appsec.equinor.com/guidelines/gh-actions-runners)
- StepSecurity, difesa dei repo pubblici (https://stepsecurity.io/blog/defend-your-github-actions-ci-cd-environment-in-public-repositories)
- Community GitHub, self-hosted su repo pubblici (https://github.community/t/self-hosted-runner-security-with-public-repositories/17860)
- AnimMouse/setup-yt-dlp (https://awesome.ecosyste.ms/projects/github.com%2Fanimmouse%2Fsetup-yt-dlp) – snippet
- Socket, action compromesse (https://socket.dev/npm/package/soclip-cli) – snippet, da verificare

## Approfondimento ondata 3-bis (2026-12-04)

**Metodo e limiti.** Usate 11 ricerche web (budget esaurito) più lettura di pagine GitHub. `docs.github.com` non si risolve da questa sessione (errore DNS): le informazioni ufficiali sono solo snippet di ricerca, quindi tutto è [V snippet] o [NV]. Nessun test pratico su runner reale.

### A. Self-hosted runner sul Mac di casa
- **Installazione.** Il runner si registra con `config.sh`; `--ephemeral` lo fa lavorare su un solo job e poi si rimuove. Come servizio si avvia con `svc.sh`, ma i passaggi specifici per macOS non sono verificati [NV].
- **Sicurezza.** OWASP sconsiglia i self-hosted su repo pubblici: chiunque apra una PR da un fork può far girare codice sul runner. Fonti concordi: OWASP, Equinor, Palo Alto Cortex, GitHub docs [V snippet]. Su un repo **privato** senza fork e senza collaboratori esterni il rischio scende, ma resta: il runner gira con i permessi dell'utente e può toccare file e rete di casa. Mitigazione: utente macOS separato e nessuna credenziale personale nel job.
- **Il runner prende i job se il Mac dorme?** No. Il runner deve essere online. Con il Mac in sospensione il job resta in coda, poi scade o non parte [V logica; NV sul tempo di scadenza]. `caffeinate` impedisce il sonno solo con alimentatore collegato. `pmset -c sleep 0` lo rende permanente. Un risveglio programmato con `pmset` può svegliare il Mac prima del job [V snippet; NV su macOS 26].
- **Minuti gratuiti.** I runner self-hosted non consumano i minuti dei runner GitHub-hosted [V snippet]. L'addebito di 0,002 $/min per i self-hosted, annunciato per il 1 marzo 2026, è stato **rinviato** da GitHub nel changelog [V snippet, data nuova non trovata]. Un blog terzo di novembre 2026 dice che non è ancora in vigore [NV]. Il "pool in dollari" citato da un blog terzo non è verificato.
- **Cron di GitHub.** Ritardi di 5-30 minuti sono normali; ci sono aneddoti di 8-14 ore di ritardo e di job saltati senza errore [NV, community]. Nei repo pubblici il cron si disattiva dopo 60 giorni senza attività [V, già nel file]. L'orario è UTC.
- **Confronto con un semplice launchd.** Un launchd sul Mac fa lo stesso lavoro senza GitHub: niente rischio di job esterni, niente cron inaffidabile, nessun limite. Manca solo la cronologia dei job. Per uno script di download è la scelta più semplice e sicura. Il runner Actions ha senso solo se serve la cronologia, e su repo privato dedicato.
- **Volume sostenibile.** Pochi job al giorno, un runner per repo (prudenziale, [NV]).
- **Fragilità.** Alta: Mac che dorme, aggiornamenti di macOS che fermano il servizio, runner offline senza avviso, token di registrazione da rinnovare [NV sulla durata].

### B. Comandi Rapidi iOS
1. **Prendere il link condiviso:** sì, con Condividi → Comando [V].
2. **Scaricare la pagina dall'IP del telefono:** "Ottieni contenuti dell'URL" fa richieste GET dall'IP del telefono [V logica, snippet Apple]. Instagram e TikTok spesso rispondono con muro di login o pagine JavaScript senza dati utili [NV].
3. **Estrarre l'mp4 con regex dal JSON:** fattibile con le azioni di testo di Comandi Rapidi, ma non ho trovato un esempio verificato [NV].
4. **POST multipart al Worker:** si fa con Corpo della richiesta = **Modulo** e un campo `file` [V snippet: indieweb, Medium, blog FileMaker]. Pitfall: scegliere "File" come corpo spesso non funziona per il multipart; l'header Content-Type viene ignorato in alcuni casi [V snippet Apple Community]. Il Worker deve accettare multipart.
- **Esempi 2025-2026:** esistono downloader su RoutineHub (Instagram Download, R⤓Download, DTikTok) ma non verificati su iOS 26. Esempi di upload multipart trovati: blog e wiki indieweb, non RoutineHub [NV].
- **Automazioni "Ora del giorno" senza conferma.** Con "Chiedi prima di eseguire" disattivato possono partire da sole [V snippet Apple]. Di notte con l'iPhone in carica: un thread di sviluppatori segnala un'automazione delle 6 che non è mai partita con telefono in carica su Wi-Fi, poi risolta da sola [NV, aneddoto]. Con schermo bloccato: segnalato che non parte; esiste un'opzione "Consenti esecuzione con schermo bloccato" [NV, versione].
- **Limiti di tempo e memoria.** Non documentati [NV]. Apple dice che i Comandi con molto contenuto o file grandi possono dover restare aperti per finire [V snippet]. Un upload grande può far scadere l'intent intorno ai 30 secondi [NV].
- **Fragilità.** Alta. Non affidare a un Comando notturno il download di file: il telefono può interrompersi senza errore.

### C. a-Shell + yt-dlp
- **curl_cffi / impersonate.** a-Shell pubblica `curl-cffi` come pacchetto Python [V, App Store]. Non ho trovato conferme che `--impersonate` funzioni su iOS per Instagram o TikTok [NV]. Per TikTok un blog segnala 403 immediati senza impersonation e suggerisce `chrome-131` [NV]. Per Instagram nessuna fonte yt-dlp specifica [NV].
- **Formato.** Il download predefinito può salvarsi in .mkv, che l'app File non riproduce: usare mp4 [V, GIGAZINE, giugno 2026].
- **Lanciare da Comando Rapido.** Non ho trovato una sintassi documentata per lanciare a-Shell da Comandi Rapidi [NV]. L'x-callback `run-shortcut` serve a chiamare un Comando da un'app, non il contrario [V snippet Apple].
- **Volume sostenibile.** Pochi reel al giorno, pause di 10-30 secondi [NV, prudenziale].
- **Fragilità.** Alta: yt-dlp cambia spesso; una segnalazione (blog) parla di 403 diffusi dal 17 agosto 2026 senza modifiche da parte degli utenti [NV]. Gli IP datacenter ricevono più 403 [V vendor/blog]; un IP di casa è meglio, ma non testato.

### Ricetta consigliata (Divisione Social)
1. Mac di casa con **launchd** (non GitHub Actions): job ogni ora, yt-dlp anonimo, mp4, pause tra i download, log locale.
2. Mac in corrente con `pmset -c sleep 0`, più `caffeinate` nel job. Scrivere su una cartella dedicata.
3. iPhone: un Comando "Condividi" che manda **solo il link** al Worker in POST. Nessun download sul telefono.
4. Prova con 3 reel pubblici di creator della lista; annotare esito e codici di errore.
5. GitHub Actions solo come cronologia opzionale: repo **privato** dedicato, senza fork, action fissate a SHA. **Mai** sul repo pubblico di questo progetto.
6. Nessun cookie né account reale.
