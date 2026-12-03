import { useState } from 'react';
import type { Exercise } from '../planSchema';
import { updateLog, useAppState, type ExerciseLog } from '../store';
import { Timer, fmtSec } from './Timer';
import { ExerciseFigure } from '../exercises/ExerciseFigure';
import { findExercise, howToFor } from '../exercises/match';
import { SheetBody, SheetMedia, useSheet } from '../exercises/ExerciseSheet';

function emptyLog(ex: Exercise, date: string, dayTitle: string): ExerciseLog {
  return {
    date,
    dayTitle,
    name: ex.name,
    done: false,
    sets: Array.from({ length: Math.max(1, ex.sets) }, () => ({ weight: '', reps: '', done: false })),
  };
}

export function ExerciseCard({ ex, logKey, date, dayTitle }: { ex: Exercise; logKey: string; date: string; dayTitle: string }) {
  const s = useAppState();
  const log = s.logs[logKey];
  const [open, setOpen] = useState(false);
  const isStrength = ex.kind === 'strength' && ex.holdSec === 0;
  const done = log?.done ?? false;
  const info = findExercise(ex);
  const sheet = useSheet(open ? [ex.name, info?.name ?? '', ...(info?.aliases ?? []).slice(0, 3)] : []);

  const setLog = (fn: (l: ExerciseLog) => ExerciseLog) =>
    updateLog(logKey, (prev) => fn(prev ?? emptyLog(ex, date, dayTitle)));

  const toggleDone = () => setLog((l) => ({ ...l, done: !l.done }));

  const dose = [
    ex.reps !== '-'
      ? `${ex.sets > 1 ? `${ex.sets} × ` : ''}${ex.reps}`
      : ex.holdSec > 0
        ? `${ex.sets > 1 ? `${ex.sets} × ` : ''}${fmtSec(ex.holdSec)}`
        : '',
    ex.reps !== '-' && ex.holdSec > 0 ? fmtSec(ex.holdSec) : '',
    ex.restSec > 0 ? `rest ${fmtSec(ex.restSec)}` : '',
  ]
    .filter(Boolean)
    .join(' · ');

  return (
    <div className={`ex-card ${done ? 'done' : ''}`}>
      <div className="ex-head">
        <button type="button" className={`check ${done ? 'on' : ''}`} onClick={toggleDone} aria-label="Mark done">
          {done ? '✓' : ''}
        </button>
        <button type="button" className="ex-title" onClick={() => setOpen(!open)}>
          <span className="ex-name">{ex.name}</span>
          <span className="ex-dose">{dose}</span>
        </button>
      </div>
      {open && (
        <div className="ex-body">
          {sheet && <SheetMedia sheet={sheet} />}
          {info && info.kind !== 'none' && !(sheet && sheet.sources.some((x) => x.demo)) && <ExerciseFigure info={info} size="md" />}
          <p className="cue">💡 {ex.cue}</p>
          {sheet ? (
            <SheetBody sheet={sheet} />
          ) : (
            <>
              {howToFor(ex).length > 0 && (
                <ol className="steps">
                  {howToFor(ex).map((h, i) => (
                    <li key={i}>{h}</li>
                  ))}
                </ol>
              )}
              <a
                className="small link"
                href={`https://www.youtube.com/results?search_query=${encodeURIComponent(`${ex.name} exercise how to`)}`}
                target="_blank"
                rel="noreferrer"
              >
                ▶ Watch a video
              </a>
            </>
          )}
          {ex.holdSec > 0 && (
            <div className="row gap">
              <Timer seconds={ex.holdSec} label={ex.kind === 'cardio' ? 'Go' : 'Hold'} />
              {ex.restSec > 0 && <Timer seconds={ex.restSec} label="Rest" />}
            </div>
          )}
          {isStrength && (
            <>
              <div className="sets">
                {(log?.sets ?? emptyLog(ex, date, dayTitle).sets).map((set, i) => (
                  <div className="set-row" key={i}>
                    <span className="set-n">Set {i + 1}</span>
                    <input
                      inputMode="decimal"
                      placeholder={s.units}
                      value={set.weight}
                      onChange={(e) =>
                        setLog((l) => ({ ...l, sets: l.sets.map((x, j) => (j === i ? { ...x, weight: e.target.value } : x)) }))
                      }
                    />
                    <input
                      inputMode="numeric"
                      placeholder="reps"
                      value={set.reps}
                      onChange={(e) =>
                        setLog((l) => ({ ...l, sets: l.sets.map((x, j) => (j === i ? { ...x, reps: e.target.value } : x)) }))
                      }
                    />
                    <button
                      type="button"
                      className={`check small ${set.done ? 'on' : ''}`}
                      onClick={() =>
                        setLog((l) => {
                          const sets = l.sets.map((x, j) => (j === i ? { ...x, done: !x.done } : x));
                          return { ...l, sets, done: sets.every((x) => x.done) };
                        })
                      }
                    >
                      {set.done ? '✓' : ''}
                    </button>
                  </div>
                ))}
              </div>
              {ex.restSec > 0 && <Timer seconds={ex.restSec} label="Rest" />}
              <LastTime name={ex.name} before={date} />
            </>
          )}
        </div>
      )}
    </div>
  );
}

function LastTime({ name, before }: { name: string; before: string }) {
  const s = useAppState();
  const prev = Object.values(s.logs)
    .filter((l) => l.name === name && l.date < before && l.sets.some((x) => x.weight || x.reps))
    .sort((a, b) => b.date.localeCompare(a.date))[0];
  if (!prev) return null;
  return (
    <p className="muted small">
      Last time ({prev.date}): {prev.sets.filter((x) => x.weight || x.reps).map((x) => `${x.weight || 'bw'}×${x.reps || '?'}`).join(', ')}
    </p>
  );
}
