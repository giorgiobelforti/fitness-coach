import { Fragment, useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from 'react';
import {
  CoachError,
  buildPlan,
  chatParams,
  coachReply,
  diffPlans,
  planFromResult,
  planParams,
  replyFromResult,
} from '../coach/client';
import { ServerError, adoptServerReminders, newJobId, serverReady, submitJob, waitForJob } from '../server';
import type { Plan } from '../planSchema';
import { applyPlanEdits } from '../planEdits';
import { logSummary } from '../coach/prompts';
import { daysBetween, isoDate } from '../dates';
import { getState, savePlan, setState, useAppState, type ChatMessage } from '../store';
import type { Tab } from '../App';
import { t, td } from '../i18n';

// ---- coach session state that survives tab switches -----------------------
interface CoachUI {
  busy: 'idle' | 'reply' | 'build';
  streaming: string;
  buildChars: number;
  error: string;
}
let ui: CoachUI = { busy: 'idle', streaming: '', buildChars: 0, error: '' };
const uiListeners = new Set<() => void>();
const setUI = (p: Partial<CoachUI>) => {
  ui = { ...ui, ...p };
  uiListeners.forEach((l) => l());
};
const useUI = () =>
  useSyncExternalStore(
    (l) => {
      uiListeners.add(l);
      return () => uiListeners.delete(l);
    },
    () => ui,
  );

const now = () => new Date().toISOString();
const push = (m: ChatMessage) => setState((s) => ({ chat: [...s.chat, m].slice(-200) }));

function savePlanEvent(plan: Plan) {
  const before = getState().plan;
  savePlan(plan);
  const changes = diffPlans(before, plan);
  push({
    role: 'assistant',
    event: true,
    at: now(),
    content: t('coach.planSaved', {
      title: td(plan.title),
      notes: td(plan.coachNotes),
      changes: changes.slice(0, 8).map((c) => `- ${c}`).join('\n'),
      days: plan.checkInDays,
    }),
  });
}

/**
 * Wait for the job stored in `pendingJob` (if any) and apply its result.
 * Safe to call repeatedly: only one waiter runs at a time, and the result is
 * applied only once.
 */
function pushChanges(changes: string[] | undefined) {
  if (!changes?.length) return;
  const hint = getState().pushEnabled ? '' : t('coach.notifHint');
  push({ role: 'assistant', event: true, at: now(), content: changes.map((c) => `- ${c}`).join('\n') + hint });
}

let resuming = false;
export async function resumePendingJob() {
  const job = getState().pendingJob;
  if (!job || resuming || !serverReady()) return;
  resuming = true;
  setUI({ busy: job.kind, streaming: '', buildChars: 0, error: '' });
  try {
    const r = await waitForJob(job.id, (t) => (job.kind === 'reply' ? setUI({ streaming: t }) : setUI({ buildChars: t.length })));
    if (getState().pendingJob?.id !== job.id) return; // already applied
    setState({ pendingJob: null });
    adoptServerReminders(r); // the coach may have changed reminders on the server
    if (r.store) setState({ shoppingStore: r.store });
    if (r.planEdits?.length) setState((cur) => applyPlanEdits(cur, r.planEdits!));
    if (r.status === 'error') {
      pushChanges(r.changes);
      throw new CoachError(r.error ?? t('coach.error'));
    }
    const result = { text: r.text, stopReason: r.stopReason };
    if (job.kind === 'reply') {
      const reply = replyFromResult(result);
      if (reply) push({ role: 'assistant', content: reply, at: now() });
      pushChanges(r.changes);
    } else {
      savePlanEvent(planFromResult(result));
    }
  } catch (e) {
    if (e instanceof ServerError && e.status === 404) setState({ pendingJob: null });
    setUI({ error: (e as Error).message });
  } finally {
    resuming = false;
    setUI({ busy: 'idle', streaming: '', buildChars: 0 });
  }
}

async function startJob(kind: 'reply' | 'build') {
  const s = getState();
  const params = kind === 'reply' ? chatParams(s, s.chat) : planParams(s, s.chat);
  const id = newJobId();
  setUI({ busy: kind, streaming: '', buildChars: 0, error: '' });
  try {
    await submitJob(id, kind, params);
  } catch (e) {
    setUI({ busy: 'idle', error: (e as Error).message });
    return;
  }
  setState({ pendingJob: { id, kind, startedAt: now() } });
  setUI({ busy: 'idle' });
  await resumePendingJob();
}

async function send(text: string) {
  if (!text.trim() || ui.busy !== 'idle' || getState().pendingJob) return;
  push({ role: 'user', content: text.trim(), at: now() });
  if (serverReady()) return startJob('reply');
  setUI({ busy: 'reply', streaming: '', error: '' });
  try {
    const reply = await coachReply(getState(), getState().chat, (full) => setUI({ streaming: full }));
    if (reply.text) push({ role: 'assistant', content: reply.text, at: now() });
    pushChanges(reply.changes);
  } catch (e) {
    setUI({ error: (e as Error).message });
  } finally {
    setUI({ busy: 'idle', streaming: '' });
  }
}

/** Ask the coach to rework only the meal plan so ingredients use whole store packs. */
export async function fitMealsToStorePacks() {
  if (ui.busy !== 'idle' || getState().pendingJob) return;
  push({
    role: 'user',
    content: t('coach.waitroseMessage'),
    at: now(),
  });
  await build();
}

async function build() {
  if (ui.busy !== 'idle' || getState().pendingJob) return;
  if (serverReady()) return startJob('build');
  setUI({ busy: 'build', buildChars: 0, error: '' });
  try {
    savePlanEvent(await buildPlan(getState(), getState().chat, (n) => setUI({ buildChars: n })));
  } catch (e) {
    setUI({ error: (e as Error).message });
  } finally {
    setUI({ busy: 'idle', buildChars: 0 });
  }
}

// ---- tiny markdown: **bold**, bullet lists, paragraphs ----------------------
function inline(t: string): ReactNode[] {
  return t.split(/(\*\*[^*]+\*\*)/g).map((part, i) =>
    part.startsWith('**') && part.endsWith('**') ? <strong key={i}>{part.slice(2, -2)}</strong> : <Fragment key={i}>{part}</Fragment>,
  );
}
function Markdown({ text }: { text: string }) {
  const blocks: ReactNode[] = [];
  let list: string[] = [];
  const flush = () => {
    if (list.length) blocks.push(<ul key={blocks.length}>{list.map((l, i) => <li key={i}>{inline(l)}</li>)}</ul>);
    list = [];
  };
  for (const raw of text.split('\n')) {
    const line = raw.trim();
    const m = line.match(/^(?:[-*•]|\d+[.)])\s+(.*)$/);
    if (m) list.push(m[1]);
    else {
      flush();
      if (line) blocks.push(<p key={blocks.length}>{inline(line.replace(/^#+\s*/, ''))}</p>);
    }
  }
  flush();
  return <>{blocks}</>;
}

export function Coach({ go }: { go: (t: Tab) => void }) {
  const s = useAppState();
  const u = useUI();
  const [draft, setDraft] = useState('');
  const listRef = useRef<HTMLDivElement>(null);
  const listH = useRef(0);
  const stick = useRef(true); // l'utente è in fondo alla chat: i nuovi messaggi e la tastiera non lo spostano
  const dueIn = daysBetween(isoDate(), s.nextCheckIn);

  useEffect(() => {
    void resumePendingJob();
  }, []);

  // Scorre solo la lista dei messaggi (mai scrollIntoView: sposterebbe anche il documento e l'intestazione).
  const toBottom = () => {
    const el = listRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  };
  useEffect(() => {
    const last = s.chat.at(-1);
    if (last?.role === 'user') stick.current = true;
    if (stick.current) toBottom();
  }, [s.chat, u.streaming, u.busy, u.error]);
  useEffect(() => {
    // tastiera che si apre/chiude = la lista cambia altezza: l'ultimo messaggio resta visibile
    const el = listRef.current;
    if (!el || typeof ResizeObserver === 'undefined') return;
    const ro = new ResizeObserver(() => {
      listH.current = el.clientHeight;
      if (stick.current) toBottom();
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, [s.apiKey]);

  const startCheckIn = () =>
    send(
      s.isDefaultPlan ? t('coach.firstMessage') : t('coach.reviewMessage', { summary: logSummary(s) }),
    );

  const userTurns = s.chat.filter((m) => m.role === 'user' && !m.event).length;

  if (!s.apiKey) {
    return (
      <div className="view">
        <header className="page-head">
          <h1>{t('coach.title')}</h1>
        </header>
        <div className="card">
          <h3>{t('coach.inactiveTitle')}</h3>
          <p>{t('coach.inactiveText')}</p>
          <p className="muted small">{t('coach.inactiveHint')}</p>
          <button type="button" className="btn primary" onClick={() => go('settings')}>
            {t('coach.openSettings')}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="view coach">
      <header className="page-head row between">
        <div>
          <p className="muted">{s.isDefaultPlan ? t('coach.onboarding') : dueIn <= 0 ? t('coach.reviewDue') : t('coach.reviewIn', { n: dueIn })}</p>
          <h1>{t('coach.title')}</h1>
        </div>
        <div className="row gap">
        {s.chat.length > 0 && (
          <button
            type="button"
            className="btn ghost small"
            onClick={() => {
              if (confirm(t('coach.clearConfirm'))) setState({ chat: [] });
            }}
          >
            {t('coach.clear')}
          </button>
        )}
        </div>
      </header>

      <div
        className="chat"
        ref={listRef}
        onScroll={(e) => {
          const el = e.currentTarget;
          if (el.clientHeight !== listH.current) return; // scroll causato dal ridimensionamento, non dal dito
          stick.current = el.scrollHeight - el.scrollTop - el.clientHeight < 48;
        }}
      >
        {s.chat.length === 0 && (
          <div className="bubble assistant">
            <p>
              {t('coach.hello')} {s.isDefaultPlan ? t('coach.helloNew') : t('coach.helloBack')}
            </p>
          </div>
        )}
        {s.chat.map((m, i) => (
          <div key={i} className={`bubble ${m.role} ${m.event ? 'event' : ''}`}>
            <Markdown text={m.content} />
          </div>
        ))}
        {u.busy === 'reply' && (
          <div className="bubble assistant">{u.streaming ? <Markdown text={u.streaming} /> : <span className="typing">●●●</span>}</div>
        )}
        {u.busy === 'build' && (
          <div className="bubble assistant event">
            <p>
              {t('coach.building', { what: u.buildChars > 0 ? t('coach.buildingChars', { n: Math.round(u.buildChars / 1000) }) : t('coach.buildingThinking') })}
            </p>
            <p className="muted small">
              {t('coach.buildingTime')}{' '}
              {serverReady() ? t('coach.buildingLock') : t('coach.buildingKeepOpen')}
            </p>
          </div>
        )}
        {u.error && <div className="error">⚠️ {u.error}</div>}
      </div>

      <div className="chat-actions">
        {s.chat.length === 0 || (dueIn <= 0 && userTurns === 0) ? (
          <button type="button" className="btn primary" disabled={u.busy !== 'idle' || !!s.pendingJob} onClick={startCheckIn}>
            {s.isDefaultPlan ? t('coach.startOnboarding') : t('coach.startReview')}
          </button>
        ) : null}
        {userTurns >= 2 && (
          <button type="button" className="btn accent" disabled={u.busy !== 'idle' || !!s.pendingJob} onClick={build}>
            {t('coach.buildPlan')}
          </button>
        )}
      </div>

      <form
        className="composer"
        onSubmit={(e) => {
          e.preventDefault();
          void send(draft);
          setDraft('');
        }}
      >
        <textarea
          rows={1}
          placeholder={t('coach.placeholder')}
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && !e.shiftKey && !('ontouchstart' in window)) {
              e.preventDefault();
              void send(draft);
              setDraft('');
            }
          }}
        />
        <button type="submit" className="btn primary" aria-label={t('coach.send')} disabled={!draft.trim() || u.busy !== 'idle' || !!s.pendingJob}>
          ↑
        </button>
      </form>
    </div>
  );
}
