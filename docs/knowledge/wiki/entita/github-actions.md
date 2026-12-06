---
tipo: entita
aggiornato: 2026-12-06
fonti: [raw/divisione-social/17-github-actions.md, raw/divisione-social/10-verifica-incrociata.md, raw/divisione-social/02-open-source.md, raw/divisione-social/63-revisione-brief-v4.md, raw/ricerche-2026-12/social-instagram-tiktok.md, raw/ricerche-2026-12/youtube.md]
stato: attuale
---

# GitHub Actions

## In breve
- Servizio di GitHub che esegue workflow su macchine virtuali, con un cron integrato. Il repo ha già `.github/workflows/deploy.yml` per il deploy.
- Per il download di Instagram e TikTok **non** è una strada: gli IP sono cloud, il cron è inaffidabile e i log di un repo pubblico sono leggibili da tutti.
- Un **self-hosted runner** sul repo pubblico è da escludere: un fork può far eseguire codice sulla nostra macchina.
- Per un semplice script di download, un'operazione pianificata sul PC è più semplice e più sicura (vedi [PC Windows](pc-windows.md)).
- Nessun workflow trovato scarica con successo video di Instagram o TikTok.

## Dati chiave

| Dato | Valore | Fonte | [V]/[NV] | Data |
|---|---|---|---|---|
| Runner standard su repo pubblico | Gratis | [10](../fonti/10-verifica-incrociata.md), [17](../fonti/17-github-actions.md) (snippet docs) | [V] | 2026-12-04 |
| Repo privato, piano Free | 2.000 minuti al mese (Pro e Team 3.000). Cifre da verificare | [17](../fonti/17-github-actions.md), [10](../fonti/10-verifica-incrociata.md) | [NV] | 2026-12-04 |
| Pricing a "pool in dollari" | Free 12 $, Pro e Team 18 $, Enterprise 300 $ | [17](../fonti/17-github-actions.md) (blog di terzi) | [NV] | 2026-12-04 |
| Addebito per self-hosted runner | 0,002 $ al minuto, annunciato per il 1 marzo 2026 e poi rinviato. Nuova data non trovata. Un blog di novembre 2026 dice che non è ancora in vigore | [17](../fonti/17-github-actions.md) | [V] annuncio; stato [NV] | 2026-12-04 |
| Cron su repo pubblico | Disattivato dopo 60 giorni senza attività. I fork partono con i cron disattivati | [17](../fonti/17-github-actions.md) (snippet docs) | [V] | 2026-12-04 |
| Ritardi del cron | Normali 5–30 minuti. Casi riportati di 8–14 ore e job saltati | [17](../fonti/17-github-actions.md) | [NV] community | 2026-12-04 |
| IP dei runner | Range Azure e cloud. Nel 2025 un caso riportato di Cloudflare che bloccava i runner | [17](../fonti/17-github-actions.md), [10](../fonti/10-verifica-incrociata.md) | [V] caso 2025; Instagram e TikTok [NV] | 2026-12-04 |
| Self-hosted su repo pubblico | Un fork può far eseguire codice sul proprio runner. GitHub e OWASP lo sconsigliano | [17](../fonti/17-github-actions.md) | [V] fonti concordi | 2026-12-04 |
| Action di terzi compromesse | Due action con tag malevoli ripristinati. Consigliato fissare a SHA | [17](../fonti/17-github-actions.md) (snippet secondario) | [V] | 2026-12-04 |
| Log e artifact di repo pubblico | Leggibili da chiunque | [17](../fonti/17-github-actions.md) | [NV] | 2026-12-04 |
| Durata massima di un job | Valore noto in passato: 6 ore | [17](../fonti/17-github-actions.md) | [NV] | 2026-12-04 |
| Self-hosted e sospensione | Il runner non prende job se la macchina dorme | [17](../fonti/17-github-actions.md) (ondata 3-bis) | [NV] | 2026-12-04 |

## Per noi
- **Non usare Actions per scaricare Instagram o TikTok.** Motivi: IP datacenter, cron inaffidabile, log pubblici con i link dei video.
- **Mai un self-hosted runner sul repo pubblico** `fitness-coach`. Il progetto è pubblico (vedi regole in [CLAUDE.md](../../../../CLAUDE.md)).
- Il workflow esistente (`deploy.yml`) fa solo il deploy. Non va usato per altro.
- Se un giorno servisse comunque: repo privato dedicato, senza fork né PR esterne, action fissate a SHA, yt-dlp con versione fissata, un solo reel di test (condizioni della fonte).
- Il costo è zero solo con repo pubblico e runner standard. Il Piano B sul PC non richiede Actions.
- Lo stesso vale per i download da YouTube: il Worker usa già la YouTube Data API, senza Actions.

## Contraddizioni e dubbi
- **Pricing del piano privato:** [17](../fonti/17-github-actions.md) riporta due modelli diversi (2.000 minuti al mese e il "pool in dollari"). Entrambi [NV]. Se mai servisse un repo privato, il prezzo va letto sulla pagina ufficiale.
- **Addebito self-hosted:** annunciato, rinviato e forse non ancora in vigore. Lo stato reale è [NV].
- **Parte macOS:** la fonte contiene sezioni su launchd e pmset valide solo per Mac. Per il PC Windows vanno lette come Utilità di pianificazione (nota di [63](../fonti/63-revisione-brief-v4.md)).
- **Docs GitHub non aperti:** tutto viene da snippet e da articoli di terzi ([17](../fonti/17-github-actions.md)).
- **Gratuità:** [10](../fonti/10-verifica-incrociata.md) dà il runner standard come gratuito sul pubblico ([V]). [17](../fonti/17-github-actions.md) lo conferma come snippet. Non c'è contraddizione sul punto.

## Collegamenti
- Wiki: [yt-dlp](yt-dlp.md), [PC Windows](pc-windows.md), [Apify](apify.md), [Instagram](instagram.md), [TikTok](tiktok.md), [YouTube](youtube.md), [Blocco IP datacenter](../concetti/blocco-ip-datacenter.md), [Termini e rischi legali](../concetti/termini-e-rischi-legali.md), [Strategia social](../analisi/strategia-social.md).
- Fonti wiki: [10](../fonti/10-verifica-incrociata.md), [17](../fonti/17-github-actions.md), [63](../fonti/63-revisione-brief-v4.md).
- Raw: [17](../../raw/divisione-social/17-github-actions.md), [10](../../raw/divisione-social/10-verifica-incrociata.md).
