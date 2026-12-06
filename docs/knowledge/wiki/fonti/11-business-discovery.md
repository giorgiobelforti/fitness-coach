---
tipo: fonte
aggiornato: 2026-12-06
fonti: [raw/divisione-social/11-business-discovery.md]
stato: attuale
---

# Instagram Business Discovery con un profilo dedicato

**In breve**
- Business Discovery legge i metadati (didascalia, data, permalink, conteggi) di account Instagram Business o Creator altrui, tramite Graph API. Serve un account dedicato collegato a una Pagina Facebook e un'app Meta.
- In modalità sviluppo funziona solo per i propri account o per quelli con ruolo. Per account professionali di terzi serve Advanced Access (App Review): regola generale [V], applicazione a Business Discovery probabile [NV].
- Dal 30 luglio 2026 `media_url` dei video (reel compresi) è omesso sui media altrui. Quindi non è affidabile per scaricare i reel.
- Costo delle API: 0 euro. Il costo reale è il tempo di setup, l'eventuale App Review e il rinnovo del token ogni 60 giorni.

**Dati chiave**

| Dato | Valore | [V]/[NV] | Data |
|---|---|---|---|
| Percorso principale | Business Discovery con Facebook Login | [V] (snippet doc Meta) | 2026-12-04 |
| Modalità sviluppo | Solo account propri o con ruolo. Altri account professionali: Advanced Access | Regola [V]. Su Business Discovery: [NV] (verifica 2-bis: "probabilmente no") | 2026-12-04 |
| media_url dei video | Omesso per media altrui dal 30 luglio 2026, anche per copyright o download disattivati | [V] (changelog, snippet) | 2026-12-04 |
| Token utente | Breve 1 ora, scambio in token da 60 giorni. Rinnovabile dopo 24 ore; ogni rinnovo riparte da 60 giorni | [V] (snippet) | 2026-12-04 |
| Token "non scadente" | Flag `set_token_expires_in_60_days`, non confermato per Instagram | [NV] | 2026-12-04 |
| Rate limit | Platform rate limit, finestra di 1 ora. Il "200 per DAU all'ora" viene da un blog | [NV] | 2026-12-04 |
| view_count | Aggiunto il 22 giugno 2026, ma uno snippet successivo lo contraddice | [NV] | 2026-12-04 |
| media_product_type | AD, FEED, STORY, REELS. Solo con Facebook Login | [V] (doc) | 2026-12-04 |
| Hashtag search | 30 hashtag uniche ogni 7 giorni. top_media: 50 per pagina oggi, dal 16 feb 2027 max 200 | 30 in 7 giorni: [V]. Cambio 2027: [NV] | 2026-12-04 |
| Instagram Login (graph.instagram.com) | Non confermato per Business Discovery | [NV] | 2026-12-04 |
| Rischio ban del profilo dedicato | Nessuna fonte ufficiale. Basso con volume basso | [NV] | 2026-12-04 |

**Conclusioni e raccomandazioni della fonte**
- Provare Business Discovery come fonte di elenco e didascalie per i creator, con il profilo dedicato, in modalità sviluppo. Se risponde per profili di terzi senza review, il percorso è pronto. Altrimenti serve App Review, oppure Apify per l'elenco.
- Non costruire il download dei video su `media_url`. Tenere Apify per video e sottotitoli.
- Costruire il rinnovo dei token fin dall'inizio e registrare le intestazioni di rate limit.
- Non usare i downloader GitHub che fanno scraping: rischio dei termini più alto e nessun vantaggio.
- Tempi stimati: 1-2 ore senza App Review, 2-5 settimane con App Review, più 1-2 ore di manutenzione al mese.

**Correzioni successive**
- **Verifica ondata 2-bis (2026-12-04):** la modalità sviluppo su account di terzi è risolta come "probabilmente no". Sintesi e domanda aperta aggiornate di conseguenza.
- Advanced Access per `instagram_basic` e `instagram_manage_insights`: regola confermata. Per `instagram_business_basic` c'è una sola segnalazione, non ufficiale.
- `media_url` omesso: confermato. Il campo `copyright_check_information` serve per la diagnosi.
- `view_count`: resta contraddittorio. Business Discovery con percorso Instagram Login: non cercato.

**Pagine wiki collegate**
- [Business Discovery](../concetti/business-discovery.md), [Instagram](../entita/instagram.md), [Apify](../entita/apify.md)
- [Profilo dedicato](../concetti/profilo-dedicato.md), [Termini e rischi legali](../concetti/termini-e-rischi-legali.md)
- [Strategia social](../analisi/strategia-social.md)

**Fonte grezza**
- [11-business-discovery.md](../../raw/divisione-social/11-business-discovery.md)
