---
tipo: concetto
aggiornato: 2026-12-06
fonti: [raw/divisione-social/34-altre-piattaforme-coach.md, raw/divisione-social/35-podcast-coach.md, raw/divisione-social/56-newsletter-coach.md, raw/divisione-social/54-siti-ufficiali-creator.md, raw/divisione-social/62-via-del-consenso.md, raw/divisione-social/20-strategie-ibride.md, raw/divisione-social/63-revisione-brief-v4.md, raw/divisione-social/64-verifica-brief-v5.md]
stato: da-verificare
---

# Fonti testuali via RSS

## In breve
- Blog, newsletter e podcast dei coach hanno spesso un feed RSS pubblico. È il modo più semplice e gratuito per leggere testo, senza account e senza rischio di ban sui social.
- Va usato solo se il sito non esprime un opt-out TDM (robots.txt, `tdmrep.json`, header, meta, termini). Il controllo va fatto prima di ogni recupero. Non è un parere legale.
- Nessun feed è stato letto dal vivo. Dalla sandbox di ricerca i domini dei creator non si risolvono. I feed sono [NV] finché non si verificano dal Worker.
- Il Worker in produzione raggiunge questi host anche se la sandbox non li vede. Il test va fatto lì.

## Dati chiave

| Dato | Valore | Fonte | [V]/[NV] | Data |
|---|---|---|---|---|
| Creator con blog o articoli | 7 su 12 (solo da snippet) | [54](../fonti/54-siti-ufficiali-creator.md) | [V] snippet | 2026-12-04 |
| Feed Menno Henselmans | `mennohenselmans.com/feed` | [54](../fonti/54-siti-ufficiali-creator.md) | [NV] | 2026-12-04 |
| Feed E3 Rehab | `e3rehab.com/feed/` | [54](../fonti/54-siti-ufficiali-creator.md) | [NV] | 2026-12-04 |
| Feed Rehab Science | sottodominio Substack da verificare | [54](../fonti/54-siti-ufficiali-creator.md) | [NV] | 2026-12-04 |
| Feed Squat University | presente nella barra laterale, URL non letto; ultimo post visto 17 maggio 2026 | [54](../fonti/54-siti-ufficiali-creator.md) | [V] snippet | 2026-12-04 |
| Opt-out TDM, standard | TDMRep, rapporto finale CG-FINAL del 2024-05-10; non è uno standard W3C | [62](../fonti/62-via-del-consenso.md) | [V] | 2024-05-10 |
| Header `tdm-reservation` | nome non confermato; la pagina W3C usa "TDM-a" come esempio | [62](../fonti/62-via-del-consenso.md) | [NV] | 2026-12-04 |
| Google-Extended | token di robots.txt che blocca l'addestramento di Gemini, non la ricerca | [62](../fonti/62-via-del-consenso.md) | [V] snippet | 2024–2026 |
| Substack, opzione "blocca AI" | segnala di non addestrarsi; vale solo per chi la rispetta | [62](../fonti/62-via-del-consenso.md) | [V] snippet | 2025–2026 |
| Art. 70-ter L. 633/1941 | nessun opt-out | [strategia](../analisi/strategia-social.md), punto 6 | [V] | 2026-12-04 |
| Art. 70-quater L. 633/1941 | TDM per tutti su contenuti accessibili, salvo opt-out in forma leggibile dalle macchine | [strategia](../analisi/strategia-social.md), punto 6 | [V] | 2026-12-04 |
| Substack, feed | `https://<pubblicazione>.substack.com/feed` | [34](../fonti/34-altre-piattaforme-coach.md) | [V] più fonti | 2026-12-04 |
| Substack a pagamento | il feed completo richiede un token personale: non usarlo | [34](../fonti/34-altre-piattaforme-coach.md) | [V] | 2026-12-04 |
| Tag `podcast:transcript` | supportato da Apple Podcasts e Spotify | [35](../fonti/35-podcast-coach.md) | [V] specifica | 2026-12-04 |
| Stronger by Science, feed | non trovato; il Q&A Simplecast è un altro show | [35](../fonti/35-podcast-coach.md), [56](../fonti/56-newsletter-coach.md) | [V] | 2026-12-04 |
| Barbell Medicine, Examine, Attia | nessun feed pubblico trovato, solo email | [56](../fonti/56-newsletter-coach.md) | [NV] | 2026-12-04 |
| Telegram, pagina pubblica | `t.me/s/<canale>`, circa 20 post per pagina, con `?before=` | [34](../fonti/34-altre-piattaforme-coach.md) | [V] doc Telegram | 2026-12-04 |
| Patreon, feed | nessun feed ufficiale per i post; il Public RSS copre solo i podcast | [34](../fonti/34-altre-piattaforme-coach.md) | [V] | 2026-12-04 |
| Discord, scraping | vietato di fatto dai termini | [34](../fonti/34-altre-piattaforme-coach.md) | [V] stampa | 2026-12-04 |
| Prehab Guys, libreria per clinici | 16 $/mese o 189 $/anno; prova gratuita in conflitto | [54](../fonti/54-siti-ufficiali-creator.md) | [V] snippet | 2026-12-04 |
| YouTube, opzione "third-party training" | spenta di default; 18 aziende nella lista iniziale | [62](../fonti/62-via-del-consenso.md) | [V] stampa | 2024-12-16 |

## Per noi
- **Fase 1, costo zero.** Solo feed verificati, con dominio abilitato nel Worker. Ordine: Menno Henselmans, E3 Rehab, Rehab Science, Squat University. Poi Jeff Nippard e Adam Meakins, se gli articoli sono gratuiti.
- **Non aggiungere.** Prehab Guys (a pagamento, solo clinici). EBook di terzi che dicono di essere del creator. Milo Wolf e Andy Galpin: nessuna fonte scritta trovata.
- **Controllo prima di ogni recupero.** `robots.txt`, `/.well-known/tdmrep.json`, header e meta. Se c'è un opt-out, non si recupera quel sito.
- **Limite CPU.** Il Worker gratuito ha 10 ms di CPU per richiesta: i feed lunghi vanno letti a pezzi.
- **Nessun testo integrale nel repo.** Il coach tiene riassunto, link e consigli con fonte. Lo stesso vale per il podcast trascritto.
- **Podcast senza trascrizione.** Se manca `podcast:transcript`, Whisper su Workers AI (circa 2.500 neuroni per un'ora con il base). Se il costo non serve, si salta.
- **Il permesso dei creator** resta la strada per i contenuti non copribili. Vedi [via del consenso](via-del-consenso.md).

## Contraddizioni e dubbi
- **Il rischio TDM non è chiuso.** L'articolo 70-quater salva l'uso per chi rispetta l'opt-out, ma non si è trovato un opt-out dichiarato da Meta o TikTok [NV]. Il testo della direttiva non è stato letto.
- **Header `tdm-reservation`.** Il dossier 07 lo indica come standard. La revisione [62](../fonti/62-via-del-consenso.md) dice che non è confermato.
- **Feed "sicuri" o solo ipotesi.** Quasi tutti gli URL dei feed sono [NV]. La strategia li presenta come pronti.
- **Feed "Stronger by Science".** Il feed Simplecast e il "Evidence Strong" sono altri show: non usarli.
- **Scala dei dossier.** [63](../fonti/63-revisione-brief-v4.md) e [64](../fonti/64-verifica-brief-v5.md) segnalano che la strategia usa il "gratuito" per il Worker, ma il Worker deve ancora dimostrare di raggiungere i domini.
- **Dato del dossier 20.** Blog di RP, Menno e Stronger by Science come fonte di testo "rispettando robots.txt". Per Stronger by Science non esiste un feed pubblico trovato. Questo dato è da correggere.

## Collegamenti
- Pagine wiki: [Podcast e newsletter](../entita/podcast-e-newsletter.md), [YouTube](../entita/youtube.md), [Gemini](../entita/gemini.md), [Workers AI](../entita/workers-ai.md)
- Concetti: [Opt-out TDM](opt-out-tdm.md), [Termini e rischi legali](termini-e-rischi-legali.md), [Via del consenso](via-del-consenso.md), [Trascrizione video](trascrizione-video.md), [Sottotitoli nativi](sottotitoli-nativi.md), [Crediti gratuiti](crediti-gratuiti.md)
- Analisi e operativi: [Strategia social](../analisi/strategia-social.md), [Costi](../costi.md), [Creator](../creator.md)
- Pagine fonte: [34](../fonti/34-altre-piattaforme-coach.md), [35](../fonti/35-podcast-coach.md), [54](../fonti/54-siti-ufficiali-creator.md), [56](../fonti/56-newsletter-coach.md), [62](../fonti/62-via-del-consenso.md), [63](../fonti/63-revisione-brief-v4.md), [64](../fonti/64-verifica-brief-v5.md)
- Grezze: [34-altre-piattaforme-coach.md](../../raw/divisione-social/34-altre-piattaforme-coach.md), [35-podcast-coach.md](../../raw/divisione-social/35-podcast-coach.md), [54-siti-ufficiali-creator.md](../../raw/divisione-social/54-siti-ufficiali-creator.md), [56-newsletter-coach.md](../../raw/divisione-social/56-newsletter-coach.md), [62-via-del-consenso.md](../../raw/divisione-social/62-via-del-consenso.md)
