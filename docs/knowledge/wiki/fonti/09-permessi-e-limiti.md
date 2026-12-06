---
tipo: fonte
aggiornato: 2026-12-06
fonti: [raw/divisione-social/09-permessi-e-limiti.md]
stato: attuale
---

# Permessi negati e limiti dell'ambiente di ricerca (2026-12-04)

## In breve
- Durante la ricerca del 2026-12-04 alcune prove dal vivo sono state impedite da tre cause: permessi negati, host non raggiungibili e il limite di ricerche web.
- Azioni negate: pubblicare un Worker di prova su Cloudflare e aprire 10 URL pubblici senza login.
- Host bloccati dal proxy: Instagram, TikTok, Apify, YouTube, RSSHub e altri. Raggiungibili: `api.cloudflare.com` e `*.workers.dev`.
- Per sbloccare le prove servono tre scelte dell'utente (vedi sotto).

## Dati chiave
| Dato | Valore | [V]/[NV] | Data |
|---|---|---|---|
| Limite di ricerche web | 200 per turno, condiviso tra tutti gli agenti | [V] | 2026-12-04 |
| Esaurimento | 19 agenti hanno esaurito il limite dopo circa 10 ricerche ciascuno | [V] | 2026-12-04 |
| Variabile per alzare il limite | `CLAUDE_CODE_MAX_WEB_SEARCHES_PER_SESSION` | [NV] | 2026-12-04 |
| Host bloccati dal proxy (403) | circa 20, tra cui instagram.com, tiktok.com, apify.com, youtube.com | [V] (provati con curl) | 2026-12-04 |
| Token Cloudflare | può gestire Workers e Workers AI, non Browser Rendering (errore 10000) | [V] | 2026-12-04 |
| Azione negata 1 | pubblicazione di un Worker di prova temporaneo, poi cancellato | [V] | 2026-12-04 |
| Azione negata 2 | WebFetch su 10 URL pubblici (TikTok, Instagram, tikwm) | [V] | 2026-12-04 |

## Conclusioni e raccomandazioni della fonte
Tre scelte per l'utente:
1. Consentire il Worker di prova. È l'opzione più utile, perché misura quello che vedrebbe il Worker di produzione.
2. Aggiungere alla rete della sessione gli host bloccati. Le prove però partirebbero dall'IP della sessione, non da Cloudflare.
3. Fare i test da casa con la lista della sezione 8 del brief e incollare gli esiti.

**Nota v4 (2026-12-04):** l'utente ha un PC Windows, non un Mac. Dove il file dice Mac, leggere PC Windows (vedi il dossier 28).

## Contraddizioni e dubbi
Nessuna contraddizione tra fonti. Resta da decidere quale delle tre opzioni attivare.

## Pagine wiki collegate
- [Limiti dell'ambiente di ricerca](../concetti/limiti-ambiente-ricerca.md)
- [PC Windows](../entita/pc-windows.md), [Cloudflare Browser Run](../entita/cloudflare-browser-run.md), [Instagram](../entita/instagram.md)
- [Piano test utente](../analisi/piano-test-utente.md)

## Correzioni successive
- **Nota v4 (2026-12-04):** l'utente ha un PC Windows, non un Mac. Il passo 3 del file dice ancora "Fare i test da casa (Mac)": va letto come PC Windows.

## Fonte grezza
[raw/divisione-social/09-permessi-e-limiti.md](../../raw/divisione-social/09-permessi-e-limiti.md)
