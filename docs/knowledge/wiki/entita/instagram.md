---
tipo: entita
aggiornato: 2026-12-06
fonti: [raw/divisione-social/02-open-source.md, raw/divisione-social/04-api-ufficiali.md, raw/divisione-social/07-community-rischi.md, raw/divisione-social/11-business-discovery.md, raw/divisione-social/13-endpoint-web-instagram.md, raw/divisione-social/18-ip-residenziale-iphone-mac.md, raw/divisione-social/22-creator-solo-instagram.md, raw/divisione-social/41-sottotitoli-nativi.md, raw/divisione-social/45-apify-attori-confronto.md, raw/divisione-social/55-profilo-dedicato-guida.md, raw/divisione-social/64-verifica-brief-v5.md, raw/ricerche-2026-12/social-instagram-tiktok.md]
stato: da-verificare
---

# Instagram

## In breve
- Instagram non offre un'API pubblica per leggere i reel di terzi senza login. Le uniche vie ufficiali riguardano i metadati (didascalia, data, link, conteggi) di account Business o Creator pubblici, tramite Business Discovery.
- Per i video servono un fornitore esterno (Apify, attore ufficiale `apify/instagram-reel-scraper`) oppure un download da casa con yt-dlp, che però è fragile.
- Le didascalie automatiche (sottotitoli) non sono accessibili dall'esterno: il testo del parlato va ricavato dall'audio.
- Il rischio tecnico più probabile è il cambio silenzioso degli endpoint. Il rischio legale è contrattuale: i termini vietano la raccolta automatica.
- Il profilo principale dell'utente non si usa mai. Si lavora solo con profili dedicati.

## Dati chiave

| Dato | Valore | Fonte | [V]/[NV] | Data |
|---|---|---|---|---|
| Basic Display API | spenta dal 4 dicembre 2024 | [04](../fonti/04-api-ufficiali.md) | [NV] | 2026-12-04 |
| Business Discovery, cosa dà | didascalia, permalink, timestamp, conteggi di account Business o Creator pubblici. Niente trascrizioni | [11](../fonti/11-business-discovery.md), [26](../fonti/26-alternative-windsor.md) | [V] snippet | 2026-12-04 |
| `media_url` di media altrui | omesso dal 30 luglio 2026, anche quando il copyright o il download sono disattivati | [11](../fonti/11-business-discovery.md) | [V] changelog | 2026-07-30 |
| Endpoint GraphQL anonimo (yt-dlp) | `doc_id` 27130156389949648. Senza impersonation la richiesta viene saltata. Ultimo commit del file: 21 luglio 2026 | [13](../fonti/13-endpoint-web-instagram.md) | [V] codice letto | 2026-12-04 |
| Pagina `/p/{shortcode}` | JSON nei tag `data-sjs`. Anonima, con rate limit. Fallback più solido | [13](../fonti/13-endpoint-web-instagram.md) | [V] codice | 2026-12-04 |
| `web_profile_info` | risposta 401 "wait a few minutes" anche da anonimo (PR #2533, merge 8 novembre 2025) | [13](../fonti/13-endpoint-web-instagram.md) | [V] PR | 2026-12-04 |
| `?__a=1` | nessuna traccia nel codice di yt-dlp, instaloader e gallery-dl: da considerare morto | [13](../fonti/13-endpoint-web-instagram.md) | [V] codice | 2026-12-04 |
| Didascalie automatiche (sottotitoli) | nessun campo pubblico. Non si possono caricare file SRT sui reel | [41](../fonti/41-sottotitoli-nativi.md) | [V] conclusione (RNIB); dettagli [NV] | 2026-12-04 |
| Auto-caption in app | attive di default per i creator dai video caricati, dal 2022. Non esposte via API | [41](../fonti/41-sottotitoli-nativi.md) | [V] blog Instagram | 2022 |
| Apify `apify/instagram-reel-scraper` | 2,30 $ per 1.000 risultati (una scheda) oppure "da 1,00 $". 300 reel ≈ 0,69 $/mese (stima) | [10](../fonti/10-verifica-incrociata.md), [45](../fonti/45-apify-attori-confronto.md) | [NV] prezzo in conflitto | 2026-12-04 |
| Link `videoUrl` firmato (Apify) | scade in poche ore, al massimo in circa un giorno | [45](../fonti/45-apify-attori-confronto.md), [07](../fonti/07-community-rischi.md) | [V] issue pubbliche; tempi [NV] | 2026-12-04 |
| Apify `apify/instagram-scraper` | 1,50 $, 2,30 $ o 2,70 $ per 1.000, secondo la fonte | [10](../fonti/10-verifica-incrociata.md) | [NV] | 2026-12-04 |
| Limiti instaloader (anonimo) | finestra di 660 s: 75 richieste "altre" e 200 "other". GraphQL: 600 s, massimo 275 | [13](../fonti/13-endpoint-web-instagram.md) | [V] codice | 2026-12-04 |
| Termini: raccolta automatica | divieto nel testo del 2019 (confermato). Il testo attuale non è stato letto | [07](../fonti/07-community-rischi.md) | [V] 2019 / [NV] attuale | 2026-12-04 |
| Costo delle API Meta | 0 euro. Il costo vero è il fornitore dei video e il tempo di setup | [04](../fonti/04-api-ufficiali.md) | [NV] | 2026-12-04 |

## Per noi
- **Didascalie e date:** via Business Discovery, con un profilo Creator dedicato. Il primo test è con Make Free (un creator, un scenario) o Windsor Free. Vedi [Business Discovery](../concetti/business-discovery.md).
- **Video:** Apify Free (5 $ di credito al mese, senza carta) per i reel dei creator scelti. Si mette un tetto per run e un contatore mensile. Il file va scaricato subito, perché il link firmato scade.
- **Piano B:** yt-dlp dal PC Windows di casa, in modalità anonima, con impersonation e al massimo 5 video per esecuzione. Non dal Worker: vedi [Blocco IP datacenter](../concetti/blocco-ip-datacenter.md).
- **Trascrizione:** Whisper su Workers AI (gratis entro circa 214 minuti al giorno) oppure Gemini a pagamento, attivo dal 2026-12-06. Solo per i contenuti pubblici dei creator, mai per i dati di salute dell'utente (vedi [Gemini](gemini.md)).
- **Account:** mai il profilo principale dell'utente. Niente estensioni del browser o browser agentici sulla sessione Instagram principale (strategia v5, sezione 0-ter).
- **Worker:** non scarica da Instagram finché non c'è un test positivo sia da casa sia da Cloudflare (dossier 13). Il Worker può fare l'analisi, non il download.
- **Creator:** 12 profili Instagram verificati dall'agente di ricerca (dicembre 2026). L'elenco sta in [creator](../creator.md) e nel [raw](../../raw/ricerche-2026-12/social-instagram-tiktok.md).

## Contraddizioni e dubbi
- **Prezzo del reel scraper:** 2,30 $ per 1.000 contro 1,00 $ per 1.000, per lo stesso attore. Va letta la tabella prezzi live alla prima run. Il dato non è verificato ([10](../fonti/10-verifica-incrociata.md)).
- **Limite di Business Discovery:** 240–1.000 query per utente all'ora ([04](../fonti/04-api-ufficiali.md)), oppure 1.000 all'ora dal 22 giugno 2026 ([61](../fonti/61-revisione-brief-v3.md)). Un blog dice 200 per DAU all'ora: [NV] ([11](../fonti/11-business-discovery.md)).
- **`view_count`:** aggiunto il 22 giugno 2026 secondo un changelog, ma uno snippet successivo lo contraddice ([11](../fonti/11-business-discovery.md)).
- **`media_url` omesso:** "in certi casi" ([26](../fonti/26-alternative-windsor.md)) contro "anche per copyright o download disattivati" ([11](../fonti/11-business-discovery.md)). Quali campi escono davvero dal modulo Make non si sa ([55](../fonti/55-profilo-dedicato-guida.md)).
- **IP datacenter:** più fonti dicono che Instagram blocca gli IP di datacenter, ma nessuna prova. Un autore di tutorial dice che una VM gratuita funziona per uso personale ([06](../fonti/06-tutorial-casi.md)). Vedi [Blocco IP datacenter](../concetti/blocco-ip-datacenter.md).
- **Rischio legale:** il divieto di raccolta automatica è del 2019. La causa Meta contro Bright Data (2024) riguardava utenti loggati e poi è stata ritirata: non è un precedente generale ([07](../fonti/07-community-rischi.md)).
- **Indizio negativo:** un'issue di cobalt (agosto 2026) segnala 403 `login_required` senza login. È un indizio, non una prova ([13](../fonti/13-endpoint-web-instagram.md)).
- **`doc_id` di yt-dlp:** non verificato se è ancora valido. Serve un confronto del diff ([13](../fonti/13-endpoint-web-instagram.md)).

## Collegamenti
- Pagine wiki: [TikTok](tiktok.md), [Facebook e Threads](facebook-threads.md), [Apify](apify.md), [yt-dlp](yt-dlp.md), [instaloader](instaloader.md), [cobalt](cobalt.md), [Gemini](gemini.md), [Make](make.md), [Windsor.ai](windsor-ai.md), [PC Windows](pc-windows.md).
- Concetti: [Business Discovery](../concetti/business-discovery.md), [Profilo dedicato](../concetti/profilo-dedicato.md), [oEmbed](../concetti/oembed.md), [Sottotitoli nativi](../concetti/sottotitoli-nativi.md), [Blocco IP datacenter](../concetti/blocco-ip-datacenter.md), [Termini e rischi legali](../concetti/termini-e-rischi-legali.md).
- Analisi e operativi: [Strategia social](../analisi/strategia-social.md), [Costi](../costi.md), [Creator](../creator.md).
- Fonti: [04](../fonti/04-api-ufficiali.md), [11](../fonti/11-business-discovery.md), [13](../fonti/13-endpoint-web-instagram.md), [41](../fonti/41-sottotitoli-nativi.md), [45](../fonti/45-apify-attori-confronto.md), [55](../fonti/55-profilo-dedicato-guida.md).
- Raw: [11-business-discovery.md](../../raw/divisione-social/11-business-discovery.md), [13-endpoint-web-instagram.md](../../raw/divisione-social/13-endpoint-web-instagram.md), [45-apify-attori-confronto.md](../../raw/divisione-social/45-apify-attori-confronto.md).
