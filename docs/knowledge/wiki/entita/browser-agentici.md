---
tipo: entita
aggiornato: 2026-12-06
fonti: [raw/divisione-social/38-browser-agentici.md, raw/divisione-social/06-tutorial-casi.md, raw/divisione-social/10-verifica-incrociata.md, raw/divisione-social/16-cloudflare-browser-ai.md, raw/divisione-social/37-caccia-lacune.md, raw/divisione-social/42-flussi-lato-utente.md, raw/divisione-social/63-revisione-brief-v4.md, raw/divisione-social/64-verifica-brief-v5.md]
stato: da-verificare
---

# Browser agentici

## In breve
- Browser o estensioni con un'AI che apre pagine e legge testo al posto dell'utente. Esempi: Claude in Chrome, Comet, ChatGPT Atlas, Opera Neon, Copilot Actions su Edge, Browser Use (servizio cloud).
- Non ci sono prove documentate che leggano sottotitoli o video di reel e TikTok. Il dato è [NV].
- Non è la strada principale: per i reel si usano Apify, il PC di casa o un servizio di trascrizione.
- Rischi: lavorano nella sessione dell'utente, quindi toccano l'account. Su Instagram e TikTok l'automazione viene bloccata o sfidata.
- Se si prova, solo su un profilo dedicato, senza login dell'agente e senza password date all'AI.

## Dati chiave

| Dato | Valore | Fonte | [V]/[NV] | Data |
|---|---|---|---|---|
| Claude in Chrome, prezzo | Incluso nel piano Pro (circa 17 $/mese annuale, 20 $ mensile). Piano Max da 100 $ | [38](../fonti/38-browser-agentici.md) | [V] pricing claude.com | 2026-12-04 |
| Claude in Chrome, bug | instagram.com bloccato per gli strumenti MCP, poi segnato come risolto. Causa non spiegata | [38](../fonti/38-browser-agentici.md) | [V] | 2026-12-04 |
| Comet | Gratis su Windows e macOS con limiti. Funzioni avanzate fino a 200 $/mese | [38](../fonti/38-browser-agentici.md) | [V] snippet | 2026-12-04 |
| ChatGPT Atlas su Windows | Non disponibile: solo macOS al lancio, Windows "in sviluppo". Dopo marzo 2026 non verificato | [38](../fonti/38-browser-agentici.md) | [V] / [NV] dopo marzo | 2026-12-04 |
| Opera Neon | 19,90 $/mese per le funzioni agente | [38](../fonti/38-browser-agentici.md) | [V] prezzo di dicembre 2025, da ricontrollare | 2025-12 |
| Copilot Actions (Edge) | Gratis solo negli USA, con limiti | [38](../fonti/38-browser-agentici.md) | [V] 2025 | 2026-12-04 |
| Browser Use cloud | Piano "pay as you go" a 0 $/mese con sessioni gratuite | [38](../fonti/38-browser-agentici.md) | [NV] pagina non aperta | 2026-12-04 |
| Termini Meta sulla raccolta automatica | Vietano scraper e bot senza permesso scritto (in vigore dal 7 ottobre 2024) | [38](../fonti/38-browser-agentici.md) | [NV] fonte secondaria | 2026-12-04 |
| Caso Meta di giugno 2026 | Un bot di supporto Meta ha permesso di chiedere il reset della password di account altrui | [38](../fonti/38-browser-agentici.md) | [V] fatto; dettagli [NV] | 2026-06-01 |
| Instagram e automazioni | Instagram blocca headless e automazioni | [06](../fonti/06-tutorial-casi.md) | [NV] | 2026-12-04 |
| Browser Run di Cloudflare | Firma le richieste come bot. Piano gratuito: 10 minuti al giorno, 3 browser | [16](../fonti/16-cloudflare-browser-ai.md), [10](../fonti/10-verifica-incrociata.md) | [V] | 2026-12-04 |

## Per noi
- **Non come strada per i reel.** La ricerca consiglia uno script o un servizio di trascrizione (vedi [Trascrizione video](../concetti/trascrizione-video.md)). Il browser agentico è solo un ripiego.
- **Mai sulla sessione Instagram principale.** Niente estensioni Chrome o browser agentici nel profilo dove l'utente è loggato (regola della strategia v5 e di [37](../fonti/37-caccia-lacune.md)).
- **Se si fa il test** (non ancora fatto): Claude in Chrome, su un profilo dedicato senza login sull'account principale, con 5–10 reel pubblici. Misurare: se apre la pagina, se legge la didascalia, quanto tempo impiega. Il profilo dedicato richiede il consenso dell'utente (vedi [Profilo dedicato](../concetti/profilo-dedicato.md)).
- **Password:** non darla mai all'agente. Il login va fatto a mano dall'utente, poi la sessione resta isolata.
- **Atlas:** da evitare su Windows, non è disponibile. Comet è la scelta gratuita da provare se Claude in Chrome non basta.
- **Browser Use e Playwright:** solo per automazione ripetuta, con cloud e proxy. Costo e rischio più alti.
- Il divieto di automazione sull'account principale è già nelle regole di [CLAUDE.md](../../../../CLAUDE.md).

## Contraddizioni e dubbi
- **Dove sta il limite:** [06](../fonti/06-tutorial-casi.md) dice "non costruire un agente con browser per i reel", ma [38](../fonti/38-browser-agentici.md) lascia aperto il test con Claude in Chrome. Le due fonti non si contraddicono: una vieta la strada principale, l'altra propone un test.
- **Prezzi:** i piani cambiano spesso. Opera Neon è del dicembre 2025 e va ricontrollato. Atlas per Windows è [NV] dopo marzo 2026.
- **Termini di Meta:** il testo primario non è stato letto. Il divieto viene da fonte secondaria ([NV]).
- **Rischio ban:** nessun caso documentato di ban da browser agentico nel 2025–2026 ([38](../fonti/38-browser-agentici.md)). Non significa che il rischio sia zero.
- **Voce della strategia:** la strategia v5 (0-ter) dice di evitare estensioni o browser agentici sulla sessione principale. È coerente con le fonti, ma i brief precedenti ([63](../fonti/63-revisione-brief-v4.md), [64](../fonti/64-verifica-brief-v5.md)) non lo riportavano.

## Collegamenti
- Wiki: [Claude](claude.md), [Instagram](instagram.md), [TikTok](tiktok.md), [Apify](apify.md), [yt-dlp](yt-dlp.md), [Comando rapido iOS](comando-rapido-ios.md), [Profilo dedicato](../concetti/profilo-dedicato.md), [Trascrizione video](../concetti/trascrizione-video.md), [Termini e rischi legali](../concetti/termini-e-rischi-legali.md), [MCP server](mcp-server.md), [Strategia social](../analisi/strategia-social.md).
- Fonti wiki: [06](../fonti/06-tutorial-casi.md), [10](../fonti/10-verifica-incrociata.md), [16](../fonti/16-cloudflare-browser-ai.md), [37](../fonti/37-caccia-lacune.md), [38](../fonti/38-browser-agentici.md), [42](../fonti/42-flussi-lato-utente.md).
- Raw: [38](../../raw/divisione-social/38-browser-agentici.md), [06](../../raw/divisione-social/06-tutorial-casi.md), [37](../../raw/divisione-social/37-caccia-lacune.md).
