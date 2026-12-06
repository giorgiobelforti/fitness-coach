# 30 - Coach e divulgatori YouTube italiani basati sulle prove

Data: 2026-12-04. Ricercatore: `ricercatore-social`. Legenda: [V] = verificato su fonte; [NV] = non verificato.

## Sintesi
- Ho usato 11 ricerche web su 15 e 0 WebFetch utili: vidiq.com e youtube.com non sono raggiungibili da questa sessione (DNS bloccato). Quindi i dati di YouTube sono solo da siti terzi e snippet di ricerca.
- Non ho trovato 15-20 canali verificati. Ne ho trovati circa 10 con qualche dato, quasi tutti [NV]. Non riempio la lista con nomi senza prove.
- L'unico ID canale confermato da una fonte terza è quello di **Project inVictus** (UCV98ClDjqDGivOysGHFHEhw, coincide con l'URL vidIQ). Gli altri ID in `worker/src/creators.ts` restano [NV].
- Nutrizione e fisioterapia italiane divulgative: nessun nome solido con dati verificati. Restano aperte.
- Nessun canale è da attivare in app prima di una verifica con la YouTube Data API (il Worker può farlo dall'handle).

## Tabella dei candidati

| Nome | Handle / canale | channel_id | Iscritti (fonte, data) | Qualifiche | Frequenza / Shorts | Conflitti di interesse | Punteggio 1-5 |
|---|---|---|---|---|---|---|---|
| Project inVictus (ipertrofia, dieta) | @project_invictus [NV, da creators.ts] | UCV98ClDjqDGivOysGHFHEhw [V terza fonte] | circa 491K (vidIQ, dato del 2025-04-24) [NV attuale] | Non verificate [NV] | circa 2 video a settimana, tutorial [V, descrizione scrapata] | Vende guide, programmi e percorsi (Academy inVictus) [V] | 3 |
| Dario Bressanini | @dariobressanini [NV] | UCJphwa8Wsgzsm1zJS4sm-mA [NV, da creators.ts, non confermato] | circa 455K (Net Worth Spot, sito terzo) [NV] | Chimico degli alimenti, Univ. Insubria [NV, da creators.ts] | n.d. | Non rilevati in questa ricerca [NV] | 4 |
| Raffaele Scarabelli (@beardedscara) | Instagram @beardedscara [V stampa]. YouTube non confermato [NV] | UCWhoPXcEJRPWxtIwjSGgpug [NV, da creators.ts] | n.d. Su Instagram circa 2,5 milioni [V stampa] | Laurea magistrale in Chimica e tecnologie farmaceutiche, seconda laurea in Scienze della nutrizione umana [V stampa] | Circa 3 post a settimana su Instagram [V stampa] | Un articolo su di lui è contenuto sponsorizzato [V]. creators.ts parla di "integratori": verificare se li vende [NV] | 3 |
| Massimo Defilippo (Fisioterapia Rubiera) | Canale "Fisioterapiarubiera" [V] | UC07oVI2ryaInPkaQzN-NMHQ [NV, dall'URL vidIQ] | circa 245K (vidIQ, aprile 2025) [NV attuale] | Fisioterapista, osteopatia, kinesiologia applicata [V, dichiarato] | 698 video [V, vidIQ] | Metodo proprio "Terapia Manuale Dolce"; disclaimer: non sostituisce la visita [V] | 2 |
| Filippo d'Albero (NERD Training) | Canale YouTube in italiano sulla scienza dell'allenamento [V snippet] | n.d. | n.d. | Laurea non trovata [NV] | n.d. | n.d. | 3 (provvisorio) |
| Massimo Pegoretti (coach, RUN2U) | Show RUN2U di Oasport [V] | n.d. | n.d. | Coach di atletica, metodo dietro i record di Yeman Crippa [V] | n.d. | n.d. | da verificare |
| Personal Running Coach | Canale YouTube italiano sulla corsa [V snippet] | n.d. | n.d. | Non verificate [NV] | Video lunghi su allenamento, alimentazione, recupero [V snippet] | Offre coaching a pagamento [V] | 2 |
| Federico Di Re (Bodybuilding Scientifico) | Podcast con questo nome [V]. YouTube non confermato [NV] | n.d. | n.d. | Dottorato non verificato [NV] | n.d. | n.d. | da verificare |
| Denise Dellagiacoma | Yoga [V] | n.d. | circa 144K (Heepsy, classifica vecchia) [NV] | Non verificate. Yoga Academy con oltre 5.000 studenti [V] | n.d. | Scuola a pagamento [NV] | 2 |
| Michela (Miyoga, yoga con Michela) | Canale yoga in italiano, lezioni gratuite [V] | n.d. | n.d. (un dato di 35,3K non è chiaro se sia suo) [NV] | Non verificate | n.d. | Non rilevati [NV] | da verificare |

**Non inclusi:**
- Walter Antonucci: nessun risultato su YouTube. Il nome simile trovato (Walter Amante, biologo nutrizionista) non ha canale YouTube nei risultati [NV].
- Pietro Boselli: PhD in ingegneria, creator lifestyle (già escluso in file 24).
- Physiotutors: piattaforma di corsi per fisioterapisti, non divulgazione per il pubblico [V].
- Roberta (Deepso, mobilità): nessun numero di iscritti [NV]. Da controllare in una sessione successiva.

## Dettagli

**Project inVictus.** È il riferimento italiano più grande nell'ipertrofia. Ha guide gratuite con video embedded (2026) e prodotti a pagamento. Il dato degli iscritti viene da un sito terzo di aprile 2025. Il rischio principale è commerciale: la maggior parte dei contenuti porta a guide o programmi venduti.

**Dario Bressanini.** Chimico degli alimenti, scrive spesso contro le bufale alimentari. Non è dietista e non è medico: ottimo per la scienza degli alimenti, meno per le diete individuali. Dati degli iscritti da fonte terza [NV].

**Raffaele Scarabelli.** Le qualifiche (chimica farmaceutica e scienze della nutrizione) risultano da una stampa locale. Il suo lavoro più visibile è Instagram. Un articolo di Il Dolomiti è sponsorizzato: va letto con cautela. Prima di usarlo serve controllare il Canale YouTube e se vende integratori.

**Massimo Defilippo.** Fisioterapista con un metodo proprio ("Terapia Manuale Dolce"). Il canale ha un disclaimer medico. Il metodo non è una linea guida standard: punteggio basso finché non si verifica l'evidenza.

**Gruppo corsa e yoga.** Ci sono canali e coach italiani, ma i dati di iscritti e credenziali sono quasi tutti [NV]. Nessuno è da attivare ora.

## Novità e tendenze
- Le classifiche italiane (Heepsy, HypeAuditor, vidIQ) misurano follower, non la qualità scientifica. Le ho usate solo per trovare nomi.
- Il sito Heepsy aggiorna la classifica ogni mese: utile per trovare nuovi nomi, ma va sempre verificato.
- Restano vuoti: nutrizione con dietisti italiani su YouTube, fisioterapia divulgativa italiana, mobilità.

## Cosa consiglio
1. **Non attivare nessun nuovo creator ora.** Gli ID canale non sono verificati su YouTube, perché da questa sessione YouTube non si raggiunge.
2. **Verificare con la YouTube Data API** (chiave nel Worker, mai in questo repo) gli ID di Project inVictus, Bressanini, Scarabelli e Defilippo. Controllare iscritti, data dell'ultimo video e numero di Shorts.
3. **Ordine di priorità:** Bressanini (scienza) e Project inVictus (ipertrofia italiana, ma con filtro sui prodotti in vendita). Scarabelli e Defilippo solo dopo la verifica.
4. **Albi da controllare:** Albo dei biologi per Scarabelli; FNOFI per fisioterapisti; Albo dei dietisti per eventuali dietisti.
5. **Usare un profilo dedicato** per ogni verifica, mai l'account principale dell'utente.
6. **Prossimo passo:** nuova sessione con budget di ricerca per trovare dietisti e fisioterapisti italiani su YouTube, e chiedere all'utente di consentire vidiq.com e youtube.com nelle impostazioni di rete della sessione.

## Fonti
- https://www.projectinvictus.it/wp-content/uploads/2026/04/Allenamento-per-aumentare-la-massa-muscolare-Guida-Project-inVictus.pdf
- https://www.projectinvictus.it/wp-content/uploads/2026/04/Nutrizione-per-aumentare-la-massa-muscolare-Guida-Project-inVictus.pdf
- https://www.academyinvictus.it/wp-content/uploads/2024/01/inVictus-Trainer-Programma-23_24.pdf
- https://vidiq.com/youtube-stats/channel/UCV98ClDjqDGivOysGHFHEhw (dato del 2025-04-24, via risultato di ricerca)
- https://www.networthspot.com/dario-bressanini/net-worth/ (dato terzo)
- https://www.ilnordest.it/vivere-il-nord-est/sapori-e-territorio/raffaele-scarabelli-nutrizionista-fake-news-festival-udine-intervista-ctmbapy1
- https://www.ildolomiti.it/societa/2026/raffaele-scarabelli-nutrizione-social-alimentazione-influencer (contenuto sponsorizzato)
- https://vidiq.com/youtube-stats/channel/UC07oVI2ryaInPkaQzN-NMHQ (dato terzo, aprile 2025)
- https://www.heepsy.com/it/trova-influencer/youtube/yoga/italia
- https://www.greenme.it/salute-e-alimentazione/yoga/yoga-insegnanti-da-seguire-su-youtube-gratis/
- https://www.oasport.it/2026/11/massimo-pegoretti-il-metodo-dietro-i-record-di-yeman-crippa-run2u-49/
- https://www.my-personaltrainer.it/allenamento/vuoi-migliorare-i-tempi-nel-running-forse-dovresti-smettere-di-correre-veloce-e-rimanere-in-zona-2.html
- https://www.heepsy.com/en/find-influencers/youtube/gym/italy
