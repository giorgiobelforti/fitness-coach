---
tipo: entita
aggiornato: 2026-12-06
fonti: [raw/divisione-social/10-verifica-incrociata.md, raw/divisione-social/12-oembed-embed.md, raw/divisione-social/40-nocode-moduli-pubblici.md, raw/divisione-social/44-facebook-threads.md, raw/divisione-social/55-profilo-dedicato-guida.md, raw/divisione-social/60-proposta-watchlist.md, raw/divisione-social/63-revisione-brief-v4.md, raw/divisione-social/65-piano-test-utente.md]
stato: da-verificare
---

# Facebook (Reel di Pagina) e Threads

## In breve
- Facebook non offre una via aperta per scaricare i reel di terzi. Leggere le Pagine altrui richiede PPCA, App Review e Business Verification, e non è confermato che restituisca il file mp4.
- Threads ha più aperture (ricerca per parola chiave, profili pubblici), ma richiede App Review. I creator principali dei nostri elenchi non risultano su Threads.
- Non è una strada prioritaria: nessun video di Facebook o Threads entra nella pipeline.
- Il solo punto concreto è la Pagina Facebook: serve per Business Discovery e per Make. Chi la amministra è una decisione aperta, legata al vincolo sul profilo principale.
- oEmbed per Facebook e Threads è escluso dalla pipeline (Nota v4).

## Dati chiave

| Dato | Valore | Fonte | [V]/[NV] | Data |
|---|---|---|---|---|
| PPCA (Page Public Content Access) | richiede App Review e Business Verification. Guida aggiornata il 30 giugno 2026 | [44](../fonti/44-facebook-threads.md) | [V] snippet | 2026-06-30 |
| Campo `source` (mp4) su `/{page-id}/videos` di Pagine altrui | non confermato in nessuna fonte del 2026 | [44](../fonti/44-facebook-threads.md) | [NV] | 2026-12-04 |
| yt-dlp, issue #15161 | errore "Cannot parse data" sui reel. Soluzione standard: aggiornare yt-dlp | [44](../fonti/44-facebook-threads.md) | [V] snippet GitHub | 2026-12-04 |
| Threads, ricerca per parola chiave | 2.200 query ogni 24 ore (documentazione del 21 gennaio 2026). Un'altra versione: 25 risultati su 100 | [44](../fonti/44-facebook-threads.md) | [V] doc; versione alternativa [NV] | 2026-01-21 |
| Threads, lookup di profilo | profili con almeno 100 follower (prima la soglia era 1.000) | [44](../fonti/44-facebook-threads.md) | [V] snippet | 2026-04-13 |
| Threads, oEmbed senza token | 3 marzo 2026 (changelog) oppure 15 giugno 2026 (blog). Date discordanti | [44](../fonti/44-facebook-threads.md), [12](../fonti/12-oembed-embed.md) | [NV] | 2026 |
| Threads, oEmbed per profili | profili pubblici embeddabili | [44](../fonti/44-facebook-threads.md) | [V] changelog | 2026-11-03 |
| Threads, campi oEmbed | html, type, version, provider_name, provider_url, width. Nessun `author_name` | [12](../fonti/12-oembed-embed.md) | [V] due snippet | 2026-12-04 |
| Meta oEmbed senza token | per contenuti pubblici, senza App Review (blog Meta, 15 giugno 2026). La reference del 1 luglio 2026 dice ancora che serve review | [10](../fonti/10-verifica-incrociata.md), [44](../fonti/44-facebook-threads.md) | [V] blog; discordanza con la reference | 2026-06-15 |
| Creator principali su Threads | non trovati | [44](../fonti/44-facebook-threads.md) | [NV] | 2026-12-04 |
| Pagine Facebook da verificare a mano | Squat University, E3 Rehab, Prehab, Jeff Nippard. Per Adam Meakins e Rehab Science non è stato trovato nulla | [44](../fonti/44-facebook-threads.md) | [NV] | 2026-12-04 |
| Login Make | il login Facebook dentro Make passa dal profilo che amministra la Pagina | [40](../fonti/40-nocode-moduli-pubblici.md), [63](../fonti/63-revisione-brief-v4.md) | [NV] | 2026-12-04 |
| Costo delle API | 0 euro. Il costo vero resta il fornitore esterno per i video | [44](../fonti/44-facebook-threads.md) | [NV] | 2026-12-04 |

## Per noi
- **Priorità bassa.** Nessun reel di Facebook e nessun post di Threads nella pipeline. Il tempo va su YouTube, Instagram e TikTok.
- **Pagina Facebook:** serve per creare il collegamento di Business Discovery e del modulo Make. Una sola Pagina, con nome di progetto, collegata al profilo Creator dedicato ([profilo dedicato](../concetti/profilo-dedicato.md)).
- **Chi la amministra:** il `CLAUDE.md` vieta di usare l'account principale. Il piano di test chiede di amministrare la Pagina dal profilo personale ([65](../fonti/65-piano-test-utente.md)). La revisione v4 chiede un profilo separato ([63](../fonti/63-revisione-brief-v4.md), punto 8). Va chiesto all'utente.
- **oEmbed:** escluso per i termini Meta (solo vista front-end). Vale anche per Facebook e Threads ([63](../fonti/63-revisione-brief-v4.md), punto 30). Il dossier 44 lo consigliava ancora: quel punto è superato.
- **Test utile, se serve:** una chiamata a `/{page-id}/videos` con un token di test, solo su Pagine proprie. E una risposta reale di `threads/oembed`. Vanno fatti da una rete che raggiunge Meta.

## Contraddizioni e dubbi
- **Admin della Pagina:** il `CLAUDE.md` vieta l'account principale. La strategia v5 (sezione 0-ter) dice che l'amministratore è una "decisione esplicita dell'utente". Il piano di test chiede il profilo personale. Decisione ancora aperta.
- **oEmbed per Facebook e Threads:** il dossier 44 lo raccomanda. La Nota v4 e il brief lo escludono ([63](../fonti/63-revisione-brief-v4.md)).
- **Data del oEmbed senza token:** 3 marzo 2026 oppure 15 giugno 2026. La reference Meta del 1 luglio dice che il token richiede review ([44](../fonti/44-facebook-threads.md)).
- **Threads, ricerca per parola chiave:** 2.200 query al giorno, o 25 risultati su 100. Le due cifre non si conciliano ([44](../fonti/44-facebook-threads.md)).
- **Make e profilo personale:** se il login Make passa dal profilo personale che amministra la Pagina, il vincolo sul profilo principale si estende a Make ([63](../fonti/63-revisione-brief-v4.md), punto 9).
- **Facebook Reels e Threads:** non verificati dalla ricerca del 4 dicembre, per esaurimento del budget web ([20](../fonti/20-strategie-ibride.md)).

## Collegamenti
- Pagine wiki: [Instagram](instagram.md), [TikTok](tiktok.md), [yt-dlp](yt-dlp.md), [Make](make.md), [Windsor.ai](windsor-ai.md), [Gemini](gemini.md), [Apify](apify.md), [Podcast e newsletter](podcast-e-newsletter.md), [Creator](../creator.md).
- Concetti: [Business Discovery](../concetti/business-discovery.md), [oEmbed](../concetti/oembed.md), [Profilo dedicato](../concetti/profilo-dedicato.md), [Termini e rischi legali](../concetti/termini-e-rischi-legali.md).
- Analisi e operativi: [Strategia social](../analisi/strategia-social.md), [Piano test utente](../analisi/piano-test-utente.md), [Costi](../costi.md).
- Fonti: [44](../fonti/44-facebook-threads.md), [12](../fonti/12-oembed-embed.md), [40](../fonti/40-nocode-moduli-pubblici.md), [55](../fonti/55-profilo-dedicato-guida.md), [63](../fonti/63-revisione-brief-v4.md), [65](../fonti/65-piano-test-utente.md).
- Raw: [44-facebook-threads.md](../../raw/divisione-social/44-facebook-threads.md), [12-oembed-embed.md](../../raw/divisione-social/12-oembed-embed.md), [63-revisione-brief-v4.md](../../raw/divisione-social/63-revisione-brief-v4.md).
