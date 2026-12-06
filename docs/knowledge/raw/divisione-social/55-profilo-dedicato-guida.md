# Profilo Instagram dedicato per leggere i post pubblici dei trainer – guida e rischi – 2026-12-04

Ricerca del ricercatore-social. Tema: come creare un profilo Instagram **dedicato** (mai quello principale) da collegare a Make o Windsor.ai per leggere i post pubblici di creator Business/Creator. Budget: 11 ricerche web su 15, poi 2 WebFetch. **developers.facebook.com e help.instagram.com non risolvono dalla sessione** (errore DNS): tutto ciò che riguarda Meta è da snippet di ricerca e da fonti secondarie, marcato [NV] dove non confermato. Nessuna registrazione, nessuna credenziale. Non è consulenza legale.

## Sintesi
1. **Il profilo dedicato va creato a mano, da te.** I termini di Instagram vietano di creare account in modo automatico senza permesso [V snippet help Instagram]. Nessuno script, nessun servizio che crea account per noi.
2. **Il profilo deve essere Creator o Business**, perché Business Discovery (la API che legge i profili altrui) lavora solo partendo da un account professionale [V snippet Meta]. Il profilo personale non basta.
3. **Serve una Pagina Facebook collegata** (o almeno così dicono quasi tutte le fonti) [V snippet, più fonti concordi; ufficiale NV]. Per creare una Pagina Facebook serve un **profilo Facebook personale** [V snippet, più fonti; ufficiale NV]. Non creare profili falsi: Meta vieta i profili con dati falsi e una Pagina collegata a un profilo falso può essere disattivata [NV].
4. **Il rischio per il profilo principale** dipende da come colleghi la Pagina. Non usare il tuo account principale né per il profilo dedicato né per le app di terzi.
5. **Rischio di sospensione**: non ci sono dati ufficiali sui tassi di blocco per account nuovi usati via API. Le segnalazioni di blocchi "a ondate" nel 2026 e di blocchi per automazioni vengono da forum e blog di fornitori [NV].
6. **Make e Windsor** leggono solo account Business/Creator **pubblici**. Gli account personali e privati non vengono restituiti [V snippet]. Gli account "age-gated" non restituiscono dati [V, documentazione Meta citata in snippet].

## Strumenti e fonti (tabella)

| Punto | Esito | Stato |
|---|---|---|
| Account nuovo: email o telefono | Registrazione possibile con email o numero; codice di conferma via SMS o email. Dal sito: "Continua senza Facebook" è possibile | [V] help Instagram (snippet); guide 2026 concordi |
| Verifica con video selfie | Introdotta nel 2020-2021 per alcuni nuovi account. Nessuna conferma che sia obbligatoria nel 2026 | [NV] |
| Età minima | 13 anni | [V] |
| Passaggio a Creator/Business | Profilo → Tipo di account e strumenti → Passa a profilo professionale. Non richiede Pagina Facebook per il passaggio in sé | [V] snippet help Instagram |
| Pagina Facebook per integrazioni | Necessaria per l'ID dell'account via Graph API; senza Pagina l'ID non si ottiene (forum Meta) | [V] snippet forum sviluppatori; ufficiale NV |
| Profilo Facebook personale per creare la Pagina | Richiesto. Il profilo non compare pubblicamente sulla Pagina | [V] più fonti terze; Meta Business Help NV |
| Business Discovery: chi può essere letto | Solo Business/Creator **pubblici**. Non personali, non privati, non age-gated | [V] snippet Meta e fornitori |
| Business Discovery: chi legge | L'account professionale collegato a una Pagina, con ruolo di amministratore sulla Pagina | [V] snippet Meta (Facebook Login) |
| Windsor "Instagram Public" | Collega un tuo account Business o Creator, poi aggiungi lo username. Ogni username conta come 1 account nel piano | [V] pagine Windsor (snippet) |
| Make "Watch public user posts" | Modulo nella app "Instagram for Business (Facebook login)", categoria Media. Si connette con login Facebook | [V] snippet make.com/apps |
| Scraping | Vietato dai termini: raccolta automatica senza permesso. Meta ha team che bloccano i pattern di scraping | [V] snippet help Instagram |
| Alternative senza account | Esistono scraper e API di terzi "senza login". Sono scraping: violano i termini e sono da evitare | [NV] (fonti marketing) |

## Dettagli

### A. Procedura passo-passo per l'utente (a mano, con il tuo telefono)
Fai tutto tu, una sola volta. Non automatizzare nulla.

1. **Scegli un'email nuova**, usata solo per questo profilo (non quella principale). Un numero di telefono è facoltativo se Instagram lo permette [NV su obbligatorietà].
2. Apri Instagram → **Crea nuovo account** → **Continua senza Facebook** → scegli username e password → conferma il codice ricevuto.
3. Compila il profilo con dati minimi e **non personali** (niente nome reale, foto, città, data di nascita reale se non richiesta). Non pubblicare nulla.
4. Se Instagram chiede un video selfie, completalo tu, di persona. Non usare servizi che la "superano" [NV: la verifica è pensata per escludere bot].
5. Profilo → Menu → **Tipo di account e strumenti** → **Passa a profilo professionale** → scegli **Creator** (più semplice) o Business.
6. **Crea una Pagina Facebook** dal profilo Facebook personale che usi già (o dal Meta Business Suite). Dai il nome di un progetto, non il tuo. Collega la Pagina all'account Instagram del punto 5 (Impostazioni → Account → Pagina collegata).
7. Se vuoi separare i ruoli, usa **Meta Business Suite** per aggiungere amministratori: non condividere mai la tua password [NV su come funziona il ruolo di amministratore].
8. Lascia il profilo attivo ma con **poca attività**: nessun messaggio automatico, nessun "mi piace" in massa, nessuna richiesta di follow in massa.

### B. Collegare a Make (Instagram for Business, login Facebook)
1. Crea un account gratuito su Make e uno scenario nuovo.
2. Aggiungi il modulo **Instagram for Business (Facebook login) → Watch public user posts**. Se nell'elenco non c'è, cerca "Watch Public User Media" (nome vecchio) [V snippet].
3. Crea la connessione: login Facebook, scegli il profilo **dedicato** (non il principale). Se appare un errore di Pagina mancante, torna al punto 6 della procedura A [V snippet community].
4. Nel campo username scrivi il nome **senza @**, di un creator con profilo pubblico Business/Creator [V snippet].
5. Clicca **Run once** e controlla nell'output: `caption`, `permalink`, `timestamp`, `media_type`. `media_url` può mancare: usa `permalink` [V snippet Meta, changelog].
6. Pianificazione: il minimo nel piano gratuito è 15 minuti [NV, fonti discordanti]. Tieni un solo scenario attivo finché non sai quanti crediti consuma un test.

### C. Collegare a Windsor.ai (Instagram Public)
1. Crea un account gratuito su Windsor.ai (senza carta, secondo le pagine ufficiali [V snippet]).
2. Collega il **tuo account Business o Creator dedicato** tramite login Facebook. Fonti diverse dicono "Business" o "Creator" per l'account che fa la richiesta [NV: da controllare nelle pagine Windsor].
3. Aggiungi lo username del creator. Nel piano gratuito conta **un solo account** di terzi [V snippet; NV se il limite vale anche per i profili di terzi].
4. Se il username non restituisce nulla, controlla che il creator sia pubblico e Business/Creator, non personale e non con limite d'età [V snippet].

### D. Rischi (cosa può succedere)
- **Blocco dell'account dedicato**: il rischio più probabile. Cause segnalate: automazioni, troppi follow o messaggi, scraping [NV, forum e blog]. Il rischio per le sole letture via API ufficiale è più basso ma non zero [NV].
- **Blocco della Pagina Facebook collegata**: se la Pagina viene disattivata, Make o Windsor smettono di funzionare. Il profilo personale che la amministra può essere coinvolto se c'è un'attività sospetta [NV].
- **Sospensione del profilo Facebook personale**: rischio se crei più profili personali o profili falsi per fare la Pagina [NV]. Per questo non creare profili falsi.
- **Scraping per aggirare i limiti**: viola i termini di Instagram e può portare a sospensioni. Non usarlo per il progetto.
- **Dati personali di terzi**: le didascalie dei creator sono contenuti pubblici, ma il repo è pubblico. Non copiare testi integrali nel repo; salva solo sintesi e link (regola del progetto).

### E. Cosa Meta vede
- Un account professionale che fa letture via API ufficiale con login: vede una app che chiede Business Discovery, non uno scraper [V logica dell'API; NV su come viene interpretato].
- Un account senza pubblicazioni è normale per un creator "silenzioso" [NV]. Non è di per sé un motivo di blocco, ma l'inattività non è un "profilo verificato".
- Meta non vede il tuo account principale, a meno che tu non lo colleghi alla stessa Pagina o allo stesso Business Manager. Per questo: **nessun collegamento al principale**.

### F. Alternative
- **Pagina Facebook di un'attività esistente**: solo se è un'attività **tua** e con un account Instagram professionale già in uso per quell'attività. Non usare la Pagina di un terzo senza permesso [NV].
- **Un secondo account professionale in più**: ogni account è un altro rischio di blocco. Meglio uno solo, e per Make e Windsor insieme (ma con il limite del piano gratuito).
- **Account di un amico o di un trainer**: no. Non usare credenziali altrui (regola del progetto).
- **Il solo "Instagram Public" di Windsor senza account**: non esiste [V, la documentazione chiede un account collegato].

## Novità e tendenze
- Meta ha annunciato (da fonti terze, non verificato) un sistema di avviso prima della disattivazione [NV].
- Diverse fonti parlano di un'ondata di sospensioni nel 2026, senza dati ufficiali [NV].
- Il changelog Meta (ottobre 2026, da file 40) segnala che `media_url` può mancare per alcuni video [V snippet].

## Cosa NON fare
- Non usare il profilo principale, né per il collegamento né per la Pagina.
- Non creare profili falsi, né più profili personali Facebook per la stessa persona.
- Non creare account in massa, né con script o servizi che li creano [V, termini di Instagram].
- Non usare scraper, bot, "auto-follow", "auto-like" o servizi "senza login" per i dati di Instagram.
- Non condividere la password Instagram o Facebook con nessun servizio o persona. Il login va fatto solo sul sito o app ufficiale.
- Non pubblicare il nome utente del profilo dedicato nel repo pubblico.
- Non copiare trascrizioni o didascalie complete nel repo: solo sintesi e link.

## Cosa consiglio
1. **Un solo profilo Creator dedicato**, creato a mano, con email nuova e nessun dato personale.
2. **Una sola Pagina Facebook** creata dal tuo profilo personale (già esistente), con nome di progetto. Non creare altri profili.
3. **Make Free** come primo test: 1 creator pubblico, 1 scenario attivo, controllo dei campi. Poi decidi.
4. **Windsor Free** come test parallelo solo se Make non basta: 1 solo creator nel piano gratuito.
5. Prima di usarlo in modo continuo, verifica in Meta Business Help Center e nel changelog ufficiale (non raggiungibili da questa sessione): Pagina obbligatoria, requisito "pubblico", limiti di chiamate.
6. Se il profilo viene limitato o disattivato: non creare un secondo profilo per "sostituirlo". Usa il ricorso di Instagram e aspetta [NV su tempi].

## Domande aperte (da verificare con fonti ufficiali)
- Il profilo personale Facebook può creare la Pagina senza rischi, o Meta chiede un profilo dedicato? [NV]
- Il video selfie è obbligatorio per il profilo nuovo nel 2026? [NV]
- Il piano gratuito Windsor conta anche i profili di terzi come "account"? [NV]
- Make Free: quali campi escono davvero nel modulo "Watch public user posts"? [NV]

## Fonti
- Instagram, creazione account e passaggio a professionale (snippet): https://help.instagram.com/iphone-app/155940534568753
- Instagram, "Continua senza Facebook" (snippet): https://mobilemasr.com/en/blogs/create-a-new-instagram-account-2026 (blog terzo, NV)
- Meta, Business Discovery (snippet, pagina non aperta): https://developers.facebook.com/docs/instagram-platform/instagram-api-with-facebook-login/business-discovery
- Meta, IG User Business Discovery (snippet): https://developers.facebook.com/docs/instagram-platform/instagram-graph-api/reference/ig-user/business_discovery
- Meta, Facebook Login per Instagram (snippet): https://developers.facebook.com/docs/instagram-platform/instagram-api-with-facebook-login/business-login-for-instagram
- Instagram, scraping e termini (snippet): https://help.instagram.com/581066165581870 (non aperta)
- Make, Instagram for Business (snippet): https://www.make.com/en/help/app/instagram-business ; https://apps.make.com/instagram-business.md
- Make, community (Business Discovery e Pagina mancante, snippet): https://community.make.com/t/instagram-watch-page-cant-find-page/30552.md
- Windsor.ai, Instagram Public (snippet): https://windsor.ai/connectors/instagram-public/ ; https://windsor.ai/how-to-connect-instagram-public-data-to-claude/ ; https://windsor.ai/documentation/mcp/chatgpt-plugins/instagram-public/
- Forum sviluppatori Meta, ID senza Pagina (snippet): https://developers.secure.facebook.com/community/threads/915605666999777
- Adobe Express, pubblicazione IG senza Pagina (snippet): https://community.adobe.com/t5/adobe-express-discussions/express-scheduler-connecting-to-ig-without-facebook/m-p/13218453/highlight/true
- Blog terzi su Pagina e profilo personale (NV): https://www.lilachbullock.com/facebook-page-vs-profile/ ; https://birdeye.com/blog/how-to-create-a-facebook-business-page-without-a-personal-account/ ; https://www.dreikon.de/en/news/social-media/facebook-company-page-without-a-profile/
- Rischi di sospensione (forum e blog, NV): https://community.manychat.com/general-q-a-43/instagram-business-account-disabled-due-to-automation-10161 ; https://www.influish.com/blog/how-to-restore-a-disabled-instagram-account-in-2026
- Alternative di scraping (vendor, NV, da evitare): https://dev.to/vhub_systems_ed5641f65d59/how-to-scrape-instagram-profile-data-without-the-graph-api-in-2026-2jch
- Non raggiunti: developers.facebook.com, help.instagram.com (DNS non risolto), windsor.ai (DNS non risolto in sessioni precedenti).
