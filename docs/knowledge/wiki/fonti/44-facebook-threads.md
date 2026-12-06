---
tipo: fonte
aggiornato: 2026-12-06
fonti: [raw/divisione-social/44-facebook-threads.md]
stato: attuale
---

# 44 - Facebook (Reel di Pagina) e Threads: ci sono vie più aperte?

## In breve
- Facebook: nessuna via aperta per scaricare i reel di terzi. Leggere le Pagine altrui richiede PPCA, App Review e Business Verification. Non c'è conferma che restituisca il file mp4.
- yt-dlp su `facebook.com/reel` è fragile e, usato sui reel di trainer, va contro i termini d'uso [NV].
- Threads ha più aperture (ricerca per parola chiave, profili pubblici), ma richiede App Review. I creator principali non risultano su Threads.
- oEmbed serve per i link singoli, ma solo come embed HTML: niente file video. Nota v4: oEmbed non va usato nella pipeline.
- Non è una strada prioritaria.

## Dati chiave

| Dato | Valore | [V]/[NV] | Data |
|---|---|---|---|
| PPCA (Page Public Content Access) | Richiede App Review e Business Verification. Ultimo aggiornamento della guida: 30 giugno 2026 | [V] (snippet) | 2026-06-30 |
| `source` (mp4) su `/{page-id}/videos` di Pagine di terzi | Non confermato in nessuna fonte 2026 | [NV] | 2026-12-04 |
| yt-dlp, issue #15161 | Errore "Cannot parse data" su reel. Soluzione standard: aggiornare yt-dlp | [V] (snippet GitHub) | 2026-12-04 |
| Threads keyword search, limite | 2.200 query ogni 24 ore (doc 21 gennaio 2026). Un'altra versione dice 25 risultati su 100 | [V] (doc). [NV] (versione alternativa) | 2026-01-21 |
| Threads profile lookup, soglia | Profili con almeno 100 follower (prima 1.000) | [V] (snippet) | 2026-04-13 |
| Threads oEmbed senza token | 3 marzo 2026 nel changelog, oppure 15 giugno 2026 nel blog | [NV] date discordanti | 2026 |
| Meta oEmbed senza token | Per contenuti pubblici, senza App Review (blog Meta). La reference del 1 luglio 2026 dice ancora che il token richiede review | [V] blog. Discordanza con la reference | 2026-06-15 |
| Threads oEmbed, profili | Profili pubblici embeddabili | [V] (changelog) | 2026-11-03 |
| Creator su Threads | Non trovati. Pagine Facebook da verificare a mano | [NV] | 2026-12-04 |

## Conclusioni e raccomandazioni della fonte
1. Non puntare su Facebook per i video. PPCA richiede review e verifica d'impresa, e non è confermato che restituisca l'mp4. Il download con yt-dlp è fragile e contro i termini.
2. Threads: non prioritario. Se servisse, `profile_lookup` e `profile_posts` sono la via ufficiale, ma richiedono review.
3. Usare oEmbed per i link singoli. Questo punto è superato dalla Nota v4 (vedi sotto).
4. Verificare a mano le Pagine Facebook di Squat University, E3 Rehab, Prehab e Jeff Nippard. Per Adam Meakins e Rehab Science non è stato trovato nulla.
5. Test da fare da una rete che raggiunge Meta: una chiamata a `/{page-id}/videos` con un token di test, solo sulle Pagine proprie. E una risposta reale di `threads/oembed`.
6. Costi: le API qui sono gratis. Il costo vero resta il fornitore esterno (Apify) per i video.

## Correzioni successive

**Nota v4 (2026-12-04), dal brief del capo divisione.** oEmbed non va usato nella pipeline: i termini Meta lo limitano al front-end. Le scelte aggiornate sono nel brief `00-brief-capo-divisione.md`. Il punto 3 delle raccomandazioni sopra è quindi superato.

## Pagine wiki collegate
- [Facebook e Threads](../entita/facebook-threads.md)
- [Instagram](../entita/instagram.md)
- [yt-dlp](../entita/yt-dlp.md)
- [oEmbed](../concetti/oembed.md)
- [Creator](../creator.md)
- [Termini e rischi legali](../concetti/termini-e-rischi-legali.md)

## Fonte grezza
[raw/divisione-social/44-facebook-threads.md](../../raw/divisione-social/44-facebook-threads.md)
