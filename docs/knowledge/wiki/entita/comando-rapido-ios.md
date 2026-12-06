---
tipo: entita
aggiornato: 2026-12-06
fonti: [raw/divisione-social/42-flussi-lato-utente.md, raw/divisione-social/18-ip-residenziale-iphone-mac.md, raw/divisione-social/28-windows-piano-b.md, raw/divisione-social/36-export-dati-personali.md, raw/divisione-social/06-tutorial-casi.md, raw/divisione-social/39-ai-native-piattaforme.md, raw/divisione-social/63-revisione-brief-v4.md, raw/divisione-social/64-verifica-brief-v5.md, raw/divisione-social/61-revisione-brief-v3.md]
stato: da-verificare
---

# Comando Rapido iOS

## In breve
- La scorciatoia "Coach" sull'iPhone riceve il link di un reel dal menu Condividi e lo invia al Worker con un POST JSON (`url`, `didascalia`, `immagine`, tutti i campi tranne il link facoltativi). Non scarica nulla sul telefono.
- È il canale di ingresso più comodo per l'utente: circa 3 tocchi.
- **Non è mai stato testato su iPhone.** Il flusso è marcato "media, non testato" nel brief.
- Il download e la trascrizione li fa il server, non il telefono.
- Piano B senza scorciatoia: bot Telegram verso il Worker (gratis).

## Dati chiave

| Dato | Valore | Fonte | [V]/[NV] | Data |
|---|---|---|---|---|
| Invio del link dallo share sheet di Instagram | Non confermato: va provato sul telefono | [42](../fonti/42-flussi-lato-utente.md) | [NV] | 2026-12-04 |
| Azioni usate | Input URL, Testo e Immagini; POST JSON al Worker | [42](../fonti/42-flussi-lato-utente.md) | [NV] flusso, non provato | 2026-12-04 |
| "Ottieni contenuti dell'URL" | Scarica la pagina, non il file video | [18](../fonti/18-ip-residenziale-iphone-mac.md) | [NV] | 2026-12-04 |
| Upload di un mp4 da Comandi | POST multipart con corpo "Modulo" e campo file. Il corpo "File" spesso non funziona. Limite di memoria per file di decine di MB non documentato | [18](../fonti/18-ip-residenziale-iphone-mac.md) | [V] snippet; prova [NV] | 2026-12-04 |
| yt-dlp su a-Shell (iPhone) | Funziona secondo guide. Il formato predefinito può essere .mkv: meglio mp4. Segnalazioni di 403 dal 17 agosto 2026 | [18](../fonti/18-ip-residenziale-iphone-mac.md) | [V] guide; funzionamento [NV] | 2026-12-04 |
| Automazioni personali iOS 26 | Partono senza conferma solo su certi trigger (ora del giorno, sveglia, sonno, caricatore, batteria). Non su Wi-Fi, Messaggi o Email. Con schermo bloccato non partono | [18](../fonti/18-ip-residenziale-iphone-mac.md) | [V] snippet Apple; con schermo [NV] | 2026-12-04 |
| Registrazione schermo | Circa 120–180 MB al minuto a 1080p | [42](../fonti/42-flussi-lato-utente.md) | [NV] stima del vendor | 2026-12-04 |
| Costo | 0 € (Comandi Rapidi, a-Shell) | [18](../fonti/18-ip-residenziale-iphone-mac.md) | [V] | 2026-12-04 |
| Costo per post | Il brief dà ≈0,003 $ senza fonte. Le fonti 37 e 42 danno ≈0,006 $ per reel | [63](../fonti/63-revisione-brief-v4.md) | [NV] | 2026-12-04 |
| Limite Gemini per richieste dirette | 20 MB (dossier 42). Il dossier 10 dà 100 MB dal gennaio 2026 | [42](../fonti/42-flussi-lato-utente.md), [10](../fonti/10-verifica-incrociata.md) | [V] medio-alto (dossier 10) | 2026-12-04 |

## Per noi
- **Canale di ingresso:** reel → Condividi → Coach → incolla la didascalia se serve → Invia. Il Worker accoda il lavoro.
- **Screenshot della didascalia:** se la didascalia manca o è corta, si fa uno screenshot della parte con il testo e si condivide a Coach. Il Worker legge l'immagine. La strategia v5 dice di usare Gemma 4 vision su Workers AI, non il free tier di Gemini (vedi contraddizioni).
- **Bot Telegram:** piano B senza scorciatoia. È gratuito e usa `setWebhook` (vedi [42](../fonti/42-flussi-lato-utente.md)). Va aggiunto come riserva al brief (nota di [63](../fonti/63-revisione-brief-v4.md)).
- **Da non usare nel flusso automatico:** Pythonista, iSH, Scriptable e i downloader di RoutineHub (riserve non verificate). Non usare "chiedi a Meta AI" (non automatizzabile, va contro i termini di Meta, vedi [39](../fonti/39-ai-native-piattaforme.md)). Non usare Reel Transcribe con una chiave OpenAI personale (vedi [42](../fonti/42-flussi-lato-utente.md)).
- **Registrazione dello schermo:** solo su richiesta esplicita. Pesa molto e ha rischio legale più alto. L'audio va estratto con FFmpeg prima della trascrizione. Non va salvata né ripubblicata.
- **Export dei salvati:** l'upload del file di export può passare dal Comando Rapido (vedi [Export dati personali](../concetti/export-dati-personali.md)).
- **Mai un download automatico dal telefono.** La fonte [28](../fonti/28-windows-piano-b.md) lo definisce fragile.

## Contraddizioni e dubbi
- **Affidabilità:** la tabella del brief lo dà "Alta" ([42](../fonti/42-flussi-lato-utente.md), [63](../fonti/63-revisione-brief-v4.md)). Il Piano B di [28](../fonti/28-windows-piano-b.md) lo definisce "fragile". Il test v5 lo mette come affidabilità "media" (voce F in [64](../fonti/64-verifica-brief-v5.md)). Vale la valutazione più prudente: "media, non testata".
- **Modello per gli screenshot:** [42](../fonti/42-flussi-lato-utente.md) dice che il Worker usa Gemini. La strategia v5 dice Gemma 4 vision su Workers AI. Con Gemini a pagamento attivato il 2026-12-06 il punto va deciso. Uno screenshot può contenere dati personali: meglio il modello di Workers AI, senza dati di salute (vedi [Workers AI](workers-ai.md)).
- **Limite Gemini:** 20 MB in [42](../fonti/42-flussi-lato-utente.md), 100 MB in [10](../fonti/10-verifica-incrociata.md). Da confermare nel Worker.
- **Costo per post:** ≈0,003 $ contro ≈0,006 $ per reel (vedi tabella).
- **Stato del Comando Rapido per Instagram:** il passaggio dell'URL dallo share sheet non è ancora confermato sul telefono reale.

## Collegamenti
- Wiki: [Instagram](instagram.md), [TikTok](tiktok.md), [Apify](apify.md), [Workers AI](workers-ai.md), [Gemini](gemini.md), [yt-dlp](yt-dlp.md), [PC Windows](pc-windows.md), [Export dati personali](../concetti/export-dati-personali.md), [Trascrizione video](../concetti/trascrizione-video.md), [Termini e rischi legali](../concetti/termini-e-rischi-legali.md), [Strategia social](../analisi/strategia-social.md), [Piano test utente](../analisi/piano-test-utente.md).
- Fonti wiki: [06](../fonti/06-tutorial-casi.md), [18](../fonti/18-ip-residenziale-iphone-mac.md), [28](../fonti/28-windows-piano-b.md), [36](../fonti/36-export-dati-personali.md), [39](../fonti/39-ai-native-piattaforme.md), [42](../fonti/42-flussi-lato-utente.md), [61](../fonti/61-revisione-brief-v3.md), [63](../fonti/63-revisione-brief-v4.md), [64](../fonti/64-verifica-brief-v5.md).
- Raw: [42](../../raw/divisione-social/42-flussi-lato-utente.md), [18](../../raw/divisione-social/18-ip-residenziale-iphone-mac.md), [63](../../raw/divisione-social/63-revisione-brief-v4.md).
