---
tipo: fonte
aggiornato: 2026-12-06
fonti: [raw/divisione-social/40-nocode-moduli-pubblici.md]
stato: attuale
---

# 40 - Moduli no-code per leggere post pubblici di terzi

## In breve
- L'unica via ufficiale Meta per leggere caption e permalink di profili altrui è Business Discovery. Funziona solo per account Business o Creator pubblici, collegati a una Pagina Facebook [V, snippet].
- Zapier, Activepieces e IFTTT vedono solo il proprio account. Non servono per i post di terzi.
- Make Free con "Watch public user posts" è l'unico modulo gratuito che legge post di terzi. Limiti: 2 scenari attivi, intervallo di 15 minuti [NV].
- In ogni caso il collegamento passa da un account Business o Creator dedicato, mai da quello principale.
- L'approfondimento dell'ondata 6 conferma il quadro, ma il modulo Make non è stato provato dal vivo.

## Dati chiave

| Dato | Valore | [V]/[NV] | Data |
|---|---|---|---|
| Business Discovery | Solo account Business o Creator pubblici. Serve un account professionale nostro collegato a una Pagina | [V] (snippet) | 2026-12-04 |
| Make Free, piano | 1.000 crediti/mese; 2 scenari attivi; intervallo minimo 15 minuti; storico log circa 7 giorni | [NV] (concordante in più snippet) | 2026-12-04 |
| Make, modulo "Watch public user posts" | Nome confermato. Output (caption, permalink) non verificato | [V] nome. [NV] output | 2026-12-04 |
| Changelog Meta, `media_url` omesso | Per video con audio protetto da copyright, la risposta è 200 ma senza `media_url`. Usare `permalink` come riserva | [V] (snippet). Data: vedi Correzioni | Ottobre 2026 o 30/07/2026 |
| Business Discovery: campi media | `caption`, `permalink`, `timestamp` presenti. Assenti sui figli di un album | [V] (snippet Meta) | 2026-12-04 |
| Windsor.ai Free | 1 fonte, 1 account, storico 30 giorni. Due profili richiedono il piano Basic a 19 $/mese | [V] | 2026-12-04 |
| Zapier Free | 100 task/mese. Trigger a polling ogni circa 15 minuti. Solo account proprio | [V] (snippet) | 2026-12-04 |
| IFTTT Free | Controllo ogni ora. Richiede account business | [V] | 2026-12-04 |
| n8n, accesso per terzi | Accesso Standard vede solo account propri. Per account altrui serve Advanced Access (App Review) | [V] (snippet). Applicazione a Business Discovery: [NV] | 2026-12-04 |
| n8n su Windows | Dalla versione 3.0 si installa solo con Docker | [V] (snippet docs) | 2026-12-04 |

## Conclusioni e raccomandazioni della fonte
1. Make Free con "Watch public user posts": il solo modulo gratuito per post di terzi. Test su 1-2 creator Business o Creator pubblici, con un account IG dedicato collegato a Make. Costo 0 €, limite di 15 minuti.
2. Windsor.ai Free è il test più semplice per i dati pubblici, da fare dopo se Make non regge.
3. Dataslayer Free: da provare solo dopo aver confermato che il connettore Instagram Public è nel piano gratuito. Ora non è consigliato.
4. n8n con Business Discovery in HTTP Request: fattibile per avere il controllo, ma richiede un'app Facebook e codice. Da valutare se Make non basta.
5. Zapier, Activepieces e IFTTT non servono per i post di terzi.
6. Pipedream: da verificare solo se si preferisce un workflow a codice. Piano Free non chiaro.
7. Prima di costruire, aprire la pagina Business Discovery e il changelog Meta, non raggiungibili dalla sessione.

Ricetta per il test Make: creare un account Creator dedicato e una Pagina Facebook. Nel modulo, inserire lo username di un creator pubblico. Controllare nell'output `caption`, `permalink`, `media_type`, `timestamp`. Poi impostare 15 minuti e tenere un solo scenario attivo.

## Correzioni successive

**Approfondimento ondata 6 (2026-12-04).** Ha usato 15 ricerche e 5 pagine. Quasi tutti i fetch sono falliti (`make.com`, `developers.facebook.com`, `community.make.com` non risolvono).
- Nome del modulo Make confermato: "Watch public user posts", nella lista Media dell'app "Instagram for Business (Facebook login)".
- Meccanismo di Make: polling probabile [NV]. Community: trigger che non scatta, errori `Invalid user id (110)`, carousel con "Data Error" [NV].
- Make Free: 2 scenari attivi, storico log di circa 7 giorni (fonte G2). Piani a pagamento: da circa 9-12 $/mese, fonti discordanti.
- Windsor Free: campi dichiarati didascalia, tipo di media, data, permalink, like, commenti.
- Data del changelog Meta: la sezione principale dice 30 luglio 2026, l'approfondimento dice 5 ottobre 2026. **Date discordanti, da verificare.**
- Confronto Free: Make (0 €, pochi profili, nessuna App Review), Windsor (0 €, un profilo di terzi), n8n self-host (0 € più tempo, App Review probabile).

## Pagine wiki collegate
- [Make](../entita/make.md)
- [Windsor AI](../entita/windsor-ai.md)
- [Instagram](../entita/instagram.md)
- [Business Discovery](../concetti/business-discovery.md)
- [Profilo dedicato](../concetti/profilo-dedicato.md)
- [Termini e rischi legali](../concetti/termini-e-rischi-legali.md)

## Fonte grezza
[raw/divisione-social/40-nocode-moduli-pubblici.md](../../raw/divisione-social/40-nocode-moduli-pubblici.md)
