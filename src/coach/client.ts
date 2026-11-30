import Anthropic from '@anthropic-ai/sdk';
import { zodOutputFormat } from '@anthropic-ai/sdk/helpers/zod';
import type { BetaMessageParam, BetaMessage } from '@anthropic-ai/sdk/resources/beta/messages/messages';
import { PlanSchema, normalizePlan, validatePlan, type Plan } from '../planSchema';
import type { AppState, ChatMessage } from '../store';
import { BUILD_PLAN_INSTRUCTIONS, COACH_SYSTEM, coachContext } from './prompts';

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

/** Stream a coach reply. Calls onText with the accumulated text. */
export async function coachReply(
  state: AppState,
  chat: ChatMessage[],
  onText: (full: string) => void,
  signal?: AbortSignal,
): Promise<string> {
  if (!state.apiKey) throw new CoachError('Add your Anthropic API key in Settings to talk to the coach.');
  try {
    const stream = client(state.apiKey).beta.messages.stream(
      {
        model: MODEL,
        max_tokens: 8000,
        betas: [FALLBACK_BETA],
        fallbacks: 'default',
        output_config: { effort: 'medium' },
        system: system(state),
        messages: toApiMessages(chat),
      },
      { signal },
    );
    let full = '';
    stream.on('text', (delta) => {
      full += delta;
      onText(full);
    });
    const final = await stream.finalMessage();
    if (final.stop_reason === 'refusal') {
      throw new CoachError("The coach couldn't answer that one. Try rephrasing.");
    }
    return textOf(final) || full;
  } catch (e) {
    if (signal?.aborted) return '';
    throw friendlyError(e);
  }
}

/** Generate a complete new plan from the conversation. onProgress gets streamed char count. */
export async function buildPlan(
  state: AppState,
  chat: ChatMessage[],
  onProgress: (chars: number) => void,
  signal?: AbortSignal,
): Promise<Plan> {
  if (!state.apiKey) throw new CoachError('Add your Anthropic API key in Settings first.');
  const messages = toApiMessages(chat);
  const instruction = { role: 'user' as const, content: BUILD_PLAN_INSTRUCTIONS };
  if (messages.length && messages[messages.length - 1].role === 'user') {
    const last = messages[messages.length - 1];
    last.content = `${last.content as string}\n\n${BUILD_PLAN_INSTRUCTIONS}`;
  } else {
    messages.push(instruction);
  }

  let final: BetaMessage;
  try {
    const stream = client(state.apiKey).beta.messages.stream(
      {
        model: MODEL,
        max_tokens: 64000,
        betas: [FALLBACK_BETA],
        fallbacks: 'default',
        output_config: { effort: 'medium', format: zodOutputFormat(PlanSchema) },
        system: system(state),
        messages,
      },
      { signal },
    );
    let chars = 0;
    stream.on('text', (delta) => {
      chars += delta.length;
      onProgress(chars);
    });
    final = await stream.finalMessage();
  } catch (e) {
    throw friendlyError(e);
  }

  if (final.stop_reason === 'refusal') throw new CoachError('The coach declined to build this plan. Try adjusting the request.');
  if (final.stop_reason === 'max_tokens') throw new CoachError('The plan was too long and got cut off. Try again.');

  let parsed: Plan;
  try {
    parsed = PlanSchema.parse(JSON.parse(textOf(final)));
  } catch {
    throw new CoachError('The coach returned a plan in an unexpected format. Please try again.');
  }
  const plan = normalizePlan(parsed);
  const problems = validatePlan(plan);
  if (problems.length) throw new CoachError(`Plan check failed: ${problems.join('; ')}`);
  return plan;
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
