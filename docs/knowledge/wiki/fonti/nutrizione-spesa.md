---
tipo: fonte
aggiornato: 2026-12-06
fonti: [raw/ricerche-2026-12/nutrizione-spesa.md]
stato: attuale
---

# Nutrizione, spesa e Apple Health (ricerca del 2026-12-03)

## In breve
- Waitrose blocca gli IP dei datacenter: dal Worker aspettarsi 403. Opzioni: script sul PC di casa, attore Apify, Claude in Chrome.
- Banche dati gratuite per i valori nutrizionali: CoFID, USDA FoodData Central, Open Food Facts (per i prodotti confezionati), CREA e BDA-IEO.
- Stimare le calorie dalla foto ha un errore del 36% circa. Con il peso in grammi scende al 29%. Quindi: il modello riconosce il cibo, l'utente conferma i grammi, i macro si calcolano da CoFID o Open Food Facts.
- Apple Health: Comandi Rapidi (gratis) oppure Health Auto Export (Premium).

## Dati chiave
| Dato | Valore | [V]/[NV] | Data |
|---|---|---|---|
| Waitrose | blocca gli IP dei datacenter (Akamai); ricerca e API bloccate e vietate in robots.txt | [NV] | 2026-12-03 |
| Sitemap Waitrose | circa 18.700 prodotti; serve IP residenziale | [NV] | 2026-12-03 |
| Attori Apify Waitrose | dromb 0,30 $/1000; 123webdata 0,80–0,90 $/1000; altri 2–10 $ | [NV] | 2026-12-03 |
| Open Food Facts | copertura buona dei prodotti Waitrose (barcode 5000169…); niente prezzi; gratis, 100 letture al minuto | [NV] | 2026-12-03 |
| CoFID (McCance & Widdowson 2021) | circa 2.887 alimenti UK; Excel gratuito (Open Government Licence) | [NV] | 2026-12-03 |
| USDA FoodData Central | chiave gratuita, 1.000 richieste all'ora | [NV] | 2026-12-03 |
| Errore stima calorie da foto | circa 36%; circa 29% con il peso in grammi (studio 2025) | [NV] | 2026-12-03 |
| Health Auto Export Premium | £1,99/mese o £6,99/anno | [NV] | 2026-12-03 |
| App "Health Webhook" | circa 14,99 $ | [NV] non verificato | 2026-12-03 |
| Dataset Kaggle prezzi UK | Aldi, Asda, Morrisons, Tesco, Sainsbury's; senza Waitrose | [NV] | 2026-12-03 |

## Conclusioni e raccomandazioni della fonte
- Nessuna API ufficiale Waitrose. Opzioni: script locale sul PC (fragile, contro i ToS) oppure Claude in Chrome, che riempie il carrello nel browser dell'utente. Il pagamento lo fa sempre l'utente.
- Barcode su iPhone: Safari non ha BarcodeDetector. Usare il polyfill npm `barcode-detector` (ZXing WASM, EAN-13 e EAN-8), con il file `.wasm` incluso nell'app.
- Apple Health, opzione 1 (gratis): Comando Rapido "Trova campioni Salute" e poi "Ottieni contenuto URL" con POST JSON al Worker e header segreto.
- Apple Health, opzione 2: Health Auto Export Premium, più affidabile.

## Contraddizioni e dubbi
- Nessuna contraddizione interna. Le voci marcate "non verificato" nella fonte (pacchetto `mywaitrose`, endpoint CoFID, formato del CREA) non sono state provate.
- La fonte dice che `mywaitrose` funziona ancora, ma non lo ha provato.

## Pagine wiki collegate
- [Nutrizione: banche dati](../concetti/nutrizione-banche-dati.md), [Blocco IP datacenter](../concetti/blocco-ip-datacenter.md)
- [Claude](../entita/claude.md), [Workers AI](../entita/workers-ai.md)
- [Costi](../costi.md), [Roadmap](../roadmap.md)

## Fonte grezza
[raw/ricerche-2026-12/nutrizione-spesa.md](../../raw/ricerche-2026-12/nutrizione-spesa.md)
