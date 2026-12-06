---
tipo: fonte
aggiornato: 2026-12-06
fonti: [raw/ricerche-2026-12/video-esercizi.md]
stato: attuale
---

# Video degli esercizi con l'utente (ricerca del 2026-12-03)

## In breve
- Obiettivo: per ogni esercizio, una scheda con il video dell'utente che esegue il movimento bene, gli errori comuni e i consigli dei trainer. I video restano privati su Cloudflare R2, mai nel repo.
- Metodo: si prende il movimento da un clip di un trainer e l'aspetto dalle foto dell'utente (trasferimento di movimento).
- Strumento consigliato: Wan-Animate su fal.ai. Alternativa: Kling 3.0 Motion Control.
- Piano a costo zero: immagini generate nell'app con griglia 2×2 per esercizio (aggiornamento del 2026-12-04).
- Nota legale: i Termini di YouTube vietano di scaricare. Usare un clip come riferimento privato è a basso rischio pratico ma resta contro i ToS.

## Dati chiave
| Dato | Valore | [V]/[NV] | Data |
|---|---|---|---|
| Wan 2.2 14B animate | 0,08 $/s a 720p; 0,06 a 580p; 0,04 a 480p | [NV] | 2026-12-03 |
| Kling 3.0 Motion Control | standard 0,126 $/s a 720p; pro 0,168 $/s | [NV] | 2026-12-03 |
| Runway Act-Two | 0,05 $/s; pensato per la recitazione | [NV] | 2026-12-03 |
| Costo totale stimato | 80 esercizi × 2 angoli × 6 s: Wan 720p circa 150 $; 480p circa 75 $; Kling standard circa 240 $ | [NV] stima | 2026-12-03 |
| API Sora 2 | chiusa il 24/09/2026 | [NV] | 2026-12-03 |
| Nano Banana via API Gemini | nessun livello gratuito; Pro 0,134 $ per immagine | [NV] | 2026-12-03 |
| Nano Banana via app | circa 20 immagini al giorno; Google Flow fino a circa 400 al giorno (fonti di terze parti) | [NV] da verificare | 2026-12-03 |
| Esercizi con prompt | 77 (`src/exercises/nanoPrompts.ts`) | [V] dal progetto | 2026-12-04 |
| Controllo qualità | MediaPipe Pose, confronto degli angoli con DTW; rifare se lo scarto supera 10–15° | [NV] proposta | 2026-12-03 |

## Conclusioni e raccomandazioni della fonte
- Foto richieste all'utente: a figura intera, abiti da palestra, di lato e a 45 gradi, sfondo neutro, buona luce.
- Piano con costo zero: un'immagine per esercizio. Per gli esercizi in movimento, una griglia 2×2 con le quattro fasi (stesso viso, vestiti e sfondo). L'app la taglia e la anima in loop.
- Controllo qualità in tre passi: MediaPipe, poi Gemini con la checklist degli errori (da solo non basta), poi approvazione dell'utente.
- Esercizi dal piano attuale (circa 20–25) prima degli altri. Per gli esercizi semplici, un solo angolo (laterale).
- Alternative pulite: un amico o un trainer filma il movimento, oppure animazioni 3D come video guida.

## Contraddizioni e dubbi
- La ricerca cita il Wan 2.2 come scelta consigliata, ma i prezzi vengono da snippet: fal.ai non era raggiungibile. Da ricontrollare.
- Il Veo 3.1 non accetta un video come guida del movimento.
- Lo studio FormCoach mostra feedback a volte inventati: Gemini da solo non basta per il controllo qualità.

## Pagine wiki collegate
- [Video degli esercizi](../concetti/video-esercizi.md), [Termini e rischi legali](../concetti/termini-e-rischi-legali.md)
- [Gemini](../entita/gemini.md), [YouTube](../entita/youtube.md), [Workers AI](../entita/workers-ai.md)
- [Costi](../costi.md), [Roadmap](../roadmap.md)

## Fonte grezza
[raw/ricerche-2026-12/video-esercizi.md](../../raw/ricerche-2026-12/video-esercizi.md)
