---
tipo: concetto
aggiornato: 2026-12-06
fonti: [raw/divisione-social/04-api-ufficiali.md, raw/divisione-social/10-verifica-incrociata.md, raw/divisione-social/11-business-discovery.md, raw/divisione-social/25-windsor-ai-e-mcp-trascrizioni.md, raw/divisione-social/26-alternative-windsor.md, raw/divisione-social/40-nocode-moduli-pubblici.md, raw/divisione-social/55-profilo-dedicato-guida.md, raw/divisione-social/61-revisione-brief-v3.md, raw/divisione-social/64-verifica-brief-v5.md]
stato: da-verificare
---

# Business Discovery (Instagram)

## In breve
- Business Discovery è la via ufficiale Meta per leggere i metadati di post pubblici di account Instagram Business o Creator altrui: didascalia, data, link e conteggi.
- Serve un account professionale nostro, collegato a una Pagina Facebook, e un'app Meta. Il costo è zero; il costo reale è il tempo di setup.
- Non dà video né trascrizioni. Per i video servono Apify o yt-dlp.
- In modalità sviluppo probabilmente non funziona su account di terzi: senza App Review il percorso resta incerto.
- Make e Windsor lo usano già con la propria app approvata. Noi possiamo evitare l'App Review passando da loro.

## Dati chiave

| Dato | Valore | Fonte | [V]/[NV] | Data |
|---|---|---|---|---|
| Percorso principale | Business Discovery con Facebook Login | [11](../fonti/11-business-discovery.md) | [V] snippet doc Meta | 2026-12-04 |
| Modalità sviluppo | vede solo account propri o con ruolo. Su account di terzi probabilmente non funziona (verifica 2-bis) | [11](../fonti/11-business-discovery.md) | regola [V]; caso [NV] | 2026-12-04 |
| Tempi stimati | 1–2 ore senza App Review; 2–5 settimane con App Review; 1–2 ore di manutenzione al mese | [11](../fonti/11-business-discovery.md) | [NV] stima | 2026-12-04 |
| Token utente | breve (1 ora), scambiabile con un token da 60 giorni. Rinnovabile dopo 24 ore; ogni rinnovo riparte da 60 giorni | [11](../fonti/11-business-discovery.md) | [V] snippet | 2026-12-04 |
| Token "non scadente" | flag `set_token_expires_in_60_days`, non confermato per Instagram | [11](../fonti/11-business-discovery.md) | [NV] | 2026-12-04 |
| Limite di frequenza | 240–1.000 query per utente all'ora (documentazione). "1.000 all'ora dal 22 giugno 2026" in un'altra revisione | [04](../fonti/04-api-ufficiali.md), [61](../fonti/61-revisione-brief-v3.md) | [V] doc; cifra esatta [NV] | 2026-06-22 |
| Rate limit, finestra | finestra di 1 ora. "200 per DAU all'ora" viene da un blog | [11](../fonti/11-business-discovery.md) | [NV] | 2026-12-04 |
| `media_url` | omesso per media altrui dal 30 luglio 2026, anche con copyright o download disattivati | [11](../fonti/11-business-discovery.md), [04](../fonti/04-api-ufficiali.md) | [V] changelog | 2026-07-30 |
| `media_product_type` | AD, FEED, STORY, REELS. Solo con Facebook Login | [11](../fonti/11-business-discovery.md) | [V] doc | 2026-12-04 |
| `view_count` | aggiunto il 22 giugno 2026, ma uno snippet successivo lo contraddice | [11](../fonti/11-business-discovery.md) | [NV] | 2026-12-04 |
| Hashtag search | 30 hashtag uniche ogni 7 giorni. Top media: 50 per pagina oggi; 200 dal 16 febbraio 2027 | [11](../fonti/11-business-discovery.md) | 30/7 giorni [V]; cambio 2027 [NV] | 2026-12-04 |
| Make, modulo | "Watch public user posts" (nell'app Instagram for Business, login Facebook). Richiede account Business collegato a una Pagina | [40](../fonti/40-nocode-moduli-pubblici.md), [10](../fonti/10-verifica-incrociata.md) | nome [V]; requisiti [NV] | 2026-12-04 |
| Make Free | 1.000 crediti al mese; pianificazione minima di 15 minuti | [10](../fonti/10-verifica-incrociata.md), [55](../fonti/55-profilo-dedicato-guida.md) | [NV] (fonti discordanti) | 2026-12-04 |
| Windsor "Instagram Public" | usa Business Discovery con l'app Windsor già approvata da Meta. Campi e accesso sul piano Free non confermati | [25](../fonti/25-windsor-ai-e-mcp-trascrizioni.md), [64](../fonti/64-verifica-brief-v5.md) | [NV] | 2026-12-04 |

## Per noi
- È la fonte giusta per didascalie, date e permalink dei reel dei creator pubblici. Non porta video.
- Ordine di prova: (1) profilo Creator dedicato in modalità sviluppo, per vedere se risponde su un account di terzi; (2) se non risponde, Make Free con un creator, un scenario e controllo dei campi `caption`, `permalink`, `timestamp`, `media_type`; (3) Windsor Free come test parallelo; (4) solo dopo, App Review (2–5 settimane).
- Il token va rinnovato ogni 60 giorni: il sistema di rinnovo va costruito fin dall'inizio. Registrare gli header di rate limit.
- Il video resta a Apify o al PC di casa. Non costruire il download su `media_url`.
- Non usare downloader su GitHub che fanno scraping: rischio dei termini più alto e nessun vantaggio ([11](../fonti/11-business-discovery.md)).
- Costo: zero euro, come da [costi](../costi.md). Restano il tempo di setup e il profilo dedicato ([Profilo dedicato](profilo-dedicato.md)).

## Contraddizioni e dubbi
- **Limite di query:** 240–1.000 all'ora ([04](../fonti/04-api-ufficiali.md)) contro 1.000 all'ora dal 22 giugno 2026 ([61](../fonti/61-revisione-brief-v3.md)). Il dato esatto non è verificato.
- **`media_url`:** "spesso omesso, per copyright o download disattivato" ([04](../fonti/04-api-ufficiali.md)) contro "in certi casi" ([26](../fonti/26-alternative-windsor.md)).
- **`view_count`:** contraddetto da uno snippet successivo ([11](../fonti/11-business-discovery.md)).
- **Modalità sviluppo:** la regola generale dice che serve Advanced Access per account di terzi. Se Business Discovery lo richieda davvero non è stato verificato ([04](../fonti/04-api-ufficiali.md): "la fonte stessa non trova un caso esplicito").
- **Windsor Free:** il piano è descritto come gratuito con Business Discovery, ma "l'API nel piano Free non è verificata": senza API il Worker non legge le didascalie ([64](../fonti/64-verifica-brief-v5.md)).
- **Make Free:** 1.000 crediti e 15 minuti sono "confermati" in una revisione ma [NV] nella fonte originale ([64](../fonti/64-verifica-brief-v5.md)).
- **Campi del modulo Make:** non è chiaro quali campi escano davvero ([55](../fonti/55-profilo-dedicato-guida.md)).
- **Profilo Facebook personale:** il profilo che crea la Pagina può essere coinvolto in caso di attività sospette. Non è chiaro quanto rischi ([61](../fonti/61-revisione-brief-v3.md)).

## Collegamenti
- Pagine wiki: [Instagram](../entita/instagram.md), [Facebook e Threads](../entita/facebook-threads.md), [Make](../entita/make.md), [Windsor.ai](../entita/windsor-ai.md), [Apify](../entita/apify.md).
- Concetti: [Profilo dedicato](profilo-dedicato.md), [oEmbed](oembed.md), [Termini e rischi legali](termini-e-rischi-legali.md), [Sottotitoli nativi](sottotitoli-nativi.md).
- Analisi e operativi: [Strategia social](../analisi/strategia-social.md), [Costi](../costi.md), [Piano test utente](../analisi/piano-test-utente.md).
- Fonti: [11](../fonti/11-business-discovery.md), [04](../fonti/04-api-ufficiali.md), [26](../fonti/26-alternative-windsor.md), [25](../fonti/25-windsor-ai-e-mcp-trascrizioni.md), [40](../fonti/40-nocode-moduli-pubblici.md), [55](../fonti/55-profilo-dedicato-guida.md).
- Raw: [11-business-discovery.md](../../raw/divisione-social/11-business-discovery.md), [04-api-ufficiali.md](../../raw/divisione-social/04-api-ufficiali.md), [26-alternative-windsor.md](../../raw/divisione-social/26-alternative-windsor.md).
