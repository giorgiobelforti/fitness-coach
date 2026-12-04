# Crosspost reel → YouTube Shorts: verifica (2026-12-04)

## Sintesi
- Non sono riuscito a verificare nessun crosspost. YouTube non è raggiungibile da questa sessione (errore di risoluzione DNS su www.youtube.com), quindi non ho potuto leggere né la pagina Shorts né i feed dei canali. [V] per l'errore.
- Non ho trovato liste di Shorts né di reel/TikTok per nessun creator. Le uniche informazioni sono statistiche di terzi e snippet.
- Trovati due channel ID (vedi tabella). Gli altri sono da trovare quando YouTube sarà raggiungibile.
- Nessuna percentuale di sovrapposizione è stimabile con fiducia. Restano [NV] per tutti.
- Il metodo proposto è replicabile appena la rete lo permette (vedi sotto).

## Tabella per creator

| Creator (IG / TikTok) | Canale YouTube | channel_id | N. Shorts trovati | N. reel/TikTok trovati | Coppie coincidenti | % stimata | Fiducia | Note |
|---|---|---|---|---|---|---|---|---|
| e3rehab | @E3Rehab | [NV] non trovato | 0 | 0 | nessuna | n.d. | molto bassa | Canale grande: circa 1,02 milioni di iscritti e 350 video (Nexlev, 16 nov 2026, [NV]). Le statistiche escludono gli Shorts. |
| theprehabguys (IG + TikTok) | @ThePrehabGuys | [NV] non trovato | 0 | 0 | nessuna | n.d. | molto bassa | Il canale trovato è di solito video lunghi con capitoli. Il podcast è un canale separato (@ThePrehabPodcast) [V, snippet]. |
| thebodyweightwarrior | @BodyweightWarrior | [NV] non trovato | 0 | 0 | nessuna | n.d. | molto bassa | Fonte del 2018 (intervista): più di 900.000 iscritti. Dato vecchio [NV]. |
| drandygalpin | @drandygalpin | UCe3R2e3zYxWwIhMKV36Qhkw (da URL di Social Blade [NV]) | 0 | 0 | nessuna | n.d. | molto bassa | Circa 202.000 iscritti e 210 video (Social Blade, data non chiara [NV]). Su CreatorDB: circa 367.000 follower IG e 192.000 iscritti YouTube (ago 2026 [NV]). |
| biolayne (Layne Norton) | @biolayne1 | [NV] non trovato | 0 | 0 | nessuna | n.d. | molto bassa | Circa 439.000 iscritti e 1,3k video (Social Blade [NV]). Non si sa quanti siano Shorts. |
| squatuniversity (TikTok) | UCyPYQTT20IgzVw92LDvtClw (dato dal brief) | UCyPYQTT20IgzVw92LDvtClw | 0 | 0 | nessuna | n.d. | molto bassa | Account TikTok @squatuniversity: circa 1,6 milioni di follower (statistiche di terzi, luglio 2026 [NV]). Il canale YouTube ha circa 6,8 milioni di iscritti (stesso dato [NV]). |

Legenda: n.d. = non determinabile. Fiducia molto bassa perché nessuna lista è stata letta.

## Metodo replicabile
Quando YouTube è raggiungibile (o in GitHub Actions, dove la rete è diversa [NV]):
1. Risolvere ogni handle in channel_id con YouTube Data API (`channels.list?forHandle=`, 1 unità) o leggere il sorgente della pagina `@handle`.
2. Leggere il feed RSS `https://www.youtube.com/feeds/videos.xml?channel_id=<id>` (ultimi 15 video, nessuna chiave) oppure la playlist "uploads" (`UU` + id senza `UC`) con `playlistItems.list` (1 unità).
3. Distinguere gli Shorts dal link `/shorts/` o dalla durata (≤ 60 s). Il feed RSS non indica sempre il tipo: in quel caso controllare la scheda Shorts.
4. Per IG/TikTok: non fare login e non usare account propri. Usare snippet di ricerca (`site:instagram.com/reel <handle>`) o la pipeline Apify già prevista, con tetto mensile.
5. Confrontare per titolo normalizzato e data (±3 giorni) e per didascalia/primi secondi. Una coppia conta solo se il titolo o la didascalia coincidono in modo chiaro. Le clip ricaricate con titolo diverso non vengono contate [NV].
6. Calcolare la % = coppie coincidenti / reel IG-TikTok controllati, su almeno 10 contenuti per creator.

## Cosa consiglio
- Non stimare la sovrapposizione ora: i dati non ci sono. Ripetere la verifica in una sessione con YouTube raggiungibile.
- Chiedere all'utente se può aggiungere `www.youtube.com` (e `youtube.com`) alle reti consentite della sessione. Non è un dato personale, ma richiede il suo ok.
- Priorità della verifica: Squat University (già con channel_id, confronto TikTok↔Shorts), poi Galpin (channel_id già noto), poi E3Rehab e BioLayne (canali grandi, più probabile crosspost).
- Per la pipeline, tenere YouTube come fonte primaria solo per i canali in cui il crosspost è confermato. Il resto resta su IG/TikTok via Apify.
- Il file `docs/knowledge/youtube.md` resta la fonte per quota e Gemini: non è stato riletto in questa sessione.

## Fonti (URL)
- https://www.nexlev.io/youtube-stats/@e3rehab (statistiche E3Rehab, [NV])
- https://socialblade.com/youtube/channel/UCe3R2e3zYxWwIhMKV36Qhkw (Galpin, channel_id da URL [NV])
- https://socialblade.com/youtube/handle/drandygalpin/videos (Galpin, [NV])
- https://creatordb.app/creatorstats/drandygalpin/ (Galpin, [NV])
- https://creatordb.app/creatorstats/squat-university/ (Squat University TikTok, [NV])
- https://socialblade.com/youtube/handle/biolayne1/achievements (BioLayne, [NV])
- https://tunein.com/podcasts/Health--Wellness-Podcasts/The-PRehab-Audio-Experience-p1967263 (Prehab, [V] snippet)
- https://rutube.ru/channel/33923836/ (non usato: non pertinente)
- Tentativi falliti: `www.youtube.com/@handle/shorts` per E3Rehab, ThePrehabGuys, BodyweightWarrior, DrAndyGalpin, biolayne1 (ENOTFOUND, [V]).
- Ricerche web usate: 7 su 15 (budget condiviso).
