# Rumble e Dailymotion come fonte gratuita dei video dei coach

Data: **2026-12-04**. Tema assegnato: Rumble (con Dailymotion come confronto). Legenda: [V] = verificato con fonte primaria o codice; [NV] = non verificato.

> **Limite di questa ricerca.** La rete della sessione non risolve `rumble.com`, `player.rumble.com` e `developers.dailymotion.com`. Le informazioni su Rumble vengono da ricerche web e da riassunti di terzi, non dalle pagine ufficiali. Il codice yt-dlp è stato letto direttamente da GitHub. Budget di ricerca: 10 WebSearch e 5 WebFetch (3 riusciti, 3 bloccati dalla rete).

---

## Sintesi

1. **Rumble non è una scorciatoia per Squat University.** Il canale ufficiale di Squat University è su YouTube, con circa 6,9 milioni di iscritti [V, fonte di terzi]. Non ho trovato alcun canale Rumble ufficiale suo [NV].
2. **Il codice yt-dlp sa già leggere Rumble** (video, mp4/HLS, sottotitoli, lista di canale) con chiamate JSON semplici e senza impersonation nel codice [V codice].
3. **Usare l'estrattore su contenuti altrui è vietato dai termini Rumble** senza permesso scritto [V, riassunto di terzi; testo ufficiale non letto].
4. **L'unica via lecita e stabile è l'API Rumble Platform**, la cui chiave si chiede a un contatto Rumble [V, documentazione ufficiale citata da ricerca].
5. **Dailymotion ha un'API documentata** e un estrattore yt-dlp completo, ma i creator fitness evidence-based che la usano ufficialmente sono pochi e non verificati [NV].

---

## Strumenti e fonti

| Strumento / fonte | Cosa fa | Costo | Stato | Rilevanza per noi |
|---|---|---|---|---|
| yt-dlp `RumbleEmbedIE` / `RumbleIE` / `RumbleChannelIE` | Estrae mp4/HLS, sottotitoli e lista video da Rumble | 0 € | Funzionante nel codice letto [V codice]; test dal vivo non fatti [NV] | Tecnicamente possibile; **termini da rispettare** |
| `rumble.com/embedJS/u3/?request=video&ver=2&v=<id>` | JSON con `ua` (mp4), `cc` (sottotitoli), titolo, durata | 0 € | Endpoint usato da yt-dlp [V codice] | Uso non autorizzato, vedi sezione Termini |
| Rumble Platform API (`_p=<chiave>`) | Media.Item, partner e altri metodi | Gratis? [NV] | Chiave da ottenere **da un contatto Rumble** [V doc citata] | Strada lecita; costi e condizioni [NV] |
| `wn0.rumble.com/api/Media/oembed.json?url=` | oEmbed di un singolo video | 0 € | Non documentato da Rumble [NV] | Solo metadati di un video, nessuna lista |
| ScrapeCreators, Apify (attori Rumble) | Lista canale, ricerca, video | Crediti a pagamento o piano free [NV] | Terzi, non ufficiali [V] | Come per Apify su IG/TikTok: scraping di terzi, stessa questione legale |
| yt-dlp `DailymotionUserIE` | Lista video di un utente via GraphQL, 100 per pagina | 0 € | Funzionante nel codice letto [V codice] | Più aperta di Rumble, ma stessa questione di termini |
| Dailymotion Platform API (`api.dailymotion.com/videos?owners=…&fields=…`) | Lista video di un canale, con limite di 1.000 risultati per richiesta | 0 € | Documentata (snippet di ricerca) [V parziale]; limiti di frequenza non trovati [NV] | Alternativa ufficiale per chi ha un canale, da verificare |

---

## Dettagli

### 1. Creator e canali Rumble (con link)

- **Squat University:** il canale ufficiale è su YouTube [V, via riassunto e statistiche di terzi]. I video Rumble che compaiono nelle ricerche (es. "Stop Doing Squats Like This", "Squat Secrets…", "Asian Squat Tutorial") **non sono verificati come pubblicati da Squat University** [NV]. Il link al canale del trainer su BarBend non include Rumble [V].
  - Pagine Rumble trovate, **da non usare senza verifica** del proprietario: `rumble.com/v3lywox-stop-doing-squats-like-this-save-your-joints.html`, `rumble.com/v6t8xh3-squat-secrets-fix-mobility-depth-and-common-mistakes-start-here-part-1.html`, `rumble.com/v11cjdq-asian-squat-tutorial-ankle-mobility.html`.
- **Greg Nuckols (Stronger by Science / Big Lift):** il nostro dossier 23 indicava un handle Rumble ("Live Big Lift Big"). La ricerca **non lo ha confermato** [NV]. Va controllato a mano.
- **Dailymotion, Mobile Physio:** canale che si presenta come esercizi di fisioterapia a domicilio, `dailymotion.com/mobilephysio` [NV: titolo, autorevolezza e proprietà non verificati].
- **Hit and Fit (Dailymotion):** canale di salute generale con medici, nutrizionisti e trainer; non verificato [NV].
- **Altri nomi emersi (solo indicativi, nessun canale Rumble confermato) [NV]:** John Rusin DPT, Zac Cupples PT, Scott Iardella MPT, Charlie Dickson, Jordan Feigenbaum (Barbell Medicine, che è dottore e non fisioterapista).

**Conclusione per il punto 1:** non ho trovato un solo creator evidence-based che abbia un canale Rumble **ufficiale e verificato** con i video del suo lavoro principale.

### 2. Come si ottiene la lista e l'mp4 (codice yt-dlp, letto da GitHub) [V codice]

- **Video singolo** (`RumbleEmbedIE`): non si legge l'HTML. Si chiama `https://rumble.com/embedJS/u3/` con `request=video`, `ver=2`, `v=<id>`.
  - Risposta JSON: `ua` è un dizionario per tipo di formato (lista o dizionario per altezza), ogni voce ha `url` e `meta` (`h`, `w`, `bitrate`, `size`).
  - Le voci `tar` si scartano. Le voci `hls` diventano formati m3u8 con `ext='mp4'`.
  - Sottotitoli: `cc`, con `path` (URL) e `language`.
  - Metadati: `title`, `author`, `duration`, `pubDate`, `t`/`i` (miniature), `live`.
- **Pagina video** (`RumbleIE`): scarica la pagina e richiama l'estrattore embed. Ricava anche visualizzazioni, like e descrizione.
- **Lista di un canale** (`RumbleChannelIE`): gestisce gli URL `rumble.com/c/<nome>` e `rumble.com/user/<nome>`. Scorre `?page=N` e si ferma al primo 404. Raccoglie i link `videostream__link`.
- **Impersonation:** il codice letto **non richiede impersonation** [V codice]. Un attore Apify dice che Rumble risponde 403 alle richieste semplici e che serve impersonation [NV, fonte secondaria].
- **Nota storica:** la PR #8040 (settembre 2023) ha cambiato l'estrazione degli embed [V, snippet di ricerca].

### 3. Blocco IP di datacenter o Cloudflare? [NV]

- Non ho trovato fonti specifiche su Rumble che blocchino IP di datacenter o mettano una sfida Cloudflare. Le fonti generali dicono che gli IP cloud spesso ricevono 403 e che l'impronta TLS conta [NV, fonti generali].
- Un dato è coerente con il piano del dossier 46 (PC di casa): le richieste da casa sono più simili al traffico normale. Non è una prova.
- Da verificare con un test di prova dal PC Windows, a basso volume, se si decidesse di procedere.

### 4. Termini d'uso Rumble sull'accesso automatizzato [V riassunto di terzi; testo ufficiale non letto]

- Il testo ufficiale è su `rumble.com/s/terms` (non raggiungibile da questa sessione).
- Secondo il riassunto ConductAtlas [V riassunto]:
  - è vietato usare **qualsiasi software automatizzato** per accedere al sito (script, bot o simili) **senza permesso scritto** di Rumble;
  - la clausola di uso accettabile elenca tra le attività vietate la copia o la distribuzione di parti del servizio, **anche tramite scraping automatico**;
  - l'uso dei contenuti per scopi non espressamente permessi è vietato.
- Le ricerche non dicono se Rumble pubblichi un `robots.txt` con regole per l'accesso automatico [NV].
- **Conseguenza:** usare yt-dlp o attori di terzi sui video di un creator è in contrasto con i termini, anche per uso personale [V riassunto]. Non è lecito neanche per un'app privata.

### 5. Dailymotion come confronto

- **Metadati:** GraphQL su `graphql.api.dailymotion.com` e `player/metadata/video/<xid>` [V codice].
- **mp4/HLS:** la lista `qualities`; le voci HLS vengono scaricate e analizzate [V codice].
- **Sottotitoli:** `subtitles.data` [V codice].
- **Lista di un utente:** GraphQL con `videos(first: 100, page: N)` [V codice].
- **API ufficiale:** `api.dailymotion.com/videos?owners=…&fields=…&limit=…&page=…`; massimo 1.000 risultati per richiesta, non modificabile; esiste una variante v2 con `/v2/profiles/{id}/videos` [V snippet di ricerca].
- **Autenticazione:** la lettura pubblica non richiede token; yt-dlp usa un token OAuth solo se disponibile [V codice].
- **Limiti di frequenza:** non trovati [NV].
- **Termini d'uso:** non letti [NV]. Come per Rumble, scaricare video di altri senza permesso è da valutare.

---

## Novità e tendenze

- Rumble offre una **Platform API a chiave** (non self-serve), con metodi `Media.Item` e altri [V snippet ufficiale; elenco completo NV].
- Diversi attori Apify e servizi (ScrapeCreators, SearchAPI, streamscharts) vendono liste di canali Rumble. Sono **di terzi, non ufficiali** [V].
- Il codice yt-dlp per Rumble è maturo, ma l'estrattore cambia e va testato a ogni release [NV].

---

## Cosa consiglio

1. **Non usare Rumble come fonte per Squat University.** Il suo canale ufficiale è su YouTube, e YouTube è già nell'app (dossier 29 e 31).
2. **Non usare yt-dlp o attori di terzi su Rumble** per scaricare video di creator senza il loro permesso. Questo vale anche per i ricaricamenti non ufficiali.
3. **Se si vuole Rumble davvero:** chiedere a Rumble una chiave Platform API (strada lecita) o contattare direttamente il creator e chiedere il permesso per l'uso. Costo: 0 €, tempi [NV].
4. **Dailymotion:** verificare prima i canali ufficiali dei creator, e solo con API ufficiale o permesso esplicito. Non è una scorciatoia gratuita più pulita di YouTube.
5. **Lavoro utile subito:** verificare a mano i link Rumble del dossier 23 (Nuckols) e confermare se Squat University o altri creator pubblicano su Rumble con un proprio profilo.

## Domande aperte

- Esiste un canale Rumble ufficiale di qualche creator della lista? [NV]
- Qual è il testo esatto dei termini Rumble (`rumble.com/s/terms`)? [NV]
- Rumble risponde 403 a IP domestici o solo a datacenter? [NV]
- Il costo e le condizioni della chiave Platform API. [NV]

---

## Fonti

- Codice yt-dlp Rumble: https://raw.githubusercontent.com/yt-dlp/yt-dlp/master/yt_dlp/extractor/rumble.py [V, letto]
- Codice yt-dlp Dailymotion: https://raw.githubusercontent.com/yt-dlp/yt-dlp/master/yt_dlp/extractor/dailymotion.py [V, letto]
- Termini Rumble (riassunto ConductAtlas): https://conductatlas.com/platform/rumble/rumble-terms-of-service/provision/CA-P-070101/prohibition-on-automated-software-without-permission/ e https://conductatlas.com/platform/rumble/rumble-terms-of-service/provision/CA-P-070125/prohibition-on-systematic-data-retrieval-without-permission/ [V riassunto]
- Testo ufficiale termini (non raggiunto): https://rumble.com/s/terms [NV]
- Rumble Platform API (non raggiunto, citato da ricerca): https://player.rumble.com/developers/Rumble-Platform-API.html [NV]
- Statistiche Squat University (terzi): https://creatordb.app/creatorstats/squat-university/ [NV]
- Canale Squat University su YouTube (mirror di terzi): https://netsco.alwaysdata.net/https://www.youtube.com/channel/UCyPYQTT20IgzVw92LDvtClw [NV, verificare su YouTube]
- Dailymotion Platform API (snippet, pagina non raggiunta): https://developers.dailymotion.com/api/platform-api/reference [NV]
- Mobile Physio (Dailymotion): https://www.dailymotion.com/mobilephysio [NV]
- Rumble oEmbed (blog, non ufficiale): https://wn0.rumble.com/api/Media/oembed.json [NV]
- PR yt-dlp #8040 (Rumble embed): https://github.com/yt-dlp/yt-dlp/pull/8040 [NV, snippet]
