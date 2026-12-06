---
tipo: fonte
aggiornato: 2026-12-06
fonti: [raw/divisione-social/29-coach-youtube-internazionali.md]
stato: da-verificare
---

# Coach YouTube internazionali evidence-based

## In breve
- Trovati 27 candidati di canali YouTube in inglese (fisioterapisti, PhD, fisiologi). Quasi tutti da snippet e liste di terzi.
- YouTube, vidIQ e altri siti non erano raggiungibili: iscritti, frequenza e ID sono [NV], salvo dove indicato.
- I candidati più forti per il coach: National Institute on Aging (Go4Life), Rehab Science, Barbell Medicine, Dr. Alyssa Olenick.
- Per la nutrizione non è stato trovato un dietista YouTube solido: per ora non aggiungere canali nutrizionali inglesi.
- Un'analisi del 2023 (JISSN) trova bassa accuratezza nei video di nutrizione sportiva su YouTube.

## Dati chiave

| Dato | Valore | [V]/[NV] | Data |
|---|---|---|---|
| Candidati trovati | 27 (la riga 27 non è un nuovo candidato) | [V] | 2026-12-04 |
| Rehab Science, handle | @rehabscience; circa 1,2 M iscritti, 530 video | [V] handle, [NV] iscritti | 2026-12-04 (dato di nov 2026) |
| Barbell Medicine, handle | @barbellmedicine; circa 76K iscritti | [V] handle, [NV] iscritti | 2026-12-04 (dato 13 nov 2026) |
| Jeremy Ethier, ID | UCERm5yFZ1SptUEU4wZ2vJvw; circa 7,8 M iscritti | [V] | 2026-12-04 |
| Will Harlow (HT Physio), ID | UCXGeAZFwWu-zMxskaDuXjmg; circa 1,87 M iscritti | [V] da mirror, da verificare | 2026-12-04 (dato 2 nov 2026) |
| Dr. Stacy Sims, ID | UCPD55VPa1ZWx1a_nzWC2VJA; canale nato il 24/02/2025 | [V] solo ID, handle da cercare | 2026-12-04 |
| Doctor Jo | @AskDoctorJo; circa 2,2-2,4 M iscritti (terzi) | [NV] | 2026-12-04 |
| Dr Idz | ID UCoO_coPbYTbcev9vr-PGNcw; circa 13.694 iscritti | [V] da tracker | 2026-12-04 (snapshot ago 2026) |
| Nutrizione sportiva su YouTube | Bassa accuratezza; circa un quarto dei video presentato da dietisti | [V] articolo JISSN 2023 | 2023 |

## Per noi
- Nessun ID va inserito senza handle verificato. Il Worker riverifica l'ID dall'handle con la YouTube Data API.
- Aggiungere i candidati con `enabled: false` finché l'ID non è verificato.
- Ordine proposto: National Institute on Aging, Rehab Science (aggiungere solo l'handle al profilo esistente `rehab-science`), Barbell Medicine, Dr. Alyssa Olenick, Dr. Stacy Sims, Lauren Colenso-Semple, Doctor Jo, Alyssa Kuhn, Will Harlow, Mvmt.101.
- Creare righe in `worker/src/creators.ts` solo per Stacy Sims, Jeremy Ethier e Will Harlow, con `enabled: false` (vedi ondata 6).
- Rivedere Jeff Cavaliere e Jeremy Ethier: vendono programmi? Controllare le pagine dei canali.

## Contraddizioni e dubbi
- Dr Idz: il dossier 43 dice che non esiste un canale YouTube. Il tracker mostra un ID con 13.694 iscritti. Conflitto non risolto.
- Dr. Alyssa Olenick: ID UCW4CCAMyceAtaGVKhpUqcfQ da un URL di mirror, non verificato.
- National Institute on Aging: un archivio del 2020 esiste, ma un NIH dice che la campagna Go4Life è conclusa. Stato incerto [NV].
- Barbell Medicine, Rehab Science: ID non trovati. Mancano anche per Doctor Jo e Data Driven Strength.
- Jeff Cavaliere, Jeremy Ethier, Barbell Medicine: vendono programmi, ma il dato è [NV].
- Non trovati nella ricerca: Alyssa Kuhn, Lauren Colenso-Semple, Mvmt.101 (Michelle Edmison), Max Coleman (solo Instagram).

## Correzioni successive

### Ondata 6 (ID canali verificati)
- Stacy Sims: ID [V], handle da cercare. Il sito dice che il canale è nato il 24/02/2025.
- Jeremy Ethier: handle `@jeremyethier` e ID [V]. Il canale Shorts separato (circa 88K) non va confuso con quello principale.
- Will Harlow: handle `@HT-Physio` e ID da mirror [V], da verificare su YouTube.
- Dr Idz: ID già presente in `creators.ts`, non serve una riga nuova. Il dossier 43 va corretto.
- Rehab Science: handle [V], ID non trovato.
- Vidiq.com e nexlev.io non risolti: gli ID sono presi dai link nei risultati di ricerca, non dalla pagina YouTube.

## Pagine wiki collegate
- [YouTube](../entita/youtube.md), [Instagram](../entita/instagram.md)
- [Qualità dei consigli](../concetti/qualita-dei-consigli.md), [Creator](../creator.md)
- [Strategia social](../analisi/strategia-social.md), [Proposte app](../analisi/proposte-app.md)
- [Fonti da monitorare](../fonti-da-monitorare.md)

## Fonte grezza
[raw/divisione-social/29-coach-youtube-internazionali.md](../../raw/divisione-social/29-coach-youtube-internazionali.md)
