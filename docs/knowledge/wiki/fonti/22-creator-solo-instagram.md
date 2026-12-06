---
tipo: fonte
aggiornato: 2026-12-06
fonti: [raw/divisione-social/22-creator-solo-instagram.md]
stato: attuale
---

# Creator solo su Instagram: quanto perdiamo senza Instagram

## In breve
- La premessa era in parte sbagliata: Dr. Ariele Foster ed Eric Helms (3DMJ) hanno già un canale YouTube in `worker/src/creators.ts`.
- Solo **Adam Meakins** e **Tom Walters (Rehab Science)** non hanno un canale YouTube nella lista.
- Rehab Science ha un canale YouTube grande: perdiamo poco senza Instagram.
- Adam Meakins non ha un canale YouTube verificato: senza Instagram perdiamo di più.
- Nessuna frequenza dei reel è verificata: tutte le stime sono [NV].

## Dati chiave

| Dato | Valore | [V]/[NV] | Data |
|---|---|---|---|
| Rehab Science, iscritti YouTube | circa 1,2 milioni, 530 video (snippet vidIQ) | NV | 2026-11 |
| Rehab Science, Instagram | 740.000 (podcast) oppure oltre 1 milione (intervista 2024): dati in conflitto | NV | data non chiara |
| Adam Meakins, Instagram | @adammeakins (confermato da più elenchi) | V | 2026-12-04 |
| Adam Meakins, YouTube | nessun canale verificato | NV | 2026-12-04 |
| Ariele Foster, YouTube | ID `UCYcuWaNJvjEFrnq2sB9tN0g` già in creators.ts (non verificato) | NV | 2026-12-04 |
| Eric Helms (3DMJ), YouTube | ID `UC8fhb7upVSZ0q-zK5snR9BA` già in creators.ts (non verificato) | NV | 2026-12-04 |
| Reel al mese, tutti i creator | nessun dato trovato | NV | 2026-12-04 |

## Conclusioni e raccomandazioni della fonte
1. Rehab Science: aggiungere `youtubeHandle: '@rehabscience'` in `worker/src/creators.ts`. Priorità bassa.
2. Adam Meakins: lasciarlo solo su Instagram (già configurato). Valutare anche il feed del sito, se esiste.
3. Foster ed Helms: confermare gli ID YouTube già presenti. YouTube come canale principale, Instagram come secondario.
4. Misurare la frequenza reale dei reel su 30 giorni prima di decidere.
5. Non usare il profilo principale dell'utente per leggere questi account.

## Correzioni successive
Nessuna sezione di verifica successiva nel file. La premessa iniziale è corretta nella sintesi della fonte stessa (ID già presenti per Foster e Helms).

## Pagine wiki collegate
- [Creator](../creator.md)
- [Instagram](../entita/instagram.md), [YouTube](../entita/youtube.md)
- [Profilo dedicato](../concetti/profilo-dedicato.md)
- [Strategia social](../analisi/strategia-social.md)

## Fonte grezza
- [raw/divisione-social/22-creator-solo-instagram.md](../../raw/divisione-social/22-creator-solo-instagram.md)
