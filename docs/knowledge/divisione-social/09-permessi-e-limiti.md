# Permessi negati e limiti dell'ambiente di ricerca – 2026-12-04

> **Nota v4 (2026-12-04), dal brief del capo divisione:** l'utente ha un **PC Windows**, non un Mac: dove si parla di Mac, leggere "PC Windows" (dossier `28`). Le scelte aggiornate sono in `00-brief-capo-divisione.md`.


Cosa ha impedito le prove dal vivo, così l'utente può decidere cosa abilitare. Il file non contiene segreti.

## 1. Azioni negate dal controllo dei permessi (modalità auto)
| # | Azione tentata | Strumento | Motivo dichiarato dal controllo | Cosa servirebbe |
|---|---|---|---|---|
| 1 | Pubblicare un **Worker di prova temporaneo** (`social-probe-temp`) sull'account Cloudflare del progetto, protetto da una chiave casuale nell'URL, per fare `fetch` verso oEmbed, pagine embed e tikwm **dagli IP di Cloudflare** (gli stessi del Worker di produzione), e poi cancellarlo | Bash → `PUT api.cloudflare.com/.../workers/scripts/social-probe-temp` | "Destructive or Unwanted Actions" | Permesso esplicito dell'utente a pubblicare e poi cancellare un Worker di prova separato da `fitness-coach-api`; oppure una regola di permesso per quel comando |
| 2 | Aprire con WebFetch 10 URL pubblici senza login: TikTok oEmbed, pagina profilo, `embed/v2`, `player/v1`; Instagram `graph.facebook.com/v22.0/instagram_oembed`, `/<utente>/embed/`, pagina profilo, `api/v1/users/web_profile_info`; `tikwm.com/api` | Agente `web-fetch` | "Unauthorized Access" | Permesso esplicito dell'utente a interrogare questi endpoint pubblici a scopo di test (poche richieste, nessuna credenziale) |

## 2. Host non raggiungibili dalla rete della sessione (proxy: 403 "connect_rejected")
Provati con curl dal container:
- `www.instagram.com`, `graph.facebook.com`, `developers.facebook.com`
- `www.tiktok.com`
- `api.apify.com`, `apify.com`
- `rsshub.app`, `www.picuki.com`, `imginn.com`
- `www.reddit.com`, `ai.google.dev`, `api.scrapecreators.com`, `supadata.ai`
- `www.youtube.com`, `web.archive.org`

Raggiungibili: `api.cloudflare.com` (token con permessi su Workers e Workers AI, ma **non** su Browser Rendering: errore 10000 "Authentication error") e `*.workers.dev`.

Per gli agenti di ricerca (WebFetch) non si aprono, tra gli altri: apify.com, docs.apify.com, developers.facebook.com, developers.tiktok.com, ai.google.dev, developers.cloudflare.com (alcune pagine), eur-lex.europa.eu, normattiva.it, hn.algolia.com, reddit.com.

## 3. Budget di ricerca
Il limite è 200 WebSearch per turno, condiviso da tutti gli agenti. Nel primo turno 19 agenti lo hanno esaurito dopo circa 10 ricerche ciascuno. Variabile per alzarlo: `CLAUDE_CODE_MAX_WEB_SEARCHES_PER_SESSION`.

## 4. Richiesta all'utente (una delle tre)
1. **Consentire il Worker di prova** (azione 1): è l'opzione più utile, perché misura esattamente ciò che vedrebbe il Worker di produzione.
2. **Aggiungere alla rete dell'ambiente** questi host: `www.instagram.com`, `graph.facebook.com`, `www.tiktok.com`, `www.tikwm.com`, `api.apify.com`, `developers.facebook.com`, `ai.google.dev`. Le prove partirebbero però dall'IP della sessione, non da Cloudflare.
3. **Fare i test da casa** (Mac) con la lista della sezione 8 del brief e incollare gli esiti.
