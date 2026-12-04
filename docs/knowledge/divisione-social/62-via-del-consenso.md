# La via del consenso: chiedere ai creator il permesso – ricerca del 2026-12-04

## Sintesi
1. Esistono già mercati che pagano i creator per i loro video usati per l'addestramento AI (Troveo, Protege/Calliope, Created by Humans per i libri). I numeri sono dichiarati dagli operatori e non verificati: i pagamenti reali sono incerti [NV].
2. YouTube ha un'opzione per i creator, attiva solo se il creator la sceglie (default: spenta). Permette di autorizzare aziende AI scelte. Non rende lecito l'uso da parte di una app terza come la nostra [V sul funzionamento; NV sulle conseguenze legali].
3. Per le richieste personali ai creator non ci sono dati affidabili sui tassi di risposta. I dati di mercato dicono circa 5–15% per le email di outreach agli influencer (fonte di parte). Con 10–15 richieste aspettarsi forse 1–2 risposte.
4. Il modello più sicuro per noi: chiedere per iscritto un permesso limitato (uso personale, nessuna ridistribuzione, citazione e link, rimozione su richiesta), e non usare i video di chi dice no o non risponde.
5. Opt-out TDM: il controllo è fattibile in 5 passi (robots.txt, tdmrep.json, header, meta, termini). Lo standard TDMRep è solo una specifica di gruppo W3C, non uno standard W3C [V].

## Strumenti e fonti
| Fonte / tema | Cosa dice | Data | Stato | Rilevanza per noi |
|---|---|---|---|---|
| Troveo | Marketplace che etichetta i video dei creator e li licenza a aziende AI; il creator mantiene la proprietà; licenza tipica per uso interno/AI | 2025–2026 | Verificato da più fonti (stampa, podcast) [V] sulla struttura; cifre [NV] | Alta come modello, ma è un canale di vendita, non di uso personale |
| Troveo: pagamenti ai creator | Troveo dichiara "più di 50 milioni" pagati; un report di maggio 2026 parla di "più di 20 milioni"; un podcast (ott. 2025) parla di 20 milioni di ricavi e 5 milioni ai creator | 2025–2026 | Cifre contrastanti, non verificate [NV] | Bassa: non usare come prova di prezzi |
| Troveo: caso di un creator | Una creator iscritta a giugno 2025 non aveva ancora guadagnato a fine ottobre 2025 (Semafor) | ott. 2025 | Un caso [V snippet] | Ricordare che il pagamento non è garantito |
| Troveo: prezzi | Fascia 1–4 $/minuto riportata da un podcast; 1–3 $/min per il video AI | 2025 | [NV], stima di un podcast | Bassa |
| Protege Media (ex Calliope Networks) | Protege ha acquistato Calliope Networks (dicembre 2025, secondo lo snippet) e ha aggiunto ore di contenuti TV, film, news e sport. Oltre 100 partner dichiarati | 2025–2026 | Comunicato stampa e podcast [V] per l'acquisto; numeri dei partner [NV] | Media: mercato di licenze B2B, non per creator piccoli |
| Protege: revenue share | Nessun dato pubblico sulla quota ai creator | 2026 | Non trovato [NV] | Non concludere nulla |
| Adobe e prezzo video | Un'agenzia riporta circa 3 $/minuto pagati da Adobe; lo cita come media del settore | 2025 | Secondaria [NV] | Bassa |
| Sinima | Il creator tiene l'85% di quanto paga l'acquirente per un titolo licenziato per l'AI | 2025–2026 | Dichiarazione del fornitore [NV] | Modello di quota da confrontare |
| GoPro (programma abbonati) | 50% dei ricavi delle licenze per gli abbonati | 2025–2026 | Dichiarazione del fornitore [NV] | Bassa |
| Created by Humans (libri) | Piattaforma di licenze AI per autori, lanciata a gennaio 2025, in collaborazione con l'Authors Guild. L'autore può rifiutare un'offerta in 7 giorni. Nessun accordo AI confermato nelle fonti trovate (fino a settembre 2025) | 2025 | Lancio [V]; accordi [NV] | Media come modello di consenso: l'autore può dire no, ma non fissa il prezzo |
| YouTube, "third-party training" | Dal dicembre 2024 i creator possono permettere a società terze di addestrare modelli con i loro video. Lista iniziale di 18 aziende (Adobe, Amazon, Apple, Meta, Microsoft, OpenAI, Anthropic, Stability AI, ecc.). Opzione "tutte le società terze". Default: spenta. Gestita in YouTube Studio | dic. 2024 | Verificato da snippet di stampa (TechCrunch, 16/12/2024) e pagina Google [V]; pagina Google non aperta da qui | Alta come segnale di consenso: vale solo per le aziende che il creator sceglie |
| YouTube: quanti creator l'hanno attivata | Nessun dato trovato | - | Non trovato [NV] | - |
| YouTube: limiti dichiarati | Google continua ad addestrare i propri modelli secondo accordi esistenti; la regola dei ToS contro lo scraping resta; non c'è un sistema di pagamenti; non si sa l'effetto retroattivo | dic. 2024 – 2026 | Verificato da più snippet [V] | Alta: l'opzione non copre una app di terzi che scarica video |
| Phyllo (con "InsightIQ" non trovato) | Il creator autorizza con OAuth l'accesso ai dati analytics dei suoi account (TikTok, Instagram, YouTube); può revocare quando vuole. Phyllo dice di essere conforme al GDPR | 2026 | Solo marketing del fornitore [NV] | Media come modello tecnico: il consenso passa da una piattaforma che tiene traccia |
| Phyllo: tasso di consenso | Il fornitore dice che non esiste un benchmark pubblico sul tasso con cui i creator accettano di connettere i propri account | 2026 | Affermazione del fornitore [NV] | Conferma che il dato manca |
| Outreach influencer: tasso di risposta | Favikon: 5–15% per le email cold; InfluencerFee: 15–30% per micro-influencer via email e 20–40% via agenzia; Belkins: media 0,45% sulle campagne B2B 2025 | 2025–2026 | Dati di fornitori, metodo non chiaro [NV] | Usare 5–15% come stima prudente |
| Cold email generale | Woodpecker: 3,43% su 20 milioni di email; Lemlist: 1–5% standard, 5–10% buone | 2025–2026 | Vendor [NV] | Bassa: non è un contesto creator |
| Richiesta di permesso ai creator | Consigli universitari: dire come si usa il contenuto (commerciale o no), chiedere per iscritto, prevedere un no. Un esempio creator-to-creator chiede se il video può essere monetizzato e offre di accettare un no | 2026 | Guide di copyright, non dati di risposta [V] per i consigli | Alta per il testo della richiesta |
| Art. 70 L. 633/1941 (citazione e riassunto) | Citazione e riassunto liberi per critica o discussione, nei limiti dello scopo e senza concorrenza; obbligo di indicare titolo, autore ed editore. Art. 70-bis: uso digitale per finalità illustrative, con fonte | testo aggiornato al 18/12/2025 (Brocardi) | Snippet di Brocardi e filodiritto [V]; testo integrale non letto [NV] | Media: il nostro uso (analisi per un coach) non è chiaramente "critica o discussione" |
| Art. 70: uso privato | L'art. 70 non disciplina l'uso privato. Il tema è in Sezione II del Capo V (artt. 71-sexies e seguenti) | 2025 | Snippet Brocardi [V]; articoli non letti [NV] | Alta: il nostro caso andrebbe valutato su questi articoli |
| TDMRep (W3C Community Group) | Protocollo di riserva TDM: file `/.well-known/tdmrep.json`. Il report finale è CG-FINAL 2024-05-10. Non è uno standard W3C | 2024 | Verificato [V] | Alta per il controllo |
| TDMRep: header HTTP | Nella pagina tecnica l'esempio usa un header "TDM-a" (Apache). Il nome `tdm-reservation` riportato nel dossier 07 non è stato confermato in questa ricerca | 2024 | Correzione: nome dell'header [NV] | Alta: prima di usarlo, controllare il testo del report |
| Codice di buone pratiche AI Act (copyright) | Bozza di marzo 2025: i fornitori di modelli GPAI devono usare crawler che rispettano robots.txt e fare "sforzi ragionevoli" su altri segnali di riserva. La versione finale non è stata letta | 2025 | Bozza [V]; testo finale [NV] | Bassa per uso personale: l'obbligo è dei fornitori di modelli |
| IETF AIPREF | Bozze per preferenze AI in robots.txt e header; nessuno standard | 2025–2026 | Bozze [V] | Da seguire |
| Google-Extended | Token robots.txt: `User-agent: Google-Extended` + `Disallow: /` impedisce l'uso per addestrare Gemini e per il grounding; non cambia la ricerca | 2024–2026 | Snippet [V]; pagina Google non aperta [NV] | Da controllare sui siti dei creator |
| Substack, impostazione "blocca AI" | Impostazione a livello di pubblicazione: segnala a ChatGPT, Claude e Gemini di non addestrarsi. Vale solo per gli strumenti che la rispettano. Può ridurre la visibilità in strumenti di ricerca AI. Un fornitore dice che aggiunge una regola a robots.txt | 2025–2026 | Snippet della ricerca [V]; pagina ufficiale non aperta [NV] | Alta per la newsletter: da rispettare prima di ogni recupero |
| TikTok: opt-out AI | Surfshark (maggio 2026) conta 19 passi per chiedere di non usare i dati per l'AI. Una guida dice che non c'è un'impostazione globale; in alcune regioni c'è un modulo "Right to Object" | 2026 | Studio di un vendor [NV] | Media: il creator deve farlo clip per clip |
| Meta (Instagram/Facebook): opt-out AI | Surfshark conta 8 passi. Fonti diverse: opt-out per l'UE, o percorso senza limiti di regione. Meta dice di non fare scraping dei post privati | 2026 | Fonti in disaccordo [NV] | Media |
| Surfshark: piattaforme con default "sì" | 8 piattaforme su 10 hanno il consenso AI attivo di default | 2026 | Studio di un vendor [NV] | Contesto |
| Meta, funzione Muse Image | Una funzione è stata tolta il 10 luglio 2026, tre giorni dopo il lancio, per le proteste degli utenti | 2026 | Fonte singola [NV] | Contesto |

## Dettagli

### 1. Licenze di contenuti dei creator per l'AI
- **Il modello.** Un operatore (Troveo, Protege, Created by Humans) raccoglie i diritti dal creator, etichetta i contenuti e li licenzia ad aziende AI. Il creator firma e riceve una quota. Il contratto di solito vieta usi come riprodurre il creator in modo digitale o danneggiare la sua reputazione (fonte secondaria [NV]).
- **Il problema del pagamento.** Le cifre sono dichiarate dagli operatori e si contraddicono. Il caso della creator del 2025 mostra che l'attesa può essere lunga.
- **Il consenso non è un'autorizzazione generale.** Il creator autorizza un uso preciso, per un acquirente preciso. Questo è il punto per noi: il consenso va chiesto per il nostro uso, non dato per tutto.

### 2. YouTube: "third-party training"
- Il creator sceglie se permettere a società terze di addestrare modelli con i suoi video, e a quali. Default: spento [V].
- Non copre chi non è nella lista e non è l'opzione "tutte le società terze" [V].
- Non sostituisce i ToS di YouTube, che vietano l'accesso con mezzi automatici salvo eccezioni [V, snippet].
- Non c'è un dato pubblico su quanti creator l'hanno attivata [NV].
- **Conclusione:** è un segnale di consenso per chi lo attiva, ma non rende lecito un uso da parte di una app come la nostra. Non va letto come "YouTube ha dato il permesso".

### 3. Phyllo e il consenso OAuth
- Il modello è questo: il creator autorizza, tramite una finestra OAuth, che la app legga dati dei suoi account. Il consenso è revocabile [NV, dal fornitore].
- Serve a leggere dati analytics dei propri account, non a ottenere video per addestrare modelli. Non è la strada per i video dei trainer che non ci conoscono.
- Il nome "InsightIQ" non è stato trovato nelle fonti [NV].

### 4. Chiedere il permesso a 10–15 trainer
- **Ha senso?** Sì, come test di fattibilità e come segnale di correttezza. Non è un canale per avere materiale su larga scala.
- **Tassi di risposta.** Non ci sono dati sulle risposte a richieste di questo tipo. Il dato più prudente è 5–15% per le email di outreach (fonte di parte, [NV]). Su 10–15 richieste: circa 1–2 risposte, e forse nessun sì.
- **Cosa offrire (idee, da verificare con i creator):** citazione del nome e del canale con ogni consiglio; link al video originale; nessuna ridistribuzione del video; nessuna trascrizione integrale; rimozione su richiesta; uso limitato al coach personale dell'utente; nessun addestramento di modelli sui loro contenuti.
- **Attenzione.** Il permesso va chiesto per la nostra specifica forma d'uso, compreso l'invio a un fornitore AI (es. Gemini). Se il creator dice sì, il permesso va salvato per iscritto con data.
- **Aspettative.** Il permesso ottenuto da un creator copre i suoi contenuti, non quelli di altri creator o di chi ha ripubblicato il video.

### 5. Opt-out TDM: come rispettarlo
Metodo di verifica, non parere legale. Per ogni sito o profilo, in ordine:
1. `robots.txt`: cercare `Google-Extended`, `GPTBot`, `CCBot` e altri token AI con `Disallow`.
2. `/.well-known/tdmrep.json`: se esiste, leggere le regole (la specifica W3C CG prevede un array di oggetti con tre proprietà) [V].
3. Header HTTP della pagina: cercare l'header di riserva TDM. Il nome esatto va controllato nel report W3C, perché la pagina tecnica usa "TDM-a" come esempio [NV].
4. Meta tag: `tdm-reservation` e `noai` (quest'ultimo non è standard) [V per la natura non standard].
5. Termini del sito o della newsletter: cercare "AI", "training", "scrap", "crawl".
Se un segnale riserva il diritto, non recuperare il contenuto. Il controllo non garantisce che un crawler lo rispetti, e non dice nulla su chi già ha usato il contenuto.

### 6. Cosa dice la legge in Italia (uso personale)
- Art. 70 L. 633/1941: citazione e riassunto liberi per critica o discussione, nei limiti dello scopo, senza concorrenza, con titolo e autore [V, snippet].
- Uso privato: non è l'art. 70. Gli articoli 71-sexies e seguenti sono i candidati [V, snippet]. Il testo non è stato letto [NV].
- **Il nostro caso** (un coach personale che analizza video pubblici) non rientra chiaramente nella critica o discussione. Va valutato su Normattiva prima di ampliare l'uso.

## Novità e tendenze
- Il consenso diventa una merce: marketplace che pagano i creator per l'AI (2025–2026).
- Le piattaforme aggiungono opt-out, ma sono difficili da trovare e non valgono per il passato.
- Le specifiche di riserva (TDMRep, AIPREF, Google-Extended, robots.txt) crescono, ma nessuna è uno standard universale.

## Cosa consiglio
1. **Chiedere il permesso per iscritto**, con una richiesta limitata e chiara (uso personale, non commerciale, nessuna ridistribuzione, citazione, rimozione su richiesta).
2. **Non usare i contenuti di chi non risponde o dice no.** Il silenzio non è un sì.
3. **Controllare gli opt-out prima di ogni recupero** (robots.txt, tdmrep.json, header, meta, termini) e salvare data ed esito.
4. **Non usare marketplace a pagamento** finché non ci sono prezzi e termini verificati.
5. **Non usare l'API YouTube per l'addestramento** (il divieto è in parte non verificato) e non cercare l'opzione YouTube come scorciatoia.
6. **Valutare un parere legale** prima di ogni uso diverso dal personale.

## Modelli di email (senza dati personali; sostituire i campi tra parentesi quadre)

**English**
Subject: Permission request: using your public videos for a personal, non-commercial project

Hi [creator name],

I follow your [channel name] videos on [platform] and find your advice on [topic] very useful. I'm building a personal, non-commercial tool for my own training. I'd like to ask for your permission to use some of your public videos for this purpose.

What I would do:
- Analyse the videos to extract short, practical tips, each credited to you with a link to the original video.
- Keep no full transcripts and do not redistribute any video or audio.
- Delete the downloaded files after analysis.
- Remove any content immediately if you ask me to.
- Not use your content to train any AI model.

What I would not do: sell or publish the material, or use it for any commercial purpose.

If you say no, or do not reply, I will not use your videos. Thank you for considering it.

[Your first name]

**Italiano**
Oggetto: Richiesta di permesso: uso dei tuoi video pubblici per un progetto personale non commerciale

Ciao [nome del creator],

seguo i tuoi video su [piattaforma] e trovo utili i tuoi consigli su [argomento]. Sto costruendo uno strumento personale, non commerciale, per il mio allenamento. Ti chiedo il permesso di usare alcuni dei tuoi video pubblici per questo scopo.

Cosa farei:
- Analizzare i video per estrarre brevi consigli pratici, ognuno con il tuo nome e il link al video originale.
- Non conservare trascrizioni integrali e non ridistribuire video o audio.
- Cancellare i file scaricati dopo l'analisi.
- Rimuovere subito qualsiasi contenuto se me lo chiedi.
- Non usare i tuoi contenuti per addestrare modelli AI.

Cosa non farei: vendere o pubblicare il materiale, o usarlo per scopi commerciali.

Se rispondi di no o non rispondi, non userò i tuoi video. Grazie per averci pensato.

[Il tuo nome]

## Fonti
- TechCrunch, YouTube third-party training (16/12/2024): https://techcrunch.com/2024/12/16/youtube-will-let-creators-opt-out-into-third-party-ai-training
- Google, "Your content & third-party training" (snippet di ricerca, pagina non aperta): https://support.google.com/youtube/answer/15509945
- TubeFilter, YouTube consent e opt-out (dic. 2024): https://www.tubefilter.com/2024/12/17/youtube-generative-ai-training-creators-opt-in-consent/
- Semafor, AI e contenuti dei creator (30/10/2025): https://www.semafor.com/article/10/30/2025/the-ai-boom-is-turning-old-content-into-cash-cows-for-creators
- Protege, acquisizione di Calliope Networks (PR Newswire): https://prnewswire.com/news-releases/protege-acquires-calliope-networks-unlocking-premium-video-data-for-ai-training-302335162.html
- Tubefilter, Calliope Networks (1/10/2024): https://www.tubefilter.com/2024/10/01/calliope-networks-generative-ai-scraping-license-startup/
- TechCrunch, Created by Humans (25/06/2024): https://techcrunch.com/2024/06/25/backed-by-david-sacks-garry-tan-and-walter-isaacson-created-by-humans-helps-authors-license-their-creative-work-to-ai-models
- NPR, Created by Humans (17/01/2025): https://www.npr.org/2025/01/17/nx-s1-5259845/new-ai-licensing-platform-for-book-authors
- Dataconomy, Created by Humans (23/09/2025): https://dataconomy.com/2025/09/23/created-by-humans-licenses-author-content-to-ai-firms/
- Phyllo, pagine di marketing (non indipendenti): https://www.getphyllo.com/post/how-to-access-authenticated-creator-analytics ; https://www.getphyllo.com/post/creator-consent-rate-benchmark
- Favikon, outreach influencer: https://www.favikon.com/blog/how-to-do-influencer-outreach-templates-and-tips-that-actually-get-replies
- InfluencerFee, strategia di outreach: https://influencerfee.com/blog/influencer-outreach-strategy/
- Belkins, cold email 2026: https://belkins.io/blog/cold-email-response-rates
- Lemlist, cold email response rate: https://lemlist.com/blog/cold-email-response-rate
- Università GMU, Asking for Permission: https://publishing.gmu.edu/communication/asking-for-permission
- Brocardi, art. 70 L. 633/1941: https://brocardi.it/legge-diritto-autore/titolo-i/capo-v/sezione-i/art70.html
- Filodiritto, art. 70: https://www.filodiritto.com/codici/legge-sulla-protezione-del-diritto-dautore-e-di-altri-diritti-connessi-al-suo-esercizio-l-22-aprile-1941-n-633/capo-v-eccezioni-e-limitazioni/art-70
- W3C TDMRep, rapporto finale CG-FINAL 2024-05-10: https://www.w3.org/community/reports/tdmrep/CG-FINAL-tdmrep-20240510/
- W3C TDMRep, tecnica header HTTP: https://w3c.github.io/tdm-reservation-protocol/techniques/technique-http-headers.html
- EU AI Act, bozza del codice di buone pratiche (Bloomberg Law, snippet): https://news.bloomberglaw.com/states-of-play/eu-ai-act-guidelines-draft-hones-copyright-specifications
- Substack, impostazione AI (snippet, pagina non aperta): https://support.substack.com/hc/en-us/articles/20382615953556
- Surfshark, studio opt-out social (maggio 2026, vendor): https://surfshark.com/research/chart/social-media-ai-training
- Redact, opt-out TikTok AI (vendor): https://redact.dev/blog/how-to-opt-out-of-tiktoks-ai-training

## Lacune e limiti (cosa non ho verificato)
- **Pagine non raggiungibili da questa rete (DNS):** support.google.com e support.substack.com. Per chiudere i [NV] serve abilitarle nella rete della sessione.
- **Nessun dato sul numero di creator che attivano l'opzione YouTube.**
- **Nessun dato affidabile sui tassi di risposta** a richieste di permesso per app personali.
- **Nessun prezzo o termine verificato** di Troveo, Protege o Created by Humans per i creator.
- **Testo dell'art. 70 e degli artt. 71-sexies e seguenti** non letto: va fatto su Normattiva.
- **Nome dell'header TDMRep** da confermare nel report W3C.
- Non sono un avvocato: le voci legali vanno verificate da un professionista prima di qualunque uso diverso da quello personale.
- Ricerca web usata: 14 su 18 (budget non esaurito), più 2 tentativi di lettura falliti.
