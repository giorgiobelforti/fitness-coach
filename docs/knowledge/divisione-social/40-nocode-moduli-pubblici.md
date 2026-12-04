# Moduli no-code per leggere post pubblici di terzi (Instagram/TikTok/YouTube) – 2026-12-04

Ricerca del ricercatore-social. Domanda: quali moduli no-code (Make, Zapier, n8n, Pipedream, Activepieces, IFTTT) leggono post PUBBLICI di altri account, e a quali condizioni. Budget: 15 ricerche web. Il WebFetch è fallito su developers.facebook.com, make.com e zapier.com (host non risolti da questa sessione): tutto ciò che viene da quelle pagine è da snippet e marcato [NV].

## Sintesi
1. L'unica strada ufficiale Meta per leggere caption e permalink di profili **altrui** è **Business Discovery**: funziona solo per account **Business o Creator pubblici**, non per account personali o privati, e richiede un account professionale collegato a una Pagina Facebook [V snippet].
2. I moduli no-code "pubblici" (Make "Watch public user posts", Windsor, Dataslayer) usano Business Discovery **dentro la app del fornitore**: noi non facciamo App Review, ma il fornitore vuole un account nostro collegato.
3. **Zapier** non ha un trigger per post di terzi: solo "New Media Posted in my Account" e "New Tagged Media" [V snippet].
4. **Activepieces, IFTTT, n8n**: nessun trigger per post pubblici di terzi trovato. n8n e IFTTT sono webhook o polling sul proprio account (IFTTT richiede account business) [V snippet].
5. **Make Free** è l'unico modulo gratuito con un trigger su post di terzi, ma solo verso account Business/Creator pubblici e con intervallo minimo di 15 minuti [NV].

## Tabella

| Strumento / modulo | Cosa legge | Richiede | Campi noti (caption, media_url, permalink) | Piano gratuito | Intervallo minimo | Webhook verso Worker | Stato |
|---|---|---|---|---|---|---|---|
| **Make** "Watch public user posts" (ex "Watch Public User Media") | Nuovi post di un Business/Creator pubblico | Account IG Business/Creator **collegato** nostro + Pagina FB [NV] | Caption: non confermato [NV] | Sì, 1.000 operazioni/mese (vecchio modello) o crediti [NV] | 15 min [NV] | Sì, con modulo HTTP [NV] | Funziona come trigger, ma ci sono segnalazioni di problemi (community Make) [V snippet] |
| **Make** "Get Public User Info" / Business Discovery | Profilo e conteggi di un Business/Creator pubblico | Come sopra [NV] | Non confermato per media [NV] | Sì [NV] | 15 min [NV] | Sì [NV] | Incerto [NV] |
| **Zapier** Instagram for Business | Solo il proprio account (New Media Posted in my Account) e post che taggano il proprio account | Account proprio [V] | Caption presente nel trigger proprio [V] | 100 task/mese; trigger a polling ogni ~15 min; solo Zap a un passo [V snippet] | ~15 min [V snippet] | Solo come azione, non come trigger su terzi [V] | **Non adatto** per post di terzi |
| **n8n** Facebook Graph API (nodo generico) | Business Discovery con GET `/<IG_USER_ID>?fields=business_discovery.username(<USERNAME>)` | Credenziali Facebook App con `instagram_basic`, `pages_read_engagement` [V snippet] | Field expansion: `followers_count`, `media_count`, `media` [V]; caption/permalink non confermati [NV] | Self-host gratis [NV] | A piacere con Schedule Trigger [V] | Sì, con HTTP Request [V] | Fattibile ma a codice. Errore noto: `(#100) Invalid edge` se l'ID non è quello dell'account professionale [V snippet] |
| **n8n** Facebook Trigger (Instagram) | Solo webhook sul proprio account | Account proprio | — | Self-host gratis | Webhook (real time) | — | Non per terzi [V snippet] |
| **Pipedream** Social Fetch "List Profile Posts" | Post/reel di un profilo (non chiaro se usa Business Discovery) | Chiave Social Fetch [NV] | Non verificato [NV] | Free: crediti non chiari (100/mese, 300/mese o 100/giorno secondo fonti diverse) [NV] | Dipende dal workflow [NV] | Sì (webhook nativo Pipedream) [V] | Da verificare; piano Free non chiaro |
| **Activepieces** Instagram for Business | Il proprio account, List Tagged Media (post che taggano il proprio) | Account proprio + approvazione Meta [V snippet] | — | Open source / cloud free [NV] | — | Sì [NV] | **Non adatto** |
| **IFTTT** "Any new photo by you" | Solo il proprio account | Account **business** IG [V] | — | Gratis; controllo ogni ora [V] | 1 h (Free), 15 min (Starter) [V] | Sì (azione Webhooks) [NV] | Non per terzi |
| **Windsor.ai** Instagram Public | Business Discovery (dati pubblici di terzi) | Account nostro collegato [V] | Il connettore dichiara followers, following, post count, bio [V snippet]; caption non confermato [NV] | 1 fonte, 1 account, 30 giorni di storico, senza carta [V] | Refresh giornaliero/manuale [NV] | Sì, via connettore AI/Sheets [V] | Funziona, limiti stretti |
| **Dataslayer** Instagram Public | Dati pubblici (dichiarato) | Account nostro [NV] | Non verificato [NV] | Free permanente, ma connettore Instagram **Public** nel Free **non confermato** (si legge "Free tier con funzionalità base") [NV] | Refresh 1 al giorno (piano free, per altri connettori) [V snippet] | No [NV] | **Non verificato**: la pagina non dice se il connettore pubblico è incluso |

## Dettagli

### Business Discovery (la base di tutto)
- Chiamata: GET `/<IG_USER_ID>?fields=business_discovery.username(<USERNAME>)`, dove IG_USER_ID è **il nostro** account professionale [V snippet].
- Visibili: solo account Business o Creator **pubblici**. Account personali, privati o con limite d'età non restituiscono dati [V snippet].
- Campi media: `caption`, `permalink`, `timestamp` sono presenti nella documentazione di nodi e fornitori [V snippet]. `media_url` può mancare: Meta lo omette per video con audio con copyright (libreria audio) o video segnalati, e dal changelog del 30 luglio 2026 anche in altri casi [V snippet changelog]. Trattarlo come opzionale e usare `permalink` come riserva [V].
- Il proprietario può nascondere le metriche: in quel caso mancano [V snippet].
- Non c'è un webhook Meta per "nuovi post" di terzi: serve polling, con confronto dell'ultimo ID visto [V snippet GitHub discussion].

### Make
- Il modulo "Watch public user posts" è un trigger su nuovi post di un utente pubblico. Nelle guide di terze parti: legge solo post pubblici [V snippet].
- Piano Free: intervallo minimo di 15 minuti; 1.000 operazioni/mese nel modello vecchio, crediti nel nuovo [NV, fonti discordanti].
- Limite: "Insights" non disponibili sotto 100 follower [V snippet] (non riguarda il trigger).
- Segnalazione community: trigger impostato su account Business che non crea post dal contenuto del profilo osservato [V snippet, senza soluzione].

### Zapier
- Trigger: "New Media Posted in my Account" (polling), "New Tagged Media" (quando il proprio account è taggato) [V snippet].
- Piano Free: 100 task/mese; i trigger a polling non consumano task; Zap solo a un passo [V snippet].
- Nessun trigger per account di terzi [V snippet].

### Pipedream, Activepieces, IFTTT, n8n
- Pipedream: non trovata un'azione Business Discovery nativa; il Social Fetch "List Profile Posts" lista post/reel di un profilo, non chiaro il metodo [V snippet]. Piano Free: fonti discordanti (100 crediti/mese, 300, o 100/giorno) [NV].
- Activepieces: Instagram for Business è legato al proprio account, con approvazione Meta [V snippet].
- IFTTT: serve account business; il trigger è polling ogni ora nel Free [V].
- n8n: il Facebook Trigger è webhook sul proprio account; per terzi serve Schedule + HTTP Request [V snippet].

### Dataslayer Free
- Piano Free permanente: dopo il trial, 1 connettore, 1 utente, 1 account, refresh manuale [V snippet, già in 25].
- Non confermato che il connettore **Instagram Public** sia nel piano Free [NV]. Le pagine trovate sono su "Instagram Public Data" ma il dettaglio prezzi non si apre.

## Novità e tendenze
- Meta restringe il dato pubblico: omissione di `media_url` (changelog 30 luglio 2026) [V snippet].
- Tutti i fornitori spingono verso connettori AI (MCP, Claude): il collegamento resta sempre al nostro account professionale [V snippet].

## Cosa consiglio
1. **Make Free con "Watch public user posts"**: il solo modulo gratuito che legge post di terzi. Test su 1-2 creator Business/Creator pubblici, verificare che `caption` e `permalink` arrivino nell'output. Richiede un account IG Business/Creator **dedicato** collegato a Make. Costo 0 €, con limite di 15 minuti. [NV] su campi e limiti attuali.
2. **Windsor.ai Free** resta il test più semplice per i dati pubblici (già in `25`). Da fare dopo, se Make non regge.
3. **Dataslayer Free**: da provare solo dopo aver aperto la pagina prezzi e confermato che il connettore Public è nel Free. Ora non lo consiglio.
4. **n8n** con Business Discovery in HTTP Request: fattibile se vogliamo tenere il controllo, ma richiede un'app Facebook e codice. Da valutare se Make non basta.
5. **Zapier, Activepieces, IFTTT** non servono per il caso "post di terzi": coprono solo il nostro account.
6. **Pipedream**: da verificare solo se preferiamo un workflow a codice; piano Free non chiaro.
7. Per tutti: il collegamento passa per un nostro account Business/Creator dedicato, mai quello principale. Prima di costruire, aprire la pagina Business Discovery e il changelog Meta (non raggiungibili da questa sessione: developers.facebook.com non risolve).

## Fonti
- Make, Instagram for Business (snippet): https://www.make.com/en/help/app/instagram-business ; https://apps.make.com/instagram-business.md
- Make, Watch Public User Media, community: https://community.make.com/t/ig-business-watch-public-user-media-and-create-a-comment/19512
- Make, pricing e intervallo minimo (snippet): https://make.com/en/help/general/pricing-parameters ; https://www.make.com/en/pricing
- Meta, Business Discovery: https://developers.facebook.com/docs/instagram-platform/instagram-api-with-facebook-login/business-discovery (snippet, non aperta)
- Meta, IG User Business Discovery: https://developers.facebook.com/docs/instagram-platform/instagram-graph-api/reference/ig-user/business_discovery (snippet)
- Meta, changelog: https://developers.facebook.com/documentation/instagram-platform/changelog (snippet)
- Zapier, Instagram for Business: https://zapier.com/apps/instagram-for-business/integrations ; https://help.zapier.com/hc/en-us/articles/8496101110541 (snippet)
- Zapier, task e piano Free: https://help.zapier.com/hc/en-us/articles/32337438839565 (snippet)
- n8n, Facebook Graph API: https://docs.n8n.io/integrations/builtin/app-nodes/n8n-nodes-base.facebookgraphapi (snippet)
- n8n, Facebook Trigger Instagram: https://docs.n8n.io/integrations/builtin/trigger-nodes/n8n-nodes-base.facebooktrigger/instagram.md (snippet)
- n8n community, polling: https://github.com/orgs/community/discussions/113223 ; https://community.n8n.io/t/auto-comment-on-new-instagrampost/63623
- Pipedream, Social Fetch List Profile Posts: https://pipedream.com/apps/social-fetch/actions/list-profile-posts (snippet)
- Pipedream, prezzi: https://pipedream.com/pricing ; https://pipedream.com/docs/pricing (snippet, fonti discordanti)
- Activepieces, Instagram for Business: https://www.activepieces.com/pieces/instagram-business (snippet)
- IFTTT, Instagram: https://ifttt.com/instagram ; https://ifttt.com/channels/instagram/triggers/74 (snippet)
- Windsor.ai, Instagram Public: https://windsor.ai/connectors/instagram-public/ ; https://windsor.ai/documentation/mcp/chatgpt-plugins/instagram-public/ (snippet)
- Dataslayer, Instagram Public Data: https://dataslayer.ai/connectors/instagram-public-data (snippet, pagina prezzi non aperta)
- Non raggiunti (host non risolti): developers.facebook.com (fetch), make.com (fetch), zapier.com (fetch), apps.make.com (solo snippet).
