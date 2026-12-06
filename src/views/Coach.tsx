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
import { nutritionTags } from '../nutrition/profile';
import { planWarnings, type Plan } from '../planSchema';
import { profileNutrition, targetDeviationWarnings } from '../nutrition/profile';
import { applyPlanEdits } from '../planEdits';
import { logSummary } from '../coach/prompts';
import { daysBetween, isoDate } from '../dates';
import { getState, savePlan, setState, useAppState, type ChatMessage } from '../store';
import type { Tab } from '../App';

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
  const { targets } = profileNutrition(getState().body, getState().health);
  const warnings = [...(targets ? targetDeviationWarnings(plan.nutrition, targets) : []), ...planWarnings(plan, { health: getState().health })];
  const checks = warnings.length ? `\n\n⚠️ Automatic nutrition checks – ask the coach to fix these:\n${warnings.slice(0, 10).map((w) => `- ${w}`).join('\n')}` : '';
  push({
    role: 'assistant',
    event: true,
    at: now(),
    content: `✅ **New plan saved: ${plan.title}**\n${plan.coachNotes}\n${changes.slice(0, 8).map((c) => `- ${c}`).join('\n')}\nNext check-in in ${plan.checkInDays} days. Your shopping list has been updated.${checks}`,
  });
}

/**
 * Wait for the job stored in `pendingJob` (if any) and apply its result.
 * Safe to call repeatedly: only one waiter runs at a time, and the result is
 * applied only once.
 */
function pushChanges(changes: string[] | undefined) {
  if (!changes?.length) return;
  const hint = getState().pushEnabled ? '' : '\nAttiva le notifiche in ⚙️ → Notifiche per riceverli su questo iPhone.';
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
      throw new CoachError(r.error ?? 'Coach error');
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
    await submitJob(id, kind, params, kind === 'build' ? nutritionTags(s.body, s.health) : []);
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
    content:
      'I shop at Waitrose. Please adjust my 4-day meal plan so every ingredient uses whole Waitrose packs, with no small leftovers. Keep my training, mobility, goals and calorie/macro targets the same.',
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
  const endRef = useRef<HTMLDivElement>(null);
  const dueIn = daysBetween(isoDate(), s.nextCheckIn);

  useEffect(() => {
    void resumePendingJob();
  }, []);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [s.chat.length, u.streaming, u.busy]);

  const startCheckIn = () =>
    send(
      s.isDefaultPlan
        ? "Hi Coach! I'm new here. Let's set up my goals and build my training, yoga/mobility and nutrition plan."
        : `Hi Coach, time for my check-in.\n\n${logSummary(s)}`,
    );

  const userTurns = s.chat.filter((m) => m.role === 'user' && !m.event).length;

  if (!s.apiKey) {
    return (
      <div className="view">
        <header className="page-head">
          <h1>Coach</h1>
        </header>
        <div className="card">
          <h3>🔑 Connect your coach</h3>
          <p>
            Your coach runs on Claude. To chat, add your own Anthropic API key – it’s stored only on this phone and
            used only to talk to Anthropic.
          </p>
          <ol>
            <li>Go to console.anthropic.com → sign in → Billing (add a few dollars of credit).</li>
            <li>API Keys → Create key → copy it.</li>
            <li>Paste it in Settings here.</li>
          </ol>
          <p className="muted small">A typical check-in costs a few cents. Until then you can use the starter plan.</p>
          <button type="button" className="btn primary" onClick={() => go('settings')}>
            Open Settings
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="view coach">
      <header className="page-head row between">
        <div>
          <p className="muted">{s.isDefaultPlan ? 'Onboarding' : dueIn <= 0 ? 'Check-in due' : `Next check-in in ${dueIn}d`}</p>
          <h1>Coach</h1>
        </div>
        <div className="row gap">
        <button type="button" className="btn ghost small" onClick={() => go('library')}>
          📚 Biblioteca
        </button>
        {s.chat.length > 0 && (
          <button
            type="button"
            className="btn ghost small"
            onClick={() => {
              if (confirm('Clear the chat history? (Your plan and profile are kept.)')) setState({ chat: [] });
            }}
          >
            Clear
          </button>
        )}
        </div>
      </header>

      <div className="chat">
        {s.chat.length === 0 && (
          <div className="bubble assistant">
            <p>
              Hey! I’m your coach. {s.isDefaultPlan ? 'Let’s get to know each other so I can build your plan – training, yoga & mobility, and food.' : 'Ready for a check-in, or got a question?'}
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
              🛠️ Building your plan… {u.buildChars > 0 ? `${Math.round(u.buildChars / 1000)}k characters written` : 'thinking it through'}
            </p>
            <p className="muted small">
              This takes 1–3 minutes.{' '}
              {serverReady() ? 'You can lock your phone – you’ll get a notification when it’s ready.' : 'Keep the app open.'}
            </p>
          </div>
        )}
        {u.error && <div className="error">⚠️ {u.error}</div>}
        <div ref={endRef} />
      </div>

      <div className="chat-actions">
        {s.chat.length === 0 || (dueIn <= 0 && userTurns === 0) ? (
          <button type="button" className="btn primary" disabled={u.busy !== 'idle' || !!s.pendingJob} onClick={startCheckIn}>
            {s.isDefaultPlan ? 'Start onboarding' : 'Start check-in'}
          </button>
        ) : null}
        {userTurns >= 2 && (
          <button type="button" className="btn accent" disabled={u.busy !== 'idle' || !!s.pendingJob} onClick={build}>
            🛠️ Build my plan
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
          placeholder="Message your coach…"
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
        <button type="submit" className="btn primary" disabled={!draft.trim() || u.busy !== 'idle' || !!s.pendingJob}>
          ↑
        </button>
      </form>
    </div>
  );
}
