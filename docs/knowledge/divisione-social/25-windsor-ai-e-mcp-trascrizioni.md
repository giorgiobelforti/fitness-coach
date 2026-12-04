# Windsor.ai e MCP di trascrizione (youtube-transcript-mcp e simili) – 2026-12-04

Scritto dal capo divisione su domanda dell'utente. Le prime ondate **non** avevano coperto Windsor.ai: lacuna corretta qui. Fonti: snippet di ricerca e pagine di Windsor.ai (marketing e documentazione). Pagine non aperte direttamente: [NV] dove indicato.

## Sintesi
1. **Windsor.ai** è una piattaforma di integrazione dati per il marketing. Collega oltre 300 fonti (Meta, Google Ads, TikTok, YouTube…) a fogli, database, BI e, dal 2026, ai modelli AI tramite **MCP** (`mcp.windsor.ai`). C'è un connettore ufficiale nella directory di Claude: "Windsor.ai for Social Media".
2. Il connettore che ci interessa è **"Instagram Public"**. L'utente collega un proprio account Instagram **Business o Creator**, aggiunge gli username da seguire, e Windsor legge i loro profili pubblici con la **Business Discovery** di Meta, usando la *sua* app, già approvata da Meta. **Noi non dobbiamo fare App Review né Business Verification.**
3. Dati restituiti: follower, numero di post, bio e, per ogni post, **didascalia**, like e commenti. **Niente video, niente visualizzazioni o copertura, niente trascrizioni.** Funziona solo su account pubblici Business/Creator; gli account con limite d'età restano vuoti.
4. Prezzi (da pagine Windsor [NV]):
   - **Free per sempre**: 1 fonte dati, senza carta, storico di 30 giorni (i primi 30 giorni con più fonti);
   - a pagamento **da 19 $/mese** (fatturazione annuale) per 3 fonti e 75 account; 99 $/mese per 7 fonti.

   Il connettore MCP in Claude richiede un piano Claude a pagamento.
5. **Per noi**: è una scorciatoia lecita per avere **le didascalie** dei reel dei creator (spesso contengono il protocollo) senza scraping e senza la nostra App Review. Non sostituisce Apify per i video.

## Dettagli

| Voce | Valore | Stato |
|---|---|---|
| Cos'è | Piattaforma ETL/integrazione dati per il marketing; MCP per Claude, ChatGPT, Gemini, Cursor | [V] (repo GitHub `windsor-ai/windsor_mcp`, directory Claude) |
| Connettore Claude | "Windsor.ai for Social Media": analisi e **pubblicazione** di contenuti organici su Instagram, Facebook, TikTok, YouTube, LinkedIn, Google Business Profile (strumento `execute_action`) | [V] directory Claude |
| Instagram Public | Account Business/Creator di terzi tramite Business Discovery; serve un proprio account professionale collegato | [V] documentazione Windsor |
| Campi | follower, n. post, bio; per post: didascalia, like, commenti, data | [V] doc Windsor; elenco completo [NV] |
| Video / view / trascrizioni | No | [V] |
| TikTok | Il connettore TikTok di Windsor riguarda **i propri** account e le inserzioni; un "TikTok Public" per i creator di terzi non risulta | [NV] |
| Free | 1 fonte, 30 giorni di storico, senza carta | [NV] pagina prezzi non aperta |
| A pagamento | 19 $/mese (3 fonti, 75 account), 99 $/mese (7 fonti) | [NV] |
| API per il Worker | Windsor espone i dati anche via URL/API con chiave (per Sheets e BI). Se il piano Free la include, il Worker potrebbe leggere le didascalie senza Claude | [NV]: da verificare |
| Rischio | Basso: API ufficiale Meta, il profilo dedicato fa solo letture tramite Windsor | Stima |

## Come si userebbe nel nostro progetto
1. L'utente crea un **profilo Instagram Creator dedicato** (mai l'account principale) e lo collega a Windsor.ai (piano Free).
2. Aggiunge come account pubblici i creator solo-Instagram o di maggior valore (es. Adam Meakins).
3. Due possibilità:
   - **(a)** il Worker legge periodicamente le didascalie via API Windsor [NV disponibilità sul Free] e accoda su Apify **solo** i reel la cui didascalia indica un tutorial;
   - **(b)** solo in Claude, a mano, tramite il connettore MCP.
4. Limite: il piano Free conta come 1 fonte e quanti account si possono aggiungere è [NV]. 30 giorni di storico bastano per un controllo settimanale.

## MCP di trascrizione: "youtube-transcript-mcp" e simili
- **`hancengiz/youtube-transcript-mcp`** e **`kimtaeyoon83/mcp-server-youtube-transcript`** (già annotati in `../youtube.md`):
  - leggono i sottotitoli **di YouTube** da un PC (Claude Desktop, Claude Code);
  - dal cloud sono bloccati da YouTube;
  - **non** coprono Instagram né TikTok.
  - Per l'app non servono: il Worker manda già l'URL YouTube a Gemini, che legge audio e video. Utili solo a noi sviluppatori, in locale.
- **Alternative che coprono anche Instagram/TikTok:**

| MCP | Come funziona | Costo | Note |
|---|---|---|---|
| **TranscriptFetch MCP** | API ospitata | 50–100 crediti/mese gratis | Vedi `01` |
| **samson-art/transcriptor-mcp** | yt-dlp + Whisper (locale o API OpenAI) come riserva; YouTube, Instagram, TikTok, X, Facebook… | Gratis in locale | Gira sul **PC Windows di casa** (IP residenziale); stato e ultimo commit [NV] |
| **TranscriptMagic** | Servizio ospitato | 1 credito per chiamata | Solo video pubblici |
| **media-mcp** (woosal1337) | Cobalt + Whisper | Gratis | Self-hosted |
| **Apify `memo23/transcripts-mcp-server`** | Attore Apify | Consuma credito Apify | YouTube e TikTok [NV] |

## Cosa consiglio
1. **Windsor.ai Free + profilo Creator dedicato**: test di 1 settimana su 2–3 creator solo-Instagram. Se l'API è inclusa nel piano Free, il Worker la usa per filtrare **prima** di spendere crediti Apify. Costo 0 €.
2. **Non** sostituire Apify con Windsor: Windsor non dà i video.
3. **transcriptor-mcp sul PC Windows** come strumento di sviluppo e prova. Valutarlo per il Piano B al posto di uno script fatto in casa: yt-dlp + Whisper in un solo pacchetto.
4. youtube-transcript-mcp: **non serve all'app**; Gemini con URL YouTube copre già il caso.

## Fonti
- https://claude.com/connectors/windsor-ai-for-social-media
- https://github.com/windsor-ai/windsor_mcp
- https://mcp.windsor.ai/docs
- https://windsor.ai/connectors/instagram-public/
- https://windsor.ai/connect/instagram-public-to-claude-integration/
- https://windsor.ai/how-to-connect-instagram-public-data-to-claude/
- https://windsor.ai/documentation/mcp/chatgpt-plugins/instagram-public/
- https://windsor.ai/how-to-use-windsor-ai-for-social-media/
- https://windsor.ai/connect/instagram-mcp/
- https://mcpservers.org/servers/samson-art/transcriptor-mcp
- https://glama.ai/mcp/servers/TranscriptFetch/mcp-server
- https://mcp.so/server/transcriptmagic/TranscriptMagic
- https://github.com/woosal1337/media-mcp
- https://apify.com/memo23/transcripts-mcp-server
