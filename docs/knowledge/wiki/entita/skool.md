---
tipo: entita
aggiornato: 2026-12-06
fonti: [raw/divisione-social/32-skool.md, raw/divisione-social/33-skool-community-fitness.md, raw/divisione-social/34-altre-piattaforme-coach.md, raw/divisione-social/37-caccia-lacune.md, raw/divisione-social/60-proposta-watchlist.md, raw/divisione-social/65-piano-test-utente.md]
stato: da-verificare
---

# Skool

## In breve
- Skool è una piattaforma di community a pagamento. Alcune community sono gratuite per il membro e servono come vetrina dei coach.
- Non ci sono API pubbliche né webhook. L'unica integrazione ufficiale è Zapier, che richiede il piano Pro del creator.
- Scaricare o automatizzare i corsi a pagamento viola quasi certamente termini e copyright. Da escludere.
- Via lecita: un account Skool dedicato, iscrizione alle community gratuite, lettura personale, senza download né automazioni. Skool non entra nella pipeline.
- Nessuno dei grandi coach seguiti ha una community Skool ufficiale trovata.

## Dati chiave

| Dato | Valore | Fonte | [V]/[NV] | Data |
|---|---|---|---|---|
| API pubblica Skool | non esiste | [32](../fonti/32-skool.md), blog Skool | [V] | 2026-12-04 |
| Webhook nativi | non esistono | [32](../fonti/32-skool.md), blog Skool | [V] | 2026-12-04 |
| Zapier | solo con il piano Pro del creator | [32](../fonti/32-skool.md) (snippet) | [V] | 2026-12-04 |
| Hosting video Skool | Mux, incluso per tutti i piani dal 2025 | [32](../fonti/32-skool.md) (blog Mux) | [V] per Mux; [NV] per Skool | settembre 2025 |
| Piano Hobby del creator | circa 9 $/mese, commissione circa 10% + 0,30 $ | [32](../fonti/32-skool.md) (terze parti) | [NV] | 2026-12-04 |
| Piano Pro del creator | circa 99 $/mese, commissione circa 2,9% + 0,30 $ | [32](../fonti/32-skool.md) (terze parti) | [NV] | 2026-12-04 |
| Community gratuite per il membro | 0 € | [33](../fonti/33-skool-community-fitness.md) | [V] fonti concordi | 2026-12-04 |
| Downloader `serpapps/skool-downloader` | 3 download a settimana gratis; ultimo changelog 2025-08-09 | [32](../fonti/32-skool.md) | [V] pagina progetto | 2026-12-04 |
| Attore Apify Skool | da 0,97 $ a 10 $ per 1.000 risultati | [32](../fonti/32-skool.md) (vendor) | [NV] | 2026-12-04 |
| Community gratuite con dati letti | Iron Habits, Evidence-Based Hypertrophy, The Movement Doctor, Gut School (RD) | [33](../fonti/33-skool-community-fitness.md) | [NV] | 2026-12-04 |
| Dimensione tipica delle community | spesso 3–20 membri | [33](../fonti/33-skool-community-fitness.md) | [NV] | 2026-12-04 |

## Per noi
- Non usare downloader, scraper o MCP con cookie sui corsi Skool. Il sito non va automatizzato.
- Creare un account Skool dedicato con nome neutro, solo dopo il sì dell'utente. Mai con l'account principale.
- Shortlist per la lettura personale: Iron Habits, Evidence-Based Hypertrophy, The Movement Doctor, Gut School (RD). Athlete's Movement Practice solo se si vuole il programma, a pagamento.
- Per i contenuti che servono davvero, si usa il canale pubblico del creator (YouTube, Instagram) o si chiede al creator il permesso per un estratto (vedi [via del consenso](../concetti/via-del-consenso.md)).
- Le pagine "about" bastano per una prima selezione, non per decidere se iscriversi. Qualifiche e corsi completi non si vedono.
- La strategia v3 dice "una quindicina di community gratuite". Il censimento del dossier 33 ne elenca meno. Usare il numero del dossier 33.

## Contraddizioni e dubbi
- **Attore Apify per Skool.** Il dossier 32 lo elenca come strada. La strategia (punto 0.4) dice che sul piano Free gli attori di terze parti a pagamento girano solo in demo. Quindi non è un'opzione con il Free.
- **Termini Skool.** La policy anti-spam (help.skool.com/article/179) cita lo scraping, ma il testo non è stato letto [NV].
- **Upload MP4.** Una community dice che Skool non accetta video MP4 diretti. Dato possibilmente superato dall'hosting Mux [NV].
- **Attore Apify "__NEXT_DATA__".** L'affermazione che legga il JSON della pagina arriva dai vendor [NV].
- **Sicurezza.** Un audit segnala un attore Apify come possibile esfiltrazione (confidenza 88–92%). È un segnale da scanner, non una prova [NV].
- **Gruppi di grandi nomi.** Nessuna community Skool trovata per Jeff Nippard, Mike Israetel, Squat University, E3 Rehab, Layne Norton, Andy Galpin. Non è prova che non esistano.
- **Community con prezzo in conflitto.** The Movement Collective: gratis in una fonte, 49 $/mese in un'altra.
- **FitSkool Collective.** Lo slug non è legato al fitness: verificare che sia la stessa community.
- **Membri di Nutrition x Fitness.** 137 in un elenco, 98 in un altro.
- **Piani del creator.** Prezzi solo da fonti terze, non dal sito ufficiale.

## Collegamenti
- Pagine wiki: [Podcast e newsletter](podcast-e-newsletter.md), [YouTube](youtube.md), [Apify](apify.md), [MCP server](mcp-server.md)
- Concetti: [Termini e rischi legali](../concetti/termini-e-rischi-legali.md), [Profilo dedicato](../concetti/profilo-dedicato.md), [Via del consenso](../concetti/via-del-consenso.md), [Qualità dei consigli](../concetti/qualita-dei-consigli.md)
- Analisi e operativi: [Strategia social](../analisi/strategia-social.md), [Piano test utente](../analisi/piano-test-utente.md), [Fonti da monitorare](../fonti-da-monitorare.md), [Costi](../costi.md)
- Pagine fonte: [32](../fonti/32-skool.md), [33](../fonti/33-skool-community-fitness.md), [34](../fonti/34-altre-piattaforme-coach.md), [37](../fonti/37-caccia-lacune.md), [60](../fonti/60-proposta-watchlist.md), [65](../fonti/65-piano-test-utente.md)
- Grezze: [32-skool.md](../../raw/divisione-social/32-skool.md), [33-skool-community-fitness.md](../../raw/divisione-social/33-skool-community-fitness.md), [34-altre-piattaforme-coach.md](../../raw/divisione-social/34-altre-piattaforme-coach.md)
