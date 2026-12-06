// Impostazioni › Avanzate: spesa AI del mese (tutte le chiamate a pagamento, dal registro unico del server).
import { useEffect, useState } from 'react';
import { call, serverReady } from '../server';
import { t, tn, fmtNum } from '../i18n';

export interface SpendSummary {
  month: string;
  totalUsd: number;
  capUsd: number;
  remainingUsd: number;
  byKind: Record<'coach' | 'onboarding' | 'gemini' | 'video', number>;
  calls: number;
  blocked: number;
}

const KINDS = ['coach', 'onboarding', 'gemini', 'video'] as const;
const usd = (n: number) => n.toLocaleString('it-IT', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

export function SpendCard() {
  const ready = serverReady();
  const [s, setS] = useState<SpendSummary | null>(null);
  const [err, setErr] = useState('');
  useEffect(() => {
    if (!ready) return;
    call<SpendSummary>('/spend').then(
      (r) => (typeof r?.totalUsd === 'number' && typeof r.capUsd === 'number' ? setS(r) : setErr('risposta non valida')),
      (e) => setErr((e as Error).message),
    );
  }, [ready]);
  const pct = s ? Math.min(100, (s.totalUsd / s.capUsd) * 100) : 0;
  return (
    <div className="card spend">
      <h3>{t('settings.spendTitle')}</h3>
      {!ready && <p className="muted small">{t('settings.spendNone')}</p>}
      {err && <p className="muted small">{t('settings.spendError', { message: err })}</p>}
      {s && (
        <>
          <p>
            <b>{t('settings.spendTotal', { total: usd(s.totalUsd), cap: fmtNum(s.capUsd) })}</b>
          </p>
          <div
            className={`spend-bar${pct >= 80 ? ' warn' : ''}`}
            role="progressbar"
            aria-valuemin={0}
            aria-valuemax={s.capUsd}
            aria-valuenow={s.totalUsd}
            aria-label={t('settings.spendTitle')}
          >
            <div style={{ width: `${pct}%` }} />
          </div>
          <ul className="small spend-kinds">
            {KINDS.map((k) => (
              <li key={k} className="row between">
                <span>{t(`settings.spendKind.${k}`)}</span>
                <span className="nowrap">{usd(s.byKind[k] ?? 0)} $</span>
              </li>
            ))}
          </ul>
          {s.blocked > 0 && <p className="small">{tn(s.blocked, 'settings.spendBlocked_one', 'settings.spendBlocked_other')}</p>}
          <p className="muted small">{t('settings.spendText')}</p>
        </>
      )}
    </div>
  );
}
