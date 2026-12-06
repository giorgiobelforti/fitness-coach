---
tipo: concetto
aggiornato: 2026-12-06
fonti: [raw/divisione-social/04-api-ufficiali.md, raw/divisione-social/07-community-rischi.md, raw/divisione-social/22-creator-solo-instagram.md, raw/divisione-social/25-windsor-ai-e-mcp-trascrizioni.md, raw/divisione-social/26-alternative-windsor.md, raw/divisione-social/38-browser-agentici.md, raw/divisione-social/50-fonti-pubbliche-marketer.md, raw/divisione-social/55-profilo-dedicato-guida.md, raw/divisione-social/61-revisione-brief-v3.md, raw/divisione-social/63-revisione-brief-v4.md, raw/divisione-social/65-piano-test-utente.md]
stato: da-verificare
---

# Profilo dedicato (Instagram e Facebook)

## In breve
- Per leggere i post pubblici dei creator con Business Discovery, Make o Windsor serve un profilo Instagram Creator (o Business) **dedicato**, creato a mano dall'utente. Non deve mai essere il profilo principale.
- Serve anche una Pagina Facebook collegata, e per crearla un profilo Facebook personale. Chi lo amministra è una decisione ancora aperta.
- Il rischio più probabile è il blocco dell'account dedicato. Non creare un secondo profilo se il primo viene limitato: si usa il ricorso e si aspetta.
- Nessuno script e nessun servizio deve creare account: i termini Instagram lo vietano.
- Le fonti Meta non si sono aperte dalla ricerca: quasi tutto viene da snippet.

## Dati chiave

| Dato | Valore | Fonte | [V]/[NV] | Data |
|---|---|---|---|---|
| Età minima Instagram | 13 anni | [55](../fonti/55-profilo-dedicato-guida.md) | [V] | 2026-12-04 |
| Chi può essere letto da Business Discovery | solo profili Business o Creator pubblici | [55](../fonti/55-profilo-dedicato-guida.md) | [V] snippet Meta | 2026-12-04 |
| Pagina Facebook per l'ID dell'account | necessaria (quasi tutte le fonti). Ufficiale [NV] | [55](../fonti/55-profilo-dedicato-guida.md) | [V] forum; Meta [NV] | 2026-12-04 |
| Profilo Facebook personale per creare la Pagina | richiesto | [55](../fonti/55-profilo-dedicato-guida.md) | [V] fonti terze; Meta [NV] | 2026-12-04 |
| Video selfie per profilo nuovo | obbligatorio nel 2026? | [55](../fonti/55-profilo-dedicato-guida.md) | [NV] | 2026-12-04 |
| Windsor Free: fonti e account | 1 fonte, 1 account, 30 giorni di storico. Se un profilo di terzi conta come fonte è incerto | [25](../fonti/25-windsor-ai-e-mcp-trascrizioni.md), [26](../fonti/26-alternative-windsor.md) | pagine [V]; terzi [NV] | 2026-12-04 |
| Make Free, intervallo minimo | 15 minuti | [55](../fonti/55-profilo-dedicato-guida.md) | [NV] (fonti discordanti) | 2026-12-04 |
| Campo `media_url` | può mancare anche per alcuni video | [55](../fonti/55-profilo-dedicato-guida.md) | [V] changelog | 2026-10 |
| Blocchi per automazioni | nessun dato ufficiale. Solo forum e blog | [55](../fonti/55-profilo-dedicato-guida.md) | [NV] | 2026 |
| Browser agentici | non usarli sulla sessione Instagram principale | [38](../fonti/38-browser-agentici.md), [strategia](../analisi/strategia-social.md) | [V] regola del progetto | 2026-12-04 |

## Per noi
- **Un solo profilo Creator dedicato**, con email nuova e nessun dato personale. Una sola Pagina Facebook, con nome di progetto ([Facebook e Threads](../entita/facebook-threads.md)).
- **Make Free come primo test:** 1 creator pubblico, 1 scenario attivo, controllo dei campi (caption, permalink, timestamp, media_type). Windsor Free solo come test parallelo, se Make non basta.
- **Vietato:** profili falsi o più profili personali, scraper, auto-follow, password condivise, account principale collegato a qualsiasi strumento.
- **Se il profilo viene limitato:** non crearne un secondo. Usare il ricorso di Instagram e aspettare.
- **Account principale:** mai. Vale per le estensioni Chrome, per i browser agentici e per Business Discovery ([38](../fonti/38-browser-agentici.md), strategia v5 0-ter).
- **Chiedere all'utente** quando serve: il `CLAUDE.md` dice che è disposto a creare profili dedicati, ma non vuole mai l'account principale.

## Contraddizioni e dubbi
- **Amministratore della Pagina:** il `CLAUDE.md` vieta l'account principale. Il piano di test (fase 3) chiede di amministrare la Pagina dal profilo personale ([65](../fonti/65-piano-test-utente.md)). La revisione v4 chiede un profilo separato ([63](../fonti/63-revisione-brief-v4.md), punto 8). La strategia v5 parla di "decisione esplicita dell'utente". Decisione ancora aperta.
- **Make e login Facebook:** il login Make passa dal profilo che amministra la Pagina. Lo stesso vincolo del punto precedente ([63](../fonti/63-revisione-brief-v4.md), punto 9).
- **Profilo Facebook personale:** può creare la Pagina senza rischi? [NV]
- **Windsor Free:** il piano conta anche i profili di terzi come account? [NV] ([25](../fonti/25-windsor-ai-e-mcp-trascrizioni.md)).
- **Campi di Make:** quali campi escono davvero dal modulo "Watch public user posts"? [NV] ([55](../fonti/55-profilo-dedicato-guida.md)).
- **Rischio di sospensione:** segnalato da forum e blog di fornitori, senza dati Meta. Il rischio è basso con volume basso, ma non c'è una fonte ufficiale ([04](../fonti/04-api-ufficiali.md), [07](../fonti/07-community-rischi.md)).
- **Make Free:** 1.000 crediti e 15 minuti sono "confermati" in una revisione ma [NV] nella fonte originale ([61](../fonti/61-revisione-brief-v3.md)).

## Collegamenti
- Pagine wiki: [Instagram](../entita/instagram.md), [Facebook e Threads](../entita/facebook-threads.md), [Make](../entita/make.md), [Windsor.ai](../entita/windsor-ai.md), [Creator](../creator.md).
- Concetti: [Business Discovery](business-discovery.md), [Termini e rischi legali](termini-e-rischi-legali.md), [Blocco IP datacenter](blocco-ip-datacenter.md).
- Analisi e operativi: [Strategia social](../analisi/strategia-social.md), [Piano test utente](../analisi/piano-test-utente.md), [Costi](../costi.md).
- Fonti: [55](../fonti/55-profilo-dedicato-guida.md), [25](../fonti/25-windsor-ai-e-mcp-trascrizioni.md), [26](../fonti/26-alternative-windsor.md), [63](../fonti/63-revisione-brief-v4.md), [65](../fonti/65-piano-test-utente.md), [50](../fonti/50-fonti-pubbliche-marketer.md).
- Raw: [55-profilo-dedicato-guida.md](../../raw/divisione-social/55-profilo-dedicato-guida.md), [63-revisione-brief-v4.md](../../raw/divisione-social/63-revisione-brief-v4.md), [65-piano-test-utente.md](../../raw/divisione-social/65-piano-test-utente.md).
