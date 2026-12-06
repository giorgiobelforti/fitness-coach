---
tipo: fonte
aggiornato: 2026-12-06
fonti: [raw/divisione-social/05-trascrizione-video.md]
stato: attuale
---

# Trascrizione e analisi dei video (ricerca del 2026-12-04)

## In breve
- Gemini legge il video in una sola chiamata (audio, fotogrammi e testo a schermo). Non servono OCR separati né servizi video dedicati.
- Whisper su Workers AI è gratis entro i limiti e serve come archivio testuale e come riserva.
- Il limite di dimensione inline di Gemini è incerto: 100 MB (probabile) o 20 MB (vecchio).
- Il free tier di Gemini non è coerente con i termini per utenti in UE, SEE, Svizzera e Regno Unito. Il coach non deve usarlo per dati personali o di salute.

## Dati chiave
| Dato | Valore | [V]/[NV] | Data |
|---|---|---|---|
| Gemini a pagamento, 300 clip da 60 s | circa 1,6 $ al mese (fascia alta circa 3 $) | [NV] (stima) | 2026-12-04 |
| Gemini 3.1 Flash-Lite, prezzo video | 0,25 $ per milione di token in input | [NV] | 2026-12-04 |
| Gemini, limite inline per richiesta | 100 MB probabile; 20 MB è il valore vecchio | [NV] | 2026-12-04 |
| Gemini, Files API | 2 GB per file; conservazione 48 ore | [NV] | 2026-12-04 |
| Gemini free, video YouTube | 8 ore al giorno | [NV] | 2026-12-04 |
| Gemini free, UE/SEE/CH/UK | termini: solo servizi a pagamento per client rivolti a utenti in quelle aree | [NV] | 2026-12-04 |
| Gemini free, uso dei dati | i contenuti servono a migliorare i prodotti; revisori umani possono leggerli | [NV] | 2026-12-04 |
| Gemini free, quota osservata | circa 40 video al giorno prima del 429 | [V] (osservato nel progetto) | 2026-12-04 |
| Workers AI, piano gratuito | 10.000 neuroni al giorno | [V] | 2026-12-04 |
| Whisper su Workers AI | 720 richieste al minuto | [V] | 2026-12-04 |
| Gemini 2.5 Flash e Flash-Lite, dismissione | 16 ottobre 2026 in alcune copie; altre date o "nessuna data" | [NV] | 2026-12-04 |

## Conclusioni e raccomandazioni della fonte
1. Tenere Gemini sul video, già in produzione. Non aggiungere OCR né Twelve Labs.
2. Verificare la soglia inline: il codice invia fino a 18 MB di file (circa 24 MB in base64). Per sicurezza, abbassare la soglia a circa 14 MB o usare la Files API.
3. Aggiungere la trascrizione Whisper su Workers AI come passo gratuito, con testo e timestamp salvati in D1.
4. Provare i sottotitoli nativi di TikTok prima di trascrivere.
5. Filtrare prima la pertinenza, poi estrarre i consigli con uno schema JSON che chiede timestamp e citazione.
6. Budget: Gemini sotto 3 $ al mese, Apify sotto i 5 $ gratuiti.
7. Non adottare Twelve Labs (circa 13 $ al mese), OCR a fotogrammi, né Claude con fotogrammi.
8. Ondata 9: per utenti UE il free tier è incerto. Scelta dell'utente: (a) fatturazione attiva, circa 2-3 $ al mese; oppure (b) Workers AI senza Gemini.

## Contraddizioni e dubbi
- **Limite inline:** 100 MB (snippet della pagina video e titolo di un annuncio) contro 20 MB (documentazione Firebase AI Logic).
- **Files API:** 2 GB per file, ma una fonte terza dice 5 GB. Il 5 GB è smentito dallo snippet.
- **Dismissione di Gemini 2.5:** date diverse da una copia all'altra. Verificare il modello che risponde davvero.
- **FAQ di billing:** dice che il free tier è disponibile anche in SEE, ma i termini dicono il contrario. Non riletta.

## Pagine wiki collegate
- [Gemini](../entita/gemini.md), [Workers AI](../entita/workers-ai.md), [Apify](../entita/apify.md), [YouTube](../entita/youtube.md)
- [Trascrizione video](../concetti/trascrizione-video.md), [Sottotitoli nativi](../concetti/sottotitoli-nativi.md)
- [Gemini free tier UE](../concetti/gemini-free-tier-ue.md), [Termini e rischi legali](../concetti/termini-e-rischi-legali.md)
- [Costi](../costi.md)

## Correzioni successive
- **Verifica ondata 2-bis (2026-12-04):** Whisper: i 25 MB sono di un altro fornitore e i 100 MB di un altro ancora, non limiti Cloudflare. Il limite Workers AI non è scritto nella pagina letta.
- **Correzione in calce alla ondata 9:** la FAQ "EEA incluso" non è stata riletta. Lo snippet diceva solo che l'Italia compare nella pagina delle regioni.

## Fonte grezza
[raw/divisione-social/05-trascrizione-video.md](../../raw/divisione-social/05-trascrizione-video.md)
