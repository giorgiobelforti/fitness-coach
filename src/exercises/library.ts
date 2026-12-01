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
    ['Bar on your upper back, feet shoulder-width, toes slightly out.', 'Brace your core, sit hips back and down until thighs are at least parallel.', 'Keep knees tracking over toes and chest proud.', 'Drive up through the whole foot to stand tall.'],
    { aliases: ['back squat', 'squat', 'barbell squat', 'squat con bilanciere'], tempo: 1.3 }),
  E('front-squat', 'Front squat', 'animated',
    [
      stand({ armN: [60, 175], armF: [62, 176] }, [{ t: 'barbell' }]),
      stand({ torso: 160, armN: [80, 160], armF: [82, 162], legN: [84, -25], legF: [82, -27] }, [{ t: 'barbell' }]),
    ],
    ['Bar resting on the front of your shoulders, elbows high.', 'Sit straight down between your heels, torso upright.', 'Keep elbows up the whole time.', 'Stand up by pushing the floor away.'],
    { aliases: ['front squat'], tempo: 1.3 }),
  E('goblet-squat', 'Goblet squat', 'animated',
    [
      stand({ armN: [22, 162], armF: [24, 164] }, [{ t: 'kettlebell' }]),
      stand({ torso: 160, armN: [55, 160], armF: [57, 162], legN: [85, -25], legF: [83, -27] }, [{ t: 'kettlebell' }]),
    ],
    ['Hold a dumbbell or kettlebell at your chest.', 'Sit down between your knees, elbows pushing knees out.', 'Keep heels down and chest up.', 'Stand up and squeeze your glutes.'],
    { aliases: ['goblet squat', 'goblet'], tempo: 1.3 }),
  E('squat-hold', 'Deep squat hold', 'still',
    [stand({ torso: 158, armN: [70, 95], armF: [72, 97], legN: [88, -28], legF: [86, -30] })],
    ['Feet a bit wider than hips, toes slightly out.', 'Sink as low as you can with heels on the floor.', 'Push knees out with your elbows, chest tall.', 'Hold a doorframe if needed and breathe slowly.'],
    { aliases: ['deep squat', 'squat hold', 'deep squat hold', 'goblet squat hold'] }),
  E('bodyweight-squat', 'Air squat', 'animated',
    [stand({ armN: [10, 10], armF: [8, 8] }), stand({ torso: 150, armN: [92, 92], armF: [90, 90], legN: [82, -22], legF: [80, -24] })],
    ['Feet shoulder-width, arms forward for balance.', 'Sit back and down to parallel.', 'Keep heels down and back flat.', 'Stand up tall.'],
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
    ['Sit with your back flat on the pad, feet hip-width on the platform.', 'Lower the sled until knees are near 90°.', 'Don’t let your lower back round off the seat.', 'Press back up without locking your knees hard.'],
    { aliases: ['leg press', 'pressa'], tempo: 1.2 }),

  // ===== Hinges =====
  E('deadlift', 'Deadlift', 'animated',
    [
      stand({ torso: 118, armN: [2, 2], armF: [0, 0], legN: [58, -12], legF: [56, -14], anchor: { at: 'feet', x: 92 } }, [{ t: 'barbell' }]),
      stand({ armN: [3, 3], armF: [1, 1], anchor: { at: 'feet', x: 92 } }, [{ t: 'barbell' }]),
    ],
    ['Bar over mid-foot, grip just outside your legs.', 'Hips back, chest up, flat back, take the slack out of the bar.', 'Push the floor away and stand up with the bar close to your legs.', 'Lower it the same way, hips back first.'],
    { aliases: ['deadlift', 'stacco', 'trap bar', 'conventional'], tempo: 1.4 }),
  E('rdl', 'Romanian deadlift', 'animated',
    [
      stand({ armN: [3, 3], armF: [1, 1] }, [{ t: 'barbell' }]),
      stand({ torso: 100, armN: [2, 2], armF: [0, 0], legN: [14, 0], legF: [12, -2], anchor: { at: 'feet', x: 92 } }, [{ t: 'barbell' }]),
    ],
    ['Stand tall holding the bar, soft knees.', 'Push hips back and slide the bar down your thighs.', 'Keep your back flat; stop when you feel a strong hamstring stretch.', 'Squeeze glutes to stand back up.'],
    { aliases: ['romanian deadlift', 'rdl', 'stacco rumeno', 'stiff leg'], tempo: 1.5 }),
  E('kb-swing', 'Kettlebell swing', 'animated',
    [
      stand({ torso: 120, armN: [-15, -15], armF: [-17, -17], legN: [30, -5], legF: [28, -7] }, [{ t: 'kettlebell' }]),
      stand({ armN: [92, 92], armF: [90, 90] }, [{ t: 'kettlebell' }]),
    ],
    ['Hike the bell back between your legs, hips back.', 'Snap your hips forward to float the bell to chest height.', 'Arms stay relaxed; the power comes from your hips.', 'Let it fall back and repeat.'],
    { aliases: ['kettlebell swing', 'kb swing', 'swing'], tempo: 0.7, hold: 0.1 }),
  E('hip-thrust', 'Hip thrust', 'animated',
    [
      P({ anchor: { at: 'feet', x: 140 }, torso: -112, armN: [-40, 20], armF: [-42, 18], legN: [128, -12], legF: [126, -14] }, [{ t: 'bench', x: 28, y: 104, w: 44 }, { t: 'barbell' }]),
      P({ anchor: { at: 'feet', x: 140 }, torso: -92, armN: [-20, 60], armF: [-22, 58], legN: [92, 0], legF: [90, -2] }, [{ t: 'bench', x: 28, y: 104, w: 44 }, { t: 'barbell' }]),
    ],
    ['Upper back on a bench, bar across your hips, feet flat.', 'Drive through your heels and lift hips until your body is a straight line.', 'Chin tucked, squeeze glutes hard at the top.', 'Lower with control.'],
    { aliases: ['hip thrust', 'glute thrust'], tempo: 1.1 }),
  E('glute-bridge', 'Glute bridge', 'animated',
    [
      lying({ anchor: { at: 'hip', x: 105, y: 130 }, torso: -90, armN: [30, 30], armF: [28, 28], legN: [125, -15], legF: [123, -17] }),
      lying({ anchor: { at: 'hip', x: 105, y: 108 }, torso: -60, armN: [30, 30], armF: [28, 28], legN: [100, -5], legF: [98, -7] }),
    ],
    ['Lie on your back, knees bent, feet flat near your hips.', 'Press through your heels and lift your hips.', 'Make a straight line from shoulders to knees.', 'Pause, then lower slowly.'],
    { aliases: ['glute bridge', 'ponte glutei', 'bridge'], tempo: 1.1 }),

  // ===== Lunges =====
  E('lunge', 'Lunge', 'animated',
    [
      stand({}),
      stand({ legN: [78, -2], legF: [-22, -88], footF: 2 }),
    ],
    ['Stand tall, then take a long step.', 'Lower until your back knee nearly touches the floor.', 'Front knee over the ankle, torso upright.', 'Push through the front heel to come up (walking: step through).'],
    { aliases: ['walking lunge', 'lunge', 'affondi', 'reverse lunge', 'forward lunge', 'affondo'], tempo: 1.1 }),
  E('split-squat', 'Bulgarian split squat', 'animated',
    [
      stand({ legN: [10, 5], legF: [-30, -120] }, [{ t: 'box', x: 22, y: 104, w: 40, h: 34 }]),
      stand({ legN: [78, -4], legF: [-12, -112] }, [{ t: 'box', x: 22, y: 104, w: 40, h: 34 }]),
    ],
    ['Rear foot on a bench behind you, front foot far enough forward.', 'Lower straight down until the front thigh is near parallel.', 'Keep the front heel down and torso tall.', 'Drive up through the front foot.'],
    { aliases: ['bulgarian', 'split squat', 'rear foot elevated'], tempo: 1.2 }),
  E('step-up', 'Step-up', 'animated',
    [
      stand({ anchor: { at: 'hip', x: 72, y: 79 }, legN: [70, 0], legF: [-2, -2] }, [{ t: 'box', x: 84, y: 120, w: 50, h: 18 }]),
      stand({ anchor: { at: 'hip', x: 99, y: 63 }, legN: [0, 0], legF: [-30, -60] }, [{ t: 'box', x: 84, y: 120, w: 50, h: 18 }]),
    ],
    ['Put one whole foot on a box or bench.', 'Drive through that heel to stand up on it.', 'Don’t push off the back foot.', 'Step down with control.'],
    { aliases: ['step up', 'step-up'], tempo: 1.1 }),

  // ===== Machines / isolation legs =====
  E('leg-curl', 'Leg curl', 'animated',
    [
      prone({ anchor: { at: 'hip', x: 100, y: 96 }, legN: [-88, -88], legF: [-90, -90], armN: [88, 80], armF: [86, 78] }, [{ t: 'bench', x: 40, y: 101, w: 110 }, { t: 'pad', at: 'ankle' }]),
      prone({ anchor: { at: 'hip', x: 100, y: 96 }, legN: [-88, 170], legF: [-90, 168], armN: [88, 80], armF: [86, 78] }, [{ t: 'bench', x: 40, y: 101, w: 110 }, { t: 'pad', at: 'ankle' }]),
    ],
    ['Lie face down with the pad just above your heels.', 'Curl your heels toward your glutes.', 'Pause and squeeze the hamstrings.', 'Lower slowly — don’t let the weight drop.'],
    { aliases: ['leg curl', 'hamstring curl', 'leg curl sdraiato'], tempo: 1.1 }),
  E('leg-extension', 'Leg extension', 'animated',
    [
      seatedBench({ armN: [10, 60], armF: [12, 62] }, [{ t: 'pad', at: 'ankle' }]),
      seatedBench({ armN: [10, 60], armF: [12, 62], legN: [90, 88], legF: [88, 86] }, [{ t: 'pad', at: 'ankle' }]),
    ],
    ['Sit with the pad on your lower shins, knees at the seat edge.', 'Straighten your legs fully.', 'Squeeze the quads for a second.', 'Lower with control.'],
    { aliases: ['leg extension'], tempo: 1.0 }),
  E('calf-raise', 'Calf raise', 'animated',
    [
      stand({ anchor: { at: 'hip', x: 100, y: 79 } }, [{ t: 'dumbbell' }]),
      stand({ anchor: { at: 'hip', x: 100, y: 71 }, footN: 48, footF: 46 }, [{ t: 'dumbbell' }]),
    ],
    ['Stand on the balls of your feet (a step lets you go deeper).', 'Rise as high as you can.', 'Pause at the top, then lower slowly into a full stretch.', 'Keep knees straight but not locked.'],
    { aliases: ['calf raise', 'calf', 'polpacci'], tempo: 0.9 }),

  // ===== Pressing =====
  E('bench-press', 'Bench press', 'animated',
    [
      lyingBench({ armN: [178, 178], armF: [176, 176] }, [{ t: 'barbell' }]),
      lyingBench({ armN: [72, 180], armF: [70, 178] }, [{ t: 'barbell' }]),
    ],
    ['Lie on the bench, eyes under the bar, feet planted.', 'Pinch shoulder blades together and grip just wider than shoulders.', 'Lower the bar to your lower chest with elbows ~45° from your body.', 'Press back up over your shoulders.'],
    { aliases: ['bench press', 'panca piana', 'barbell bench', 'panca'], tempo: 1.2 }),
  E('db-bench', 'Dumbbell bench press', 'animated',
    [
      lyingBench({ armN: [178, 178], armF: [176, 176] }, [{ t: 'dumbbell' }]),
      lyingBench({ armN: [78, 178], armF: [76, 176] }, [{ t: 'dumbbell' }]),
    ],
    ['Lie on the bench with a dumbbell in each hand above your chest.', 'Lower them to the sides of your chest.', 'Keep wrists stacked over elbows.', 'Press up and slightly together.'],
    { aliases: ['dumbbell bench', 'db bench', 'dumbbell press', 'panca manubri'], tempo: 1.2 }),
  E('incline-press', 'Incline dumbbell press', 'animated',
    [
      P({ anchor: { at: 'hip', x: 108, y: 110 }, torso: -140, armN: [178, 178], armF: [176, 176], legN: [80, 2], legF: [78, 0] }, [{ t: 'bench', x: 66, y: 112, w: 50, incline: 40 }, { t: 'dumbbell' }]),
      P({ anchor: { at: 'hip', x: 108, y: 110 }, torso: -140, armN: [60, 170], armF: [58, 168], legN: [80, 2], legF: [78, 0] }, [{ t: 'bench', x: 66, y: 112, w: 50, incline: 40 }, { t: 'dumbbell' }]),
    ],
    ['Set the bench to about 30°.', 'Lower the dumbbells to your upper chest.', 'Control 2–3 seconds on the way down.', 'Press up until arms are straight.'],
    { aliases: ['incline dumbbell press', 'incline press', 'incline bench', 'panca inclinata'], tempo: 1.3 }),
  E('ohp', 'Overhead press', 'animated',
    [
      stand({ armN: [60, 176], armF: [62, 178] }, [{ t: 'barbell' }]),
      stand({ armN: [177, 177], armF: [175, 175] }, [{ t: 'barbell' }]),
    ],
    ['Bar on the front of your shoulders, grip just outside shoulders.', 'Squeeze glutes and brace your core.', 'Press straight up, moving your head back then through.', 'Lock out overhead and lower to your shoulders.'],
    { aliases: ['overhead press', 'overhead barbell press', 'military press', 'ohp', 'lento avanti', 'shoulder press barbell'], tempo: 1.2 }),
  E('seated-db-press', 'Seated dumbbell shoulder press', 'animated',
    [
      seatedBench({ armN: [25, 175], armF: [27, 177] }, [{ t: 'dumbbell' }]),
      seatedBench({ armN: [176, 176], armF: [174, 174] }, [{ t: 'dumbbell' }]),
    ],
    ['Sit tall with dumbbells at shoulder height.', 'Ribs down, press up until arms are straight.', 'Press slightly in front of your face.', 'Lower slowly to shoulder level.'],
    { aliases: ['dumbbell shoulder press', 'shoulder press', 'lento manubri', 'arnold'], tempo: 1.2 }),
  E('push-up', 'Push-up', 'animated',
    [
      P({ anchor: { at: 'hands', x: 140, y: 136 }, torso: 102, armN: [0, 0], armF: [2, 2], legN: [-78, -78], legF: [-79, -79], footN: 0, footF: 0 }),
      P({ anchor: { at: 'hands', x: 140, y: 136 }, torso: 93, armN: [-55, 15], armF: [-53, 17], legN: [-85, -85], legF: [-86, -86], footN: 0, footF: 0 }),
    ],
    ['Hands under shoulders, body in one straight line.', 'Lower your chest to just above the floor, elbows ~45°.', 'Keep glutes and core tight.', 'Push the floor away.'],
    { aliases: ['push-up', 'push up', 'pushup', 'piegamenti', 'flessioni'], tempo: 1.0 }),
  E('dips', 'Dips', 'animated',
    [
      P({ anchor: { at: 'hands', x: 104, y: 74 }, torso: 175, armN: [2, 2], armF: [0, 0], legN: [5, -30], legF: [3, -32] }, [{ t: 'bar', y: 74 }]),
      P({ anchor: { at: 'hands', x: 104, y: 74 }, torso: 160, armN: [-55, 25], armF: [-57, 23], legN: [15, -30], legF: [13, -32] }, [{ t: 'bar', y: 74 }]),
    ],
    ['Support yourself on the bars, arms straight.', 'Lean slightly forward and lower until shoulders are just below elbows.', 'Keep shoulders down, away from your ears.', 'Press back up (use an assisted machine or band if needed).'],
    { aliases: ['dips', 'dip', 'parallele'], tempo: 1.2 }),
  E('chest-fly', 'Chest fly', 'animated',
    [
      lyingBench({ armN: [178, 175], armF: [176, 173] }, [{ t: 'dumbbell' }]),
      lyingBench({ armN: [100, 130], armF: [98, 128] }, [{ t: 'dumbbell' }]),
    ],
    ['Lie on a bench with dumbbells above your chest, slight bend in the elbows.', 'Open your arms in a wide arc until you feel a chest stretch.', 'Keep the elbow angle fixed.', 'Hug them back together.'],
    { aliases: ['fly', 'flye', 'croci', 'cable fly', 'pec deck'], tempo: 1.3 }),

  // ===== Pulling =====
  E('pull-up', 'Pull-up', 'animated',
    [
      P({ anchor: { at: 'hands', x: 104, y: -2 }, torso: 186, armN: [168, 176], armF: [166, 174], legN: [-5, -35], legF: [-7, -37] }, [{ t: 'bar', y: -2 }]),
      P({ anchor: { at: 'hands', x: 104, y: -2 }, torso: 186, armN: [25, 178], armF: [23, 176], legN: [0, -35], legF: [-2, -37] }, [{ t: 'bar', y: -2 }]),
    ],
    ['Hang from the bar, hands just wider than shoulders.', 'Pull your shoulder blades down, then pull your chest to the bar.', 'Chin over the bar, no swinging.', 'Lower all the way to a full hang (use a band or assisted machine if needed).'],
    { aliases: ['pull-up', 'pull up', 'pullup', 'chin-up', 'chin up', 'trazioni'], tempo: 1.2 }),
  E('lat-pulldown', 'Lat pulldown', 'animated',
    [
      seatedBench({ armN: [172, 175], armF: [170, 173] }, [{ t: 'cable', from: [100, 6] }]),
      seatedBench({ armN: [-15, 172], armF: [-17, 170] }, [{ t: 'cable', from: [100, 6] }]),
    ],
    ['Sit with thighs under the pads, grip the bar.', 'Lean back slightly, chest up.', 'Pull the bar to your upper chest, elbows down and back.', 'Let it rise slowly to a full stretch.'],
    { aliases: ['lat pulldown', 'pulldown', 'lat machine'], tempo: 1.2 }),
  E('barbell-row', 'Barbell row', 'animated',
    [
      stand({ torso: 108, armN: [2, 2], armF: [0, 0], legN: [28, -6], legF: [26, -8] }, [{ t: 'barbell' }]),
      stand({ torso: 108, armN: [-70, 25], armF: [-72, 23], legN: [28, -6], legF: [26, -8] }, [{ t: 'barbell' }]),
    ],
    ['Hinge forward with a flat back, bar hanging at arm’s length.', 'Pull the bar to your belly button.', 'Squeeze your shoulder blades together.', 'Lower with control; keep your torso still.'],
    { aliases: ['barbell row', 'pendlay', 'rematore', 'bent over row', 'row'], tempo: 1.0 }),
  E('db-row', 'Dumbbell row', 'animated',
    [
      P({ anchor: { at: 'feet', x: 70 }, torso: 100, armN: [2, 2], armF: [6, 6], legN: [10, 0], legF: [40, -40] }, [{ t: 'bench', x: 100, y: 104, w: 60 }, { t: 'dumbbell', one: true }]),
      P({ anchor: { at: 'feet', x: 70 }, torso: 100, armN: [-75, 20], armF: [6, 6], legN: [10, 0], legF: [40, -40] }, [{ t: 'bench', x: 100, y: 104, w: 60 }, { t: 'dumbbell', one: true }]),
    ],
    ['Support yourself on a bench, back flat.', 'Row the dumbbell toward your hip.', 'Lead with the elbow, don’t twist.', 'Lower to a full stretch.'],
    { aliases: ['dumbbell row', 'chest-supported', 'one-arm row', 'single arm row', 'rematore manubrio', 'db row'], tempo: 1.0 }),
  E('cable-row', 'Seated cable row', 'animated',
    [
      P({ anchor: { at: 'hip', x: 70, y: 122 }, torso: 165, armN: [90, 90], armF: [88, 88], legN: [80, 100], legF: [78, 98] }, [{ t: 'cable', from: [190, 112] }]),
      P({ anchor: { at: 'hip', x: 70, y: 122 }, torso: 178, armN: [-50, 85], armF: [-52, 83], legN: [80, 100], legF: [78, 98] }, [{ t: 'cable', from: [190, 112] }]),
    ],
    ['Sit tall, knees soft, arms reaching forward.', 'Pull the handle to your stomach, elbows close.', 'Squeeze shoulder blades, chest up.', 'Reach forward slowly.'],
    { aliases: ['cable row', 'seated row', 'pulley'], tempo: 1.1 }),
  E('face-pull', 'Face pull', 'animated',
    [
      stand({ armN: [92, 92], armF: [90, 90] }, [{ t: 'cable', from: [190, 52] }]),
      stand({ armN: [-90, 172], armF: [-92, 170] }, [{ t: 'cable', from: [190, 52] }]),
    ],
    ['Rope at face height, thumbs pointing back.', 'Pull toward your eyes, elbows high and wide.', 'Rotate so your hands end beside your ears.', 'Return slowly.'],
    { aliases: ['face pull', 'face-pull'], tempo: 1.0 }),
  E('band-pull-apart', 'Band pull-apart', 'animated',
    [stand({ armN: [90, 90], armF: [88, 88] }, [{ t: 'band' }]), stand({ armN: [40, 60], armF: [-60, -40] }, [{ t: 'band' }])],
    ['Hold a band at shoulder height, arms straight.', 'Pull it apart until it touches your chest.', 'Squeeze shoulder blades, ribs down.', 'Return slowly.'],
    { aliases: ['pull-apart', 'pull apart', 'band pull'], tempo: 0.9 }),

  // ===== Arms / shoulders =====
  E('lateral-raise', 'Lateral raise', 'animated',
    [stand({ armN: [8, 8], armF: [6, 6] }, [{ t: 'dumbbell' }]), stand({ armN: [80, 82], armF: [78, 80] }, [{ t: 'dumbbell' }])],
    ['Dumbbells at your sides, slight bend in the elbows.', 'Raise your arms out to the sides to shoulder height.', 'Lead with your elbows; no swinging.', 'Lower slowly.'],
    { aliases: ['lateral raise', 'alzate laterali', 'side raise', 'cable lateral'], tempo: 1.0 }),
  E('front-raise', 'Front raise', 'animated',
    [stand({ armN: [10, 10] }, [{ t: 'dumbbell' }]), stand({ armN: [92, 92], armF: [90, 90] }, [{ t: 'dumbbell' }])],
    ['Dumbbells in front of your thighs.', 'Raise to shoulder height with straight arms.', 'No leaning back.', 'Lower slowly.'],
    { aliases: ['front raise', 'alzate frontali'], tempo: 1.0 }),
  E('biceps-curl', 'Biceps curl', 'animated',
    [stand({ armN: [2, 2], armF: [0, 0] }, [{ t: 'dumbbell' }]), stand({ armN: [6, 165], armF: [4, 163] }, [{ t: 'dumbbell' }])],
    ['Stand tall, elbows by your sides.', 'Curl the weight up without moving your upper arm.', 'Squeeze at the top.', 'Lower all the way down slowly.'],
    { aliases: ['curl', 'bicipiti', 'hammer curl', 'incline curl', 'incline dumbbell curl'], tempo: 1.0 }),
  E('triceps-pushdown', 'Triceps pushdown', 'animated',
    [stand({ armN: [4, 150], armF: [2, 148] }, [{ t: 'cable', from: [118, 6] }]), stand({ armN: [4, 4], armF: [2, 2] }, [{ t: 'cable', from: [118, 6] }])],
    ['Face the cable, elbows glued to your sides.', 'Push the handle down until your arms are straight.', 'Squeeze the triceps.', 'Let it come up to just above 90° at the elbow.'],
    { aliases: ['pushdown', 'push down', 'tricipiti ai cavi', 'rope'], tempo: 1.0 }),
  E('overhead-extension', 'Overhead triceps extension', 'animated',
    [stand({ armN: [165, 172], armF: [163, 170] }, [{ t: 'dumbbell' }]), stand({ armN: [162, -25], armF: [160, -27] }, [{ t: 'dumbbell' }])],
    ['Hold a weight overhead with both hands.', 'Lower it behind your head by bending only the elbows.', 'Keep elbows pointing up.', 'Straighten your arms.'],
    { aliases: ['overhead triceps', 'overhead extension', 'french press', 'skull'], tempo: 1.1 }),

  // ===== Core =====
  E('plank', 'Plank', 'still',
    [P({ anchor: { at: 'feet', x: 40 }, torso: 95, armN: [0, 90], armF: [2, 92], legN: [-84, -84], legF: [-85, -85], footN: 5, footF: 5 })],
    ['Forearms under shoulders, legs straight.', 'Make one line from head to heels.', 'Squeeze glutes and pull ribs down.', 'Breathe normally.'],
    { aliases: ['plank'] }),
  E('side-plank', 'Side plank', 'still',
    [P({ anchor: { at: 'feet', x: 40 }, torso: 102, armN: [0, 90], armF: [180, 180], legN: [-78, -78], legF: [-79, -79], footN: 5, footF: 5 })],
    ['Lie on your side, elbow under shoulder.', 'Lift your hips so your body is straight.', 'Stack your feet (or stagger them).', 'Hold without letting hips sag.'],
    { aliases: ['side plank', 'plank laterale'] }),
  E('dead-bug', 'Dead bug', 'animated',
    [
      lying({ armN: [180, 180], armF: [178, 178], legN: [178, 90], legF: [176, 88] }),
      lying({ armN: [180, 180], armF: [-95, -95], legN: [100, 100], legF: [176, 88] }),
    ],
    ['Lie on your back, arms up, knees over hips.', 'Lower one arm and the opposite leg toward the floor.', 'Keep your lower back pressed down.', 'Return and switch sides.'],
    { aliases: ['dead bug'], tempo: 1.3 }),
  E('bird-dog', 'Bird dog', 'animated',
    [quad(), quad({ armN: [95, 95], legF: [-90, -90], footF: -90 })],
    ['On hands and knees, back flat.', 'Reach one arm forward and the opposite leg back.', 'Don’t let your hips rotate.', 'Return and switch sides.'],
    { aliases: ['bird dog', 'bird-dog'], tempo: 1.3 }),
  E('hanging-knee-raise', 'Hanging knee raise', 'animated',
    [
      P({ anchor: { at: 'hands', x: 104, y: -2 }, torso: 184, armN: [170, 176], armF: [168, 174], legN: [-4, -10], legF: [-6, -12] }, [{ t: 'bar', y: -2 }]),
      P({ anchor: { at: 'hands', x: 104, y: -2 }, torso: 178, armN: [170, 176], armF: [168, 174], legN: [105, 10], legF: [103, 8] }, [{ t: 'bar', y: -2 }]),
    ],
    ['Hang from a bar with straight arms.', 'Curl your knees up toward your chest.', 'Tilt the pelvis up; no swinging.', 'Lower slowly.'],
    { aliases: ['knee raise', 'leg raise', 'hanging'], tempo: 1.1 }),
  E('crunch', 'Crunch', 'animated',
    [
      lying({ armN: [150, -40], armF: [148, -42], legN: [130, -15], legF: [128, -17] }),
      lying({ torso: -120, armN: [170, -20], armF: [168, -22], legN: [130, -15], legF: [128, -17] }),
    ],
    ['Lie on your back, knees bent.', 'Curl your shoulders off the floor.', 'Exhale and squeeze your abs.', 'Lower slowly.'],
    { aliases: ['crunch', 'sit-up', 'addominali'], tempo: 1.0 }),
  E('farmer-carry', 'Farmer carry', 'animated',
    [stand({ legN: [18, 5], legF: [-18, -25] }, [{ t: 'dumbbell' }]), stand({ legN: [-18, -25], legF: [18, 5] }, [{ t: 'dumbbell' }])],
    ['Pick up heavy weights in each hand.', 'Stand tall, shoulders down and back.', 'Walk with short, steady steps.', 'Keep your core tight.'],
    { aliases: ['farmer', 'carry'], tempo: 0.5, hold: 0.05 }),

  // ===== Mobility =====
  E('cat-cow', 'Cat-cow', 'animated',
    [quad({ head: 150, torso: 84 }), quad({ head: 25, torso: 100 })],
    ['On hands and knees, hands under shoulders.', 'Inhale: drop the belly, lift chest and gaze (cow).', 'Exhale: round the spine up, tuck the chin (cat).', 'Move slowly, one vertebra at a time.'],
    { aliases: ['cat-cow', 'cat cow', 'gatto'], tempo: 1.6 }),
  E('worlds-greatest', "World's greatest stretch", 'animated',
    [
      P({ anchor: { at: 'feet', x: 135 }, torso: 118, armN: [6, 6], armF: [8, 8], legN: [72, -5], legF: [-55, -75] }),
      P({ anchor: { at: 'feet', x: 135 }, torso: 125, armN: [6, 6], armF: [178, 178], legN: [72, -5], legF: [-55, -75] }),
    ],
    ['Step into a long lunge, back knee off the floor.', 'Put the inside hand on the floor and drop that elbow toward your instep.', 'Rotate and reach the other arm to the ceiling, eyes follow the hand.', 'Return and repeat, then switch sides.'],
    { aliases: ["world's greatest", 'worlds greatest', 'greatest stretch'], tempo: 1.6 }),
  E('ninety-ninety', '90/90 hip switches', 'animated',
    [
      P({ anchor: { at: 'hip', x: 100, y: 128 }, torso: 178, armN: [30, 30], armF: [-30, -30], legN: [95, 175], legF: [-95, -175], footN: 90, footF: -90 }),
      P({ anchor: { at: 'hip', x: 100, y: 128 }, torso: 178, armN: [30, 30], armF: [-30, -30], legN: [-95, -175], legF: [95, 175], footN: -90, footF: 90 }),
    ],
    ['Sit with both knees bent at 90°: one leg in front, one to the side.', 'Sit tall, hands lightly behind you if needed.', 'Rotate both knees to the other side.', 'Move slowly, keeping your chest up.'],
    { aliases: ['90/90', '90-90', 'hip switches'], tempo: 1.4 }),
  E('couch-stretch', 'Couch stretch', 'still',
    [kneelLunge({ anchor: { at: 'knee', x: 62 }, legN: [8, -172], footN: 90, legF: [82, 2], armN: [10, 10], armF: [8, 8] }, [{ t: 'wall', x: 54 }])],
    ['Kneel with your back knee against a wall/couch and shin up it.', 'Step the other foot forward into a lunge.', 'Squeeze the glute of the back leg and tuck your pelvis.', 'Stay tall and breathe; switch sides.'],
    { aliases: ['couch stretch', 'couch'] }),
  E('hip-flexor-stretch', 'Kneeling hip flexor stretch', 'still',
    [kneelLunge({ armN: [-20, 40], armF: [-18, 42] })],
    ['Kneel on one knee, other foot forward.', 'Tuck your pelvis under and squeeze the back glute.', 'Shift forward slightly until you feel the front of the hip stretch.', 'Keep your torso upright; switch sides.'],
    { aliases: ['hip flexor', 'half-kneeling', 'half kneeling', 'flessori'] }),
  E('low-lunge', 'Low lunge (Anjaneyasana)', 'still',
    [kneelLunge({ legF: [84, 0], ...ARMS_UP, head: 172 })],
    ['From a lunge, lower your back knee to the floor.', 'Front knee over the ankle.', 'Lift your chest and reach your arms up.', 'Sink the hips forward gently; switch sides.'],
    { aliases: ['low lunge', 'anjaneyasana', 'affondo basso'] }),
  E('lizard', 'Lizard pose', 'still',
    [P({ anchor: { at: 'knee', x: 60 }, torso: 108, armN: [0, 90], armF: [2, 92], legN: [-60, -90], legF: [95, 5], footN: -90 })],
    ['From a low lunge, place both hands inside your front foot.', 'Lower onto your forearms if you can.', 'Let the hips sink toward the floor.', 'Breathe; switch sides.'],
    { aliases: ['lizard'] }),
  E('pigeon', 'Pigeon pose', 'still',
    [P({ anchor: { at: 'hip', x: 105, y: 122 }, torso: 165, armN: [10, 5], armF: [12, 7], legN: [-85, -90], legF: [110, -95], footN: 0, footF: -90 })],
    ['From all fours, bring one knee forward behind your wrist.', 'Extend the other leg straight back.', 'Square your hips and sit tall, or fold forward.', 'Breathe into the hip; switch sides.'],
    { aliases: ['pigeon', 'piccione'] }),
  E('pyramid', 'Pyramid pose', 'still',
    [P({ anchor: { at: 'feet', x: 125 }, torso: 98, armN: [8, 8], armF: [10, 10], legN: [22, 22], legF: [-22, -22] })],
    ['Stand with one foot forward, one back, hips square.', 'Lengthen your spine, then hinge forward over the front leg.', 'Hands on the shin, blocks or floor.', 'Keep both legs straight; switch sides.'],
    { aliases: ['pyramid', 'parsvottanasana'] }),
  E('thread-needle', 'Thread the needle', 'still',
    [quad({ torso: 82, armN: [0, 0], armF: [55, 95], head: 60 })],
    ['On hands and knees.', 'Slide one arm under your body, palm up.', 'Lower that shoulder and ear to the floor.', 'Breathe into the upper back; switch sides.'],
    { aliases: ['thread the needle'] }),
  E('open-book', 'Thoracic open book', 'animated',
    [
      P({ anchor: { at: 'hip', x: 100, y: 126 }, torso: -90, armN: [90, 90], armF: [92, 92], legN: [150, 60], legF: [148, 58] }),
      P({ anchor: { at: 'hip', x: 100, y: 126 }, torso: -90, armN: [-160, -160], armF: [92, 92], legN: [150, 60], legF: [148, 58] }),
    ],
    ['Lie on your side, knees bent, arms straight in front.', 'Open the top arm like a book toward the other side.', 'Follow your hand with your eyes; keep knees together.', 'Return slowly; repeat, then switch sides.'],
    { aliases: ['open book', 'open books', 'thoracic'], tempo: 1.6 }),
  E('wall-slide', 'Wall slides', 'animated',
    [stand({ armN: [60, 176], armF: [62, 178] }, [{ t: 'wall', x: 128 }]), stand({ armN: [150, 176], armF: [152, 178] }, [{ t: 'wall', x: 128 }])],
    ['Stand facing a wall, forearms on it.', 'Slide your arms up the wall.', 'Don’t shrug; keep ribs down.', 'Slide back down with control.'],
    { aliases: ['wall slide', 'wall slides'], tempo: 1.4 }),
  E('neck-circles', 'Neck circles', 'animated',
    [stand({ head: 150 }), stand({ head: 180 }), stand({ head: 210 }), stand({ head: 180 })],
    ['Stand or sit tall, shoulders relaxed.', 'Slowly roll your head in a circle.', 'Keep it smooth and pain-free.', 'Change direction halfway.'],
    { aliases: ['neck circle', 'neck'], tempo: 0.9, hold: 0.1 }),
  E('down-dog', 'Downward dog', 'still',
    [P({ anchor: { at: 'feet', x: 62 }, torso: 42, head: 30, armN: [42, 42], armF: [44, 44], legN: [-28, -28], legF: [-30, -30], footN: 50, footF: 50 })],
    ['From all fours, lift your hips up and back.', 'Press the floor away with your hands.', 'Heels reach toward the floor (knees can bend).', 'Long spine, relaxed neck.'],
    { aliases: ['downward dog', 'down dog', 'cane a testa in giù', 'adho mukha'] }),
  E('down-dog-pedal', 'Downward dog with pedaling', 'animated',
    [
      P({ anchor: { at: 'farFoot', x: 62 }, torso: 42, head: 30, armN: [42, 42], armF: [44, 44], legN: [-10, -50], legF: [-30, -30], footN: 70, footF: 50 }),
      P({ anchor: { at: 'feet', x: 64 }, torso: 42, head: 30, armN: [42, 42], armF: [44, 44], legN: [-28, -28], legF: [-12, -48], footN: 50, footF: 70 }),
    ],
    ['Start in downward dog.', 'Bend one knee and press the other heel down.', 'Alternate sides slowly.', 'Keep pressing the floor away.'],
    { aliases: ['downward dog with pedaling', 'dog with pedal', 'pedaling', 'pedalling'], tempo: 0.9 }),
  E('cobra', 'Cobra', 'still',
    [prone({ anchor: { at: 'hip', x: 85, y: 130 }, torso: 130, head: 160, armN: [0, 0], armF: [2, 2] })],
    ['Lie face down, hands under shoulders.', 'Press gently to lift your chest.', 'Keep hips on the floor and shoulders down.', 'Breathe and lower slowly.'],
    { aliases: ['cobra', 'upward dog', 'up dog'] }),
  E('childs-pose', "Child's pose", 'still',
    [P({ anchor: { at: 'knee', x: 104 }, torso: 60, head: 58, armN: [78, 90], armF: [80, 92], legN: [30, -92], legF: [28, -94], footN: -90, footF: -90 })],
    ['Kneel, big toes together, knees apart.', 'Sit back toward your heels.', 'Walk your hands forward and rest your forehead down.', 'Breathe into your back.'],
    { aliases: ["child's pose", 'child’s pose', 'childs pose', 'balasana', 'bambino'] }),
  E('forward-fold', 'Standing forward fold', 'still',
    [stand({ torso: 45, head: 35, armN: [50, 20], armF: [52, 22], legN: [-4, -4], legF: [-6, -6], anchor: { at: 'feet', x: 92 } })],
    ['Stand with feet hip-width.', 'Hinge at the hips and let your torso hang.', 'Bend your knees as much as needed.', 'Relax your neck and breathe.'],
    { aliases: ['forward fold', 'uttanasana', 'toe touch'] }),
  E('hamstring-stretch', 'Hamstring stretch', 'still',
    [lying({ legN: [180, 180], legF: [92, 92], armN: [160, 175], armF: [158, 173] })],
    ['Lie on your back, one leg straight on the floor.', 'Raise the other leg, holding behind the thigh or with a strap.', 'Keep it as straight as comfortable.', 'Breathe; switch sides.'],
    { aliases: ['hamstring stretch', 'hamstring'] }),
  E('quad-stretch', 'Standing quad stretch', 'still',
    [stand({ anchor: { at: 'farFoot', x: 100 }, legF: [0, 0], legN: [2, -165], footN: 190, armN: [-15, -5], armF: [8, 8] })],
    ['Stand tall, hold a wall if needed.', 'Grab one ankle and bring the heel to your glute.', 'Knees together, tuck the pelvis.', 'Switch sides.'],
    { aliases: ['quad stretch', 'quadriceps stretch'] }),
  E('chest-stretch', 'Doorway chest stretch', 'still',
    [stand({ armN: [-90, 180], armF: [-88, 178], legN: [12, 8] }, [{ t: 'wall', x: 82 }])],
    ['Forearm on a doorframe, elbow at shoulder height.', 'Step through gently until you feel the chest open.', 'Keep shoulders down.', 'Switch sides.'],
    { aliases: ['chest stretch', 'doorway', 'pec stretch'] }),
  E('bridge-pose', 'Bridge pose', 'still',
    [lying({ anchor: { at: 'hip', x: 105, y: 106 }, torso: -58, armN: [32, 32], armF: [30, 30], legN: [100, -5], legF: [98, -7] })],
    ['Lie on your back, knees bent, feet flat.', 'Press through your feet and lift your hips.', 'Roll your shoulders under; arms long.', 'Hold, then roll down slowly.'],
    { aliases: ['bridge pose', 'setu bandha'] }),
  E('supine-twist', 'Supine twist', 'still',
    [lying({ armN: [-180, -180], armF: [-80, -80], legN: [140, 60], legF: [138, 58] })],
    ['Lie on your back, knees bent.', 'Let both knees fall to one side.', 'Arms out wide; look the other way.', 'Keep both shoulders down; switch sides.'],
    { aliases: ['supine twist', 'torsione'] }),
  E('legs-up-wall', 'Legs up the wall', 'still',
    [lying({ anchor: { at: 'hip', x: 128, y: 128 }, legN: [178, 178], legF: [176, 176], footN: 90, footF: 90 }, [{ t: 'wall', x: 140 }])],
    ['Sit sideways to a wall, then swing your legs up it.', 'Lie back, arms relaxed.', 'Let your legs rest against the wall.', 'Breathe slowly with long exhales.'],
    { aliases: ['legs up the wall', 'viparita'] }),
  E('savasana', 'Savasana', 'still',
    [lying({ armN: [-10, -10], armF: [-8, -8], legN: [92, 92], legF: [94, 94] }, [{ t: 'mat' }])],
    ['Lie on your back, legs relaxed, arms by your sides.', 'Close your eyes.', 'Let your whole body go heavy.', 'Breathe naturally.'],
    { aliases: ['savasana', 'corpse', 'relaxation'] }),
  E('butterfly', 'Reclined butterfly', 'still',
    [lying({ legN: [140, 40], legF: [140, 40], armN: [-30, -30], armF: [-28, -28] })],
    ['Lie on your back.', 'Bring the soles of your feet together, knees falling open.', 'Rest your arms by your sides.', 'Let gravity open the hips.'],
    { aliases: ['butterfly', 'farfalla', 'baddha konasana'] }),
  E('seated-breath', 'Seated breathing', 'still',
    [P({ anchor: { at: 'hip', x: 100, y: 128 }, torso: 178, armN: [25, 80], armF: [23, 78], legN: [95, -95], legF: [85, -85], footN: 0, footF: 0 })],
    ['Sit tall on the floor or a chair.', 'Relax your shoulders and close your eyes.', 'Follow the breathing pattern (e.g. 4-4-4-4).', 'Keep the breath slow and quiet.'],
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
    ['Stand tall, inhale and reach up.', 'Exhale and fold forward; step or jump back to plank.', 'Lower down, inhale into upward dog, exhale to downward dog.', 'Step forward, fold, and rise back up. Move with your breath.'],
    { aliases: ['sun salutation', 'surya namaskar', 'saluto al sole'], tempo: 1.4, hold: 0.6 }),
  E('warrior-1', 'Warrior I', 'still',
    [stand({ anchor: { at: 'feet', x: 128 }, legN: [70, 0], legF: [-30, -30], ...ARMS_UP, head: 172 })],
    ['Step one foot back, back heel down at an angle.', 'Bend the front knee over the ankle.', 'Square your hips forward and reach your arms up.', 'Hold and breathe; switch sides.'],
    { aliases: ['warrior i', 'warrior 1', 'virabhadrasana i', 'guerriero 1'] }),
  E('warrior-2', 'Warrior II', 'still',
    [stand({ anchor: { at: 'feet', x: 135 }, legN: [70, 0], legF: [-38, -38], armN: [90, 90], armF: [-90, -90], head: 175 })],
    ['Wide stance, front foot forward, back foot parallel to the back edge.', 'Bend the front knee over the ankle.', 'Arms out at shoulder height, gaze over the front hand.', 'Hold; switch sides.'],
    { aliases: ['warrior ii', 'warrior 2', 'virabhadrasana ii', 'guerriero 2'] }),
  E('triangle', 'Triangle pose', 'still',
    [stand({ anchor: { at: 'feet', x: 140 }, torso: 105, legN: [25, 25], legF: [-28, -28], armN: [12, 12], armF: [192, 192] })],
    ['Wide stance with straight legs, front toes forward.', 'Reach forward, then tilt down toward the front shin.', 'Top arm reaches up; open the chest.', 'Hold; switch sides.'],
    { aliases: ['triangle', 'trikonasana', 'triangolo'] }),
  E('chair-pose', 'Chair pose', 'still',
    [stand({ torso: 155, legN: [65, -18], legF: [63, -20], armN: [160, 160], armF: [158, 158] })],
    ['Feet together, sit back as if into a chair.', 'Reach your arms up alongside your ears.', 'Weight in your heels.', 'Hold and breathe.'],
    { aliases: ['chair pose', 'utkatasana', 'sedia'] }),
  E('tree-pose', 'Tree pose', 'still',
    [stand({ legF: [40, -150], footF: 90, armN: [-30, 150], armF: [-28, 152] })],
    ['Stand on one leg.', 'Place the other foot on your calf or inner thigh (not the knee).', 'Hands at your chest or overhead.', 'Fix your gaze on one point; switch sides.'],
    { aliases: ['tree', 'vrksasana', 'albero'] }),

  // ===== No media needed =====
  E('cardio', 'Cardio', 'none', [], ['Keep a pace you can sustain.', 'Follow the time or intervals shown.'], {
    aliases: ['bike', 'rower', 'rowing machine', 'run', 'running', 'jog', 'walk', 'treadmill', 'elliptical', 'interval', 'cyclette', 'corsa', 'camminata', 'skip', 'jump rope', 'stairs', 'cardio', 'swim'],
  }),
];

export const LIBRARY_BY_ID: Record<string, ExerciseInfo> = Object.fromEntries(LIBRARY.map((e) => [e.id, e]));
export const MEDIA_IDS = LIBRARY.map((e) => e.id);
