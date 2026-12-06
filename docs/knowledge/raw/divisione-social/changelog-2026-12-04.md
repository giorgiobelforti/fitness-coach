# Changelog della Divisione Social

Voci più recenti in alto. Il controllo settimanale automatico (lunedì 03:17, ora italiana) aggiunge qui le novità.

## 2026-12-04 (fine giornata, ondate 10–12) – Brief v5
- **Ondata 10:**
  - Workers AI: termini e limiti (niente addestramento sui dati, 100 MB per richiesta, reset alle 00:00 UTC);
  - guida a Gemini a pagamento (≈3,3 $/mese per 300 reel + 100 video YouTube);
  - griglia di qualità dei consigli;
  - podcast italiani;
  - watchlist estesa (`60`).
- **Ondata 11:**
  - revisione indipendente del brief v3 (`61`);
  - via del consenso (`62`);
  - terzo passaggio su prezzi e termini (`10`, `07`): Make Free 1.000 crediti e 15 min [alta]; ScrapeCreators 100 una tantum; TranscriptFetch 100/mese; clausola Gemini SEE "solo Paid Services" nella versione del 17/10/2025.
- **Ondata 12:** seconda revisione (`63`); note v4 nei dossier superati; indice completo.
- **Prove dal vivo:**
  - Whisper su mp4 da 12 MB e 31 MB (60 s): OK, 46,7 neuroni/min;
  - MeloTTS deprecato dal 2026-11-20 (errore 5028).
- **Brief v4 e v5:** correzioni dalle due revisioni (costi TikTok, Gemini UE, Pagina Facebook, attori della community, Workers AI in UE).

## 2026-12-04 (sera, ondate 4–9) – Brief v3
- **Nuovi dossier `25`–`56`:**
  - Windsor e alternative, Make "Watch public user posts";
  - Windows, coach YouTube, Skool;
  - podcast, newsletter, siti ufficiali, export GDPR;
  - browser agentici, AI native, Facebook/Threads, Rumble, archivi;
  - Workers AI video, Media Transformations, profilo dedicato.
- **Allerta:** i termini Gemini (copia 2025) dicono "solo Paid Services" per gli utenti in SEE/CH/UK, e sul free tier i dati vengono usati da Google. Testo 2026 [NV].
- **Prove dal vivo su Workers AI:**
  - Gemma 4 26B vision valuta lo squat da un fotogramma (45 neuroni);
  - clef-flash classifica le didascalie (3 su 3 giuste, 0,4 s);
  - clef-omni classifica un video mp4 usando l'audio (2.400 token).
- **Apify Free:** gli attori di terze parti a pagamento girano solo in demo. Campo dei sottotitoli TikTok di Clockworks: `videoMeta.subtitleLinks`.
- **Cloudflare Media Transformations:** frame/spritesheet/audio, 5.000 operazioni gratis al mese, richiede una zona [V].
- **YouTube API:** dati da aggiornare o cancellare entro 30 giorni. Skool: scraping vietato, nessuna API pubblica.
- **yt-dlp.exe x64:** include curl_cffi [V README].
- **Bing Search API:** ritirata l'11/08/2025.

## 2026-12-04 (notte) – Correzioni su richiesta dell'utente
- L'utente ha un **PC Windows**, non un Mac. Il Piano B del brief è riscritto per Windows: yt-dlp, Utilità di pianificazione, PowerShell `Invoke-RestMethod`.
- **Lacuna colmata: Windsor.ai** (dossier `25`). Il connettore "Instagram Public" usa Business Discovery con l'app già approvata di Windsor: con un profilo Creator dedicato dà le didascalie dei creator senza la nostra App Review. Free con 1 fonte e 30 giorni [NV]. Niente video.
- **MCP di trascrizione:** youtube-transcript-mcp è solo YouTube e non serve all'app. transcriptor-mcp (yt-dlp + Whisper) è un candidato per il PC Windows.

## 2026-12-04 (sera) – Brief v2, ondate 2-bis e 3-bis
- **12 nuovi incarichi Haiku:** crosspost YouTube, creator solo-IG, nuovi creator internazionali e italiani, [NV] su prezzi, Meta, Gemini/Cloudflare, open source/TikTok, legale, Mac/iPhone/Actions, RSSHub/viewer.
- **Prova pratica su Workers AI** [V]:
  - Whisper large-v3-turbo costa 46,6 neuroni/min (0,000513 $/min);
  - **accetta l'mp4 diretto**;
  - restituisce un VTT parola per parola in circa 4 s.
- **Workers AI:** il TTS `melotts` è deprecato dal 2026-11-20.
- **Meta:**
  - i termini oEmbed vietano usi diversi dalla visualizzazione front-end, analitiche comprese, quindi **niente oEmbed nella pipeline**;
  - TikTok oEmbed dei video non dà `title`/`author`;
  - Business Discovery su account di terzi richiede Advanced Access, App Review e Business Verification.
- **Apify Free:** 5 $/mese, a credito esaurito l'account si blocca, quindi non ci sono addebiti a sorpresa. ScrapeCreators: crediti una tantum che non scadono.
- **yt-dlp #17604:** `chrome-150` bloccato su TikTok, `chrome-146:macos-26` funziona.
- **RSSHub:** `/tiktok/user` senza cookie; `/instagram/user` richiede `INSTAGRAM_COOKIE`.
- **Cloudflare:** Browser Run Free dà 10 min/giorno, 3 browser, 1 richiesta REST ogni 10 s. Containers solo su Workers Paid.
- **Creator:** 13 su 15 hanno già YouTube nell'app. Aggiungere il canale di Rehab Science. Candidati: Reinold, Ginader, Contreras, Willsey.
- **Crosspost reel↔Shorts:** non misurabile da qui (YouTube fuori rete). Proposta: lo misura il Worker.
- **Legale:** clausola TikTok sull'estrazione automatica (copia terza 2026). AI Act art. 53 riguarda i fornitori GPAI.
- **Permessi negati e host bloccati:** documentati in `09-permessi-e-limiti.md`.

## 2026-12-04 (pomeriggio) – Ondate 2 e 3
- **Ondata 2**: verificati i dossier 01–08 (sezione "Verifica ondata 2" in fondo a ciascuno) e fatta una verifica incrociata indipendente (`10`).
- **Ondata 3**: 10 nuovi dossier (`11`–`20`) sull'accesso gratuito.
- **Brief** `00-brief-capo-divisione.md`. Strategia: YouTube prima, Apify Free solo per i contenuti esclusivi, Mac di casa come piano B, crediti gratuiti come piano C.
- **Correzioni e novità:**
  - Instagram oEmbed è senza token dal 2026-06-15 (1.000 richieste/ora); `author_name` e `thumbnail_url` sono stati rimossi dal 2025-11-03.
  - Business Discovery: limite Discovery 1.000 query/utente/ora (non 200); `media_url` omesso per i video di terzi; `view_count` ampliato ad aprile 2026.
  - Apify Instagram Reel Scraper: 2,30 $/1000 confermato. Clockworks TikTok è pay-per-event.
  - ScrapeCreators: 100 crediti gratis, 47 $ = 25.000 crediti senza scadenza. Supadata: 100 crediti/mese. SociaVault: 50 crediti gratis, una tantum.
  - Workers AI Whisper: 46,63 neuroni/min, ≈214 min/giorno gratis; limite di 720 richieste/min.
  - Cloudflare Browser Run firma le richieste con Web Bot Auth: sconsigliato per IG/TikTok. Containers solo su Workers Paid.
  - Smithery: proxy chiuso il 2026-10-31. Apify MCP è nel registro ufficiale (v0.23.3, 2026-12-03).
  - Release: yt-dlp 2026.11.23; instaloader 4.16.1 (29/11); TikTok-Api v7.3.6 (28/11, attivo); TranscriptFetch MCP v0.3.0 (ottobre).
  - yt-dlp #17604 (TikTok) ancora aperta: problemi con il target di impersonation chrome-150.
  - Legale: l'art. 70-ter non ha opt-out, il 70-quater sì; art. 70-septies (L. 132/2025) per l'IA.
  - RSSHub Instagram richiede login; Bibliogram è chiuso; i viewer anonimi sono instabili.
- **Limiti della sessione:** budget di ricerche web esaurito; prove dal vivo e Worker di prova negati dai permessi. Restano da fare i test della sezione 8 del brief.

## 2026-12-04
- Divisione creata. Prima ricognizione completa con 8 ricercatori Haiku.
