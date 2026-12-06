import { beep, unlockAudio } from '../audio';
import { useEffect, useRef, useState } from 'react';
import { t } from '../i18n';

export function fmtSec(s: number) {
  const m = Math.floor(s / 60);
  const r = s % 60;
  return m ? `${m}:${String(r).padStart(2, '0')}` : `${r} s`;
}

export function Timer({ seconds, label = t('common.start'), onDone }: { seconds: number; label?: string; onDone?: () => void }) {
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
        beep('done');
        onDone?.();
      }
    }, 250);
    return () => clearInterval(id);
  }, [running, onDone]);

  const start = () => {
    unlockAudio(); // iOS needs a user gesture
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
      {running ? `⏸ ${fmtSec(left)}` : left === 0 ? t('timer.again') : left !== seconds ? `▶ ${fmtSec(left)}` : `▶ ${label} ${fmtSec(seconds)}`}
    </button>
  );
}
