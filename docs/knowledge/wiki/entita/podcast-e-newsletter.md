---
tipo: entita
aggiornato: 2026-12-06
fonti: [raw/divisione-social/35-podcast-coach.md, raw/divisione-social/56-newsletter-coach.md, raw/divisione-social/34-altre-piattaforme-coach.md, raw/divisione-social/54-siti-ufficiali-creator.md, raw/divisione-social/43-fonti-nutrizione-ricette.md, raw/divisione-social/20-strategie-ibride.md]
stato: da-verificare
---

# Podcast e newsletter dei coach

## In breve
- I podcast e le newsletter dei coach sono testo gratuito e senza rischio di ban sui social. Sono una fonte da aggiungere dopo YouTube.
- Nessun feed è stato ancora letto dal vivo: la sandbox di ricerca non risolveva i domini. Tutti gli URL sono [NV].
- Ordine per i podcast: prima la trascrizione ufficiale (tag `podcast:transcript`), poi Whisper su Workers AI, altrimenti si salta.
- Per Stronger by Science, Barbell Medicine, Examine e Attia non è stato trovato un feed pubblico gratuito.
- Prima di ogni recupero: controllare l'opt-out TDM (vedi [fonti testuali RSS](../concetti/fonti-testuali-rss.md)).

## Dati chiave

| Dato | Valore | Fonte | [V]/[NV] | Data |
|---|---|---|---|---|
| Stronger by Science, podcast | in pausa a tempo indeterminato; 165 episodi tra 2019 e 2024 | [35](../fonti/35-podcast-coach.md) (Podscan, Apple) | [V] | 2026-12-04 |
| Feed Simplecast `x0Y0_z_f` | è il Q&A per abbonati, non il podcast principale: scartato | [35](../fonti/35-podcast-coach.md) | [V] | 2026-12-04 |
| Whisper large-v3-turbo su Workers AI | 46,6 neuroni al minuto; circa 2.798 per un'ora | [35](../fonti/35-podcast-coach.md); prova dal vivo in [strategia](../analisi/strategia-social.md) | [V] prova | 2026-12-04 |
| Whisper base su Workers AI | 41,14 neuroni al minuto; circa 2.468 per un'ora | [35](../fonti/35-podcast-coach.md) (snippet) | [V] snippet, [NV] tabella | 2026-12-04 |
| Neuroni gratuiti | 10.000 al giorno; poi circa 0,011 $ ogni 1.000 | [35](../fonti/35-podcast-coach.md) (pagina prezzi) | [V] | 2026-12-04 |
| Podcast Index API | gratuita, con chiave e User-Agent personalizzato | [35](../fonti/35-podcast-coach.md) | [NV] doc | 2026-12-04 |
| Tag `podcast:transcript` | supportato da Apple Podcasts e Spotify | [35](../fonti/35-podcast-coach.md) (articolo) | [V] specifica | 2026-12-04 |
| Barbell Medicine (RedCircle) | include trascrizioni, secondo Podnews | [35](../fonti/35-podcast-coach.md) | [V] Podnews | 2026-12-04 |
| Huberman Lab, feed Megaphone | circa 398 episodi; nessuna trascrizione | [35](../fonti/35-podcast-coach.md) | [V] Podbean, [NV] aggiornamento | 2026-12-04 |
| Substack, feed | `https://<pubblicazione>.substack.com/feed` | [34](../fonti/34-altre-piattaforme-coach.md) | [V] più fonti | 2026-12-04 |
| Substack a pagamento | il feed completo richiede un token personale: non usarlo | [34](../fonti/34-altre-piattaforme-coach.md) | [V] | 2026-12-04 |
| Feed Ghost | `/rss/` su ogni sito | [56](../fonti/56-newsletter-coach.md) | [V] help Ghost | 2026-12-04 |
| Feed beehiiv | generato nelle impostazioni, URL in `.xml` | [56](../fonti/56-newsletter-coach.md) | [V] snippet | 2026-12-04 |
| Limite CPU Worker, piano Free | 10 ms per richiesta | [56](../fonti/56-newsletter-coach.md) (snippet Cloudflare) | [V] | 2026-12-04 |
| Email Routing | 25 MiB per messaggio; 200 regole per ciascun tipo; invio gratis solo a indirizzi verificati | [56](../fonti/56-newsletter-coach.md) | [V] snippet | 2026-12-04 |
| Email Sending gratuito | da novembre 2026, indicato da un blog terzo | [56](../fonti/56-newsletter-coach.md) | [NV] | 2026-12-04 |
| Telegram, pagina pubblica | `t.me/s/<canale>`, circa 20 post per pagina | [34](../fonti/34-altre-piattaforme-coach.md) | [V] doc Telegram | 2026-12-04 |
| Sigma Nutrition | podcast con feed aperto; blog senza feed trovato | [56](../fonti/56-newsletter-coach.md) (snippet) | [V] snippet | 2026-12-04 |
| Domini dei creator dalla sandbox | 0 raggiungibili (8 errori DNS) | [54](../fonti/54-siti-ufficiali-creator.md) | [V] | 2026-12-04 |

## Per noi
- **Fase 1, costo zero.** Feed da verificare prima di aggiungerli: Menno Henselmans, Rehab Science, Cameron Sepah, Rachel Pojednic, Muscle Hacking, Ultranerd, Elena Casiraghi, il feed audio del podcast Sigma.
- **Fase 2, solo se serve.** Stronger by Science, Barbell Medicine, Examine, Attia, con una email dedicata. Chiedere prima all'utente se vuole pagare o restare sul gratuito.
- **Podcast.** Test su un episodio di Sigma Nutrition e uno di Huberman, trascritti con Whisper, per valutare la qualità sui nomi di esercizi e sui numeri.
- **Iscrizioni.** Sempre con un indirizzo dedicato, mai con quello principale. Non usare token di feed a pagamento.
- **Testi.** Nel repo nessun testo di newsletter e nessun indirizzo email. Il coach usa al massimo riassunto e link.
- **Podcast Index.** Creare la chiave solo quando serve.
- Non serve nessun account social: sono feed pubblici.

## Contraddizioni e dubbi
- **Costo Whisper base.** La tabella dei prezzi dà 0,0005 $ al minuto; le pagine dei modelli danno 0,000453 (base) e 0,00051 (turbo). Confermare sulla pagina live prima di fare budget.
- **Limite gratuito.** [costi](../costi.md) dice circa 214 minuti al giorno: è il calcolo con il turbo. Con il base il limite sale a circa 243 minuti.
- **Stronger by Science.** Il Q&A Simplecast è un altro show, come il feed "Evidence Strong" (media.rss.com). Non vanno usati come fonte principale.
- **Huberman Lab.** Due feed trovati (Megaphone e Omny). Non è chiaro quale sia aggiornato.
- **Feed mai letti.** Quattro host non si sono risolti (strongerbyscience.com, mennohenselmans.com, rpstrength.com, sigmanutrition.com). Restano 22 URL candidati, di cui alcuni solo da snippet.
- **Rehab Science.** Il sottodominio Substack non è verificato. Il blog RP non ha un feed pubblico trovato.
- **Testo completo nel feed.** Non è garantito [NV]. I diritti sulle newsletter a pagamento: il coach può usare solo riassunto e link [NV].
- **Termini d'uso** delle newsletter: non letti.
- **Italiani.** Nessun divulgatore italiano forte verificato. Il podcast "Scienze Motorie" è citato come possibile fonte, non verificato.

## Collegamenti
- Pagine wiki: [YouTube](youtube.md), [Skool](skool.md), [Gemini](gemini.md), [Workers AI](workers-ai.md)
- Concetti: [Fonti testuali RSS](../concetti/fonti-testuali-rss.md), [Trascrizione video](../concetti/trascrizione-video.md), [Sottotitoli nativi](../concetti/sottotitoli-nativi.md), [Opt-out TDM](../concetti/opt-out-tdm.md), [Crediti gratuiti](../concetti/crediti-gratuiti.md), [Qualità dei consigli](../concetti/qualita-dei-consigli.md)
- Analisi e operativi: [Strategia social](../analisi/strategia-social.md), [Costi](../costi.md), [Creator](../creator.md), [Fonti da monitorare](../fonti-da-monitorare.md)
- Pagine fonte: [35](../fonti/35-podcast-coach.md), [56](../fonti/56-newsletter-coach.md), [34](../fonti/34-altre-piattaforme-coach.md), [54](../fonti/54-siti-ufficiali-creator.md), [43](../fonti/43-fonti-nutrizione-ricette.md)
- Grezze: [35-podcast-coach.md](../../raw/divisione-social/35-podcast-coach.md), [56-newsletter-coach.md](../../raw/divisione-social/56-newsletter-coach.md), [54-siti-ufficiali-creator.md](../../raw/divisione-social/54-siti-ufficiali-creator.md)
