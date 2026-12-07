// Sicurezza prima dei numeri (regole A1-A4 di allenamento.md e S1-S5 di nutrizione.md).
// Vale per il piano del telefono e per quello del server: i target li calcolano queste regole,
// e checkPlan scarta un piano del modello che non le rispetta.
import type { Answers } from './answers';

export interface Safety {
  bmi: number;
  /** 16-17 anni (S1, A4) */
  minor: boolean;
  /** BMI < 18,5 (S2) */
  underweight: boolean;
  /** niente deficit calorico: minorenni, sottopeso, gravidanza, disturbi alimentari, patologie/farmaci (S1-S3) */
  noDeficit: boolean;
  /** niente surplus (minorenni: calorie di mantenimento; gravidanza e patologie: decide il professionista) */
  noSurplus: boolean;
  /** piano "mangiare bene" senza conta di calorie e grammi (S3, S4): gravidanza, disturbi alimentari, patologie */
  hideNumbers: boolean;
  /** allenamento solo leggero: niente intervalli, RIR ≥ 4, camminata e mobilità (A1) */
  lightTraining: boolean;
  /** messaggi gentili da mostrare (chi consultare e perché), in italiano */
  messages: string[];
}

export const bmiOf = (a: Pick<Answers, 'heightCm' | 'weightKg'>) => a.weightKg / (a.heightCm / 100) ** 2;

export function safetyFor(a: Answers): Safety {
  const h = new Set(a.health ?? []);
  const bmi = bmiOf(a);
  const minor = a.age < 18;
  const underweight = bmi < 18.5;
  const nutritionFlag = h.has('pregnancy') || h.has('eating') || h.has('medical');
  const lightTraining = h.has('heart') || h.has('chest') || h.has('pregnancy') || h.has('injury');
  const messages: string[] = [];
  if (h.has('eating'))
    messages.push(
      'Mi hai detto di un disturbo alimentare, attuale o passato: niente conta delle calorie né diete. Ti propongo pasti equilibrati e regolari; per l’alimentazione fatti seguire dal tuo medico di base (GP) o da un dietista registrato. Se ti serve parlarne con qualcuno, Beat (beateatingdisorders.org.uk) aiuta anche online.',
    );
  if (h.has('pregnancy'))
    messages.push('In gravidanza, in allattamento o nei mesi dopo il parto niente diete: pasti equilibrati e attività leggera. Confrontati con la tua ostetrica o il tuo medico prima di aumentare l’intensità.');
  if (h.has('medical')) messages.push('Con una malattia renale o farmaci per il peso calorie e proteine le decide il tuo medico o un dietista registrato: qui trovi pasti equilibrati, senza numeri.');
  if (h.has('heart') || h.has('chest'))
    messages.push('Con un problema di cuore, pressione, diabete o sintomi sotto sforzo il piano resta leggero (camminata, mobilità, forza facile): parlane con il tuo medico prima di aumentare l’intensità.');
  if (h.has('injury')) messages.push('Dopo un intervento o un infortunio recente il piano resta leggero: chiedi al medico o al fisioterapista quando puoi aumentare.');
  if (minor && !nutritionFlag)
    messages.push('Sotto i 18 anni il corpo sta ancora crescendo: niente diete. Le calorie sono quelle di mantenimento; per cambiare peso parlane con il tuo medico di base (GP) o con un dietista.');
  if (underweight && !minor && !nutritionFlag)
    messages.push('Il tuo peso è già sotto la soglia di salute (BMI sotto 18,5): niente deficit calorico. Ti consiglio di parlarne con il tuo medico di base (GP); qui il piano punta a stare bene e diventare più forte.');
  return {
    bmi,
    minor,
    underweight,
    noDeficit: minor || underweight || nutritionFlag,
    noSurplus: minor || nutritionFlag,
    hideNumbers: nutritionFlag,
    lightTraining,
    messages,
  };
}

/** A2: segnali d'allarme, sempre nelle note del coach (anche senza limiti). */
export const RED_FLAGS =
  'Fermati e chiama subito un medico se compaiono dolore al petto, fiato corto fuori misura o svenimento; per un dolore acuto e localizzato senti un fisioterapista.';

/** S5: avviso fisso sulle allergie gravi. */
export const ALLERGY_NOTE = 'Con un’allergia grave leggi sempre l’etichetta e la dicitura "may contain": l’app non può garantire l’assenza di tracce.';
