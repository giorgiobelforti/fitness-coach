# Video degli esercizi con l'utente – ricerca del 2026-12-03

Obiettivo (deciso con l'utente): per ogni esercizio una scheda con **video dell'utente stesso** che esegue il movimento in modo perfetto, sotto **errori comuni / attenzione a** e **consigli dei trainer**. La persona nei video è l'utente. I video restano privati (Cloudflare R2), mai nel repo pubblico.

## Perché il trasferimento di movimento
Il testo→video sbaglia spesso la biomeccanica. Si prende il **movimento** da un clip reale di un trainer che lo esegue bene e l'**aspetto** dalle foto dell'utente. I clip di riferimento vengono dalla Biblioteca: Gemini annota per ogni esercizio `demo {start, end, view}`, cioè il punto in cui il trainer mostra una ripetizione corretta.

## Strumenti (prezzi da snippet, fal.ai non raggiungibile da qui: ricontrollare)
1. **Wan-Animate su fal.ai** (open source), la scelta consigliata.
   - `fal-ai/wan/v2.2-14b/animate/move`: anima la foto col movimento.
   - `.../animate/replace`: tiene scena e attrezzo e sostituisce la persona; ideale col bilanciere.
   - `fal-ai/wan-motion`: retarget dello scheletro, 720p.
   - Prezzi: 0,08 $/s a 720p, 0,06 a 580p, 0,04 a 480p (normalizzato a 16 fps). Self-host su RunPod ~0,1–0,3 $/clip [non verificato].
2. **Kling 3.0 Motion Control**: `fal-ai/kling-video/v3/standard/motion-control` 0,126 $/s (720p), pro 0,168 $/s; Replicate `kwaivgi/kling-v3-motion-control`. Video di riferimento 3–30 s. Migliore con mani e attrezzi; evitare pose a terra o capovolte.
3. Runway Act-Two 0,05 $/s: pensato per la recitazione, non per gesti atletici.
4. Viggle ~0,01 $/s [non verificato], qualità bassa. Luma Ray Modify (prezzo poco chiaro). Veo 3.1 non accetta un video come guida del movimento. **API Sora 2 chiusa il 24/09/2026.**
5. Alternativa 3D: avatar da foto (Meshcapade/Avaturn) + mocap (pacchetti Fab, GVHMR/WHAM da video) in three.js. Gratis da renderizzare ma aspetto da videogioco; ripiego per yoga e esercizi a terra.

## Costo stimato
80 esercizi × 2 angoli × 6 s = 960 s; con i rifacimenti: Wan 720p ~150 $, a 480p ~75 $; Kling Standard ~240 $. Per risparmiare: un angolo solo (laterale) per gli esercizi semplici, partire dagli esercizi del piano attuale (~20–25).

## Controllo qualità
1. MediaPipe Pose su riferimento e risultato, confronto degli angoli (ginocchio, anca, schiena) con DTW; rifare se lo scarto supera 10–15°. Gratis e oggettivo.
2. Gemini con la checklist degli errori della scheda (sì/no). Da solo non basta: lo studio FormCoach mostra feedback a volte inventati.
3. Approvazione dell'utente.

## Nota legale
I Termini di YouTube vietano di scaricare contenuti. Usare un clip come solo riferimento di movimento, in privato, è a basso rischio pratico ma resta contro i ToS. Alternative pulite: un amico o un trainer filma il movimento, oppure animazioni 3D come video guida.

## Foto richieste all'utente
A figura intera, abiti da palestra, laterale e a 45° (anche frontale), sfondo neutro, buona luce, stessa inquadratura dei clip di riferimento.

## Alternativa a costo zero: Nano Banana (chiesta dall'utente, 2026-12-03)
- **API Gemini: nessun livello gratuito per i modelli Nano Banana** nel 2026 (pagina prezzi "Not available"; Pro 0,134 $/immagine). Fonti di terze parti, non la pagina Google.
- **Gratis solo dalle app**: app Gemini (limiti che cambiano spesso; ~20 immagini/giorno con Nano Banana 2 secondo una guida 2026) e **Google Flow** (fino a ~400/giorno Nano Banana 2.1 + 2 Lite, 20 Pro, secondo una fonte) [da verificare].
- Piano: 3–4 fotogrammi chiave per esercizio (partenza, metà, punto più basso…) generati nell'app con **foto dell'utente + screenshot del trainer nel fotogramma giusto** come riferimento di posa; caricati nell'app; l'app li anima in loop (effetto GIF). ~25 esercizi × 4 = ~100 immagini: 1–2 giorni di limiti gratuiti. Lavoro manuale ma costo zero.
- Limiti: posizioni chiave e non movimento fluido; ogni immagine va controllata (mani, bilanciere, coerenza del viso).
- Fonti: https://blog.laozhang.ai/en/posts/nano-banana-api-pricing-free-vs-pro · https://felloai.com/is-nano-banana-free/ · https://support.google.com/gemini/answer/16275805

## Studio immagini (2026-12-04): un'immagine per esercizio
- Al posto di uno screenshot del trainer per ogni fotogramma, ora c'è **un prompt autonomo per esercizio** (`src/exercises/nanoPrompts.ts`, 77 esercizi). Gli esercizi in movimento usano **una griglia 2×2 con le 4 fasi della ripetizione** in un'unica immagine: lo stesso viso, vestiti e sfondo in tutte le fasi, e un solo download invece di 4. L'app la taglia in 4 (con margine dell'1,2% per eliminare le linee bianche) e la anima in loop 1→2→3→4. Le posizioni statiche usano una sola foto.
- Abbigliamento e palestra sono fissi in tutti i prompt, così la serie è coerente.
- Il nome file `<id>.png` permette il caricamento in blocco; dall'iPhone si carica dalla riga dell'esercizio, senza rinominare.
- Immagini salvate con chiave `ex:<id>` (DO `user_frames` + IndexedDB), mai nel repo.
- Nell'esercizio: 1) il tuo video, 2) la dimostrazione del trainer incorporata al secondo giusto, 3) la figura. Il link "cerca su YouTube" è stato tolto.
- Documento con tutti i prompt: `docs/nano-banana-prompts.md`, generato con `node --experimental-strip-types` da uno script di una riga, vedi il commit.
