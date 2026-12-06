# 64 – Verifica del brief v5 (Divisione Social)

Data: 2026-12-04. Oggetto: `00-brief-capo-divisione.md` (v5). Il brief non è stato modificato.

## Metodo

- Controllati solo i punti con gravità **alta** in `61-revisione-brief-v3.md` (11 punti) e `63-revisione-brief-v4.md` (12 punti), per un totale di 23.
- Per ogni punto: verificata la presenza, nel brief v5, della correzione richiesta. Le righe si riferiscono al brief v5.
- Controllate le contraddizioni interne tra le sezioni 0, 0-bis, 0-ter e le sezioni 1–8.
- Controllati con ricerca testuale i file di progetto citati dalle revisioni: `docs/knowledge/costi.md`, `CLAUDE.md`, i dossier 05 e 44.
- Nessuna ricerca web. Nessuna modifica al brief.

Legenda:
- **Risolto**: la correzione è nel corpo del brief, dove serve, senza contraddizioni.
- **Parzialmente**: la correzione c'è solo in parte, oppure solo nelle appendici 0-bis/0-ter, mentre il corpo (§0–§8) dice ancora la versione vecchia.
- **Non risolto**: la correzione non c'è.

## Tabella dei punti alta

| # | Origine | Punto richiesto | Stato | Riga/sezione nel brief v5 | Nota |
|---|---|---|---|---|---|
| 1 | 61 n.1 | Costo TikTok/Clockworks sottostimato: ricalcolare, scrivere un intervallo non verificato | Non risolto | riga 180 (§3 Piano A, tabella costi) | Restano "TikTok ≈0,3–0,6 $" e "≈1,5 $/mese". Il dossier 45 dà 0,90–3,00 $ per 300 video e ≈2,10 $ per la variante pay-per-event. |
| 2 | 61 n.2 | Clockworks solo come riserva, con tetto e test prima dell'uso | Parzialmente | riga 44 (§0.4), riga 172 (§3 guardie), riga 214 (§4.5), riga 86 (0-ter) | Il tetto per run c'è (riga 172). Clockworks resta la fonte TikTok del Piano A e dei sottotitoli. Il test "prima dell'uso" non c'è: il brief dice "da verificare alla prima run". |
| 3 | 61 n.3 | Cifre senza fonte: "1.000–2.000 reel/mese", "run-sync ≈0,003 $/post" | Parzialmente | riga 142 (§2 riga 2), riga 143 (§2 riga 3) | Il costo per post è marcato [stima]. "~2.000 reel" resta, ma come "massimo teorico". "run-sync" non ha fonte nei dossier. |
| 4 | 61 n.4 | Make Free: "1.000 crediti" e "15 minuti" marcati [NV] | Non risolto | riga 41 (§0.3), riga 70 (0-bis), riga 30 (costi.md) | Nel 0-bis i valori sono "confermati" con fiducia alta. Il brief si contraddice: riga 144 (§2) li marca [NV campi reali], riga 41 no. Il dossier 55 li dà [NV, fonti discordanti]. |
| 5 | 61 n.5 | Togliere "lecite" e dichiarare che l'app Meta di Make/Windsor è [NV] | Parzialmente | riga 40 (§0.3) | "Lecite" è stato tolto da §0.3. Resta "Entrambi usano Business Discovery con la propria app approvata da Meta" come fatto. La [NV] c'è solo per Windsor, sul piano Free. |
| 6 | 61 n.6 | Pagina Facebook con profilo separato, mai quello personale; rischio residuo scritto | Parzialmente | riga 40 (§0.3), riga 69 (0-bis), riga 87 (0-ter), §5 (righe 223–232) | 0-bis dice "profilo Facebook personale come amministratore" e "è una decisione dell'utente". 0-ter parla di "decisione esplicita". Manca la proposta del profilo separato. §5 non nomina Facebook. CLAUDE.md non è citato. |
| 7 | 61 n.7 | Riga 1 della tabella §2: "0 €" solo con free tier consentito | Risolto | riga 141 (§2 riga 1) | "0 € solo se il free tier è consentito, altrimenti ≈2–3 $/mese". |
| 8 | 61 n.8 | Allineare i documenti del progetto (CLAUDE.md, costi.md, dossier 05) o proporre l'aggiornamento | Parzialmente | 0-ter riga 90; `costi.md` righe 8, 19, 26–31 | `costi.md` ha una sezione "aggiornamento 2026-12-04 sera", ma la riga 8 dice ancora "Gemini free tier 0 € fino a 8 h", la riga 19 dice "Instagram oEmbed 0 €" e "Mac di casa 0 €". CLAUDE.md (principio 2) dice ancora "Gemini free tier". Il dossier 05 non ha la nota di superamento. |
| 9 | 61 n.9 | Segnare "superato" nei dossier con oEmbed consigliato (01, 04, 44, 47) | Non risolto | 0-bis riga 76 | Il brief annota il problema, ma nei dossier non c'è nessuna nota. Il "superata" di 44 riguarda un'altra voce (Page Public Metadata). |
| 12 | 61 n.12 | Piano B: "10–30 video/giorno" a basso volume, incoerente con dossier 28 | Risolto | riga 146 (§2 riga 5); riga 188, riga 192 (Piano B) | "Massimo 5 video per esecuzione, 2 esecuzioni a settimana". |
| 13 | 61 n.13 | `chrome-146` presentato come funzionante su Windows; togliere `macos-26` | Parzialmente | riga 115 (§1.7), riga 188 (Piano B) | Il Piano B marca [NV su Windows] e rimanda a `--list-impersonate-targets`. §1.7 dice ancora "`chrome-146:macos-26` funziona" con [V issue]. |
| 1 | 63 n.1 | Gemini dal Worker: errore 400 "location not supported" nel §0.1 | Parzialmente | riga 89 (0-ter), riga 170 (Piano A) | Il problema è in 0-ter e nel Piano A. Il §0.1 (righe 22–29) presenta ancora Gemini come "due vie lecite" senza questo limite. "Test prima di ogni scelta" non c'è. |
| 2 | 63 n.2 | Screenshot della didascalia letto con Gemini (dossier 42): va escluso dal free tier | Non risolto | nessuna riga | Il brief non cita il dossier 42 né lo screenshot. |
| 5 | 63 n.5 | `lurkapi` e `mu0i`: Free non verificato, test di 20 risultati prima di contarli | Parzialmente | riga 86 (0-ter), riga 183 (Piano A) | 0-ter li cita come "probabilmente non utilizzabili". §0.4 non li cita. Il Piano A dice "Sempre dentro i 5 $ gratuiti" come fatto. Il test non è previsto. |
| 7 | 63 n.7 | Estensioni Chrome nella sessione Instagram principale: escluse in §0.9 | Parzialmente | riga 87 (0-ter), riga 56 (§0.9) | Esclusione presente in 0-ter ("evitare"). §0.9 non la cita. Lo stesso §0.9 mette "browser agentici" tra le "strade verificate e scartate", pur dicendo "niente prove affidabili". |
| 8 | 63 n.8 | Pagina Facebook: proporre profilo separato nel §5 | Parzialmente | §5 righe 223–232; riga 87 (0-ter) | Vedi 61 n.6. La decisione esplicita dell'utente è scritta; la proposta di profilo separato in §5 no. |
| 11 | 63 n.11 | Windsor Free: API nel piano Free non verificata; uso manuale finché non provata; piano Claude a pagamento | Parzialmente | riga 40 (§0.3), riga 42 (§0.3 punto 3b), riga 144 (§2) | L'API Free è [NV] (riga 40). Mancano: uso manuale come alternativa, piano Claude a pagamento richiesto (dossier 25). La riga 42 "Windsor Free: 1 solo profilo di terzi" non è marcata [NV]. |
| 17 | 63 n.17 | Elaborazione Workers AI in UE non dichiarata; solo contenuti pubblici | Parzialmente | riga 88 (0-ter) | Il punto è in 0-ter. §0.2 (riga 30) dice ancora "a costo zero" senza riserva. Il Piano A (riga 170) usa Workers AI senza riserva. §0.1 (righe 25–28) lo indica come via "lecita" per tutta l'app. "Chiedere a Cloudflare per iscritto" non c'è. |
| 20 | 63 n.20 | Flash-Lite: allineare a ≈3,3 $/mese base e ≈7 $ peggiore, con tetto a 5 $ | Parzialmente | riga 26 (§0.1) "1,6–3 $"; riga 170 (Piano A) "1,6–3,3"; riga 141 (§2) "≈2–3 $"; riga 83 (0-bis) "≈3,3 $" | Il 3,3 è solo in 0-bis. Il corpo usa ancora 1,6–3. Il caso peggiore (≈7 $) e il tetto a 5 $ non ci sono. |
| 24 | 63 n.24 | RSS: togliere "lecite", "feed da verificare", "termini non letti", "mai token di abbonamento" | Parzialmente | riga 47 (§0.7); riga 205 (§3 Piano C) | "Lecite" resta, condizionata all'opt-out TDM. Il "mai token di abbonamento" non c'è. §3 Piano C (riga 205) cita ancora RP e Stronger by Science come blog utili, mentre §0.7 dice che non hanno feed. |
| 26 | 63 n.26 | ID YouTube di Sims, Ethier, Harlow: non verificati, controllare con la Data API prima di attivare | Risolto | riga 61 (§0.10) | "Con fonte (da riverificare con la Data API prima di attivarli)". |
| 30 | 63 n.30 | oEmbed escluso anche per Facebook e Threads (dossier 44 non vale) | Risolto | riga 76 (0-bis), riga 97 (§1.2) | "Vale il brief: fuori dalla pipeline" e cita 44 tra i dossier superati. |
| 36 | 63 n.36 | Aggiornare `costi.md` con Windsor 19 $/mese, Workers Paid per Inkling, Tunnel/Zero Trust, dominio per email route, Make senza [NV] | Parzialmente | `costi.md` righe 18–31 | Aggiunti Gemini, oEmbed, Make, Windsor Free, Media Transformations. Mancano Windsor Basic 19 $, Inkling (Workers Paid), Tunnel/Zero Trust, dominio per email. Make resta senza [NV]. Restano "Mac di casa 0 €" (riga 22) e "Instagram oEmbed 0 €" (riga 19). |

Conteggio: 4 risolti, 15 parziali, 4 non risolti (23 punti).

## Contraddizioni interne del brief v5 (sezioni 0, 0-bis, 0-ter contro 1–8)

| # | Dove | Contraddizione | Gravità |
|---|---|---|---|
| A | §0.1 righe 25–28 vs 0-ter riga 88 | §0.1 dice che Workers AI è una "via lecita" per tutta l'app (riga 29: "Riguarda tutta l'app"). 0-ter dice che l'elaborazione UE non è dichiarata e che non vanno mandati dati di salute personali. Il coach usa dati personali: la via non è valida come sostituto di Gemini per tutta l'app. | Alta |
| B | §0.2 riga 30 vs 0-ter riga 88 | "Workers AI può sostituire Gemini a costo zero" senza riserva, contro "non mandare dati di salute personali". | Alta |
| C | §0.1 riga 26, §2 riga 141, Piano A riga 170, 0-bis riga 83 | Quattro cifre diverse per Flash-Lite: 1,6–3, ≈2–3, 1,6–3,3, ≈3,3 $/mese. | Media |
| D | §0.4 riga 44 vs Piano A riga 183 e §4.5 riga 214 | §0.4 dice che gli attori a pagamento della community non girano sul Free, e che Clockworks "consuma il credito". Il Piano A conta su Clockworks dentro i 5 $ gratuiti. 0-ter lo dice "da verificare". | Alta |
| E | §0.7 riga 47 vs §3 Piano C riga 205 | §0.7: RP e Stronger by Science "non hanno un feed". §3 Piano C: "restano utili i blog (RP, Menno, Stronger by Science)". | Media |
| F | §2 riga 3 vs §3 Piano B riga 197 | Comando Rapido: "affidabilità Alta" in tabella, "fragile, non scaricare" nel Piano B. | Media |
| G | §2 riga 1 e Piano A riga 161 vs 0-ter riga 89 | La strada 1 (YouTube + Gemini via URL) è "affidabilità Alta, rischio nessuno", ma il Worker riceve 400 da Gemini. | Alta |
| H | §4.4 riga 213 e §7.4 riga 267 vs 0-bis riga 82 | "Dimensione massima non documentata: provare con 10–15 MB" contro "richieste fino a 100 MB". | Media |
| I | §0 riga 19 e §0.2 riga 30 vs §8 | §0 dice "4 prove dal vivo su Workers AI" e §0.2 cita prove per clef-omni, clef-flash e Gemma 4. §8 elenca solo catalogo, Whisper, melotts e Browser Rendering. | Media |
| J | §0.9 riga 56 | "Browser agentici" sono sotto "strade verificate e scartate", ma il testo dice "niente prove di lettura affidabile". | Bassa |
| K | §0.10 riga 63 vs §4 riga 221 | §0.10 chiama "fonti migliori" Scienze Motorie, ISS/CREA e Project inVictus. §4 dice "nessun profilo verificato". Project inVictus vende programmi (conflitto d'interesse non dichiarato). | Media |
| L | Intestazione, righe 3 e 8 | Titolo "v5", ma riga 3 dice "Aggiornato … v2" e riga 8 "dossier 01–24". I dossier arrivano a 65. | Bassa |
| M | §0.8 riga 48 vs §2 "Escluse" | Lo script esistente usa login con account secondario, mentre §2 esclude il login. Il Piano B dice di passare alla modalità anonima. | Bassa |

## Azioni proposte (da decidere, nessuna modifica fatta)

1. Aggiornare il corpo del brief (§0.1, §0.2, §0.4, §0.7, §0.9, §2 riga 1 e riga 3, §3, §4.4, §7.4) con le correzioni già scritte nelle appendici 0-bis e 0-ter.
2. Decidere con l'utente il profilo Facebook per la Pagina (punto 6 e 8), e la strada Gemini/Workers AI per i dati personali (contraddizioni A e B).
3. Allineare costi.md (righe 8, 19, 22, 30) e CLAUDE.md (principio 2).
4. Test prima di contare: lurkapi/mu0i e Clockworks sul piano Free; API Windsor sul piano Free; target `chrome-146` su Windows.
