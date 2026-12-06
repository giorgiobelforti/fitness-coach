# Creator senza YouTube configurato: quanto perdiamo se non leggiamo Instagram

Data: 2026-12-04. Ricercatore: `ricercatore-social`. Ricerca web: 12 query, nessuna pagina aperta con successo (WebFetch bloccato: vidiq.com e invidious.tiekoetter.com non risolvono dall'ambiente).

## Sintesi
- La premessa della richiesta è in parte sbagliata: in `worker/src/creators.ts` **Dr. Ariele Foster** (`UCYcuWaNJvjEFrnq2sB9tN0g`) e **Eric Helms / 3DMJ** (`UC8fhb7upVSZ0q-zK5snR9BA`) hanno già un `youtubeChannelId`. Solo **Adam Meakins** e **Tom Walters (Rehab Science)** non hanno un canale YouTube nella lista.
- **Rehab Science** ha un canale YouTube grande (dato da snippet, circa 1,2 milioni di iscritti e 530 video [NV]). Perderemmo poco senza Instagram: il contenuto è già su YouTube.
- **Adam Meakins** non ha un canale YouTube verificato. Il suo materiale è soprattutto su Instagram, sito e podcast altrui: perderemmo di più.
- Nessun numero di reel al mese è verificato: gli snippet non lo dicono. Tutte le frequenze sotto sono [NV].

## Tabella

| Creator | YouTube (stato) | Podcast / blog / newsletter | Instagram | Reel/mese (stima) | Tipo di contenuto | Contenuto unico senza Instagram |
|---|---|---|---|---|---|---|
| Dr. Ariele Foster (`ariele-foster`) | Già configurato (`UCYcuWaNJvjEFrnq2sB9tN0g`). Nome canale in un indice: "Dr. Ariele Foster: Wellilo Physical Therapy + Yoga" [NV] | Ospite di vari podcast yoga (episodio segnalato a febbraio 2026). Blog e mentorship su yogaanatomyacademy.com. Corso su Udemy | @dr.ariele.foster (citato in podcast di febbraio 2026) | [NV] | Anatomia dello yoga, sicurezza delle posizioni, fisioterapia | **Medio**: il sito e i corsi sono suoi, ma i video brevi potrebbero essere solo su Instagram |
| Adam Meakins (`adam-meakins`) | Nessun canale verificato. Un elenco podcast dice "our YouTube" senza link | Molti podcast come ospite (BJSM, Barbell Medicine ep. 144, Mindstrong, altri). Articoli su physio-network.com. Corsi a pagamento su Cademy | @adammeakins (confermato da più elenchi). Sito thesports.physio | [NV] | Educazione su miti della fisioterapia, spalla, dolore, forza | **Medio-alto**: non ha un canale YouTube, Instagram è una delle sue vie principali |
| Tom Walters (Rehab Science) (`rehab-science`) | Canale youtube.com/rehabscience, grande (1,2 mln iscritti, 530 video, dato da snippet di vidIQ, data novembre 2026 [NV]). Non ancora in creators.ts | Podcast "Rehab Science with Tom Walters" su Apple, Spotify, Libsyn, Castbox, Audible. Episodi visti fino a luglio 2025. Substack @rehabscience. Libro | @rehabscience: 740 000 (podcast, data non chiara) oppure più di 1 mln (intervista 2024). Conflitto dei dati | [NV] | Esercizi di riabilitazione, dolore, infortuni comuni (descrizione del libro e del canale) | **Basso**: il materiale principale è su YouTube e podcast. I reel probabilmente sono tagli dei video lunghi [NV] |
| Eric Helms / 3DMJ (`team-3dmj`) | Già configurato (`UC8fhb7upVSZ0q-zK5snR9BA`). Il podcast 3DMJ è su YouTube (elenco Apple) | Ospite di podcast (Longevity Muscle, Sigma Nutrition, Barbell Shrugged). Podcast 3DMJ | @helms3dmj in creators.ts. Facebook e Threads non verificati | [NV] | Coaching, scienza di forza e dieta per natural | **Medio**: il podcast è già su YouTube. Non sappiamo quanto Instagram contiene di unico |

## Dettagli
- **Rehab Science**: il dato di 1,2 mln iscritti viene da uno snippet di un sito di statistiche. Non ho potuto aprire la pagina (WebFetch bloccato). Non ho trovato l'ID del canale YouTube. Per aggiungerlo serve la YouTube Data API: il Worker può risolvere l'handle `@rehabscience`.
- **Meakins**: nessun risultato conferma un canale YouTube suo. Un elenco podcast lo cita solo come "our YouTube" [NV].
- **Ariele Foster e Helms**: gli ID in `creators.ts` non li ho potuti verificare aprendo YouTube (dominio bloccato). Vale la pena controllare che puntino al canale giusto.
- Nessun dato su frequenza di pubblicazione è stato trovato in fonti aperte. Per i reel serve una misura diretta, ad esempio con l'Instagram del profilo o con un servizio di dati.

## Novità e tendenze
- Molti fisioterapisti e nutrizionisti pubblicano lo stesso contenuto su YouTube, podcast e Instagram. Leggere solo uno dei tre canali copre quasi sempre la stessa sostanza [NV].
- Per Meakins e per altri creator UK, Instagram è spesso il canale principale di tutorial brevi [NV].

## Cosa consiglio
1. **Rehab Science**: aggiungere `youtubeHandle: '@rehabscience'` in `worker/src/creators.ts`. Il Worker risolve l'ID con la Data API. Perdiamo poco senza Instagram, quindi la priorità è bassa.
2. **Adam Meakins**: lasciarlo solo su Instagram (già configurato). Serve un accesso diretto a Instagram per leggere i suoi contenuti. È il caso in cui Instagram conta di più. Valutare anche il feed del suo sito come alternativa, se esiste [NV].
3. **Ariele Foster e Helms**: confermare gli ID YouTube già presenti, poi tenere YouTube come canale principale e Instagram come secondario.
4. Per ogni creator misurare la frequenza reale dei reel prima di decidere (conteggio di 30 giorni su Instagram). Questo dato manca in tutte le fonti trovate.
5. Non usare il profilo principale dell'utente per leggere questi account. Il costo resta quello dei servizi già valutati nei dossier 11, 13 e 14.

## Fonti
- Indice e file di Ariele Foster su podcast: podbean e libsyn (episodio di febbraio 2026), yogaanatomyacademy.com, udemy.com/user/ariele2/
- Adam Meakins: physio-network.com/author/adammeakins, thesports.physio (citato), cademy.io/adam-meakins, podcast BJSM e Barbell Medicine (metacast.app ep. 144)
- Rehab Science: podcasts.apple.com/podcast/id1739448499, directory.libsyn.com (Rehab Science), substack.com/@rehabscience, snippet vidiq.com (non aperto)
- Eric Helms: podcastrex.com/people/eric-helms, metacast.app (Longevity Muscle ep. 110), sigmanutrition.com/podcast/episode28/
- Le conferme sugli ID YouTube vengono da `worker/src/creators.ts`, non da fonti web.
