---
tipo: fonte
aggiornato: 2026-12-06
fonti: [raw/divisione-social/46-pc-proxy-on-demand.md]
stato: attuale
---

# PC di casa come esecutore su richiesta del Worker (2026-12-04)

## In breve
- Il PC di casa scarica i video quando li chiede il Worker. Due strade: **push** (il Worker chiama il PC via Cloudflare Tunnel) e **pull** (il PC chiede lavoro ogni N minuti).
- Consiglio: **pull**. Il PC fa solo connessioni in uscita: niente porte aperte, niente dominio, costo 0 €.
- Il push "in tempo reale" richiede un dominio. Il Quick Tunnel cambia URL a ogni riavvio e non è adatto a un servizio Windows.
- Se il PC è spento, il fallback è Apify.
- Le pagine ufficiali Cloudflare non si sono aperte: tutto ciò che riguarda Cloudflare è da snippet.

## Dati chiave
| Dato | Valore | [V]/[NV] | Data |
|---|---|---|---|
| Cloudflare Tunnel, uso base | 0 € | [NV] snippet | 2026-12-04 |
| Tunnel: limiti gratuiti | 1.000 tunnel gratuiti per account, poi 4,50 $ al mese per tunnel | [NV] snippet | 2026-12-04 |
| Zero Trust (Access) | 0 € fino a 50 utenti | [NV] snippet | 2026-12-04 |
| Dominio per il push | costo non cercato | [NV] | 2026-12-04 |
| API di cobalt | chiave API nell'header `Authorization: Api-Key`; risponde con `tunnel`, `redirect` o `error`; `GET /tunnel` dà 429 oltre il limite | [V] docs/api.md su GitHub | 2026-12-04 |
| 403 di TikTok con yt-dlp | molte segnalazioni; mitigazione `--impersonate chrome` e aggiornamento | [NV] | 2026-12-04 |
| 429 di Instagram da IP residenziale | nessun dato affidabile trovato | [NV] | 2026-12-04 |
| Consumo di cloudflared | non trovato | [NV] | 2026-12-04 |
| Fallback Apify | da centesimi a oltre 3 $ per 1.000 risultati, molto variabile | [NV] | 2026-12-04 |

## Conclusioni e raccomandazioni della fonte
1. **Partire con pull.** Coda nel Worker (Durable Object `CoachDO`): il coach mette un URL, il PC prende il job con un lease di 10 minuti e carica l'mp4. Se il lease scade, il job torna in coda. Dopo 2 ore senza successo, passa ad Apify.
2. **Script sul PC:** `scarica.ps1` (già previsto nel dossier 28) chiede il lavoro alla coda invece di leggere `links.txt`. Usa `yt-dlp --impersonate chrome`.
3. **Pianificazione:** Task Pianificato ogni 5-15 minuti. Il PC non deve restare sveglio di notte.
4. **Sicurezza:** allowlist di domini (`tiktok.com`, `instagram.com`, `youtube.com`, `youtu.be`), `--max-filesize 30M`, nessun URL che non viene dalla coda. Chiave `INGEST_SECRET` diversa dal token dell'app, mai nel repo.
5. **Push con cobalt** solo se serve una risposta in pochi secondi. In quel caso serve un dominio.
6. **Prima di decidere:** misurare per una settimana su PC reale consumo, tempo medio di un mp4 e errori 403 o 429.

## Correzioni successive
Nessuna nel testo.

## Pagine wiki collegate
- [Blocco IP datacenter](../concetti/blocco-ip-datacenter.md), [Termini e rischi legali](../concetti/termini-e-rischi-legali.md)
- [cobalt](../entita/cobalt.md), [yt-dlp](../entita/yt-dlp.md), [PC Windows](../entita/pc-windows.md)
- [Apify](../entita/apify.md), [TikTok](../entita/tiktok.md), [Instagram](../entita/instagram.md)

## Fonte grezza
- [46-pc-proxy-on-demand.md](../../raw/divisione-social/46-pc-proxy-on-demand.md)
