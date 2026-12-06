import { useRef, useState } from 'react';
import { prettyDate } from '../dates';
import { exportData, importData, resetAll, setState, useAppState } from '../store';
import { MODEL } from '../coach/client';
import { NotificationSettings, ServerPairing } from '../components/NotificationSettings';
import { sendApiKeyToServer } from '../server';
import type { Tab } from '../App';
import { Icon } from '../components/Icons';

let advancedOpen = false; // resta aperto tornando da Biblioteca o Studio

export function Settings({ go }: { go: (t: Tab) => void }) {
  const s = useAppState();
  const [key, setKey] = useState(s.apiKey);
  const [msg, setMsg] = useState('');
  const [backupMsg, setBackupMsg] = useState('');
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
        <h1>Settings</h1>
      </header>

      <NotificationSettings />

      <div className="card">
        <h3>⚙️ Preferences</h3>
        <label className="row between">
          <span>Weight units</span>
          <div className="seg">
            {(['kg', 'lb'] as const).map((u) => (
              <button type="button" key={u} className={s.units === u ? 'sel' : ''} onClick={() => setState({ units: u })}>
                {u}
              </button>
            ))}
          </div>
        </label>
        <label className="row between">
          <span>Servings to shop for</span>
          <div className="seg">
            {[1, 2, 3].map((n) => (
              <button type="button" key={n} className={s.servings === n ? 'sel' : ''} onClick={() => setState({ servings: n })}>
                {n}
              </button>
            ))}
          </div>
        </label>
        <label className="row between">
          <span>Next check-in</span>
          <input
            type="date"
            value={s.nextCheckIn}
            onChange={(e) => e.target.value && setState({ nextCheckIn: e.target.value })}
          />
        </label>
      </div>

      <div className="card">
        <h3>📋 Current plan</h3>
        <p>
          <b>{s.plan.title}</b> {s.isDefaultPlan ? '(starter)' : `· since ${prettyDate(s.planStart)}`}
        </p>
        <p className="muted small">{s.plan.athleteProfile}</p>
        {s.planHistory.length > 0 && (
          <details>
            <summary>Previous plans ({s.planHistory.length})</summary>
            <ul>
              {[...s.planHistory].reverse().map((h, i) => (
                <li key={i} className="row between">
                  <span>
                    {h.plan.title} <span className="muted small">({h.savedAt})</span>
                  </span>
                  <button
                    type="button"
                    className="btn ghost small"
                    onClick={() => {
                      if (confirm(`Switch back to "${h.plan.title}"?`)) setState({ plan: h.plan, isDefaultPlan: false });
                    }}
                  >
                    Restore
                  </button>
                </li>
              ))}
            </ul>
          </details>
        )}
      </div>

      <div className="card">
        <h3>💾 Backup</h3>
        <p className="muted small">Your data lives only on this phone. Export a backup now and then.</p>
        <div className="row gap wrap">
          <button type="button" className="btn" onClick={download}>
            Export backup
          </button>
          <button type="button" className="btn" onClick={() => fileRef.current?.click()}>
            Import backup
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
                setBackupMsg('Backup restored ✓');
              } catch (err) {
                setBackupMsg(`Import failed: ${(err as Error).message}`);
              }
            }}
          />
        </div>
        {backupMsg && <p className="small">{backupMsg}</p>}
      </div>

      <div className="card">
        <h3>🧨 Reset</h3>
        <button
          type="button"
          className="btn danger"
          onClick={() => {
            if (confirm('Delete all plans, logs and chat? Your API key is kept.')) resetAll(true);
          }}
        >
          Reset everything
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
          <h3>Avanzate</h3>
          <span className="muted small">Collegamento, chiavi e strumenti per lo sviluppo</span>
        </summary>
        <div className="card">
          <h3>🔑 Anthropic API key</h3>
          <p className="muted small">Salvata su questo telefono e sul tuo server. Serve al coach ({MODEL}).</p>
          <details>
            <summary className="small">Come ottenerla</summary>
            <ol className="small">
              <li>console.anthropic.com → accedi → Billing (aggiungi qualche dollaro di credito).</li>
              <li>API Keys → Create key → copiala e incollala qui.</li>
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
                  () => setMsg('Key saved ✓'),
                  (e) => setMsg(`Key saved on this phone, but not on the server: ${(e as Error).message}`),
                );
              }}
            >
              Save key
            </button>
            {s.apiKey && (
              <button
                type="button"
                className="btn ghost"
                onClick={() => {
                  setKey('');
                  setState({ apiKey: '' });
                  setMsg('Key removed');
                }}
              >
                Remove
              </button>
            )}
          </div>
          {msg && <p className="small">{msg}</p>}
        </div>

        <ServerPairing />

        <div className="card nav-rows">
          <button type="button" className="nav-row" onClick={() => go('library')}>
            <span>
              <b>Biblioteca</b>
              <span className="muted small">Cosa ha imparato il coach dai trainer</span>
            </span>
            <Icon name="chevronRight" size={20} />
          </button>
          <button type="button" className="nav-row" onClick={() => go('studio')}>
            <span>
              <b>Studio video</b>
              <span className="muted small">I video degli esercizi</span>
            </span>
            <Icon name="chevronRight" size={20} />
          </button>
        </div>
      </details>
    </div>
  );
}
