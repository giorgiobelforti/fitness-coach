import { useState } from 'react';
import { enablePush, isStandalone, pairServer, pushSupported, serverConfigured, serverReady, testPush } from '../server';
import { setState, useAppState, type NotifPrefs, type Reminder } from '../store';
import { t } from '../i18n';

const DAYS = ['L', 'M', 'M', 'G', 'V', 'S', 'D'];

function Toggle({ checked, onChange, label }: { checked: boolean; onChange: (v: boolean) => void; label: string }) {
  return <input type="checkbox" role="switch" aria-label={label} className="toggle" checked={checked} onChange={(e) => onChange(e.target.checked)} />;
}

function newReminder(): Reminder {
  return {
    id: Math.random().toString(36).slice(2, 10),
    title: '💊 Creatina',
    body: 'Hai preso la creatina? Tocca per confermare.',
    time: '08:00',
    days: [0, 1, 2, 3, 4, 5, 6],
    enabled: true,
  };
}

/** Collegamento al server del coach (Impostazioni › Avanzate): codice di abbinamento. */
export function ServerPairing() {
  useAppState(); // si aggiorna quando cambia lo stato del collegamento
  const [code, setCode] = useState('');
  const [msg, setMsg] = useState('');
  const [busy, setBusy] = useState(false);

  if (!serverConfigured()) {
    return (
      <div className="card">
        <h3>Server del coach</h3>
        <p className="muted small">Il server del coach non è configurato in questa versione dell’app.</p>
      </div>
    );
  }
  if (serverReady()) {
    return (
      <div className="card">
        <h3>Server del coach</h3>
        <p className="small">
          <span className="ok">● Collegato</span> · il coach risponde anche a schermo bloccato.
        </p>
      </div>
    );
  }
  const pair = async () => {
    setBusy(true);
    setMsg('');
    try {
      await pairServer(code);
      setMsg('Collegato ✓');
    } catch (e) {
      setMsg(`⚠️ ${(e as Error).message}`);
    } finally {
      setBusy(false);
    }
  };
  return (
    <div className="card">
      <h3>Server del coach</h3>
      <p className="muted small">
        Incolla il codice server per collegare questo iPhone: il coach continuerà a rispondere anche a schermo bloccato e potrai ricevere
        promemoria. La tua API key verrà salvata sul tuo server.
      </p>
      <input placeholder="Codice server" autoComplete="off" autoCapitalize="off" value={code} onChange={(e) => setCode(e.target.value)} />
      <button type="button" className="btn primary" disabled={!code.trim() || busy} onClick={() => void pair()}>
        Collega
      </button>
      {msg && <p className="small">{msg}</p>}
    </div>
  );
}

export function NotificationSettings() {
  const s = useAppState();
  const [msg, setMsg] = useState('');
  const [busy, setBusy] = useState(false);

  const run = async (fn: () => Promise<unknown>, ok: string) => {
    setBusy(true);
    setMsg('');
    try {
      await fn();
      setMsg(ok);
    } catch (e) {
      setMsg(`⚠️ ${(e as Error).message}`);
    } finally {
      setBusy(false);
    }
  };

  const setPrefs = (p: Partial<NotifPrefs>) =>
    setState((st) => ({ notifPrefs: { ...st.notifPrefs, ...p }, remindersUpdatedAt: Date.now() }));
  const setRem = (id: string, p: Partial<Reminder>) =>
    setState((st) => ({ reminders: st.reminders.map((r) => (r.id === id ? { ...r, ...p } : r)), remindersUpdatedAt: Date.now() }));

  if (!serverConfigured()) return null;

  const p = s.notifPrefs;
  const timed = (key: 'workout' | 'checkIn' | 'mobility', label: string, hint: string) => (
    <div className="pref-row">
      <div className="pref-label">
        <span>{label}</span>
        <span className="muted small">{hint}</span>
      </div>
      {p[key].enabled && (
        <input type="time" value={p[key].time} onChange={(e) => e.target.value && setPrefs({ [key]: { ...p[key], time: e.target.value } })} />
      )}
      <Toggle label={label} checked={p[key].enabled} onChange={(v) => setPrefs({ [key]: { ...p[key], enabled: v } })} />
    </div>
  );

  return (
    <>
      <div className="card">
        <h3>🔔 Notifiche</h3>
        {!serverReady() ? (
          <p className="muted small">I promemoria e le notifiche del coach si attivano quando il coach è collegato (Impostazioni › Avanzate).</p>
        ) : (
          <>
            <p className="small">
              {s.pushEnabled ? <span className="ok">● Attive su questo iPhone</span> : 'Non ancora attive su questo iPhone'}
            </p>
            {!isStandalone() && (
              <p className="muted small">Per le notifiche apri l’app dall’icona nella schermata Home (iOS 16.4+).</p>
            )}
            <div className="row gap wrap">
              <button
                type="button"
                className="btn primary"
                disabled={busy || !pushSupported()}
                onClick={() => run(enablePush, 'Notifiche attivate ✓ – prova a inviarne una.')}
              >
                {s.pushEnabled ? 'Riattiva notifiche' : 'Attiva notifiche'}
              </button>
              <button
                type="button"
                className="btn"
                disabled={busy || !s.pushEnabled}
                onClick={() => run(async () => {
                  const r = await testPush();
                  if (!r.ok) throw new Error('Nessun dispositivo ha ricevuto la notifica. Premi “Riattiva notifiche”.');
                }, 'Inviata ✓ (blocca lo schermo per vederla)')}
              >
                Invia notifica di prova
              </button>
            </div>
          </>
        )}
        {msg && <p className="small">{msg}</p>}
      </div>

      {serverReady() && (
        <>
          <div className="card">
            <h3>Tipi di notifica</h3>
            <div className="pref-row">
              <div className="pref-label">
                <span>Risposta del coach</span>
                <span className="muted small">Quando il coach risponde o il piano è pronto</span>
              </div>
              <Toggle label="Risposta del coach" checked={p.coachReply} onChange={(v) => setPrefs({ coachReply: v })} />
            </div>
            {timed('workout', 'Allenamento del giorno', 'La sessione di oggi, al mattino')}
            {timed('checkIn', t('notif.reviewLabel'), t('notif.reviewHint'))}
            {timed('mobility', 'Mobilità serale', 'Se non hai ancora fatto la mobilità')}
          </div>

          <div className="card">
            <h3>⏰ Promemoria</h3>
            <p className="muted small">Si ripetono ogni 15 minuti (per max 3 ore) finché non premi ✅ Fatto.</p>
            {s.reminders.map((r) => (
              <div key={r.id} className="rem-edit">
                <div className="row gap">
                  <input value={r.title} onChange={(e) => setRem(r.id, { title: e.target.value })} aria-label="Titolo" />
                  <Toggle label="Attivo" checked={r.enabled} onChange={(v) => setRem(r.id, { enabled: v })} />
                </div>
                <div className="row gap between wrap">
                  <input type="time" value={r.time} onChange={(e) => e.target.value && setRem(r.id, { time: e.target.value })} />
                  <div className="days">
                    {DAYS.map((d, i) => (
                      <button
                        type="button"
                        key={i}
                        className={r.days.includes(i) ? 'on' : ''}
                        onClick={() =>
                          setRem(r.id, { days: r.days.includes(i) ? r.days.filter((x) => x !== i) : [...r.days, i].sort() })
                        }
                      >
                        {d}
                      </button>
                    ))}
                  </div>
                </div>
                <button
                  type="button"
                  className="btn ghost small danger"
                  onClick={() => confirm(`Eliminare “${r.title}”?`) && setState((st) => ({ reminders: st.reminders.filter((x) => x.id !== r.id), remindersUpdatedAt: Date.now() }))}
                >
                  Elimina
                </button>
              </div>
            ))}
            <button type="button" className="btn" onClick={() => setState((st) => ({ reminders: [...st.reminders, newReminder()], remindersUpdatedAt: Date.now() }))}>
              + Aggiungi promemoria
            </button>
          </div>
        </>
      )}
    </>
  );
}
