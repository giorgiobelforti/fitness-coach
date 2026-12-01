// A small 2D side-view figure rig. Poses are described with absolute segment
// angles; forward kinematics turns them into drawable shapes.
//
// Angle convention (degrees): 0 = pointing straight down, 90 = pointing right
// (the way the figure faces), 180 = up, -90 = left. Direction = (sin a, cos a)
// in SVG coordinates (y grows downward).

export const VIEW_W = 200;
export const VIEW_H = 172;
/** top of the viewBox (negative = extra room above for overhead positions) */
export const VIEW_TOP = -24;
export const GROUND = 138;

const L = {
  torso: 40,
  neck: 5,
  head: 9,
  upper: 22,
  fore: 21,
  thigh: 29,
  shin: 28,
  foot: 9,
};

export type Pair = [number, number];

export type Anchor =
  | { at: 'feet'; x: number } // near ankle on the ground
  | { at: 'farFoot'; x: number } // far ankle on the ground
  | { at: 'knee'; x: number } // near knee on the ground
  | { at: 'hands'; x: number; y: number } // near hand fixed (hanging, pressing into floor)
  | { at: 'hip'; x: number; y: number };

export type Prop =
  | { t: 'barbell' } // plate at the near hand
  | { t: 'dumbbell'; one?: boolean } // at both hands (or only the near hand)
  | { t: 'kettlebell' }
  | { t: 'bench'; x: number; y: number; w: number; incline?: number }
  | { t: 'bar'; y: number } // pull-up bar above the hands
  | { t: 'cable'; from: Pair } // cable from an anchor point to the near hand
  | { t: 'band' } // band between the hands
  | { t: 'wall'; x: number }
  | { t: 'box'; x: number; y: number; w: number; h: number }
  | { t: 'pad'; at: 'ankle' | 'knee' } // machine roller pad
  | { t: 'mat' }
  | { t: 'platform'; angle: number } // leg-press sled at the feet
  | { t: 'handle' }; // machine/cable handle at the near hand

export interface Pose {
  anchor: Anchor;
  torso: number;
  head?: number;
  armN: Pair;
  armF: Pair;
  legN: Pair;
  legF: Pair;
  footN?: number;
  footF?: number;
  props?: Prop[];
}

export type Shape =
  | { k: 'line'; x1: number; y1: number; x2: number; y2: number; w: number; layer: Layer }
  | { k: 'circle'; cx: number; cy: number; r: number; layer: Layer; fill?: boolean }
  | { k: 'rect'; x: number; y: number; w: number; h: number; rx: number; layer: Layer; rot?: number };

export type Layer = 'ground' | 'prop' | 'far' | 'body' | 'near' | 'propFront';

const rad = (d: number) => (d * Math.PI) / 180;
const dir = (a: number, len: number): Pair => [Math.sin(rad(a)) * len, Math.cos(rad(a)) * len];
const add = (p: Pair, q: Pair): Pair => [p[0] + q[0], p[1] + q[1]];
const sub = (p: Pair, q: Pair): Pair => [p[0] - q[0], p[1] - q[1]];

export interface Skeleton {
  hip: Pair;
  neck: Pair;
  shoulder: Pair;
  head: Pair;
  elbowN: Pair;
  handN: Pair;
  elbowF: Pair;
  handF: Pair;
  kneeN: Pair;
  ankleN: Pair;
  toeN: Pair;
  kneeF: Pair;
  ankleF: Pair;
  toeF: Pair;
}

function legVec(leg: Pair): Pair {
  return add(dir(leg[0], L.thigh), dir(leg[1], L.shin));
}

function armVec(arm: Pair): Pair {
  return add(dir(arm[0], L.upper), dir(arm[1], L.fore));
}

/** Forward kinematics. */
export function solve(p: Pose): Skeleton {
  const torsoV = dir(p.torso, L.torso);
  const shoulderOffset = dir(p.torso, L.torso - 3);
  let hip: Pair;
  const a = p.anchor;
  switch (a.at) {
    case 'feet':
      hip = sub([a.x, GROUND - 2], legVec(p.legN));
      break;
    case 'farFoot':
      hip = sub([a.x, GROUND - 2], legVec(p.legF));
      break;
    case 'knee':
      hip = sub([a.x, GROUND - 4], dir(p.legN[0], L.thigh));
      break;
    case 'hands':
      hip = sub(sub([a.x, a.y], armVec(p.armN)), shoulderOffset);
      break;
    case 'hip':
      hip = [a.x, a.y];
      break;
  }
  const neck = add(hip, torsoV);
  const shoulder = add(hip, shoulderOffset);
  const head = add(neck, dir(p.head ?? p.torso, L.neck + L.head));
  const elbowN = add(shoulder, dir(p.armN[0], L.upper));
  const handN = add(elbowN, dir(p.armN[1], L.fore));
  const elbowF = add(shoulder, dir(p.armF[0], L.upper));
  const handF = add(elbowF, dir(p.armF[1], L.fore));
  const kneeN = add(hip, dir(p.legN[0], L.thigh));
  const ankleN = add(kneeN, dir(p.legN[1], L.shin));
  const toeN = add(ankleN, dir(p.footN ?? p.legN[1] + 90, L.foot));
  const kneeF = add(hip, dir(p.legF[0], L.thigh));
  const ankleF = add(kneeF, dir(p.legF[1], L.shin));
  const toeF = add(ankleF, dir(p.footF ?? p.legF[1] + 90, L.foot));
  return { hip, neck, shoulder, head, elbowN, handN, elbowF, handF, kneeN, ankleN, toeN, kneeF, ankleF, toeF };
}

const line = (p: Pair, q: Pair, w: number, layer: Layer): Shape => ({ k: 'line', x1: p[0], y1: p[1], x2: q[0], y2: q[1], w, layer });

const LIMB = 8;

export function draw(p: Pose): Shape[] {
  const s = solve(p);
  const out: Shape[] = [];
  out.push({ k: 'line', x1: 6, y1: GROUND, x2: VIEW_W - 6, y2: GROUND, w: 2, layer: 'ground' });

  for (const prop of p.props ?? []) out.push(...drawProp(prop, s));

  // far side
  out.push(line(s.hip, s.kneeF, LIMB, 'far'), line(s.kneeF, s.ankleF, LIMB, 'far'), line(s.ankleF, s.toeF, LIMB - 2, 'far'));
  out.push(line(s.shoulder, s.elbowF, LIMB - 1, 'far'), line(s.elbowF, s.handF, LIMB - 1, 'far'));
  // body
  out.push(line(s.hip, s.neck, LIMB + 4, 'body'));
  out.push({ k: 'circle', cx: s.head[0], cy: s.head[1], r: L.head, layer: 'body', fill: true });
  // near side
  out.push(line(s.hip, s.kneeN, LIMB, 'near'), line(s.kneeN, s.ankleN, LIMB, 'near'), line(s.ankleN, s.toeN, LIMB - 2, 'near'));
  out.push(line(s.shoulder, s.elbowN, LIMB - 1, 'near'), line(s.elbowN, s.handN, LIMB - 1, 'near'));
  return out;
}

function drawProp(prop: Prop, s: Skeleton): Shape[] {
  switch (prop.t) {
    case 'barbell':
      return [
        line(add(s.handN, [-2, 0]), add(s.handN, [2, 0]), 4, 'propFront'),
        { k: 'circle', cx: s.handN[0], cy: s.handN[1], r: 15, layer: 'prop' },
      ];
    case 'dumbbell':
      return (prop.one ? [s.handN] : [s.handF, s.handN]).map((h, i, arr) => ({
        k: 'rect' as const,
        x: h[0] - 7,
        y: h[1] - 5,
        w: 14,
        h: 10,
        rx: 3,
        layer: i === arr.length - 1 ? ('propFront' as const) : ('prop' as const),
      }));
    case 'kettlebell':
      return [{ k: 'circle', cx: s.handN[0], cy: s.handN[1] + 9, r: 8, layer: 'propFront', fill: true }];
    case 'bench': {
      const r: Shape = { k: 'rect', x: prop.x, y: prop.y, w: prop.w, h: 7, rx: 3, layer: 'prop', rot: prop.incline ?? 0 };
      const legs: Shape[] = prop.incline
        ? [line([prop.x + prop.w - 4, prop.y + 7], [prop.x + prop.w - 4, GROUND], 3, 'prop')]
        : [line([prop.x + 8, prop.y + 7], [prop.x + 8, GROUND], 3, 'prop'), line([prop.x + prop.w - 8, prop.y + 7], [prop.x + prop.w - 8, GROUND], 3, 'prop')];
      return [r, ...legs];
    }
    case 'bar':
      return [line([s.handN[0] - 40, prop.y], [s.handN[0] + 40, prop.y], 4, 'prop')];
    case 'cable':
      return [
        line(prop.from, s.handN, 1.5, 'prop'),
        { k: 'circle', cx: prop.from[0], cy: prop.from[1], r: 4, layer: 'prop' },
        line(add(s.handN, [0, -5]), add(s.handN, [0, 5]), 3, 'propFront'),
      ];
    case 'band':
      return [line(s.handF, s.handN, 2.5, 'propFront')];
    case 'wall':
      return [line([prop.x, 10], [prop.x, GROUND], 4, 'prop')];
    case 'box':
      return [{ k: 'rect', x: prop.x, y: prop.y, w: prop.w, h: prop.h, rx: 3, layer: 'prop' }];
    case 'pad': {
      const c = prop.at === 'ankle' ? s.ankleN : s.kneeN;
      return [{ k: 'circle', cx: c[0], cy: c[1] - (prop.at === 'ankle' ? 6 : 0), r: 5, layer: 'propFront' }];
    }
    case 'mat':
      return [{ k: 'rect', x: 20, y: GROUND - 1, w: VIEW_W - 40, h: 4, rx: 2, layer: 'ground' }];
    case 'platform': {
      const mid = add(s.ankleN, dir(prop.angle + 90, 4));
      const half = dir(prop.angle, 16);
      return [line(sub(mid, half), add(mid, half), 5, 'prop')];
    }
    case 'handle':
      return [line(add(s.handN, [0, -5]), add(s.handN, [0, 5]), 3, 'propFront')];
  }
}

/** Shortest-path angle interpolation. */
function lerpAngle(a: number, b: number, t: number) {
  let d = ((b - a + 540) % 360) - 180;
  if (d === -180 && b > a) d = 180;
  return a + d * t;
}
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const lerpPair = (a: Pair, b: Pair, t: number): Pair => [lerpAngle(a[0], b[0], t), lerpAngle(a[1], b[1], t)];

export function interpolate(a: Pose, b: Pose, t: number): Pose {
  const an = a.anchor;
  const bn = b.anchor;
  const anchor: Anchor =
    an.at === bn.at
      ? an.at === 'hands' || an.at === 'hip'
        ? { at: an.at, x: lerp(an.x, bn.x, t), y: lerp(an.y, (bn as typeof an).y, t) }
        : { at: an.at, x: lerp(an.x, bn.x, t) }
      : t < 0.5
        ? an
        : bn;
  return {
    anchor,
    torso: lerpAngle(a.torso, b.torso, t),
    head: lerpAngle(a.head ?? a.torso, b.head ?? b.torso, t),
    armN: lerpPair(a.armN, b.armN, t),
    armF: lerpPair(a.armF, b.armF, t),
    legN: lerpPair(a.legN, b.legN, t),
    legF: lerpPair(a.legF, b.legF, t),
    footN: a.footN !== undefined || b.footN !== undefined ? lerpAngle(a.footN ?? a.legN[1] + 90, b.footN ?? b.legN[1] + 90, t) : undefined,
    footF: a.footF !== undefined || b.footF !== undefined ? lerpAngle(a.footF ?? a.legF[1] + 90, b.footF ?? b.legF[1] + 90, t) : undefined,
    props: a.props,
  };
}

/** Smooth ease in/out. */
export const ease = (t: number) => t * t * (3 - 2 * t);
