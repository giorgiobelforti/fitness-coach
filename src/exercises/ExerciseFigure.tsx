import { useEffect, useRef, useState } from 'react';
import { VIEW_H, VIEW_TOP, VIEW_W, draw, ease, interpolate, type Pose, type Shape } from './rig';
import type { ExerciseInfo } from './library';
import { td } from '../i18n';

const reducedMotion = () => typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

/** Pose at time t (seconds) for a looping keyframe animation. */
export function poseAt(info: ExerciseInfo, t: number): Pose {
  const frames = info.frames ?? [];
  if (frames.length < 2) return frames[0];
  // Two frames ping-pong; longer sequences loop back to the start.
  const seq = frames.length === 2 ? [frames[0], frames[1]] : frames;
  const step = info.tempo; // seconds per transition
  const hold = info.hold ?? 0.35; // pause at each keyframe
  const seg = step + hold;
  const n = seq.length;
  const cycle = seg * n;
  const tt = ((t % cycle) + cycle) % cycle;
  const i = Math.floor(tt / seg);
  const local = tt - i * seg;
  const a = seq[i];
  const b = seq[(i + 1) % n];
  if (local < hold) return a;
  return interpolate(a, b, ease((local - hold) / step));
}

function Shapes({ shapes }: { shapes: Shape[] }) {
  const order = ['ground', 'prop', 'far', 'body', 'near', 'propFront'] as const;
  return (
    <>
      {order.map((layer) => (
        <g key={layer} className={`fig-${layer}`}>
          {shapes
            .filter((s) => s.layer === layer)
            .map((s, i) =>
              s.k === 'line' ? (
                <line key={i} x1={s.x1} y1={s.y1} x2={s.x2} y2={s.y2} strokeWidth={s.w} strokeLinecap="round" />
              ) : s.k === 'circle' ? (
                <circle key={i} cx={s.cx} cy={s.cy} r={s.r} className={s.fill ? 'filled' : ''} />
              ) : (
                <rect
                  key={i}
                  x={s.x}
                  y={s.y}
                  width={s.w}
                  height={s.h}
                  rx={s.rx}
                  transform={s.rot ? `rotate(${s.rot} ${s.x + s.w} ${s.y + s.h / 2})` : undefined}
                />
              ),
            )}
        </g>
      ))}
    </>
  );
}

export function ExerciseFigure({ info, size = 'md', playing = true }: { info: ExerciseInfo; size?: 'sm' | 'md' | 'lg'; playing?: boolean }) {
  const ref = useRef<SVGSVGElement>(null);
  const [t, setT] = useState(0);
  const animated = info.kind === 'animated' && (info.frames?.length ?? 0) > 1 && !reducedMotion();

  useEffect(() => {
    if (!animated || !playing) return;
    let raf = 0;
    let visible = true;
    const start = performance.now();
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    if (ref.current) io.observe(ref.current);
    const loop = (now: number) => {
      if (visible) setT((now - start) / 1000);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
    };
  }, [animated, playing]);

  if (!info.frames?.length) return null;
  const pose = animated ? poseAt(info, t) : (info.frames[info.still ?? 0] ?? info.frames[0]);
  return (
    <svg ref={ref} className={`figure figure-${size}`} viewBox={`0 ${VIEW_TOP} ${VIEW_W} ${VIEW_H}`} role="img" aria-label={td(info.name)}>
      <Shapes shapes={draw(pose)} />
    </svg>
  );
}
