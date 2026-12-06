---
tipo: concetto
aggiornato: 2026-12-06
fonti: [raw/divisione-social/04-api-ufficiali.md, raw/divisione-social/10-verifica-incrociata.md, raw/divisione-social/12-oembed-embed.md, raw/divisione-social/44-facebook-threads.md, raw/divisione-social/60-proposta-watchlist.md, raw/divisione-social/63-revisione-brief-v4.md, raw/ricerche-2026-12/social-instagram-tiktok.md]
stato: attuale
---

# oEmbed (Instagram, TikTok, Threads)

## In breve
- oEmbed è un endpoint che restituisce l'HTML per incorporare un post. Per Instagram, da metà 2026, non richiede più token per i contenuti pubblici.
- Non dà il link diretto del video, né la trascrizione, né l'elenco dei post di un profilo. Non è una fonte di dati per la pipeline.
- I termini Meta limitano l'uso alla vista front-end: metadati per altri scopi sono "strictly prohibited" (snippet della doc Meta).
- **Decisione:** dalla Nota v4 del brief, oEmbed non va usato nella pipeline, né per Instagram né per Facebook e Threads. Restano le pagine embed escluse.
- Il costo degli endpoint è zero.

## Dati chiave

| Dato | Valore | Fonte | [V]/[NV] | Data |
|---|---|---|---|---|
| oEmbed Instagram senza token | attivo. Campi: html, provider_name, provider_url, width, height, type, version | [12](../fonti/12-oembed-embed.md) | [V] changelog e blog Meta | 2026 |
| Data di attivazione | 15 maggio 2026 (changelog) oppure 15 giugno 2026 (blog Meta) | [12](../fonti/12-oembed-embed.md), [10](../fonti/10-verifica-incrociata.md) | [NV] date discordanti | 2026 |
| Campi rimossi | author_name, author_url, thumbnail_url, thumbnail_width, thumbnail_height. Dal 3 novembre 2025 | [12](../fonti/12-oembed-embed.md), [10](../fonti/10-verifica-incrociata.md) | [V] due snippet | 2025-11-03 |
| Titolo (didascalia) in oEmbed IG | non elencato nei campi. Probabilmente assente dall'embed | [12](../fonti/12-oembed-embed.md) | [NV] | 2026-12-04 |
| Limite senza token | 1.000 richieste per endpoint all'ora. Con token approvato fino a 5 milioni al giorno (snippet) | [12](../fonti/12-oembed-embed.md) | [V] snippet | 2026-12-04 |
| Termini | uso solo per la vista front-end. Altri usi di metadati: vietati | [12](../fonti/12-oembed-embed.md) | [V] snippet doc Meta. Parere legale necessario | 2026-12-04 |
| oEmbed TikTok | senza autenticazione. Esempio video: html, thumbnail_url, provider_name, provider_url, version, type | [12](../fonti/12-oembed-embed.md) | forma [V]; risposta reale [NV] | 2026-12-04 |
| oEmbed Threads | html, type, version, provider_name, provider_url, width. Nessun author_name | [44](../fonti/44-facebook-threads.md) | [V] due snippet | 2026-12-04 |
| Pagine `/embed/captioned` con `video_url` | nessuna fonte trovata | [12](../fonti/12-oembed-embed.md) | [NV] | 2026-12-04 |
| Costo | zero euro per gli endpoint oEmbed | [12](../fonti/12-oembed-embed.md) | [V] | 2026-12-04 |

## Per noi
- **Pipeline:** oEmbed non entra nella pipeline. Il Comando Rapido manda solo il link al Worker, e il Worker legge l'ID dallo shortcode che `parseContentUrl` già gestisce. Vedi la proposta 7 in [strategia v5](../analisi/strategia-social.md).
- **Liste di post:** oEmbed non sostituisce Business Discovery ([business-discovery](business-discovery.md)). Non dà l'elenco dei reel recenti di un profilo.
- **Sicurezza:** le pagine embed e `embed/v2` restano escluse: rischio di termini e tecnico alto, nessuna prova che funzionino.
- **Se servisse un anteprima** di un link singolo, si limiterebbe alla vista front-end e comunque serve un parere legale.

## Contraddizioni e dubbi
- **Data di attivazione:** 15 maggio 2026 nel changelog, 15 giugno 2026 nel blog Meta. Per Threads compare anche il 3 marzo ([44](../fonti/44-facebook-threads.md)).
- **Campi rimossi:** un snippet li cita ancora. Il dato è discordante ([12](../fonti/12-oembed-embed.md)).
- **Senza App Review:** il blog dice che non serve; la pagina oEmbed sembra dire di sì. La reference Meta dell'1 luglio 2026 dice ancora che il token richiede review ([44](../fonti/44-facebook-threads.md)).
- **TikTok oEmbed:** la ricerca di dicembre dice che restituisce titolo, autore e miniatura. Nell'esempio ufficiale mancano titolo e autore. Corretto nel dossier 12 ([12](../fonti/12-oembed-embed.md)).
- **Dossier 04:** diceva che oEmbed restituisce miniatura e autore. È sbagliato su entrambi i campi ([12](../fonti/12-oembed-embed.md)).
- **Pipeline:** il dossier 44 e il 47 consigliano ancora oEmbed per link singoli. Non sono stati marcati come superati, ma la Nota v4 li esclude ([63](../fonti/63-revisione-brief-v4.md), punti 9 e 30).
- **Verifica legale:** l'uso di `html` e `title` in un'app personale non è stato valutato da un legale ([12](../fonti/12-oembed-embed.md)).

## Collegamenti
- Pagine wiki: [Instagram](../entita/instagram.md), [TikTok](../entita/tiktok.md), [Facebook e Threads](../entita/facebook-threads.md).
- Concetti: [Business Discovery](business-discovery.md), [Termini e rischi legali](termini-e-rischi-legali.md), [Sottotitoli nativi](sottotitoli-nativi.md).
- Analisi e operativi: [Strategia social](../analisi/strategia-social.md), [Costi](../costi.md).
- Fonti: [12](../fonti/12-oembed-embed.md), [04](../fonti/04-api-ufficiali.md), [10](../fonti/10-verifica-incrociata.md), [44](../fonti/44-facebook-threads.md), [63](../fonti/63-revisione-brief-v4.md).
- Raw: [12-oembed-embed.md](../../raw/divisione-social/12-oembed-embed.md), [60-proposta-watchlist.md](../../raw/divisione-social/60-proposta-watchlist.md).
