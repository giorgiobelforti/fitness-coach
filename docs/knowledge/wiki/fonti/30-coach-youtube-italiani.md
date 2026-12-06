---
tipo: fonte
aggiornato: 2026-12-06
fonti: [raw/divisione-social/30-coach-youtube-italiani.md]
stato: da-verificare
---

# Coach e divulgatori YouTube italiani basati sulle prove

## In breve
- Trovati circa 10 candidati italiani con qualche dato, quasi tutti [NV]. Non è stata raggiunta la lista di 15-20 canali verificati.
- L'unico ID canale confermato da una fonte terza è quello di Project inVictus.
- Nutrizione e fisioterapia divulgative italiane restano senza nomi solidi.
- Nessun canale va attivato in app prima della verifica con la YouTube Data API.
- Usare un profilo dedicato per ogni verifica, mai l'account principale.

## Dati chiave

| Dato | Valore | [V]/[NV] | Data |
|---|---|---|---|
| Project inVictus, ID | UCV98ClDjqDGivOysGHFHEhw, coincide con l'URL vidIQ | [V] terza fonte | 2026-12-04 |
| Project inVictus, iscritti | Circa 491K | [NV], dato di aprile 2025 | 2025-04-24 |
| Project inVictus, video | Circa 2 video a settimana, tutorial | [V] descrizione | 2026-12-04 |
| Project inVictus, vendite | Guide, programmi e percorsi a pagamento | [V] | 2026-12-04 |
| Dario Bressanini, iscritti | Circa 455K (sito terzo) | [NV] | 2026-12-04 |
| Dario Bressanini, qualifiche | Chimico degli alimenti, Univ. Insubria | [NV] da creators.ts | 2026-12-04 |
| Raffaele Scarabelli, Instagram | Circa 2,5 M, circa 3 post a settimana | [V] stampa | 2026-12-04 |
| Raffaele Scarabelli, qualifiche | Laurea in chimica farmaceutica e seconda laurea in scienze della nutrizione | [V] stampa locale | 2026-12-04 |
| Massimo Defilippo, video | 698 video, circa 245K iscritti | [V] video, [NV] iscritti | aprile 2025 |

## Per noi
- Ordine di priorità: Bressanini (scienza degli alimenti, ma non è dietista né medico) e Project inVictus (ipertrofia, con filtro sui prodotti in vendita).
- Scarabelli e Defilippo solo dopo verifica.
- Verificare con la YouTube Data API (chiave nel Worker, mai nel repo) ID di Project inVictus, Bressanini, Scarabelli e Defilippo: iscritti, data dell'ultimo video, numero di Shorts.
- Albi da controllare: Albo dei biologi (Scarabelli), FNOFI (fisioterapisti), Albo dei dietisti (eventuali dietisti).

## Contraddizioni e dubbi
- Scarabelli: un articolo di Il Dolomiti è contenuto sponsorizzato. Creators.ts parla di integratori: verificare se li vende [NV].
- Defilippo: metodo proprio "Terapia Manuale Dolce", non una linea guida standard. Punteggio basso finché non c'è evidenza.
- Project inVictus: rischio principale commerciale, perché la maggior parte dei contenuti porta a guide o programmi venduti.
- Bressanini, Scarabelli: gli ID in `creators.ts` restano [NV], non confermati.
- Classifiche italiane (Heepsy, HypeAuditor, vidIQ) misurano follower, non qualità scientifica.
- Un nome simile (Walter Amante) non ha canale YouTube nei risultati: Walter Antonucci non incluso [NV].

## Correzioni successive
Nessuna sezione di verifica o ondata successiva in questa fonte.

## Pagine wiki collegate
- [YouTube](../entita/youtube.md), [Instagram](../entita/instagram.md)
- [Qualità dei consigli](../concetti/qualita-dei-consigli.md), [Profilo dedicato](../concetti/profilo-dedicato.md)
- [Creator](../creator.md), [Strategia social](../analisi/strategia-social.md)
- [Fonti da monitorare](../fonti-da-monitorare.md)

## Fonte grezza
[raw/divisione-social/30-coach-youtube-italiani.md](../../raw/divisione-social/30-coach-youtube-italiani.md)
