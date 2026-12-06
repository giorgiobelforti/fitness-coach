---
tipo: concetto
aggiornato: 2026-12-06
fonti: [raw/divisione-social/05-trascrizione-video.md, raw/divisione-social/35-podcast-coach.md, raw/divisione-social/41-sottotitoli-nativi.md, raw/divisione-social/45-apify-attori-confronto.md, raw/divisione-social/49-workers-ai-video.md, raw/divisione-social/57-workers-ai-termini-limiti.md, raw/divisione-social/28-windows-piano-b.md, raw/divisione-social/31-youtube-accesso-gratuito.md, raw/divisione-social/63-revisione-brief-v4.md, raw/ricerche-2026-12/social-instagram-tiktok.md]
stato: da-verificare
---

# Trascrizione dei video

## In breve
- Per il coach serve il **testo** di ciò che dice un trainer. Ci sono quattro strade: Gemini che legge il video (in uso), Whisper su Workers AI (gratis entro il limite), i sottotitoli nativi di TikTok (gratis, da misurare), gli attori Apify (a pagamento, pochi centesimi).
- Su **Instagram** non ci sono sottotitoli nativi dei reel accessibili: il testo viene dall'audio.
- Il **podcast** segue un ordine: prima la trascrizione ufficiale (tag `podcast:transcript`), poi Whisper.
- Il PC Windows non trascrive: scarica il video e lo manda al Worker.

## Dati chiave

| Dato | Valore | Fonte | [V]/[NV] | Data |
|---|---|---|---|---|
| Gemini, video in una chiamata | audio, fotogrammi e testo a schermo insieme; già in produzione | [05](../fonti/05-trascrizione-video.md) | [V] progetto | 2026-12-04 |
| Whisper large-v3-turbo | 46,6–46,7 neuroni al minuto; 0,000513 $/min; circa 214 min al giorno gratis | [05](../fonti/05-trascrizione-video.md), [57](../fonti/57-workers-ai-termini-limiti.md) | [V] prova dal vivo | 2026-12-04 |
| Whisper, input | accetta l'mp4 diretto in base64 (reel da 12 e 31 MB, OK); output con testo, segmenti e VTT | [63](../fonti/63-revisione-brief-v4.md) | [V] prova dal vivo | 2026-12-04 |
| Whisper, diarizzazione (chi parla) | assente nel modello turbo | [49](../fonti/49-workers-ai-video.md) | [V] schema | 2026-12-04 |
| Rate limit ASR | 720 richieste al minuto | [57](../fonti/57-workers-ai-termini-limiti.md) | [V] | 2026-12-04 |
| Gemini, inline | 100 MB probabile, 20 MB vecchio; il codice invia fino a 18 MB | [05](../fonti/05-trascrizione-video.md) | [NV] / [V] codice | 2026-12-04 |
| Gemini, Files API | 2 GB per file, 48 ore di conservazione | [05](../fonti/05-trascrizione-video.md) | [NV] | 2026-12-04 |
| TikTok, sottotitoli nativi | percorso `subtitleInfos` (pagina web, formato WebVTT), poi `cla_info`, poi `auto_captions` | [41](../fonti/41-sottotitoli-nativi.md) | [V] codice letto; funzionamento [NV] | 2026-12-04 |
| TikTok, quota di video con sottotitoli | non misurata | [41](../fonti/41-sottotitoli-nativi.md) | [NV] | 2026-12-04 |
| Instagram, sottotitoli nativi dei reel | non esposti da Graph API né da yt-dlp | [41](../fonti/41-sottotitoli-nativi.md) | [V] | 2026-12-04 |
| Apify, mu0i/tiktok-transcripts | da 1,80 $ per 1.000; solo sottotitoli, niente AI | [45](../fonti/45-apify-attori-confronto.md) | [V] snippet | 2026-12-04 |
| Apify, clockworks/tiktok-scraper | pay-per-event; campo `videoMeta.subtitleLinks[].downloadLink` | [41](../fonti/41-sottotitoli-nativi.md), [45](../fonti/45-apify-attori-confronto.md) | [NV] | 2026-12-04 |
| Costo di 300 reel IG + 300 download TikTok + 300 trascrizioni | circa 1,53 $ al mese | [45](../fonti/45-apify-attori-confronto.md) | [NV] stima | 2026-12-04 |
| YouTube, trascrizioni da IP cloud | bloccate: il PO Token è richiesto, risposta vuota | [31](../fonti/31-youtube-accesso-gratuito.md) | [V] segnalazioni | 2026-12-04 |
| ScrapeCreators, TranscriptFetch, Supadata | crediti gratuiti limitati (100 o 50 al mese); da non usare per ora | [41](../fonti/41-sottotitoli-nativi.md), [10](../fonti/10-verifica-incrociata.md) | [NV] | 2026-12-04 |

## Per noi
- **Pipeline scelta (strategia v5):** filtro della didascalia ([filtro-didascalie](filtro-didascalie.md)), poi analisi video con Gemini a pagamento, con Whisper su Workers AI come archivio testuale e riserva.
- **Whisper:** il testo con timestamp serve alla ricerca e ai confronti, non a sostituire Gemini. Va salvato in D1 se si usa.
- **TikTok:** provare prima i sottotitoli nativi da PC di casa, senza login. Il Worker non va usato per questo, perché ha IP di datacenter ([blocco-ip-datacenter](blocco-ip-datacenter.md)).
- **Podcast:** trascrizione ufficiale se il feed la ha; altrimenti Whisper base, circa 2.500 neuroni per episodio di un'ora. Test su un episodio di Sigma Nutrition e uno di Huberman.
- **Dati personali:** Whisper non riceve dati di salute dell'utente (strategia v5).

## Contraddizioni e dubbi
- **Costo Gemini:** 05 e 58 danno cifre diverse per la stessa ipotesi (vedi [gemini](../entita/gemini.md)).
- **Limite inline di Gemini:** 100 MB o 20 MB. Il codice manda 18 MB. Da abbassare a circa 14 MB o passare alla Files API.
- **Whisper, dimensione massima:** non trovata (16). Il corpo della richiesta Workers è 100 MB (57). Il 25 MB è di OpenAI, non di Cloudflare.
- **Whisper, prezzo al minuto:** 0,0005 $ (tabella), 0,000453 $ (base) e 0,00051 $ (turbo) nel dossier 35. Il calcolo da neuroni dà 0,000513 $.
- **Mac contro PC:** `costi.md` dice ancora "Mac di casa con yt-dlp". L'utente ha un PC Windows (dossier 28). Il file va corretto.
- **Trascrizione con chi parla:** `nova-3` dichiara `diarize` nella descrizione, ma lo schema non ha il campo speaker. Da provare fuori da Workers AI.
- **Sottotitoli TikTok:** la sfida JavaScript è stata risolta a marzo 2026 e rotta in parte a settembre 2026 (yt-dlp #17604). Il funzionamento attuale è [NV].

## Collegamenti
- Pagine wiki: [Gemini](../entita/gemini.md), [Workers AI](../entita/workers-ai.md), [Apify](../entita/apify.md), [YouTube](../entita/youtube.md), [Instagram](../entita/instagram.md), [TikTok](../entita/tiktok.md), [yt-dlp](../entita/yt-dlp.md), [PC Windows](../entita/pc-windows.md)
- Concetti: [filtro-didascalie](filtro-didascalie.md), [sottotitoli-nativi](sottotitoli-nativi.md), [gemini-free-tier-ue](gemini-free-tier-ue.md), [video-esercizi](video-esercizi.md), [fonti-testuali-rss](fonti-testuali-rss.md)
- Analisi e operativi: [strategia-social](../analisi/strategia-social.md), [costi](../costi.md)
- Fonti: [05](../fonti/05-trascrizione-video.md), [35](../fonti/35-podcast-coach.md), [41](../fonti/41-sottotitoli-nativi.md), [45](../fonti/45-apify-attori-confronto.md), [49](../fonti/49-workers-ai-video.md), [57](../fonti/57-workers-ai-termini-limiti.md), [63](../fonti/63-revisione-brief-v4.md)
- Grezzi: [raw/divisione-social/05-trascrizione-video.md](../../raw/divisione-social/05-trascrizione-video.md), [raw/divisione-social/41-sottotitoli-nativi.md](../../raw/divisione-social/41-sottotitoli-nativi.md)

## Aggiornamento 2026-12-06: trascrizione integrale di un creator
- Nuova coda nel Worker (`worker/src/transcripts.ts`):
  - YouTube passa a Gemini come URL, a segmenti da 15 minuti;
  - i reel Instagram vengono scaricati con Apify;
  - testo letterale con timestamp.
- Le trascrizioni integrali vanno solo nel repo privato `fitness-coach-creator-data`.
- Fonte: [test Mattia Pieri](../fonti/2026-12-06-test-mattia-pieri.md).
