# Gemini API a pagamento dall'Italia: guida pratica con tetto di spesa

Data: 2026-12-04. Ricercatore: ricercatore-social (ondata 9, seguito dal file 05).

Legenda: [V] letto in pagina ufficiale. [NV] snippet di ricerca o forum, non verificato in pagina. [stima] calcolo nostro. Questa non è una consulenza fiscale o legale.

## Sintesi
- Da questo ambiente non si risolvono `ai.google.dev`, `docs.cloud.google.com` e `blog.google`. Tutto quello che segue viene da snippet di ricerca, forum e copie di terze parti [NV]. Nessuna pagina Google è stata letta in pagina.
- Per passare a pagamento serve un account di fatturazione collegato al progetto. Il minimo di prepagamento è 5 $ secondo lo snippet più recente, ma il file 05 diceva 10 $: va verificato in AI Studio.
- Il tetto più sicuro è il saldo prepagato: quando arriva a zero, tutte le chiavi dei progetti collegati smettono di funzionare [NV]. Il tetto di spesa per progetto esiste nella pagina Spend di AI Studio, ma può essere superato da batch e sessioni lunghe [NV].
- Gli avvisi di budget di Google Cloud non bloccano nulla. Servono solo a ricevere una mail [NV].
- Costo stimato per 300 reel da 60 s + 100 video YouTube da 10 min al mese: circa 3,3 $ (circa 3 €) con Flash-Lite. Caso peggiore (video a 258 token al secondo): circa 7 $. [stima]
- Correzione al file 05: il valore 258 è il numero di token di un'immagine, non di un video. Per il video, la pagina media resolution (versione di snippet) dà 70 token per frame a risoluzione low e medium [NV]. Il file 05 ha quindi sovrastimato il costo di circa 4 volte.

## Passi in AI Studio
Usare un progetto Google dedicato all'app, non l'account principale di nessuno.
1. Aprire AI Studio con l'account dedicato e creare un progetto dedicato.
2. Aprire la pagina di fatturazione (Billing) e collegare un account di fatturazione. I nuovi utenti partono con il piano a prepagamento [NV].
3. Prepagare il minimo: 5 $ secondo lo snippet più recente, 10 $ secondo il file 05. Verificare l'importo reale nella schermata prima di pagare.
4. Controllare la colonna Billing Tier: deve dire Tier 1. Il piano gratuito non va usato per dati personali o di salute (vedi file 05, sezione 1).
5. Aprire la pagina Spend e impostare un Monthly spend cap per il progetto (vedi sotto).
6. Creare la chiave API in questo progetto. La chiave non va mai nel repo pubblico: solo nel Worker come segreto.
7. Annotare data, tier e importi in `docs/knowledge/costi.md` (non fatto qui).

Nota IVA e fattura: Google Cloud Italy S.r.l. fattura i clienti italiani, con IVA al 22% in via generale [NV]. Per la fattura elettronica serve la Partita IVA nella sezione "Italy tax info" del profilo di fatturazione [NV]. Non ho trovato conferma che lo stesso valga per i crediti prepagati di AI Studio. Verificare nella fattura reale prima di dichiarare il costo.

## Come mettere un tetto di spesa
Il tetto va costruito con più strati, perché nessuno da solo è garantito.

| Strato | Cosa fa | Affidabilità | Fonte |
|---|---|---|---|
| Saldo prepagato basso (es. 5 $) | A saldo zero le chiavi si fermano | Alta, ma va ricaricato a mano [NV] | snippet billing |
| Spend cap per progetto (AI Studio, Spend) | Blocca le richieste oltre il limite del mese | Media: batch e agent possono superare il limite [NV]; forum riportano addebiti sopra il tetto [NV] | snippet billing, forum |
| Budget di Google Cloud (solo avvisi) | Manda una mail alle soglie | Non blocca la spesa [NV] | doc Firebase/Cloud, snippet |
| Limiti di frequenza (RPM, TPM, RPD) | Limita le richieste al minuto e al giorno, per progetto. RPD si azzera a mezzanotte Pacific | Alta per le richieste, non per il costo [NV] | snippet rate limits |
| Limite di spesa Tier 1 (sistema) | Tetto di sistema per il billing account, diverso dal cap di progetto. Snippet: 250 $ al mese per Tier 1 [NV] | Da verificare nella pagina dei limiti | snippet billing |
| Contatore nell'app (lato Worker) | Max N reel o video al giorno, con stop | Alta, la decide il nostro codice [consiglio] | nostro |

Consiglio: prepagare 5 $, cap di progetto a 5 $, contatore giornaliero nel Worker. Il primo strato che scatta ferma l'app prima che la spesa esca di mano.

Quote per modello: non ho trovato una tabella per modello e per tier. Vanno lette nella pagina dei limiti di AI Studio.

## Prezzi Gemini 3.1 Flash-Lite (GA dal 7 maggio 2026, snippet)
Dati da snippet di Gemini API, OpenRouter e Vertex AI. Tutti [NV].

| Voce (per 1 M token) | Prezzo |
|---|---|
| Input testo, immagine, video | 0,25 $ |
| Input audio | 0,50 $ |
| Output (thinking incluso) | 1,50 $ |
| Free tier | gratis, ma non per UE/SEE/CH/UK (vedi file 05) |

Flash (non Lite): i prezzi trovati nelle ricerche sono discordi (snippet: input video 0,50 $, audio 1,00 $, output circa 5,40 $ per una preview di Gemini 3 Flash) [NV]. Non uso questi numeri nel calcolo.

## Token per un video
- Frame: a risoluzione low il video conta 70 token per frame, secondo la pagina media resolution e Vertex [NV].
- Frame al secondo: si assume 1 fps [NV, da verificare].
- Audio: 25 token al secondo [NV].
- Il valore 258 non è un valore di video. Un snippet di terze parti dà 263 token al secondo per il video statico [NV]. Per questo ho fatto anche il caso peggiore.

## Calcolo [stima]
Ipotesi: prompt 500 token; output 1.000 token per reel, 3.000 per video YouTube (stima nostra, da misurare).

Un reel da 60 s a low (60 frame x 70 = 4.200 token video + 1.500 audio):
- Input: 4.200 x 0,25 + 1.500 x 0,50 + 500 x 0,25 (per M) = circa 0,0011 + 0,00075 + 0,0001 $
- Output: 1.000 x 1,50 (per M) = 0,0015 $
- Totale: circa 0,0034 $ a reel. 300 reel = circa 1,03 $ al mese.

Video YouTube da 10 min (600 frame x 70 = 42.000 token video + 15.000 audio):
- Totale a video: circa 0,023 $. 100 video = circa 2,26 $ al mese.

| Voce | Caso base (70 token/frame) | Caso peggiore (258 token/s) |
|---|---|---|
| 300 reel da 60 s | circa 1,03 $ | circa 1,87 $ |
| 100 video da 10 min | circa 2,26 $ | circa 5,07 $ |
| Totale mensile | circa 3,3 $ (circa 3 €) | circa 7,0 $ |

Cambio euro/dollaro non verificato: usare il cambio del giorno di pagamento.

Con un prepagamento di 5 $ si coprono circa 1,5 mesi di caso base. Il rischio reale è il caso peggiore con audio fatturato a parte e output più lungo del previsto. Per questo serve il contatore nell'app.

## Dubbi aperti
1. Minimo di prepagamento: 5 $ o 10 $? Verificare in AI Studio.
2. Il cap di progetto blocca davvero, o può sforare con batch? Fare una prova con 1 $ di cap.
3. Il crediti Google Cloud da 300 $ non valgono per l'API Gemini Developer [NV, da file 05]. Non contarli.
4. Il token count reale va misurato: fare una chiamata di prova con un video di 60 s e leggere `usageMetadata` nella risposta.
5. Termini UE/SEE e free tier: vedi file 05, sezione 1. Resta da leggere la versione attuale dei termini in pagina.

## Fonti (URL, snippet o pagine di terze parti)
- Billing (snippet, versione recente): https://ai.google.dev/gemini-api/docs/billing
- Prezzi (snippet): https://ai.google.dev/gemini-api/docs/pricing
- Rate limits (snippet): https://ai.google.dev/gemini-api/docs/rate-limits
- Media resolution (snippet): https://ai.google.dev/gemini-api/docs/media-resolution
- Token (snippet): https://ai.google.dev/gemini-api/docs/tokens
- Spend caps Google Cloud (snippet): https://docs.cloud.google.com/billing/docs/how-to/budgets-spend-caps
- Budget solo avvisi, Firebase (snippet): https://firebase.google.com/docs/projects/billing/spend-caps
- Annuncio prepagamento (non letto): https://blog.google/innovation-and-ai/technology/developers-tools/prepay-gemini-api/
- Forum, cap superato e 429 (snippet): https://discuss.ai.google.dev/t/gemini-api-429-monthly-spending-cap-exceeded-despite-tier-1-and-prepaid-balance/179506
- Forum, cap superato con crediti (snippet): https://discuss.ai.google.dev/t/api-blocked-spending-cap-exceeded-even-with-credits-available/141602
- IVA e fattura Italia (snippet): https://docs.cloud.google.com/billing/docs/resources/vat-overview
- Prezzi Flash-Lite, terze parti: https://openrouter.ai/models/google/gemini-3.1-flash-lite-20260507
