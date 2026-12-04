# GitHub Actions come motore gratuito per Instagram e TikTok – ricerca del 2026-12-04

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
