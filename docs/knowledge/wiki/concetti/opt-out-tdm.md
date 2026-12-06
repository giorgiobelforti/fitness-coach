---
tipo: concetto
aggiornato: 2026-12-06
fonti: [raw/divisione-social/07-community-rischi.md, raw/divisione-social/62-via-del-consenso.md, raw/divisione-social/63-revisione-brief-v4.md, raw/divisione-social/64-verifica-brief-v5.md]
stato: da-verificare
---

# Opt-out TDM (riserva dei diritti sui contenuti)

## In breve
- Il TDM (text and data mining) è l'estrazione automatica di testo e dati da contenuti online. In Italia l'art. 70-quater della L. 633/1941 la ammette in generale, **salvo riserva** del titolare, espressa in forma leggibile dalle macchine [V snippet; testo della riserva non letto].
- Un sito o un feed può dichiarare la riserva in cinque posti: `robots.txt`, `/.well-known/tdmrep.json`, header HTTP, meta tag, termini. Il controllo va fatto **prima** di ogni recupero.
- Non abbiamo trovato un opt-out TDM dichiarato da Meta o da TikTok. Su Instagram e TikTok il controllo sui file reali resta da fare [NV].
- Non è un parere legale. Il controllo non garantisce che un crawler lo rispetti, e non dice nulla su contenuti già recuperati in passato.

## Dati chiave

| Dato | Valore | Fonte | [V]/[NV] | Data |
|---|---|---|---|---|
| Art. 70-ter L. 633/1941 | Estrazione per ricerca scientifica: **nessun opt-out** | 07 (commentari, snippet Brocardi) | [V] da due fonti secondarie; testo non letto | 2026-12-04 |
| Art. 70-quater L. 633/1941 | Estrazione generale, anche commerciale: ammessa **salvo riserva** | 07 | [V] snippet; testo della riserva non letto | 2026-12-04 |
| Art. 70-septies (L. 132/2025, art. 25) | Stesse regole di 70-ter e 70-quater per le estrazioni fatte con sistemi di IA | 07 | [V] snippet | 2026-12-04 |
| Direttiva 2019/790, art. 4 | Base del 70-quater; testo non letto (EUR-Lex non raggiungibile) | 07 | [NV] | 2026-12-04 |
| TDMRep | Specifica del W3C Community Group, rapporto finale CG-FINAL 2024-05-10. **Non è uno standard W3C** | 62, 07 | [V] | 2024-05-10 |
| File TDMRep | `/.well-known/tdmrep.json`: array di oggetti con tre proprietà | 62 | [V] | 2024-05-10 |
| Header HTTP di riserva | 07: `tdm-reservation: 1` e `tdm-policy`. 62: il nome non è confermato, la pagina tecnica usa "TDM-a" come esempio | 07 vs 62 | [V] per il meccanismo; [NV] per il nome | 2026-12-04 |
| Meta tag | `<meta name="tdm-reservation" content="1">`; `noai` proposto ma non standard | 07, 62 | [V] (natura non standard) | 2026-12-04 |
| Token Google-Extended | `User-agent: Google-Extended` + `Disallow: /` blocca l'uso per addestrare Gemini e per il grounding. Non cambia la ricerca Google e non è retroattivo | 07, 62 | [V] snippet; pagina Google non aperta | 2026-12-04 |
| Substack, "blocca AI" | Impostazione del creator: vale solo per gli strumenti che la rispettano | 62 | [V] snippet; pagina ufficiale non aperta | 2026-12-04 |
| Instagram / Meta | Opt-out TDM dichiarato: non trovato. Meta indica il robots.txt come canale. Opt-out AI: 8 passi, fonti in disaccordo | 07, 62 | [NV] | 2026-12-04 |
| TikTok | Opt-out TDM: non trovato. Opt-out AI: via impostazioni o modulo, 19 passi, clip per clip (studio di un vendor) | 07, 62 | [NV] | 2026-12-04 |
| robots.txt di instagram.com e tiktok.com | Non letti: non sappiamo se bloccano i crawler sui video | 07, 51 | [NV] | 2026-12-04 |
| Crawler maggiori e TDMRep | Nessuno ha pubblicamente promesso di rispettarlo come fa con il robots.txt | 07 | [NV] (guida di un vendor) | 2026-12-04 |
| IETF AIPREF | Bozze di preferenze AI in robots.txt e header. Nessuno standard | 62 | [V] bozze | 2026-12-04 |
| Codice di buone pratiche AI Act | Bozza di marzo 2025: i fornitori di modelli GPAI devono rispettare robots.txt. Versione finale non letta | 62 | [V] bozza | 2025-03 |

## Per noi
- **Ordine dei controlli**, prima di ogni recupero da blog, Substack, siti dei creator o feed:
  1. `robots.txt`: token `Google-Extended`, `GPTBot`, `CCBot` e `Disallow` sui percorsi che ci interessano;
  2. `/.well-known/tdmrep.json`;
  3. header HTTP della pagina;
  4. meta tag;
  5. termini del sito o della newsletter (cercare "AI", "training", "scrap", "crawl").
- **Se un segnale riserva il diritto, non si recupera.** Per ogni fonte si salvano data ed esito dei segnali (07, conclusione 7).
- Per YouTube, Instagram e TikTok non troviamo un opt-out TDM: il limite vero è contrattuale (vedi [termini e rischi legali](termini-e-rischi-legali.md)), non il TDM.
- Il silenzio o l'assenza di un file **non** sono un permesso. Se un creator dice no, i suoi video non si usano, anche senza un file di riserva (vedi [via del consenso](via-del-consenso.md)).
- Le regole in [proposte per l'app](../analisi/proposte-app.md) prevedono il controllo prima del fetch dei feed, con il registro di data ed esito.

## Contraddizioni e dubbi
- **Nome dell'header di riserva.** 07 lo dà come `tdm-reservation: 1`, confermato da W3C [V]. 62 dice che il nome non è confermato e che la pagina tecnica usa "TDM-a". 63 (n. 23) chiede di scrivere "da confermare". Da chiudere leggendo il report CG-FINAL 2024-05-10.
- **Priorità tra `tdmrep.json` e header.** Una fonte dice una cosa, un'altra la contraria. 07 la dà come non verificata [NV].
- **Correzione su 70-ter.** Il dossier 07 diceva "salvo opt-out". La verifica ha corretto: per la ricerca non c'è opt-out.
- **Riserva "leggibile da macchina" nei termini in linguaggio naturale.** C'è un solo riassunto (una sentenza tedesca), non verificato (07).
- **Come un crawler rileva la riserva.** Non ci sono fonti affidabili (07). Il nostro controllo è esplicito, non dipende dal crawler.
- **Il nostro uso rientra nel 70-quater o è fuori?** 62 dice che l'art. 70 non disciplina l'uso privato, e che gli articoli 71-sexies e seguenti non sono stati letti. Serve Normattiva e, prima di ogni uso diverso dal personale, un parere legale.
- **robots.txt di Instagram e TikTok**: non letti, quindi il blocco di CCBot sui video resta ignoto [NV].

## Collegamenti
- Pagine wiki: [termini e rischi legali](termini-e-rischi-legali.md), [via del consenso](via-del-consenso.md), [strategia social](../analisi/strategia-social.md), [classifica strade](../analisi/classifica-strade-accesso.md), [proposte per l'app](../analisi/proposte-app.md)
- Entità: [Instagram](../entita/instagram.md), [TikTok](../entita/tiktok.md), [YouTube](../entita/youtube.md), [Gemini](../entita/gemini.md)
- Fonti wiki: [07 community e rischi](../fonti/07-community-rischi.md), [62 via del consenso](../fonti/62-via-del-consenso.md), [63 revisione v4](../fonti/63-revisione-brief-v4.md), [64 verifica v5](../fonti/64-verifica-brief-v5.md)
- Fonti grezze: [07](../../raw/divisione-social/07-community-rischi.md), [62](../../raw/divisione-social/62-via-del-consenso.md), [63](../../raw/divisione-social/63-revisione-brief-v4.md), [64](../../raw/divisione-social/64-verifica-brief-v5.md)
