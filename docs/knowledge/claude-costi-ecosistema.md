# Ecosistema Claude, costi AI, MCP – ricerca del 2026-12-03

## Prezzi Claude API ($/M token: input / output / lettura cache / Batch in–out)
- Opus 5.5: 4 / 20 / 0,20 / 2–10
- Sonnet 5.5: 2 / 10 / 0,10 / 1–5
- Haiku 5.5: 0,10 / 0,50 / 0,01 / 0,05–0,25 (fino a 100K token di prompt; oltre 0,50 / 2,50)
- Batch API −50%, si somma alla cache. Scrittura cache 1,25× (5 min) o 2× (1 h).
- Opus 5.5: effort predefinito `medium`; per spendere meno `effort: "low"`.
Fonte: https://platform.claude.com/docs/en/about-claude/pricing

## Abbonamento invece di API
- **Attività pianificate** su claude.ai/code (Pro, Max, Ultra, Team, Enterprise): consumano l'abbonamento, non l'API. Max 100 esecuzioni/ora, intervallo minimo 1 ora; avvio da orario, HTTP `/fire` o evento GitHub. Anteprima di ricerca.
- **Claude Code GitHub Action** con `CLAUDE_CODE_OAUTH_TOKEN` (`claude setup-token`): supportata ufficialmente sui piani a pagamento.
- **Termini**: il login dell'abbonamento è per l'uso normale di Claude Code e delle app Anthropic. **Il coach dentro l'app (Worker) deve usare la chiave API.**
- **Dal 2026-10-07 Max include 100 $/mese di crediti API (Ultra 200 $)**; Pro nessuno. I crediti vanno su un'organizzazione Console collegata e possono pagare le chiamate del Worker. https://support.claude.com/en/articles/17154008

## Modelli gratuiti/economici complementari
- Gemini free tier: URL YouTube pubblici, 8 h di video/giorno.
- Cloudflare Workers AI: 10.000 neuroni/giorno gratis, poi 0,011 $/1000.
- Cloudflare Vectorize free: 30M dimensioni interrogate/mese, 5M memorizzate.
- Cloudflare AI Search (ex AutoRAG): GA dal 2026-10-01; free ~500 pagine/giorno [non verificato].
- Groq free tier: limiti per modello [non verificato].

## MCP e repo utili (della community, da controllare prima dell'uso)
- Nutrizione: cyanheads/usda-mcp-server, FelipeAdachi/mcp-food-data-central (chiave USDA gratuita). Open Food Facts: meglio la REST API direttamente dal Worker.
- Spesa UK: jbeshir/supermarkets-uk-mcp (confronto prezzi 9 supermercati), abracadabra50/uk-grocery-cli, tesco-grocery-mcp, Basketeer (riusano la sessione del browser → rischio ToS).
- Apple Health: Health Auto Export (POST JSON automatico), neiltron/apple-health-mcp, HealthyApps/health-auto-export-mcp-server.
- YouTube: kimtaeyoon83/mcp-server-youtube-transcript, jkawamoto/mcp-youtube-transcript (scrapano da sé: solo da PC di casa).
- Instagram/TikTok: attori Apify via mcp.apify.com.
- Fitness: hevy-coach (storico Hevy).

## Esempi di coach con Claude
LessWrong "Claude Code as a Claude coach" (stato in un repo git); Momentum (Apple Health MCP); DEV jglitt (Apple Health → Claude Code). Tecniche comuni: stato in file/DB e non in chat, riassunti compatti, pianificazione settimanale, strumenti che scrivono nell'app.

## Memoria tra sessioni Claude Code
- CLAUDE.md < 200 righe; regole per percorso in `.claude/rules/`; procedure in `.claude/skills/` (caricate anche dalle attività pianificate).
- **La memoria automatica non passa tra sessioni cloud**: tutto ciò che conta va committato (questa cartella).

## Idee prioritarie (valore/costo)
1. Modello per compito: Haiku per parsing/calcoli, Sonnet per la chat, Opus solo per ricostruire il piano.
2. Prompt caching sul prefisso stabile (system prompt + profilo + piano).
3. Se l'utente ha Max: usare i 100 $/mese di crediti API per il Worker.
4. Lavori pesanti ricorrenti (revisione settimanale) come attività pianificate sull'abbonamento.
5. Batch API per ciò che non è urgente (es. distillazione contenuti creator).
6. Apple Health via Health Auto Export → Worker.
7. Workers AI + Vectorize per la ricerca nella base di conoscenza.
8. Gemini free per i video → solo testo a Claude.
9. Valori nutrizionali da CoFID/OFF/USDA, non dalla memoria del modello.
10. Skill nel repo per procedure ricorrenti.
