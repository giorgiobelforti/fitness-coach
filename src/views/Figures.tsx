import { ExerciseFigure } from '../exercises/ExerciseFigure';
import { LIBRARY } from '../exercises/library';
import { td } from '../i18n';

/** Contact sheet of every exercise figure (open with #figures; ?frames shows every keyframe). */
export function Figures() {
  const q = new URLSearchParams(location.search);
  const frames = q.has('frames');
  const only = q.get('only')?.split(',');
  const list = LIBRARY.filter((e) => e.kind !== 'none' && (!only || only.includes(e.id)));
  return (
    <div className="view">
      <header className="page-head">
        <h1>Figure</h1>
        <p className="muted">{list.length} esercizi</p>
      </header>
      <div className="fig-grid">
        {list.flatMap((e) =>
          (frames ? (e.frames ?? []).map((_, i) => i) : [-1]).map((i) => (
            <div key={`${e.id}-${i}`} className="fig-cell">
              <ExerciseFigure info={i < 0 ? e : { ...e, kind: 'still', still: i }} size="sm" playing={!frames} />
              <span className="small">
                {td(e.name)}
                {i >= 0 && e.frames!.length > 1 ? ` · ${i + 1}/${e.frames!.length}` : ''}
              </span>
            </div>
          )),
        )}
      </div>
    </div>
  );
}
