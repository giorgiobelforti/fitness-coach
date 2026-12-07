// Controllo degli esercizi di un piano rispetto alle risposte (C2 della revisione coach-allenamento).
// Vale per il piano del telefono e soprattutto per quello del modello sul server: un piano che lo viola è scartato.
// I nomi possono essere in inglese (catalogo) o in italiano (esercizi nuovi del modello): le espressioni coprono entrambi.
import type { Day, Plan } from '../planSchema';
import type { Answers, Equipment, Limit } from './answers';
import { safetyFor } from './safety';

interface Rule {
  ban: RegExp;
  /** varianti ammesse anche se il nome contiene una parola vietata */
  allow?: RegExp;
}

/** Limiti (E di allenamento.md): si tolgono carichi e posizioni che fanno male, non tutto il lavoro sulla zona. */
export const LIMIT_RULES: Record<Limit, Rule[]> = {
  knees: [
    { ban: /lunge|affond|bulgarian|bulgar|jump|salt[oi]|plyo|pistol|sissy|burpee|leg extension|estension[ei] (delle |per le )?gambe|split squat/i },
    { ban: /squat/i, allow: /box squat|high bench|panca alta|chair|sedia|sit[- ]to[- ]stand|wall sit|spanish/i },
    { ban: /leg press|pressa/i, allow: /reduced|partial|range ridotto|parziale|ridott/i },
  ],
  back: [
    { ban: /deadlift|stacco|good ?morning|barbell row|pendlay|bilanciere.*rematore|rematore.*bilanciere|back squat|front squat|squat.*bilanciere|overhead (barbell )?press|military|lento (avanti|in piedi)|standing (barbell )?press|sit-?ups?\b|crunch/i },
  ],
  shoulders: [
    { ban: /overhead|sopra la testa|military|shoulder press|\bdips?\b|barbell bench|panca.*bilanciere|pike|upright row|rematore alto|handstand|verticale|lento|behind the neck|dietro la nuca/i },
  ],
};

const NO_GYM = /barbell|bilanciere|cable|cavo|cavi|machine|macchina|pulldown|lat machine|leg press|pressa|leg curl|leg extension|smith|pushdown|face pull|trap bar|pull-?ups?|chin-?ups?|trazioni|sbarra/i;
/** Attrezzatura (R6, D5). */
export const EQUIPMENT_RULES: Record<Equipment, Rule[]> = {
  gym: [],
  dumbbells: [{ ban: NO_GYM }],
  bodyweight: [{ ban: NO_GYM }, { ban: /dumbbell|manubri|kettlebell|bench press|panca piana/i }],
};

/** Principiante (R7, D4): niente bilanciere pesante, varianti avanzate, trazioni libere. */
export const BEGINNER_RULES: Rule[] = [
  { ban: /deadlift|stacco/i, allow: /dumbbell|manubri/i },
  { ban: /back squat|front squat|barbell|bilanciere|pendlay|diamond|pike|pistol|bulgarian|bulgar|clean|snatch|muscle-?up|pull-?ups?|chin-?ups?|trazioni/i },
];

const hit = (name: string, rules: Rule[]) => rules.some((r) => r.ban.test(name) && !(r.allow && r.allow.test(name)));

/** Esercizi di forza e cardio della parte principale delle sedute (yoga e mobilità non si controllano). */
const mainWork = (d: Day) => d.exercises.filter((e) => e.section === 'main' && (e.kind === 'strength' || e.kind === 'cardio'));

/** Problemi degli esercizi. Lista vuota = esercizi accettabili. */
export function exerciseProblems(plan: Plan, a: Answers): string[] {
  const out: string[] = [];
  const safe = safetyFor(a);
  for (const d of plan.week) {
    let heavyHinges = 0;
    for (const e of mainWork(d)) {
      const where = `${d.weekday}: ${e.name}`;
      for (const l of a.limits) if (hit(e.name, LIMIT_RULES[l])) out.push(`${where} non va bene con il limite "${l}"`);
      if (hit(e.name, EQUIPMENT_RULES[a.equipment])) out.push(`${where} richiede attrezzi che non ci sono (${a.equipment})`);
      if (a.level === 'beginner' && hit(e.name, BEGINNER_RULES)) out.push(`${where} non è adatto a chi inizia`);
      if (/deadlift|stacco/i.test(e.name) && !/dumbbell|manubri/i.test(e.name)) heavyHinges++;
      if (e.kind === 'strength') {
        if (e.sets < 1 || e.sets > 5) out.push(`${where} con ${e.sets} serie (1-5)`);
        const m = /^(\d+)(?:\s*-\s*(\d+))?$/.exec(e.reps.trim());
        if (m && (Number(m[1]) < 5 || Number(m[2] ?? m[1]) > 20)) out.push(`${where} con ${e.reps} ripetizioni (5-20)`);
        if (!/RIR/i.test(e.cue)) out.push(`${where} senza RIR nel consiglio`);
        if (safe.lightTraining && !/RIR\s*[4-9]/i.test(e.cue)) out.push(`${where}: con lo screening di salute serve RIR 4 o più`);
      }
      if (safe.lightTraining && e.kind === 'cardio' && (e.sets > 1 || /interval|hiit|sprint|tabata|forte/i.test(`${e.name} ${e.cue}`)))
        out.push(`${where}: niente intervalli con lo screening di salute`);
    }
    if (heavyHinges > 1) out.push(`${d.weekday}: più di uno stacco pesante nella stessa seduta`);
  }
  return out;
}
