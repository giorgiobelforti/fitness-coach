---
tipo: fonte
aggiornato: 2026-12-06
fonti: [raw/divisione-social/64-verifica-brief-v5.md, raw/divisione-social/63-revisione-brief-v4.md, raw/divisione-social/61-revisione-brief-v3.md]
stato: attuale
---

# Verifica del brief v5 (dossier 64)

## In breve
- Verifica dei 23 punti di gravità alta: 11 da dossier 61 e 12 da dossier 63.
- Esito: 4 risolti, 15 parziali, 4 non risolti.
- Il corpo del brief (§0–§8) dice ancora in parte la versione vecchia. Le correzioni stanno nelle appendici 0-bis e 0-ter.
- Trovate 13 contraddizioni interne (A–M), 4 di gravità alta: Workers AI per dati personali (A, B), attori Apify sul Free (D), strada YouTube + Gemini (G).
- Nessuna ricerca web e nessuna modifica al brief.

## Dati chiave
| Dato | Valore | [V]/[NV] | Data |
|---|---|---|---|
| Punti verificati | 23 (11 da 61, 12 da 63) | [V] conteggio della fonte | 2026-12-04 |
| Esito | 4 risolti, 15 parziali, 4 non risolti | [V] conteggio della fonte | 2026-12-04 |
| Contraddizioni interne | 13 (4 di gravità alta) | [V] conteggio della fonte | 2026-12-04 |
| Costo TikTok/Clockworks | dossier 45: 0,90–3,00 $ per 300 video; ≈2,10 $ in variante pay-per-event. Il brief dice ancora "≈0,3–0,6 $" | [NV] | 2026-12-04 |
| Flash-Lite, costo | il brief usa 4 cifre diverse (1,6–3; ≈2–3; 1,6–3,3; ≈3,3 $). Dossier 58: ≈3,3 $ base, ≈7 $ peggiore | [NV] | 2026-12-04 |
| Gemini dal Worker | 400 "User location is not supported" da alcuni data center | [NV] | 2026-12-04 |
| Make Free | 1.000 crediti e 15 min: [NV] in dossier 55 ma "confermati" nel 0-bis | [NV] | 2026-12-04 |
| Windsor, API nel piano Free | non verificata; senza API il Worker non legge didascalie | [NV] | 2026-12-04 |
| Target yt-dlp `chrome-146` | su Windows: [NV] nel Piano B; §1.7 lo dà per funzionante | [NV] | 2026-12-04 |

## Conclusioni e raccomandazioni della fonte
- Aggiornare il corpo del brief (§0.1, §0.2, §0.4, §0.7, §0.9, §2 righe 1 e 3, §3, §4.4, §7.4) con le correzioni già scritte nelle appendici.
- Decidere con l'utente il profilo Facebook per la Pagina (punti 6 e 8) e la strada Gemini o Workers AI per i dati personali (contraddizioni A e B).
- Allineare `costi.md` (righe 8, 19, 22, 30) e `CLAUDE.md` (principio 2, che dice ancora "Gemini free tier").
- Test prima di contare i costi: `lurkapi`/`mu0i` e Clockworks sul piano Free; API Windsor sul piano Free; target `chrome-146` su Windows.

## Contraddizioni interne principali
- **A e B (alta):** Workers AI è indicato come via "lecita" e a costo zero per tutta l'app. Il dossier 57 dice che l'elaborazione in UE non è dichiarata e che non vanno mandati dati di salute personali.
- **D (alta):** il §0.4 dice che gli attori della community non girano sul Free. Il Piano A conta su Clockworks dentro i 5 $ gratuiti.
- **G (alta):** la strada YouTube + Gemini via URL è "affidabilità alta, rischio nessuno", ma il Worker riceve 400.
- **E (media):** RP e Stronger by Science sono "senza feed" nel §0.7 e "blog utili" nel Piano C.
- **F (media):** il Comando Rapido è "affidabilità alta" in tabella e "fragile" nel Piano B.
- **K (media):** Project inVictus è indicato come fonte migliore, ma vende programmi (conflitto d'interesse non dichiarato).

## Correzioni successive
- Verifica del brief v5 fatta in dicembre 2026, dopo le revisioni [61](../../raw/divisione-social/61-revisione-brief-v3.md) e [63](63-revisione-brief-v4.md). Nessuna correzione è ancora nel corpo del brief.

## Pagine wiki collegate
- [Gemini](../entita/gemini.md), [Workers AI](../entita/workers-ai.md), [Make](../entita/make.md), [Windsor.ai](../entita/windsor-ai.md), [Apify](../entita/apify.md)
- [TikTok](../entita/tiktok.md), [Instagram](../entita/instagram.md)
- [Gemini free tier UE](../concetti/gemini-free-tier-ue.md), [Profilo dedicato](../concetti/profilo-dedicato.md)
- [Strategia social](../analisi/strategia-social.md), [costi](../costi.md), [roadmap](../roadmap.md)

## Fonte grezza
[raw/divisione-social/64-verifica-brief-v5.md](../../raw/divisione-social/64-verifica-brief-v5.md)
