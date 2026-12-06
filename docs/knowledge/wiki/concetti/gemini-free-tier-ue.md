---
tipo: concetto
aggiornato: 2026-12-06
fonti: [raw/divisione-social/05-trascrizione-video.md, raw/divisione-social/58-gemini-a-pagamento-guida.md, raw/divisione-social/31-youtube-accesso-gratuito.md, raw/divisione-social/61-revisione-brief-v3.md, raw/divisione-social/63-revisione-brief-v4.md, raw/divisione-social/64-verifica-brief-v5.md]
stato: da-verificare
---

# Gemini free tier e utenti in UE

## In breve
- I termini Gemini (copie archiviate del 2025) dicono che chi offre un client API a utenti in **SEE, Svizzera o Regno Unito** può usare **solo i "Paid Services"**. L'Italia è nel SEE.
- Sul free tier i contenuti servono a migliorare i prodotti Google e possono essere letti da revisori umani. Sul piano a pagamento questo non avviene.
- **Decisione del 2026-12-06:** l'utente ha attivato la fatturazione. Il free tier non è più la base dell'app.
- Il punto non è ancora chiuso: la versione attuale dei termini (23/03/2026) non è stata letta, e una FAQ di Google dice il contrario.

## Dati chiave

| Dato | Valore | Fonte | [V]/[NV] | Data |
|---|---|---|---|---|
| Clausola SEE, Svizzera, UK | "developers may use only Paid Services" per client rivolti agli utenti | [05](../fonti/05-trascrizione-video.md) | [NV] copie archiviate del 25/09/2025 e del 07/10/2025 | 2026-12-04 |
| Attivazione della fatturazione | dal 17/10/2025 rende ogni uso un "Paid Service" ai fini dei dati | [05](../fonti/05-trascrizione-video.md) | [NV] | 2026-12-04 |
| Accesso API a pagamento | dal 18/12/2025 solo con progetto collegato a fatturazione attiva | [05](../fonti/05-trascrizione-video.md) | [NV] | 2026-12-04 |
| Versione attuale dei termini | 23/03/2026; testo su UE/SEE non letto | [05](../fonti/05-trascrizione-video.md) | [NV] | 2026-12-04 |
| Free tier, uso dei dati | sì, per migliorare i prodotti; revisori umani possono leggere | [05](../fonti/05-trascrizione-video.md) | [NV] | 2026-12-04 |
| Piano a pagamento, uso dei dati | nessun uso per migliorare i prodotti, secondo la sezione "Paid" dei termini | [05](../fonti/05-trascrizione-video.md) | [NV] | 2026-12-04 |
| FAQ di billing | dice che il free tier è disponibile in molte regioni, EEA incluso | [05](../fonti/05-trascrizione-video.md) | [NV] in conflitto con i termini | 2026-12-04 |
| Errore di località | 400 "User location is not supported", anche con fatturazione attiva (VPS nei Paesi Bassi) | [05](../fonti/05-trascrizione-video.md), [63](../fonti/63-revisione-brief-v4.md) | [NV] forum | 2026-12-04 |
| Prepagamento | 5 $ o 10 $; tetto di spesa per progetto consigliato 5 $ | [58](../fonti/58-gemini-a-pagamento-guida.md) | [NV] | 2026-12-04 |
| Costo stimato a pagamento | ≈3,3 $ al mese (base), ≈7 $ (peggiore); ≈1,6 $ nel dossier 05 | [58](../fonti/58-gemini-a-pagamento-guida.md) | [NV] stima | 2026-12-04 |
| IVA | 22% per clienti italiani, in via generale | [58](../fonti/58-gemini-a-pagamento-guida.md) | [NV] | 2026-12-04 |
| Free tier, limite osservato | 20 richieste al giorno (errore 429 nel progetto) | [log](../log.md) | [V] osservato | 2026-12-06 |

## Per noi
- **Con fatturazione attiva**, la clausola "solo Paid Services" è rispettata in linea di principio. Resta da leggere la versione attuale dei termini per confermarlo. Azione: aprire la pagina dei termini e registrare la data nel log.
- **Il free tier** non va usato per dati personali o di salute. Vale anche per le sperimentazioni.
- **Guardie di spesa** (dossier 58): progetto Google dedicato, prepagamento di 5 $, tetto di spesa di 5 $, contatore giornaliero nel Worker.
- **Riserva:** Workers AI (0 € entro i 10.000 neuroni al giorno), che non ha il problema dei termini UE ma non dichiara il luogo di elaborazione ([workers-ai](../entita/workers-ai.md)).
- **Per la strategia:** il punto non cambia il piano di fondo (YouTube + Gemini a pagamento per i reel pubblici). Cambia il costo: ≈2–3 $ al mese, con le cifre da verificare.

## Contraddizioni e dubbi
- **Costo mensile:** 1,6 $ (05) contro 3,3 $ (58). La strategia v5 usa ancora "1,6–3,3 $" e "≈2–3 $".
- **Minimo di prepagamento:** 5 $ o 10 $.
- **Termini UE:** la FAQ di billing e i termini archiviati non coincidono. La lettura della versione del 23/03/2026 non è stata fatta.
- **Il tetto di progetto** blocca davvero o può essere superato da batch e sessioni lunghe? Da provare con un tetto basso.
- **Località (400):** non è chiaro se la fatturazione lo risolva; i pareri del forum sono discordi.
- **Il numero 20 al giorno** del log nasce dall'errore reale del progetto. Gli altri numeri (40, 500, 1.500) sono aneddoti o osservazioni di altri periodi.

## Collegamenti
- Pagine wiki: [Gemini](../entita/gemini.md), [Workers AI](../entita/workers-ai.md), [YouTube](../entita/youtube.md)
- Concetti: [trascrizione-video](trascrizione-video.md), [crediti-gratuiti](crediti-gratuiti.md), [termini-e-rischi-legali](termini-e-rischi-legali.md)
- Analisi e operativi: [strategia-social](../analisi/strategia-social.md), [costi](../costi.md), [log](../log.md)
- Fonti: [05](../fonti/05-trascrizione-video.md), [31](../fonti/31-youtube-accesso-gratuito.md), [58](../fonti/58-gemini-a-pagamento-guida.md), [63](../fonti/63-revisione-brief-v4.md), [64](../fonti/64-verifica-brief-v5.md)
- Grezzi: [raw/divisione-social/05-trascrizione-video.md](../../raw/divisione-social/05-trascrizione-video.md), [raw/divisione-social/58-gemini-a-pagamento-guida.md](../../raw/divisione-social/58-gemini-a-pagamento-guida.md)
