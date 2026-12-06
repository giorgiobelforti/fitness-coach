---
tipo: concetto
aggiornato: 2026-12-06
fonti: [raw/divisione-social/36-export-dati-personali.md, raw/divisione-social/07-community-rischi.md, raw/divisione-social/32-skool.md, raw/divisione-social/62-via-del-consenso.md, raw/divisione-social/10-verifica-incrociata.md]
stato: da-verificare
---

# Export dei dati personali come canale di raccolta

## In breve
- Instagram e TikTok permettono a ogni utente di scaricare i propri dati in JSON (diritto alla portabilità, GDPR art. 20).
- Dal file si ricavano i reel **salvati** (Instagram) e i **preferiti** (TikTok): solo link, autore e data, non i video.
- È un canale **manuale e settimanale**, a costo zero: circa 2 minuti di lavoro dell'utente a settimana.
- Il coach legge solo il file, non entra mai nell'account. Niente automazioni, niente cookie, niente login del coach.
- Il parser open source esistente non legge le etichette in italiano: serve un parser nostro, basato sulle chiavi JSON.

## Dati chiave

| Dato | Valore | Fonte | [V]/[NV] | Data |
|---|---|---|---|---|
| Export Instagram, contenuto | Link, autore e data dei salvati in `saved_posts.json`. Raccolte in `saved_collections.json` | [36](../fonti/36-export-dati-personali.md) | [V] nomi file dal parser PR #26; menu [NV] | 2026-12-04 |
| Export Instagram, tempi | Da minuti a 48 ore. Una guida dice fino a 30 giorni | [36](../fonti/36-export-dati-personali.md) | [NV] | 2026-12-04 |
| Export TikTok | JSON, sezione "Favorite Videos" (preferiti). Scegliere "Tutti i dati": una selezione può perdere i preferiti | [36](../fonti/36-export-dati-personali.md) | [NV] nome esatto delle chiavi | 2026-12-04 |
| Scadenza dei link di download | Circa 4 giorni | [36](../fonti/36-export-dati-personali.md) | [NV] | 2026-12-04 |
| Parser `instasaved` (PR #26) | Unito il 3 ottobre 2026. Accetta solo etichette inglesi e francesi | [36](../fonti/36-export-dati-personali.md) | [V] letto dalla PR | 2026-10-03 |
| TikTok Data Portability API | Approvazione dichiarata in 3–4 settimane; solo per utenti dello Spazio economico europeo | [36](../fonti/36-export-dati-personali.md) | [V] annuncio 2024; tempi [NV] | 2024 |
| Watch Later di YouTube | Incerto se esce da Takeout. Alternativa: playlist "Coach" | [36](../fonti/36-export-dati-personali.md) | [NV] | 2026-12-04 |
| Costo | 0 € | [36](../fonti/36-export-dati-personali.md) | [NV] dichiarato | 2026-12-04 |
| Prezzo Apify per il post | 2,70 $/1000 (fonte 2026) contro 2,30 $/1000 del brief | [36](../fonti/36-export-dati-personali.md) | [NV] dati discordanti | 2026-12-04 |

## Per noi
- **Flusso proposto:** l'utente salva i reel su Instagram e i preferiti su TikTok; esporta due file a settimana e li carica nell'app (dalla pagina o con il [Comando rapido iOS](../entita/comando-rapido-ios.md)).
- **Cosa tiene il server:** solo URL, ID, data di salvataggio e autore pubblico. Per Instagram tiene solo i salvati della raccolta "Coach". Il file non viene salvato dopo l'elaborazione.
- **Analisi:** per ogni link nuovo si analizza il **singolo post pubblico** con [Apify](../entita/apify.md) o con il PC di casa (Piano B). Non si legge la lista privata: Apify non può farlo senza login.
- **Latenza:** circa una settimana per il batch. Per un reel importante si usa la condivisione dal telefono, che dà un risultato in pochi minuti.
- **File mai nel repo.** Il repo è pubblico (vedi [CLAUDE.md](../../../../CLAUDE.md)).
- **Dati personali:** la lista dei salvati rivela interessi e può rivelare dati di salute. Chiedere solo le categorie che servono ("Salvati" e "Preferiti"). Il file non va mandato a Workers AI (regola di [strategia v5](../analisi/strategia-social.md)).
- **Parser:** scrivere un parser nostro, con un test sul file reale (10–20 reel nella raccolta "Coach"). Non usare `instasaved` per account in italiano. Non copiare `tikfav`, che non ha licenza.
- **Endpoint:** riusare `POST /ingest-file` previsto nel Piano B. Il file resta sul server.
- **TikTok Data Portability API:** non si usa adesso. Va in [fonti da monitorare](../fonti-da-monitorare.md).
- **Esclusioni confermate:** script che usano l'API privata, login o cookie, o che scrivono sull'account (per esempio `Instagram-Saved-Controller`, che rimuove i salvati).

## Contraddizioni e dubbi
- **Tempi di export Instagram:** [36](../fonti/36-export-dati-personali.md) dice "minuti o qualche giorno" nel testo grezzo, e "fino a 48 ore" nel riassunto. Una guida dice fino a 30 giorni. Fonti discordanti, da misurare alla prima prova.
- **Incrementalità:** una nota della PR #26 dice che gli export Instagram sono incrementali. Non confermato.
- **Chiavi TikTok:** il nome esatto delle chiavi JSON per i preferiti non è verificato. Il primo import va fatto con un file di prova, con un controllo "0 link = allarme".
- **Permessi:** le guide ufficiali di Instagram e TikTok non sono state aperte dall'ambiente di ricerca. Il menu esatto è [NV] ([limiti dell'ambiente](limiti-ambiente-ricerca.md)).
- **Consenso di terzi:** nelle fonti c'è una via del consenso con modelli di email ([62](../fonti/62-via-del-consenso.md)). Non è collegata all'export. Non va usata senza un piano per la privacy dei creator (vedi [Termini e rischi legali](termini-e-rischi-legali.md)).
- **Costi:** prezzo Apify discordante (2,30 contro 2,70 $/1000) per lo stesso scraper di Instagram.

## Collegamenti
- Wiki: [Instagram](../entita/instagram.md), [TikTok](../entita/tiktok.md), [YouTube](../entita/youtube.md), [Apify](../entita/apify.md), [Comando rapido iOS](../entita/comando-rapido-ios.md), [Termini e rischi legali](termini-e-rischi-legali.md), [Blocco IP datacenter](blocco-ip-datacenter.md), [Fonti da monitorare](../fonti-da-monitorare.md), [Strategia social](../analisi/strategia-social.md).
- Fonti wiki: [07](../fonti/07-community-rischi.md), [10](../fonti/10-verifica-incrociata.md), [32](../fonti/32-skool.md), [36](../fonti/36-export-dati-personali.md), [62](../fonti/62-via-del-consenso.md).
- Raw: [36](../../raw/divisione-social/36-export-dati-personali.md), [62](../../raw/divisione-social/62-via-del-consenso.md).
