# Piano di test per l'utente – 2026-12-04

Cosa provare, in che ordine e cosa mi serve da te, per passare dalla ricerca all'app. Nessun test richiede l'account Instagram/TikTok principale. Tempi stimati tra parentesi.

## Fase 1 – Subito, senza account social (30 minuti)
1. **Token Apify** (10 min): crea un account gratuito su apify.com, senza carta. Settings → API & Integrations → copia il token e incollalo nelle impostazioni del coach nell'app, **mai** in chat o nel repo.
   - Alla prima run controllo i nomi dei campi (`videoUrl`, `videoMeta.subtitleLinks`) e il costo reale per evento di Clockworks.
2. **Decisione su Gemini** (5 min, vedi il punto 0.1 del brief). Scegli tra:
   - (a) attivare la fatturazione in AI Studio con prepagamento di 5–10 $ e cap di progetto a 5 $ (guida in `58`);
   - (b) passare a Workers AI (0 €): Whisper + Gemma 4 + clef.
3. **Permessi per le prove dal vivo** (5 min, dettagli in `09`). Scegli una:
   - il Worker di prova temporaneo su Cloudflare, che cancello subito dopo;
   - gli host nella rete dell'ambiente: `www.instagram.com`, `www.tiktok.com`, `www.youtube.com`, `api.apify.com`, `ai.google.dev`, `developers.facebook.com`, `make.com`, `windsor.ai`, `skool.com`.

## Fase 2 – PC Windows (45 minuti, facoltativa)
1. Installa yt-dlp: `pip install -U "yt-dlp[default,curl-cffi]"`, oppure scarica `yt-dlp.exe` x64.
2. Lancia `yt-dlp --list-impersonate-targets` e mandami l'elenco.
3. Prova su **3 video pubblici** di un trainer: un reel Instagram e due TikTok di Squat University. Il comando:

   ```
   yt-dlp --impersonate chrome --write-subs --skip-download -J <url>
   ```

   Mandami solo se ha funzionato o l'errore (403/429), non i contenuti.
4. Se funziona, estendo `tools/ricerca-trainer/raccogli.py` in modalità **anonima** (oggi usa un account secondario) e con l'invio al Worker in modalità "pull" (`46`).

## Fase 3 – Didascalie via Make (1 ora, facoltativa)
1. Leggi `55-profilo-dedicato-guida.md`. Devi decidere se amministrare la Pagina Facebook dal tuo profilo Facebook personale.
2. Crea il profilo Instagram Creator dedicato e la Pagina Facebook, poi collegali a Make Free con il modulo "Watch public user posts" su **1 solo creator** (es. Adam Meakins, che non ha YouTube).
3. Imposto io il webhook verso il Worker. Il Worker filtra le didascalie con `clef-flash` (già provato) e chiede ad Apify solo i reel tutorial.

## Fase 4 – Misure dell'app (4 settimane, automatiche dopo la Fase 1)
- Il Worker marca i reel duplicati di uno Short YouTube e calcola la percentuale per creator. Questa misura sostituisce la verifica che dalla sandbox non è stata possibile.
- Contatore mensile Apify con tetto a 4 $ e allarme sulle run vuote.

## Cosa NON serve
- L'account Instagram o TikTok principale.
- Password condivise con me o con agenti.
- Iscrizioni a Skool (solo lettura personale, se vuoi).
- Abbonamenti: con il Piano A la spesa è 0–3 $/mese (solo Gemini, se scegli l'opzione a).
