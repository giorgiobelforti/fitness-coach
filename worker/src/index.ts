import { DurableObject } from 'cloudflare:workers';
import { getTransfer, putTransfer } from './transfer';
import { serveApp, type AppFiles } from './appHost';
import { access } from './auth';
// La build dell'app (npm run build:cf, lanciata da wrangler prima di ogni deploy: vedi [build] in wrangler.toml).
// @ts-ignore: il file esiste solo dopo la build, non nei test e nel typecheck
import appFilesJson from '../../dist-cf/app-files.json';
const APP_FILES = appFilesJson as unknown as AppFiles;
import Anthropic from '@anthropic-ai/sdk';
import type { BetaMessageParam } from '@anthropic-ai/sdk/resources/beta/messages/messages';
import { buildPushPayload, type PushSubscription } from '@block65/webcrypto-web-push';
import {
  defaultSettings,
  dueNotifications,
  localParts,
  markAcked,
  markSent,
  markSnoozed,
  pruneState,
  type ScheduleState,
  type ServerSettings,
} from './schedule';
import { COACH_TOOLS, applyToolCall, clientWins, type PlanEdit, type ToolState } from './reminderTools';
import { Library } from './libraryStore';
import { normalizeJob } from './transcripts';
import { AREAS, SEARCH_LIBRARY_TOOL, libraryPromptNote, type Area } from './library';
import { DEFAULT_CAPS, generateOnboardingPlan, type MessagesClient, type SpendState } from './onboarding';
import { MONTHLY_CAP_USD, SpendLedger, anthropicCost, anthropicWorstCase, geminiCost } from './spend';

export interface Env {
  COACH: DurableObjectNamespace<CoachDO>;
  APP_TOKEN: string;
  ADMIN_TOKEN?: string;
  /** Optional: read/write access to the transcription routes only (/library/transcri*). */
  EXPORT_TOKEN?: string;
  VAPID_PUBLIC_KEY: string;
  VAPID_PRIVATE_KEY: string;
  VAPID_SUBJECT: string;
  ALLOWED_ORIGINS: string;
  /** Optional, for local testing against a mock API */
  ANTHROPIC_BASE_URL?: string;
  /** Optional: library keys can also be set from the app (stored in the Durable Object). */
  GEMINI_API_KEY?: string;
  YOUTUBE_API_KEY?: string;
  APIFY_TOKEN?: string;
  GEMINI_MODEL?: string;
  /** Optional, for local testing against mocks */
  GEMINI_BASE_URL?: string;
  YOUTUBE_BASE_URL?: string;
  APIFY_BASE_URL?: string;
  /** D1 privato: copie di revisione dei video generati con l'atleta inventato (vedi libraryStore.saveReview). */
  REVIEW?: D1Database;
  /** Facoltativi: tetti di spesa del piano del primo avvio (dollari) */
  ONBOARDING_DAILY_USD?: string;
  ONBOARDING_MONTHLY_USD?: string;
  /** Facoltativo: tetto mensile di TUTTE le chiamate AI a pagamento (dollari, predefinito 25) */
  AI_MONTHLY_USD?: string;
}

interface Job {
  id: string;
  kind: 'reply' | 'build';
  status: 'queued' | 'running' | 'done' | 'error';
  params: Record<string, unknown>;
  text: string;
  stopReason?: string | null;
  error?: string;
  createdAt: number;
  finishedAt?: number;
  lastPolled: number;
  /** set when the coach changed reminders/notification settings during this job */
  changes?: string[];
  reminders?: ServerSettings['reminders'];
  prefs?: ServerSettings['prefs'];
  remindersUpdatedAt?: number;
  store?: 'waitrose' | 'generic';
  /** training-plan edits for the app to apply */
  planEdits?: PlanEdit[];
}

const MAX_TOOL_ROUNDS = 5;
const TOOL_NAMES = new Set<string>(COACH_TOOLS.map((t) => t.name));

const JOB_TTL_MS = 2 * 24 * 3600 * 1000;
const POLL_FRESH_MS = 10_000;

const json = (data: unknown, status = 200) =>
  new Response(JSON.stringify(data), { status, headers: { 'content-type': 'application/json' } });

export class CoachDO extends DurableObject<Env> {
  private partial = new Map<string, string>();
  private _lib?: Library;
  private _ledger?: SpendLedger;

  /** Registro unico della spesa AI del mese (spend.ts). */
  private get ledger(): SpendLedger {
    this._ledger ??= new SpendLedger(this.ctx.storage.sql, Number(this.env.AI_MONTHLY_USD) > 0 ? Number(this.env.AI_MONTHLY_USD) : MONTHLY_CAP_USD);
    return this._ledger;
  }

  /** Una volta sola: porta nel registro la spesa del mese già registrata altrove prima che esistesse (video, piani, trascrizioni). */
  private async seedSpend() {
    if (await this.ctx.storage.get('spend:seeded')) return;
    const now = Date.now();
    const month = new Date(now).toISOString().slice(0, 7);
    const monthStart = Date.parse(`${month}-01T00:00:00Z`);
    const sum = (q: string, ...p: unknown[]) => {
      try {
        return this.ctx.storage.sql.exec(q, ...p).toArray()[0] ?? {};
      } catch {
        return {}; // tabella non ancora creata
      }
    };
    const video = Number(sum('SELECT COALESCE(SUM(cost), 0) AS c FROM video_jobs WHERE updated_at >= ?', monthStart).c ?? 0);
    const tr = sum('SELECT COALESCE(SUM(tokens_in), 0) AS i, COALESCE(SUM(tokens_out), 0) AS o FROM tr_items');
    const gemini = geminiCost({ promptTokenCount: Number(tr.i ?? 0), candidatesTokenCount: Number(tr.o ?? 0) });
    const onb = await this.ctx.storage.get<SpendState>('onboarding:spend');
    const onboarding = onb?.month === month ? onb.monthUsd : 0;
    this.ledger.add('video', video);
    this.ledger.add('gemini', gemini);
    this.ledger.add('onboarding', onboarding);
    await this.ctx.storage.put('spend:seeded', now);
    console.log(`spesa AI: registro avviato con video ${video.toFixed(2)} $, Gemini ${gemini.toFixed(2)} $, piani ${onboarding.toFixed(2)} $`);
  }

  private get lib(): Library {
    this._lib ??= new Library(this.ctx.storage, {
      geminiKey: this.env.GEMINI_API_KEY,
      youtubeKey: this.env.YOUTUBE_API_KEY,
      apifyToken: this.env.APIFY_TOKEN,
      geminiModel: this.env.GEMINI_MODEL,
      geminiBase: this.env.GEMINI_BASE_URL,
      youtubeBase: this.env.YOUTUBE_BASE_URL,
      apifyBase: this.env.APIFY_BASE_URL,
    });
    this._lib.reviewDb = this.env.REVIEW;
    this._lib.spend = this.ledger;
    return this._lib;
  }

  /** Called every minute by the cron trigger. */
  async libraryTick(): Promise<string[]> {
    try {
      await this.seedSpend();
      const tr = await this.lib.transcribeTick().catch((e) => [`trascrizioni: ${String(e)}`]);
      if (tr.length) console.log('transcripts:', tr.join(' | '));
      const log = await this.lib.tick();
      if (log.length && !(log.length === 1 && log[0] === 'busy')) console.log('library:', log.join(' | '));
      return log;
    } catch (e) {
      console.log('library tick error', String(e));
      return [`error: ${String(e)}`];
    }
  }

  private async libraryRoute(path: string, req: Request, url: URL, body: Record<string, unknown> | null): Promise<Response | null> {
    const lib = this.lib;
    if (path === '/library' && req.method === 'GET') {
      const k = await lib.keys();
      return json({
        ok: true,
        stats: lib.stats(),
        sources: lib.sources(),
        items: lib.items(Number(url.searchParams.get('limit') ?? 60), url.searchParams.get('status') ?? undefined),
        config: await lib.config(),
        keys: { gemini: !!k.geminiKey, youtube: !!k.youtubeKey, apify: !!k.apifyToken, geminiModel: k.geminiModel },
      });
    }
    if (path === '/library/transcribe-creator' && req.method === 'POST') {
      try {
        const job = normalizeJob(body);
        return json({ ok: true, status: lib.transcribeCreator(job, { igLimit: Number(body?.igLimit) || undefined }) });
      } catch (e) {
        return json({ error: (e as Error).message }, 400);
      }
    }
    if (path === '/library/transcribe-status' && req.method === 'GET') {
      const k = await lib.keys();
      return json({
        ok: true,
        keys: { gemini: !!k.geminiKey, youtube: !!k.youtubeKey, apify: !!k.apifyToken, geminiModel: k.geminiModel },
        usage: await this.ctx.storage.get('tr:usage'),
        pausedUntil: await this.ctx.storage.get('tr:nextAt'),
        lock: await this.ctx.storage.get('tr:lock'),
        last: await this.ctx.storage.get('tr:last'),
        jobs: lib.transcribeStatus(url.searchParams.get('creator') ?? undefined),
      });
    }
    if (path === '/library/transcribe-retry' && req.method === 'POST') {
      return json({ ok: true, jobs: lib.transcribeRetry(String(body?.creator ?? ''), body?.all === true) });
    }
    if (path === '/library/transcripts' && req.method === 'GET') {
      const creator = url.searchParams.get('creator') ?? '';
      const items = lib.transcripts(creator, Number(url.searchParams.get('offset') ?? 0), Number(url.searchParams.get('limit') ?? 50));
      return json({ ok: true, creator, items });
    }
    if (path === '/library/keys' && req.method === 'PUT') {
      await lib.setKeys(body ?? {});
      return json({ ok: true });
    }
    if (path === '/library/config' && req.method === 'PUT') {
      await lib.setConfig(body ?? {});
      return json({ ok: true, config: await lib.config() });
    }
    if (path === '/library/sources' && req.method === 'POST') {
      try {
        return json({ ok: true, source: lib.upsertSource(body as never) });
      } catch (e) {
        return json({ error: (e as Error).message }, 400);
      }
    }
    if (path === '/library/sources/remove' && req.method === 'POST') {
      lib.removeSource(String(body?.id ?? ''));
      return json({ ok: true });
    }
    if (path === '/library/ingest' && req.method === 'POST') {
      const r = lib.ingest(String(body?.url ?? ''), typeof body?.note === 'string' ? body.note : undefined);
      if (r.ok && r.status === 'queued') this.ctx.waitUntil(this.libraryTick());
      return json(r, r.ok ? 200 : 400);
    }
    if (path === '/library/search' && req.method === 'GET') {
      const area = url.searchParams.get('area') as Area | null;
      return json({ ok: true, tips: lib.search(url.searchParams.get('q') ?? '', area && AREAS.includes(area) ? area : undefined, 20) });
    }
    if (path === '/library/sheet' && req.method === 'GET') {
      const names = url.searchParams.getAll('name').filter(Boolean).slice(0, 10);
      const sheet = lib.sheet(names);
      // nessuna scheda: il server cerca da solo i video di tecnica dei trainer (nome della libreria, se c'è)
      const research = sheet ? null : lib.requestResearch(names[1] || names[0] || '');
      if (research?.queued) this.ctx.waitUntil(this.libraryTick());
      return json({ ok: true, sheet, research: sheet ? null : lib.researchStatus(names[1] || names[0] || '') });
    }
    if (path === '/library/research' && req.method === 'POST') {
      const r = lib.requestResearch(String(body?.name ?? ''), Date.now(), body?.force === true);
      if (r.queued) this.ctx.waitUntil(this.libraryTick());
      return json({ ok: true, ...r, status: lib.researchStatus(String(body?.name ?? '')) });
    }
    if (path === '/library/sheets' && req.method === 'GET') {
      return json({ ok: true, sheets: lib.sheetList(), frames: lib.frameCounts(), videos: lib.videoKeys() });
    }
    if (path === '/library/photos' && req.method === 'GET') {
      return json({ ok: true, count: lib.photoCount() });
    }
    if (path === '/library/photos' && req.method === 'PUT') {
      try {
        lib.setPhoto(Number(body?.idx), String(body?.data ?? ''));
        return json({ ok: true, count: lib.photoCount() });
      } catch (e) {
        return json({ error: (e as Error).message }, 400);
      }
    }
    if (path === '/library/videojobs' && req.method === 'GET') {
      return json({ ok: true, jobs: lib.videoJobs() });
    }
    if (path === '/library/videojobs/frames' && req.method === 'GET') {
      return json({ ok: true, ...lib.videoJobFrames(url.searchParams.get('ex') ?? '') });
    }
    if (path === '/library/videojobs' && req.method === 'POST') {
      try {
        lib.startVideoJob(body?.spec as never);
        return json({ ok: true, jobs: lib.videoJobs() });
      } catch (e) {
        return json({ error: (e as Error).message }, 400);
      }
    }
    if (path === '/library/video') {
      const key = url.searchParams.get('key') ?? '';
      try {
        if (req.method === 'GET') {
          const v = lib.video(key);
          return v ? new Response(v, { headers: { 'content-type': 'video/mp4', 'cache-control': 'private, max-age=0' } }) : json({ error: 'not found' }, 404);
        }
        if (req.method === 'PUT') {
          lib.putVideoPart(key, Number(url.searchParams.get('part')), await req.arrayBuffer());
          return json({ ok: true });
        }
        if (req.method === 'DELETE') {
          lib.deleteVideo(key);
          return json({ ok: true });
        }
      } catch (e) {
        return json({ error: (e as Error).message }, 400);
      }
    }
    if (path === '/library/frames' && req.method === 'GET') {
      return json({ ok: true, frames: lib.frames(url.searchParams.get('key') ?? '') });
    }
    if (path === '/library/frames' && req.method === 'PUT') {
      try {
        lib.setFrame(String(body?.key ?? ''), Number(body?.idx), String(body?.label ?? ''), String(body?.data ?? ''));
        return json({ ok: true });
      } catch (e) {
        return json({ error: (e as Error).message }, 400);
      }
    }
    if (path === '/library/item' && req.method === 'GET') {
      return json({ ok: true, tips: lib.itemTips(url.searchParams.get('id') ?? '') });
    }
    if (path === '/library/retry' && req.method === 'POST') {
      lib.retry(String(body?.id ?? ''));
      return json({ ok: true });
    }
    if (path === '/library/delete' && req.method === 'POST') {
      lib.deleteItem(String(body?.id ?? ''));
      return json({ ok: true });
    }
    if (path === '/library/run' && req.method === 'POST') {
      return json({ ok: true, log: await this.libraryTick() });
    }
    return null;
  }

  private async settings(): Promise<ServerSettings> {
    const s = await this.ctx.storage.get<ServerSettings>('settings');
    return { ...defaultSettings(), ...s, prefs: { ...defaultSettings().prefs, ...s?.prefs } };
  }

  async fetch(req: Request): Promise<Response> {
    const url = new URL(req.url);
    const path = url.pathname;
    const body = req.method === 'GET' || path === '/library/video' ? null : ((await req.json().catch(() => ({}))) as Record<string, unknown>);
    await this.seedSpend();

    // Spesa AI del mese (Impostazioni › Avanzate)
    if (path === '/spend' && req.method === 'GET') return json({ ok: true, ...this.ledger.summary() });

    if (path.startsWith('/library')) {
      const r = await this.libraryRoute(path, req, url, body);
      if (r) return r;
    }

    // Trasloco dei dati del telefono dal vecchio indirizzo dell'app (vedi transfer.ts)
    if (path === '/transfer' && req.method === 'POST') {
      const r = putTransfer(this.ctx.storage.sql, body?.items);
      return 'code' in r ? json(r) : json(r, 400);
    }
    if (path === '/transfer' && req.method === 'GET') {
      const items = getTransfer(this.ctx.storage.sql, url.searchParams.get('code') ?? '');
      return items ? json({ items }) : json({ error: 'codice scaduto o non valido' }, 404);
    }

    // Piano del primo avvio (codice dell'app richiesto, tetti di spesa: vedi onboarding.ts e spend.ts)
    if (path === '/onboarding/plan' && req.method === 'POST') {
      const apiKey = await this.ctx.storage.get<string>('apiKey');
      const r = await generateOnboardingPlan(body, {
        apiKey,
        storage: this.ctx.storage,
        client: (key) => new Anthropic({ apiKey: key, baseURL: this.env.ANTHROPIC_BASE_URL || undefined, maxRetries: 1 }) as unknown as MessagesClient,
        ip: req.headers.get('cf-connecting-ip') ?? '',
        ledger: this.ledger,
        caps: {
          ...DEFAULT_CAPS,
          ...(Number(this.env.ONBOARDING_DAILY_USD) > 0 ? { dailyUsd: Number(this.env.ONBOARDING_DAILY_USD) } : {}),
          ...(Number(this.env.ONBOARDING_MONTHLY_USD) > 0 ? { monthlyUsd: Number(this.env.ONBOARDING_MONTHLY_USD) } : {}),
        },
      });
      return json(r.body, r.status);
    }

    if (path === '/settings' && req.method === 'PUT') {
      const { apiKey, reminders, prefs, remindersUpdatedAt, ...rest } = body as Partial<ServerSettings> & { apiKey?: string };
      if (typeof apiKey === 'string') await this.ctx.storage.put('apiKey', apiKey.trim());
      const current = await this.settings();
      const merged: ServerSettings = { ...current, ...rest };
      // Reminders/prefs: the newer edit wins (the coach may have changed them on the server).
      if ((reminders || prefs) && clientWins(remindersUpdatedAt, current.remindersUpdatedAt)) {
        if (reminders) merged.reminders = reminders;
        if (prefs) merged.prefs = { ...current.prefs, ...prefs };
        merged.remindersUpdatedAt = remindersUpdatedAt ?? current.remindersUpdatedAt;
      }
      await this.ctx.storage.put('settings', merged);
      return json({
        ok: true,
        reminders: merged.reminders,
        prefs: merged.prefs,
        remindersUpdatedAt: merged.remindersUpdatedAt ?? 0,
      });
    }

    if (path === '/status' && req.method === 'GET') {
      const s = await this.settings();
      const subs = (await this.ctx.storage.get<PushSubscription[]>('subs')) ?? [];
      const state = (await this.ctx.storage.get<ScheduleState>('state')) ?? {};
      const today = localParts(Date.now(), s.tz).date;
      return json({
        ok: true,
        hasApiKey: !!(await this.ctx.storage.get('apiKey')),
        subscriptions: subs.length,
        today,
        todayState: state[today] ?? { sent: {}, acked: {} },
      });
    }

    if (path === '/push/subscribe' && req.method === 'POST') {
      const sub = body?.subscription as PushSubscription;
      if (!sub?.endpoint || !sub.keys?.p256dh || !sub.keys.auth) return json({ error: 'invalid subscription' }, 400);
      const subs = ((await this.ctx.storage.get<PushSubscription[]>('subs')) ?? []).filter((x) => x.endpoint !== sub.endpoint);
      subs.push({ endpoint: sub.endpoint, expirationTime: sub.expirationTime ?? null, keys: sub.keys });
      await this.ctx.storage.put('subs', subs.slice(-5));
      return json({ ok: true });
    }

    if (path === '/push/unsubscribe' && req.method === 'POST') {
      const endpoint = body?.endpoint as string;
      const subs = ((await this.ctx.storage.get<PushSubscription[]>('subs')) ?? []).filter((x) => x.endpoint !== endpoint);
      await this.ctx.storage.put('subs', subs);
      return json({ ok: true });
    }

    if (path === '/test-push' && req.method === 'POST') {
      const sent = await this.push({ title: 'Coach 💪', body: 'Le notifiche funzionano!', url: './#today', tag: 'test' });
      return json({ ok: sent > 0, sent });
    }

    if ((path === '/ack' || path === '/snooze') && req.method === 'POST') {
      const id = String(body?.id ?? '');
      const s = await this.settings();
      const date = String(body?.date ?? localParts(Date.now(), s.tz).date);
      const state = (await this.ctx.storage.get<ScheduleState>('state')) ?? {};
      const next = path === '/ack' ? markAcked(state, date, id, Date.now()) : markSnoozed(state, date, id, Date.now());
      await this.ctx.storage.put('state', next);
      return json({ ok: true });
    }

    if (path === '/jobs' && req.method === 'POST') {
      const id = String(body?.id ?? '');
      const kind = body?.kind === 'build' ? 'build' : 'reply';
      if (!/^[\w-]{8,64}$/.test(id) || typeof body?.params !== 'object') return json({ error: 'invalid job' }, 400);
      const existing = await this.ctx.storage.get<Job>(`job:${id}`);
      if (!existing) {
        const job: Job = {
          id,
          kind,
          status: 'queued',
          params: body.params as Record<string, unknown>,
          text: '',
          createdAt: Date.now(),
          lastPolled: Date.now(),
        };
        await this.ctx.storage.put(`job:${id}`, job);
        await this.ctx.storage.setAlarm(Date.now());
      }
      return json({ ok: true, id });
    }

    const jobMatch = /^\/jobs\/([\w-]{8,64})$/.exec(path);
    if (jobMatch && req.method === 'GET') {
      const job = await this.ctx.storage.get<Job>(`job:${jobMatch[1]}`);
      if (!job) return json({ error: 'not found' }, 404);
      job.lastPolled = Date.now();
      await this.ctx.storage.put(`job:${job.id}`, job);
      return json({
        id: job.id,
        kind: job.kind,
        status: job.status,
        text: job.status === 'running' ? (this.partial.get(job.id) ?? '') : job.text,
        stopReason: job.stopReason ?? null,
        error: job.error ?? null,
        changes: job.changes ?? [],
        reminders: job.reminders ?? null,
        prefs: job.prefs ?? null,
        remindersUpdatedAt: job.remindersUpdatedAt ?? null,
        store: job.store ?? null,
        planEdits: job.planEdits ?? [],
      });
    }

    return json({ error: 'not found' }, 404);
  }

  /** Runs queued coach jobs. Alarms get a 15-minute wall-clock budget. */
  async alarm(): Promise<void> {
    const jobs = await this.ctx.storage.list<Job>({ prefix: 'job:' });
    for (const job of jobs.values()) {
      if (job.status === 'running' && Date.now() - job.createdAt > 20 * 60 * 1000) {
        job.status = 'error';
        job.error = 'Timed out';
        await this.ctx.storage.put(`job:${job.id}`, job);
      }
      if (job.status !== 'queued') continue;
      await this.runJob(job);
    }
  }

  /** Adds the library search tool and a short note to the coach request, when the library has content. */
  private withLibrary<P extends { system?: unknown; tools?: unknown[] }>(params: P): P {
    let stats: { tips: number; creators: string[] };
    try {
      stats = this.lib.stats();
    } catch {
      return params;
    }
    if (!stats.tips || !Array.isArray(params.tools) || params.tools.some((t) => (t as { name?: string }).name === SEARCH_LIBRARY_TOOL.name)) return params;
    const note = { type: 'text', text: libraryPromptNote(stats) };
    const system = typeof params.system === 'string' ? [{ type: 'text', text: params.system }, note] : Array.isArray(params.system) ? [...params.system, note] : [note];
    return { ...params, system, tools: [...params.tools, SEARCH_LIBRARY_TOOL] };
  }

  private async runJob(job: Job) {
    const apiKey = await this.ctx.storage.get<string>('apiKey');
    job.status = 'running';
    await this.ctx.storage.put(`job:${job.id}`, job);
    try {
      if (!apiKey) throw new Error('Nessuna API key Anthropic sul server. Aprila in Impostazioni e premi Salva.');
      const client = new Anthropic({ apiKey, baseURL: this.env.ANTHROPIC_BASE_URL || undefined, maxRetries: 3 });
      // The client builds the full request (model, system, messages, tools, output_config…).
      type Params = Parameters<typeof client.beta.messages.stream>[0];
      const params = this.withLibrary(job.params as unknown as Params);
      const messages: BetaMessageParam[] = [...(params.messages ?? [])];
      const texts: string[] = [];
      const changes: string[] = [];
      let toolState: ToolState | null = null;

      for (let round = 0; ; round++) {
        // spesa del mese: prenota il caso peggiore del giro, poi il costo reale dai token
        const model = String(params.model ?? '');
        const reservation = this.ledger.charge('coach', anthropicWorstCase(model, JSON.stringify({ ...params, messages }).length, Number(params.max_tokens) || 8000));
        const stream = client.beta.messages.stream({ ...params, messages });
        let partial = '';
        stream.on('text', (d) => {
          partial += d;
          this.partial.set(job.id, [...texts, partial].filter(Boolean).join('\n\n'));
        });
        let final: Awaited<ReturnType<typeof stream.finalMessage>>;
        try {
          final = await stream.finalMessage();
        } catch (e) {
          this.ledger.settle(reservation, 0);
          throw e;
        }
        this.ledger.settle(reservation, anthropicCost(model, final.usage));
        const text = final.content
          .filter((b) => b.type === 'text')
          .map((b) => (b as { text: string }).text)
          .join('');
        if (text) texts.push(text);
        job.stopReason = final.stop_reason;

        const toolUses = final.content.filter((b) => b.type === 'tool_use') as { id: string; name: string; input: unknown }[];
        if (final.stop_reason !== 'tool_use' || !toolUses.length || round >= MAX_TOOL_ROUNDS) break;

        // Run the coach's tool calls against the stored reminders/prefs.
        const s = await this.settings();
        toolState ??= { reminders: s.reminders, prefs: s.prefs, store: s.shoppingStore ?? 'generic' };
        const results = toolUses.map((tu) => {
          if (tu.name === SEARCH_LIBRARY_TOOL.name) {
            const inp = (tu.input ?? {}) as { query?: string; area?: Area };
            const content = this.lib.searchForCoach(String(inp.query ?? ''), inp.area && AREAS.includes(inp.area) ? inp.area : undefined);
            return { type: 'tool_result' as const, tool_use_id: tu.id, content, is_error: false };
          }
          if (!TOOL_NAMES.has(tu.name)) {
            return { type: 'tool_result' as const, tool_use_id: tu.id, content: `Error: unknown tool ${tu.name}`, is_error: true };
          }
          const o = applyToolCall(toolState!, tu.name, tu.input);
          toolState = o.state;
          if (o.summary) changes.push(o.summary);
          return { type: 'tool_result' as const, tool_use_id: tu.id, content: o.result, is_error: o.isError };
        });
        if (changes.length) {
          const now = Date.now();
          await this.ctx.storage.put('settings', {
            ...s,
            reminders: toolState.reminders,
            prefs: toolState.prefs,
            remindersUpdatedAt: now,
            shoppingStore: toolState.store,
          });
          job.store = toolState.store;
          if (toolState.planEdits?.length) job.planEdits = toolState.planEdits;
          job.reminders = toolState.reminders;
          job.prefs = toolState.prefs;
          job.remindersUpdatedAt = now;
          job.changes = [...changes];
        }
        // Echo the assistant turn back unchanged (thinking blocks included), then the results.
        messages.push({ role: 'assistant', content: final.content } as unknown as BetaMessageParam);
        messages.push({ role: 'user', content: results });
      }
      job.text = texts.join('\n\n');
      job.status = 'done';
    } catch (e) {
      job.status = 'error';
      job.error = friendlyError(e);
    }
    job.finishedAt = Date.now();
    const stored = await this.ctx.storage.get<Job>(`job:${job.id}`);
    job.lastPolled = stored?.lastPolled ?? job.lastPolled;
    await this.ctx.storage.put(`job:${job.id}`, job);
    this.partial.delete(job.id);

    const appOpen = Date.now() - job.lastPolled < POLL_FRESH_MS;
    const s = await this.settings();
    if (s.prefs.coachReply && !appOpen) {
      const title = job.kind === 'build' ? 'Il tuo nuovo piano è pronto 🛠️' : 'Il coach ha risposto 💬';
      const body =
        job.status === 'error'
          ? 'Qualcosa è andato storto, apri l’app per riprovare.'
          : job.kind === 'build'
            ? 'Apri l’app per vederlo.'
            : truncate(job.text.replace(/[*#]/g, ''), 140);
      await this.push({ title, body, url: './#coach', tag: 'coach' });
    }
  }

  /** Called every minute by the cron trigger. */
  async tick(): Promise<{ sent: number }> {
    const now = Date.now();
    const s = await this.settings();
    let state = (await this.ctx.storage.get<ScheduleState>('state')) ?? {};
    const due = dueNotifications(s, state, now);
    let sent = 0;
    for (const n of due) {
      const ok = await this.push({ title: n.title, body: n.body, url: n.url, tag: n.tag });
      if (ok > 0) sent++;
      // mark even if no device received it, so we don't hammer a dead subscription every minute
      state = markSent(state, n.date, n.id, now);
    }
    const keepFrom = localParts(now - 3 * 86_400_000, s.tz).date;
    state = pruneState(state, keepFrom);
    await this.ctx.storage.put('state', state);

    // clean up old jobs
    const jobs = await this.ctx.storage.list<Job>({ prefix: 'job:' });
    const old = [...jobs.values()].filter((j) => now - j.createdAt > JOB_TTL_MS).map((j) => `job:${j.id}`);
    if (old.length) await this.ctx.storage.delete(old);
    return { sent };
  }

  /** Sends to every subscription; returns how many accepted. Drops expired subscriptions. */
  private async push(msg: { title: string; body: string; url: string; tag: string }): Promise<number> {
    const subs = (await this.ctx.storage.get<PushSubscription[]>('subs')) ?? [];
    if (!subs.length || !this.env.VAPID_PRIVATE_KEY) return 0;
    const vapid = {
      subject: this.env.VAPID_SUBJECT,
      publicKey: this.env.VAPID_PUBLIC_KEY,
      privateKey: this.env.VAPID_PRIVATE_KEY,
    };
    let ok = 0;
    const keep: PushSubscription[] = [];
    for (const sub of subs) {
      try {
        const payload = await buildPushPayload({ data: msg, options: { ttl: 3600, urgency: 'high' } }, sub, vapid);
        const res = await fetch(sub.endpoint, payload);
        if (res.status === 404 || res.status === 410) continue; // gone
        if (res.ok) ok++;
        else console.log('push failed', res.status, await res.text().catch(() => ''));
      } catch (e) {
        console.log('push error', String(e));
      }
      keep.push(sub);
    }
    if (keep.length !== subs.length) await this.ctx.storage.put('subs', keep);
    return ok;
  }
}

function truncate(s: string, n: number) {
  const t = s.replace(/\s+/g, ' ').trim();
  return t.length > n ? `${t.slice(0, n - 1)}…` : t;
}

function friendlyError(e: unknown): string {
  if (e instanceof Anthropic.AuthenticationError) return 'La API key è stata rifiutata. Controllala in Impostazioni.';
  if (e instanceof Anthropic.PermissionDeniedError) return 'Questa API key non può usare il modello.';
  if (e instanceof Anthropic.RateLimitError) return 'Limite raggiunto o credito esaurito. Riprova tra poco o controlla il credito.';
  if (e instanceof Anthropic.APIConnectionError) return 'Il server non riesce a contattare Anthropic. Riprova.';
  if (e instanceof Anthropic.APIError) return `Errore del coach (${e.status ?? '?'}): ${e.message}`;
  return e instanceof Error ? e.message : String(e);
}

// ---- Worker entry ----------------------------------------------------------

function corsHeaders(req: Request, env: Env): Record<string, string> {
  const origin = req.headers.get('origin') ?? '';
  const allowed = env.ALLOWED_ORIGINS.split(',').map((s) => s.trim());
  const ok = allowed.includes(origin) || /^http:\/\/localhost(:\d+)?$/.test(origin);
  return ok
    ? {
        'access-control-allow-origin': origin,
        'access-control-allow-methods': 'GET,POST,PUT,DELETE,OPTIONS',
        'access-control-allow-headers': 'authorization,content-type',
        'access-control-max-age': '86400',
        vary: 'origin',
      }
    : {};
}


export default {
  async fetch(req: Request, env: Env): Promise<Response> {
    const cors = corsHeaders(req, env);
    if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: cors });
    const url = new URL(req.url);
    const app = serveApp(req, APP_FILES); // file dell'app (PWA) dal bundle del Worker
    let res: Response;
    if (app) {
      res = app;
    } else if (url.pathname === '/health') {
      res = json({ ok: true });
    } else if (access(url.pathname, req.method, req.headers.get('authorization'), env) === 'unauthorized') {
      // anche /onboarding/plan: spende con la chiave Anthropic, quindi serve il codice dell'app (vedi auth.ts)
      res = json({ error: 'unauthorized' }, 401);
    } else {
      res = await env.COACH.get(env.COACH.idFromName('main')).fetch(req);
    }
    const out = new Response(res.body, res);
    for (const [k, v] of Object.entries(cors)) out.headers.set(k, v);
    return out;
  },

  async scheduled(_ev: ScheduledController, env: Env, ctx: ExecutionContext) {
    const stub = env.COACH.get(env.COACH.idFromName('main'));
    ctx.waitUntil(stub.tick());
    ctx.waitUntil(stub.libraryTick());
  },
} satisfies ExportedHandler<Env>;
