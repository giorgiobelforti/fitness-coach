import { useRef, useState } from 'react';
import { prettyDate } from '../dates';
import { exportData, importData, resetAll, setState, useAppState } from '../store';
import { MODEL } from '../coach/client';
import { NotificationSettings, ServerPairing } from '../components/NotificationSettings';
import { SpendCard } from '../components/SpendCard';
import { sendApiKeyToServer } from '../server';
import type { Tab } from '../App';
import { Icon } from '../components/Icons';
import { t, td } from '../i18n';
import { getScheme, setScheme, type Scheme } from '../scheme';

let advancedOpen = false; // resta aperto tornando da Biblioteca o Studio

export function Settings({ go }: { go: (t: Tab) => void }) {
  const s = useAppState();
  const [key, setKey] = useState(s.apiKey);
  const [msg, setMsg] = useState('');
  const [backupMsg, setBackupMsg] = useState('');
  const [scheme, setSchemeState] = useState<Scheme>(getScheme());
  const fileRef = useRef<HTMLInputElement>(null);

  const download = () => {
    const blob = new Blob([exportData()], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `fitness-coach-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(a.href);
  };

  return (
    <div className="view">
      <header className="page-head">
        <h1>{t('settings.title')}</h1>
      </header>

      <NotificationSettings />

      <div className="card">
        <h3>{t('settings.preferences')}</h3>
        <label className="row between">
          <span>{t('settings.units')}</span>
          <div className="seg">
            {(['kg', 'lb'] as const).map((u) => (
              <button type="button" key={u} className={s.units === u ? 'sel' : ''} onClick={() => setState({ units: u })}>
                {u}
              </button>
            ))}
          </div>
        </label>
        <label className="row between">
          <span>{t('settings.appearance')}</span>
          <div className="seg">
            {(['auto', 'light', 'dark'] as const).map((m) => (
              <button
                type="button"
                key={m}
                className={scheme === m ? 'sel' : ''}
                onClick={() => {
                  setScheme(m);
                  setSchemeState(m);
                }}
              >
                {t(`settings.appearance_${m}`)}
              </button>
            ))}
          </div>
        </label>
        <label className="row between">
          <span>{t('settings.servings')}</span>
          <div className="seg">
            {[1, 2, 3].map((n) => (
              <button type="button" key={n} className={s.servings === n ? 'sel' : ''} onClick={() => setState({ servings: n })}>
                {n}
              </button>
            ))}
          </div>
        </label>
        <label className="row between">
          <span>{t('settings.nextReview')}</span>
          <input
            type="date"
            value={s.nextCheckIn}
            onChange={(e) => e.target.value && setState({ nextCheckIn: e.target.value })}
          />
        </label>
      </div>

      <div className="card">
        <h3>{t('settings.currentPlan')}</h3>
        <p>
          <b>{td(s.plan.title)}</b> {s.isDefaultPlan ? t('settings.starter') : t('settings.since', { date: prettyDate(s.planStart) })}
        </p>
        <p className="muted small">{td(s.plan.athleteProfile)}</p>
        {s.planHistory.length > 0 && (
          <details>
            <summary>{t('settings.previousPlans', { n: s.planHistory.length })}</summary>
            <ul>
              {[...s.planHistory].reverse().map((h, i) => (
                <li key={i} className="row between">
                  <span>
                    {td(h.plan.title)} <span className="muted small">({prettyDate(h.savedAt)})</span>
                  </span>
                  <button
                    type="button"
                    className="btn ghost small"
                    onClick={() => {
                      if (confirm(t('settings.restoreConfirm', { title: td(h.plan.title) }))) setState({ plan: h.plan, isDefaultPlan: false });
                    }}
                  >
                    {t('settings.restore')}
                  </button>
                </li>
              ))}
            </ul>
          </details>
        )}
      </div>

      <div className="card">
        <h3>{t('settings.redoTitle')}</h3>
        <p className="muted small">{t('settings.redoText')}</p>
        <button type="button" className="btn" onClick={() => setState({ onboardingDone: false })}>
          {t('settings.redo')}
        </button>
      </div>

      <div className="card">
        <h3>{t('settings.backup')}</h3>
        <p className="muted small">{t('settings.backupText')}</p>
        <div className="row gap wrap">
          <button type="button" className="btn" onClick={download}>
            {t('settings.exportBackup')}
          </button>
          <button type="button" className="btn" onClick={() => fileRef.current?.click()}>
            {t('settings.importBackup')}
          </button>
          <input
            ref={fileRef}
            type="file"
            accept="application/json,.json"
            hidden
            onChange={async (e) => {
              const f = e.target.files?.[0];
              if (!f) return;
              try {
                importData(await f.text());
                setBackupMsg(t('settings.backupRestored'));
              } catch (err) {
                setBackupMsg(t('settings.importFailed', { message: (err as Error).message }));
              }
            }}
          />
        </div>
        {backupMsg && <p className="small">{backupMsg}</p>}
      </div>

      <div className="card">
        <h3>{t('settings.reset')}</h3>
        <button
          type="button"
          className="btn danger"
          onClick={() => {
            if (confirm(t('settings.resetConfirm'))) resetAll(true);
          }}
        >
          {t('settings.resetAll')}
        </button>
      </div>

      <details
        className="card advanced"
        open={advancedOpen}
        onToggle={(e) => {
          advancedOpen = (e.currentTarget as HTMLDetailsElement).open;
        }}
      >
        <summary>
          <h3>{t('settings.advanced')}</h3>
          <span className="muted small">{t('settings.advancedHint')}</span>
        </summary>
        <div className="card">
          <h3>{t('settings.keyTitle')}</h3>
          <p className="muted small">{t('settings.keyText', { model: MODEL })}</p>
          <details>
            <summary className="small">{t('settings.keyHow')}</summary>
            <ol className="small">
              <li>{t('settings.keyStep1')}</li>
              <li>{t('settings.keyStep2')}</li>
            </ol>
          </details>
          <input
            type="password"
            autoComplete="off"
            placeholder="sk-ant-…"
            value={key}
            onChange={(e) => setKey(e.target.value)}
          />
          <div className="row gap">
            <button
              type="button"
              className="btn primary"
              onClick={() => {
                setState({ apiKey: key.trim() });
                sendApiKeyToServer(key.trim()).then(
                  () => setMsg(t('settings.keySaved')),
                  (e) => setMsg(t('settings.keyNotOnServer', { message: (e as Error).message })),
                );
              }}
            >
              {t('settings.saveKey')}
            </button>
            {s.apiKey && (
              <button
                type="button"
                className="btn ghost"
                onClick={() => {
                  setKey('');
                  setState({ apiKey: '' });
                  setMsg(t('settings.keyRemoved'));
                }}
              >
                {t('settings.removeKey')}
              </button>
            )}
          </div>
          {msg && <p className="small">{msg}</p>}
        </div>

        <ServerPairing />

        <SpendCard />

        <div className="card nav-rows">
          <button type="button" className="nav-row" onClick={() => go('library')}>
            <span>
              <b>{t('settings.library')}</b>
              <span className="muted small">{t('settings.libraryHint')}</span>
            </span>
            <Icon name="chevronRight" size={20} />
          </button>
          <button type="button" className="nav-row" onClick={() => go('studio')}>
            <span>
              <b>{t('settings.studio')}</b>
              <span className="muted small">{t('settings.studioHint')}</span>
            </span>
            <Icon name="chevronRight" size={20} />
          </button>
        </div>
      </details>
    </div>
  );
}
