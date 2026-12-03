# Nutrizione, spesa, Apple Health – ricerca del 2026-12-03

Fonte: agente di ricerca web. Ciò che è marcato [non verificato] non è stato aperto direttamente.

## Dati prodotti supermercato (formato, prezzo, link)
- **Waitrose blocca gli IP dei datacenter** (Akamai; search page/API bloccate e vietate in robots.txt). Dal Worker Cloudflare: aspettarsi 403.
- Opzione gratuita: script Playwright/Node sul **PC di casa** (IP residenziale) che ogni settimana legge le pagine dei ~50–150 prodotti abituali e fa POST al Worker. Pacchetto npm `mywaitrose` (ricerca, aggiunta al carrello, costo stimato) [non verificato che funzioni ancora].
- Sitemap pubblica Waitrose (~18.700 prodotti) → una pagina per prodotto; serve comunque IP residenziale [non verificato].
- **Apify** (piano gratuito: 5 $/mese di credito), attori Waitrose a pagamento per risultato [non verificato]: dromb/waitrose-uk-wave3 0,30 $/1000; 123webdata/waitrose-scraper 0,80–0,90 $/1000; altri 2–10 $. Chiamabili dal Worker via REST con Cron settimanale.
- Trolley.co.uk: nessuna API ufficiale, i ToS vietano accessi automatici; esiste attore Apify studio-amba/trolley-scraper.
- Dataset Kaggle prezzi UK (Aldi, Asda, Morrisons, Tesco, Sainsbury's, dal 2024): **senza Waitrose**.
- Tesco/Sainsbury's/Ocado: `uk-grocery-cli`, `autogroceries` (Playwright).
- **Open Food Facts**: buona copertura dei prodotti a marchio Waitrose (barcode 5000169…), nutrizione e spesso formato, **niente prezzi**. Gratis, 100 letture prodotto/minuto.

## Banche dati nutrizionali gratuite
1. **CoFID (McCance & Widdowson 2021)**: ~2.887 alimenti UK, Excel gratuito (Open Government Licence). https://www.gov.uk/government/publications/composition-of-foods-integrated-dataset-cofid . Nuova API https://api.cofid.quadram.ac.uk/ [non verificato]. Soluzione più semplice: includere le righe utili come JSON.
2. **USDA FoodData Central**: chiave gratuita, 1.000 richieste/ora; dataset scaricabile.
3. **Open Food Facts** per prodotti confezionati.
4. **CREA / BDA-IEO** (tabelle italiane) https://bda.ieo.it/ [formato download non verificato].

## Ordinare da Waitrose
- Nessuna API ufficiale. Opzioni realistiche: script locale sul PC (fragile, contro i ToS) oppure **Claude in Chrome** (piano Claude a pagamento) che riempie il carrello nel browser dell'utente. Il pagamento lo fa sempre l'utente.

## Registrare il cibo
- Stima calorie da foto: errore ~36% (GPT-4o, Claude 3.5 Sonnet, studio 2025); col peso in grammi scende a ~29%. Quindi: il modello riconosce gli alimenti → l'utente conferma i grammi → macro calcolati da CoFID/OFF.
- Barcode su iPhone: Safari **non** ha BarcodeDetector. Usare il polyfill npm `barcode-detector` (ZXing WASM, EAN-13/8), con il .wasm incluso nell'app.

## Apple Health → app
1. **Comandi Rapidi** (gratis): automazione giornaliera "Trova campioni Salute" → "Ottieni contenuto URL" con POST JSON al Worker e header segreto.
2. **Health Auto Export** Premium: £1,99/mese o £6,99/anno, export REST automatico, più affidabile.
3. App "Health Webhook" ~14,99 $ [non verificato].
