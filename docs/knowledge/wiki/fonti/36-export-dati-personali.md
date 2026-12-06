---
tipo: fonte
aggiornato: 2026-12-06
fonti: [raw/divisione-social/36-export-dati-personali.md]
stato: attuale
---

# 36 - Export dei dati personali come canale di raccolta (GDPR art. 20)

## In breve
- Instagram e TikTok permettono a ogni utente di scaricare i propri dati in JSON. Dentro ci sono i post salvati (Instagram) e i preferiti (TikTok), solo come link e data, non come video.
- Il flusso è manuale. Nessuna piattaforma offre un export programmato, e automatizzarlo è da escludere.
- Costo 0 €. Il canale è un recupero settimanale (circa 2 minuti di fatica), non un sistema in tempo reale.
- Il parser open source `instasaved` non legge le etichette italiane: serve un parser nostro, basato sulle chiavi JSON.
- TikTok Data Portability API: per ora non la si usa. Va in watchlist.

## Dati chiave

| Dato | Valore | [V]/[NV] | Data |
|---|---|---|---|
| Export Instagram: contenuto | Link, autore e data dei salvati in `saved_posts.json`; raccolte in `saved_collections.json` | [V] per i nomi dei file (letti dal parser PR #26). Menu: [NV] | 2026-12-04 |
| Export Instagram: tempi | Da minuti a 48 ore. Una guida dice fino a 30 giorni | [NV] | 2026-12-04 |
| Export TikTok | JSON, sezione "Favorite Videos". Scegliere "Tutti i dati" | [NV]. Nome esatto delle chiavi JSON non verificato | 2026-12-04 |
| Scadenza link TikTok | Circa 4 giorni | [NV] | 2026-12-04 |
| Costo dell'export | 0 € | [NV] (dichiarato dal ricercatore) | 2026-12-04 |
| TikTok Data Portability API | Approvazione dichiarata in 3-4 settimane; solo utenti EEA | [V] per l'annuncio TikTok (2024), tempi [NV] | 2024 / 2026-12-04 |
| Parser `instasaved` (PR #26) | Unito il 2026-10-03. Accetta solo etichette inglesi e francesi | [V] | 2026-10-03 |
| Watch Later di YouTube | Incerto se esce in Takeout | [NV] | 2026-12-04 |
| Prezzo Apify scraper Instagram | 2,70 $/1000 (fonte 2026) contro 2,30 $/1000 (brief) | [NV], dati discordanti | 2026-12-04 |

## Conclusioni e raccomandazioni della fonte
1. Sì, come canale di recupero settimanale a 0 €, con export fatti a mano dall'utente.
2. Nessuna automazione: niente export programmati, niente cookie, niente login del coach sull'account.
3. Instagram: export solo "Salvati", JSON, tutto il periodo. Il coach filtra la raccolta "Coach".
4. TikTok: export JSON con "Tutti i dati". Il coach legge solo i preferiti.
5. YouTube: creare a mano una playlist "Coach" ed esportarla con Takeout. Non affidarsi a "Guarda più tardi".
6. Non implementare la TikTok Data Portability API adesso. Metterla in `watchlist.md`.
7. Scrivere un parser nostro, con un test sul file reale. Non copiare `tikfav` (senza licenza).
8. Riusare l'endpoint di upload previsto nel Piano B (`POST /ingest-file`). Il file resta sul server, mai nel repo.
9. Chiedere all'utente di abilitare in rete `help.instagram.com`, `support.tiktok.com`, `developers.tiktok.com` e `support.google.com`.
10. Test con 10-20 reel nella raccolta "Coach" per verificare il parser.

Flusso proposto: l'utente salva i reel, esporta due file a settimana, li carica nell'app. Il Worker tiene solo URL, ID, data e autore pubblico, poi analizza il singolo post pubblico (non la lista privata). Latenza circa una settimana.

## Correzioni successive
Nessuna sezione di correzione in questa fonte. Resta aperta una domanda: se gli export Instagram siano incrementali (una nota della PR #26 dice di sì, non confermato).

## Pagine wiki collegate
- [Instagram](../entita/instagram.md)
- [TikTok](../entita/tiktok.md)
- [YouTube](../entita/youtube.md)
- [Apify](../entita/apify.md)
- [Comando rapido iOS](../entita/comando-rapido-ios.md)
- [Export dati personali](../concetti/export-dati-personali.md)
- [Termini e rischi legali](../concetti/termini-e-rischi-legali.md)
- [Fonti da monitorare](../fonti-da-monitorare.md)

## Fonte grezza
[raw/divisione-social/36-export-dati-personali.md](../../raw/divisione-social/36-export-dati-personali.md)
