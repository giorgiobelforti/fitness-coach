# Pilota back squat: video di riferimento, prompting e guide (2026-12-06)

- **Data:** 2026-12-06
- **Autore:** agente `esperto-video-ai`. Nessun sotto-agente: in questa sessione mancava lo strumento.
- **Metodo:** 6 ricerche web (snippet). YouTube non è raggiungibile da questo container: il clip proposto **non è stato visto**.

## Il clip proposto dall'utente
Squat University, "How to Perform a Low Bar Back Squat", https://www.youtube.com/watch?v=Po9CDtfcLJI, dal minuto 2:30 al 2:36, vista laterale.

- **Non verificato:** dalla ricerca esce solo l'articolo del 2016 "How to Perfect the Low-Bar Back Squat" con un video incorporato [NV]. Il contenuto del segmento 2:30–2:36 non si è potuto controllare.
- **Bilanciere basso contro alto.** La scheda dell'app (`NANO_SPECS`, `back-squat`) chiede **high-bar** ("on the upper trapezius"). Nel low-bar il bilanciere sta 5–7 cm più in basso e il busto è **più inclinato** [NV, Squat University]. Un trasferimento da quel clip produrrebbe una tecnica diversa dalla nostra scheda, e il controllo qualità ("torso leaning forward slightly") la boccerebbe.
- **Vista.** Il clip è laterale, la scheda chiede 45°. Il motion transfer conserva la vista del clip.
- **Diritti.** Scaricare il clip da YouTube è contro i ToS. Il Worker poi non può scaricarlo (blocco degli IP datacenter, vedi `concetti/blocco-ip-datacenter.md`). Servirebbe un passaggio manuale dell'utente, contrario all'obiettivo "automatico".
- **Requisiti di Kling.** Il clip deve durare almeno 3 s, in ripresa unica, con una persona dominante e senza movimenti di camera [NV]. Se il segmento 2:30–2:36 rispetta queste condizioni, va bene tecnicamente.
- **Come verificarlo senza scaricare:** il Worker sa già far leggere a Gemini un URL YouTube pubblico (vedi `wiki/fonti/youtube.md`). Basta chiedere: "tra 2:30 e 2:36 c'è una sola ripetizione intera, vista laterale, camera ferma, high-bar o low-bar?".

## Alternative migliori per il clip di riferimento (solo per il piano B)
1. **Un trainer o un amico filma l'utente**, oppure un trainer esegue una ripetizione high-bar a 45°: diritti puliti e vista giusta.
2. **Clip stock con licenza** che ammette modifiche:
   - Coverr ("royalty-free… no attribution required" [NV]);
   - Mixkit (Mixkit License [NV]).

   Non è stato trovato un clip di back squat laterale su Pexels [NV]. Le librerie a pagamento (Storyblocks, Adobe, Getty) ne hanno [NV].
3. **Un video dell'utente generato dal piano A**, se buono, diventa a sua volta il riferimento per le varianti.

## Guide di prompting (sintesi)
- **Omni** [V, guida ufficiale]:
  - "single continuous shot, no scene cuts";
  - timecode `[0-2s]`;
  - prompt brevi;
  - ruolo delle immagini detto a parole e in ordine;
  - negativi brevi ("No dialogue").
- **Riferimenti:** un ritratto pulito a mezzo busto per il personaggio [NV, Runware]. Le immagini si passano nell'ordine in cui il prompt le cita [NV].
- **Lezione del 6/12 (Flow):** 800 parole hanno prodotto la persona sbagliata, la vista sbagliata, il formato sbagliato e 3 mezze ripetizioni. In Omni l'identità, la vista e la posa estrema vanno messe nei **fotogrammi** (immagini), non nel testo. Il testo resta sotto le 80 parole e descrive solo il tempo del movimento.
- Nessuna fonte con prove specifiche su esercizi da palestra. I siti di "AI squat video" sono marketing [NV].

## Fonti
- https://squatuniversity.com/2016/05/13/how-to-perfect-the-low-bar-back-squat [NV]
- https://rippedbody.com/low-bar-squat-vs-high-bar-squat/ ; https://barbend.com/low-bar-back-squat/ [NV]
- https://coverr.co/stock-video-footage/squat ; https://mixkit.co/free-stock-video/workout/ [NV]
- https://runware.ai/docs/models/google-gemini-omni-flash/guides/reference-driven-video [NV]
- https://github.com/google-gemini/gemini-skills/blob/main/skills/gemini-omni-flash-api/SKILL.md [V]
- https://kling.ai/quickstart/motion-control-user-guide [NV]
