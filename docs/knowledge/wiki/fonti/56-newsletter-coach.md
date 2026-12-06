---
tipo: fonte
aggiornato: 2026-12-06
fonti: [raw/divisione-social/56-newsletter-coach.md]
stato: attuale
---

# Newsletter gratuite dei coach evidence-based (EN e IT)

## In breve
- Quasi tutte le newsletter dei coach evidence-based sono gratuite via email, ma il contenuto forte è nei piani a pagamento (MASS, Sigma Premium, Barbell Medicine Plus, Examine+, Attia Premium).
- Il feed RSS è il canale più semplice e gratuito, dove esiste (Substack, Ghost, beehiiv, WordPress).
- Per Stronger by Science, Barbell Medicine, Examine e Attia non è stato trovato un feed pubblico: resta solo la via email.
- L'idea "email dedicata + Cloudflare Email Worker" è fattibile e gratuita nel piano base, ma serve un dominio e il limite di CPU è stretto.
- Tutto da snippet: nessuna pagina aperta (DNS non risolto).

## Dati chiave

| Dato | Valore | [V]/[NV] | Data |
|---|---|---|---|
| Limite CPU Worker, piano Free | 10 ms per richiesta | [V] snippet Cloudflare | 2026-12-04 |
| Email Routing: dimensione messaggio | 25 MiB | [V] snippet Cloudflare | 2026-12-04 |
| Email Routing: regole e indirizzi | 200 per ciascuno | [V] snippet Cloudflare | 2026-12-04 |
| Invio email gratuito | solo verso indirizzi verificati | [V] snippet Cloudflare | 2026-12-04 |
| Email Sending gratuito da novembre 2026 | indicato da un blog terzo | [NV] | 2026-12-04 |
| Costo del dominio per l'email route | non verificato | [NV] | 2026-12-04 |
| Feed Substack | https://nome.substack.com/feed | [V] pattern | 2026-12-04 |
| Feed Ghost | /rss/ su ogni sito | [V] help Ghost | 2026-12-04 |
| Feed beehiiv | generato in Impostazioni, URL in .xml | [V] snippet | 2026-12-04 |
| Feed Kit | non confermato | [NV] | 2026-12-04 |
| Feed Stronger by Science, Barbell, Examine, Attia | non trovato | [NV] | 2026-12-04 |
| Sigma Nutrition | podcast con feed aperto, blog senza feed trovato | [V] snippet | 2026-12-04 |

## Per noi
- **Fase 1 (costo zero):** feed di Menno Henselmans, Rehab Science, Cameron Sepah, Rachel Pojednic, Muscle Hacking, Ultranerd, Elena Casiraghi, feed audio del podcast Sigma. Da verificare prima di aggiungerli.
- **Fase 2 (solo se serve):** Stronger by Science, Barbell Medicine, Examine, Attia, con email route. Chiedere prima all'utente se vuole pagare o restare sul gratuito.
- Iscriversi sempre con un indirizzo dedicato, mai con quello principale. Non usare token di feed a pagamento.
- Nel repo nessun testo di newsletter e nessun indirizzo email.

## Contraddizioni e dubbi
- Il testo completo nel feed non è garantito. [NV]
- Diritti d'autore sulle newsletter a pagamento: il coach può usare solo riassunto e link. [NV]
- Termini d'uso non letti per nessuna newsletter. [NV]
- Kit: il feed in uscita dell'archivio non è confermato, Kit usa il feed in entrata.
- Rehab Science: sottodominio Substack da verificare.

## Correzioni successive
- Nessuna correzione in questo file.

## Pagine wiki collegate
- [Podcast e newsletter](../entita/podcast-e-newsletter.md)
- [Fonti testuali RSS](../concetti/fonti-testuali-rss.md)
- [Termini e rischi legali](../concetti/termini-e-rischi-legali.md)
- [Opt-out TDM](../concetti/opt-out-tdm.md)

## Fonte grezza
- [56-newsletter-coach.md](../../raw/divisione-social/56-newsletter-coach.md)
