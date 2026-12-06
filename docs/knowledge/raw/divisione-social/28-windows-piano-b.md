# Piano B su PC Windows di casa – ricetta passo-passo (2026-12-04)

Tema: far girare il Piano B del brief (yt-dlp anonimo da IP di casa, pianificazione, upload al Worker) su un PC **Windows**, gratis. Ricerca fatta il 2026-12-04 con budget ridotto (13 ricerche web e 2 pagine lette). Le pagine di `learn.microsoft.com` e `instaloader.github.io` **non si sono risolte** da questo ambiente: quanto dipende da loro è [NV].

Legenda: [V] = verificato con fonte primaria o lettura diretta; [NV] = non verificato.

## Sintesi
1. **yt-dlp per Windows, con impersonation, è già pronto con pip.** Il comando `pip install "yt-dlp[default,curl-cffi]"` è nel README ufficiale [V]. Il file `yt-dlp.exe` a 64 bit include curl_cffi; la build `yt-dlp_x86.exe` (32 bit) no [V, README]. Non ho confermato un pacchetto winget [NV].
2. **Il PC non deve trascrivere.** La trascrizione è già su Workers AI (brief, sezione 8). Il PC scarica l'mp4 e lo carica al Worker. Whisper in locale su Windows **non serve** per questo flusso.
3. **Utilità di pianificazione:** si può svegliare il PC e far partire il lavoro anche senza login, ma le segnalazioni di fallimento della sveglia su Windows 11 sono reali [V community, NV entità].
4. **PowerShell per l'upload:** `Invoke-RestMethod -Form` esiste solo in **PowerShell 7** (non nel 5.1 di Windows) [V forum; NV pagina Microsoft, non letta]. Lo script va lanciato con `pwsh.exe`.
5. **Docker/WSL per RSSHub** è pesante (3 GB o più di RAM della VM WSL, segnalazioni utenti [NV]). Da fare solo se serve davvero il percorso TikTok via RSSHub. La route `/tiktok/user` non è stata confermata in questa passata [NV].

## Strumenti e fonti

| Strumento | Cosa fa su Windows | Costo | Stato / note | Fonte |
|---|---|---|---|---|
| **yt-dlp.exe** (release GitHub) | Scarica video; `-U` si aggiorna da solo | 0 € | Include curl_cffi tranne la build x86 [V]. Canale consigliato: `nightly` [V README] | https://github.com/yt-dlp/yt-dlp |
| **yt-dlp via pip** in un venv | Come sopra, con curl_cffi esplicito | 0 € | Aggiornamento: rilanciare il pip [V] | stessa fonte |
| **winget yt-dlp** | Installazione | 0 € | Pacchetto e contenuto non confermati [NV] | — |
| **instaloader** (pip) | Profili Instagram pubblici, anonimo | 0 € | Python 3.8+, `pip install instaloader` [V doc, snippet]. 429: si riprova da soli; riavviare spesso li provoca [V snippet]. Login: i limiti sono più forti, quindi **niente login** [V release note, snippet] | https://pypi.org/project/instaloader/ |
| **gallery-dl** | Alternativa a yt-dlp per alcuni siti | 0 € | Non verificato in questa passata [NV] | — |
| **transcriptor-mcp** (samson-art) | Server MCP per sottotitoli. Richiede Node 22+ e yt-dlp nel PATH. Whisper è **off** di default; `WHISPER_MODE=local` lo attiva [V README] | 0 € (MIT) | **Non serve** al nostro flusso: i sottotitoli TikTok si prendono dal Worker o dal JSON Clockworks | https://github.com/samson-art/transcriptor-mcp |
| **faster-whisper** (pip) | Whisper locale. GPU NVIDIA richiede cuBLAS e cuDNN, altrimenti CPU [snippet] | 0 € | Da tenere come riserva, non nel piano base | https://github.com/SYSTRAN/faster-whisper |
| **whisper.cpp** (build Windows) | Whisper locale senza Python, fallback CPU | 0 € | Build di terzi, non ufficiali [NV] | — |
| **Utilità di pianificazione** | Esegue lo script 1 o 2 volte a settimana | 0 € | Vedi sotto: sveglia, batteria, password | https://learn.microsoft.com/en-us/windows/win32/taskschd/tasksettings-waketorun (snippet) |
| **Power Automate Desktop** | Flussi locali con interfaccia grafica | 0 € su Win 11 | Flussi locali gratis. Esecuzione senza utente e da cloud richiedono Win 11 Pro/Enterprise [V snippet training Microsoft]. Ha azioni per file e Base64 [snippet]. **Utile solo se si preferisce la GUI**; per noi è più complicato di PowerShell | https://learn.microsoft.com/power-automate/desktop-flows/install (snippet) |
| **Stacher** (GUI yt-dlp) | Interfaccia, abbonamenti, più configurazioni yt-dlp | Piano gratuito con prova [NV] | Installa yt-dlp da solo. Nessuna pianificazione Windows documentata [NV]. **Non consigliato**: due strumenti da aggiornare | https://github.com/imsyy/yt-dlp-gui (alternativa) |
| **Seal** | — | — | Solo Android. Non per Windows | — |
| **4K Video Downloader** | — | — | Non cercato in questa passata [NV] | — |
| **Docker Desktop + WSL2** (RSSHub) | Esegue RSSHub in un container | 0 € | Win 11 Home o Pro 21H2+, WSL 1.1.3+, almeno 4 GB RAM [V doc Docker, snippet]. La VM WSL può occupare molta RAM [forum, NV]. Limite con `.wslconfig` (vedi sotto) | https://docs.docker.com/desktop/features/wsl/ |

## Ricetta passo-passo

### Passo 1 – Installare yt-dlp e controllare curl_cffi
Scegliere **una** strada:

**A. Eseguibile** (più semplice): scaricare `yt-dlp.exe` dalla pagina release, mettere in `C:\fitness\` e lanciare:
```powershell
C:\fitness\yt-dlp.exe --version
C:\fitness\yt-dlp.exe --list-impersonate-targets
```
**B. Pip in un ambiente dedicato** (consigliato se si vuole aggiornare con il canale nightly):
```powershell
py -m venv C:\fitness\venv
C:\fitness\venv\Scripts\python.exe -m pip install --upgrade pip
C:\fitness\venv\Scripts\python.exe -m pip install -U "yt-dlp[default,curl-cffi]"
C:\fitness\venv\Scripts\yt-dlp.exe --list-impersonate-targets
```
Nell'elenco cercare la voce `chrome`. **Non** ho confermato che `chrome-146` esista o che risolva il 403 di TikTok: le segnalazioni 2026 parlano anche di `chrome-131` [NV]. Usare il target che compare nell'elenco della propria build.

Aggiornamento: `yt-dlp.exe -U` (exe) oppure rilanciare il comando pip (venv) [V README].

### Passo 2 – Prova anonima di un link pubblico
Su 2 reel pubblici, senza cookie:
```powershell
C:\fitness\yt-dlp.exe --impersonate chrome -f mp4 --no-playlist -o "C:\fitness\out\prova.%(ext)s" "https://www.tiktok.com/@PLACEHOLDER/video/PLACEHOLDER"
```
Annotare esito, codice di errore e tempo. Se TikTok dà 403: cambiare target da `--list-impersonate-targets`, aggiornare yt-dlp, poi riprovare [V snippet: 403 diffusi su build recenti].

### Passo 3 – Installare PowerShell 7 (per `-Form`)
```powershell
winget install --id Microsoft.PowerShell -e
```
Il percorso tipico è `C:\Program Files\PowerShell\7\pwsh.exe` [NV, standard].

### Passo 4 – Script di prova (SENZA segreti)
Salvare come `C:\fitness\scarica.ps1` (fuori dal repo). Il token del Worker **non** va scritto nello script: si legge dalla variabile d'ambiente `INGEST_SECRET`, impostata a parte.

```powershell
# scarica.ps1 - segnaposto, nessun segreto dentro
$ErrorActionPreference = 'Stop'
$yt      = 'C:\fitness\yt-dlp.exe'            # o il percorso del venv
$out     = 'C:\fitness\out'
$lista   = 'C:\fitness\links.txt'             # un link pubblico per riga
$worker  = 'https://WORKER_URL/ingest-file'   # segnaposto
$secret  = $env:INGEST_SECRET                 # impostata fuori dal repo
$logFile = Join-Path $out 'log.txt'

New-Item -ItemType Directory -Force -Path $out | Out-Null
$links = Get-Content -LiteralPath $lista | Where-Object { $_ -match '^https://' } | Select-Object -First 5

foreach ($url in $links) {
    $file = Join-Path $out ([guid]::NewGuid().ToString('N') + '.mp4')
    & $yt --impersonate chrome -f mp4 --no-playlist --max-filesize 30M -o $file $url
    if ($LASTEXITCODE -ne 0 -or -not (Test-Path -LiteralPath $file)) {
        Add-Content $logFile "DOWNLOAD_FAIL $(Get-Date -Format s) $url"
        Start-Sleep -Seconds 30
        continue
    }
    try {
        $form = @{ file = Get-Item -LiteralPath $file; source_url = $url }
        Invoke-RestMethod -Method Post -Uri $worker -Headers @{ 'X-Ingest-Secret' = $secret } -Form $form | Out-Null
        Add-Content $logFile "OK $(Get-Date -Format s) $url"
    } catch {
        Add-Content $logFile "UPLOAD_FAIL $(Get-Date -Format s) $url"
    }
    Remove-Item -LiteralPath $file -ErrorAction SilentlyContinue   # mp4 cancellato dopo l'invio
    Start-Sleep -Seconds (Get-Random -Minimum 15 -Maximum 40)      # pausa tra un download e l'altro
}
```
Note:
- Il nome dell'header (`X-Ingest-Secret`) e i campi del form (`file`, `source_url`) sono **segnaposto**: vanno allineati al `POST /ingest-file` del Worker [da fare].
- Impostare la variabile per l'utente che esegue il task: `setx INGEST_SECRET "valore"` nella sessione PowerShell (il valore non va nel repo né nella cronologia condivisa) [V pratica comune, NV sul comportamento con il task].
- Lanciare con: `pwsh.exe -NoProfile -ExecutionPolicy Bypass -File C:\fitness\scarica.ps1`.

### Passo 5 – Pianificare il task (con sveglia)
Creare il task da PowerShell 7 come amministratore, senza password nel comando:
```powershell
$action   = New-ScheduledTaskAction -Execute 'C:\Program Files\PowerShell\7\pwsh.exe' `
            -Argument '-NoProfile -ExecutionPolicy Bypass -File "C:\fitness\scarica.ps1"'
$trigger  = New-ScheduledTaskTrigger -Weekly -DaysOfWeek Monday,Thursday -At 7:30am
$settings = New-ScheduledTaskSettingsSet -WakeToRun -StartWhenAvailable -AllowStartIfOnBatteries
Register-ScheduledTask -TaskName 'FitnessIngest' -Action $action -Trigger $trigger `
                       -Settings $settings -RunLevel Limited
```
Poi, nella finestra **Utilità di pianificazione** → task `FitnessIngest` → Proprietà:
1. Scheda **Generale**: selezionare "Esegui indipendentemente dalla connessione dell'utente". Windows chiede la password: inserirla lì, **non** nello script [V Microsoft, snippet].
2. Scheda **Condizioni**: "Riattiva il computer per eseguire l'attività" attivo [V]. Se il PC è un portatile, lasciare "Avvia l'attività solo se il computer è collegato alla corrente" **disattivato**, altrimenti il task salta sulla batteria [V snippet].
3. **Test:** mandare il PC in sospensione, impostare il task a 2 minuti nel futuro, e controllare il mattino dopo il file `log.txt`. La sveglia su Windows 11 può fallire [V segnalazioni Microsoft Q&A, NV frequenza]: se succede, provare la combinazione "Non memorizzare la password" con "Riattiva" (workaround di community, [NV]).
4. **Attenzione:** con "Non memorizzare la password" il task non ha accesso alle risorse di rete condivise. Un upload HTTPS pubblico dovrebbe andare, ma va provato [NV]. Usare sempre percorsi locali (`C:\...`), non unità mappate o UNC.

### Passo 6 – (Opzionale) RSSHub con Docker per TikTok
Solo se il percorso diretto di yt-dlp non regge.
1. Installare Docker Desktop con backend WSL2 [V doc Docker].
2. Limitare la RAM della VM WSL: creare `%UserProfile%\.wslconfig` con:
   ```ini
   [wsl2]
   memory=2GB
   processors=2
   ```
   Poi riavviare WSL (`wsl --shutdown`) [V doc Docker, snippet: la proprietà `memory` esiste; il valore è un esempio].
3. Avviare: `docker run -d --name rsshub -p 127.0.0.1:1200:1200 diygod/rsshub` [V doc, snippet]. Il binding su `127.0.0.1` evita di esporre la porta in rete.
4. Controllare la route TikTok in `http://127.0.0.1:1200` (non confermata [NV]).

## Rischi e volumi
- **Blocco IP di casa:** basso se anonimo e a basso volume [V brief, NV entità]. Il messaggio "Please wait a few minutes" è un blocco temporaneo di ore o un giorno [NV, fonte non tecnica].
- **Volume consigliato:** al massimo 5 link per esecuzione, 2 esecuzioni a settimana (come da task sopra). Il brief parla di 10–30 video al giorno: per partire, meglio meno [NV, prudenza].
- **Non usare login né cookie** (regole del progetto). Un account reale non deve entrare nel PC.
- **Cambi di prezzo e rotture:** yt-dlp cambia spesso; se la prova del passo 2 fallisce due volte, aggiornare prima di cambiare strategia.
- **Costi:** 0 € su Windows (PC già in casa). Elettricità non misurata [NV]. Nessuna voce nuova in `docs/knowledge/costi.md`.
- **Legale:** come da brief, rischio contrattuale e non penale; uso personale. Non è un parere legale.

## Cosa non ho potuto verificare
- Pagine Microsoft Learn (Invoke-RestMethod, Utilità di pianificazione) e instaloader.github.io: non risolte da questo ambiente. Sono da leggere quando la rete sarà consentita.
- Nessun pacchetto winget per yt-dlp confermato.
- `chrome-146` come target funzionante per TikTok: [NV], in contrasto con il brief che lo indica come funzionante.
- Route `/tiktok/user` di RSSHub: [NV].
- transcriptor-mcp: data dell'ultimo commit non visibile [NV]; ininfluente per il piano base.
- 4K Video Downloader e gallery-dl: non cercati.

## Fonti
- yt-dlp (README, letto con WebFetch): https://github.com/yt-dlp/yt-dlp
- yt-dlp, release notes (snippet): https://github.com/yt-dlp/yt-dlp/releases
- transcriptor-mcp (README, letto con WebFetch): https://github.com/samson-art/transcriptor-mcp
- faster-whisper (snippet): https://github.com/SYSTRAN/faster-whisper
- Microsoft, WakeToRun (snippet): https://learn.microsoft.com/en-us/windows/win32/taskschd/tasksettings-waketorun
- Microsoft, Invoke-RestMethod (snippet, pagina non letta): https://learn.microsoft.com/powershell/module/Microsoft.PowerShell.Utility/Invoke-RestMethod
- Instaloader, installazione e troubleshooting (snippet): https://instaloader.github.io/installation.html ; https://instaloader.github.io/troubleshooting.html (non risolto)
- Power Automate per desktop, installazione (snippet): https://learn.microsoft.com/power-automate/desktop-flows/install
- Docker Desktop, WSL2 (snippet): https://docs.docker.com/desktop/features/wsl/ ; https://docs.docker.com/desktop/install/windows-install/
- Stacher (snippet): https://www.softpedia.com/get/Internet/Download-Managers/Stacher.shtml
- RSSHub, Docker (snippet): https://docs.rsshub.app/deploy/config
