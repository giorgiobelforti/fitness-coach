// Short beeps generated with Web Audio (no files). iOS needs unlock() from a tap first.
let ctx: AudioContext | null = null;

export function unlockAudio() {
  try {
    ctx ??= new AudioContext();
    void ctx.resume();
  } catch {
    /* audio unavailable */
  }
}

function tone(freq: number, at: number, dur: number, vol = 0.25) {
  if (!ctx) return;
  const o = ctx.createOscillator();
  const g = ctx.createGain();
  o.frequency.value = freq;
  g.gain.setValueAtTime(vol, ctx.currentTime + at);
  g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + at + dur);
  o.connect(g).connect(ctx.destination);
  o.start(ctx.currentTime + at);
  o.stop(ctx.currentTime + at + dur);
}

export type Sound = 'tick' | 'go' | 'done' | 'rep' | 'switch';

export function beep(kind: Sound = 'done') {
  try {
    ctx ??= new AudioContext();
    if (ctx.state === 'suspended') void ctx.resume();
    switch (kind) {
      case 'tick':
        return tone(660, 0, 0.12, 0.2);
      case 'go':
        return tone(990, 0, 0.35, 0.3);
      case 'rep':
        return tone(1200, 0, 0.06, 0.18);
      case 'switch':
        tone(700, 0, 0.15);
        return tone(990, 0.18, 0.2);
      case 'done':
        [0, 0.25, 0.5].forEach((t) => tone(880, t, 0.2));
    }
  } catch {
    /* audio unavailable */
  }
}
