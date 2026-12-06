---
tipo: fonte
aggiornato: 2026-12-06
fonti: [raw/divisione-social/58-gemini-a-pagamento-guida.md]
stato: attuale
---

# Gemini API a pagamento dall'Italia: guida con tetto di spesa

## In breve
- Per usare Gemini a pagamento serve un account di fatturazione collegato al progetto. Il minimo di prepagamento è 5 $ secondo lo snippet più recente, 10 $ secondo il file 05: da verificare in AI Studio.
- Il tetto più sicuro è il saldo prepagato. Il tetto di spesa per progetto può essere superato da batch e sessioni lunghe [NV].
- Costo stimato per 300 reel da 60 s e 100 video YouTube da 10 min al mese: circa 3,3 $ con Flash-Lite (caso base). Caso peggiore circa 7 $.
- Correzione al file 05: 258 è il numero di token di un'immagine, non di un video. Il file 05 aveva sovrastimato il costo di circa 4 volte.
- Tutto da snippet, forum e copie di terze parti: le pagine Google non si aprono dalla sessione.

## Dati chiave

| Dato | Valore | [V]/[NV] | Data |
|---|---|---|---|
| Flash-Lite, input testo, immagine, video | 0,25 $ per milione di token | [NV] snippet | 2026-12-04 |
| Flash-Lite, input audio | 0,50 $ per milione di token | [NV] snippet | 2026-12-04 |
| Flash-Lite, output (thinking incluso) | 1,50 $ per milione di token | [NV] snippet | 2026-12-04 |
| Flash-Lite, GA | dal 7 maggio 2026 | [NV] snippet | 2026-05-07 |
| Minimo di prepagamento | 5 $ o 10 $ | [NV] in conflitto | 2026-12-04 |
| Limite di spesa di sistema Tier 1 | 250 $ al mese | [NV] snippet | 2026-12-04 |
| Token video a risoluzione low | 70 per frame | [NV] media resolution | 2026-12-04 |
| Costo di un reel da 60 s | circa 0,0034 $ | [stima] | 2026-12-04 |
| Costo di un video YouTube da 10 min | circa 0,023 $ | [stima] | 2026-12-04 |
| Totale mensile, caso base | circa 3,3 $ | [stima] | 2026-12-04 |
| Totale mensile, caso peggiore | circa 7 $ | [stima] | 2026-12-04 |
| Crediti Google Cloud da 300 $ | non validi per l'API Gemini Developer | [NV] da file 05 | 2026-12-04 |
| IVA per clienti italiani | 22% in via generale | [NV] | 2026-12-04 |

## Per noi
- Usare un progetto Google dedicato all'app, non un account personale.
- Prepagare 5 $, impostare un tetto di spesa di 5 $ per progetto, aggiungere un contatore giornaliero nel Worker. Il primo strato che scatta ferma l'app.
- La chiave API va solo nel Worker come segreto, mai nel repo.
- Il piano gratuito non va usato per dati personali o di salute.
- Annotare data, tier e importi in `costi.md` (non ancora fatto).

## Contraddizioni e dubbi
- Minimo di prepagamento: 5 $ o 10 $. Da verificare.
- Il tetto di progetto blocca davvero o può sforare con i batch? Da provare con 1 $ di cap.
- Flash (non Lite): prezzi discordanti (input video 0,50 $, output circa 5,40 $ per una preview). Non usati nel calcolo.
- Fattura: serve la Partita IVA nel profilo di fatturazione. Non confermato per i crediti prepagati.
- Quote per modello e per tier: non trovate.
- Il cambio euro/dollaro non è verificato.

## Correzioni successive
- **Correzione al file 05:** 258 è il numero di token di un'immagine. Per il video la pagina media resolution dà 70 token per frame a risoluzione low [NV]. Il costo nel file 05 era sovrastimato di circa 4 volte.

## Pagine wiki collegate
- [Gemini](../entita/gemini.md)
- [Gemini free tier UE](../concetti/gemini-free-tier-ue.md)
- [Crediti gratuiti](../concetti/crediti-gratuiti.md)
- [YouTube](../entita/youtube.md)
- [Costi](../costi.md)

## Fonte grezza
- [58-gemini-a-pagamento-guida.md](../../raw/divisione-social/58-gemini-a-pagamento-guida.md)
