---
tipo: fonte
aggiornato: 2026-12-06
fonti: [raw/divisione-social/18-ip-residenziale-iphone-mac.md]
stato: attuale
---

# IP residenziale: iPhone o computer di casa per scaricare i reel

**In breve**
- Obiettivo: far scaricare i reel e i video TikTok di creator pubblici da un IP di casa, non da un datacenter.
- Nota del capo divisione: l'utente ha un PC Windows. Le ricette launchd del testo vanno lette come Utilità di pianificazione di Windows più PowerShell (Piano B del brief).
- iPhone: può scaricare con a-Shell e yt-dlp, ma un job a orario in background non è affidabile. Il telefono va usato solo per inviare il link.
- Comandi Rapidi di terze parti (RoutineHub) cambiano spesso e non sono verificati su iOS 26: riserva, non base.
- Il rischio di blocco dell'IP di casa è minore che sul datacenter, ma reale. Molte richieste anonime dallo stesso IP sono il rischio principale.
- Ricerca: circa 11 query, nessun test pratico. Pagine Apple e GitHub non raggiungibili.

**Dati chiave**

| Dato | Valore | [V]/[NV] | Data |
|---|---|---|---|
| yt-dlp su a-Shell (iPhone) | Funziona secondo più guide. Il formato predefinito può essere .mkv: meglio mp4 | [V] (guide, GIGAZINE 1 giugno 2026). Funzionamento reale: [NV] | 2026-12-04 |
| Automazioni personali iOS 26 | Partono senza conferma solo su alcuni trigger (Ora del giorno, Sveglia, Sonno, Caricatore, Batteria). Non Wi-Fi, Messaggi, Email | [V] (snippet Apple). Pagina intera non letta | 2026-12-04 |
| Automazione con schermo bloccato | Segnalata come non partente | [NV] | 2026-12-04 |
| launchd (Mac) | StartInterval 3600 per una corsa all'ora. StartCalendarInterval per orari fissi. Usare percorsi completi | [V] (community Apple, blog del 2021) | 2026-12-04 |
| Mac in sospensione | Il job non parte. caffeinate vale solo con alimentatore. pmset -c sleep 0 è permanente | [V] (snippet). macOS 26: [NV] | 2026-12-04 |
| Messaggio "Please wait a few minutes" | Blocco temporaneo dell'IP: ore, fino a 24 ore | [NV] (fonte non tecnica) | 2026-12-04 |
| Volume prudenziale | Pochi reel, qualche decina al giorno, pause di 10-30 secondi. Segnalati "Too many queries" anche a circa 110 richieste all'ora | [NV] | 2026-12-04 |
| instaloader e IP cloud | IP di cloud, VPN e proxy pubblici: limiti anonimi più stretti. IP di casa non citato | Citazione: [V] (doc). Effetto: [NV] | 2026-12-04 |
| Upload multipart da Comandi Rapidi | Corpo "Modulo", campo file. Il corpo "File" spesso non funziona | [V] (snippet). Prova reale: [NV] | 2026-12-04 |
| Costi | 0 euro per Mac o PC di casa, a-Shell, Comandi. Raspberry Pi: 50-100 euro una tantum | Raspberry: [NV] (prezzo di mercato) | 2026-12-04 |
| Cloudflare Tunnel | Gratuito per uso personale (snippet). Limiti non verificati | [NV] | 2026-12-04 |

**Conclusioni e raccomandazioni della fonte**
- Non costruire la fase 1 sull'iPhone. Il telefono serve a condividere il link.
- Host di download a casa (computer acceso, job a bassa frequenza, solo reel pubblici, senza login).
- Piano B: Raspberry Pi o vecchio Android con Termux, se il computer dorme troppo.
- Il Comando Rapido manda solo il link al Worker in POST. Nessun download dal telefono.
- Non usare Pythonista, iSH, Scriptable né i downloader RoutineHub nel flusso automatico.
- Test: 3 reel pubblici. Dopo 3-5 giorni contare download riusciti, 403 e 429. Se i 429 si ripetono, fermare per 24 ore, senza cambiare IP a caso.

**Correzioni successive**
- **Nota del capo divisione (2026-12-04):** l'utente ha un PC Windows, non un Mac. Il resto del testo è scritto per macOS.
- **Nota v4 (2026-12-04):** la ricetta Windows è nei dossier 28 e 46 e nel brief.
- **Approfondimento ondata 3-bis (2026-12-04):**
  - Tabella di volume e rischio: Mac o PC di casa con launchd (o Task Scheduler) è il piano consigliato.
  - TikTok senza impersonation dà 403 (blog, [NV]). Suggerito chrome-131.
  - yt-dlp su a-Shell: 403 diffusi dal 17 agosto 2026 (segnalazione blog, [NV]).
  - Un IP di casa è meglio di un datacenter, ma non è stato testato.

**Pagine wiki collegate**
- [Instagram](../entita/instagram.md), [TikTok](../entita/tiktok.md), [yt-dlp](../entita/yt-dlp.md)
- [Comando rapido iOS](../entita/comando-rapido-ios.md), [PC Windows](../entita/pc-windows.md), [Blocco IP datacenter](../concetti/blocco-ip-datacenter.md)
- [Termini e rischi legali](../concetti/termini-e-rischi-legali.md), [Piano test utente](../analisi/piano-test-utente.md), [Costi](../costi.md)

**Fonte grezza**
- [18-ip-residenziale-iphone-mac.md](../../raw/divisione-social/18-ip-residenziale-iphone-mac.md)
