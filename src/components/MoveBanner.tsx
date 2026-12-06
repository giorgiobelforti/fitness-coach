// Trasloco guidato al nuovo indirizzo dell'app (vedi src/move.ts e worker/src/transfer.ts).
import { useState } from 'react';
import { useAppState } from '../store';
import { enablePush, serverReady } from '../server';
import { MOVED_KEY, NEW_APP_URL, isOldOrigin, isStandalone, sendTransfer } from '../move';

export function MoveBanner() {
  const s = useAppState();
  const [link, setLink] = useState('');
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState('');
  const [moved, setMoved] = useState(() => localStorage.getItem(MOVED_KEY));

  // ---- vecchio indirizzo: un tocco sposta tutto ----
  if (isOldOrigin()) {
    const move = async () => {
      setBusy(true);
      setMsg('');
      try {
        setLink(await sendTransfer(s.serverToken));
      } catch (e) {
        setMsg(`⚠️ ${(e as Error).message}`);
      } finally {
        setBusy(false);
      }
    };
    return (
      <div className="card move-card" role="region" aria-label="Nuovo indirizzo">
        <h3>Coach ha un nuovo indirizzo</h3>
        {!link ? (
          <>
            <p className="small muted">Sposto piano, allenamenti, chat e impostazioni in modo sicuro tramite il tuo server. Non devi copiare niente.</p>
            {serverReady() ? (
              <button type="button" className="btn primary" disabled={busy} onClick={() => void move()}>
                {busy ? 'Preparo i dati…' : 'Sposta Coach al nuovo indirizzo'}
              </button>
            ) : (
              <a className="btn primary" href={NEW_APP_URL} target="_blank" rel="noopener">
                Apri il nuovo indirizzo
              </a>
            )}
          </>
        ) : (
          <>
            <p className="small muted">Dati pronti (il collegamento vale 24 ore). Aprilo e aggiungi Coach alla schermata Home; poi puoi cancellare questa icona.</p>
            <a className="btn primary" href={link} target="_blank" rel="noopener">
              Apri il nuovo Coach ↗
            </a>
          </>
        )}
        {msg && <p className="small">{msg}</p>}
      </div>
    );
  }

  // ---- nuovo indirizzo, subito dopo il trasloco ----
  if (!moved) return null;
  const close = () => {
    localStorage.removeItem(MOVED_KEY);
    setMoved(null);
  };
  if (moved === 'err')
    return (
      <div className="card move-card" role="status">
        <h3>Collegamento scaduto</h3>
        <p className="small muted">Riapri il vecchio Coach e tocca di nuovo "Sposta Coach al nuovo indirizzo".</p>
        <button type="button" className="btn small" onClick={close}>
          Chiudi
        </button>
      </div>
    );
  if (!isStandalone())
    return (
      <div className="card move-card" role="status">
        <h3>✓ Dati spostati</h3>
        <p className="small">
          Ultimo passo: tocca <b>Condividi</b> (il quadrato con la freccia) e poi <b>Aggiungi alla schermata Home</b>. La nuova icona si apre con tutti i tuoi dati.
        </p>
      </div>
    );
  return (
    <div className="card move-card" role="status">
      <h3>✓ Coach è al nuovo indirizzo</h3>
      <p className="small muted">Tutti i tuoi dati sono qui. Puoi cancellare la vecchia icona. Riattiva le notifiche per questa icona:</p>
      <div className="row" style={{ gap: 8 }}>
        <button
          type="button"
          className="btn primary"
          disabled={busy}
          onClick={() => {
            setBusy(true);
            enablePush()
              .then(close)
              .catch((e) => setMsg(`⚠️ ${(e as Error).message}`))
              .finally(() => setBusy(false));
          }}
        >
          Attiva le notifiche
        </button>
        <button type="button" className="btn" onClick={close}>
          Più tardi
        </button>
      </div>
      {msg && <p className="small">{msg}</p>}
    </div>
  );
}
