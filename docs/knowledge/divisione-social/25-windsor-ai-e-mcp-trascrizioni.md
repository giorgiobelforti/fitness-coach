# Windsor.ai e MCP di trascrizione (youtube-transcript-mcp e simili) – 2026-12-04

Scritto dal capo divisione su domanda dell'utente. Le prime ondate **non** avevano coperto Windsor.ai: lacuna corretta qui. Fonti: snippet di ricerca e pagine di Windsor.ai (marketing e documentazione). Pagine non aperte direttamente: [NV] dove indicato.

## Sintesi
1. **Windsor.ai** è una piattaforma di integrazione dati per il marketing. Collega oltre 300 fonti (Meta, Google Ads, TikTok, YouTube…) a fogli, database, BI e, dal 2026, ai modelli AI tramite **MCP** (`mcp.windsor.ai`). C'è un connettore ufficiale nella directory di Claude: "Windsor.ai for Social Media".
2. Il connettore che ci interessa è **"Instagram Public"**. L'utente collega un proprio account Instagram **Business o Creator**, aggiunge gli username da seguire, e Windsor legge i loro profili pubblici con la **Business Discovery** di Meta, usando la *sua* app, già approvata da Meta. **Noi non dobbiamo fare App Review né Business Verification.**
3. Dati restituiti: follower, numero di post, bio e, per ogni post, **didascalia**, like e commenti. **Niente video, niente visualizzazioni o copertura, niente trascrizioni.** Funziona solo su account pubblici Business/Creator; gli account con limite d'età restano vuoti.
4. Prezzi (da pagine Windsor [NV]):
   - **Free per sempre**: 1 fonte dati, 1 utente, senza carta, storico di 30 giorni (trial iniziale di 30 giorni: fino a 10 fonti e 15 account; vedi ondata 4);
   - a pagamento **da 19 $/mese** (annuale; 23 $ mensile) per 3 fonti e 75 account; 99 $/mese per 7 fonti.

   Il connettore MCP in Claude richiede un piano Claude a pagamento.
5. **Per noi**: è una scorciatoia lecita per avere **le didascalie** dei reel dei creator (spesso contengono il protocollo) senza scraping e senza la nostra App Review. Non sostituisce Apify per i video.

## Dettagli

| Voce | Valore | Stato |
|---|---|---|
| Cos'è | Piattaforma ETL/integrazione dati per il marketing; MCP per Claude, ChatGPT, Gemini, Cursor | [V] (repo GitHub `windsor-ai/windsor_mcp`, directory Claude) |
| Connettore Claude | "Windsor.ai for Social Media": analisi e **pubblicazione** di contenuti organici su Instagram, Facebook, TikTok, YouTube, LinkedIn, Google Business Profile (strumento `execute_action`) | [V] directory Claude |
| Instagram Public | Account Business/Creator di terzi tramite Business Discovery; serve un proprio account professionale collegato | [V] documentazione Windsor |
| Campi | follower, following, n. post, bio, sito; per post: didascalia, like, commenti, tipo di media, data (da snippet) | [NV] pagina doc non aperta; `media_url`, thumbnail, permalink e views non confermati |
| Video / view / trascrizioni | No | [V] |
| TikTok | Connettori TikTok Ads e TikTok Organic: accesso con login del **proprio** account; nessun "TikTok Public" trovato | [V] snippet ondata 4 |
| Free | 1 fonte, 1 utente, 30 giorni di storico, senza carta | Concordante in più snippet; pagine Windsor non aperte; un blog dice 3 fonti (contraddizione) |
| A pagamento | 19 $/mese (3 fonti, 75 account), 99 $/mese (7 fonti) | [NV] |
| API per il Worker | Windsor espone i dati anche via URL/API con chiave (per Sheets e BI). Se il piano Free la include, il Worker potrebbe leggere le didascalie senza Claude | [NV]: da verificare |
| Rischio | Basso: API ufficiale Meta, il profilo dedicato fa solo letture tramite Windsor | Stima |

## Come si userebbe nel nostro progetto
1. L'utente crea un **profilo Instagram Creator dedicato** (mai l'account principale) e lo collega a Windsor.ai (piano Free).
2. Aggiunge come account pubblici i creator solo-Instagram o di maggior valore (es. Adam Meakins).
3. Due possibilità:
   - **(a)** il Worker legge periodicamente le didascalie via API Windsor [NV disponibilità sul Free] e accoda su Apify **solo** i reel la cui didascalia indica un tutorial;
   - **(b)** solo in Claude, a mano, tramite il connettore MCP.
4. Limite: il piano Free conta 1 fonte e 1 utente. Non è chiaro se un profilo di terzo aggiunto a Instagram Public conti come "account" o no [NV]. 30 giorni di storico bastano per un controllo settimanale.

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

## Approfondimento ondata 4 (2026-12-04)

**Metodo.** 9 ricerche web (budget condiviso) e nessuna pagina Windsor letta: `windsor.ai` non risolve dalla sessione (errore DNS su tutti i tentativi WebFetch). Tutto da snippet di ricerca, quindi [NV] dove non c'è una seconda fonte. Nessuna registrazione, nessuna credenziale.

| Punto | Esito | Stato |
|---|---|---|
| Free: fonti / utenti / storico | 1 fonte, 1 utente, 30 giorni, senza carta. Trial di 30 giorni: fino a 10 fonti e 15 account | Concordante in più snippet, pagina non aperta [NV]. Blog terzo: 3 fonti (scartato) |
| Free: scheduled sync e destination tasks | Doc Windsor (snippet): non inclusi. Un terzo: 5 destination tasks | Contraddittorio [NV] |
| Free: connettori | Tutti i 350+ connettori su ogni piano (snippet Windsor) | [NV] |
| Free: API / URL JSON con `api_key` | Non trovato sulla pagina Free | **Non verificato**: il ramo (a) del Worker resta aperto |
| Paid Basic | 19 $/mese annuale, 23 $ mensile; 3 fonti, 75 account | Snippet [NV] |
| Limiti di richieste Windsor | Non trovati. Il "100 chiamate / 60 s" è il limite del connettore Microsoft Power Platform, non di Windsor | [NV] |
| Instagram Public, campi | Follower, following, n. post, bio, sito; per post: didascalia, like, commenti, tipo di media, data | Snippet [NV]. Non confermati: `media_url`, thumbnail, permalink, views, reel |
| Instagram Public, frequenza | Non trovata | [NV] |
| Instagram Public, aggiunta username | Da onboarding: scelgo connettore, campi, intervallo date, anteprima. Il profilo collegato è un account IG Business o Creator | [NV] |
| TikTok Public / YouTube Public | Non trovati. TikTok Ads e TikTok Organic richiedono login del proprio account. YouTube: solo menzione tra le 350+ fonti | [V] per TikTok, [NV] per YouTube |
| Facebook Public | Non cercato | [NV] |
| Connettore Claude "Windsor.ai for Social Media" | Non aperto. Tutti i connettori cercati sono account propri: non risulta che leggano terzi | [NV] |
| MCP `mcp.windsor.ai` autenticazione | Un mirror: OAuth 2.0, niente API key. Altre fonti: account e API key. Contraddittorio | [NV] |
| Termini: licenza e dati | Licenza legata a cliente, fonte e destinazione. Responsabilità dell'utente sulla privacy dei servizi collegati. Dati Google trattati secondo la policy Google API Limited Use | [V] snippet |
| Termini: conservazione | Cache cancellata circa 3 settimane dopo l'ultimo uso; cancellazione dati personali su richiesta via email | [V] snippet |
| Termini: analisi AI di contenuti pubblici di terzi | Nessun testo trovato | [NV], da leggere nel testo completo |
| Recensioni G2 | ~4,4/5 (88 recensioni; un'altra istantanea 4,5 su 76). Lodano assistenza e import in BigQuery; lamentano funzioni mancanti | Istantanea, cambia spesso |
| Recensioni Trustpilot | TrustScore ~3,5/5. La pagina dice che l'azienda non ha invitato clienti | Istantanea |
| Recensioni SaaSWorthy | 1,6/5 su 14 voti: curva di apprendimento ripida, dati incoerenti | Campione piccolo |
| Capterra | Non trovata | - |

**Per noi.**
- Il piano Free regge un test, ma non è chiaro se conta come 1 fonte anche per più profili di terzi. Va provato con un solo profilo di prova prima di contare sui 12 creator.
- Non c'è prova che il Free dia accesso API. Senza, il Worker non può leggere le didascalie: resta solo l'uso manuale via Claude.
- Il costo resta 0 € solo se il Free basta. Il piano a pagamento è 19 $/mese.

**Correzioni in linea:** Sintesi punto 4 e tabella (Free, Campi, TikTok) e "Limite" nel paragrafo di uso. Il dato "Business Discovery di Meta" della Sintesi punto 2 non è stato riverificato in questa ondata: resta come nella ondata precedente.

**Fonti (snippet di ricerca, non aperte):**
- https://windsor.ai/documentation/mcp/chatgpt-plugins/instagram-public/
- https://windsor.ai/connectors/instagram-public/
- https://onboard.windsor.ai/app/instagram_public
- https://windsor.ai/documentation/reference/pricing/
- https://windsor.ai/pricing/data-sources-and-accounts/
- https://windsor.ai/documentation/how-to-start-for-free/
- https://blog.coupler.io/windsor-ai-pricing-overview/ (terzo)
- https://coefficient.io/windsor-ai-pricing (terzo)
- https://windsor.ai/connectors/tiktok-organic/
- https://windsor.ai/terms-of-service/
- https://windsor.ai/privacy-policy/
- https://windsor.ai/answers/
- https://www.g2.com/products/windsor-ai/reviews
- https://www.trustpilot.com/review/windsor.ai
- https://www.saasworthy.com/product/windsor-ai/reviews
- https://learn.microsoft.com/en-us/connectors/windsorai/ (limite connettore Microsoft, non Windsor)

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
