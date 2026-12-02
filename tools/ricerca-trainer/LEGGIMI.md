# Raccolta trascrizioni dei trainer (Windows)

Lo script scarica i **sottotitoli dei video YouTube** dei trainer scelti, solo quelli che parlano dei nostri esercizi. Per i video brevi salva anche qualche **fotogramma**. Alla fine crea il file `risultati-trainer.zip`, da mandare a Claude.

I trainer sono Jeff Nippard, Mike Israetel, Aaron Horschig, Mike Reinold, Bret Contreras, Doctor Jo, Kelly Starrett, Ariele Foster e Jules Mitchell. Puoi modificarli in `trainer.json`.

## 1. Installazione (una volta sola, circa 5 minuti)

Apri **Prompt dei comandi**: premi Start, scrivi `cmd` e premi Invio. Poi incolla questi comandi uno alla volta:

```
winget install -e --id Python.Python.3.12
winget install -e --id Gyan.FFmpeg
winget install -e --id DenoLand.Deno
```

- **Python** fa girare lo script.
- **FFmpeg** serve per i fotogrammi. È facoltativo.
- **Deno** serve a yt-dlp per leggere YouTube correttamente.

Quando hai finito, **chiudi e riapri** il Prompt dei comandi.

> Se `winget` non funziona, installa Python da https://www.python.org/downloads/ e spunta la casella **"Add python.exe to PATH"** durante l'installazione.

## 2. Prova veloce

Estrai la cartella `ricerca-trainer` dove vuoi, per esempio sul Desktop, e fai **doppio clic su `avvia.bat`**.

La prova lavora su 1 trainer e 5 esercizi, con 1 video ciascuno, e dura un paio di minuti. Alla fine mostra un riepilogo. Mandami pure il riepilogo o il file `log.txt` che trovi nella cartella `risultati`.

## 3. Raccolta completa

Dal Prompt dei comandi, nella cartella dello script:

```
cd %USERPROFILE%\Desktop\ricerca-trainer
avvia.bat --tutto
```

Ci vogliono circa 30-60 minuti. Se si interrompe, rilancialo: i video già fatti vengono saltati.

Altre opzioni:

| Comando | Cosa fa |
|---|---|
| `avvia.bat --solo doctor-jo,ariele-foster` | solo alcuni trainer |
| `avvia.bat --max-per-esercizio 5` | più video per esercizio (il valore predefinito è 3) |
| `avvia.bat --fotogrammi 0` | niente fotogrammi |
| `avvia.bat --whisper` | trascrive con l'IA i video senza sottotitoli (vedi sotto) |
| `avvia.bat --instagram 30` | aggiunge gli ultimi 30 reel Instagram per trainer |

## 4. Facoltativo: Whisper e Instagram

**Whisper** trascrive i video che non hanno sottotitoli. È gratis e gira sul tuo computer, ma è lento. Per installarlo:

```
python -m pip install faster-whisper
```

**Instagram** spesso chiede di fare login. Usa un **account secondario**, mai quello principale:

```
instaloader --login NOME_ACCOUNT_SECONDARIO
avvia.bat --instagram 30 --ig-utente NOME_ACCOUNT_SECONDARIO
```

Lo script va piano apposta, con pause tra un reel e l'altro, per non farsi bloccare.

## 5. Cosa mandare a Claude

Il file **`risultati-trainer.zip`**, che trovi nella cartella dello script. Dentro c'è:

- `risultati/<trainer>/<esercizio>/yt_<id>.txt`: titolo, link, descrizione e trascrizione;
- `..._f01.jpg` e seguenti: fotogrammi dei video brevi;
- `indice.csv`: l'elenco di tutto quello che è stato raccolto;
- `riepilogo.json`: quali canali sono stati trovati e quanti esercizi sono coperti.

## Problemi comuni

- **"canale non leggibile"**: l'indirizzo del canale in `trainer.json` potrebbe essere sbagliato. Lo script passa da solo alla ricerca per nome.
- **Errori di YouTube ("Sign in to confirm…")**: aggiorna yt-dlp con `python -m pip install -U yt-dlp` e verifica di aver installato Deno. Poi riprova più tardi.
- **Pochi risultati per un trainer**: dimmelo e correggo il canale o le parole chiave.
