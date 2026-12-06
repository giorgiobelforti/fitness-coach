---
tipo: fonte
aggiornato: 2026-12-06
fonti: [raw/divisione-social/59-qualita-consigli-griglia.md]
stato: attuale
---

# Quanto pesare i consigli di reel e video: studi e griglia

## In breve
- Nei video di nutrizione e allenamento l'accuratezza è spesso bassa, e i contenuti più popolari sono spesso quelli meno affidabili.
- Le credenziali aiutano ma non bastano: anche professionisti con titolo possono avere conflitti d'interesse.
- Proposta: una griglia a 6 segnali, con peso di default basso. Promesse di risultato e vendite di prodotti vanno scartate.
- Nessuno studio trovato valuta i consigli di allenamento su Instagram o TikTok in italiano.
- La griglia non è ancora validata: va testata su 20–30 video annotati a mano.

## Dati chiave

| Dato | Valore | [V]/[NV] | Data |
|---|---|---|---|
| Studio JISSN, 114 video YouTube di nutrizione sportiva | video di dietisti con punteggi più alti; popolarità e qualità correlate negativamente | [V] snippet | 2023 |
| Studio TikTok #WhatIEatinaDay (Nutrients) | contenuto dominato da creator non esperti | [V] snippet, dettagli [NV] | 2025 |
| Studio su 250 video di dieta (Public Health Nutrition) | 64% dei creator si dichiara esperto | [V] snippet | 2024 |
| Studio Deakin su quasi 700 post | 45% con informazioni nutrizionali inaccurate | [V] secondario | 2022-2026 |
| Analisi MyFitnessPal / DCU su 67.000 video | 2,1% dei contenuti nutrizionali accurato | [V], fonte debole (azienda) | [NV] anno |
| Analisi di 53 "super-spreader" | 96% con interesse economico | [NV] | [NV] anno |
| Studio JMIR su Instagram e TikTok | credenziali da certificazioni non accreditate | [V] snippet | 2026 |
| Soglia di fiducia del coach | parte da 0,5, non sopra 0,8 senza studi verificati | proposta del progetto | 2026-12-04 |

## Per noi
- Schema JSON proposto, senza nomi di creator: id interno, credenziali, fonti citate, conflitto d'interesse, tipo di affermazione, livello di prova, peso (spunto / verifica / scarta).
- Regola di peso: **spunto** con credenziali alte o medie, fonti presenti e tipo tecnica o principio. **Verifica** se mancano fonti o le credenziali sono basse. **Scarta** promesse di risultato, prodotti con vendita non dichiarata, o linee guida non coerenti.
- La regola va applicata nel codice, non lasciata solo al modello.

## Contraddizioni e dubbi
- DISCERN e GQS sono pensati per testi o siti, non per video di fitness. Il GQS non è validato: solo come confronto.
- SNSS: items e regole di punteggio non verificati.
- Criterio sulle linee guida (ACSM, OMS, ISSN): proposta non verificata con i documenti.
- PMC non raggiungibile: i dettagli degli studi 1 e 2 vengono dagli snippet.
- Gli studi 4, 5, 6, 7 e 10 vengono da articoli divulgativi: indizi, non prove.

## Correzioni successive
- Nessuna correzione in questo file.

## Pagine wiki collegate
- [Qualità dei consigli](../concetti/qualita-dei-consigli.md)
- [Nutrizione: banche dati](../concetti/nutrizione-banche-dati.md)
- [Instagram](../entita/instagram.md)
- [TikTok](../entita/tiktok.md)
- [YouTube](../entita/youtube.md)

## Fonte grezza
- [59-qualita-consigli-griglia.md](../../raw/divisione-social/59-qualita-consigli-griglia.md)
