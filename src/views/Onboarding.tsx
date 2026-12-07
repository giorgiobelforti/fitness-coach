// Primo avvio: 8 domande (con lo screening di salute), un tocco per risposta, poi "Il tuo piano" (allenamento + pasti + spesa).
import { useEffect, useMemo, useRef, useState } from 'react';
import { DAYS, DEFAULT_BODY, HEALTH, MINUTES, type Answers, type Avoid, type Health, type Limit } from '../onboarding/answers';
import { safetyFor } from '../onboarding/safety';
import { acceptPlan, startPlan, type GeneratedPlan } from '../onboarding/generate';
import { buildShoppingList } from '../shopping';
import { isoDate } from '../dates';
import { getState } from '../store';
import { Icon } from '../components/Icons';
import { t, tn, td, fmtNum } from '../i18n';

const TOTAL = 8;
type Step = 'welcome' | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 'building' | 'plan';

type Draft = Partial<Answers> & { limits: Limit[]; avoid: Avoid[]; health: Health[] };

function initialDraft(prev: Answers | null): Draft {
  if (prev) return { ...prev, limits: [...prev.limits], avoid: [...prev.avoid], health: [...(prev.health ?? [])] };
  return { days: 3, limits: [], avoid: [], health: [] };
}

export function Onboarding({ onCancel }: { onCancel?: () => void }) {
  const [step, setStep] = useState<Step>('welcome');
  const [d, setD] = useState<Draft>(() => initialDraft(getState().profile));
  const [result, setResult] = useState<GeneratedPlan | null>(null);
  /** rifinitura del server in corso (il piano mostrato è quello del telefono) */
  const [refining, setRefining] = useState(false);
  const refined = useRef<Promise<GeneratedPlan | null> | null>(null);
  const set = (patch: Partial<Draft>) => setD((x) => ({ ...x, ...patch }));

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [step]);

  const build = (diet: Answers['diet']) => {
    const a = { ...d, ...DEFAULT_BODY, ...pickBody(d), diet } as Answers;
    set({ diet });
    setStep('building');
    // il piano del telefono è pronto subito; quello del coach (server, ≈ 1 minuto) lo sostituisce quando arriva
    const run = startPlan(a);
    refined.current = run.refined;
    setResult(run.local);
    setRefining(run.refining);
    setD((x) => ({ ...x, ...a }));
    void run.refined.then((r) => {
      if (refined.current !== run.refined) return; // risposte cambiate nel frattempo
      if (r) setResult(r);
      setRefining(false);
    });
    // l'animazione dura un attimo, così si capisce cosa succede
    setTimeout(() => setStep((s) => (s === 'building' ? 'plan' : s)), 1200);
  };

  const back = () => {
    if (step === 1) setStep('welcome');
    else if (typeof step === 'number') setStep((step - 1) as Step);
  };

  if (step === 'building') return <Building />;
  if (step === 'plan' && result)
    return (
      <PlanReady
        result={result}
        answers={d as Answers}
        refining={refining}
        onAccept={() => acceptPlan(result.plan, { ...(d as Answers) }, result.source === 'local' && refining ? refined.current ?? undefined : undefined)}
        onChange={() => {
          refined.current = null;
          setRefining(false);
          setStep(1);
        }}
      />
    );

  if (step === 'welcome')
    return (
      <div className="ob">
        <div className="ob-top">{onCancel && <button type="button" className="back" onClick={onCancel}>{t('onboarding.cancel')}</button>}</div>
        <div className="ob-hero">
          <div className="ob-logo">
            <Icon name="dumbbell" size={34} />
          </div>
          <h1>{t('onboarding.welcomeTitle')}</h1>
          <p className="muted">{t('onboarding.welcomeText')}</p>
        </div>
        <div className="ob-foot">
          <button type="button" className="btn primary big" onClick={() => setStep(1)}>
            {t('onboarding.start')}
          </button>
        </div>
      </div>
    );

  const n = step as number;
  return (
    <div className="ob">
      <div className="ob-top">
        <button type="button" className="back" onClick={back} aria-label={t('common.back')}>
          <Icon name="chevronLeft" />
          {t('common.back')}
        </button>
        <span className="muted small">{t('onboarding.step', { n, total: TOTAL })}</span>
      </div>
      <div className="progress ob-progress">
        <div style={{ width: `${(n / TOTAL) * 100}%` }} />
      </div>

      {n === 1 && (
        <Question title={t('onboarding.goalTitle')}>
          {(['fat_loss', 'muscle', 'recomp', 'fitness'] as const).map((g) => (
            <Choice key={g} sel={d.goal === g} title={t(`onboarding.goal.${g}`)} hint={t(`onboarding.goalHint.${g}`)} onClick={() => (set({ goal: g }), setStep(2))} />
          ))}
        </Question>
      )}

      {n === 2 && (
        <Question title={t('onboarding.levelTitle')}>
          {(['beginner', 'novice', 'experienced'] as const).map((l) => (
            <Choice key={l} sel={d.level === l} title={t(`onboarding.level.${l}`)} hint={t(`onboarding.levelHint.${l}`)} onClick={() => (set({ level: l }), setStep(3))} />
          ))}
        </Question>
      )}

      {n === 3 && (
        <Question title={t('onboarding.weekTitle')}>
          <p className="ob-label">{t('onboarding.daysLabel')}</p>
          <div className="ob-pills" role="group" aria-label={t('onboarding.daysLabel')}>
            {DAYS.map((x) => (
              <button type="button" key={x} className={`ob-pill${d.days === x ? ' sel' : ''}`} aria-pressed={d.days === x} onClick={() => set({ days: x })}>
                {x}
              </button>
            ))}
          </div>
          <p className="ob-label">{t('onboarding.minutesLabel')}</p>
          <div className="ob-grid2">
            {MINUTES.map((m) => (
              <button type="button" key={m} className={`ob-choice center${d.minutes === m ? ' sel' : ''}`} onClick={() => (set({ minutes: m }), setStep(4))}>
                <b>{t('onboarding.minutes', { n: m })}</b>
              </button>
            ))}
          </div>
        </Question>
      )}

      {n === 4 && (
        <Question title={t('onboarding.equipmentTitle')}>
          {(['gym', 'dumbbells', 'bodyweight'] as const).map((e) => (
            <Choice key={e} sel={d.equipment === e} title={t(`onboarding.equipment.${e}`)} hint={t(`onboarding.equipmentHint.${e}`)} onClick={() => (set({ equipment: e }), setStep(5))} />
          ))}
        </Question>
      )}

      {n === 5 && (
        <>
          <Question title={t('onboarding.limitsTitle')} text={t('onboarding.limitsText')}>
            {(['knees', 'back', 'shoulders'] as const).map((l) => (
              <Toggle key={l} on={d.limits.includes(l)} label={t(`onboarding.limit.${l}`)} onClick={() => set({ limits: toggle(d.limits, l) })} />
            ))}
          </Question>
          <div className="ob-foot">
            <button type="button" className="btn primary big" onClick={() => setStep(6)}>
              {d.limits.length ? t('onboarding.continue') : t('onboarding.noLimits')}
            </button>
          </div>
        </>
      )}

      {n === 6 && (
        <>
          <Question title={t('onboarding.healthTitle')} text={t('onboarding.healthText')}>
            {HEALTH.map((h) => (
              <Toggle key={h} on={d.health.includes(h)} label={t(`onboarding.health.${h}`)} onClick={() => set({ health: toggle(d.health, h) })} />
            ))}
          </Question>
          <div className="ob-foot">
            <button type="button" className="btn primary big" onClick={() => setStep(7)}>
              {d.health.length ? t('onboarding.continue') : t('onboarding.noHealth')}
            </button>
          </div>
        </>
      )}

      {n === 7 && <BodyStep d={d} set={set} next={() => setStep(8)} />}

      {n === 8 && (
        <Question title={t('onboarding.foodTitle')} text={t('onboarding.foodText')}>
          <div className="ob-chips">
            {(['lactose', 'gluten', 'nuts', 'fish'] as const).map((x) => (
              <button type="button" key={x} className={`ob-chip${d.avoid.includes(x) ? ' sel' : ''}`} aria-pressed={d.avoid.includes(x)} onClick={() => set({ avoid: toggle(d.avoid, x) })}>
                {t(`onboarding.avoid.${x}`)}
              </button>
            ))}
          </div>
          {(['omnivore', 'vegetarian', 'vegan'] as const).map((x) => (
            <Choice key={x} sel={d.diet === x} title={t(`onboarding.diet.${x}`)} onClick={() => build(x)} />
          ))}
        </Question>
      )}
    </div>
  );
}

const toggle = <T,>(list: T[], x: T): T[] => (list.includes(x) ? list.filter((y) => y !== x) : [...list, x]);
const pickBody = (d: Draft) => Object.fromEntries(Object.entries({ age: d.age, heightCm: d.heightCm, weightKg: d.weightKg }).filter(([, v]) => v !== undefined));

function Question({ title, text, children }: { title: string; text?: string; children: React.ReactNode }) {
  return (
    <section className="ob-q">
      <h1>{title}</h1>
      {text && <p className="muted">{text}</p>}
      <div className="ob-options">{children}</div>
    </section>
  );
}

function Choice({ title, hint, sel, onClick }: { title: string; hint?: string; sel?: boolean; onClick: () => void }) {
  return (
    <button type="button" className={`ob-choice${sel ? ' sel' : ''}`} onClick={onClick}>
      <b>{title}</b>
      {hint && <span className="muted small">{hint}</span>}
    </button>
  );
}

function Toggle({ label, on, onClick }: { label: string; on: boolean; onClick: () => void }) {
  return (
    <button type="button" className={`ob-choice row between${on ? ' sel' : ''}`} aria-pressed={on} onClick={onClick}>
      <b>{label}</b>
      <span className={`check small${on ? ' on' : ''}`}>{on ? '✓' : ''}</span>
    </button>
  );
}

function BodyStep({ d, set, next }: { d: Draft; set: (p: Partial<Draft>) => void; next: () => void }) {
  const age = d.age ?? DEFAULT_BODY.age;
  const h = d.heightCm ?? DEFAULT_BODY.heightCm;
  const w = d.weightKg ?? DEFAULT_BODY.weightKg;
  return (
    <Question title={t('onboarding.bodyTitle')} text={t('onboarding.bodyWhy')}>
      <Slider label={t('onboarding.age')} value={age} text={t('onboarding.ageValue', { n: age })} min={16} max={80} step={1} onChange={(v) => set({ age: v })} />
      <Slider label={t('onboarding.height')} value={h} text={t('onboarding.heightValue', { n: h })} min={140} max={210} step={1} onChange={(v) => set({ heightCm: v })} />
      <Slider label={t('onboarding.weight')} value={w} text={t('onboarding.weightValue', { n: fmtNum(w, 1) })} min={40} max={160} step={0.5} onChange={(v) => set({ weightKg: v })} />
      <p className="ob-label">{t('onboarding.sexLabel')}</p>
      <div className="ob-grid2">
        {(['m', 'f'] as const).map((x) => (
          <button type="button" key={x} className={`ob-choice center${d.sex === x ? ' sel' : ''}`} onClick={() => (set({ sex: x, age, heightCm: h, weightKg: w }), next())}>
            <b>{t(`onboarding.sex.${x}`)}</b>
          </button>
        ))}
      </div>
    </Question>
  );
}

function Slider({ label, value, text, min, max, step, onChange }: { label: string; value: number; text: string; min: number; max: number; step: number; onChange: (v: number) => void }) {
  const clamp = (v: number) => Math.min(max, Math.max(min, Math.round(v / step) * step));
  return (
    <div className="ob-slider">
      <div className="row between">
        <span className="muted">{label}</span>
        <b>{text}</b>
      </div>
      <div className="row gap">
        <button type="button" className="ob-step" aria-label={`${label}: ${t('onboarding.less')}`} onClick={() => onChange(clamp(value - (step < 1 ? 1 : step)))}>
          −
        </button>
        <input type="range" aria-label={label} min={min} max={max} step={step} value={value} onChange={(e) => onChange(clamp(Number(e.target.value)))} />
        <button type="button" className="ob-step" aria-label={`${label}: ${t('onboarding.more')}`} onClick={() => onChange(clamp(value + (step < 1 ? 1 : step)))}>
          +
        </button>
      </div>
    </div>
  );
}

function Building() {
  const steps = [t('onboarding.building1'), t('onboarding.building2'), t('onboarding.building3'), t('onboarding.building4')];
  const [i, setI] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setI((x) => Math.min(steps.length - 1, x + 1)), 900);
    return () => clearInterval(id);
  }, [steps.length]);
  return (
    <div className="ob">
      <div className="ob-hero" aria-live="polite">
        <div className="ob-spinner" />
        <h1>{t('onboarding.buildingTitle')}</h1>
        <ul className="ob-build">
          {steps.map((s, k) => (
            <li key={s} className={k < i ? 'done' : k === i ? 'now' : ''}>
              <span className={`check small${k < i ? ' on' : ''}`}>{k < i ? '✓' : ''}</span>
              {s}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function PlanReady({ result, answers, refining, onAccept, onChange }: { result: GeneratedPlan; answers: Answers; refining: boolean; onAccept: () => void; onChange: () => void }) {
  const p = result.plan;
  const safe = safetyFor(answers);
  const numbers = !safe.hideNumbers;
  const gym = p.week.filter((d) => d.type === 'gym');
  const minutes = gym[0]?.durationMin ?? 0;
  const day1 = p.mealPlan[0]?.meals ?? [];
  const list = useMemo(() => buildShoppingList(p, isoDate(), isoDate(), 4, getState().servings || 1), [p]);
  const items = list.aisles.flatMap((a) => a.items);
  return (
    <div className="ob ob-plan">
      <header className="page-head">
        <h1>{t('planReady.title')}</h1>
        <p className="muted ob-sub">{t('planReady.subtitle')}</p>
      </header>

      {refining ? (
        <div className="card ob-refine" role="status" aria-live="polite">
          <span className="ob-spinner small" aria-hidden="true" />
          <span>
            <b>{t('planReady.refining')}</b>
            <span className="muted small">{t('planReady.refiningHint')}</span>
          </span>
        </div>
      ) : (
        result.source === 'server' && (
          <p className="ob-refined small" role="status">
            {t('planReady.refined')}
          </p>
        )
      )}

      {safe.messages.length > 0 && (
        <div className="card ob-care" role="note">
          <h3>{t('planReady.careTitle')}</h3>
          {safe.messages.map((m) => (
            <p key={m} className="small">
              {m}
            </p>
          ))}
        </div>
      )}

      <div className="card ob-stats">
        <div>
          <b>{gym.length}</b>
          <span>{tn(gym.length, 'planReady.workouts_one', 'planReady.workouts_other')} {t('planReady.perSession', { n: minutes })}</span>
        </div>
        {numbers && (
          <>
            <div>
              <b>{fmtNum(p.nutrition.calories)}</b>
              <span>{t('planReady.kcal')}</span>
            </div>
            <div>
              <b>{p.nutrition.proteinG}</b>
              <span>{t('planReady.protein')}</span>
            </div>
          </>
        )}
      </div>

      <div className="card">
        <h3>{t('planReady.weekTitle')}</h3>
        <ul className="ob-week">
          {p.week.map((d) => {
            const main = d.exercises.filter((e) => e.section === 'main');
            return (
              <li key={d.weekday} className={d.type === 'rest' ? 'rest' : ''}>
                <span className="ob-wd">{t(`weekday.${d.weekday}`)}</span>
                <span className="ob-wtext">
                  {d.type === 'rest' ? (
                    <span className="muted">{t('planReady.restDay')}</span>
                  ) : (
                    <>
                      <b>{td(d.title)}</b>
                      <span className="muted small">
                        {tn(main.length, 'planReady.exercises_one', 'planReady.exercises_other')} · {main.slice(0, 3).map((e) => td(e.name)).join(', ')}
                        {main.length > 3 ? '…' : ''}
                      </span>
                    </>
                  )}
                </span>
              </li>
            );
          })}
        </ul>
      </div>

      <div className="card">
        <h3>{t('planReady.mealsTitle')}</h3>
        <p className="muted small">{t('planReady.mealsNote')}</p>
        <ul className="ob-meals">
          {day1.map((m, k) => (
            <li key={k}>
              <span className="meal-slot">{t(`meal.${m.slot}`)}</span>
              <span className="row between gap">
                <span>{td(m.name)}</span>
                {numbers && <span className="muted small nowrap">{m.kcal} kcal</span>}
              </span>
            </li>
          ))}
        </ul>
        {numbers && <p className="small">
          <b>{t('planReady.mealsTotal', { kcal: fmtNum(day1.reduce((s, m) => s + m.kcal, 0)), p: day1.reduce((s, m) => s + m.proteinG, 0) })}</b>
        </p>}
      </div>

      <div className="card">
        <h3>{t('planReady.shopTitle')}</h3>
        <p className="muted small">{tn(list.totalItems, 'planReady.shopCount_one', 'planReady.shopCount_other')}</p>
        <p className="ob-shop">
          {items.slice(0, 8).map((x) => td(x.name)).join(' · ')}
          {items.length > 8 ? ` · ${t('planReady.shopMore', { n: items.length - 8 })}` : ''}
        </p>
      </div>

      {result.source === 'local' && !refining && <p className="muted small center">{t('planReady.localNote')}</p>}

      <div className="ob-foot sticky">
        <button type="button" className="btn primary big" onClick={onAccept}>
          {t('planReady.accept')}
        </button>
        <button type="button" className="btn ghost" onClick={onChange}>
          {t('planReady.change')}
        </button>
      </div>
    </div>
  );
}
