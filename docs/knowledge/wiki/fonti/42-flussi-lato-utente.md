---
tipo: fonte
aggiornato: 2026-12-06
fonti: [raw/divisione-social/42-flussi-lato-utente.md]
stato: attuale
---

# 42 - Flussi lato utente: come l'utente passa i contenuti al coach

## In breve
- Obiettivo: far arrivare al coach reel e TikTok di trainer e nutrizionisti con poco sforzo, a costo zero, senza automazione sull'account principale.
- Flusso migliore: un Comando Rapido "Coach" su iPhone manda al Worker il link, la didascalia incollata e, se serve, uno screenshot. Download e trascrizione li fa il server.
- Piano B: il bot Telegram verso il Worker (gratis, con `setWebhook`).
- Registrazione schermo: solo su richiesta, perché è pesante e con rischio legale più alto.
- Da evitare: estensioni Chrome che usano la sessione Instagram, e WhatsApp personale.

## Dati chiave

| Dato | Valore | [V]/[NV] | Data |
|---|---|---|---|
| Comando Rapido: link dallo share sheet di Instagram | Non confermato: va provato sul telefono | [NV] | 2026-12-04 |
| Registrazione schermo iOS | Circa 2-3 MB al secondo a 1080p, quindi 120-180 MB al minuto | [NV] (stima del vendor) | 2026-12-04 |
| Limite Whisper (OpenAI) | 25 MB per file. Serve estrarre l'audio | [V] (snippet) | 2026-12-04 |
| Gemini, richieste dirette | Limite 20 MB. Con File API fino a 2 GB, conservati 48 ore | [V] (snippet Google) | 2026-12-04 |
| Gemini, campionamento video | Circa 1 fotogramma al secondo | [V] (snippet) | 2026-12-04 |
| Bot Telegram su Cloudflare Worker | Gratis. Esistono template open source | [V] (doc Telegram) | 2026-12-04 |
| Reel Transcribe (Chrome) | Chiave OpenAI propria. La privacy policy parla di sync della chiave: contraddizione con il listing | [V] (snippet), contraddittorio | 2026-12-04 |
| Bot FlyingFathead: limite file | 20 MB per file caricato | [V] (README) | 2026-12-04 |
| Cookie Instagram | Scadono in circa 2 settimane | [NV] (fonte generica) | 2026-12-04 |
| WhatsApp Business, costo | Circa 4-5 centesimi a messaggio per il Business Agent | [NV] | 2026-12-04 |

## Conclusioni e raccomandazioni della fonte
1. Comando Rapido "Coach" su iPhone, con input URL, Testo e Immagini. Invia al Worker un POST JSON con `url`, `didascalia` (opzionale) e `immagine` (opzionale). Nessun download sul telefono.
2. Uso quotidiano: reel, Condividi, Coach, incolla la didascalia se serve, Invia. Circa 3 tocchi.
3. Se la didascalia manca o è corta: screenshot della parte con il testo, poi Condividi, Coach. Il Worker usa Gemini per leggere l'immagine.
4. Piano B senza Comando Rapido: bot Telegram verso il Worker.
5. Registrazione schermo: solo su richiesta. Estrarre l'audio con ffmpeg prima della trascrizione. Non salvarla, non ripubblicarla.
6. Non usare: estensioni Chrome con la sessione Instagram, WhatsApp personale, Reel Transcribe con chiave OpenAI personale finché il rischio sulla chiave non è chiarito.
7. Da verificare sul telefono reale con 3 reel pubblici: arrivo del link dallo share sheet, POST JSON dal Comando, limiti di tempo in background. Il bot FlyingFathead sul PC resta riserva.

## Correzioni successive
Nessuna sezione di correzione in questa fonte. Nessun test pratico su iPhone o PC Windows.

## Pagine wiki collegate
- [Comando rapido iOS](../entita/comando-rapido-ios.md)
- [Workers AI](../entita/workers-ai.md)
- [Gemini](../entita/gemini.md)
- [Instagram](../entita/instagram.md)
- [yt-dlp](../entita/yt-dlp.md)
- [Apify](../entita/apify.md)
- [PC Windows](../entita/pc-windows.md)
- [Trascrizione video](../concetti/trascrizione-video.md)
- [Termini e rischi legali](../concetti/termini-e-rischi-legali.md)

## Fonte grezza
[raw/divisione-social/42-flussi-lato-utente.md](../../raw/divisione-social/42-flussi-lato-utente.md)
