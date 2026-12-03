import Anthropic from '@anthropic-ai/sdk';
import { zodOutputFormat } from '@anthropic-ai/sdk/helpers/zod';
import type { BetaMessageParam, BetaMessage, BetaToolUnion } from '@anthropic-ai/sdk/resources/beta/messages/messages';
import { COACH_TOOLS, applyToolCall, type ToolState } from '../../worker/src/reminderTools';
import { getState, setState } from '../store';
import { applyPlanEdits } from '../planEdits';
import { PlanSchema, normalizePlan, validatePlan, type Plan } from '../planSchema';
import type { AppState, ChatMessage } from '../store';
import { COACH_SYSTEM, buildPlanInstructions, coachContext } from './prompts';

export const MODEL = 'claude-opus-5-5';
const FALLBACK_BETA = 'server-side-fallback-2026-07-01' as const;
const MAX_HISTORY = 40;

function client(apiKey: string) {
  // The key belongs to the user and is stored only on their own device.
  return new Anthropic({ apiKey, dangerouslyAllowBrowser: true, maxRetries: 2 });
}

function toApiMessages(chat: ChatMessage[]): BetaMessageParam[] {
  const msgs = chat.filter((m) => !m.event).slice(-MAX_HISTORY);
  // API requires the first message to be from the user, and roles to alternate.
  while (msgs.length && msgs[0].role !== 'user') msgs.shift();
  const out: BetaMessageParam[] = [];
  for (const m of msgs) {
    const last = out[out.length - 1];
    if (last && last.role === m.role) last.content = `${last.content as string}\n\n${m.content}`;
    else out.push({ role: m.role, content: m.content });
  }
  return out;
}

function system(state: AppState) {
  return [
    { type: 'text' as const, text: COACH_SYSTEM, cache_control: { type: 'ephemeral' as const } },
    { type: 'text' as const, text: coachContext(state) },
  ];
}

function textOf(msg: BetaMessage): string {
  return msg.content
    .filter((b) => b.type === 'text')
    .map((b) => (b as { text: string }).text)
    .join('');
}

export class CoachError extends Error {}

function friendlyError(e: unknown): CoachError {
  if (e instanceof Anthropic.AuthenticationError) return new CoachError('Your API key was rejected. Check it in Settings.');
  if (e instanceof Anthropic.PermissionDeniedError) return new CoachError('This API key is not allowed to use the model. Check your Anthropic Console.');
  if (e instanceof Anthropic.RateLimitError) return new CoachError('Rate limited or out of credits. Wait a minute or check billing in the Anthropic Console.');
  if (e instanceof Anthropic.APIConnectionError) return new CoachError('No connection to the coach. Are you online?');
  if (e instanceof Anthropic.APIError) return new CoachError(`Coach error (${e.status ?? '?'}): ${e.message}`);
  if (e instanceof CoachError) return e;
  return new CoachError(e instanceof Error ? e.message : String(e));
}

export interface CoachResult {
  text: string;
  stopReason: string | null;
  /** Human-readable lines for reminder/notification changes the coach made */
  changes?: string[];
}

/** Request params for a normal coach reply (sent as-is to the API or to the server). */
export function chatParams(state: AppState, chat: ChatMessage[]) {
  return {
    model: MODEL,
    max_tokens: 8000,
    betas: [FALLBACK_BETA],
    fallbacks: 'default' as const,
    output_config: { effort: 'medium' as const },
    system: system(state),
    tools: COACH_TOOLS as unknown as BetaToolUnion[],
    messages: toApiMessages(chat),
  };
}

/** Request params for generating a full plan as structured JSON. */
export function planParams(state: AppState, chat: ChatMessage[]) {
  const messages = toApiMessages(chat);
  if (messages.length && messages[messages.length - 1].role === 'user') {
    const last = messages[messages.length - 1];
    last.content = `${last.content as string}\n\n${buildPlanInstructions(state)}`;
  } else {
    messages.push({ role: 'user', content: buildPlanInstructions(state) });
  }
  return {
    model: MODEL,
    max_tokens: 64000,
    betas: [FALLBACK_BETA],
    fallbacks: 'default' as const,
    output_config: { effort: 'medium' as const, format: zodOutputFormat(PlanSchema) },
    system: system(state),
    messages,
  };
}

/**
 * Run a request directly from the phone (used when no server is paired).
 * Handles the reminder tools locally, against the store.
 */
async function runDirect(
  apiKey: string,
  params: ReturnType<typeof chatParams> | ReturnType<typeof planParams>,
  onText: (full: string) => void,
  signal?: AbortSignal,
): Promise<CoachResult> {
  if (!apiKey) throw new CoachError('Add your Anthropic API key in Settings to talk to the coach.');
  const messages: BetaMessageParam[] = [...params.messages];
  const texts: string[] = [];
  const changes: string[] = [];
  try {
    for (let round = 0; ; round++) {
      const stream = client(apiKey).beta.messages.stream({ ...params, messages }, { signal });
      let partial = '';
      stream.on('text', (delta) => {
        partial += delta;
        onText([...texts, partial].filter(Boolean).join('\n\n'));
      });
      const final = await stream.finalMessage();
      const text = textOf(final);
      if (text) texts.push(text);
      const toolUses = final.content.filter((b) => b.type === 'tool_use') as { id: string; name: string; input: unknown }[];
      if (final.stop_reason !== 'tool_use' || !toolUses.length || round >= 5) {
        return { text: texts.join('\n\n'), stopReason: final.stop_reason, changes };
      }
      let st: ToolState = { reminders: getState().reminders, prefs: getState().notifPrefs, store: getState().shoppingStore };
      const results = toolUses.map((tu) => {
        const o = applyToolCall(st, tu.name, tu.input);
        st = o.state;
        if (o.summary) changes.push(o.summary);
        return { type: 'tool_result' as const, tool_use_id: tu.id, content: o.result, is_error: o.isError };
      });
      setState({ reminders: st.reminders, notifPrefs: st.prefs, remindersUpdatedAt: Date.now(), shoppingStore: st.store ?? 'generic' });
      if (st.planEdits?.length) {
        setState((cur) => applyPlanEdits(cur, st.planEdits!));
        st = { ...st, planEdits: [] };
      }
      messages.push({ role: 'assistant', content: final.content } as unknown as BetaMessageParam);
      messages.push({ role: 'user', content: results });
    }
  } catch (e) {
    if (signal?.aborted) return { text: '', stopReason: 'aborted', changes };
    throw friendlyError(e);
  }
}

export function replyFromResult(r: CoachResult): string {
  if (r.stopReason === 'refusal') throw new CoachError("The coach couldn't answer that one. Try rephrasing.");
  return r.text;
}

export function planFromResult(r: CoachResult): Plan {
  if (r.stopReason === 'refusal') throw new CoachError('The coach declined to build this plan. Try adjusting the request.');
  if (r.stopReason === 'max_tokens') throw new CoachError('The plan was too long and got cut off. Try again.');
  let parsed: Plan;
  try {
    parsed = PlanSchema.parse(JSON.parse(r.text));
  } catch {
    throw new CoachError('The coach returned a plan in an unexpected format. Please try again.');
  }
  const plan = normalizePlan(parsed);
  const problems = validatePlan(plan);
  if (problems.length) throw new CoachError(`Plan check failed: ${problems.join('; ')}`);
  return plan;
}

/** Direct-mode coach reply. */
export async function coachReply(state: AppState, chat: ChatMessage[], onText: (full: string) => void, signal?: AbortSignal) {
  const r = await runDirect(state.apiKey, chatParams(state, chat), onText, signal);
  return { text: replyFromResult(r), changes: r.changes ?? [] };
}

/** Direct-mode plan build. onProgress gets the streamed char count. */
export async function buildPlan(state: AppState, chat: ChatMessage[], onProgress: (chars: number) => void, signal?: AbortSignal) {
  return planFromResult(await runDirect(state.apiKey, planParams(state, chat), (t) => onProgress(t.length), signal));
}

/** Short human-readable diff between two plans. */
export function diffPlans(a: Plan, b: Plan): string[] {
  const out: string[] = [];
  const days = (p: Plan) => p.week.filter((d) => d.type !== 'rest').length;
  if (days(a) !== days(b)) out.push(`Training days ${days(a)} → ${days(b)}`);
  const n = (x: number, y: number, label: string, unit = '') => {
    if (x !== y) out.push(`${label} ${x}${unit} → ${y}${unit}`);
  };
  n(a.nutrition.calories, b.nutrition.calories, 'Calories', ' kcal');
  n(a.nutrition.proteinG, b.nutrition.proteinG, 'Protein', ' g');
  b.week.forEach((d, i) => {
    const o = a.week[i];
    if (!o || o.title !== d.title) out.push(`${d.weekday}: ${d.title}`);
  });
  return out;
}
