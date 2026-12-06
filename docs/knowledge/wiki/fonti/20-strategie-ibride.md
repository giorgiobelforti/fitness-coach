---
tipo: fonte
aggiornato: 2026-12-06
fonti: [raw/divisione-social/20-strategie-ibride.md]
stato: attuale
---

# Strategie ibride a costo zero (ondata 3)

## In breve
- Il canale YouTube dei creator conta più del previsto: Nippard, RP (rpstrength) e Squat University pubblicano Shorts. Per questi si può usare YouTube Data API più Gemini, senza Instagram o TikTok.
- Su 12 handle Instagram, solo 3 hanno Shorts confermati, più Menno Henselmans (canale presente). Stima: circa un quarto dei creator, [NV].
- Podcast e blog sono testo gratuito, senza rischio di ban.
- Ordine consigliato: YouTube, poi blog e podcast, poi Apify per i post IG e TikTok che non esistono altrove.
- Facebook Reels, Threads, la pipeline "solo testo" e le pipeline indie non sono state verificate: budget di ricerca esaurito.

## Dati chiave

| Dato | Valore | [V]/[NV] | Data |
|---|---|---|---|
| Nippard, quota visualizzazioni da Shorts | circa 79% (stima di un sito generata da AI) | NV | 2026-12-04 |
| Nippard, iscritti YouTube | circa 8,7 milioni (dato di terzi) | NV | 2026-12-04 |
| RP (rpstrength), iscritti YouTube | circa 3,9 milioni (Socialblade) | NV | 2026-12-04 |
| RP, account Instagram | @rpstrength | V (BarBend) | 2026-12-04 |
| Squat University, iscritti YouTube | circa 6,9 milioni (Socialblade) | NV | 2026-12-04 |
| Data API YouTube, quota | 10.000 unità al giorno; `playlistItems.list` costa 1 unità | NV (riportato da youtube.md) | 2026-12-04 |
| Gemini free, video al giorno | 8 ore (dichiarato in youtube.md, non verificato) | NV | 2026-12-04 |
| Worker, errore Gemini | "User location not supported" (riportato da youtube.md) | NV | 2026-12-04 |
| Pipeline Apify, costo | circa 1,5 $ al mese (da social-instagram-tiktok.md) | NV | 2026-12-04 |

## Conclusioni e raccomandazioni della fonte
1. Costruire per primo il flusso YouTube: Data API per trovare i nuovi Shorts e video (Nippard, RP, Squat U, Menno), poi Gemini con URL.
2. Verificare prima che Gemini accetti l'URL `/shorts/`. Se no, usare l'URL `watch?v=` dello stesso ID.
3. Aggiungere i blog di RP, Menno e Stronger by Science come fonte di testo, rispettando robots.txt.
4. Per i creator senza YouTube (Galpin, Meakins, Prehab Guys?) restare sulla pipeline Apify, con controllo mensile.
5. Nella sessione successiva: cercare Facebook Reels e Threads, la pipeline indie, e confrontare didascalia e video su 10 post.
6. Un profilo social dedicato serve solo per le fonti che richiedono il login. Per YouTube e blog non serve.

## Correzioni successive
Nessuna sezione di verifica successiva nel file. Il file dice che la sezione "Crosspost" è in realtà un'ipotesi: la verifica di 21a e 21b (stesso giorno) non ha potuto confermare i reel copiati su Shorts.

## Pagine wiki collegate
- [Strategia social](../analisi/strategia-social.md)
- [YouTube](../entita/youtube.md), [Gemini](../entita/gemini.md), [Apify](../entita/apify.md), [Podcast e newsletter](../entita/podcast-e-newsletter.md), [Facebook e Threads](../entita/facebook-threads.md)
- [Deduplica reel e short](../concetti/deduplica-reel-short.md), [Fonti testuali RSS](../concetti/fonti-testuali-rss.md), [Profilo dedicato](../concetti/profilo-dedicato.md)

## Fonte grezza
- [raw/divisione-social/20-strategie-ibride.md](../../raw/divisione-social/20-strategie-ibride.md)
