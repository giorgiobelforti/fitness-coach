---
tipo: fonte
aggiornato: 2026-12-06
fonti: [raw/divisione-social/26-alternative-windsor.md]
stato: da-verificare
---

# Alternative a Windsor.ai per dati pubblici di terzi

## In breve
- Per le didascalie dei post pubblici di account Instagram Business o Creator, la fonte ufficiale è la **Business Discovery** di Meta. Quasi tutti i servizi la usano con la propria app approvata: noi non dobbiamo fare App Review.
- Nessun servizio trovato dà video di terzi o trascrizioni tramite Business Discovery: per i video serve ancora Apify o yt-dlp.
- Per TikTok, i servizi gratuiti danno dati solo per account collegati e autorizzati.
- Piani gratuiti utili: Windsor.ai (1 fonte) e Dataslayer (Free permanente, Instagram pubblico non verificato).
- Quasi tutti i prezzi sono [NV]: molte pagine dei fornitori non erano raggiungibili.

## Dati chiave

| Dato | Valore | [V]/[NV] | Data |
|---|---|---|---|
| Meta Business Discovery, media | `caption`, `permalink`, `timestamp` disponibili; `media_url` omesso in certi casi dal 30 luglio 2026 | V (snippet, changelog Meta) | 2026-12-04 |
| Account con limite d'età | campi vuoti | V | 2026-12-04 |
| Windsor Free | 1 fonte, 1 account, 1 utente, 30 giorni di storico | V (documentazione), NV (conteggio della fonte Public) | 2026-12-04 |
| Dataslayer Free | 1 connettore, 1 utente, 1 account, 1 refresh al giorno | V (snippet) | 2026-12-04 |
| Make, trigger "Watch public user posts" | disponibile | V (snippet) | 2026-12-04 |
| Social Blade | web gratuito con annunci e storico breve; API solo a pagamento | V | 2026-12-04 |
| Modash, Discovery API | 16.200 $ all'anno | V | 2026-12-04 |
| Rival IQ | 199-239 $ al mese, trial 14 giorni | V | 2026-12-04 |
| Socialinsider | 83 $ o 99 $ al mese (fonti discordanti) | NV | 2026-12-04 |
| Keyhole | 89 $ o 179 $ al mese (fonti discordanti) | NV | 2026-12-04 |
| Supermetrics, Coupler, Porter | TikTok solo per account collegati; Supermetrics senza piano gratis | V (snippet), NV (requisiti) | 2026-12-04 |

## Conclusioni e raccomandazioni della fonte
1. Tenere Windsor.ai Free come test (vedi fonte 25): profilo Creator dedicato, 2-3 creator solo Instagram, controllo settimanale. Costo 0 euro.
2. Dataslayer Free solo se Windsor non include Instagram Public nel piano gratuito.
3. Make Free con il trigger "Watch public user posts": se regge, è il modo più economico per un feed automatico di nuovi post verso Apify o Google Sheets. Verificare che il campo caption sia nell'output.
4. Non usare Modash, HypeAuditor, Rival IQ, Keyhole e Socialinsider: costano troppo per il nostro uso.
5. Non usare Phyllo o InsightIQ: richiedono il consenso del creator.
6. Social Blade solo come controllo manuale, non come API.
7. Prima di decidere: aprire le pagine prezzi di Windsor, Dataslayer e Supermetrics.

## Correzioni successive
Nessuna sezione di correzione nel file. La fonte 25 (ondata 4) segnala che il dato Business Discovery di Meta non è stato riverificato.

## Pagine wiki collegate
- [Windsor.ai](../entita/windsor-ai.md), [Make](../entita/make.md)
- [Instagram](../entita/instagram.md), [TikTok](../entita/tiktok.md)
- [Business Discovery](../concetti/business-discovery.md), [Profilo dedicato](../concetti/profilo-dedicato.md)
- [Classifica delle strade di accesso](../analisi/classifica-strade-accesso.md)

## Fonte grezza
- [raw/divisione-social/26-alternative-windsor.md](../../raw/divisione-social/26-alternative-windsor.md)
