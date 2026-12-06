---
tipo: fonte
aggiornato: 2026-12-06
fonti: [raw/divisione-social/65-piano-test-utente.md]
stato: attuale
---

# Piano di test per l'utente (dossier 65)

## In breve
- Piano in quattro fasi per passare dalla ricerca all'app. Nessun test richiede l'account Instagram o TikTok principale.
- Fase 1 (30 minuti, subito): token Apify, scelta su Gemini, permessi per le prove dal vivo.
- Fase 2 (facoltativa): prove con yt-dlp sul PC Windows.
- Fase 3 (facoltativa): didascalie via Make su un solo creator.
- Fase 4 (automatica): misure dell'app con tetto Apify a 4 $ al mese.

## Dati chiave
| Dato | Valore | [V]/[NV] | Data |
|---|---|---|---|
| Spesa del Piano A | 0–3 $/mese (solo Gemini, se si sceglie l'opzione a) | [NV] | 2026-12-04 |
| Opzione a (Gemini) | fatturazione AI Studio con prepagamento 5–10 $ e cap di progetto a 5 $ (guida nel dossier 58) | [NV] | 2026-12-04 |
| Opzione b (Workers AI) | 0 €: Whisper, Gemma 4 e clef | [NV] | 2026-12-04 |
| Tetto Apify (Fase 4) | 4 $ al mese, con allarme sulle run vuote | proposta | 2026-12-04 |
| Creator di test per Make | 1 solo (Adam Meakins, senza canale YouTube) | proposta | 2026-12-04 |
| Tempi stimati | Fase 1: 30 min; Fase 2: 45 min; Fase 3: 1 ora; Fase 4: 4 settimane | [NV] stima | 2026-12-04 |
| Prova yt-dlp | 3 video pubblici: 1 reel Instagram, 2 TikTok di Squat University | proposta | 2026-12-04 |

## Conclusioni e raccomandazioni della fonte
- Fase 1: creare un account Apify gratuito senza carta. Incollare il token nelle impostazioni dell'app, mai in chat o nel repo. Alla prima run controllare i nomi dei campi (`videoUrl`, `videoMeta.subtitleLinks`) e il costo reale di Clockworks.
- Fase 1: scegliere su Gemini, opzione (a) o (b). Per le prove dal vivo scegliere un Worker di prova temporaneo oppure aprire gli host di rete: Instagram, TikTok, YouTube, Apify, AI Studio, Meta for Developers, Make, Windsor, Skool.
- Fase 2: installare yt-dlp (`pip install -U "yt-dlp[default,curl-cffi]"`, oppure `yt-dlp.exe` x64). Lanciare `yt-dlp --list-impersonate-targets`. Mandare solo l'esito (ok o 403/429), non i contenuti.
- Fase 3: il Worker filtra le didascalie con `clef-flash` e chiede ad Apify solo i reel tutorial.
- Fase 4: il Worker segnala i reel duplicati di uno Short YouTube e calcola la percentuale per creator.

## Contraddizioni e dubbi
- La Fase 3 chiede di amministrare la Pagina Facebook dal profilo personale. Il `CLAUDE.md` vieta l'account principale. Il dossier 63 (n. 8) chiede un profilo separato.
- Il Piano A dichiara 0–3 $ al mese. Il dossier 64 dice che il costo di Clockworks è ancora da verificare.

## Pagine wiki collegate
- [Apify](../entita/apify.md), [Gemini](../entita/gemini.md), [Workers AI](../entita/workers-ai.md), [Make](../entita/make.md), [Windsor.ai](../entita/windsor-ai.md)
- [Instagram](../entita/instagram.md), [TikTok](../entita/tiktok.md), [YouTube](../entita/youtube.md), [PC Windows](../entita/pc-windows.md), [yt-dlp](../entita/yt-dlp.md)
- [Profilo dedicato](../concetti/profilo-dedicato.md), [Business Discovery](../concetti/business-discovery.md)
- [Piano di test utente](../analisi/piano-test-utente.md), [costi](../costi.md), [roadmap](../roadmap.md)

## Fonte grezza
[raw/divisione-social/65-piano-test-utente.md](../../raw/divisione-social/65-piano-test-utente.md)
