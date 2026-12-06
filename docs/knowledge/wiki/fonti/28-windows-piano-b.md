---
tipo: fonte
aggiornato: 2026-12-06
fonti: [raw/divisione-social/28-windows-piano-b.md]
stato: attuale
---

# Piano B su PC Windows di casa (ricetta passo-passo)

## In breve
- Il Piano B (yt-dlp anonimo da IP di casa, pianificazione, upload al Worker) può girare su un PC Windows gratis.
- yt-dlp con impersonation si installa con pip (`yt-dlp[default,curl-cffi]`), come da README ufficiale.
- Il PC non trascrive: scarica l'mp4 e lo carica al Worker, dove la trascrizione è già prevista su Workers AI.
- La sveglia programmata di Windows 11 può fallire: va provata con un test.
- RSSHub con Docker è pesante e va usato solo se il percorso diretto di yt-dlp non regge.

## Dati chiave

| Dato | Valore | [V]/[NV] | Data |
|---|---|---|---|
| Installazione yt-dlp con impersonation | `pip install "yt-dlp[default,curl-cffi]"`, nel README ufficiale | [V] | 2026-12-04 |
| Build Windows a 64 bit | `yt-dlp.exe` include curl_cffi; la build x86 no | [V] | 2026-12-04 |
| Pacchetto winget per yt-dlp | Non confermato | [NV] | 2026-12-04 |
| Target di impersonation per TikTok | `chrome` nell'elenco; `chrome-146` non confermato, segnalazioni su `chrome-131` | [NV] | 2026-12-04 |
| PowerShell per `Invoke-RestMethod -Form` | Solo PowerShell 7, non la 5.1 | [V] forum, [NV] pagina Microsoft | 2026-12-04 |
| Docker Desktop + WSL2 | Win 11 Home o Pro 21H2+, WSL 1.1.3+, almeno 4 GB RAM | [V] doc Docker | 2026-12-04 |
| RAM della VM WSL | Può occupare 3 GB o più | [NV] | 2026-12-04 |
| Volume consigliato | Al massimo 5 link per esecuzione, 2 esecuzioni a settimana | [NV, prudenza] | 2026-12-04 |
| Costo | 0 € su Windows (PC già in casa). Elettricità non misurata | [NV] | 2026-12-04 |

## Per noi
- Usare yt-dlp.exe (più semplice) o un venv pip (per il canale nightly).
- Lo script di prova non contiene segreti: il token del Worker si legge da una variabile d'ambiente `INGEST_SECRET`.
- Il task pianificato gira con PowerShell 7, due volte a settimana, con "Riattiva il computer" attivo.
- Non usare login né cookie. Un account reale non deve entrare nel PC.
- Se la prova con un link pubblico fallisce due volte, aggiornare yt-dlp prima di cambiare strategia.

## Contraddizioni e dubbi
- `chrome-146` come target funzionante è in contrasto con il brief, che lo indica come funzionante. La fonte lo marca [NV].
- Con "Non memorizzare la password" il task non accede alle risorse di rete condivise. L'upload HTTPS pubblico va provato [NV]. Usare solo percorsi locali.
- Il nome dell'header e i campi del form dello script (`X-Ingest-Secret`, `file`, `source_url`) sono segnaposto: vanno allineati al `POST /ingest-file` del Worker (da fare).
- Pagine Microsoft Learn e instaloader.github.io non risolte dall'ambiente: quanto dipende da loro resta [NV].

## Correzioni successive
Nessuna sezione di verifica o ondata successiva in questa fonte.

## Pagine wiki collegate
- [YouTube](../entita/youtube.md), [TikTok](../entita/tiktok.md), [Instagram](../entita/instagram.md)
- [yt-dlp](../entita/yt-dlp.md), [Instaloader](../entita/instaloader.md), [RSSHub](../entita/rsshub.md), [Cloudflare Workers AI](../entita/workers-ai.md)
- [PC Windows](../entita/pc-windows.md), [PC proxy on demand](../concetti/blocco-ip-datacenter.md)
- [Blocco IP datacenter](../concetti/blocco-ip-datacenter.md), [Termini e rischi legali](../concetti/termini-e-rischi-legali.md)
- [Costi](../costi.md), [Roadmap](../roadmap.md)

## Fonte grezza
[raw/divisione-social/28-windows-piano-b.md](../../raw/divisione-social/28-windows-piano-b.md)
