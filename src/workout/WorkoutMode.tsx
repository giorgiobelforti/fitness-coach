import type { ReactNode } from 'react';
import { useVideo } from '../exercises/myVideo';
import { useEffect, useMemo, useRef, useState } from 'react';
import { beep, unlockAudio } from '../audio';
import { ExerciseFigure } from '../exercises/ExerciseFigure';
import { findExercise, howToFor } from '../exercises/match';
import { FramePlayer, MistakesBox, SheetBody, useSheet } from '../exercises/ExerciseSheet';
import { exFramesKey, useFrames } from '../exercises/myFrames';
import { fmtSec } from '../components/Timer';
import { getState, setState, updateLog, useAppState, type ActiveWorkout, type ExerciseLog } from '../store';
import { buildSteps, type Step, type WorkStep } from './steps';
import type { Exercise } from '../planSchema';
import { getDailyMobility } from './routines';
import { dayFor } from '../planEdits';
import { sectionLabel } from '../components/Session';
import { fmtNum, repsTarget, t, td } from '../i18n';
import { lastTimeFor, num, recordsBeaten, suggestedWeight } from './history';

const LEAD_IN = 3;

export function startWorkout(source: ActiveWorkout['source'], date: string) {
  unlockAudio(); // iOS: must happen inside the tap
  setState({ activeWorkout: { source, date, stepIdx: 0, startedAt: Date.now() } });
}

function exercisesFor(aw: ActiveWorkout): { title: string; exercises: Exercise[] } {
  const s = getState();
  if (aw.source.kind === 'mobility') return { title: t('workout.mobilityTitle'), exercises: getDailyMobility(s.plan) };
  const day = dayFor(s, aw.date);
  return { title: day?.title ?? t('workout.defaultTitle'), exercises: day?.exercises ?? [] };
}

const logKey = (aw: ActiveWorkout, exIdx: number) => (aw.source.kind === 'mobility' ? `${aw.date}|m${exIdx}` : `${aw.date}|${exIdx}`);

/** Record one finished set (or one side of a hold) in the existing exercise logs. */
function recordSet(aw: ActiveWorkout, title: string, step: WorkStep, entry: { weight: string; reps: string }) {
  updateLog(logKey(aw, step.exIdx), (prev) => {
    const base: ExerciseLog = prev ?? {
      date: aw.date,
      dayTitle: title,
      name: step.ex.name,
      done: false,
      sets: Array.from({ length: step.sets }, () => ({ weight: '', reps: '', done: false })),
    };
    const sets = [...base.sets];
    while (sets.length < step.sets) sets.push({ weight: '', reps: '', done: false });
    const lastSide = step.side !== 'left';
    sets[step.set - 1] = { weight: entry.weight, reps: entry.reps, done: lastSide || sets[step.set - 1].done };
    return { ...base, sets, done: sets.every((x) => x.done) };
  });
}

/** Peso da proporre per la serie: quello della serie prima di oggi, altrimenti dell'ultima volta. */
function weightFor(aw: ActiveWorkout, step: WorkStep): string {
  return suggestedWeight(getState().logs, step.ex.name, aw.date, step.set, logKey(aw, step.exIdx));
}

function useNow(active: boolean, ms = 200) {
  const [now, setNow] = useState(Date.now());
  useEffect(() => {
    if (!active) return;
    const id = setInterval(() => setNow(Date.now()), ms);
    return () => clearInterval(id);
  }, [active, ms]);
  return now;
}

function useWakeLock() {
  useEffect(() => {
    let lock: { release: () => Promise<void> } | null = null;
    const nav = navigator as Navigator & { wakeLock?: { request: (t: 'screen') => Promise<{ release: () => Promise<void> }> } };
    const get = () => {
      if (document.visibilityState === 'visible') nav.wakeLock?.request('screen').then((l) => (lock = l), () => {});
    };
    get();
    document.addEventListener('visibilitychange', get);
    return () => {
      document.removeEventListener('visibilitychange', get);
      void lock?.release().catch(() => {});
    };
  }, []);
}

// ---- UI pieces -------------------------------------------------------------

function Ring({ total, left, label, tone }: { total: number; left: number; label: string; tone: 'work' | 'rest' | 'lead' }) {
  const r = 70;
  const c = 2 * Math.PI * r;
  const frac = total > 0 ? Math.max(0, Math.min(1, left / total)) : 0;
  return (
    <div className={`ring ring-${tone}`}>
      <svg viewBox="0 0 160 160">
        <circle cx="80" cy="80" r={r} className="ring-bg" />
        <circle cx="80" cy="80" r={r} className="ring-fg" strokeDasharray={c} strokeDashoffset={c * (1 - frac)} transform="rotate(-90 80 80)" />
      </svg>
      <div className="ring-text">
        <span className="ring-num">{tone === 'lead' ? Math.ceil(left) : fmtSec(Math.ceil(left))}</span>
        <span className="ring-label">{label}</span>
      </div>
    </div>
  );
}

/** "62,5 kg × 8" (corpo libero: "8 rip."). */
function recordLine(weight: string, reps: string, unit: string): string {
  const r = reps.trim();
  if (num(weight) > 0) return `${fmtNum(num(weight), 2)} ${unit}${r ? ` × ${r}` : ''}`;
  return t('workout.repsShort', { n: r || '-' });
}

function sideLabel(step: WorkStep) {
  return step.side ? (step.side === 'left' ? t('workout.left') : t('workout.right')) : '';
}

// ---- main component ------------------------------------------------------------

type Phase =
  | { k: 'lead'; endsAt: number }
  | { k: 'run'; endsAt: number; total: number }
  | { k: 'paused'; left: number; total: number; wasLead: boolean }
  | { k: 'reps' };

export function WorkoutMode() {
  const s = useAppState();
  const aw = s.activeWorkout;
  useWakeLock();
  const { title, exercises } = useMemo(() => (aw ? exercisesFor(aw) : { title: '', exercises: [] }), [aw?.source, aw?.date, s.plan, s.sessionOverrides]); // eslint-disable-line react-hooks/exhaustive-deps
  const steps = useMemo(() => buildSteps(exercises), [exercises]);
  const i = Math.min(aw?.stepIdx ?? 0, steps.length);
  const step: Step | undefined = steps[i];

  const [phase, setPhase] = useState<Phase>({ k: 'reps' });
  const [count, setCount] = useState(0);
  const [showHow, setShowHow] = useState(false);
  const [weight, setWeight] = useState('');
  const [editing, setEditing] = useState(false);
  const [repsInput, setRepsInput] = useState('');
  const pace = s.workoutPrefs.pace;
  const tempo = s.workoutPrefs.tempo;
  const lastBeep = useRef(-1);

  const running = phase.k === 'lead' || phase.k === 'run';
  const now = useNow(running);

  const goTo = (n: number) => {
    if (!aw) return;
    setState({ activeWorkout: { ...aw, stepIdx: Math.max(0, Math.min(steps.length, n)) } });
  };

  // Set up each step when it becomes current.
  useEffect(() => {
    setCount(0);
    setShowHow(false);
    setEditing(false);
    lastBeep.current = -1;
    if (!step) return;
    if (step.kind === 'work' && aw) setWeight(weightFor(aw, step));
    if (step.kind === 'rest') setPhase({ k: 'run', endsAt: Date.now() + step.seconds * 1000, total: step.seconds });
    else if (step.mode === 'timed') setPhase({ k: 'lead', endsAt: Date.now() + LEAD_IN * 1000 });
    else setPhase({ k: 'reps' });
  }, [i, steps.length]); // eslint-disable-line react-hooks/exhaustive-deps

  // Countdown beeps and phase transitions.
  useEffect(() => {
    if (!step || !aw) return;
    if (phase.k === 'lead') {
      const left = (phase.endsAt - now) / 1000;
      const sec = Math.ceil(left);
      if (left <= 0) {
        beep('go');
        if (step.kind === 'work') setPhase({ k: 'run', endsAt: Date.now() + step.seconds * 1000, total: step.seconds });
      } else if (sec !== lastBeep.current) {
        lastBeep.current = sec;
        beep('tick');
      }
    } else if (phase.k === 'run') {
      const left = (phase.endsAt - now) / 1000;
      const sec = Math.ceil(left);
      if (left <= 0) {
        if (step.kind === 'work') {
          beep(step.side === 'left' ? 'switch' : 'done');
          recordSet(aw, title, step, { weight: '', reps: step.repsLabel !== '-' ? step.repsLabel : `${step.seconds}s` });
        } else beep('go');
        setPhase({ k: 'reps' });
        goTo(i + 1);
      } else if (sec <= 3 && sec !== lastBeep.current) {
        lastBeep.current = sec;
        beep('tick');
      }
    }
  }, [now, phase]); // eslint-disable-line react-hooks/exhaustive-deps

  // "Pace me": count reps automatically at the chosen tempo.
  useEffect(() => {
    if (!step || step.kind !== 'work' || step.mode !== 'reps' || phase.k !== 'reps' || !pace) return;
    const id = setInterval(() => {
      setCount((c) => {
        const target = step.targetReps ?? 999;
        if (c >= target) return c;
        const n = c + 1;
        beep(n >= target ? 'done' : 'rep');
        return n;
      });
    }, tempo * 1000);
    return () => clearInterval(id);
  }, [pace, tempo, phase.k, i]); // eslint-disable-line react-hooks/exhaustive-deps

  if (!aw) return null;

  const exit = () => {
    if (i >= steps.length || confirm(t('workout.confirmExit'))) setState({ activeWorkout: null });
  };

  // ---- nothing to do (should not happen, but never show an empty "complete" screen) ----
  if (steps.length === 0) {
    return (
      <div className="workout">
        <div className="wo-summary">
          <div className="wo-trophy">🤷</div>
          <h1>{t('workout.emptyTitle')}</h1>
          <p className="muted">{t('workout.emptyText')}</p>
          <button type="button" className="btn primary big" onClick={() => setState({ activeWorkout: null })}>{t('common.back')}</button>
        </div>
      </div>
    );
  }

  // ---- summary ----
  if (!step) {
    const mins = Math.max(1, Math.round((Date.now() - aw.startedAt) / 60000));
    const doneSets = [...new Set(steps.map((st) => st.exIdx))].reduce(
      (n, exIdx) => n + (s.logs[logKey(aw, exIdx)]?.sets.filter((x) => x.done).length ?? 0),
      0,
    );
    const records = aw.source.kind === 'mobility' ? [] : recordsBeaten(s.logs, aw.date);
    const finish = () => {
      if (aw.source.kind === 'mobility') setState((st) => ({ mobilityDone: { ...st.mobilityDone, [`${aw.date}|mobility`]: true } }));
      setState({ activeWorkout: null });
    };
    return (
      <div className="workout">
        <div className="wo-summary">
          <div className="wo-trophy">🎉</div>
          <h1>{t('workout.completeTitle')}</h1>
          <p className="muted">{td(title)}</p>
          <div className="targets">
            <div><b>{mins}</b><span>{mins === 1 ? t('workout.minute') : t('workout.minutes')}</span></div>
            <div><b>{new Set(exercises.map((e) => e.name)).size}</b><span>{t('workout.exercises')}</span></div>
            <div><b>{doneSets}</b><span>{t('workout.sets')}</span></div>
          </div>
          {records.length > 0 && (
            <div className="wo-records card">
              <h3>🏆 {records.length === 1 ? t('workout.recordOne') : t('workout.recordMany', { n: records.length })}</h3>
              <ul>
                {records.map((r) => (
                  <li key={r.name}>
                    <b>{td(r.name)}</b>
                    <span>{recordLine(r.weight, r.reps, s.units)}</span>
                    <span className="muted small">{t('workout.recordBefore', { what: recordLine(r.prevWeight, r.prevReps, s.units) })}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
          <button type="button" className="btn primary big" onClick={finish}>{t('workout.finish')}</button>
        </div>
      </div>
    );
  }

  const work = step.kind === 'work' ? step : null;
  const ex = work?.ex ?? (steps.slice(i + 1).find((x) => x.kind === 'work') as WorkStep | undefined)?.ex;
  const info = ex ? findExercise(ex) : null;
  const nextStep = steps.slice(i + 1).find((x) => x.kind === 'work') as WorkStep | undefined;
  const workIdx = steps.slice(0, i + 1).filter((x) => x.kind === 'work').length;
  const workTotal = steps.filter((x) => x.kind === 'work').length;

  const pause = () => {
    if (phase.k === 'lead' || phase.k === 'run') {
      setPhase({ k: 'paused', left: Math.max(0, phase.endsAt - Date.now()), total: phase.k === 'run' ? phase.total : LEAD_IN, wasLead: phase.k === 'lead' });
    } else if (phase.k === 'paused') {
      unlockAudio();
      setPhase(
        phase.wasLead ? { k: 'lead', endsAt: Date.now() + phase.left } : { k: 'run', endsAt: Date.now() + phase.left, total: phase.total },
      );
    }
  };

  /** "Serie fatta": registra subito (peso proposto, ripetizioni contate o da obiettivo) e parte il recupero. */
  const finishSet = () => {
    if (!work) return;
    const reps = String(count || work.targetReps || '');
    recordSet(aw, title, work, { weight: weight.trim(), reps });
    beep('done');
    goTo(i + 1);
  };
  const prevWork = i > 0 && steps[i - 1].kind === 'work' ? (steps[i - 1] as WorkStep) : undefined;
  const prevLog = prevWork ? s.logs[logKey(aw, prevWork.exIdx)]?.sets[prevWork.set - 1] : undefined;
  const lastTime = work && work.mode === 'reps' ? lastTimeFor(s.logs, work.ex.name, aw.date, work.set) : null;

  return (
    <div className="workout">
      <header className="wo-top">
        <button type="button" className="wo-icon" onClick={exit} aria-label={t('workout.exit')}>✕</button>
        <div className="wo-progress">
          <div style={{ width: `${(i / steps.length) * 100}%` }} />
        </div>
        <span className="wo-count">{workIdx}/{workTotal}</span>
      </header>

      {step.kind === 'rest' ? (
        <div className="wo-body">
          <p className="wo-section">{t('workout.rest')}</p>
          <h1 className="wo-name">{t('workout.restTitle')}</h1>
          {phase.k === 'run' || phase.k === 'paused' ? (
            <Ring total={step.seconds} left={phase.k === 'run' ? (phase.endsAt - now) / 1000 : phase.left / 1000} label={phase.k === 'paused' ? t('workout.paused') : t('workout.restRing')} tone="rest" />
          ) : null}
          <div className="wo-row">
            <button type="button" className="btn" onClick={pause}>{phase.k === 'paused' ? t('workout.resume') : t('workout.pause')}</button>
            <button
              type="button"
              className="btn"
              onClick={() => phase.k === 'run' && setPhase({ ...phase, endsAt: phase.endsAt + 15000, total: phase.total + 15 })}
            >
              +15 s
            </button>
            <button type="button" className="btn primary" onClick={() => goTo(i + 1)}>{t('workout.skipRest')}</button>
          </div>
          {prevWork && prevLog?.done && (
            <div className="wo-saved">
              {editing ? (
                <div className="row gap">
                  <label className="wo-field">
                    <span className="muted small">{t('workout.weight', { unit: s.units })}</span>
                    <input inputMode="decimal" value={weight} onChange={(e) => setWeight(e.target.value)} placeholder={t('workout.bodyweight')} />
                  </label>
                  <label className="wo-field">
                    <span className="muted small">{t('workout.reps')}</span>
                    <input inputMode="numeric" value={repsInput} onChange={(e) => setRepsInput(e.target.value)} />
                  </label>
                  <button
                    type="button"
                    className="btn small"
                    onClick={() => {
                      recordSet(aw, title, prevWork, { weight: weight.trim(), reps: repsInput.trim() });
                      setEditing(false);
                    }}
                  >
                    {t('workout.saveEdit')}
                  </button>
                </div>
              ) : (
                <>
                  <span>✓ {t('workout.saved', { n: prevWork.set, what: recordLine(prevLog.weight, prevLog.reps, s.units) })}</span>
                  <button
                    type="button"
                    className="link small"
                    onClick={() => {
                      setWeight(prevLog.weight);
                      setRepsInput(prevLog.reps);
                      setEditing(true);
                    }}
                  >
                    {t('workout.edit')}
                  </button>
                </>
              )}
            </div>
          )}
          {nextStep && (
            <div className="wo-next">
              <span className="muted small">{t('workout.nextUp')}</span>
              <div className="row gap">
                {info && info.kind !== 'none' && <div className="wo-next-fig"><ExerciseFigure info={info} size="sm" playing={false} /></div>}
                <div>
                  <b>{td(nextStep.ex.name)}</b>
                  <div className="muted small">
                    {t('workout.setOf', { set: nextStep.set, sets: nextStep.sets })} · {nextStep.mode === 'timed' ? fmtSec(nextStep.seconds) : repsTarget(nextStep.repsLabel)}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      ) : (
        work && (
          <div className="wo-body">
            <p className="wo-section">
              {sectionLabel(work.ex.section)}
              {work.sets > 1 ? ` · ${t('workout.setOf', { set: work.set, sets: work.sets })}` : ''}
              {sideLabel(work) ? ` · ${sideLabel(work)}` : ''}
            </p>
            <h1 className="wo-name">{td(work.ex.name)}</h1>
            <p className="wo-target">{work.mode === 'timed' ? fmtSec(work.seconds) : repsTarget(work.repsLabel)}</p>
            {work.mode === 'reps' && (
              <p className="wo-last">
                {lastTime
                  ? lastTime.weight
                    ? t('workout.lastTime', { what: recordLine(lastTime.weight, lastTime.reps, s.units) })
                    : t('workout.lastTimeBw', { reps: lastTime.reps })
                  : t('workout.firstTime')}
              </p>
            )}

            {info && info.kind !== 'none' ? (
              <div className="wo-figure">
                <WorkFigure ex={work.ex} fallback={<ExerciseFigure info={info} size="lg" playing={phase.k !== 'paused'} />} />
              </div>
            ) : (
              <div className="wo-cardio">{work.ex.kind === 'cardio' ? '🚴' : '🧘'}</div>
            )}

            {work.mode === 'timed' && (phase.k === 'lead' || phase.k === 'run' || phase.k === 'paused') && (
              <Ring
                total={phase.k === 'lead' ? LEAD_IN : phase.k === 'run' ? phase.total : phase.total}
                left={phase.k === 'paused' ? phase.left / 1000 : (phase.endsAt - now) / 1000}
                label={phase.k === 'lead' ? t('workout.getReady') : phase.k === 'paused' ? t('workout.paused') : sideLabel(work) || (work.ex.kind === 'cardio' ? t('workout.keepGoing') : work.repsLabel !== '-' ? repsTarget(work.repsLabel) : t('workout.hold'))}
                tone={phase.k === 'lead' ? 'lead' : 'work'}
              />
            )}

            {work.mode === 'reps' && phase.k === 'reps' && (
              <>
                <button
                  type="button"
                  className={`rep-tap ${work.targetReps && count >= work.targetReps ? 'reached' : ''}`}
                  onClick={() => {
                    unlockAudio();
                    beep('rep');
                    setCount((c) => c + 1);
                  }}
                >
                  <span className="rep-num">{count}</span>
                  <span className="rep-of">{work.targetReps ? t('workout.of', { n: work.targetReps }) : t('workout.repsWord')}</span>
                  <span className="rep-hint">{pace ? t('workout.countingForYou') : t('workout.tapEachRep')}</span>
                </button>
                <div className="wo-row">
                  <button type="button" className="btn small" onClick={() => setCount((c) => Math.max(0, c - 1))}>−1</button>
                  <button
                    type="button"
                    className={`btn small ${pace ? 'accent' : ''}`}
                    onClick={() => {
                      unlockAudio();
                      setState((st) => ({ workoutPrefs: { ...st.workoutPrefs, pace: !st.workoutPrefs.pace } }));
                    }}
                  >
                    {pace ? t('workout.paceOn') : t('workout.paceMe')}
                  </button>
                  {pace && (
                    <div className="seg">
                      {[2, 3, 4].map((tp) => (
                        <button type="button" key={tp} className={tempo === tp ? 'sel' : ''} onClick={() => setState((st) => ({ workoutPrefs: { ...st.workoutPrefs, tempo: tp } }))}>
                          {tp} s
                        </button>
                      ))}
                    </div>
                  )}
                </div>
                <label className="wo-weight">
                  <span>{t('workout.weight', { unit: s.units })}</span>
                  <input inputMode="decimal" value={weight} onChange={(e) => setWeight(e.target.value)} placeholder={t('workout.bodyweight')} aria-label={t('workout.weight', { unit: s.units })} />
                </label>
                <button type="button" className="btn primary big" onClick={finishSet}>{t('workout.setDone')}</button>
              </>
            )}

            {work.mode === 'timed' && (
              <div className="wo-row">
                <button type="button" className="btn" onClick={pause}>{phase.k === 'paused' ? t('workout.resume') : t('workout.pause')}</button>
                <button type="button" className="btn" onClick={() => goTo(i + 1)}>{t('workout.skip')}</button>
              </div>
            )}

            <div className="wo-info">
              <p className="cue">💡 {td(work.ex.cue)}</p>
              <button type="button" className="link small" onClick={() => setShowHow(!showHow)}>
                {showHow ? t('workout.howHide') : t('workout.howShow')}
              </button>
              <WorkSheet ex={work.ex} showHow={showHow} />
              {nextStep && (
                <p className="muted small">
                  {t('workout.next', {
                    what:
                      nextStep.ex.name === work.ex.name
                        ? `${t('workout.nextSet', { n: nextStep.set })}${nextStep.side ? ` (${nextStep.side === 'left' ? t('workout.leftShort') : t('workout.rightShort')})` : ''}`
                        : td(nextStep.ex.name),
                  })}
                </p>
              )}
            </div>
          </div>
        )
      )}

      <footer className="wo-nav">
        <button type="button" className="btn ghost" disabled={i === 0} onClick={() => goTo(i - 1)}>{t('workout.navBack')}</button>
        <span className="muted small">{td(title)}</span>
        <button type="button" className="btn ghost" onClick={() => goTo(i + 1)}>{t('workout.navNext')}</button>
      </footer>
    </div>
  );
}

/** Errori comuni sempre visibili; scheda completa quando si apre "How to". */
function WorkSheet({ ex, showHow }: { ex: Exercise; showHow: boolean }) {
  const info = findExercise(ex);
  const sheet = useSheet([ex.name, info?.name ?? '', ...(info?.aliases ?? []).slice(0, 3)]);
  if (!showHow) return sheet ? <MistakesBox sheet={sheet} compact /> : null;
  return sheet ? (
    <SheetBody sheet={sheet} />
  ) : (
    <ol className="steps">
      {howToFor(ex).map((h, k) => <li key={k}>{h}</li>)}
    </ol>
  );
}

/** Le immagini dell'utente, se le ha create; altrimenti la figura. */
function WorkFigure({ ex, fallback }: { ex: Exercise; fallback: ReactNode }) {
  const info = findExercise(ex);
  const key = info && info.kind !== 'none' ? exFramesKey(info.id) : null;
  const video = useVideo(key);
  const frames = useFrames(key);
  if (video) return <video className="my-video" src={video} autoPlay loop muted playsInline />;
  return frames.length > 0 ? <FramePlayer frames={frames} loop ms={650} /> : <>{fallback}</>;
}
