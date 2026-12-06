---
tipo: fonte
aggiornato: 2026-12-06
fonti: [raw/divisione-social/04-api-ufficiali.md]
stato: attuale
---

# API ufficiali Meta e TikTok: quali leggono i reel dei trainer? (ricerca del 2026-12-04)

## In breve
- Nessuna API ufficiale permette di scaricare o trascrivere i reel pubblici di terzi per un privato. Le API danno metadati e, in parte, l'URL del video.
- Meta: Business Discovery dà didascalie, data e conteggi di account di terzi. Su account non nostri probabilmente serve App Review.
- TikTok: nessuna API utile per un privato. Display API legge solo i propri video; Research API è riservata agli accademici.
- Nota v4: oEmbed non va usato nella pipeline. Per Business Discovery la via praticabile è Make o Windsor.

## Dati chiave
| Dato | Valore | [V]/[NV] | Data |
|---|---|---|---|
| Instagram Basic Display API | spenta dal 4 dic 2024 | [NV] | 2024-12-04 |
| Business Discovery su account di terzi | probabilmente serve Advanced Access, App Review e Business Verification | [NV] | 2026-12-04 |
| Business Discovery, limite di frequenza | da 240 a 1.000 query per utente all'ora | [V] | 2026-06-22 |
| Business Discovery, `media_url` | spesso omesso (copyright, download disattivato) | [V] | 2026-07-30 |
| oEmbed Meta senza token | data discordante: 15 giugno (blog) o 15 maggio 2026 (changelog) | [NV] | 2026 |
| TikTok Display API | legge solo i propri video | [NV] | 2026-12-04 |
| TikTok Research API | solo accademici non profit di USA ed Europa | [NV] | 2026-08-04 |
| Costo delle API Meta e TikTok | 0 euro (il costo vero è il fornitore dei video) | [NV] | 2026-12-04 |

## Conclusioni e raccomandazioni della fonte
1. Business Discovery con account dedicato: lista dei reel recenti, didascalie, conteggi e, dove c'è, l'URL video. Primo test con un profilo di prova su Graph API Explorer.
2. oEmbed per i link a mano: **superato dalla Nota v4**, che lo esclude dalla pipeline.
3. Non scaricare video con questo percorso senza un'analisi legale. Per l'analisi video restare su Apify, segnalando il rischio dei termini d'uso.
4. TikTok: nessuna API ufficiale utile. Usare il fornitore esterno. Non chiedere la Research API.
5. Scartare: Basic Display API (spenta), Content Library (solo accademici), Research API e Commercial Content API.
6. Prima di costruire: verificare Business Discovery, il changelog Instagram e il limite di frequenza da una rete che raggiunge Meta e TikTok.

## Contraddizioni e dubbi
- **oEmbed Instagram:** il titolo dice "senza token dal 2026", ma la data cambia tra le fonti. L'esempio ufficiale non ha il campo `title`. La didascalia non esce dall'embed.
- **Business Discovery su terzi:** la fonte stessa non trova un caso esplicito. La regola generale dice di sì.
- **Termini Instagram:** non è chiaro se il "download" vieti anche il `media_url` per analisi privata.

## Pagine wiki collegate
- [Instagram](../entita/instagram.md), [TikTok](../entita/tiktok.md), [Windsor AI](../entita/windsor-ai.md), [Make](../entita/make.md)
- [Business Discovery](../concetti/business-discovery.md), [oEmbed](../concetti/oembed.md), [Profilo dedicato](../concetti/profilo-dedicato.md)
- [Termini e rischi legali](../concetti/termini-e-rischi-legali.md)
- [Classifica strade di accesso](../analisi/classifica-strade-accesso.md)

## Correzioni successive
- **Nota v4 (2026-12-04):** oEmbed non va usato nella pipeline (termini Meta, solo front-end). Business Discovery su terzi richiede Advanced Access e App Review: la via praticabile è Make o Windsor (dossier 40 e 25).
- **Verifica ondata 2-bis (2026-12-04):** la riga oEmbed e la bozza "la didascalia arriva da oEmbed" sono state corrette: l'esempio ufficiale non ha `title`.

## Fonte grezza
[raw/divisione-social/04-api-ufficiali.md](../../raw/divisione-social/04-api-ufficiali.md)
