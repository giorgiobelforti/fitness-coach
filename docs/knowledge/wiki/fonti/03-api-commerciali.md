---
tipo: fonte
aggiornato: 2026-12-06
fonti: [raw/divisione-social/03-api-commerciali.md]
stato: attuale
---

# API e scraper commerciali per Instagram e TikTok (ricerca del 2026-12-04)

## In breve
- Per circa 300 video al mese con URL, Apify resta economico. Il prezzo Instagram verificato dà circa 0,69 $ al mese per 300 reel.
- ScrapeCreators è la riserva più interessante: 100 crediti gratis una tantum, poi 47 $ per 25.000 crediti.
- Le API a piano fisso (EnsembleData, TikAPI, Data365, Phyllo) costano più del nostro uso. Non convengono.
- Supadata è utile solo come riserva per le trascrizioni.
- Il rischio principale è il cambio di prezzo: l'attore TikTok di Clockworks è passato a pay-per-event.

## Dati chiave
| Dato | Valore | [V]/[NV] | Data |
|---|---|---|---|
| Apify, reel Instagram | 2,30 $ ogni 1.000 reel (una pagina dice "da 1,00 $") | [V] con conflitto | 2026-12-04 |
| Costo Instagram per 300 reel | circa 0,69 $ al mese (calcolo sul prezzo sopra) | [V] (calcolo) | 2026-12-04 |
| Apify, piano gratuito | 5 $ al mese, senza carta, si azzera a fine mese | [V] (due fonti) | 2026-12-04 |
| Clockworks TikTok | pay-per-event confermato; prezzi per evento e costo del download non trovati | [V] / [NV] | 2026-12-04 |
| ScrapeCreators | 100 crediti gratis una tantum; 47 $ per 25.000 crediti; crediti che non scadono | [V] | 2026-12-04 |
| ScrapeCreators, costo per endpoint | varia: un endpoint profilo costa 10 crediti (fonte terza) | [NV] | 2026-12-04 |
| Supadata | 1 credito per trascrizione nativa; 2 crediti al minuto se generata; 100 crediti al mese gratis | [V] | 2026-12-04 |
| Supadata, errori | 401 = chiave mancante, non valida o scaduta; 206 = trascrizione non trovata | [V] | 2026-12-04 |
| EnsembleData | Wood 100 $ al mese (1.500 unità al giorno) | [NV] | 2026-12-04 |
| TikAPI | 29 $, 79 $, 189 $ al mese (il vendor non pubblica i prezzi) | [NV] | 2026-12-04 |
| HikerAPI (Instagram) | da 0,02 $ a 0,0006 $ per richiesta; 100 richieste gratis | [NV] | 2026-12-04 |
| SociaVault | pacchetti da 29 $ e 199 $; 50 crediti gratis | [NV] | 2026-12-04 |

## Conclusioni e raccomandazioni della fonte
1. Tenere Apify come fornitore principale per Instagram. Per TikTok, fare un test di 20 video e impostare un tetto per run (`maxTotalChargeUsd`).
2. Aggiungere ScrapeCreators come riserva. Prima di usarlo: verificare il campo video dei post Instagram e il costo dell'endpoint trascrizione, con un test di 10-20 post.
3. Non attivare piani fissi (EnsembleData, TikAPI, Data365, Phyllo, RocketAPI, Scrapingdog per TikTok).
4. Non usare ScraperAPI né Zyte: non hanno endpoint social.
5. Supadata solo come riserva per la trascrizione di TikTok. Gestire il codice 206.
6. SociaVault, Lamatok, HikerAPI e RapidAPI richiedono verifiche dirette prima di essere adottati.
7. Prima di scegliere, abilitare nella rete della sessione i domini ufficiali e rifare la verifica dei prezzi.

## Contraddizioni e dubbi
- **Apify, reel Instagram:** 2,30 $ o 1,00 $ ogni 1.000 reel. Per l'hashtag scraper: 2,30 $ nello store, 1,90 $ nella pagina prezzi.
- **Apify, TikTok video:** 10 $ ogni 1.000 video (titolo di una issue) oppure 1 $ (snippet dello store).
- **EnsembleData:** il piano gratuito da 50 unità al giorno è permanente o di prova? Le fonti non concordano.
- **ScrapeCreators, bonus:** fino a 1.200 crediti secondo il vendor, 7.000 secondo un aggregatore.
- **Lamatok:** prezzi e copertura Instagram in conflitto tra fonti.

## Pagine wiki collegate
- [Apify](../entita/apify.md), [ScrapeCreators](../entita/scrapecreators.md), [Supadata](../entita/supadata.md)
- [Instagram](../entita/instagram.md), [TikTok](../entita/tiktok.md)
- [Crediti gratuiti](../concetti/crediti-gratuiti.md)
- [Classifica strade di accesso](../analisi/classifica-strade-accesso.md)
- [Costi](../costi.md)

## Correzioni successive
- **Verifica ondata 2 (2026-12-04):** il "1,00 $ ogni 1.000" di Apify è smentito. Il "1 credito a richiesta" di ScrapeCreators è smentito per alcuni endpoint.
- **Verifica ondata 2 (2026-12-04):** SociaVault: i 150.000 crediti e i 100 gratis sono smentiti (pacchetti da 50.000 o 75.000, 50 crediti gratis). EnsembleData: il "top da 1.400 $" è smentito.
- **Verifica ondata 2-bis (2026-12-04):** ScrapeCreators, 100 crediti una tantum e non mensili (fonti terze). Il "5.000 al mese" non è confermato.

## Fonte grezza
[raw/divisione-social/03-api-commerciali.md](../../raw/divisione-social/03-api-commerciali.md)
