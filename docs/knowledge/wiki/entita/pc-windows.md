---
tipo: entita
aggiornato: 2026-12-06
fonti: [raw/divisione-social/28-windows-piano-b.md, raw/divisione-social/46-pc-proxy-on-demand.md, raw/divisione-social/18-ip-residenziale-iphone-mac.md, raw/divisione-social/09-permessi-e-limiti.md, raw/divisione-social/61-revisione-brief-v3.md, raw/divisione-social/64-verifica-brief-v5.md, raw/divisione-social/65-piano-test-utente.md, raw/divisione-social/02-open-source.md, tools/ricerca-trainer/LEGGIMI.md, tools/ricerca-trainer/raccogli.py, tools/ricerca-trainer/avvia.bat, tools/ricerca-trainer/trainer.json]
stato: da-verificare
---

# PC Windows di casa

## In breve
- Il PC di casa dell'utente è un **PC Windows**, non un Mac (correzione del 2026-12-04).
- È il **Piano B** a costo zero per i video di Instagram e TikTok: il PC scarica con yt-dlp da IP domestico e carica l'mp4 al Worker.
- Architettura consigliata: **pull**. Il PC chiede la coda al Worker ogni 5–15 minuti. Niente porte aperte, niente dominio.
- Esiste già lo script `tools/ricerca-trainer/` per raccogliere le trascrizioni dei trainer da YouTube. Va esteso e allineato alla strategia.
- Il Piano B non è ancora costruito: mancano `POST /ingest-file` e la coda nel Worker.

## Dati chiave

| Dato | Valore | Fonte | [V]/[NV] | Data |
|---|---|---|---|---|
| Sistema dell'utente | Windows (PC), non Mac | [28](../fonti/28-windows-piano-b.md), [18](../fonti/18-ip-residenziale-iphone-mac.md) | [V] nota del capo divisione | 2026-12-04 |
| yt-dlp con impersonation | `pip install "yt-dlp[default,curl-cffi]"`. `yt-dlp.exe` 64-bit include curl_cffi; la build x86 no | [28](../fonti/28-windows-piano-b.md) | [V] README | 2026-12-04 |
| Pacchetto winget per yt-dlp | Non confermato | [28](../fonti/28-windows-piano-b.md) | [NV] | 2026-12-04 |
| PowerShell per `Invoke-RestMethod -Form` | Serve PowerShell 7, non la 5.1 | [28](../fonti/28-windows-piano-b.md) | [V] forum; pagina Microsoft [NV] | 2026-12-04 |
| Docker Desktop + WSL2 | Windows 11 Home o Pro 21H2+, WSL 1.1.3+, almeno 4 GB RAM. La VM WSL può occupare 3 GB o più | [28](../fonti/28-windows-piano-b.md) | [V] doc Docker; RAM [NV] | 2026-12-04 |
| Frequenza di esecuzione | Pull ogni 5–15 minuti (dossier 46). Due volte a settimana (dossier 28 e brief) | [46](../fonti/46-pc-proxy-on-demand.md), [28](../fonti/28-windows-piano-b.md) | [NV] per la scelta | 2026-12-04 |
| Lease e fallback | Il job torna in coda se il lease di 10 minuti scade. Dopo 2 ore senza successo si passa ad Apify | [46](../fonti/46-pc-proxy-on-demand.md) | [NV] progetto | 2026-12-04 |
| Volume | Massimo 5 link per esecuzione, 2 esecuzioni a settimana | [28](../fonti/28-windows-piano-b.md) | [NV] prudenza | 2026-12-04 |
| Limite di dimensione | `--max-filesize 30M`; allowlist (tiktok.com, instagram.com, youtube.com, youtu.be) | [46](../fonti/46-pc-proxy-on-demand.md) | [NV] scelta di progetto | 2026-12-04 |
| Segreto di upload | `INSTAGRAM_SECRET` no: variabile `INGEST_SECRET`, diversa dal token dell'app, mai nel repo | [28](../fonti/28-windows-piano-b.md), [46](../fonti/46-pc-proxy-on-demand.md) | [V] scelta | 2026-12-04 |
| Costo | 0 € (PC già in casa). Consumo elettrico non misurato | [28](../fonti/28-windows-piano-b.md) | [NV] | 2026-12-04 |
| Script trainer | `avvia.bat`, `raccogli.py`, `trainer.json` (9 trainer), `esercizi.json`. Output: `risultati-trainer.zip` | [LEGGIMI](../../../../tools/ricerca-trainer/LEGGIMI.md) | [V] file nel repo | 2026-12-04 |

## Lo script dei trainer (`tools/ricerca-trainer/`)
- **Cosa fa:** scarica i sottotitoli dei video YouTube dei trainer scelti, solo quelli che parlano dei nostri esercizi. Per i video brevi salva fotogrammi (se c'è FFmpeg). Alla fine crea uno zip da mandare a Claude.
- **Trainer:** Jeff Nippard, Mike Israetel, Aaron Horschig (Squat University), Mike Reinold, Bret Contreras, Doctor Jo, Kelly Starrett, Dr. Ariele Foster, Jules Mitchell (in `trainer.json`; modificabile).
- **Installazione (una volta):** Python 3.12 (`winget`), FFmpeg (facoltativo, per i fotogrammi), Deno (per yt-dlp su YouTube). Il comando `avvia.bat` aggiorna yt-dlp e instaloader a ogni avvio.
- **Opzioni principali:** `--prova` (default se non si passa nulla), `--tutto`, `--solo <id>`, `--max-per-esercizio` (3), `--fotogrammi` (6), `--whisper` (trascrizione locale con faster-whisper, modello "small", circa 500 MB), `--instagram N` (reel Instagram, opzionale), `--ig-utente` (sessione di un account secondario), `--pausa` (2 secondi).
- **Output:** `risultati/<trainer>/<esercizio>/yt_<id>.txt`, fotogrammi `.jpg`, `indice.csv`, `riepilogo.json`, `log.txt`.
- **Regola da rispettare:** lo zip contiene trascrizioni di contenuti protetti. Non va mai committato nel repo pubblico (vedi [Termini e rischi legali](../concetti/termini-e-rischi-legali.md)).

## Per noi
- **Piano B, passi in ordine:** (1) prova con 3 reel o video pubblici da casa, con yt-dlp anonimo, con e senza impersonation; (2) se la prova regge, il Worker crea la coda e `POST /ingest-file`; (3) pianificazione su Windows con "Riattiva il computer" e "Esegui indipendentemente dalla connessione"; (4) misura una settimana (consumo, tempo medio per mp4, errori 403 e 429).
- **Sveglia:** la riattivazione programmata di Windows 11 può non funzionare. Va provata con un test.
- **Solo percorsi locali** per il task, o l'upload pubblico HTTPS va provato [NV] (nota di [28](../fonti/28-windows-piano-b.md)).
- **Nessun login, nessun cookie, nessun account reale sul PC** (regola del progetto).
- **Trascrizione:** il PC non trascrive. Carica l'mp4 e la trascrizione avviene sul Worker con Workers AI (vedi [Workers AI](workers-ai.md)). Lo script dei trainer invece può usare Whisper locale.
- **Rete di sicurezza:** se il PC è spento, il fallback è Apify (vedi [Apify](apify.md)).

## Contraddizioni e dubbi
- **Frequenza:** [46](../fonti/46-pc-proxy-on-demand.md) propone un pull ogni 5–15 minuti. [28](../fonti/28-windows-piano-b.md) e la strategia v5 propongono due esecuzioni a settimana. Va scelto uno dei due regimi.
- **Target `chrome-146`:** [02](../fonti/02-open-source.md) lo dà come funzionante (suffisso `macos-26`). [28](../fonti/28-windows-piano-b.md) lo marca [NV] su Windows. [61](../fonti/61-revisione-brief-v3.md) dice che il suffisso `macos` non è provato su Windows. Va testato sul PC.
- **Account secondario nello script:** [LEGGIMI](../../../../tools/ricerca-trainer/LEGGIMI.md) (sezione 4) consiglia di fare il login con un account secondario per Instagram. [02](../fonti/02-open-source.md) lo sconsiglia. La strategia v5 vuole la modalità anonima. Lo script lo permette, non lo impone.
- **Whisper:** lo script usa Whisper locale (modello "small"). La strategia v5 usa Whisper su Workers AI. Sono due percorsi per lo stesso scopo.
- **Costi:** [costi.md](../costi.md) dice "Mac di casa con yt-dlp: 0 €". È superato: il PC è Windows.
- **Comando PowerShell:** il brief dice `Invoke-RestMethod -Method Post -InFile <mp4>`. Il dossier 28 usa `-Form` e dice che serve PowerShell 7. I nomi di header e campi (`X-Ingest-Secret`, `file`, `source_url`) sono segnaposto: vanno allineati al Worker, cosa non ancora fatta.
- **Test dal vivo:** nessuno. Il dato sull'IP di casa non è stato misurato ([09](../fonti/09-permessi-e-limiti.md), [65](../fonti/65-piano-test-utente.md)).

## Collegamenti
- Wiki: [yt-dlp](yt-dlp.md), [instaloader](instaloader.md), [RSSHub](rsshub.md), [GitHub Actions](github-actions.md), [Apify](apify.md), [Instagram](instagram.md), [TikTok](tiktok.md), [YouTube](youtube.md), [Workers AI](workers-ai.md), [Blocco IP datacenter](../concetti/blocco-ip-datacenter.md), [Termini e rischi legali](../concetti/termini-e-rischi-legali.md), [Strategia social](../analisi/strategia-social.md), [Piano test utente](../analisi/piano-test-utente.md), [Costi](../costi.md).
- Fonti wiki: [02](../fonti/02-open-source.md), [09](../fonti/09-permessi-e-limiti.md), [18](../fonti/18-ip-residenziale-iphone-mac.md), [28](../fonti/28-windows-piano-b.md), [46](../fonti/46-pc-proxy-on-demand.md), [61](../fonti/61-revisione-brief-v3.md), [64](../fonti/64-verifica-brief-v5.md), [65](../fonti/65-piano-test-utente.md).
- Raw: [28](../../raw/divisione-social/28-windows-piano-b.md), [46](../../raw/divisione-social/46-pc-proxy-on-demand.md), [18](../../raw/divisione-social/18-ip-residenziale-iphone-mac.md), [09](../../raw/divisione-social/09-permessi-e-limiti.md).
- Repo: [`LEGGIMI.md`](../../../../tools/ricerca-trainer/LEGGIMI.md), [`raccogli.py`](../../../../tools/ricerca-trainer/raccogli.py), [`avvia.bat`](../../../../tools/ricerca-trainer/avvia.bat), [`trainer.json`](../../../../tools/ricerca-trainer/trainer.json).
