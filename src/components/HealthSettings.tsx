import { useState } from 'react';
import { ACTIVITY_LEVELS, BODY_LIMITS, type ActivityLevel } from '../nutrition/energy';
import { profileNutrition, type BodyProfile } from '../nutrition/profile';
import { CONDITIONS, emptyHealthProfile, type Condition, type HealthProfile } from '../nutrition/safety';
import { GOALS, type Goal } from '../nutrition/targets';
import { setState, useAppState } from '../store';

const ACTIVITY_LABEL: Record<ActivityLevel, string> = {
  sedentary: 'Sedentario (lavoro da seduto, poco movimento)',
  light: 'Leggero (1-3 allenamenti a settimana)',
  moderate: 'Moderato (3-5 allenamenti a settimana)',
  active: 'Intenso (6-7 allenamenti a settimana)',
  very_active: 'Molto intenso (lavoro fisico o doppie sedute)',
};
const GOAL_LABEL: Record<Goal, string> = { fat_loss: 'Perdere grasso', maintenance: 'Mantenere', muscle_gain: 'Aumentare massa' };
const CONDITION_LABEL: Record<Condition, string> = {
  diabetes: 'Diabete',
  kidney_disease: 'Malattia renale',
  hypertension: 'Ipertensione',
  dyslipidemia: 'Colesterolo/trigliceridi alti',
  celiac: 'Celiachia',
  ibd_ibs: 'Malattie intestinali (IBD/IBS)',
  pregnancy: 'Gravidanza',
  breastfeeding: 'Allattamento',
};

const toList = (text: string) => [...new Set(text.split(/[,;\n]/).map((x) => x.trim()).filter(Boolean))];

function Toggle({ checked, onChange, label }: { checked: boolean; onChange: (v: boolean) => void; label: string }) {
  return <input type="checkbox" role="switch" aria-label={label} className="toggle" checked={checked} onChange={(e) => onChange(e.target.checked)} />;
}

/** Number field that keeps what the user types and saves a number (or nothing) on every change. */
function NumberRow({ label, unit, value, onChange, limits }: { label: string; unit: string; value: number | undefined; onChange: (v: number | undefined) => void; limits: { min: number; max: number } }) {
  const [text, setText] = useState(value === undefined ? '' : String(value));
  return (
    <div className="pref-row">
      <span className="pref-label">
        {label} <span className="muted small">({unit})</span>
      </span>
      <input
        className="num-input"
        type="number"
        inputMode="decimal"
        min={limits.min}
        max={limits.max}
        aria-label={label}
        value={text}
        onChange={(e) => {
          setText(e.target.value);
          const n = Number(e.target.value.replace(',', '.'));
          onChange(e.target.value.trim() !== '' && Number.isFinite(n) ? n : undefined);
        }}
      />
    </div>
  );
}

/** Comma-separated free-text list, saved when the field loses focus. */
function ListRow({ label, hint, value, onChange }: { label: string; hint: string; value: string[]; onChange: (v: string[]) => void }) {
  const [text, setText] = useState(value.join(', '));
  return (
    <label className="health-list">
      <span>{label}</span>
      <input placeholder={hint} autoCapitalize="off" value={text} onChange={(e) => setText(e.target.value)} onBlur={() => onChange(toList(text))} />
    </label>
  );
}

export function HealthSettings() {
  const s = useAppState();
  const body = s.body ?? {};
  const health = s.health ?? emptyHealthProfile();
  const setBody = (p: Partial<BodyProfile>) => setState((st) => ({ body: { ...st.body, ...p } }));
  const setHealth = (p: Partial<HealthProfile>) => setState((st) => ({ health: { ...(st.health ?? emptyHealthProfile()), ...p } }));
  const { targets, reason, problems, health: assessed } = profileNutrition(s.body, s.health);

  return (
    <div className="card">
      <h3>🩺 Salute e dati fisici</h3>
      <p className="muted small">
        Facoltativi. Servono a calcolare calorie e macro con formule (non a occhio) e a far rispettare al coach allergie e condizioni di salute.
        Restano su questo telefono e vengono inviati al coach insieme ai messaggi.
      </p>

      <div className="pref-row">
        <span className="pref-label">Sesso</span>
        <div className="seg">
          {(['female', 'male'] as const).map((x) => (
            <button type="button" key={x} className={body.sex === x ? 'sel' : ''} onClick={() => setBody({ sex: x })}>
              {x === 'female' ? 'Donna' : 'Uomo'}
            </button>
          ))}
        </div>
      </div>
      <NumberRow label="Età" unit="anni" value={body.ageYears} onChange={(v) => setBody({ ageYears: v })} limits={{ min: 1, max: BODY_LIMITS.ageYears.max }} />
      <NumberRow label="Altezza" unit="cm" value={body.heightCm} onChange={(v) => setBody({ heightCm: v })} limits={BODY_LIMITS.heightCm} />
      <NumberRow label="Peso" unit="kg" value={body.weightKg} onChange={(v) => setBody({ weightKg: v })} limits={BODY_LIMITS.weightKg} />
      <div className="pref-row">
        <span className="pref-label">Attività</span>
        <select aria-label="Livello di attività" value={body.activity ?? ''} onChange={(e) => setBody({ activity: (e.target.value || undefined) as ActivityLevel | undefined })}>
          <option value="">Scegli…</option>
          {ACTIVITY_LEVELS.map((a) => (
            <option key={a} value={a}>
              {ACTIVITY_LABEL[a]}
            </option>
          ))}
        </select>
      </div>
      <div className="pref-row pref-row-stack">
        <span className="pref-label">Obiettivo</span>
        <div className="seg">
          {GOALS.map((g) => (
            <button type="button" key={g} className={body.goal === g ? 'sel' : ''} onClick={() => setBody({ goal: g })}>
              {GOAL_LABEL[g]}
            </button>
          ))}
        </div>
      </div>

      {targets && (
        <p className="health-result">
          <b>
            {targets.calories} kcal · P {targets.proteinG} g · C {targets.carbsG} g · G {targets.fatG} g
          </b>
          <br />
          <span className="muted small">
            Metabolismo basale {targets.bmr} kcal, fabbisogno {targets.tdee} kcal. Il coach userà questi valori al prossimo “Build my plan”.
          </span>
          {targets.deficitBlocked && <span className="small health-warn">Nessun deficit calorico con il tuo profilo di salute: calcolato il mantenimento.</span>}
          {targets.floorApplied && (
            <span className="small health-warn">Calorie portate alla soglia minima di sicurezza ({targets.calorieFloor} kcal): non scendere sotto senza controllo medico.</span>
          )}
          {targets.proteinCapped && <span className="small health-warn">Proteine limitate per il tuo profilo di salute: aumentale solo su indicazione del medico.</span>}
        </p>
      )}
      {reason === 'invalid' && <p className="small health-warn">Controlla i valori inseriti: {problems.join('; ')}.</p>}
      {reason === 'unreliable' && (
        <p className="small health-warn">
          Con il tuo profilo (gravidanza, allattamento o minore di 18 anni) l’app non calcola calorie e macro: vanno stabiliti con medico o dietista.
        </p>
      )}

      <h4 className="health-sub">Salute</h4>
      <ListRow label="Allergie alimentari" hint="es. arachidi, crostacei" value={health.allergies} onChange={(v) => setHealth({ allergies: v })} />
      <ListRow label="Intolleranze" hint="es. lattosio" value={health.intolerances} onChange={(v) => setHealth({ intolerances: v })} />
      <ListRow label="Farmaci" hint="separati da virgola" value={health.medications} onChange={(v) => setHealth({ medications: v })} />
      {CONDITIONS.map((c) => (
        <div className="pref-row" key={c}>
          <span className="pref-label">{CONDITION_LABEL[c]}</span>
          <Toggle
            label={CONDITION_LABEL[c]}
            checked={health.conditions.includes(c)}
            onChange={(v) => setHealth({ conditions: v ? [...health.conditions, c] : health.conditions.filter((x) => x !== c) })}
          />
        </div>
      ))}
      <div className="pref-row">
        <span className="pref-label">Ho meno di 18 anni</span>
        <Toggle label="Ho meno di 18 anni" checked={health.minor} onChange={(v) => setHealth({ minor: v })} />
      </div>
      <div className="pref-row">
        <span className="pref-label">Storia di disturbi alimentari</span>
        <Toggle label="Storia di disturbi alimentari" checked={health.eatingDisorderHistory} onChange={(v) => setHealth({ eatingDisorderHistory: v })} />
      </div>
      {assessed.warnings.length > 0 && <p className="small health-warn">Con queste informazioni il coach sarà più prudente: conferma il piano alimentare con il tuo medico o dietista.</p>}
      <p className="muted small">Informazioni generali, non sostituiscono medico o dietista.</p>
    </div>
  );
}
