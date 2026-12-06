---
tipo: fonte
aggiornato: 2026-12-06
fonti: [raw/divisione-social/57-workers-ai-termini-limiti.md]
stato: attuale
---

# Workers AI: termini, limiti e deprecazioni

## In breve
- Workers AI è un'alternativa a Gemini per i contenuti pubblici dei creator. Cloudflare dichiara che non usa i dati del cliente per addestrare modelli [V].
- Il luogo di elaborazione non è dichiarato. Per l'UE serve una risposta scritta da Cloudflare.
- Piano gratuito: 10.000 neuroni al giorno. Oltre il limite la richiesta dà errore, senza addebito. Per usare di più serve Workers Paid.
- Modelli spenti: 18 tolti il 30 maggio 2026. MeloTTS risulta deprecato (prova dal vivo, errore 5028).
- Whisper large-v3-turbo costa circa 46,7 neuroni al minuto. Conta la durata, non il peso del file.

## Dati chiave

| Dato | Valore | [V]/[NV] | Data |
|---|---|---|---|
| Addestramento con dati del cliente | No, per Workers AI | [V] | 2026-12-04 |
| Conservazione input e output (inferenza standard) | non conservati dopo la risposta | [V] | 2026-12-04 |
| Elaborazione in UE | non dichiarata | [V] assenza | 2026-12-04 |
| Piano gratuito | 10.000 neuroni al giorno, reset 00:00 UTC | [V] | 2026-12-04 |
| Workers Paid | 5 $/mese, poi 0,011 $ ogni 1.000 neuroni | [V] | 2026-12-04 |
| Rate limit ASR (Whisper) | 720 richieste al minuto | [V] | 2026-12-04 |
| Rate limit generazione testo | 300 richieste al minuto | [V] | 2026-12-04 |
| Modelli su Workers Paid, fatturazione standard | 20 richieste al minuto per modello | [V] | 2026-12-04 |
| Deprecazione di 18 modelli | avviso 2026-05-08, effetto 30 maggio 2026 | [V] changelog | 2026-05-08 |
| MeloTTS | deprecato, errore 5028 | [V] prova dal vivo | 2026-12-04 |
| Whisper large-v3-turbo | 46,7 neuroni al minuto (misurato su 60 s) | [V] prova dal vivo | 2026-12-04 |
| Dimensione richiesta Workers | 100 MB (Free/Pro), limite del dominio | [V] pagina Workers | 2026-12-04 |
| Incidente GLM-5.3 (dati di altri clienti) | da una sola fonte secondaria | [NV] | 2026-12-04 |

## Per noi
- Dati personali (peso, salute, nomi) restano su Gemini o sul telefono. Per i reel pubblici Workers AI è accettabile.
- Non usare modelli nella lista delle deprecazioni, né modelli a pagamento se si vuole restare gratis.
- Il Worker deve gestire l'errore 5028 e passare a un modello di riserva.
- Piano B gratuito: Whisper più gemma-4-26b-a4b-it su pochi fotogrammi. Da testare con una chiamata reale.
- Controllare il changelog Workers AI ogni mese.

## Contraddizioni e dubbi
- MeloTTS: la ricerca lo dava come non confermato (data 20 novembre). La prova dal vivo lo conferma [V]. Il punto della ricerca è superato.
- Una fonte terza parla di 24 modelli spenti il 20 novembre 2026: non confermato.
- Licenze dei modelli (Llama, Gemma, Whisper, Clef): non verificate sulla pagina del modello. [NV]
- Clef "research preview": nessun termine separato trovato.
- Timeout e dimensione massima per richiesta Workers AI: non trovati.
- La revisione (dossier 61) riporta 46,6 neuroni al minuto per Whisper, la prova dal vivo dà 46,7.

## Correzioni successive
- **Prove dal vivo del capo divisione (2026-12-04):** MeloTTS è deprecato [V]. La chiamata ha dato l'errore 5028 con data 2026-11-20. Lezione: i modelli spariscono, e il Worker deve gestire l'errore.
- Il file 47 cita ancora gemma-3-12b-it come riserva: va tolto, è deprecato dal 30 maggio 2026.

## Pagine wiki collegate
- [Workers AI](../entita/workers-ai.md)
- [Gemini](../entita/gemini.md)
- [Crediti gratuiti](../concetti/crediti-gratuiti.md)
- [Trascrizione video](../concetti/trascrizione-video.md)
- [Termini e rischi legali](../concetti/termini-e-rischi-legali.md)
- [Costi](../costi.md)

## Fonte grezza
- [57-workers-ai-termini-limiti.md](../../raw/divisione-social/57-workers-ai-termini-limiti.md)
