import type { Pose, Prop } from './rig';

export interface ExerciseInfo {
  id: string;
  name: string;
  /** lowercase keywords/phrases used to match plan exercise names */
  aliases: string[];
  /** animated = movement shown; still = one pose is enough; none = no media needed */
  kind: 'animated' | 'still' | 'none';
  frames?: Pose[];
  /** for animated: seconds per transition between keyframes */
  tempo: number;
  /** seconds to pause on each keyframe */
  hold?: number;
  /** which frame to show when not animating */
  still?: number;
  howTo: string[];
}

// ---- pose helpers ------------------------------------------------------------

const base: Pose = {
  anchor: { at: 'feet', x: 100 },
  torso: 180,
  armN: [4, 4],
  armF: [-4, -4],
  legN: [2, 2],
  legF: [-3, -3],
};
const P = (o: Partial<Pose>, props?: Prop[]): Pose => ({ ...base, ...o, props: props ?? o.props });

const stand = (o: Partial<Pose> = {}, props?: Prop[]) => P(o, props);
const ARMS_UP: Partial<Pose> = { armN: [178, 178], armF: [176, 176] };
const HANDS_SHOULDERS: Partial<Pose> = { armN: [-55, 168], armF: [-50, 170] }; // bar on the back

const E = (
  id: string,
  name: string,
  kind: ExerciseInfo['kind'],
  frames: Pose[],
  howTo: string[],
  opts: { aliases?: string[]; tempo?: number; hold?: number; still?: number } = {},
): ExerciseInfo => ({
  id,
  name,
  kind,
  frames,
  howTo,
  aliases: opts.aliases ?? [],
  tempo: opts.tempo ?? 1.2,
  hold: opts.hold,
  still: opts.still,
});

// Floor positions -------------------------------------------------------------
const lying = (o: Partial<Pose>, props?: Prop[]): Pose =>
  P({ anchor: { at: 'hip', x: 115, y: 128 }, torso: -90, armN: [-80, -80], armF: [-85, -85], legN: [90, 90], legF: [92, 92], ...o }, props);
const prone = (o: Partial<Pose>, props?: Prop[]): Pose =>
  P({ anchor: { at: 'hip', x: 85, y: 128 }, torso: 90, armN: [70, 80], armF: [72, 82], legN: [-90, -90], legF: [-92, -92], footN: 0, footF: 0, ...o }, props);
const quad = (o: Partial<Pose> = {}, props?: Prop[]): Pose =>
  P({ anchor: { at: 'knee', x: 78 }, torso: 90, armN: [0, 0], armF: [2, 2], legN: [0, -90], legF: [2, -88], footN: -90, footF: -90, ...o }, props);
const kneelLunge = (o: Partial<Pose> = {}, props?: Prop[]): Pose =>
  P({ anchor: { at: 'knee', x: 78 }, torso: 180, legN: [-30, -90], legF: [78, 2], footN: -90, ...o }, props);
const seatedBench = (o: Partial<Pose>, props?: Prop[]): Pose =>
  P({ anchor: { at: 'hip', x: 92, y: 106 }, torso: 178, legN: [90, 0], legF: [88, -2], ...o }, [
    { t: 'bench', x: 62, y: 109, w: 46 },
    ...(props ?? []),
  ]);
const benchProps = (extra: Prop[] = []): Prop[] => [{ t: 'bench', x: 40, y: 100, w: 92 }, ...extra];
const lyingBench = (o: Partial<Pose>, props: Prop[] = []): Pose =>
  P({ anchor: { at: 'hip', x: 118, y: 94 }, torso: -90, legN: [62, 0], legF: [58, -3], ...o }, benchProps(props));

// ---- library -------------------------------------------------------------------

export const LIBRARY: ExerciseInfo[] = [
  // ===== Squats =====
  E('back-squat', 'Back squat', 'animated',
    [
      stand({ ...HANDS_SHOULDERS }, [{ t: 'barbell' }]),
      stand({ torso: 145, armN: [-90, 133], armF: [-85, 135], legN: [82, -22], legF: [80, -24] }, [{ t: 'barbell' }]),
    ],
    ['Bilanciere sulla parte alta della schiena, piedi alla larghezza delle spalle, punte leggermente in fuori.', 'Contrai l’addome, porta le anche indietro e in basso finché le cosce sono almeno parallele.', 'Ginocchia in linea con le punte dei piedi, petto alto.', 'Spingi con tutto il piede per tornare in piedi.'],
    { aliases: ['back squat', 'squat', 'barbell squat', 'squat con bilanciere'], tempo: 1.3 }),
  E('front-squat', 'Front squat', 'animated',
    [
      stand({ armN: [60, 175], armF: [62, 176] }, [{ t: 'barbell' }]),
      stand({ torso: 160, armN: [80, 160], armF: [82, 162], legN: [84, -25], legF: [82, -27] }, [{ t: 'barbell' }]),
    ],
    ['Bilanciere appoggiato davanti alle spalle, gomiti alti.', 'Scendi dritto tra i talloni, busto eretto.', 'Tieni i gomiti alti per tutto il movimento.', 'Risali spingendo via il pavimento.'],
    { aliases: ['front squat'], tempo: 1.3 }),
  E('goblet-squat', 'Goblet squat', 'animated',
    [
      stand({ armN: [22, 162], armF: [24, 164] }, [{ t: 'kettlebell' }]),
      stand({ torso: 160, armN: [55, 160], armF: [57, 162], legN: [85, -25], legF: [83, -27] }, [{ t: 'kettlebell' }]),
    ],
    ['Tieni un manubrio o un kettlebell all’altezza del petto.', 'Scendi tra le ginocchia, con i gomiti che le spingono in fuori.', 'Talloni a terra e petto alto.', 'Risali e stringi i glutei.'],
    { aliases: ['goblet squat', 'goblet'], tempo: 1.3 }),
  E('squat-hold', 'Deep squat hold', 'still',
    [stand({ torso: 158, armN: [70, 95], armF: [72, 97], legN: [88, -28], legF: [86, -30] })],
    ['Piedi poco più larghi delle anche, punte leggermente in fuori.', 'Scendi più in basso che puoi con i talloni a terra.', 'Spingi le ginocchia in fuori con i gomiti, petto alto.', 'Tieniti a uno stipite se serve e respira lentamente.'],
    { aliases: ['deep squat', 'squat hold', 'deep squat hold', 'goblet squat hold'] }),
  E('bodyweight-squat', 'Air squat', 'animated',
    [stand({ armN: [10, 10], armF: [8, 8] }), stand({ torso: 150, armN: [92, 92], armF: [90, 90], legN: [82, -22], legF: [80, -24] })],
    ['Piedi alla larghezza delle spalle, braccia avanti per l’equilibrio.', 'Porta le anche indietro e in basso fino al parallelo.', 'Talloni a terra e schiena piatta.', 'Torna in piedi ben dritto.'],
    { aliases: ['air squat', 'bodyweight squat', 'squat a corpo libero'], tempo: 1.1 }),
  E('leg-press', 'Leg press', 'animated',
    [
      P({ anchor: { at: 'hip', x: 80, y: 112 }, torso: -125, armN: [20, 60], armF: [22, 62], legN: [150, 70], legF: [148, 68] }, [
        { t: 'bench', x: 30, y: 100, w: 52, incline: 35 },
        { t: 'platform', angle: 160 },
      ]),
      P({ anchor: { at: 'hip', x: 80, y: 112 }, torso: -125, armN: [20, 60], armF: [22, 62], legN: [118, 118], legF: [116, 116] }, [
        { t: 'bench', x: 30, y: 100, w: 52, incline: 35 },
        { t: 'platform', angle: 208 },
      ]),
    ],
    ['Siediti con la schiena ben appoggiata, piedi alla larghezza delle anche sulla pedana.', 'Scendi finché le ginocchia sono vicine a 90°.', 'Non staccare la zona lombare dallo schienale.', 'Spingi di nuovo in alto senza bloccare di colpo le ginocchia.'],
    { aliases: ['leg press', 'pressa'], tempo: 1.2 }),

  // ===== Hinges =====
  E('deadlift', 'Deadlift', 'animated',
    [
      stand({ torso: 118, armN: [2, 2], armF: [0, 0], legN: [58, -12], legF: [56, -14], anchor: { at: 'feet', x: 92 } }, [{ t: 'barbell' }]),
      stand({ armN: [3, 3], armF: [1, 1], anchor: { at: 'feet', x: 92 } }, [{ t: 'barbell' }]),
    ],
    ['Bilanciere sopra il centro del piede, presa appena fuori dalle gambe.', 'Anche indietro, petto alto, schiena piatta, metti in tensione il bilanciere.', 'Spingi via il pavimento e sali con il bilanciere vicino alle gambe.', 'Scendi allo stesso modo, prima le anche indietro.'],
    { aliases: ['deadlift', 'stacco', 'trap bar', 'conventional'], tempo: 1.4 }),
  E('rdl', 'Romanian deadlift', 'animated',
    [
      stand({ armN: [3, 3], armF: [1, 1] }, [{ t: 'barbell' }]),
      stand({ torso: 100, armN: [2, 2], armF: [0, 0], legN: [14, 0], legF: [12, -2], anchor: { at: 'feet', x: 92 } }, [{ t: 'barbell' }]),
    ],
    ['In piedi con il bilanciere in mano, ginocchia morbide.', 'Porta le anche indietro e fai scivolare il bilanciere lungo le cosce.', 'Schiena piatta; fermati quando senti un forte allungamento dei femorali.', 'Stringi i glutei per risalire.'],
    { aliases: ['romanian deadlift', 'rdl', 'stacco rumeno', 'stiff leg'], tempo: 1.5 }),
  E('kb-swing', 'Kettlebell swing', 'animated',
    [
      stand({ torso: 120, armN: [-15, -15], armF: [-17, -17], legN: [30, -5], legF: [28, -7] }, [{ t: 'kettlebell' }]),
      stand({ armN: [92, 92], armF: [90, 90] }, [{ t: 'kettlebell' }]),
    ],
    ['Porta il kettlebell indietro tra le gambe, anche indietro.', 'Spingi le anche in avanti con decisione e fai salire il kettlebell all’altezza del petto.', 'Braccia rilassate: la forza viene dalle anche.', 'Lascialo ricadere e ripeti.'],
    { aliases: ['kettlebell swing', 'kb swing', 'swing'], tempo: 0.7, hold: 0.1 }),
  E('hip-thrust', 'Hip thrust', 'animated',
    [
      P({ anchor: { at: 'feet', x: 140 }, torso: -112, armN: [-40, 20], armF: [-42, 18], legN: [128, -12], legF: [126, -14] }, [{ t: 'bench', x: 28, y: 104, w: 44 }, { t: 'barbell' }]),
      P({ anchor: { at: 'feet', x: 140 }, torso: -92, armN: [-20, 60], armF: [-22, 58], legN: [92, 0], legF: [90, -2] }, [{ t: 'bench', x: 28, y: 104, w: 44 }, { t: 'barbell' }]),
    ],
    ['Parte alta della schiena su una panca, bilanciere sulle anche, piedi a terra.', 'Spingi con i talloni e solleva le anche finché il corpo è una linea dritta.', 'Mento basso, stringi forte i glutei in alto.', 'Scendi controllato.'],
    { aliases: ['hip thrust', 'glute thrust'], tempo: 1.1 }),
  E('glute-bridge', 'Glute bridge', 'animated',
    [
      lying({ anchor: { at: 'hip', x: 105, y: 130 }, torso: -90, armN: [30, 30], armF: [28, 28], legN: [125, -15], legF: [123, -17] }),
      lying({ anchor: { at: 'hip', x: 105, y: 108 }, torso: -60, armN: [30, 30], armF: [28, 28], legN: [100, -5], legF: [98, -7] }),
    ],
    ['Sdraiati sulla schiena, ginocchia piegate, piedi a terra vicino alle anche.', 'Spingi con i talloni e solleva le anche.', 'Forma una linea dritta dalle spalle alle ginocchia.', 'Fermati un attimo, poi scendi lentamente.'],
    { aliases: ['glute bridge', 'ponte glutei', 'bridge'], tempo: 1.1 }),

  // ===== Lunges =====
  E('lunge', 'Lunge', 'animated',
    [
      stand({}),
      stand({ legN: [78, -2], legF: [-22, -88], footF: 2 }),
    ],
    ['In piedi, poi fai un passo lungo.', 'Scendi finché il ginocchio dietro quasi tocca il pavimento.', 'Ginocchio davanti sopra la caviglia, busto eretto.', 'Spingi con il tallone davanti per risalire (in camminata: fai un passo avanti).'],
    { aliases: ['walking lunge', 'lunge', 'affondi', 'reverse lunge', 'forward lunge', 'affondo'], tempo: 1.1 }),
  E('split-squat', 'Bulgarian split squat', 'animated',
    [
      stand({ legN: [10, 5], legF: [-30, -120] }, [{ t: 'box', x: 22, y: 104, w: 40, h: 34 }]),
      stand({ legN: [78, -4], legF: [-12, -112] }, [{ t: 'box', x: 22, y: 104, w: 40, h: 34 }]),
    ],
    ['Piede dietro su una panca, piede davanti abbastanza avanti.', 'Scendi dritto finché la coscia davanti è quasi parallela.', 'Tallone davanti a terra e busto alto.', 'Risali spingendo con il piede davanti.'],
    { aliases: ['bulgarian', 'split squat', 'rear foot elevated'], tempo: 1.2 }),
  E('step-up', 'Step-up', 'animated',
    [
      stand({ anchor: { at: 'hip', x: 72, y: 79 }, legN: [70, 0], legF: [-2, -2] }, [{ t: 'box', x: 84, y: 120, w: 50, h: 18 }]),
      stand({ anchor: { at: 'hip', x: 99, y: 63 }, legN: [0, 0], legF: [-30, -60] }, [{ t: 'box', x: 84, y: 120, w: 50, h: 18 }]),
    ],
    ['Appoggia tutto il piede su un box o una panca.', 'Spingi con quel tallone per salirci sopra.', 'Non darti la spinta con il piede dietro.', 'Scendi controllato.'],
    { aliases: ['step up', 'step-up'], tempo: 1.1 }),

  // ===== Machines / isolation legs =====
  E('leg-curl', 'Leg curl', 'animated',
    [
      prone({ anchor: { at: 'hip', x: 100, y: 96 }, legN: [-88, -88], legF: [-90, -90], armN: [88, 80], armF: [86, 78] }, [{ t: 'bench', x: 40, y: 101, w: 110 }, { t: 'pad', at: 'ankle' }]),
      prone({ anchor: { at: 'hip', x: 100, y: 96 }, legN: [-88, 170], legF: [-90, 168], armN: [88, 80], armF: [86, 78] }, [{ t: 'bench', x: 40, y: 101, w: 110 }, { t: 'pad', at: 'ankle' }]),
    ],
    ['Sdraiati a pancia in giù con il rullo appena sopra i talloni.', 'Porta i talloni verso i glutei.', 'Fermati un attimo e stringi i femorali.', 'Scendi lentamente, senza far cadere il peso.'],
    { aliases: ['leg curl', 'hamstring curl', 'leg curl sdraiato'], tempo: 1.1 }),
  E('leg-extension', 'Leg extension', 'animated',
    [
      seatedBench({ armN: [10, 60], armF: [12, 62] }, [{ t: 'pad', at: 'ankle' }]),
      seatedBench({ armN: [10, 60], armF: [12, 62], legN: [90, 88], legF: [88, 86] }, [{ t: 'pad', at: 'ankle' }]),
    ],
    ['Siediti con il rullo sulla parte bassa delle tibie, ginocchia al bordo del sedile.', 'Distendi completamente le gambe.', 'Stringi i quadricipiti per un secondo.', 'Scendi controllato.'],
    { aliases: ['leg extension'], tempo: 1.0 }),
  E('calf-raise', 'Calf raise', 'animated',
    [
      stand({ anchor: { at: 'hip', x: 100, y: 79 } }, [{ t: 'dumbbell' }]),
      stand({ anchor: { at: 'hip', x: 100, y: 71 }, footN: 48, footF: 46 }, [{ t: 'dumbbell' }]),
    ],
    ['In piedi sugli avampiedi (su un gradino scendi di più).', 'Sali più in alto che puoi.', 'Fermati in alto, poi scendi lentamente fino all’allungamento completo.', 'Ginocchia dritte ma non bloccate.'],
    { aliases: ['calf raise', 'calf', 'polpacci'], tempo: 0.9 }),

  // ===== Pressing =====
  E('bench-press', 'Bench press', 'animated',
    [
      lyingBench({ armN: [178, 178], armF: [176, 176] }, [{ t: 'barbell' }]),
      lyingBench({ armN: [72, 180], armF: [70, 178] }, [{ t: 'barbell' }]),
    ],
    ['Sdraiati sulla panca con gli occhi sotto il bilanciere, piedi ben piantati.', 'Stringi le scapole e impugna il bilanciere poco più largo delle spalle.', 'Porta il bilanciere alla parte bassa del petto, gomiti a circa 45° dal busto.', 'Spingi di nuovo in alto sopra le spalle.'],
    { aliases: ['bench press', 'panca piana', 'barbell bench', 'panca'], tempo: 1.2 }),
  E('db-bench', 'Dumbbell bench press', 'animated',
    [
      lyingBench({ armN: [178, 178], armF: [176, 176] }, [{ t: 'dumbbell' }]),
      lyingBench({ armN: [78, 178], armF: [76, 176] }, [{ t: 'dumbbell' }]),
    ],
    ['Sdraiati sulla panca con un manubrio per mano sopra il petto.', 'Scendi ai lati del petto.', 'Polsi allineati sopra i gomiti.', 'Spingi in alto avvicinando un poco i manubri.'],
    { aliases: ['dumbbell bench', 'db bench', 'dumbbell press', 'panca manubri'], tempo: 1.2 }),
  E('incline-press', 'Incline dumbbell press', 'animated',
    [
      P({ anchor: { at: 'hip', x: 108, y: 110 }, torso: -140, armN: [178, 178], armF: [176, 176], legN: [80, 2], legF: [78, 0] }, [{ t: 'bench', x: 66, y: 112, w: 50, incline: 40 }, { t: 'dumbbell' }]),
      P({ anchor: { at: 'hip', x: 108, y: 110 }, torso: -140, armN: [60, 170], armF: [58, 168], legN: [80, 2], legF: [78, 0] }, [{ t: 'bench', x: 66, y: 112, w: 50, incline: 40 }, { t: 'dumbbell' }]),
    ],
    ['Inclina la panca a circa 30°.', 'Porta i manubri alla parte alta del petto.', 'Scendi controllato in 2-3 secondi.', 'Spingi in alto fino a distendere le braccia.'],
    { aliases: ['incline dumbbell press', 'incline press', 'incline bench', 'panca inclinata'], tempo: 1.3 }),
  E('ohp', 'Overhead press', 'animated',
    [
      stand({ armN: [60, 176], armF: [62, 178] }, [{ t: 'barbell' }]),
      stand({ armN: [177, 177], armF: [175, 175] }, [{ t: 'barbell' }]),
    ],
    ['Bilanciere davanti alle spalle, presa appena fuori dalle spalle.', 'Stringi i glutei e contrai l’addome.', 'Spingi dritto in alto: la testa va indietro, poi torna in avanti.', 'Blocca le braccia sopra la testa e riporta il bilanciere alle spalle.'],
    { aliases: ['overhead press', 'overhead barbell press', 'military press', 'ohp', 'lento avanti', 'shoulder press barbell'], tempo: 1.2 }),
  E('seated-db-press', 'Seated dumbbell shoulder press', 'animated',
    [
      seatedBench({ armN: [25, 175], armF: [27, 177] }, [{ t: 'dumbbell' }]),
      seatedBench({ armN: [176, 176], armF: [174, 174] }, [{ t: 'dumbbell' }]),
    ],
    ['Seduto con la schiena dritta, manubri all’altezza delle spalle.', 'Costole basse, spingi in alto fino a distendere le braccia.', 'Spingi poco davanti al viso.', 'Scendi lentamente all’altezza delle spalle.'],
    { aliases: ['dumbbell shoulder press', 'shoulder press', 'lento manubri', 'arnold'], tempo: 1.2 }),
  E('push-up', 'Push-up', 'animated',
    [
      P({ anchor: { at: 'hands', x: 140, y: 136 }, torso: 102, armN: [0, 0], armF: [2, 2], legN: [-78, -78], legF: [-79, -79], footN: 0, footF: 0 }),
      P({ anchor: { at: 'hands', x: 140, y: 136 }, torso: 93, armN: [-55, 15], armF: [-53, 17], legN: [-85, -85], legF: [-86, -86], footN: 0, footF: 0 }),
    ],
    ['Mani sotto le spalle, corpo in linea retta.', 'Porta il petto appena sopra il pavimento, gomiti a circa 45°.', 'Glutei e addome contratti.', 'Spingi via il pavimento.'],
    { aliases: ['push-up', 'push up', 'pushup', 'piegamenti', 'flessioni'], tempo: 1.0 }),
  E('dips', 'Dips', 'animated',
    [
      P({ anchor: { at: 'hands', x: 104, y: 74 }, torso: 175, armN: [2, 2], armF: [0, 0], legN: [5, -30], legF: [3, -32] }, [{ t: 'bar', y: 74 }]),
      P({ anchor: { at: 'hands', x: 104, y: 74 }, torso: 160, armN: [-55, 25], armF: [-57, 23], legN: [15, -30], legF: [13, -32] }, [{ t: 'bar', y: 74 }]),
    ],
    ['Sostieniti sulle parallele, braccia tese.', 'Inclinati un poco in avanti e scendi finché le spalle sono appena sotto i gomiti.', 'Spalle basse, lontane dalle orecchie.', 'Risali (usa la macchina assistita o un elastico se serve).'],
    { aliases: ['dips', 'dip', 'parallele'], tempo: 1.2 }),
  E('chest-fly', 'Chest fly', 'animated',
    [
      lyingBench({ armN: [178, 175], armF: [176, 173] }, [{ t: 'dumbbell' }]),
      lyingBench({ armN: [100, 130], armF: [98, 128] }, [{ t: 'dumbbell' }]),
    ],
    ['Sdraiati su una panca con i manubri sopra il petto, gomiti leggermente piegati.', 'Apri le braccia ad arco finché senti allungare il petto.', 'Tieni fisso l’angolo dei gomiti.', 'Richiudi le braccia come in un abbraccio.'],
    { aliases: ['fly', 'flye', 'croci', 'cable fly', 'pec deck'], tempo: 1.3 }),

  // ===== Pulling =====
  E('pull-up', 'Pull-up', 'animated',
    [
      P({ anchor: { at: 'hands', x: 104, y: -2 }, torso: 186, armN: [168, 176], armF: [166, 174], legN: [-5, -35], legF: [-7, -37] }, [{ t: 'bar', y: -2 }]),
      P({ anchor: { at: 'hands', x: 104, y: -2 }, torso: 186, armN: [25, 178], armF: [23, 176], legN: [0, -35], legF: [-2, -37] }, [{ t: 'bar', y: -2 }]),
    ],
    ['Appeso alla sbarra, mani poco più larghe delle spalle.', 'Abbassa le scapole, poi tira il petto verso la sbarra.', 'Mento sopra la sbarra, senza slanci.', 'Scendi fino a braccia distese (usa un elastico o la macchina assistita se serve).'],
    { aliases: ['pull-up', 'pull up', 'pullup', 'chin-up', 'chin up', 'trazioni'], tempo: 1.2 }),
  E('lat-pulldown', 'Lat pulldown', 'animated',
    [
      seatedBench({ armN: [172, 175], armF: [170, 173] }, [{ t: 'cable', from: [100, 6] }]),
      seatedBench({ armN: [-15, 172], armF: [-17, 170] }, [{ t: 'cable', from: [100, 6] }]),
    ],
    ['Siediti con le cosce sotto i rulli e impugna la barra.', 'Inclinati poco indietro, petto alto.', 'Tira la barra alla parte alta del petto, gomiti in basso e indietro.', 'Lasciala risalire lentamente fino all’allungamento completo.'],
    { aliases: ['lat pulldown', 'pulldown', 'lat machine'], tempo: 1.2 }),
  E('barbell-row', 'Barbell row', 'animated',
    [
      stand({ torso: 108, armN: [2, 2], armF: [0, 0], legN: [28, -6], legF: [26, -8] }, [{ t: 'barbell' }]),
      stand({ torso: 108, armN: [-70, 25], armF: [-72, 23], legN: [28, -6], legF: [26, -8] }, [{ t: 'barbell' }]),
    ],
    ['Busto inclinato in avanti con la schiena piatta, bilanciere a braccia tese.', 'Tira il bilanciere verso l’ombelico.', 'Stringi le scapole.', 'Scendi controllato, busto fermo.'],
    { aliases: ['barbell row', 'pendlay', 'rematore', 'bent over row', 'row'], tempo: 1.0 }),
  E('db-row', 'Dumbbell row', 'animated',
    [
      P({ anchor: { at: 'feet', x: 70 }, torso: 100, armN: [2, 2], armF: [6, 6], legN: [10, 0], legF: [40, -40] }, [{ t: 'bench', x: 100, y: 104, w: 60 }, { t: 'dumbbell', one: true }]),
      P({ anchor: { at: 'feet', x: 70 }, torso: 100, armN: [-75, 20], armF: [6, 6], legN: [10, 0], legF: [40, -40] }, [{ t: 'bench', x: 100, y: 104, w: 60 }, { t: 'dumbbell', one: true }]),
    ],
    ['Appoggiati a una panca, schiena piatta.', 'Tira il manubrio verso il fianco.', 'Guida con il gomito, senza ruotare il busto.', 'Scendi fino all’allungamento completo.'],
    { aliases: ['dumbbell row', 'chest-supported', 'one-arm row', 'single arm row', 'rematore manubrio', 'db row'], tempo: 1.0 }),
  E('cable-row', 'Seated cable row', 'animated',
    [
      P({ anchor: { at: 'hip', x: 70, y: 122 }, torso: 165, armN: [90, 90], armF: [88, 88], legN: [80, 100], legF: [78, 98] }, [{ t: 'cable', from: [190, 112] }]),
      P({ anchor: { at: 'hip', x: 70, y: 122 }, torso: 178, armN: [-50, 85], armF: [-52, 83], legN: [80, 100], legF: [78, 98] }, [{ t: 'cable', from: [190, 112] }]),
    ],
    ['Seduto dritto, ginocchia morbide, braccia allungate in avanti.', 'Tira la maniglia verso la pancia, gomiti vicini al corpo.', 'Stringi le scapole, petto alto.', 'Torna in avanti lentamente.'],
    { aliases: ['cable row', 'seated row', 'pulley'], tempo: 1.1 }),
  E('face-pull', 'Face pull', 'animated',
    [
      stand({ armN: [92, 92], armF: [90, 90] }, [{ t: 'cable', from: [190, 52] }]),
      stand({ armN: [-90, 172], armF: [-92, 170] }, [{ t: 'cable', from: [190, 52] }]),
    ],
    ['Corda all’altezza del viso, pollici indietro.', 'Tira verso gli occhi, gomiti alti e larghi.', 'Ruota in modo che le mani finiscano accanto alle orecchie.', 'Torna lentamente.'],
    { aliases: ['face pull', 'face-pull'], tempo: 1.0 }),
  E('band-pull-apart', 'Band pull-apart', 'animated',
    [stand({ armN: [90, 90], armF: [88, 88] }, [{ t: 'band' }]), stand({ armN: [40, 60], armF: [-60, -40] }, [{ t: 'band' }])],
    ['Tieni un elastico all’altezza delle spalle, braccia tese.', 'Allargalo finché tocca il petto.', 'Stringi le scapole, costole basse.', 'Torna lentamente.'],
    { aliases: ['pull-apart', 'pull apart', 'band pull'], tempo: 0.9 }),

  // ===== Arms / shoulders =====
  E('lateral-raise', 'Lateral raise', 'animated',
    [stand({ armN: [8, 8], armF: [6, 6] }, [{ t: 'dumbbell' }]), stand({ armN: [80, 82], armF: [78, 80] }, [{ t: 'dumbbell' }])],
    ['Manubri lungo i fianchi, gomiti leggermente piegati.', 'Alza le braccia lateralmente fino all’altezza delle spalle.', 'Guida con i gomiti, senza slanci.', 'Scendi lentamente.'],
    { aliases: ['lateral raise', 'alzate laterali', 'side raise', 'cable lateral'], tempo: 1.0 }),
  E('front-raise', 'Front raise', 'animated',
    [stand({ armN: [10, 10] }, [{ t: 'dumbbell' }]), stand({ armN: [92, 92], armF: [90, 90] }, [{ t: 'dumbbell' }])],
    ['Manubri davanti alle cosce.', 'Alza fino all’altezza delle spalle a braccia tese.', 'Non inclinarti indietro.', 'Scendi lentamente.'],
    { aliases: ['front raise', 'alzate frontali'], tempo: 1.0 }),
  E('biceps-curl', 'Biceps curl', 'animated',
    [stand({ armN: [2, 2], armF: [0, 0] }, [{ t: 'dumbbell' }]), stand({ armN: [6, 165], armF: [4, 163] }, [{ t: 'dumbbell' }])],
    ['In piedi, gomiti lungo i fianchi.', 'Porta su il peso senza muovere il braccio.', 'Stringi in alto.', 'Scendi lentamente fino in fondo.'],
    { aliases: ['curl', 'bicipiti', 'hammer curl', 'incline curl', 'incline dumbbell curl'], tempo: 1.0 }),
  E('triceps-pushdown', 'Triceps pushdown', 'animated',
    [stand({ armN: [4, 150], armF: [2, 148] }, [{ t: 'cable', from: [118, 6] }]), stand({ armN: [4, 4], armF: [2, 2] }, [{ t: 'cable', from: [118, 6] }])],
    ['Di fronte al cavo, gomiti incollati ai fianchi.', 'Spingi la maniglia in basso fino a distendere le braccia.', 'Stringi i tricipiti.', 'Lasciala risalire fino a poco oltre i 90° del gomito.'],
    { aliases: ['pushdown', 'push down', 'tricipiti ai cavi', 'rope'], tempo: 1.0 }),
  E('overhead-extension', 'Overhead triceps extension', 'animated',
    [stand({ armN: [165, 172], armF: [163, 170] }, [{ t: 'dumbbell' }]), stand({ armN: [162, -25], armF: [160, -27] }, [{ t: 'dumbbell' }])],
    ['Tieni un peso sopra la testa con entrambe le mani.', 'Portalo dietro la testa piegando solo i gomiti.', 'Gomiti rivolti verso l’alto.', 'Distendi le braccia.'],
    { aliases: ['overhead triceps', 'overhead extension', 'french press', 'skull'], tempo: 1.1 }),

  // ===== Core =====
  E('plank', 'Plank', 'still',
    [P({ anchor: { at: 'feet', x: 40 }, torso: 95, armN: [0, 90], armF: [2, 92], legN: [-84, -84], legF: [-85, -85], footN: 5, footF: 5 })],
    ['Avambracci sotto le spalle, gambe tese.', 'Forma una linea dalla testa ai talloni.', 'Stringi i glutei e tieni le costole basse.', 'Respira normalmente.'],
    { aliases: ['plank'] }),
  E('side-plank', 'Side plank', 'still',
    [P({ anchor: { at: 'feet', x: 40 }, torso: 102, armN: [0, 90], armF: [180, 180], legN: [-78, -78], legF: [-79, -79], footN: 5, footF: 5 })],
    ['Sdraiati su un fianco, gomito sotto la spalla.', 'Solleva le anche finché il corpo è dritto.', 'Piedi uno sopra l’altro (o uno davanti all’altro).', 'Resta senza far cedere le anche.'],
    { aliases: ['side plank', 'plank laterale'] }),
  E('dead-bug', 'Dead bug', 'animated',
    [
      lying({ armN: [180, 180], armF: [178, 178], legN: [178, 90], legF: [176, 88] }),
      lying({ armN: [180, 180], armF: [-95, -95], legN: [100, 100], legF: [176, 88] }),
    ],
    ['Sdraiati sulla schiena, braccia in alto, ginocchia sopra le anche.', 'Porta un braccio e la gamba opposta verso il pavimento.', 'Tieni la zona lombare a terra.', 'Torna e cambia lato.'],
    { aliases: ['dead bug'], tempo: 1.3 }),
  E('bird-dog', 'Bird dog', 'animated',
    [quad(), quad({ armN: [95, 95], legF: [-90, -90], footF: -90 })],
    ['A quattro zampe, schiena piatta.', 'Allunga un braccio in avanti e la gamba opposta indietro.', 'Non far ruotare le anche.', 'Torna e cambia lato.'],
    { aliases: ['bird dog', 'bird-dog'], tempo: 1.3 }),
  E('hanging-knee-raise', 'Hanging knee raise', 'animated',
    [
      P({ anchor: { at: 'hands', x: 104, y: -2 }, torso: 184, armN: [170, 176], armF: [168, 174], legN: [-4, -10], legF: [-6, -12] }, [{ t: 'bar', y: -2 }]),
      P({ anchor: { at: 'hands', x: 104, y: -2 }, torso: 178, armN: [170, 176], armF: [168, 174], legN: [105, 10], legF: [103, 8] }, [{ t: 'bar', y: -2 }]),
    ],
    ['Appeso alla sbarra a braccia tese.', 'Porta le ginocchia verso il petto.', 'Arrotola il bacino verso l’alto, senza oscillare.', 'Scendi lentamente.'],
    { aliases: ['knee raise', 'leg raise', 'hanging'], tempo: 1.1 }),
  E('crunch', 'Crunch', 'animated',
    [
      lying({ armN: [150, -40], armF: [148, -42], legN: [130, -15], legF: [128, -17] }),
      lying({ torso: -120, armN: [170, -20], armF: [168, -22], legN: [130, -15], legF: [128, -17] }),
    ],
    ['Sdraiati sulla schiena, ginocchia piegate.', 'Stacca le spalle dal pavimento arrotolando il busto.', 'Espira e stringi gli addominali.', 'Scendi lentamente.'],
    { aliases: ['crunch', 'sit-up', 'addominali'], tempo: 1.0 }),
  E('farmer-carry', 'Farmer carry', 'animated',
    [stand({ legN: [18, 5], legF: [-18, -25] }, [{ t: 'dumbbell' }]), stand({ legN: [-18, -25], legF: [18, 5] }, [{ t: 'dumbbell' }])],
    ['Prendi un peso pesante per mano.', 'In piedi, spalle basse e indietro.', 'Cammina con passi corti e regolari.', 'Addome contratto.'],
    { aliases: ['farmer', 'carry'], tempo: 0.5, hold: 0.05 }),

  // ===== Mobility =====
  E('cat-cow', 'Cat-cow', 'animated',
    [quad({ head: 150, torso: 84 }), quad({ head: 25, torso: 100 })],
    ['A quattro zampe, mani sotto le spalle.', 'Inspira: lascia scendere la pancia, alza petto e sguardo (mucca).', 'Espira: arrotonda la schiena verso l’alto, mento al petto (gatto).', 'Muoviti lentamente, una vertebra alla volta.'],
    { aliases: ['cat-cow', 'cat cow', 'gatto'], tempo: 1.6 }),
  E('worlds-greatest', "World's greatest stretch", 'animated',
    [
      P({ anchor: { at: 'feet', x: 135 }, torso: 118, armN: [6, 6], armF: [8, 8], legN: [72, -5], legF: [-55, -75] }),
      P({ anchor: { at: 'feet', x: 135 }, torso: 125, armN: [6, 6], armF: [178, 178], legN: [72, -5], legF: [-55, -75] }),
    ],
    ['Fai un affondo lungo, ginocchio dietro staccato da terra.', 'Appoggia a terra la mano interna e porta quel gomito verso il collo del piede.', 'Ruota e allunga l’altro braccio verso il soffitto, lo sguardo segue la mano.', 'Torna e ripeti, poi cambia lato.'],
    { aliases: ["world's greatest", 'worlds greatest', 'greatest stretch'], tempo: 1.6 }),
  E('ninety-ninety', '90/90 hip switches', 'animated',
    [
      P({ anchor: { at: 'hip', x: 100, y: 128 }, torso: 178, armN: [30, 30], armF: [-30, -30], legN: [95, 175], legF: [-95, -175], footN: 90, footF: -90 }),
      P({ anchor: { at: 'hip', x: 100, y: 128 }, torso: 178, armN: [30, 30], armF: [-30, -30], legN: [-95, -175], legF: [95, 175], footN: -90, footF: 90 }),
    ],
    ['Siediti con entrambe le ginocchia piegate a 90°: una gamba davanti, una di lato.', 'Schiena dritta, mani appoggiate dietro se serve.', 'Ruota entrambe le ginocchia dall’altra parte.', 'Muoviti lentamente, petto alto.'],
    { aliases: ['90/90', '90-90', 'hip switches'], tempo: 1.4 }),
  E('couch-stretch', 'Couch stretch', 'still',
    [kneelLunge({ anchor: { at: 'knee', x: 62 }, legN: [8, -172], footN: 90, legF: [82, 2], armN: [10, 10], armF: [8, 8] }, [{ t: 'wall', x: 54 }])],
    ['In ginocchio con il ginocchio dietro contro il muro o il divano e la tibia appoggiata.', 'Porta l’altro piede avanti in affondo.', 'Stringi il gluteo della gamba dietro e porta il bacino in retroversione.', 'Resta dritto e respira; cambia lato.'],
    { aliases: ['couch stretch', 'couch'] }),
  E('hip-flexor-stretch', 'Kneeling hip flexor stretch', 'still',
    [kneelLunge({ armN: [-20, 40], armF: [-18, 42] })],
    ['In ginocchio su un ginocchio, l’altro piede avanti.', 'Bacino in retroversione, stringi il gluteo dietro.', 'Spostati poco in avanti finché senti allungare la parte davanti dell’anca.', 'Busto eretto; cambia lato.'],
    { aliases: ['hip flexor', 'half-kneeling', 'half kneeling', 'flessori'] }),
  E('low-lunge', 'Low lunge (Anjaneyasana)', 'still',
    [kneelLunge({ legF: [84, 0], ...ARMS_UP, head: 172 })],
    ['Da un affondo, appoggia a terra il ginocchio dietro.', 'Ginocchio davanti sopra la caviglia.', 'Alza il petto e allunga le braccia verso l’alto.', 'Lascia scendere le anche in avanti con dolcezza; cambia lato.'],
    { aliases: ['low lunge', 'anjaneyasana', 'affondo basso'] }),
  E('lizard', 'Lizard pose', 'still',
    [P({ anchor: { at: 'knee', x: 60 }, torso: 108, armN: [0, 90], armF: [2, 92], legN: [-60, -90], legF: [95, 5], footN: -90 })],
    ['Da un affondo basso, appoggia entrambe le mani all’interno del piede davanti.', 'Scendi sugli avambracci se riesci.', 'Lascia scendere le anche verso il pavimento.', 'Respira; cambia lato.'],
    { aliases: ['lizard'] }),
  E('pigeon', 'Pigeon pose', 'still',
    [P({ anchor: { at: 'hip', x: 105, y: 122 }, torso: 165, armN: [10, 5], armF: [12, 7], legN: [-85, -90], legF: [110, -95], footN: 0, footF: -90 })],
    ['Da quattro zampe, porta un ginocchio in avanti dietro il polso.', 'Distendi l’altra gamba dritta indietro.', 'Allinea le anche e resta dritto, oppure piegati in avanti.', 'Respira verso l’anca; cambia lato.'],
    { aliases: ['pigeon', 'piccione'] }),
  E('pyramid', 'Pyramid pose', 'still',
    [P({ anchor: { at: 'feet', x: 125 }, torso: 98, armN: [8, 8], armF: [10, 10], legN: [22, 22], legF: [-22, -22] })],
    ['In piedi con un piede avanti e uno indietro, anche allineate.', 'Allunga la schiena, poi piegati in avanti sulla gamba davanti.', 'Mani sulla tibia, sui mattoncini o a terra.', 'Entrambe le gambe tese; cambia lato.'],
    { aliases: ['pyramid', 'parsvottanasana'] }),
  E('thread-needle', 'Thread the needle', 'still',
    [quad({ torso: 82, armN: [0, 0], armF: [55, 95], head: 60 })],
    ['A quattro zampe.', 'Fai scivolare un braccio sotto il corpo, palmo in alto.', 'Appoggia a terra quella spalla e l’orecchio.', 'Respira verso la parte alta della schiena; cambia lato.'],
    { aliases: ['thread the needle'] }),
  E('open-book', 'Thoracic open book', 'animated',
    [
      P({ anchor: { at: 'hip', x: 100, y: 126 }, torso: -90, armN: [90, 90], armF: [92, 92], legN: [150, 60], legF: [148, 58] }),
      P({ anchor: { at: 'hip', x: 100, y: 126 }, torso: -90, armN: [-160, -160], armF: [92, 92], legN: [150, 60], legF: [148, 58] }),
    ],
    ['Sdraiati su un fianco, ginocchia piegate, braccia tese davanti.', 'Apri il braccio sopra come un libro verso l’altro lato.', 'Segui la mano con lo sguardo; ginocchia unite.', 'Torna lentamente; ripeti, poi cambia lato.'],
    { aliases: ['open book', 'open books', 'thoracic'], tempo: 1.6 }),
  E('wall-slide', 'Wall slides', 'animated',
    [stand({ armN: [60, 176], armF: [62, 178] }, [{ t: 'wall', x: 128 }]), stand({ armN: [150, 176], armF: [152, 178] }, [{ t: 'wall', x: 128 }])],
    ['In piedi di fronte al muro, avambracci appoggiati.', 'Fai scivolare le braccia verso l’alto lungo il muro.', 'Non alzare le spalle; costole basse.', 'Scendi controllato.'],
    { aliases: ['wall slide', 'wall slides'], tempo: 1.4 }),
  E('neck-circles', 'Neck circles', 'animated',
    [stand({ head: 150 }), stand({ head: 180 }), stand({ head: 210 }), stand({ head: 180 })],
    ['In piedi o seduto con la schiena dritta, spalle rilassate.', 'Fai ruotare lentamente la testa in cerchio.', 'Movimento fluido e senza dolore.', 'A metà cambia direzione.'],
    { aliases: ['neck circle', 'neck'], tempo: 0.9, hold: 0.1 }),
  E('down-dog', 'Downward dog', 'still',
    [P({ anchor: { at: 'feet', x: 62 }, torso: 42, head: 30, armN: [42, 42], armF: [44, 44], legN: [-28, -28], legF: [-30, -30], footN: 50, footF: 50 })],
    ['Da quattro zampe, solleva le anche in alto e indietro.', 'Spingi via il pavimento con le mani.', 'Talloni verso il pavimento (le ginocchia possono piegarsi).', 'Schiena lunga, collo rilassato.'],
    { aliases: ['downward dog', 'down dog', 'cane a testa in giù', 'adho mukha'] }),
  E('down-dog-pedal', 'Downward dog with pedaling', 'animated',
    [
      P({ anchor: { at: 'farFoot', x: 62 }, torso: 42, head: 30, armN: [42, 42], armF: [44, 44], legN: [-10, -50], legF: [-30, -30], footN: 70, footF: 50 }),
      P({ anchor: { at: 'feet', x: 64 }, torso: 42, head: 30, armN: [42, 42], armF: [44, 44], legN: [-28, -28], legF: [-12, -48], footN: 50, footF: 70 }),
    ],
    ['Parti dal cane a testa in giù.', 'Piega un ginocchio e spingi l’altro tallone verso terra.', 'Alterna i lati lentamente.', 'Continua a spingere via il pavimento.'],
    { aliases: ['downward dog with pedaling', 'dog with pedal', 'pedaling', 'pedalling'], tempo: 0.9 }),
  E('cobra', 'Cobra', 'still',
    [prone({ anchor: { at: 'hip', x: 85, y: 130 }, torso: 130, head: 160, armN: [0, 0], armF: [2, 2] })],
    ['A pancia in giù, mani sotto le spalle.', 'Spingi delicatamente per sollevare il petto.', 'Anche a terra e spalle basse.', 'Respira e scendi lentamente.'],
    { aliases: ['cobra', 'upward dog', 'up dog'] }),
  E('childs-pose', "Child's pose", 'still',
    [P({ anchor: { at: 'knee', x: 104 }, torso: 60, head: 58, armN: [78, 90], armF: [80, 92], legN: [30, -92], legF: [28, -94], footN: -90, footF: -90 })],
    ['In ginocchio, alluci uniti, ginocchia divaricate.', 'Siediti indietro verso i talloni.', 'Porta le mani avanti e appoggia la fronte a terra.', 'Respira verso la schiena.'],
    { aliases: ["child's pose", 'child’s pose', 'childs pose', 'balasana', 'bambino'] }),
  E('forward-fold', 'Standing forward fold', 'still',
    [stand({ torso: 45, head: 35, armN: [50, 20], armF: [52, 22], legN: [-4, -4], legF: [-6, -6], anchor: { at: 'feet', x: 92 } })],
    ['In piedi, piedi alla larghezza delle anche.', 'Piegati dalle anche e lascia pendere il busto.', 'Piega le ginocchia quanto serve.', 'Rilassa il collo e respira.'],
    { aliases: ['forward fold', 'uttanasana', 'toe touch'] }),
  E('hamstring-stretch', 'Hamstring stretch', 'still',
    [lying({ legN: [180, 180], legF: [92, 92], armN: [160, 175], armF: [158, 173] })],
    ['Sdraiati sulla schiena, una gamba tesa a terra.', 'Solleva l’altra gamba tenendola dietro la coscia o con una cinghia.', 'Tienila tesa quanto ti è comodo.', 'Respira; cambia lato.'],
    { aliases: ['hamstring stretch', 'hamstring'] }),
  E('quad-stretch', 'Standing quad stretch', 'still',
    [stand({ anchor: { at: 'farFoot', x: 100 }, legF: [0, 0], legN: [2, -165], footN: 190, armN: [-15, -5], armF: [8, 8] })],
    ['In piedi, tieniti al muro se serve.', 'Prendi una caviglia e porta il tallone al gluteo.', 'Ginocchia unite, bacino in retroversione.', 'Cambia lato.'],
    { aliases: ['quad stretch', 'quadriceps stretch'] }),
  E('chest-stretch', 'Doorway chest stretch', 'still',
    [stand({ armN: [-90, 180], armF: [-88, 178], legN: [12, 8] }, [{ t: 'wall', x: 82 }])],
    ['Avambraccio sullo stipite della porta, gomito all’altezza della spalla.', 'Fai un piccolo passo avanti finché senti aprirsi il petto.', 'Spalle basse.', 'Cambia lato.'],
    { aliases: ['chest stretch', 'doorway', 'pec stretch'] }),
  E('bridge-pose', 'Bridge pose', 'still',
    [lying({ anchor: { at: 'hip', x: 105, y: 106 }, torso: -58, armN: [32, 32], armF: [30, 30], legN: [100, -5], legF: [98, -7] })],
    ['Sdraiati sulla schiena, ginocchia piegate, piedi a terra.', 'Spingi con i piedi e solleva le anche.', 'Porta le spalle sotto il corpo; braccia lunghe.', 'Resta, poi scendi lentamente una vertebra alla volta.'],
    { aliases: ['bridge pose', 'setu bandha'] }),
  E('supine-twist', 'Supine twist', 'still',
    [lying({ armN: [-180, -180], armF: [-80, -80], legN: [140, 60], legF: [138, 58] })],
    ['Sdraiati sulla schiena, ginocchia piegate.', 'Lascia cadere entrambe le ginocchia da un lato.', 'Braccia larghe; guarda dall’altra parte.', 'Entrambe le spalle a terra; cambia lato.'],
    { aliases: ['supine twist', 'torsione'] }),
  E('legs-up-wall', 'Legs up the wall', 'still',
    [lying({ anchor: { at: 'hip', x: 128, y: 128 }, legN: [178, 178], legF: [176, 176], footN: 90, footF: 90 }, [{ t: 'wall', x: 140 }])],
    ['Siediti di lato vicino a un muro, poi porta le gambe in alto appoggiate al muro.', 'Sdraiati, braccia rilassate.', 'Lascia riposare le gambe contro il muro.', 'Respira lentamente con espirazioni lunghe.'],
    { aliases: ['legs up the wall', 'viparita'] }),
  E('savasana', 'Savasana', 'still',
    [lying({ armN: [-10, -10], armF: [-8, -8], legN: [92, 92], legF: [94, 94] }, [{ t: 'mat' }])],
    ['Sdraiati sulla schiena, gambe rilassate, braccia lungo i fianchi.', 'Chiudi gli occhi.', 'Lascia che tutto il corpo diventi pesante.', 'Respira in modo naturale.'],
    { aliases: ['savasana', 'corpse', 'relaxation'] }),
  E('butterfly', 'Reclined butterfly', 'still',
    [lying({ legN: [140, 40], legF: [140, 40], armN: [-30, -30], armF: [-28, -28] })],
    ['Sdraiati sulla schiena.', 'Unisci le piante dei piedi e lascia aprire le ginocchia.', 'Braccia lungo i fianchi.', 'Lascia che la gravità apra le anche.'],
    { aliases: ['butterfly', 'farfalla', 'baddha konasana'] }),
  E('seated-breath', 'Seated breathing', 'still',
    [P({ anchor: { at: 'hip', x: 100, y: 128 }, torso: 178, armN: [25, 80], armF: [23, 78], legN: [95, -95], legF: [85, -85], footN: 0, footF: 0 })],
    ['Siediti dritto a terra o su una sedia.', 'Rilassa le spalle e chiudi gli occhi.', 'Segui lo schema del respiro (es. 4-4-4-4).', 'Respiro lento e silenzioso.'],
    { aliases: ['box breathing', 'breathing', 'respirazione', 'breath'] }),

  // ===== Yoga standing =====
  E('sun-salutation', 'Sun salutation A', 'animated',
    [
      stand({ anchor: { at: 'feet', x: 130 } }),
      stand({ anchor: { at: 'feet', x: 130 }, ...ARMS_UP, head: 170 }),
      stand({ anchor: { at: 'feet', x: 126 }, torso: 30, head: 15, armN: [8, 8], armF: [10, 10] }),
      P({ anchor: { at: 'feet', x: 45 }, torso: 99, armN: [0, 0], armF: [2, 2], legN: [-80, -80], legF: [-81, -81], footN: 5, footF: 5 }),
      P({ anchor: { at: 'feet', x: 45 }, torso: 92, armN: [-55, 20], armF: [-53, 22], legN: [-86, -86], legF: [-87, -87], footN: 5, footF: 5 }),
      P({ anchor: { at: 'feet', x: 45 }, torso: 135, head: 160, armN: [2, 2], armF: [4, 4], legN: [-88, -88], legF: [-89, -89], footN: 0, footF: 0 }),
      P({ anchor: { at: 'feet', x: 60 }, torso: 42, head: 30, armN: [42, 42], armF: [44, 44], legN: [-28, -28], legF: [-30, -30], footN: 50, footF: 50 }),
    ],
    ['In piedi, inspira e allunga le braccia in alto.', 'Espira e piegati in avanti; fai un passo o un salto indietro in plank.', 'Scendi, inspira nel cane a testa in su, espira nel cane a testa in giù.', 'Fai un passo avanti, piegati e risali. Muoviti con il respiro.'],
    { aliases: ['sun salutation', 'surya namaskar', 'saluto al sole'], tempo: 1.4, hold: 0.6 }),
  E('warrior-1', 'Warrior I', 'still',
    [stand({ anchor: { at: 'feet', x: 128 }, legN: [70, 0], legF: [-30, -30], ...ARMS_UP, head: 172 })],
    ['Porta un piede indietro, tallone dietro a terra e inclinato.', 'Piega il ginocchio davanti sopra la caviglia.', 'Anche rivolte in avanti, braccia in alto.', 'Resta e respira; cambia lato.'],
    { aliases: ['warrior i', 'warrior 1', 'virabhadrasana i', 'guerriero 1'] }),
  E('warrior-2', 'Warrior II', 'still',
    [stand({ anchor: { at: 'feet', x: 135 }, legN: [70, 0], legF: [-38, -38], armN: [90, 90], armF: [-90, -90], head: 175 })],
    ['Gambe larghe, piede davanti in avanti, piede dietro parallelo al bordo posteriore del tappetino.', 'Piega il ginocchio davanti sopra la caviglia.', 'Braccia aperte all’altezza delle spalle, sguardo oltre la mano davanti.', 'Resta; cambia lato.'],
    { aliases: ['warrior ii', 'warrior 2', 'virabhadrasana ii', 'guerriero 2'] }),
  E('triangle', 'Triangle pose', 'still',
    [stand({ anchor: { at: 'feet', x: 140 }, torso: 105, legN: [25, 25], legF: [-28, -28], armN: [12, 12], armF: [192, 192] })],
    ['Gambe larghe e tese, punta del piede davanti in avanti.', 'Allungati in avanti, poi scendi verso la tibia davanti.', 'Il braccio sopra va verso l’alto; apri il petto.', 'Resta; cambia lato.'],
    { aliases: ['triangle', 'trikonasana', 'triangolo'] }),
  E('chair-pose', 'Chair pose', 'still',
    [stand({ torso: 155, legN: [65, -18], legF: [63, -20], armN: [160, 160], armF: [158, 158] })],
    ['Piedi uniti, siediti indietro come su una sedia.', 'Allunga le braccia in alto accanto alle orecchie.', 'Peso sui talloni.', 'Resta e respira.'],
    { aliases: ['chair pose', 'utkatasana', 'sedia'] }),
  E('tree-pose', 'Tree pose', 'still',
    [stand({ legF: [40, -150], footF: 90, armN: [-30, 150], armF: [-28, 152] })],
    ['In piedi su una gamba.', 'Appoggia l’altro piede sul polpaccio o all’interno della coscia (non sul ginocchio).', 'Mani al petto o sopra la testa.', 'Fissa lo sguardo su un punto; cambia lato.'],
    { aliases: ['tree', 'vrksasana', 'albero'] }),

  // ===== No media needed =====
  E('cardio', 'Cardio', 'none', [], ['Tieni un ritmo che riesci a mantenere.', 'Segui il tempo o gli intervalli indicati.'], {
    aliases: ['bike', 'rower', 'rowing machine', 'run', 'running', 'jog', 'walk', 'treadmill', 'elliptical', 'interval', 'cyclette', 'corsa', 'camminata', 'skip', 'jump rope', 'stairs', 'cardio', 'swim'],
  }),
];

export const LIBRARY_BY_ID: Record<string, ExerciseInfo> = Object.fromEntries(LIBRARY.map((e) => [e.id, e]));
export const MEDIA_IDS = LIBRARY.map((e) => e.id);
