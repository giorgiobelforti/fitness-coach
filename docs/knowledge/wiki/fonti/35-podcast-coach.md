---
tipo: fonte
aggiornato: 2026-12-06
fonti: [raw/divisione-social/35-podcast-coach.md]
stato: da-verificare
---

# Podcast dei coach basati sulle prove: feed RSS gratuiti

## In breve
- Nessun feed è stato letto dal vivo: quattro host non si risolvevano dall'ambiente. Tutti gli URL sono [NV] salvo dove indicato.
- The Stronger by Science Podcast risulta in pausa a tempo indeterminato. Il feed Simplecast trovato è il Q&A per abbonati, non il podcast principale.
- Per la trascrizione: prima controllare il tag `podcast:transcript`, poi Whisper su Workers AI se manca.
- Un episodio di 60 minuti costa circa 2.468 neuroni (modello base) o 2.798 (turbo). Gratis fino a circa 10.000 neuroni al giorno.
- Sigma Nutrition e Huberman sono da testare per primi, con un episodio.

## Dati chiave

| Dato | Valore | [V]/[NV] | Data |
|---|---|---|---|
| Stronger by Science Podcast | In pausa a tempo indeterminato; 165 episodi tra 2019 e 2024 | [V] Podscan, Apple | 2026-12-04 |
| Feed Simplecast `x0Y0_z_f` | È il Q&A per abbonati, non il podcast principale | [V] snippet | 2026-12-04 |
| Workers AI Whisper, base | 41,14 neuroni per minuto; circa 2.468 per 60 minuti | [V] snippet, [NV] per la tabella | 2026-12-04 |
| Workers AI Whisper turbo | 46,63 neuroni per minuto; circa 2.798 per 60 minuti | [V] snippet | 2026-12-04 |
| Neuroni gratis | 10.000 al giorno; oltre, circa 0,011 $ ogni 1.000 neuroni | [V] pagina prezzi, snippet | 2026-12-04 |
| Podcast Index API | Gratuita, con chiave e User-Agent personalizzato | [V] snippet, [NV] doc attuale | 2026-12-04 |
| Tag `podcast:transcript` | Supportato da Apple Podcasts e Spotify (da un articolo) | [V] specifica, [NV] piattaforme | 2026-12-04 |
| Barbell Medicine (RedCircle) | Podnews dice che include trascrizioni | [V] Podnews | 2026-12-04 |
| Huberman Lab, feed Megaphone | Circa 398 episodi; nessuna trascrizione | [V] Podbean, [NV] aggiornamento | 2026-12-04 |

## Per noi
- Ordine per i podcast: (a) usare la trascrizione ufficiale se il feed ha `podcast:transcript`; (b) altrimenti Whisper con il modello base (circa 2.500 neuroni per episodio di 60 minuti); (c) altrimenti saltare il podcast.
- Test: un episodio di Sigma Nutrition e uno di Huberman, trascritti con Whisper, per valutare la qualità su nomi di esercizi e numeri.
- Fonti da cercare prima di costruire: Peter Attia (Libsyn), Barbell Medicine (RedCircle), RP Strength, Jeff Nippard, Iron Culture, podcast italiani.
- Podcast Index: creare la chiave solo quando serve.
- Non serve nessun account social: sono RSS pubblici.

## Contraddizioni e dubbi
- Costo Whisper: la tabella dei prezzi riporta 0,0005 $ al minuto, mentre le pagine dei modelli danno 0,000453 (base) e 0,00051 (turbo). Confermare sulla pagina live prima di fare budget.
- `costi.md` indica circa 214 minuti al giorno gratis: è il calcolo con il turbo. Con il modello base il limite sale a circa 243 minuti.
- Feed Stronger by Science: il Q&A Simplecast è un altro show, non va usato come fonte principale. Anche il feed "Evidence Strong" (media.rss.com) è un altro show.
- Huberman Lab: due feed trovati (Megaphone e Omny), non è chiaro quale sia aggiornato.

## Correzioni successive

### Feed verificati (ondata 5)
- Risultato: 0 feed letti dal vivo. Host non risolti: strongerbyscience.com, mennohenselmans.com, rpstrength.com, sigmanutrition.com, feeds.megaphone.fm, rppodcast.libsyn.com, rehabscience.substack.com, feed.pod.space.
- Ci sono 22 URL candidati, di cui [V fonte] per alcuni (es. Stronger Weekly, Breaking Muscle, Harvard Health, MySportScience, RP Strength su Libsyn, Huberman su Megaphone) e [NV] per gli altri.
- Scartati: feed Simplecast `x0Y0_z_f`, `media.rss.com/evidence-strong`, Megaphone `NPTNI6430941370` (un altro show).
- Senza URL: Barbell Medicine, Peter Attia, Jeff Nippard, Stronger by Science (podcast principale), Revive Stronger, Mind Pump, Metodo Sostenibile, Luke Smith Nutrition.
- Prossimo passo: consentire gli host nella rete della sessione e rileggere i feed uno per uno.

## Pagine wiki collegate
- [Trascrizione video](../concetti/trascrizione-video.md), [Sottotitoli nativi](../concetti/sottotitoli-nativi.md), [Fonti testuali RSS](../concetti/fonti-testuali-rss.md)
- [Cloudflare Workers AI](../entita/workers-ai.md), [Podcast e newsletter](../entita/podcast-e-newsletter.md)
- [Crediti gratuiti](../concetti/crediti-gratuiti.md), [Costi](../costi.md)
- [Strategia social](../analisi/strategia-social.md), [Fonti da monitorare](../fonti-da-monitorare.md)

## Fonte grezza
[raw/divisione-social/35-podcast-coach.md](../../raw/divisione-social/35-podcast-coach.md)
