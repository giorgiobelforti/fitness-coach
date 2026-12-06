---
tipo: concetto
aggiornato: 2026-12-06
fonti: [raw/divisione-social/47-alternative-gemini-video.md, raw/divisione-social/49-workers-ai-video.md, raw/divisione-social/40-nocode-moduli-pubblici.md, raw/divisione-social/11-business-discovery.md, raw/divisione-social/12-oembed-embed.md, raw/divisione-social/42-flussi-lato-utente.md, raw/divisione-social/55-profilo-dedicato-guida.md, raw/divisione-social/63-revisione-brief-v4.md]
stato: da-verificare
---

# Filtro delle didascalie

## In breve
- Prima di spendere per analizzare un video, si legge la **didascalia** (il testo scritto dal creator) e si decide se è un tutorial utile, una promozione o un vlog.
- Strumento: `clef-flash` su Workers AI, a costo quasi zero (circa 280 token per didascalia). Nel test ha classificato 3 casi su 3.
- Fonti della didascalia: Business Discovery (con app Meta approvata), Make o Windsor (piani gratuiti), oppure il testo incollato dall'utente con il Comando Rapido.
- Il test è piccolo: 3 didascalie. Serve una prova su almeno 10 reel di trainer prima di fidarsi della soglia.

## Dati chiave

| Dato | Valore | Fonte | [V]/[NV] | Data |
|---|---|---|---|---|
| `clef-flash`, prezzo | 0,038 $ per milione di token; max 4 immagini; nessun video | [49](../fonti/49-workers-ai-video.md) | [V] schema | 2026-12-04 |
| Test didascalia 1 (knee cave) | tutorial 0,93 (tecnica 0,96) | [47](../fonti/47-alternative-gemini-video.md) | [V] prova dal vivo | 2026-12-04 |
| Test didascalia 2 (codice sconto) | promo 0,95 (tutorial 0,04) | [47](../fonti/47-alternative-gemini-video.md) | [V] prova dal vivo | 2026-12-04 |
| Test didascalia 3 (routine personale) | vita 0,93 (tutorial 0,07) | [47](../fonti/47-alternative-gemini-video.md) | [V] prova dal vivo | 2026-12-04 |
| Costo per didascalia | circa 280 token, trascurabile | [47](../fonti/47-alternative-gemini-video.md) | [V] | 2026-12-04 |
| Business Discovery, campi | `caption`, `permalink`, `timestamp` per account Business o Creator pubblici | [40](../fonti/40-nocode-moduli-pubblici.md) | [V] snippet Meta | 2026-12-04 |
| Business Discovery, condizioni | account Creator dedicato, Pagina Facebook, App Review e Business Verification | [11](../fonti/11-business-discovery.md) | [V] regola Meta | 2026-12-04 |
| Business Discovery, video | `media_url` omesso per i video di terzi (dal 30/07/2026) | [11](../fonti/11-business-discovery.md) | [V] | 2026-12-04 |
| Make Free, modulo "Watch public user posts" | 1.000 crediti al mese; campi caption e permalink da verificare | [40](../fonti/40-nocode-moduli-pubblici.md) | [V] nome; [NV] output | 2026-12-04 |
| Windsor Free | 1 fonte, 1 account, 30 giorni di storico; campi dichiarati didascalia, tipo, data, permalink | [40](../fonti/40-nocode-moduli-pubblici.md) | [V] doc Windsor; API sul Free [NV] | 2026-12-04 |
| oEmbed | senza didascalia nei campi; i termini Meta vietano l'uso fuori dalla visualizzazione | [12](../fonti/12-oembed-embed.md) | [NV] / [V] termini | 2026-12-04 |
| Comando Rapido iOS | invia al Worker `url`, `didascalia` (opzionale) e `immagine` (opzionale) | [42](../fonti/42-flussi-lato-utente.md) | [NV] non provato su iPhone | 2026-12-04 |

## Per noi
- **Ordine della pipeline** (Piano A, strategia v5): 1) didascalia con `clef-flash`; 2) se è tutorial, `clef-omni` sul video (tutorial sì/no, circa 0,0004 $ a clip); 3) solo i candidati vanno a Gemini a pagamento per l'estrazione dei consigli.
- **Soglia:** la strategia suggerisce di tenere i tutorial sopra 0,8 per `clef-omni`. Per `clef-flash` non c'è ancora una soglia: va fissata con i test.
- **Didascalie mancanti o corte:** se il testo non basta, l'utente manda uno screenshot con il Comando Rapido. Il Worker lo legge con Gemma 4 su Workers AI, non con Gemini free ([strategia](../analisi/strategia-social.md), sezione 0-ter).
- **Account principale dell'utente:** nessuna estensione Chrome o browser agentico sulla sessione Instagram. La didascalia arriva dall'API o dall'utente, non dalla sessione dell'utente ([profilo-dedicato](profilo-dedicato.md)).

## Contraddizioni e dubbi
- **`clef-flash` e video:** il dossier 47 lo dava come capace di leggere video; il 49 lo corregge: solo testo. Vale la correzione.
- **Gemini per lo screenshot:** il dossier 42 propone Gemini; il 63 ne sconsiglia l'uso gratuito per dati personali. La strategia v5 sceglie Gemma 4 su Workers AI.
- **Business Discovery:** la didascalia è disponibile solo per account Business o Creator pubblici collegati a una Pagina, con App Review di Meta. Per noi la via è Make o Windsor, con output da verificare.
- **Campione:** 3 didascalie in test. Non basta per una soglia. Serve un test su almeno 10 reel di trainer con giudizio umano.
- **Make Free:** i campi reali non sono verificati (63: "output non verificato").

## Collegamenti
- Pagine wiki: [Workers AI](../entita/workers-ai.md), [Gemini](../entita/gemini.md), [Instagram](../entita/instagram.md), [Make](../entita/make.md), [Windsor.ai](../entita/windsor-ai.md), [Comando rapido iOS](../entita/comando-rapido-ios.md)
- Concetti: [trascrizione-video](trascrizione-video.md), [profilo-dedicato](profilo-dedicato.md), [oembed](oembed.md), [business-discovery](business-discovery.md), [qualita-dei-consigli](qualita-dei-consigli.md)
- Analisi e operativi: [strategia-social](../analisi/strategia-social.md), [costi](../costi.md)
- Fonti: [11](../fonti/11-business-discovery.md), [12](../fonti/12-oembed-embed.md), [40](../fonti/40-nocode-moduli-pubblici.md), [42](../fonti/42-flussi-lato-utente.md), [47](../fonti/47-alternative-gemini-video.md), [49](../fonti/49-workers-ai-video.md), [55](../fonti/55-profilo-dedicato-guida.md), [63](../fonti/63-revisione-brief-v4.md)
- Grezzi: [raw/divisione-social/47-alternative-gemini-video.md](../../raw/divisione-social/47-alternative-gemini-video.md), [raw/divisione-social/49-workers-ai-video.md](../../raw/divisione-social/49-workers-ai-video.md)
