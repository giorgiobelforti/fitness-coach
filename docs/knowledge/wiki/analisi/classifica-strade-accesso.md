---
tipo: analisi
aggiornato: 2026-12-06
fonti: [raw/divisione-social/61-revisione-brief-v3.md, raw/divisione-social/63-revisione-brief-v4.md, raw/divisione-social/64-verifica-brief-v5.md, raw/divisione-social/65-piano-test-utente.md, raw/divisione-social/58-gemini-a-pagamento-guida.md, raw/divisione-social/45-apify-attori-confronto.md, raw/divisione-social/28-windows-piano-b.md, raw/divisione-social/46-pc-proxy-on-demand.md, raw/divisione-social/48-cloudflare-media-transformations.md, raw/divisione-social/55-profilo-dedicato-guida.md]
stato: attuale
---

# Classifica delle strade di accesso (stato al 2026-12-06)

Tabella viva di tutte le strade per leggere i contenuti dei trainer. Legenda dello **stato**:
- **adottata**: nel piano A o già in uso nel codice;
- **riserva**: si usa solo se la strada principale cade, o dopo un test;
- **esclusa**: non si fa. Il motivo è nella colonna "Perché".

Il costo è 0 € salvo dove indicato. Le cifre con [NV] sono da verificare. La decisione del 2026-12-06 (Gemini a pagamento) è già applicata.

## In breve
- Il piano A è **YouTube (Data API) + Gemini a pagamento** per i creator attivi, e **Apify Free** per Instagram e TikTok. Il tetto per run è già in codice (0,5 $).
- Riserve: Workers AI per trascrizione e filtri (provato dal vivo), PC Windows di casa (Piano B), crediti gratuiti di terze parti.
- Escluse: oEmbed, login, scraping diretto dal Worker, browser agentici sull'account principale, Gemini a costo zero per i contenuti.

## Strade adottate e riserve

| # | Strada | Costo | Affidabilità | Rischio | Volume | Fragilità | Stato | Perché |
|---|---|---|---|---|---|---|---|---|
| 1 | **YouTube Data API + Gemini a pagamento** (URL del video) per i creator attivi | Gemini ≈3,3 $/mese base, ≈7 $ peggiore [58]; log: ≈2–3 $/mese; cap 5 $ | Media: dal Worker arriva 400 "location" da alcuni data center | Basso-medio: con la fatturazione si è nei "Paid Services"; termini 2026 [NV] | Centinaia al mese; limite di 40 video/giorno nel Worker (`dailyCap`) | Bassa; il modello cambia (vedi proposte) | **adottata** | Decisione utente 2026-12-06: il free tier dà 20 richieste/giorno (429) e la clausola UE non lo copre. Resta da provare il 400 con la chiave a pagamento |
| 2 | **YouTube Data API** (canali e metadati, 11 creator su 13 attivi con canale) | 0 | Alta | Nessuno per noi; conservazione a 30 giorni [07] | Quota API | Bassa | **adottata** | Già nell'app. Il Worker deve aggiornare o cancellare titoli e descrizioni entro 30 giorni |
| 3 | **Apify Free**: reel Instagram (Instagram Reel Scraper) e TikTok (Clockworks) con video | 0 nel Free (5 $/mese, senza carta, non si accumulano). Reel ≈2,30 $/1000 [NV: altre fonti 1,00–2,70] | Media-alta | Nessuno per noi; il rischio tecnico è di Apify | ≈2.000 reel/mese al massimo teorico; ≈1.700 con tetto a 4 $ | Media: gli attori cambiano campi e prezzi | **adottata** | Canale video più solido senza login. Solo attori ufficiali `apify/*`. Clockworks è pay-per-event: costo da verificare alla prima run [63 n. 5, 64 D]. Tetto per run in codice: `maxTotalChargeUsd=0.5` |
| 4 | **Comando Rapido iOS** (invia solo il link) + Apify sul singolo post | ≈0,006 $/post [NV] (non 0,003: 63 n. 32) | Media, non testato su iPhone [63 n. 32] | Nessuno | Quanto l'utente condivide | Media-alta: "fragile" nel Piano B | **adottata** (da testare su iPhone) | Scelta iniziale del 2026-12-03. Affidabilità "alta" in tabella era un errore: la stima è media |
| 5 | **Bot Telegram** verso il Worker (`setWebhook`) | 0 | [NV] non testato | Basso | Quanto l'utente condivide | Media | **riserva** | Alternativa gratuita al Comando Rapido (42, 63 n. 32) |
| 6 | **Workers AI, Whisper large-v3-turbo** con l'mp4 diretto | 0 entro ≈214 min/giorno (46,6 neuroni/min, 46,6–46,8 misurati) | Alta: provato dal vivo, 12 e 31 MB OK [57, 63 n. 19] | Elaborazione in UE non dichiarata: solo contenuti pubblici, mai dati di salute [64 A, B] | Molto oltre il nostro uso | Bassa; modelli ritirati (gemma-3-12b dal 30/05/2026) | **riserva** | Trascrizione di sicurezza, e riserva quando Gemini dà 429. Nel Worker manca ancora il binding `AI` in `wrangler.toml` |
| 7 | **Workers AI, clef-flash e clef-omni** (filtro su didascalia e video) | 0 entro 10.000 neuroni/giorno | Alta sulla didascalia (3 casi su 3); sul video poche prove | Come sopra | Come sopra | Bassa | **riserva** | Filtro prima di Gemini, da validare su più casi |
| 8 | **Workers AI, Gemma 4 26B vision** (tecnica da un fotogramma) | ≈45 neuroni/immagine | Buona su prove singole, in italiano | Come sopra | Serve una sorgente di fotogrammi | Media | **riserva** | Serve Media Transformations, le miniature Apify o il PC |
| 9 | **Cloudflare Media Transformations** (frame, spritesheet, audio) | 5.000 operazioni/mese gratis; serve un dominio (≈10 €/anno [NV]) | Non provata: requisiti HEAD e `Content-Range` [48, 63 n. 13] | Basso | 5.000/mese | Media | **riserva** | Richiede una zona (dominio). Provare con una chiamata prima di contarlo |
| 10 | **Make Free** (modulo "Watch public user posts", didascalie via Business Discovery con l'app di Make) + profilo Creator dedicato e Pagina Facebook | 0 [1.000 crediti/mese, 15 min, 2 scenari, storico 7 giorni: NV, 55, 63 n. 12] | Media [NV campi reali] | Basso-medio: il profilo dedicato può essere bloccato [55; 63 n. 10]. Il login Make passa dal profilo amministratore della Pagina [63 n. 9] | 1.000 crediti/mese | Bassa; niente video | **riserva** | Preferita a Windsor per il webhook verso il Worker. Serve la decisione dell'utente sul profilo amministratore della Pagina (non il suo profilo personale principale). Test su 1 solo creator (Adam Meakins) |
| 11 | **Piano B: PC Windows di casa** (yt-dlp `--impersonate` + Utilità di pianificazione, pull verso il Worker) | 0 | Media: i target di impersonation su Windows non sono provati [NV] | Basso, se anonimo e a basso volume | ≤5 video per esecuzione, 2 volte a settimana [28] | Media-alta: target, PC spento, PowerShell 7 obbligatorio [63 n. 16] | **riserva** | Rete di sicurezza se Apify cade o cambia prezzo. Il PC deve essere acceso o riattivabile |
| 12 | **Sottotitoli nativi TikTok** (`subtitleInfos`) letti da yt-dlp dal PC | 0 | Media, non testata | Basso (anonimo, basso volume) | Misurare su 50 video | Media | **riserva** | Primo test gratuito proposto da 41 (63 n. 31). Da fare prima di pagare Clockworks per i sottotitoli |
| 13 | **Crediti di riserva** (ScrapeCreators 100 una tantum; Supadata 100/mese; TranscriptFetch 50–100/mese) | 0 | Media | Nessuno per noi | ≈250 operazioni | Media; fonti discordanti sui crediti | **riserva** | Un account per servizio, solo come margine |
| 14 | **ScrapeCreators a pagamento** (crediti senza scadenza) | ≈47 $ una tantum per 25.000 crediti [NV pacchetti; costi.md] | Media-alta | Nessuno per noi | Anni al nostro ritmo | Media | **riserva** | L'unica spesa che il rapporto consiglia, e solo se serve volume |
| 15 | **RSSHub `/tiktok/user` self-hosted** (Docker sul PC o hosting Node) | 0 sul PC | Incerta [NV test] | Basso da casa | Pochi profili | Alta | **riserva** | Da provare prima del Piano B, non ancora verificata |
| 16 | **Fonti testuali via RSS** (blog, Substack, podcast) | 0 | Media: feed da verificare; RP e Stronger by Science senza feed trovato; Menno probabile [NV] | Basso, con controllo TDM prima di ogni recupero | Pochi testi a settimana | Media | **riserva** | Lecite solo se non c'è riserva TDM [63 n. 24, 25]. Mai token di abbonamento. Vedi [opt-out TDM](../concetti/opt-out-tdm.md) |
| 17 | **Skool, community gratuite** (solo lettura personale, account dedicato) | 0 | Manuale | Alto se automatizzata: la policy vieta scraping [32] | Pochi post | Alta | **riserva** | Solo lettura a mano, dopo l'OK dell'utente e la lettura dei termini [33; 63 n. 33] |
| 18 | **Creative Center TikTok, Dailymotion** (fonti di riserva) | 0 | Dailymotion: API pubblica; TikTok: trend, senza login | Basso | Basso | Media | **riserva** | Candidati puliti se un creator ripubblica (63 n. 34; 52–53) |

## Strade escluse

| # | Strada | Costo | Stato | Perché |
|---|---|---|---|---|
| E1 | **Gemini free tier** per i contenuti | 0 | **esclusa** | 20 richieste/giorno (429). Clausola "solo Paid Services" per SEE/UK. Dati usati per migliorare il prodotto e letti da revisori [strategia §0.1; log 2026-12-06] |
| E2 | Lettura degli screenshot della didascalia con Gemini (dossier 42) | 0 | **esclusa** | Solo con Workers AI o Gemini a pagamento [63 n. 2] |
| E3 | **Windsor.ai Free** ("Instagram Public") | 0 (1 fonte, 30 giorni di storico). Basic 19 $/mese per 75 account [25] | **esclusa per ora** | API nel piano Free non verificata: senza API il Worker non legge nulla. Il connettore Claude richiede un piano a pagamento [25; 63 n. 11; 64]. Uso manuale solo come test |
| E4 | **Business Discovery con app Meta propria** | 0, ma settimane di App Review e Business Verification | **esclusa per ora** | Strada lunga, guadagno piccolo. Dal 30/07/2026 `media_url` è omesso per i video di terzi. Limite 1.000 query/utente/ora [61, strategia §1.4] |
| E5 | **oEmbed** (anche per Facebook e Threads) | 0 | **esclusa** | Termini Meta: i metadati solo per la visualizzazione front-end. Dal 3/11/2025 non restituisce autore né miniatura [strategia §1.2; 63 n. 30] |
| E6 | Login, instagrapi, account multipli | 0 | **esclusa** | Rischio di blocco e contrattuale; moltiplicare i crediti con più account non è lecito [07; strategia §2] |
| E7 | Viewer e mirror Instagram, Bibliogram (chiuso), RSSHub Instagram | 0 | **esclusa** | Instabili o chiusi; RSSHub Instagram richiede il cookie di un account [strategia §1.9] |
| E8 | **Cloudflare Browser Run** | Free: 10 min/giorno, 3 browser | **esclusa** | Firma le richieste come bot (Web Bot Auth) [16] |
| E9 | **Cloudflare Containers** | solo Workers Paid, 5 $/mese | **esclusa** | Costo fisso non necessario [16] |
| E10 | **GitHub Actions** (IP datacenter o runner self-hosted su repo pubblico) | 0 | **esclusa** | IP bloccati; runner su repo pubblico pericoloso [17; strategia §1.9] |
| E11 | Browser agentici e estensioni Chrome sulla sessione Instagram/TikTok principale | variabile | **esclusa per ora** | Account principale vietato da CLAUDE.md. Non provati: se mai, solo su profilo dedicato con login a mano [37; 38; 63 n. 7, 29] |
| E12 | Facebook Reels e Threads (API) | 0 | **esclusa** | Servono App Review o PPCA [strategia §0.9] |
| E13 | Rumble, Snapchat, Pinterest, Lemon8 | 0 | **esclusa** | Nessun canale ufficiale per i creator o automazione vietata [strategia §0.9] |
| E14 | AI native delle piattaforme (Meta AI, TikTok) | 0 | **esclusa** | Nessuna API. Automatizzare l'app viola i termini [39; 63 n. 35] |
| E15 | Archivi pubblici (Common Crawl, Wayback) | 0 | **esclusa** | Copertura non verificata, poco utili per contenuti recenti [51] |
| E16 | Bing Search API | — | **esclusa** | Chiusa [strategia §0.9] |
| E17 | tikwm.com | 0 | **esclusa per ora** | Termini e limiti non letti; host fuori rete [strategia §2 riga 10] |
| E18 | Clockworks per il solo download dei video in riserva | variabile | **esclusa per ora** | Costo non verificato: il dossier 45 dà 0,90–3,00 $ per 300 video [63 n. 1; 64] |
| E19 | lurkapi e mu0i (attori della community) sul piano Free | — | **esclusa per ora** | Probabilmente non utilizzabili su Free (demo/rental). Test prima di contarli [63 n. 5; 64] |

## Contraddizioni e dubbi
- **Prezzo del reel Instagram**: 2,30 $/1000 (snippet) contro 1,00–2,70 $ in altre fonti. La pagina prezzi non è stata letta. Ricalcolare con il prezzo reale alla prima run [63 n. 6].
- **Flash-Lite**: quattro cifre diverse nel brief (1,6–3; ≈2–3; 1,6–3,3; ≈3,3 $). Il dossier 58 dà ≈3,3 $ base e ≈7 $ peggiore [64 C].
- **Costo TikTok**: il brief dice ≈0,3–0,6 $; il dossier 45 dà 0,90–3,00 $ per 300 video [63 n. 1; 64].
- **Make**: 1.000 crediti e 15 minuti sono [NV] nel dossier 55 ma "confermati" nel brief v4 [64 n. 4].
- **Windsor Free**: l'API non è verificata. Senza API, la strada non funziona.
- **Comando Rapido**: "alta" in tabella, "fragile" nel Piano B [64 F]. Qui è "adottata, da testare su iPhone".
- **Facebook**: la Pagina richiede un profilo amministratore. Il dossier 55 suggerisce quello personale: contraddice CLAUDE.md. Va deciso dall'utente.

## Collegamenti
- Pagine wiki: [strategia social](strategia-social.md), [proposte per l'app](proposte-app.md), [piano test utente](piano-test-utente.md), [costi](../costi.md), [creator](../creator.md), [roadmap](../roadmap.md)
- Concetti: [opt-out TDM](../concetti/opt-out-tdm.md), [termini e rischi legali](../concetti/termini-e-rischi-legali.md), [via del consenso](../concetti/via-del-consenso.md), [profilo dedicato](../concetti/profilo-dedicato.md), [blocco IP datacenter](../concetti/blocco-ip-datacenter.md)
- Entità: [Gemini](../entita/gemini.md), [Apify](../entita/apify.md), [Workers AI](../entita/workers-ai.md), [Make](../entita/make.md), [Windsor.ai](../entita/windsor-ai.md), [YouTube](../entita/youtube.md), [Instagram](../entita/instagram.md), [TikTok](../entita/tiktok.md), [PC Windows](../entita/pc-windows.md), [comando rapido iOS](../entita/comando-rapido-ios.md)
- Fonti wiki: [61](../fonti/61-revisione-brief-v3.md), [63](../fonti/63-revisione-brief-v4.md), [64](../fonti/64-verifica-brief-v5.md), [65](../fonti/65-piano-test-utente.md), [58](../fonti/58-gemini-a-pagamento-guida.md), [45](../fonti/45-apify-attori-confronto.md), [28](../fonti/28-windows-piano-b.md), [55](../fonti/55-profilo-dedicato-guida.md)

## Altre strade esaminate e scartate
Archivi pubblici ([51](../fonti/51-archivi-pubblici.md)), altre piattaforme video ([52](../fonti/52-altre-piattaforme-video.md)), Rumble e Dailymotion ([53](../fonti/53-rumble-dailymotion.md)).
