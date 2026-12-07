// Settimana di allenamento costruita dalle risposte. Regole del coach (brevi e verificabili, vedi
// docs/knowledge/wiki/analisi/primo-avvio.md):
// R1 Divisione dai giorni: 2 → full body A/B (lun, gio); 3 → full body A/B/C (lun, mer, ven);
//    4 → parte alta/bassa ×2 (lun, mar, gio, ven); 5 → alta/bassa + spinta/tirata/gambe (lun, mar, mer, ven, sab);
//    6 → spinta/tirata/gambe ×2 (lun–sab). La domenica è sempre riposo vero.
// R2 Esercizi principali dalla durata: 30 min → 3, 45 → 4, 60 → 5, 75 → 6 (più riscaldamento e defaticamento).
// R3 Serie: principiante 3 sui multiarticolari e 2 sui complementari; intermedio 3/3; esperto 4/3.
// R4 Ripetizioni: massa 8-10 / 10-15; dimagrire 10-12 / 12-15; ricomposizione 6-8 / 10-12 (principiante mai
//    sotto 8); forma 10-12 / 12-15.
// R5 Recupero: multiarticolari 90 s (principiante) / 120 s (intermedio) / 150 s (esperto); complementari 60 s per tutti (C12).
// R6 Attrezzatura: solo esercizi possibili con quello che c'è (palestra, manubri a casa, corpo libero).
// R7 Principiante: niente squat e stacco con il bilanciere: goblet squat, pressa, stacco rumeno con manubri.
// R8 Limiti: ginocchia → niente squat profondo, affondi, salti, leg extension (restano i quadricipiti tollerati, C1);
//    schiena → niente stacco, squat con bilanciere, rematore con bilanciere, lento in piedi (core antiestensione);
//    spalle → niente lento avanti, dip, panca con bilanciere, estensioni sopra la testa (manubri presa neutra, face pull).
// R9 Dimagrire e forma con sedute da 60 min o più: finale cardio IN AGGIUNTA alla forza (C5), moderato per chi inizia,
//    mai con lo screening di salute (A1).
// C1 Ginocchia: si tiene almeno un esercizio di quadricipiti tollerato (box squat, leg press a range ridotto, step-up basso,
//    wall sit) con la regola del dolore 3/10. C4 RIR scritto in ogni esercizio principale. D2 un solo stacco pesante per seduta.
// A1 Screening di salute con un sì: 2 serie, RIR 4, niente intervalli.
// R10 Progressione doppia scritta nel consiglio: al massimo delle ripetizioni in tutte le serie, +2,5 kg (+1-2 kg manubri).
// R11 Obiettivo "forma" con 4 giorni o meno: il sabato diventa yoga e mobilità (30 min).
import type { Day, Exercise, Weekday } from '../planSchema';
import { WEEKDAYS } from '../planSchema';
import type { Answers, Equipment, Limit } from './answers';
import { safetyFor } from './safety';

type Pattern = 'squat' | 'hinge' | 'single' | 'quads' | 'hpush' | 'vpush' | 'hpull' | 'vpull' | 'biceps' | 'triceps' | 'delts' | 'hams' | 'calves' | 'core';
interface Move {
  name: string;
  media: string;
  pattern: Pattern;
  eq: Equipment[];
  avoid?: Limit[];
  /** non adatto a chi inizia */
  notBeginner?: boolean;
  cue: string;
  /** tenuta in secondi invece delle ripetizioni (plank) */
  hold?: number;
  /** stacco o stacco rumeno col bilanciere: al massimo uno per seduta (D2 di allenamento.md) */
  heavyHinge?: boolean;
}

const ALL: Equipment[] = ['gym', 'dumbbells', 'bodyweight'];
const GD: Equipment[] = ['gym', 'dumbbells'];

/** Esercizi dal catalogo dell'app (nomi in inglese: l'app li traduce e mostra la figura `media`). */
export const MOVES: Move[] = [
  { name: 'Back squat', media: 'back-squat', pattern: 'squat', eq: ['gym'], avoid: ['knees', 'back'], notBeginner: true, cue: 'Addome contratto, ginocchia in linea con le punte.' },

  { name: 'Goblet squat', media: 'goblet-squat', pattern: 'squat', eq: GD, avoid: ['knees'], cue: 'Gomiti dentro le ginocchia, petto alto, scendi controllato.' },
  { name: 'Leg press', media: 'leg-press', pattern: 'squat', eq: ['gym'], avoid: ['knees'], cue: 'Bacino e schiena incollati allo schienale, scendi solo finché la schiena non si arrotonda; non bloccare le ginocchia in alto.' },
  { name: 'Air squat', media: 'bodyweight-squat', pattern: 'squat', eq: ['bodyweight'], avoid: ['knees'], cue: 'Peso sui talloni, scendi finché la schiena resta dritta.' },
  { name: 'Romanian deadlift', media: 'rdl', pattern: 'hinge', eq: ['gym'], avoid: ['back'], notBeginner: true, heavyHinge: true, cue: 'Anche indietro, ginocchia morbide, schiena piatta.' },
  { name: 'Deadlift (conventional or trap bar)', media: 'deadlift', pattern: 'hinge', eq: ['gym'], avoid: ['back'], notBeginner: true, heavyHinge: true, cue: 'Spingi il pavimento, bilanciere vicino alle gambe.' },
  { name: 'Dumbbell Romanian deadlift', media: 'rdl', pattern: 'hinge', eq: GD, avoid: ['back'], cue: 'Manubri lungo le cosce, anche indietro, schiena piatta.' },
  { name: 'Hip thrust', media: 'hip-thrust', pattern: 'hinge', eq: GD, cue: 'Mento verso il petto, stringi i glutei in alto.' },
  { name: 'Glute bridge', media: 'glute-bridge', pattern: 'hinge', eq: ALL, cue: 'Spingi con i talloni, costole basse, pausa in alto.' },
  { name: 'Single-leg glute bridge', media: 'glute-bridge', pattern: 'hinge', eq: ['bodyweight'], cue: 'Bacino dritto, spingi con il tallone a terra.' },
  { name: 'Bulgarian split squat', media: 'split-squat', pattern: 'single', eq: ALL, avoid: ['knees'], notBeginner: true, cue: 'Piede davanti abbastanza lontano da tenere il tallone giù.' },
  { name: 'Walking lunges', media: 'lunge', pattern: 'single', eq: GD, avoid: ['knees'], cue: 'Passo lungo, il ginocchio dietro sfiora il pavimento.' },
  { name: 'Reverse lunge', media: 'lunge', pattern: 'single', eq: ['bodyweight'], avoid: ['knees'], cue: 'Passo indietro lungo, busto dritto.' },
  { name: 'Leg curl', media: 'leg-curl', pattern: 'hams', eq: ['gym'], cue: 'Fermati un attimo a contrazione piena.' },
  { name: 'Leg extension', media: 'leg-extension', pattern: 'quads', eq: ['gym'], avoid: ['knees'], cue: 'Stringi in alto, scendi lento.' },
  { name: 'Barbell bench press', media: 'bench-press', pattern: 'hpush', eq: ['gym'], avoid: ['shoulders'], notBeginner: true, cue: 'Scapole bloccate, piedi che spingono nel pavimento.' },
  { name: 'Dumbbell bench press', media: 'db-bench', pattern: 'hpush', eq: GD, cue: 'Presa neutra se senti le spalle, scendi in 2-3 secondi.' },
  { name: 'Push-up', media: 'push-up', pattern: 'hpush', eq: ALL, cue: 'Corpo in linea, gomiti a 45°; mani su un rialzo se serve.' },
  { name: 'Incline dumbbell press', media: 'incline-press', pattern: 'hpush', eq: GD, cue: 'Scendi controllato in 2-3 secondi.' },
  { name: 'Overhead barbell press', media: 'ohp', pattern: 'vpush', eq: ['gym'], avoid: ['shoulders', 'back'], notBeginner: true, cue: 'Glutei contratti, testa avanti in alto.' },
  { name: 'Seated dumbbell shoulder press', media: 'seated-db-press', pattern: 'vpush', eq: GD, avoid: ['shoulders'], cue: 'Costole basse, spingi poco davanti al viso.' },
  { name: 'Pike push-up', media: 'push-up', pattern: 'vpush', eq: ['bodyweight'], avoid: ['shoulders'], notBeginner: true, cue: 'Anche alte, testa che scende tra le mani.' },
  { name: 'Lat pulldown (neutral grip)', media: 'lat-pulldown', pattern: 'vpull', eq: ['gym'], cue: 'Petto alto, tira verso la parte alta del petto.' },
  { name: 'Pull-ups (assisted if needed)', media: 'pull-up', pattern: 'vpull', eq: ['gym'], notBeginner: true, cue: 'Da braccia distese al mento sopra la sbarra, senza slanci.' },
  { name: 'Chest-supported dumbbell row', media: 'db-row', pattern: 'hpull', eq: GD, cue: 'Tira i gomiti verso i fianchi.' },
  { name: 'Seated cable row', media: 'cable-row', pattern: 'hpull', eq: ['gym'], cue: 'Busto fermo, scapole indietro e giù.' },
  { name: 'Barbell or Pendlay row', media: 'barbell-row', pattern: 'hpull', eq: ['gym'], avoid: ['back'], notBeginner: true, cue: 'Busto fermo, tira verso la pancia.' },
  { name: 'Dumbbell row', media: 'db-row', pattern: 'hpull', eq: GD, cue: 'Mano e ginocchio sulla panca, tira il gomito verso l’anca.' },
  { name: 'Inverted row (under a sturdy table)', media: 'none', pattern: 'hpull', eq: ['bodyweight'], cue: 'Solo con un tavolo pesante e fermo: provalo prima senza tirare forte. Corpo rigido, petto verso il bordo.' },
  { name: 'Backpack row', media: 'db-row', pattern: 'hpull', eq: ['bodyweight'], cue: 'Zaino con dentro dei libri, busto inclinato e schiena piatta, tira i gomiti verso i fianchi.' },
  { name: 'Superman hold', media: 'none', pattern: 'core', eq: ['bodyweight'], cue: 'Braccia e gambe sollevate di poco, sguardo a terra.', hold: 20 },
  { name: 'Biceps curl', media: 'biceps-curl', pattern: 'biceps', eq: GD, cue: 'Gomiti fermi ai fianchi, scendi lento.' },
  { name: 'Incline dumbbell curl', media: 'biceps-curl', pattern: 'biceps', eq: GD, cue: 'Tieni fermo il braccio.' },
  { name: 'Rope triceps pushdown', media: 'triceps-pushdown', pattern: 'triceps', eq: ['gym'], cue: 'Gomiti incollati ai fianchi.' },
  { name: 'Overhead triceps extension', media: 'overhead-extension', pattern: 'triceps', eq: GD, avoid: ['shoulders'], cue: 'Gomiti stretti, muovi solo l’avambraccio.' },
  { name: 'Diamond push-up', media: 'push-up', pattern: 'triceps', eq: ['bodyweight'], avoid: ['shoulders'], notBeginner: true, cue: 'Mani vicine sotto il petto, gomiti lungo il corpo.' },
  { name: 'Lateral raise', media: 'lateral-raise', pattern: 'delts', eq: GD, cue: 'Guida con il gomito, senza slanci, braccia un po’ in avanti; con le spalle delicate sali solo fino a circa 70°.' },
  { name: 'Face pulls', media: 'face-pull', pattern: 'delts', eq: ['gym'], cue: 'Tira verso gli occhi, pollici indietro.' },
  { name: 'Standing calf raise', media: 'calf-raise', pattern: 'calves', eq: ALL, cue: 'Pausa di 2 secondi in basso, in allungamento.' },
  { name: 'Plank', media: 'plank', pattern: 'core', eq: ALL, cue: 'Stringi i glutei, costole basse.', hold: 40 },
  { name: 'Dead bug', media: 'dead-bug', pattern: 'core', eq: ALL, cue: 'Zona lombare a terra, espira mentre allunghi.' },
  { name: 'Side plank', media: 'side-plank', pattern: 'core', eq: ALL, cue: 'Bacino alto, corpo in linea.', hold: 30 },
  { name: 'Bird dog', media: 'bird-dog', pattern: 'core', eq: ALL, cue: 'Schiena ferma come un tavolo, allunga braccio e gamba opposti.' },
  // C1: con le ginocchia delicate si tiene il lavoro sui quadricipiti, con varianti tollerate (dolore massimo 3 su 10)
  { name: 'Supported split squat', media: 'split-squat', pattern: 'single', eq: ALL, avoid: ['knees'], cue: 'Tieniti a un appoggio, scendi in verticale con il busto dritto.' },
  { name: 'Box squat to a high bench', media: 'bodyweight-squat', pattern: 'squat', eq: ALL, cue: 'Siediti piano su una panca o sedia alta e rialzati; ginocchia in linea con le punte. Dolore massimo 3 su 10, altrimenti alza la seduta.' },
  { name: 'Leg press (reduced range)', media: 'leg-press', pattern: 'squat', eq: ['gym'], cue: 'Scendi solo fin dove il ginocchio non fa male (dolore massimo 3 su 10), bacino incollato allo schienale.' },
  { name: 'Low step-up', media: 'step-up', pattern: 'single', eq: ALL, cue: 'Gradino basso (20-30 cm), spingi con il tallone e scendi lento. Dolore massimo 3 su 10.' },
  { name: 'Wall sit', media: 'chair-pose', pattern: 'quads', eq: ALL, cue: 'Schiena al muro, scendi solo fin dove il ginocchio non fa male (dolore massimo 3 su 10).', hold: 40 },
];

/** Se un movimento non è possibile (attrezzi o limiti) si passa al sostituto. */
const FALLBACK: Partial<Record<Pattern, Pattern>> = { quads: 'squat', squat: 'hinge', single: 'hams', hams: 'hinge', vpush: 'delts', delts: 'hpull', vpull: 'hpull', triceps: 'hpush', biceps: 'hpull' };

const COMPOUND = new Set<Pattern>(['squat', 'hinge', 'single', 'hpush', 'vpush', 'hpull', 'vpull']);

export function candidates(a: Pick<Answers, 'equipment' | 'limits' | 'level'>, p: Pattern): Move[] {
  return MOVES.filter(
    (m) => m.pattern === p && m.eq.includes(a.equipment) && !(m.avoid ?? []).some((l) => a.limits.includes(l)) && !(a.level === 'beginner' && m.notBeginner),
  );
}

interface Slot {
  p: Pattern;
  /** quale alternativa scegliere (0 = la prima possibile), per variare tra A e B */
  alt?: number;
}
interface Template {
  title: string;
  focus: string;
  slots: Slot[];
  lower?: boolean;
}

const s = (p: Pattern, alt = 0): Slot => ({ p, alt });
const T: Record<string, Template> = {
  fullA: { title: 'Total body A – gambe e spinta', focus: 'Tutto il corpo: gambe, petto e schiena.', slots: [s('squat'), s('hpush'), s('hpull'), s('hinge', 1), s('vpush'), s('biceps'), s('core')] },
  fullB: { title: 'Total body B – anche e tirata', focus: 'Catena posteriore, dorsali e spalle.', slots: [s('hinge', 1), s('hpush', 1), s('single'), s('vpull'), s('delts'), s('triceps'), s('core', 1)] },
  fullC: { title: 'Total body C – una gamba e volume', focus: 'Lavoro su una gamba, petto e schiena con più ripetizioni.', slots: [s('single'), s('hpush', 2), s('hpull', 1), s('hinge', 2), s('vpush', 1), s('calves'), s('core', 2)] },
  upperA: { title: 'Parte alta A – forza', focus: 'Spinta e tirata orizzontali, spalle sane.', slots: [s('hpush'), s('hpull'), s('vpush'), s('vpull'), s('triceps'), s('biceps')] },
  lowerA: { title: 'Parte bassa A – quadricipiti', focus: 'Quadricipiti, glutei e core.', lower: true, slots: [s('squat'), s('hinge'), s('single'), s('hams'), s('calves'), s('core')] },
  upperB: { title: 'Parte alta B – volume', focus: 'Spalle, dorsali e braccia con più ripetizioni.', slots: [s('vpush'), s('vpull'), s('hpush', 1), s('hpull', 1), s('delts'), s('biceps', 1)] },
  lowerB: { title: 'Parte bassa B – catena posteriore', focus: 'Catena posteriore e lavoro su una gamba.', lower: true, slots: [s('hinge', 1), s('single', 1), s('squat', 1), s('quads'), s('calves'), s('core', 1)] },
  push: { title: 'Spinta – petto, spalle, tricipiti', focus: 'Spinte orizzontali e verticali.', slots: [s('hpush'), s('vpush'), s('hpush', 1), s('delts'), s('triceps'), s('triceps', 1)] },
  pull: { title: 'Tirata – schiena e bicipiti', focus: 'Dorsali, spessore della schiena e spalle sane.', slots: [s('vpull'), s('hpull'), s('hpull', 1), s('delts', 1), s('biceps'), s('biceps', 1)] },
  legs: { title: 'Gambe e glutei', focus: 'Quadricipiti, femorali, glutei e core.', lower: true, slots: [s('squat'), s('hinge'), s('single'), s('hams'), s('calves'), s('core')] },
};

/** R1: quali sessioni e in quali giorni. */
export const SPLITS: Record<number, [Weekday, keyof typeof T][]> = {
  2: [['Mon', 'fullA'], ['Thu', 'fullB']],
  3: [['Mon', 'fullA'], ['Wed', 'fullB'], ['Fri', 'fullC']],
  4: [['Mon', 'upperA'], ['Tue', 'lowerA'], ['Thu', 'upperB'], ['Fri', 'lowerB']],
  5: [['Mon', 'upperA'], ['Tue', 'lowerA'], ['Wed', 'push'], ['Fri', 'pull'], ['Sat', 'legs']],
  6: [['Mon', 'push'], ['Tue', 'pull'], ['Wed', 'legs'], ['Thu', 'push'], ['Fri', 'pull'], ['Sat', 'legs']],
};

export const MAIN_COUNT: Record<number, number> = { 30: 3, 45: 4, 60: 5, 75: 6 };

const REPS = {
  muscle: ['8-10', '10-15'],
  fat_loss: ['10-12', '12-15'],
  recomp: ['6-8', '10-12'],
  fitness: ['10-12', '12-15'],
} as const;

const ex = (name: string, media: string, section: Exercise['section'], kind: Exercise['kind'], sets: number, reps: string, holdSec: number, restSec: number, cue: string): Exercise => ({
  name, section, kind, sets, reps, holdSec, restSec, cue, media, howTo: [],
});

function warmup(a: Answers, lower: boolean): Exercise[] {
  const out = [
    a.equipment === 'gym'
      ? ex('Easy bike or rower', 'cardio', 'warmup', 'cardio', 1, '-', 300, 0, 'Respira dal naso, fino a sudare un poco.')
      : ex('Brisk march or easy jog in place', 'cardio', 'warmup', 'cardio', 1, '-', 180, 0, 'Ritmo facile, braccia che si muovono.'),
    ex('Cat-cow', 'cat-cow', 'warmup', 'mobility', 1, '8 slow reps', 45, 0, 'Muovi una vertebra alla volta.'),
    ex("World's greatest stretch", 'low-lunge', 'warmup', 'mobility', 1, '4 each side', 60, 0, 'Gomito verso il collo del piede, poi ruota e allunga il braccio verso il soffitto.'),
  ];
  if (lower) out.push(ex('90/90 hip switches', 'ninety-ninety', 'warmup', 'mobility', 1, '8 each side', 60, 0, 'Schiena lunga, ruota dalle anche.'));
  else out.push(ex('Wall slides', 'wall-slide', 'warmup', 'mobility', 1, '10 reps', 45, 0, 'Avambracci al muro, sali senza alzare le spalle.'));
  return out;
}

function cooldown(a: Answers): Exercise[] {
  return [
    ex('Child’s pose with side reach', 'none', 'cooldown', 'mobility', 1, '-', 60, 0, 'Respira verso le costole posteriori.'),
    a.limits.includes('knees')
      ? ex('Supine twist', 'supine-twist', 'cooldown', 'mobility', 1, '-', 60, 0, 'Entrambe le spalle a terra. Per lato.')
      : ex('Couch stretch', 'couch-stretch', 'cooldown', 'mobility', 1, '-', 60, 0, 'Stringi il gluteo della gamba dietro. 60 s per lato.'),
  ];
}

const BY_NAME = new Map(MOVES.map((m) => [m.name, m]));

function pick(a: Answers, slot: Slot, used: Set<string>): Move | null {
  // D2: al massimo un esercizio d'anca pesante (stacco o stacco rumeno col bilanciere) per seduta
  const heavyUsed = [...used].some((n) => BY_NAME.get(n)?.heavyHinge);
  const ok = (m: Move) => !used.has(m.name) && !(heavyUsed && m.heavyHinge);
  let p: Pattern | undefined = slot.p;
  for (let hop = 0; p && hop < 4; hop++, p = FALLBACK[p]) {
    const list = candidates(a, p).filter(ok);
    if (list.length) return list[(slot.alt ?? 0) % list.length];
  }
  // con pochi attrezzi le varianti finiscono: si completa la seduta con core, polpacci o lavoro d'anca
  for (const q of ['core', 'hinge', 'calves'] as Pattern[]) {
    const list = candidates(a, q).filter(ok);
    if (list.length) return list[0];
  }
  return null;
}

/** C4: quanto vicino al cedimento (scritto in ogni esercizio principale). */
export function rirCue(a: Answers, compound: boolean, hold: boolean): string {
  if (safetyFor(a).lightTraining) return ' Tieni sempre almeno 4 ripetizioni di riserva (RIR 4): deve restare facile.';
  if (hold) return ' Fermati quando la posizione inizia a cedere (RIR 2).';
  if (compound) return ' Settimana 1: 3 ripetizioni di riserva (RIR 3), poi RIR 2; mai fino al cedimento.';
  return a.age < 18 ? ' Settimana 1: RIR 3, poi RIR 2.' : ' Settimana 1: RIR 3, poi RIR 1-2.';
}

function session(a: Answers, weekday: Weekday, key: keyof typeof T): Day {
  const tpl = T[key];
  const safe = safetyFor(a);
  const n = MAIN_COUNT[a.minutes] ?? 4;
  // C5/B4: il cardio non toglie mai un esercizio di forza (in deficit è la forza che conserva il muscolo).
  // Il finale si aggiunge solo dai 60 minuti in su; per chi inizia è moderato, mai intervalli; mai con lo screening di salute.
  const cardioFinisher = (a.goal === 'fat_loss' || a.goal === 'fitness') && a.minutes >= 60 && !safe.lightTraining;
  const used = new Set<string>();
  const lifts: Exercise[] = [];
  const [repsC, repsA] = REPS[a.goal];
  let warmupSetsDone = a.equipment === 'bodyweight' || safe.lightTraining;
  for (const slot of tpl.slots) {
    if (lifts.length >= n) break;
    const m = pick(a, slot, used);
    if (!m) continue;
    used.add(m.name);
    const compound = COMPOUND.has(m.pattern);
    const base = compound ? (a.level === 'experienced' ? 4 : 3) : a.level === 'beginner' ? 2 : 3;
    const sets = safe.lightTraining ? 2 : base;
    const reps = compound ? (a.level === 'beginner' && repsC === '6-8' ? '8-10' : repsC) : repsA;
    // C12: complementari almeno 60 s per tutti gli obiettivi (niente recuperi brevi "per bruciare di più")
    const rest = compound ? (a.level === 'beginner' ? 90 : a.level === 'novice' ? 120 : 150) : 60;
    const progression = compound && a.equipment !== 'bodyweight' ? ' Quando fai il massimo delle ripetizioni in tutte le serie, aggiungi 2,5 kg (1-2 kg con i manubri).' : '';
    // C7 di allenamento.md: 2 serie di avvicinamento prima del primo multiarticolare con carico
    const ramp = compound && !m.hold && !warmupSetsDone ? ' Prima: 2 serie di avvicinamento (circa 50 % del carico × 8, poi 75 % × 4).' : '';
    if (ramp) warmupSetsDone = true;
    const cue = m.cue + ramp + rirCue(a, compound, !!m.hold);
    lifts.push(
      m.hold
        ? ex(m.name, m.media, 'main', 'strength', compound ? sets : Math.max(2, sets), '-', m.hold, 45, cue)
        : ex(m.name, m.media, 'main', 'strength', sets, reps, 0, rest, cue + progression),
    );
  }
  if (cardioFinisher)
    lifts.push(
      a.level === 'beginner'
        ? ex('Easy bike or brisk walk', 'cardio', 'main', 'cardio', 1, '-', 480, 0, 'Ritmo moderato: riesci a parlare ma non a cantare.')
        : a.equipment === 'gym'
          ? ex('Bike or incline walk intervals', 'cardio', 'main', 'cardio', 6, '-', 30, 60, '30 s forte / 60 s facile.')
          : ex('Brisk walk or easy jog intervals', 'cardio', 'main', 'cardio', 6, '-', 30, 60, '30 s veloce / 60 s facile.'),
    );
  return {
    weekday,
    type: 'gym',
    title: tpl.title,
    focus: tpl.focus,
    durationMin: a.minutes,
    exercises: [...warmup(a, !!tpl.lower), ...lifts, ...cooldown(a)],
  };
}

const yogaDay = (weekday: Weekday): Day => ({
  weekday,
  type: 'yoga',
  title: 'Yoga e mobilità',
  focus: 'Recupero attivo: anche, femorali, schiena e respiro.',
  durationMin: 30,
  exercises: [
    ex('Sun salutation A', 'sun-salutation', 'warmup', 'yoga', 1, '-', 240, 0, 'Segui il respiro, 4 giri.'),
    ex('Low lunge (anjaneyasana)', 'low-lunge', 'main', 'yoga', 1, '-', 60, 0, 'Bacino in retroversione, petto alto. Per lato.'),
    ex('Thread the needle', 'thread-needle', 'main', 'yoga', 1, '-', 60, 0, 'Lascia scendere la spalla. Per lato.'),
    ex('Pigeon pose', 'pigeon', 'main', 'yoga', 1, '-', 90, 0, 'Tibia davanti parallela quanto è comodo. Per lato.'),
    ex('Bridge pose', 'bridge-pose', 'main', 'yoga', 1, '-', 45, 0, 'Spingi con i talloni, 3 volte.'),
    ex('Supine twist', 'supine-twist', 'cooldown', 'yoga', 1, '-', 60, 0, 'Entrambe le spalle a terra. Per lato.'),
    ex('Savasana', 'savasana', 'cooldown', 'yoga', 1, '-', 180, 0, 'Rilassa tutto il corpo.'),
  ],
});

const restDay = (weekday: Weekday): Day => ({
  weekday,
  type: 'rest',
  title: 'Riposo e recupero',
  focus: 'Riposo vero: cammina 30-60 minuti all’aperto e fai la mobilità quotidiana.',
  durationMin: 15,
  exercises: [ex('Easy walk', 'cardio', 'main', 'cardio', 1, '-', 1800, 0, 'Passo da conversazione, all’aperto se puoi.')],
});

export function buildWeek(a: Answers): Day[] {
  const split = SPLITS[a.days] ?? SPLITS[3];
  const byDay = new Map(split.map(([d, k]) => [d, k]));
  const yogaOn: Weekday | null = a.goal === 'fitness' && a.days <= 4 && !byDay.has('Sat') ? 'Sat' : null;
  return WEEKDAYS.map((d) => {
    const k = byDay.get(d);
    if (k) return session(a, d, k);
    if (d === yogaOn) return yogaDay(d);
    return restDay(d);
  });
}

/** Mobilità quotidiana (~10 min) mirata ai limiti indicati. */
export function buildMobility(a: Answers): Exercise[] {
  const m = (name: string, media: string, holdSec: number, cue: string, reps = '-') => ex(name, media, 'main', 'mobility', 1, reps, holdSec, 0, cue);
  const out = [
    m('Cat-cow', 'cat-cow', 45, 'Muovi una vertebra alla volta.', '8 reps'),
    m('Thoracic open books', 'open-book', 60, 'Segui la mano con lo sguardo. Per lato.', '6 each side'),
    m('90/90 hip switches', 'ninety-ninety', 60, 'Schiena lunga.', '8 each side'),
    m('Half-kneeling hip flexor stretch', 'hip-flexor-stretch', 60, 'Bacino in retroversione, stringi il gluteo. Per lato.'),
    m('Wall slides', 'wall-slide', 45, 'Avambracci al muro, sali senza alzare le spalle.', '10 reps'),
  ];
  if (a.limits.includes('back')) out.push(m('Bird dog', 'bird-dog', 60, 'Schiena ferma come un tavolo.', '8 each side'), m('Dead bug', 'dead-bug', 45, 'Zona lombare a terra.', '8 each side'));
  else if (a.limits.includes('knees')) out.push(m('Reclined butterfly', 'butterfly', 60, 'Lascia che la gravità apra le anche.'));
  else out.push(m('Deep squat hold', 'squat-hold', 60, 'Tieniti a uno stipite se serve, talloni giù.'));
  if (a.limits.includes('shoulders')) out.push(m('Thread the needle', 'thread-needle', 60, 'Lascia scendere la spalla. Per lato.'));
  return out;
}
