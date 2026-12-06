---
tipo: fonte
aggiornato: 2026-12-06
fonti: [raw/divisione-social/changelog-2026-12-04.md]
stato: attuale
---

# Changelog della Divisione Social (2026-12-04)

## In breve
- Registro delle ondate di ricerca del 4 dicembre 2026, in ordine dalla più recente. Sono state fatte dodici ondate, dal brief v2 al brief v5.
- La divisione è nata il 2026-12-04 con una prima ricognizione di 8 ricercatori Haiku.
- Le decisioni più importanti: YouTube prima, Apify Free solo per i contenuti esclusivi, crediti gratuiti come piano C. Il piano B è passato dal Mac al PC Windows dell'utente.
- Le etichette: [V] se la fonte dichiara una prova o una verifica, altrimenti [NV].

## Dati chiave
| Dato | Valore | [V]/[NV] | Data |
|---|---|---|---|
| Whisper su mp4 | 12 MB e 31 MB (60 s): OK, circa 46,7 neuroni/min | [V] prova dal vivo | 2026-12-04 |
| Whisper large-v3-turbo | 46,6 neuroni/min (0,000513 $/min); accetta mp4 diretto; VTT in circa 4 s | [V] prova pratica | 2026-12-04 |
| Whisper, soglia gratuita | ≈214 min/giorno gratis | [NV] | 2026-12-04 |
| MeloTTS | deprecato dal 2026-11-20 (errore 5028) | [V] prova dal vivo | 2026-12-04 |
| Instagram oEmbed | senza token dal 2026-06-15, 1.000 richieste/ora; autore e miniatura rimossi dal 2025-11-03 | [NV] | 2026-12-04 |
| Apify Free | 5 $/mese; a credito esaurito l'account si blocca | [NV] | 2026-12-04 |
| ScrapeCreators | 100 crediti gratis; 47 $ = 25.000 crediti senza scadenza | [NV] | 2026-12-04 |
| Supadata | 100 crediti al mese | [NV] | 2026-12-04 |
| Cloudflare Browser Run (Free) | 10 min/giorno, 3 browser, 1 richiesta REST ogni 10 s | [NV] | 2026-12-04 |
| Containers Cloudflare | solo su Workers Paid | [NV] | 2026-12-04 |
| Business Discovery | limite di 1.000 query per utente all'ora (non 200) | [NV] | 2026-12-04 |
| Bing Search API | ritirata l'11/08/2025 | [NV] | 2026-12-04 |
| Smithery | proxy chiuso il 2026-10-31 | [NV] | 2026-12-04 |
| yt-dlp #17604 | aperta: `chrome-150` bloccato su TikTok; `chrome-146` funziona | [NV] | 2026-12-04 |

## Conclusioni e decisioni della fonte
- Brief v3, v4 e v5: correzioni da due revisioni indipendenti (costi TikTok, Gemini UE, pagina Facebook, attori della community, Workers AI in UE).
- Windows: l'utente ha un PC Windows. Il piano B è riscritto per Windows (yt-dlp, Utilità di pianificazione, PowerShell).
- Lacuna colmata: Windsor.ai, con Business Discovery e il profilo Creator dedicato. Free con 1 fonte e 30 giorni [NV].
- Crosspost reel↔Shorts: non misurabile dalla rete di questo ambiente. Proposta: lo misura il Worker.
- Legale: l'art. 70-ter non ha opt-out, il 70-quater sì. Art. 70-septies (L. 132/2025) per l'IA.
- Release: yt-dlp 2026.11.23; instaloader 4.16.1 (29/11); TikTok-Api v7.3.6 (28/11).

## Contraddizioni e superamenti
- **Mac di casa come piano B** (ondata pomeriggio) è superato dal **PC Windows** (notte).
- **Attori a pagamento sul Free:** "girano solo in demo" (sera, brief v3), ma il dossier 45 dice che il credito da 5 $ basta per `lurkapi` e `mu0i` (vedi dossier 63, n. 5).
- **Make Free:** "confermato" nell'ondata 11, ma il dossier 64 lo segna [NV].
- **Whisper:** 46,6, 46,63, 46,7 e 46,8 neuroni/min: differenze di arrotondamento tra le voci.

## Pagine wiki collegate
- [Apify](../entita/apify.md), [Workers AI](../entita/workers-ai.md), [yt-dlp](../entita/yt-dlp.md), [PC Windows](../entita/pc-windows.md)
- [Instagram](../entita/instagram.md), [TikTok](../entita/tiktok.md), [YouTube](../entita/youtube.md), [Make](../entita/make.md), [Windsor.ai](../entita/windsor-ai.md)
- [ScrapeCreators](../entita/scrapecreators.md), [Supadata](../entita/supadata.md), [Cloudflare Browser Run](../entita/cloudflare-browser-run.md)
- [oEmbed](../concetti/oembed.md), [Crediti gratuiti](../concetti/crediti-gratuiti.md), [Trascrizione video](../concetti/trascrizione-video.md)
- [Strategia social](../analisi/strategia-social.md), [costi](../costi.md), [roadmap](../roadmap.md)

## Fonte grezza
[raw/divisione-social/changelog-2026-12-04.md](../../raw/divisione-social/changelog-2026-12-04.md)
