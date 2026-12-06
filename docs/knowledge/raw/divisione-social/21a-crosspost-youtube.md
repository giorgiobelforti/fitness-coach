# Crosspost Instagram → YouTube Shorts: verifica – 2026-12-04

Obiettivo: capire se i creator ripubblicano i loro reel Instagram come YouTube Shorts (la "scoperta chiave" di `20-strategie-ibride.md`).

## Sintesi
- **Esito: non verificato.** Non sono riuscito a leggere nemmeno un Short e nemmeno un reel per nessuno dei 5 creator. Il risultato resta [NV].
- Causa principale: `www.youtube.com` non risolve dalla sessione (errore di rete, host fuori dall'elenco consentito). Ho smesso di provare altri host, come da indicazione dell'errore. Gli Invidious trovati nei risultati di ricerca non sono stati aperti: sono host diversi, e usarli per aggirare la regola di rete non è una scelta che spetta a me.
- Instagram: il motore di ricerca non indicizza i reel in modo utile. L'operatore `site:` non viene rispettato. Nessun link `instagram.com/reel/...` trovato per i 5 account.
- Indizio debole (non una prova): una fonte terza (OutlierKit, stima generata da un'AI) attribuisce a Jeff Nippard circa il 79% delle visualizzazioni del canale agli Shorts. Dice quanto pesano gli Shorts, non se sono copie dei reel [NV].
- Non posso dare una % di sovrapposizione. La decisione "crosspost sì/no" va rimandata a quando YouTube è raggiungibile.

## Tabella per creator

| Creator (IG) | Canale YouTube (ID / handle) | Shorts visti | Reel IG visti | Coppie coincidenti | % stimata | Fiducia | Metodo |
|---|---|---|---|---|---|---|---|
| jeffnippard | UC68TLK0mAEzUyHx5x5k-S1Q | 0 | 0 | nessuna | non determinabile | nulla | RSS non raggiungibile; ricerca senza reel |
| rpstrength | UCfQgsKhHjSyRLOp9mnffqVg | 0 | 0 | nessuna | non determinabile | nulla | RSS e pagina Shorts non raggiungibili; ricerca senza risultati Shorts |
| menno.henselmans | @menno.henselmans (canale esiste) | 0 | 0 | nessuna | non determinabile | nulla | Pagina Shorts non raggiungibile. Un freelance editor dice di lavorare sui suoi contenuti "short form" (fonte unica, [NV]) |
| drmilowolf_ | @DrMiloWolf (canale esiste, circa 125K iscritti da directory terza [NV]) | 0 | 0 | nessuna | non determinabile | nulla | Pagina Shorts non raggiungibile. Nei risultati compaiono video di reazione ad altri creator, non reel ripubblicati |
| squat_university | UCyPYQTT20IgzVw92LDvtClw (ID confermato in un link di ricerca) | 0 | 0 | nessuna | non determinabile | nulla | RSS non raggiungibile; ricerca senza Shorts. Lo stesso account Instagram è citato in podcast e sito ufficiale [V] |

Note sui canali:
- I tre ID YouTube dati nel brief sono coerenti con i link trovati in ricerca (Squat University e RP): nessun conflitto [V].
- Milo Wolf: il canale `@DrMiloWolf` esiste [V], ma il nome account Instagram `drmilowolf_` non è confermato da nessuna fonte [NV].

## Metodo replicabile

Cosa ho provato (e cosa ha funzionato):
1. `https://www.youtube.com/feeds/videos.xml?channel_id=<id>` (RSS): **bloccato** (DNS, `www.youtube.com` non risolve).
2. `https://www.youtube.com/@handle/shorts`: **bloccato** (stesso errore).
3. Istanze Invidious (`invidious.tiekoetter.com`, `invidious.cleberg.net`, ecc.): **non tentate**. Compaiono nei risultati di ricerca, ma sono host diversi e fuori dall'elenco consentito.
4. WebSearch con `site:youtube.com/shorts <nome>` e `site:instagram.com/reel <handle>`: **non funziona**. L'operatore viene ignorato e le pagine restituite sono articoli, podcast, directory.
5. Budget usato: 8 WebSearch su 15.

Quando la rete sarà aperta, il metodo da seguire è questo:
- Per ogni canale: RSS con `channel_id` (gli ultimi 15 video). Filtrare i link con `/shorts/`.
- Per Instagram: nessun accesso anonimo affidabile in questa sessione. Serve un controllo manuale su una lista di reel, oppure un tool approvato dall'utente.
- Confronto: stesso argomento, data entro 3 giorni, durata simile.

## Cosa consiglio
1. Chiedere all'utente di consentire `www.youtube.com` nelle impostazioni di rete della sessione (il messaggio di errore lo indica). Solo dopo, rifare il test con i 5 RSS. È un'operazione che tocca la policy di rete: la decide l'utente.
2. Non cambiare ancora la pipeline in base all'ipotesi "i creator ripubblicano su Shorts". Oggi è solo un'ipotesi [NV]. Nel file `20-strategie-ibride.md` la frase "Shorts pubblicati" resta vera per i canali (esistenza), ma la "copia" dei reel non è verificata.
3. Piano B che non dipende dal crosspost: la pipeline YouTube (canali lunghi più Shorts via API) copre comunque i contenuti pubblicati su YouTube, indipendentemente da Instagram.
4. Per la prossima sessione di ricerca: testare la somiglianza su 5 coppie reale/Short scelte a mano, in modo da stimare la % con dati veri.

## Fonti (URL)
- https://www.youtube.com/feeds/videos.xml?channel_id=UC68TLK0mAEzUyHx5x5k-S1Q (non raggiungibile) [NV]
- https://www.youtube.com/feeds/videos.xml?channel_id=UCfQgsKhHjSyRLOp9mnffqVg (non raggiungibile) [NV]
- https://www.youtube.com/feeds/videos.xml?channel_id=UCyPYQTT20IgzVw92LDvtClw (non raggiungibile) [NV]
- https://outlierkit.com/channel/jeffnippard (stima AI, 79% Shorts) [NV]
- https://creatordb.app/creatorstats/jeffnippard/ (dati IG/YouTube separati, senza elenco reel) [NV]
- https://barbend.com/news/best-fitness-content-creators-to-follow-in-2024/ (@rpstrength su IG, canale RP su YouTube) [V]
- https://creatomap.com/creator/4783 (canale @drmilowolf, circa 125K iscritti) [NV]
- https://contra.com/p/7X2ONBbP-menno-henselmans-or-short-form (freelance editor, short form) [NV]
- https://app.thoughtleaders.io/youtube/menno-henselmans (canale Menno, pagina a pagamento) [NV]
- Documentazione interna: `docs/knowledge/divisione-social/20-strategie-ibride.md`, `docs/knowledge/youtube.md`
