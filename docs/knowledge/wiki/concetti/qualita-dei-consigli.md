---
tipo: concetto
aggiornato: 2026-12-06
fonti: [raw/divisione-social/59-qualita-consigli-griglia.md, raw/divisione-social/43-fonti-nutrizione-ricette.md, raw/divisione-social/29-coach-youtube-internazionali.md, raw/divisione-social/33-skool-community-fitness.md, raw/divisione-social/61-revisione-brief-v3.md]
stato: da-verificare
---

# Qualità dei consigli dei creator

## In breve
- Nei video di nutrizione e allenamento l'accuratezza è spesso bassa. I contenuti più popolari sono spesso quelli meno affidabili.
- Le credenziali aiutano ma non bastano: anche chi ha un titolo può avere conflitti d'interesse.
- Proposta: una griglia a 6 segnali, con peso di default basso. Le promesse di risultato e le vendite di prodotti vanno scartate in automatico.
- La griglia non è ancora validata. Va testata su 20–30 video annotati a mano prima di fidarsi del JSON.

## Dati chiave

| Dato | Valore | Fonte | [V]/[NV] | Data |
|---|---|---|---|---|
| Studio JISSN, 114 video YouTube di nutrizione sportiva | i video di dietisti hanno punteggi più alti; popolarità e qualità sono correlate negativamente | [59](../fonti/59-qualita-consigli-griglia.md) (snippet) | [V] snippet | 2023 |
| Studio TikTok #WhatIEatinaDay | contenuto dominato da creator non esperti | [59](../fonti/59-qualita-consigli-griglia.md) | [V] snippet, dettagli [NV] | 2025 |
| Studio su 250 video di dieta | 64% dei creator si dichiara esperto | [59](../fonti/59-qualita-consigli-griglia.md) | [V] snippet | 2024 |
| Studio Deakin su quasi 700 post | 45% con informazioni nutrizionali inaccurate | [59](../fonti/59-qualita-consigli-griglia.md) | [V] fonte secondaria | 2022–2026 |
| Analisi su 67.000 video (MyFitnessPal/DCU) | 2,1% dei contenuti nutrizionali accurato | [59](../fonti/59-qualita-consigli-griglia.md) | [V] fonte debole (azienda) | [NV] anno |
| Analisi di 53 "super-spreader" | 96% con interesse economico | [59](../fonti/59-qualita-consigli-griglia.md) | [NV] | [NV] anno |
| Studio JMIR su Instagram e TikTok | credenziali da certificazioni non accreditate | [59](../fonti/59-qualita-consigli-griglia.md) | [V] snippet | 2026 |
| Soglia di fiducia del coach | parte da 0,5; non sopra 0,8 senza studi verificati | proposta del progetto | proposta | 2026-12-04 |
| Segnali della griglia | 6: credenziali, fonti, coerenza con linee guida, conflitto d'interesse, tipo di affermazione, livello di prova | [59](../fonti/59-qualita-consigli-griglia.md) | proposta | 2026-12-04 |
| Creator di nutrizione con credenziali verificate | per l'Italia nessun dietista con canale gratuito verificato; Dr Idz ha un MRes, ma credenziali discordanti | [43](../fonti/43-fonti-nutrizione-ricette.md) | [V] MRes, [NV] resto | 2026-12-04 |

## Per noi
- **I 6 segnali** per ogni video o reel: (1) credenziali verificabili (titolo, albo, laurea, PhD, DPT); (2) fonti citate (studio peer-reviewed, linea guida, solo esperienza, nessuna); (3) coerenza con linee guida ACSM, OMS, ISSN; (4) conflitto d'interesse (nessuno, dichiarato, non dichiarato con vendita); (5) tipo di affermazione (tecnica, principio, promessa, prodotto); (6) livello di prova dichiarato.
- **Pesi.** *Spunto* con credenziali alte o medie, fonti presenti, nessun conflitto non dichiarato, affermazione di tecnica o principio. *Verifica* se mancano fonti o le credenziali sono basse. *Scarta* per promesse di risultato, vendite non dichiarate o linee guida non coerenti.
- **Il peso di default è basso.** Si alza solo con fonti e credenziali verificabili.
- **La regola va nel codice**, non lasciata solo al modello: il peso e lo scarto automatico vanno applicati dal Worker.
- **Schema JSON** senza nomi di creator: id interno, credenziali, fonti, conflitto, tipo, livello di prova, peso.
- **Test prima dell'uso.** Annotare 20–30 video a mano e misurare l'accordo tra modello e persona.
- **Nutrizione.** Un creator con un titolo non è automaticamente affidabile. Per l'Italia non attivare un creator senza verifica dell'albo (vedi [banche dati nutrizionali](nutrizione-banche-dati.md)).

## Contraddizioni e dubbi
- **DISCERN e GQS** sono pensati per testi o siti, non per video di fitness. Il GQS non è validato: solo come confronto, non come misura principale.
- **SNSS.** Items e regole di punteggio non verificati.
- **Linee guida (ACSM, OMS, ISSN).** Il criterio è una proposta del progetto, non verificata sui documenti [NV].
- **Studi 1 e 2.** I dettagli vengono dagli snippet: PMC non era raggiungibile.
- **Studi 4, 5, 6, 7 e 10.** Vengono da articoli divulgativi: sono indizi, non prove.
- **Dr Idz.** [43](../fonti/43-fonti-nutrizione-ricette.md) dice credenziali discordanti (medico NHS o cardiologo). Il dossier 29 dice che l'ID YouTube è già in `creators.ts`, quindi il dossier 43 va corretto sul punto "nessun canale YouTube".
- **Community Skool.** Il dossier 33 dice che non ci sono community verificate per i grandi nomi. Le qualifiche dichiarate non sono verificate [NV].
- **Revisione v3.** La [revisione 61](../fonti/61-revisione-brief-v3.md) non commenta la griglia. Nessuna revisione indipendente l'ha ancora testata.

## Collegamenti
- Pagine wiki: [YouTube](../entita/youtube.md), [Instagram](../entita/instagram.md), [TikTok](../entita/tiktok.md), [Skool](../entita/skool.md), [Gemini](../entita/gemini.md)
- Concetti: [Nutrizione: banche dati](nutrizione-banche-dati.md), [Video degli esercizi](video-esercizi.md), [Deduplica reel e short](deduplica-reel-short.md), [Fonti testuali RSS](fonti-testuali-rss.md), [Trascrizione video](trascrizione-video.md), [Termini e rischi legali](termini-e-rischi-legali.md)
- Analisi e operativi: [Strategia social](../analisi/strategia-social.md), [Creator](../creator.md), [Piano test utente](../analisi/piano-test-utente.md)
- Pagine fonte: [59](../fonti/59-qualita-consigli-griglia.md), [43](../fonti/43-fonti-nutrizione-ricette.md), [29](../fonti/29-coach-youtube-internazionali.md), [33](../fonti/33-skool-community-fitness.md), [61](../fonti/61-revisione-brief-v3.md)
- Grezze: [59-qualita-consigli-griglia.md](../../raw/divisione-social/59-qualita-consigli-griglia.md), [43-fonti-nutrizione-ricette.md](../../raw/divisione-social/43-fonti-nutrizione-ricette.md), [29-coach-youtube-internazionali.md](../../raw/divisione-social/29-coach-youtube-internazionali.md)
