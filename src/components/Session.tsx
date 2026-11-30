import type { Day, Exercise } from '../planSchema';
import { ExerciseCard } from './ExerciseCard';

const SECTION_LABEL: Record<Exercise['section'], string> = {
  warmup: 'Warm-up',
  main: 'Main',
  cooldown: 'Cool-down',
};

export const TYPE_EMOJI: Record<Day['type'], string> = {
  gym: '🏋️',
  yoga: '🧘',
  mobility: '🤸',
  cardio: '🏃',
  rest: '😴',
};

export function Session({ day, date }: { day: Day; date: string }) {
  const sections = (['warmup', 'main', 'cooldown'] as const)
    .map((sec) => ({ sec, items: day.exercises.map((ex, idx) => ({ ex, idx })).filter(({ ex }) => ex.section === sec) }))
    .filter((s) => s.items.length);

  return (
    <div className="session">
      <div className="session-head">
        <h2>
          {TYPE_EMOJI[day.type]} {day.title}
        </h2>
        <p className="muted">
          {day.focus}
          {day.durationMin ? ` · ~${day.durationMin} min` : ''}
        </p>
      </div>
      {sections.map(({ sec, items }) => (
        <section key={sec}>
          <h3 className="section-label">{SECTION_LABEL[sec]}</h3>
          {items.map(({ ex, idx }) => (
            <ExerciseCard key={`${date}-${idx}`} ex={ex} logKey={`${date}|${idx}`} date={date} dayTitle={day.title} />
          ))}
        </section>
      ))}
      {day.exercises.length === 0 && <p className="muted">Nothing scheduled – enjoy the rest.</p>}
    </div>
  );
}

export function sessionProgress(day: Day, date: string, logs: Record<string, { done: boolean }>) {
  const total = day.exercises.length;
  const done = day.exercises.filter((_, i) => logs[`${date}|${i}`]?.done).length;
  return { total, done };
}
