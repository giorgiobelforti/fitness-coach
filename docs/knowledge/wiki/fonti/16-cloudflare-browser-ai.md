---
tipo: fonte
aggiornato: 2026-12-06
fonti: [raw/divisione-social/16-cloudflare-browser-ai.md]
stato: attuale
---

# Cloudflare Browser Rendering (Browser Run), Workers AI e servizi gratuiti

**In breve**
- Browser Rendering si chiama ora Browser Run. Le sue richieste sono firmate (Web Bot Auth) e il sito le riconosce come "signed agent". Non è un browser che si nasconde.
- Piano Free di Browser Run: 10 minuti al giorno, 3 browser concorrenti, 5 job `/crawl` al giorno. Non è la strada per scaricare video.
- Workers AI: 10.000 neuroni al giorno gratis. Whisper large-v3-turbo costa circa 46,63 neuroni al minuto, quindi circa 214 minuti di audio al giorno. Adatto alla trascrizione.
- Containers (necessari per yt-dlp su Cloudflare) e Sandbox richiedono il piano Workers Paid, 5 dollari al mese.
- Verdetto: Cloudflare non è la strada gratuita per scaricare i video di Instagram e TikTok.

**Dati chiave**

| Dato | Valore | [V]/[NV] | Data |
|---|---|---|---|
| Browser Run, Free | 10 min al giorno. 3 browser concorrenti. 1 istanza ogni 20 secondi. 1 richiesta REST ogni 10 secondi. 5 `/crawl` al giorno, 100 pagine a job | [V] (pagina limiti, letta dal repo) | 2026-12-04 |
| Header firmati | Signature, Signature-input, Signature-agent: non rimovibili | [V] (docs) | 2026-12-04 |
| Comportamento di Instagram e TikTok | Nessun dato trovato | [NV] | 2026-12-04 |
| Workers AI, Free | 10.000 neuroni al giorno, reset alle 00:00 UTC. Oltre: 0,011 dollari per 1.000 | [V] (pricing, letto dal repo) | 2026-12-04 |
| Whisper large-v3-turbo | 46,63 neuroni per minuto. @cf/openai/whisper: 41,14. Un'altra fonte: 0,00051 dollari al minuto | Neuroni: [V]. Unità in conflitto: [NV] | 2026-12-04 |
| Whisper, richieste | 720 al minuto per il riconoscimento vocale | [V] (limits) | 2026-12-04 |
| Whisper, dimensione massima audio | Non trovata. Il 25 MB e il 100 MB citati appartengono ad altri fornitori | [NV] | 2026-12-04 |
| Containers, piano Free | Nessuna quota. Paid: 25 GiB-ore di memoria, 375 minuti di vCPU, 200 GB-ore di disco al mese | [V] (pricing Workers) | 2026-12-04 |
| Workers Free | 100.000 richieste al giorno, 10 ms di CPU, 128 MB, 5 cron | [V] | 2026-12-04 |
| R2 Free | 10 GB al mese, 1 milione di Class A, 10 milioni di Class B, egress gratis | [V] | 2026-12-04 |
| Queues Free | 1 milione di operazioni al mese | [V] | 2026-12-04 |
| Gemini, limite inline | 20 MB o 100 MB: fonti in conflitto (la fonte 10 riporta 100 MB) | [NV] | 2026-12-04 |
| Gemini, Files API | 2 GB per file. Conservazione di 48 ore | [NV] | 2026-12-04 |
| Gemini, YouTube come sorgente | Nel piano Free: massimo 8 ore di video al giorno (snippet) | [NV] (media-bassa) | 2026-12-04 |

**Conclusioni e raccomandazioni della fonte**
- Non usare Browser Run per scaricare video di Instagram o TikTok: ha un'identità riconoscibile e le sessioni loggate sono a rischio.
- Usare Workers AI (Whisper) per trascrivere l'audio ottenuto da un altro canale, come sottotitoli o audio caricato dall'utente. Stima: 300 video da 1 minuto costano circa 14.000 neuroni al mese, sotto il limite gratuito. Ipotesi della fonte.
- yt-dlp su Cloudflare richiede Workers Paid (5 dollari al mese) più Containers.
- Restare sul computer dell'utente o su servizi già in uso.

**Correzioni successive**
- **Verifica ondata 2-bis (2026-12-04):**
  - Browser Run Free: 10 minuti al giorno confermati. Concorrenti: 3, solo per le Browser Sessions. Le conversioni "al minuto" sono della fonte, non ufficiali.
  - Containers nel piano Free: nessuna quota. Il conflitto con il marketing era tra Free e Paid.
  - Whisper: 720 richieste al minuto confermate. Dimensione massima dell'audio ancora [NV].
  - Gemini: limite inline, Files API, retention, richieste al giorno per modello, dismissione di 2.5 e URL shorts restano [NV]. Date di dismissione in conflitto.
  - Il limite di 10 minuti al giorno del vecchio blog Cloudflare è superato per Whisper (dato della fonte 10).

**Pagine wiki collegate**
- [Cloudflare Browser Run](../entita/cloudflare-browser-run.md), [Workers AI](../entita/workers-ai.md), [Cloudflare Media Transformations](../entita/cloudflare-media-transformations.md)
- [Gemini](../entita/gemini.md), [Gemini free tier UE](../concetti/gemini-free-tier-ue.md), [Crediti gratuiti](../concetti/crediti-gratuiti.md)
- [Instagram](../entita/instagram.md), [TikTok](../entita/tiktok.md), [yt-dlp](../entita/yt-dlp.md), [Trascrizione video](../concetti/trascrizione-video.md), [Blocco IP datacenter](../concetti/blocco-ip-datacenter.md)

**Fonte grezza**
- [16-cloudflare-browser-ai.md](../../raw/divisione-social/16-cloudflare-browser-ai.md)
