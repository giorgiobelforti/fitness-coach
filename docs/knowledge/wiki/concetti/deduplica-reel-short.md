---
tipo: concetto
aggiornato: 2026-12-06
fonti: [raw/divisione-social/20-strategie-ibride.md, raw/divisione-social/21a-crosspost-youtube.md, raw/divisione-social/21b-crosspost-youtube.md, raw/divisione-social/36-export-dati-personali.md, raw/divisione-social/61-revisione-brief-v3.md, raw/divisione-social/65-piano-test-utente.md]
stato: da-verificare
---

# Deduplica reel e Short

## In breve
- Il problema: alcuni creator pubblicano lo stesso video come reel su Instagram e come Short su YouTube. Analizzarli due volte spreca soldi e token.
- Non è ancora noto quanti reel coincidano con gli Short. Le verifiche del 2026-12-04 non hanno potuto aprire YouTube, quindi la percentuale è [NV] e non stimabile.
- Due livelli di deduplica: (1) stesso ID nella nostra cache, quindi lo stesso post non si riscarica; (2) stesso contenuto su piattaforme diverse, da misurare.
- Il Worker deve misurare la sovrapposizione da solo, per almeno quattro settimane, prima di escludere un creator dai reel.

## Dati chiave

| Dato | Valore | Fonte | [V]/[NV] | Data |
|---|---|---|---|---|
| Raggiungibilità di YouTube dalla sandbox | non risolve (DNS) | [21a](../fonti/21a-crosspost-youtube.md), [21b](../fonti/21b-crosspost-youtube.md) | [V] errore | 2026-12-04 |
| Reel e Short letti per il confronto | 0 | [21a](../fonti/21a-crosspost-youtube.md) | [V] | 2026-12-04 |
| Sovrapposizione reel e Short | non determinabile | [21a](../fonti/21a-crosspost-youtube.md), [21b](../fonti/21b-crosspost-youtube.md) | — | 2026-12-04 |
| Quota Shorts di Nippard | circa 79% delle visualizzazioni (stima di un sito generato con AI) | [20](../fonti/20-strategie-ibride.md) | [NV] | 2026-12-04 |
| Creator con Shorts "confermati" | 3 su 12 handle Instagram (Nippard, RP, Squat University), più Menno con canale | [20](../fonti/20-strategie-ibride.md) | [NV] (la verifica 21a non l'ha confermato) | 2026-12-04 |
| Channel ID Squat University | `UCyPYQTT20IgzVw92LDvtClw` | [21b](../fonti/21b-crosspost-youtube.md) | [V] dato del brief | 2026-12-04 |
| Chiave di deduplica proposta | `piattaforma + ID stabile` (ID video YouTube, shortCode IG, ID video TikTok) | [20](../fonti/20-strategie-ibride.md), sezione 5 | proposta di progetto | 2026-12-04 |
| Export Instagram: duplicati per link | un reimport dello stesso file è sicuro se si deduplica per permalink | [36](../fonti/36-export-dati-personali.md) (repo `Jayc0007/my-archive`) | [NV] (letto dal riassunto) | 2026-12-04 |
| Regola di misura (Worker) | durata ±2 s, testo simile, finestra di 14 giorni; sopra il 70% si smette di prendere i reel di quel creator | [strategia](../analisi/strategia-social.md), punto 3 | proposta | 2026-12-06 |
| Confronto manuale (test) | titolo normalizzato, data entro 3 giorni, didascalia; almeno 10 contenuti per creator | [21b](../fonti/21b-crosspost-youtube.md) | proposta | 2026-12-04 |
| Test utente, fase 4 | il Worker segnala i reel duplicati di uno Short e calcola la percentuale per creator | [65](../fonti/65-piano-test-utente.md) | proposta | 2026-12-04 |

## Per noi
- **Cache per ID, subito.** Ogni post già visto non si riscarica e non si rianalizza. La chiave è `piattaforma + ID stabile`. È la parte più utile e non dipende dalla risposta sul crosspost.
- **Misura, poi decidi.** Per quattro settimane il Worker prende i reel di tutti i creator, marca come "duplicato" quelli che hanno uno Short simile, e scrive la percentuale per creator nei log.
- **Soglia.** Solo dopo la misura: sopra il 70% di sovrapposizione si smette di prendere i reel di quel creator. Il valore 70% è una proposta, non un dato.
- **Piano B, senza crosspost.** La pipeline YouTube copre comunque i contenuti pubblicati su YouTube, indipendentemente da Instagram. Non cambiare la pipeline sull'ipotesi che i creator copino i reel.
- **Attenzione al costo.** Se la sovrapposizione è alta, si risparmiano le chiamate Apify sugli Instagram duplicati. Il costo stimato di Apify resta sotto i 5 $ gratuiti.

## Contraddizioni e dubbi
- **Shorts "confermati" contro "non verificati".** [20](../fonti/20-strategie-ibride.md) scrive che Nippard, RP e Squat University pubblicano Shorts. [21a](../fonti/21a-crosspost-youtube.md) e [21b](../fonti/21b-crosspost-youtube.md) dicono che nessun Short è stato letto. Trattare la presenza di Shorts come non verificata.
- **Criteri diversi.** La strategia usa durata ±2 s e finestra di 14 giorni. Il dossier 21b usa data entro 3 giorni e titolo normalizzato. Scegliere uno solo prima di misurare, e scriverlo nel codice.
- **Soglia del 70%.** Non ha una base nei dati. La revisione [61](../fonti/61-revisione-brief-v3.md) non la commenta.
- **Shorts di Gemini.** Non è verificato che Gemini accetti l'URL `/shorts/`. Se non lo accetta, si usa `watch?v=` con lo stesso ID. Questo cambia anche la chiave della cache se si usano URL diversi per lo stesso video: usare sempre l'ID.
- **Mirror non ufficiali.** Il dossier 20 cita un mirror Invidious per la scheda Shorts. Non è stato usato: è una scelta dell'utente.

## Collegamenti
- Pagine wiki: [YouTube](../entita/youtube.md), [Instagram](../entita/instagram.md), [TikTok](../entita/tiktok.md), [Gemini](../entita/gemini.md), [Apify](../entita/apify.md)
- Concetti: [Trascrizione video](trascrizione-video.md), [Qualità dei consigli](qualita-dei-consigli.md)
- Analisi e operativi: [Strategia social](../analisi/strategia-social.md), [Creator](../creator.md), [Costi](../costi.md), [Piano test utente](../analisi/piano-test-utente.md)
- Pagine fonte: [20](../fonti/20-strategie-ibride.md), [21a](../fonti/21a-crosspost-youtube.md), [21b](../fonti/21b-crosspost-youtube.md), [36](../fonti/36-export-dati-personali.md), [61](../fonti/61-revisione-brief-v3.md), [65](../fonti/65-piano-test-utente.md)
- Grezze: [20-strategie-ibride.md](../../raw/divisione-social/20-strategie-ibride.md), [21a-crosspost-youtube.md](../../raw/divisione-social/21a-crosspost-youtube.md), [21b-crosspost-youtube.md](../../raw/divisione-social/21b-crosspost-youtube.md), [36-export-dati-personali.md](../../raw/divisione-social/36-export-dati-personali.md)
