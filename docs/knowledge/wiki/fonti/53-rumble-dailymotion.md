---
tipo: fonte
aggiornato: 2026-12-06
fonti: [raw/divisione-social/53-rumble-dailymotion.md]
stato: attuale
---

# Rumble e Dailymotion come fonte gratuita dei video dei coach (2026-12-04)

## In breve
- Rumble non è una scorciatoia per Squat University: il suo canale ufficiale è su YouTube. Nessun canale Rumble ufficiale è stato trovato [NV].
- yt-dlp sa leggere Rumble e Dailymotion (codice letto su GitHub) [V]. Ma i termini Rumble vietano l'automazione senza permesso scritto [V riassunto di terzi].
- L'unica via lecita e stabile per Rumble è la Platform API, con chiave da chiedere a un contatto Rumble.
- Dailymotion ha un'API pubblica documentata. I creator fitness che la usano sono pochi e non verificati.
- Non usare yt-dlp o attori di terzi su Rumble per scaricare video di creator senza permesso.

## Dati chiave
| Dato | Valore | [V]/[NV] | Data |
|---|---|---|---|
| Canale ufficiale di Squat University | YouTube, circa 6,9 milioni di iscritti (dato di terzi) | [V] fonte di terzi | 2026-12-04 |
| Canale Rumble di Squat University | non trovato | [NV] | 2026-12-04 |
| yt-dlp e Rumble | estrattori per video, sottotitoli e lista canale; nel codice letto non serve impersonation | [V] codice | 2026-12-04 |
| Impersonation su Rumble | un attore Apify dice 403 senza impersonation | [NV] fonte secondaria | 2026-12-04 |
| Termini Rumble | vietato software automatico senza permesso scritto; vietato lo scraping sistematico | [V] riassunto di terzi; testo ufficiale non letto | 2026-12-04 |
| Rumble Platform API | chiave da ottenere da un contatto Rumble | [V] doc citata; costi [NV] | 2026-12-04 |
| yt-dlp, lista utente Dailymotion | GraphQL, 100 video per pagina | [V] codice | 2026-12-04 |
| Dailymotion API pubblica | massimo 1.000 risultati per richiesta; limiti di frequenza non trovati | [V] snippet; limiti [NV] | 2026-12-04 |
| Greg Nuckols su Rumble (dossier 23) | handle "Live Big Lift Big" non confermato | [NV] | 2026-12-04 |
| Rumble, 403 da IP domestico o datacenter | non trovato | [NV] | 2026-12-04 |

## Conclusioni e raccomandazioni della fonte
1. **Non usare Rumble come fonte per Squat University.** Il canale ufficiale è su YouTube, già nell'app.
2. **Non usare yt-dlp o attori di terzi su Rumble** per scaricare video di creator senza permesso. Vale anche per i ricaricamenti non ufficiali.
3. **Per Rumble:** chiedere la chiave Platform API, oppure chiedere al creator il permesso per l'uso.
4. **Dailymotion:** verificare prima i canali ufficiali. Solo con API ufficiale o permesso esplicito.
5. **Lavoro utile subito:** verificare a mano i link Rumble del dossier 23 (Nuckols) e controllare se altri creator pubblicano su Rumble con un proprio profilo.

## Correzioni successive
Nessuna nel testo.

## Pagine wiki collegate
- [Termini e rischi legali](../concetti/termini-e-rischi-legali.md), [Via del consenso](../concetti/via-del-consenso.md)
- [Fonti testuali RSS](../concetti/fonti-testuali-rss.md)
- [Creator](../creator.md)
- [YouTube](../entita/youtube.md), [yt-dlp](../entita/yt-dlp.md)

## Fonte grezza
- [53-rumble-dailymotion.md](../../raw/divisione-social/53-rumble-dailymotion.md)
