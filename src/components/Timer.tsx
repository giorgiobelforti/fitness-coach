import { useEffect, useRef, useState } from 'react';

let audioCtx: AudioContext | null = null;
function beep() {
  try {
    audioCtx ??= new AudioContext();
    const ctx = audioCtx;
    [0, 0.25, 0.5].forEach((t) => {
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      o.frequency.value = 880;
      g.gain.setValueAtTime(0.25, ctx.currentTime + t);
      g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + t + 0.2);
      o.connect(g).connect(ctx.destination);
      o.start(ctx.currentTime + t);
      o.stop(ctx.currentTime + t + 0.2);
    });
  } catch {
    /* audio unavailable */
  }
}

export function fmtSec(s: number) {
  const m = Math.floor(s / 60);
  const r = s % 60;
  return m ? `${m}:${String(r).padStart(2, '0')}` : `${r}s`;
}

export function Timer({ seconds, label = 'Start', onDone }: { seconds: number; label?: string; onDone?: () => void }) {
  const [left, setLeft] = useState(seconds);
  const [running, setRunning] = useState(false);
  const endRef = useRef(0);

  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => {
      const l = Math.max(0, Math.round((endRef.current - Date.now()) / 1000));
      setLeft(l);
      if (l === 0) {
        setRunning(false);
        beep();
        onDone?.();
      }
    }, 250);
    return () => clearInterval(id);
  }, [running, onDone]);

  const start = () => {
    // unlock audio on iOS with a user gesture
    try {
      audioCtx ??= new AudioContext();
      void audioCtx.resume();
    } catch {
      /* ignore */
    }
    const from = left === 0 ? seconds : left;
    endRef.current = Date.now() + from * 1000;
    setLeft(from);
    setRunning(true);
  };

  return (
    <button
      type="button"
      className={`timer ${running ? 'running' : ''} ${left === 0 ? 'finished' : ''}`}
      onClick={() => (running ? setRunning(false) : start())}
    >
      {running ? `⏸ ${fmtSec(left)}` : left === 0 ? '↻ Again' : left !== seconds ? `▶ ${fmtSec(left)}` : `▶ ${label} ${fmtSec(seconds)}`}
    </button>
  );
}
