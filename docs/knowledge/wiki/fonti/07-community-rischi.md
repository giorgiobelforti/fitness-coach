---
tipo: fonte
aggiornato: 2026-12-06
fonti: [raw/divisione-social/07-community-rischi.md]
stato: attuale
---

# Community, rischi tecnici e legali (ricerca del 2026-12-04)

## In breve
- Il rischio tecnico più concreto è il fallimento silenzioso: Instagram cambia i `doc_id` GraphQL, e la firma X-Bogus di TikTok può dare risposte vuote con stato 200.
- Gli IP di datacenter vengono bloccati subito. Gli URL dei video scadono in ore o al massimo in un giorno.
- Sul piano legale il rischio principale è contrattuale (termini d'uso), non penale. In UE contano GDPR e diritto d'autore.
- Per un uso personale a basso volume il rischio pratico è basso ma non zero. La scelta spetta all'utente. Non è un parere legale.

## Dati chiave
| Dato | Valore | [V]/[NV] | Data |
|---|---|---|---|
| Instaloader PR #2706 | `doc_id` Instagram deprecato; il fix usa un nuovo `doc_id` | [V] | 2026-06-29 / 2026-07-26 |
| TikTok, X-Bogus | risposta 200 con corpo vuoto (una sola segnalazione) | [NV] | 2026-11-11 |
| Meta contro Bright Data | sentenza del 23 gennaio 2024: vale per chi è loggato, caso specifico | [V] | 2024-01-23 |
| Meta ritira la causa | febbraio 2024 | [V] | 2024-02-26 |
| hiQ contro LinkedIn | 9° Circuito 2022: ingiunzione preliminare, non sentenza di merito | [V] | 2022 |
| Art. 70-ter L. 633/1941 | solo ricerca, senza opt-out | [NV] (commentari) | 2026-12-04 |
| Art. 70-quater L. 633/1941 | estrazione generale, con opt-out | [NV] (commentari) | 2026-12-04 |
| Art. 70-septies (L. 132/2025) | stesse regole per l'IA | [NV] | 2026-12-04 |
| Instagram, divieto di raccolta automatica | testo del 2019 confermato; testo attuale non letto | [V] (2019) / [NV] | 2026-12-04 |
| TikTok, divieto di raccolta automatica | senza approvazione scritta, secondo fonti secondarie | [NV] | 2026-12-04 |
| YouTube API, refresh dei dati | dati grezzi da aggiornare o cancellare ogni 30 giorni | [NV] (snippet) | 2026-12-04 |

## Conclusioni e raccomandazioni della fonte
1. Nessun account personale e nessun account dedicato in automazione. La lettura pubblica tramite attore non richiede login.
2. Solo fornitori terzi per il recupero dei post. Nessuno scraping diretto dal Worker o da datacenter.
3. Basso volume: poche decine di post a settimana, tetto di spesa per run (`maxTotalChargeUsd=0.5`), due esecuzioni a settimana.
4. Trattare il vuoto come errore: zero elementi o video senza `videoUrl` vanno segnalati, non contati come coda completata.
5. Scaricare il file subito. Se arriva un 403, rilanciare il singolo post. Non memorizzare il link.
6. Salvare solo consigli distillati con autore, link, data e tag. Cancellare il file video dopo l'analisi.
7. Se un creator chiede di essere tolto, va rimosso dal database e dalla watchlist.
8. Il rischio residuo va comunicato all'utente come scelta consapevole. Se l'app diventasse pubblica, andrebbe rivisto con un professionista.

Ondata 6 (voci della community, giugno-dicembre 2026): nessuna nuova rottura di TikTok via yt-dlp. Il rischio di Instagram è il cambio dei `doc_id`, non il login. Nessun prezzo nuovo verificato. Hacker News, Reddit e X non letti.

## Contraddizioni e dubbi
- **Art. 70-ter:** il dossier diceva "salvo opt-out". La verifica ha corretto: per la ricerca non c'è opt-out.
- **Meta e Bright Data:** non è verificato che la distinzione Facebook e Instagram fosse nel caso.
- **Durata degli URL TikTok e Instagram:** fonti contrastanti.
- **Termini Meta, raccolta automatica:** solo citazione secondaria. Testo ufficiale non letto.

## Pagine wiki collegate
- [Termini e rischi legali](../concetti/termini-e-rischi-legali.md), [Opt-out TDM](../concetti/opt-out-tdm.md), [Via del consenso](../concetti/via-del-consenso.md)
- [Blocco IP datacenter](../concetti/blocco-ip-datacenter.md), [Profilo dedicato](../concetti/profilo-dedicato.md), [Export dati personali](../concetti/export-dati-personali.md)
- [Instagram](../entita/instagram.md), [TikTok](../entita/tiktok.md), [YouTube](../entita/youtube.md), [Instaloader](../entita/instaloader.md), [yt-dlp](../entita/yt-dlp.md), [Apify](../entita/apify.md)
- [Gemini](../entita/gemini.md), [Skool](../entita/skool.md), [Podcast e newsletter](../entita/podcast-e-newsletter.md)

## Correzioni successive
- **Verifica ondata 2 (2026-12-04):** art. 70-ter corretto (senza opt-out). Il dossier diceva "salvo opt-out".
- **Verifica ondata 2-bis (2026-12-04):** l'accordo da 500.000 dollari in hiQ non è verificato. Il testo dell'art. 70 L. 633/1941 per uso personale resta non verificato.

## Fonte grezza
[raw/divisione-social/07-community-rischi.md](../../raw/divisione-social/07-community-rischi.md)
