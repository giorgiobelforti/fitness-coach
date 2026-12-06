---
tipo: fonte
aggiornato: 2026-12-06
fonti: [raw/divisione-social/51-archivi-pubblici.md]
stato: attuale
---

# Archivi pubblici del web come fonte di metadati di reel e TikTok (2026-12-04)

## In breve
- Valutati Common Crawl e Wayback Machine come fonte di metadati di reel e video TikTok.
- Nessuna query è stata eseguita: `index.commoncrawl.org` e `web.archive.org` non si sono risolti da questo ambiente. Tutto è da snippet.
- Per i contenuti recenti valgono poco: sono in ritardo e le didascalie non sono affidabili [NV].
- Bing Search API è stata ritirata l'11 agosto 2025 [V]. Per la ricerca web si parla di Brave o SerpApi, con prezzi in conflitto.
- Non sostituiscono Apify né YouTube. Non metterli nella pipeline ora.

## Dati chiave
| Dato | Valore | [V]/[NV] | Data |
|---|---|---|---|
| Bing Search API | ritirata l'11/08/2025 | [V] pagina Microsoft | 2026-12-04 |
| Common Crawl, crawl | mensili nel 2026; gennaio 2026 circa 2,3 miliardi di pagine | [V] snippet | 2026-12-04 |
| Common Crawl, errori | annunciati troncamenti di contenuti per crawl di maggio e agosto 2026 | [V] snippet | 2026-12-04 |
| Common Crawl, copertura di reel e TikTok | sconosciuta: query non eseguita | [NV] | 2026-12-04 |
| Common Crawl, costo | bucket Requester Pays; costo reale per record non noto | [V] regime; [NV] costo | 2026-12-04 |
| CCBot | rispetta robots.txt e Crawl-delay | [V] FAQ, snippet | 2026-12-04 |
| Wayback CDX | gratuito; 24 richieste al minuto nella libreria Python `wayback`; possibili 429 | [V] libreria; [NV] 429 | 2026-12-04 |
| Brave Search API | piano gratuito da 2.000 al mese tolto a febbraio 2026 (fonti in conflitto); oggi circa 5 $ di crediti | [NV] | 2026-12-04 |
| SerpApi | 250 ricerche al mese gratis, 50 all'ora | [NV] snippet | 2026-12-04 |

## Conclusioni e raccomandazioni della fonte
1. **Non metterlo nella pipeline ora.** Il valore è basso e non verificato.
2. **Test a costo zero (circa 20 minuti):** query CDX per due profili TikTok e un reel Instagram. Se non ci sono righe, chiudere la strada. Se ci sono, leggere un record con Range e controllare la didascalia.
3. **Wayback:** solo per un controllo puntuale di un video già noto, per esempio una didascalia cancellata. Non come motore di ricerca.
4. **Per trovare URL di reel:** Brave o SerpApi, dopo aver riletto i prezzi sulle pagine ufficiali. Non Bing.
5. **Rischio:** non copiare nel repo trascrizioni o didascalie complete da archivi.

## Correzioni successive
Nessuna nel testo.

## Pagine wiki collegate
- [TikTok](../entita/tiktok.md), [Instagram](../entita/instagram.md), [Apify](../entita/apify.md)
- [Limiti dell'ambiente di ricerca](../concetti/limiti-ambiente-ricerca.md)
- [Termini e rischi legali](../concetti/termini-e-rischi-legali.md)

## Fonte grezza
- [51-archivi-pubblici.md](../../raw/divisione-social/51-archivi-pubblici.md)
