# Controllo qualità automatico dei video generati (2026-12-06)

- **Data:** 2026-12-06
- **Autore:** agente `esperto-video-ai`. Nessun sotto-agente: in questa sessione mancava lo strumento.
- **Metodo:** 2 ricerche web (snippet) e lettura di `google-gemini/gemini-skills` (3/12/2026) per la Decisions API.

## Sintesi
1. **I modelli visione-linguaggio da soli non bastano.**
   - FormCoach (arXiv 2508.07501): il modello migliore trova poco più di metà degli errori reali di tecnica (accuratezza 58,2) [NV, snippet dell'articolo].
   - arXiv 2604.08294 (Gemini 3.1 Pro, Qwen3-VL, InternVL3.5): i modelli "descrivono la forma ideale invece di guardare" [NV].
2. **Domande chiuse, non giudizi aperti.** Google ha una **Decisions API** con `gemini-decision-1` [V]:
   - endpoint `POST /v1beta/decisions`;
   - da 1 a 1.000 domande sì/no (`noul`), a scelta (`choice`) o con punteggio su rubrica (`score`);
   - input testo, immagini, **video**, audio o PDF;
   - risposta in **probabilità calibrate** con `confidence`, 0 token in uscita.

   È fatta per un controllo con soglia: per esempio "P(squat sotto il parallelo) ≥ 0,8". Il prezzo non è stato trovato [NV].
3. **Misura oggettiva:** MediaPipe Pose, in JavaScript nel browser dell'app, calcola gli angoli di ginocchio e anca. ATG.AI, un giudice di profondità dello squat basato sulla visione artificiale, dichiara l'87% su immagini singole, che **cala con le viste frontali e posteriori** [NV].
4. **Controllare le immagini prima del video costa meno.** I fotogrammi chiave sono immagini ferme: è più facile giudicarle (profondità, ginocchia, talloni, bilanciere sul mesopiede) e costano 100 volte meno di un video. Si spende per il video solo se i fotogrammi passano il controllo.
5. **Somiglianza del volto:** nessuno strumento di confronto biometrico gratuito sul Worker. Si può:
   - chiedere a Gemini un `score` 1–5 sulla somiglianza con le foto di riferimento [NV: affidabilità sconosciuta];
   - lasciare all'utente un pollice su o giù una volta sola, nel pilota.

## Domande proposte per lo squat (Decisions API, `noul`, soglia 0,8)
- `single_person`: c'è una sola persona, senza tagli né cambi di inquadratura?
- `camera_static_45`: la camera è ferma e a circa 45° di lato e di fronte?
- `one_rep`: la persona fa esattamente una ripetizione completa (scende e risale una volta)?
- `depth`: nel punto più basso la piega dell'anca è sotto la parte alta del ginocchio?
- `heels_flat`: i talloni restano a terra per tutto il tempo?
- `knees_track`: le ginocchia seguono la direzione delle punte, senza cedere verso l'interno?
- `bar_stable`: il bilanciere resta sulla parte alta della schiena, senza deformarsi né compenetrarsi col corpo?
- `anatomy_ok`: niente arti in più, dita deformate o parti che si trasformano?
- `same_person` (`score` 1–5): la persona è la stessa delle foto di riferimento?

## Fonti
- https://github.com/google-gemini/gemini-skills/blob/main/skills/gemini-api-dev/SKILL.md (sezione Decisions API) [V]
- https://arxiv.org/html/2508.07501v3 (FormCoach) [NV]
- https://www.emergentmind.com/papers/2604.08294 [NV]
- https://openaccess.thecvf.com/content/CVPR2026W/SAUAFG/supplemental/Monte_e_Freitas_Can_Vision_Language_CVPRW_2026_supplemental.pdf [NV]
- https://github.com/RanGlad12/ATG.AI [NV]
