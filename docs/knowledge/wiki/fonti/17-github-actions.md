---
tipo: fonte
aggiornato: 2026-12-06
fonti: [raw/divisione-social/17-github-actions.md]
stato: attuale
---

# GitHub Actions come motore gratuito per Instagram e TikTok

**In breve**
- Nota v4 del brief: l'utente ha un PC Windows, non un Mac. Il runner self-hosted resta sconsigliato. La via consigliata è il "pull" del dossier 46.
- Su repo pubblico i runner standard sono gratis, ma log e artifact sono pubblici e i self-hosted rischiano PR malevole.
- Non è stato trovato nessun workflow che scarichi con successo video di Instagram o TikTok. Il cron è inaffidabile, e su repo pubblico si disattiva dopo 60 giorni senza attività.
- I runner usano IP cloud (Azure). Un blocco da Instagram e TikTok è probabile, ma non verificato.
- Ricerca: 6 query riuscite su 14 pianificate. docs.github.com non si apre: tutto viene da snippet.

**Dati chiave**

| Dato | Valore | [V]/[NV] | Data |
|---|---|---|---|
| Runner standard su repo pubblico | Gratis | [V] (snippet docs) | 2026-12-04 |
| Repo privato, piani | Free 2.000 minuti al mese. Pro e Team 3.000. Enterprise Cloud 50.000 (cifre da verificare) | [NV] | 2026-12-04 |
| Pricing 2026 a "pool in dollari" | Free 12 $, Pro e Team 18 $, Enterprise 300 $ | [NV] (blog di terzi) | 2026-12-04 |
| Addebito self-hosted runner | 0,002 $ al minuto, annunciato per il 1 marzo 2026, poi rinviato da GitHub | [V] (snippet changelog). Nuova data: non trovata | 2026-12-04 |
| Cron su repo pubblico | Disattivato dopo 60 giorni senza attività. I fork partono con i cron disattivati | [V] (snippet docs) | 2026-12-04 |
| Ritardi del cron | Normali 5-30 minuti. Aneddoti di 8-14 ore e job saltati | [NV] (community) | 2026-12-04 |
| IP dei runner | Range Azure e cloud. Nel 2025 Cloudflare bloccava i runner in un caso riportato | [V] per il caso 2025 (snippet). Instagram e TikTok: [NV] | 2026-12-04 |
| Self-hosted su repo pubblico | Un fork può far eseguire codice sul proprio runner. GitHub e OWASP lo sconsigliano | [V] (fonti concordi) | 2026-12-04 |
| Action di terzi compromesse | Due action ripristinate con tag malevoli (report Socket). Fissare a SHA | [V] (snippet secondario) | 2026-12-04 |
| Durata massima job | Valore noto in passato: 6 ore | [NV] | 2026-12-04 |
| Log e artifact di repo pubblico | Leggibili da chiunque | [NV] | 2026-12-04 |

**Conclusioni e raccomandazioni della fonte**
- Non usare GitHub Actions per scaricare Instagram o TikTok: l'IP è di datacenter, il cron è inaffidabile, i log di un repo pubblico espongono il download.
- Non usare mai un self-hosted runner sul repo pubblico del progetto.
- Se si prova comunque: repo privato dedicato, senza fork né PR esterne, action fissate a SHA, yt-dlp fissato a una versione, un solo reel di test.
- Strada più sicura: il PC di casa con cron locale, con Apify come fonte principale.
- Costo: 0 euro se il repo è pubblico e si usa solo il PC di casa.

**Correzioni successive**
- **Nota v4 (2026-12-04):** l'utente ha un PC Windows. Il runner su PC è sconsigliato. Vedi sopra.
- **Approfondimento ondata 3-bis (2026-12-04):** le sezioni su Mac di casa, launchd e pmset valgono per macOS. Per il PC Windows vanno lette con l'Utilità di pianificazione.
  - Il runner self-hosted non prende job se la macchina dorme.
  - L'addebito 0,002 $ al minuto per i self-hosted è stato rinviato. Un blog di novembre 2026 dice che non è ancora in vigore: [NV].
  - Il "pool in dollari" non è verificato.
  - Per un semplice script di download, un'operazione pianificata locale è più semplice e sicura di Actions.
- Ricerca 3-bis: 11 query web, più lettura di pagine GitHub. Nessun test su runner reale.

**Pagine wiki collegate**
- [GitHub Actions](../entita/github-actions.md), [PC Windows](../entita/pc-windows.md), [yt-dlp](../entita/yt-dlp.md), [Apify](../entita/apify.md)
- [Blocco IP datacenter](../concetti/blocco-ip-datacenter.md), [Termini e rischi legali](../concetti/termini-e-rischi-legali.md)
- [Instagram](../entita/instagram.md), [TikTok](../entita/tiktok.md)

**Fonte grezza**
- [17-github-actions.md](../../raw/divisione-social/17-github-actions.md)
