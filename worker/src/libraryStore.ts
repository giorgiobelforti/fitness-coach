// Biblioteca: archivio SQLite nel Durable Object + elaborazione (YouTube via Gemini).
import {
  ANALYSIS_PROMPT,
  SHEET_PROMPT,
  channelIdFromHtml,
  chooseFlashModel,
  parseYoutubeSearch,
  pickResearch,
  APIFY_INSTAGRAM,
  APIFY_TIKTOK,
  apifyInput,
  apifySingleInput,
  bytesToBase64,
  geminiVideoRequest,
  parseApifyPosts,
  pickSocial,
  pickDemo,
  exerciseKey,
  formatSheetForCoach,
  formatTipsForCoach,
  parseSheet,
  sheetFromSingle,
  textRequest,
  type Analysis,
  type ExerciseSheet,
  type SheetSource,
  type Technique,
  geminiRequest,
  geminiText,
  isoDurationSec,
  parseAnalysis,
  parseContentUrl,
  parseYoutubeRss,
  pickVideos,
  searchTips,
  uploadsPlaylist,
  type Area,
  type Platform,
  type Source,
  type StoredTip,
  type Tip,
  type VideoInfo,
  titleMatch,
} from './library';
import { DEFAULT_SOURCES } from './creators';
import { POSES } from './poses';
import { GEMINI_WORST_CASE_USD, geminiCost, type SpendLedger } from './spend';
import {
  BUDGET_PER_JOB,
  COST,
  IMAGE_MODEL,
  VIDEO_MODEL,
  VIDEO_GEN_ENABLED,
  b64Mime,
  frameFeedback,
  frameBottomFirstPrompt,
  frameStandFromBottomPrompt,
  videoPromptAscent,
  videoPromptDescent,
  dataUrlToImg,
  findOutput,
  frameAPrompt,
  frameBPrompt,
  framesQcPrompt,
  getInteraction,
  imgContent,
  interact,
  interactionStatus,
  parseQc,
  qcPass,
  qcScore,
  summarize,
  videoPromptOmni,
  videoQcPrompt,
  type Img,
  type Job,
  type Qc,
  type Stage,
  type VideoSpec,
} from './videoGen';

/** Dati dello squat da src/exercises/nanoPrompts.ts (videoSpec), per la prova automatica. */
const SQUAT_SPEC: VideoSpec = {"id":"back-squat","name":"Barbell back squat","view":"45-degree front-side view, camera at hip height","gear":"Olympic barbell with one 20 kg plate on each side, resting on my upper back (high-bar, on the upper trapezius, not on the neck), inside a squat rack with safety bars at knee height behind me","phases":["Standing tall with the bar on my upper back, feet shoulder-width, toes turned out 15–30°, knees straight but not locked, chest up, hands gripping the bar just outside shoulders, elbows pointing down.","Quarter of the way down: hips moving back and down at the same time as the knees bend forward over the toes, torso slightly inclined, bar over mid-foot.","Bottom: thighs slightly below parallel (hip crease just below the top of the knee), knees pushed out in line with the toes, heels flat, back neutral, chest up, bar still over mid-foot.","Halfway up: driving up through the whole foot, hips and chest rising together at the same speed, knees still tracking over the toes."],"form":["bar path vertical over mid-foot in every panel","whole foot planted like a tripod (heel, base of the big toe, base of the little toe), heels and big toes never lifting","core braced: belly expanded 360° and ribs stacked over the pelvis (ribs down, no arched lower back)","neutral spine from head to pelvis, no rounding of the lower back","knees pushed out in line with the toes","torso leaning forward slightly (as much as needed to keep the bar over mid-foot), not perfectly vertical","chest and hips rising at the same speed","grip just outside the shoulders, wrists straight, elbows pointing down-back","gaze slightly down-forward, neck neutral"],"avoid":["knees caving inward","big toe or heels lifting off the floor","lower back rounding at the bottom (\"butt wink\")","ribs flared up and lower back over-arched","hips shooting up before the chest (\"good-morning\" squat)","bar on the neck","bent-back wrists"],"outfit":"plain black fitted crew-neck t-shirt, dark grey training shorts above the knee, black ankle socks, white flat-soled training shoes","mat":false};
import { TRANSCRIPT_PROMPT, cleanTranscript, dupKey, extractJsonAfter, finishReason, parsePlaylistData, segments, transcriptRequest, wordCount, type TranscribeJob } from './transcripts';

export interface LibraryKeys {
  /** Solo per test locali (mock). */
  geminiBase?: string;
  youtubeBase?: string;
  apifyBase?: string;
  geminiKey?: string;
  youtubeKey?: string;
  apifyToken?: string;
  geminiModel?: string;
}

export interface LibraryConfig {
  /** Video da analizzare per creator al primo giro. */
  backfillPerSource: number;
  /** Massimo di analisi Gemini al giorno (free tier: restiamo prudenti). */
  dailyCap: number;
  /** Pausa minima tra due analisi, in minuti. */
  gapMin: number;
  /** Ogni quante ore controllare i nuovi video di un creator. */
  checkEveryH: number;
}

export const DEFAULT_CONFIG: LibraryConfig = { backfillPerSource: 6, dailyCap: 40, gapMin: 3, checkEveryH: 12 };
/** Modello attuale (dic 2026, in uso in produzione). Se Google lo ritira, gemini() ne sceglie un altro da solo (404 → pickModel). */
export const DEFAULT_GEMINI_MODEL = 'gemini-3.8-flash';
/** Tempo massimo per una chiamata a Gemini: senza, un servizio bloccato blocca il tick del Durable Object. */
export const GEMINI_TIMEOUT_MS = 120_000;

type ItemStatus = 'queued' | 'running' | 'done' | 'skipped' | 'error' | 'waiting';

export type ItemRow = {
  id: string;
  platform: Platform;
  url: string;
  source_id: string | null;
  title: string;
  published: string;
  status: ItemStatus;
  priority: number;
  attempts: number;
  error: string | null;
  summary: string | null;
  note: string | null;
  added_at: number;
  processed_at: number | null;
  target?: string | null;
  tips?: number;
};

const GEMINI = 'https://generativelanguage.googleapis.com/v1beta';
const APIFY = 'https://api.apify.com/v2';
/** Ogni quanto controllare i nuovi reel (due volte a settimana) e quanti post chiedere per profilo. */
const SOCIAL_EVERY_MS = 84 * 3600_000;
const SOCIAL_PER_PROFILE = 4;
const SOCIAL_PICK = 3;
const INLINE_MAX = 14 * 1024 * 1024; // in base64 diventa ~19 MB: sotto il limite di 20 MB per richiesta
const VIDEO_MAX = 200 * 1024 * 1024;
type SocialPlatform = 'instagram' | 'tiktok';
interface SocialState {
  next: number;
  runId?: string;
  datasetId?: string;
  startedAt?: number;
  error?: string;
}
const YT_API = 'https://www.googleapis.com/youtube/v3';
type TrItem = {
        creator: string;
        id: string;
        platform: string;
        url: string;
        title: string;
        caption: string;
        duration_sec: number | null;
        media: string | null;
        attempts: number;
        parts: string;
        next_seg: number;
        published: string;
      };

/** Aggiunge un timeout a ogni chiamata esterna (Gemini, YouTube, Apify) che non ne ha già uno.
 * Apify (run-sync) può durare minuti, gli altri servizi no. */
export function withTimeout(fetcher: typeof fetch, ms = GEMINI_TIMEOUT_MS, slowMs = 300_000): typeof fetch {
  return (input, init) => {
    if (init?.signal) return fetcher(input, init);
    const url = typeof input === 'string' ? input : input instanceof URL ? input.href : input.url;
    return fetcher(input, { ...init, signal: AbortSignal.timeout(/apify/i.test(url) ? slowMs : ms) });
  };
}

export class Library {
  private fetcher: typeof fetch;

  /** Copia di revisione (D1 privato dell'account) di fotogrammi e video dell'atleta INVENTATO: mai foto o video dell'utente, mai nei log. */
  reviewDb?: D1Database;

  /** Registro unico della spesa AI del mese (spend.ts): ferma Gemini, immagini e video prima del tetto. */
  spend?: SpendLedger;

  /** Vero se il tetto mensile lascia spazio a un'altra chiamata (senza registro: sempre). */
  private budgetLeft(usd = GEMINI_WORST_CASE_USD): boolean {
    return !this.spend || this.spend.canSpend(usd);
  }

  /** Chiamata a pagamento della pipeline video: prenota il costo stimato, lo libera se la chiamata fallisce. */
  private async paidVideo<T>(usd: number, fn: () => Promise<T>): Promise<T> {
    const r = this.spend?.charge('video', usd);
    try {
      return await fn();
    } catch (e) {
      if (r) this.spend!.settle(r, 0);
      throw e;
    }
  }

  constructor(
    private storage: DurableObjectStorage,
    private envKeys: LibraryKeys,
    fetcher: typeof fetch = (input, init) => fetch(input, init),
  ) {
    this.fetcher = withTimeout(fetcher);
    this.migrate();
  }

  private get sql() {
    return this.storage.sql;
  }

  private migrate() {
    this.sql.exec(`CREATE TABLE IF NOT EXISTS lib_sources (
      id TEXT PRIMARY KEY, data TEXT NOT NULL, enabled INTEGER NOT NULL DEFAULT 1,
      added_at INTEGER NOT NULL, last_checked INTEGER NOT NULL DEFAULT 0, check_error TEXT)`);
    // v2: next_check separato da last_checked (gli errori si ritentano presto senza perdere il primo giro)
    try {
      this.sql.exec('ALTER TABLE lib_sources ADD COLUMN next_check INTEGER NOT NULL DEFAULT 0');
      this.sql.exec(`UPDATE lib_sources SET next_check = CASE WHEN check_error IS NULL AND last_checked > 0 THEN last_checked + ${DEFAULT_CONFIG.checkEveryH} * 3600000 ELSE 0 END`);
    } catch {
      /* colonna già presente */
    }
    this.sql.exec(`CREATE TABLE IF NOT EXISTS lib_items (
      id TEXT PRIMARY KEY, platform TEXT NOT NULL, url TEXT NOT NULL, source_id TEXT,
      title TEXT NOT NULL DEFAULT '', published TEXT NOT NULL DEFAULT '', status TEXT NOT NULL,
      priority INTEGER NOT NULL DEFAULT 1, attempts INTEGER NOT NULL DEFAULT 0, error TEXT,
      summary TEXT, note TEXT, added_at INTEGER NOT NULL, processed_at INTEGER, duration_sec INTEGER)`);
    try {
      this.sql.exec('ALTER TABLE lib_items ADD COLUMN target TEXT');
    } catch {
      /* colonna già presente */
    }
    this.sql.exec('CREATE TABLE IF NOT EXISTS lib_research (ex_key TEXT PRIMARY KEY, name TEXT NOT NULL, requested_at INTEGER NOT NULL, done_at INTEGER, result TEXT)');
    // prova richiesta dall'utente (dic 2026): la scheda completa dello squat con bilanciere
    this.sql.exec(`INSERT OR IGNORE INTO lib_research (ex_key, name, requested_at) VALUES ('back squat', 'Back squat', 0)`);
    try {
      this.sql.exec('ALTER TABLE lib_items ADD COLUMN media TEXT');
    } catch {
      /* colonna già presente */
    }
    // i link Instagram/TikTok condivisi prima di Apify erano rimasti in attesa
    this.sql.exec(`UPDATE lib_items SET status = 'queued' WHERE status = 'waiting' AND platform IN ('instagram', 'tiktok')`);
    this.sql.exec(`CREATE TABLE IF NOT EXISTS lib_tips (
      id INTEGER PRIMARY KEY AUTOINCREMENT, item_id TEXT NOT NULL, kind TEXT NOT NULL, area TEXT NOT NULL,
      text TEXT NOT NULL, exercise TEXT, keywords TEXT NOT NULL, ts TEXT, evidence TEXT)`);
    this.sql.exec(`CREATE INDEX IF NOT EXISTS lib_tips_item ON lib_tips(item_id)`);
    this.sql.exec(`CREATE TABLE IF NOT EXISTS lib_technique (
      id INTEGER PRIMARY KEY AUTOINCREMENT, item_id TEXT NOT NULL, ex_key TEXT NOT NULL, data TEXT NOT NULL)`);
    this.sql.exec(`CREATE INDEX IF NOT EXISTS lib_technique_key ON lib_technique(ex_key)`);
    this.sql.exec(`CREATE TABLE IF NOT EXISTS user_frames (
      ex_key TEXT NOT NULL, idx INTEGER NOT NULL, label TEXT NOT NULL DEFAULT '', data TEXT NOT NULL, updated_at INTEGER NOT NULL,
      PRIMARY KEY (ex_key, idx))`);
    this.sql.exec(`CREATE TABLE IF NOT EXISTS lib_sheets (
      ex_key TEXT PRIMARY KEY, data TEXT, names TEXT NOT NULL DEFAULT '', stale INTEGER NOT NULL DEFAULT 1, updated_at INTEGER NOT NULL DEFAULT 0)`);
    // (dopo il CREATE: su un database nuovo la tabella non esiste ancora) la prima scheda dello squat aveva preso anche un video di "Spanish squat": si rifà senza (idempotente)
    this.sql.exec(`UPDATE lib_sheets SET stale = 1 WHERE ex_key = 'back squat' AND data LIKE '%Spanish Squats%'`);
    this.sql.exec(`CREATE INDEX IF NOT EXISTS lib_items_status ON lib_items(status, priority)`);
    // trascrizioni integrali per creator (coda separata dalla Biblioteca)
    this.sql.exec(`CREATE TABLE IF NOT EXISTS tr_jobs (
      id TEXT PRIMARY KEY, data TEXT NOT NULL, created INTEGER NOT NULL,
      yt_state TEXT NOT NULL DEFAULT '{}', ig_state TEXT NOT NULL DEFAULT '{}')`);
    this.sql.exec(`CREATE TABLE IF NOT EXISTS tr_items (
      creator TEXT NOT NULL, id TEXT NOT NULL, platform TEXT NOT NULL, url TEXT NOT NULL,
      title TEXT NOT NULL DEFAULT '', caption TEXT NOT NULL DEFAULT '', published TEXT NOT NULL DEFAULT '',
      duration_sec INTEGER, views INTEGER, media TEXT, status TEXT NOT NULL DEFAULT 'queued', attempts INTEGER NOT NULL DEFAULT 0,
      error TEXT, parts TEXT NOT NULL DEFAULT '[]', next_seg INTEGER NOT NULL DEFAULT 0, text TEXT, words INTEGER,
      truncated INTEGER NOT NULL DEFAULT 0, added_at INTEGER NOT NULL, done_at INTEGER, PRIMARY KEY (creator, id))`);
    this.sql.exec(`CREATE INDEX IF NOT EXISTS tr_items_status ON tr_items(status)`);
    try {
      this.sql.exec('ALTER TABLE tr_items ADD COLUMN tokens_in INTEGER NOT NULL DEFAULT 0');
      this.sql.exec('ALTER TABLE tr_items ADD COLUMN tokens_out INTEGER NOT NULL DEFAULT 0');
    } catch {
      /* colonne già presenti */
    }
    // Semina i creator scelti; quelli aggiunti in futuro a DEFAULT_SOURCES arrivano da soli,
    // quelli rimossi dall'utente non tornano.
    this.sql.exec('CREATE TABLE IF NOT EXISTS lib_seeded (id TEXT PRIMARY KEY)');
    for (const s of DEFAULT_SOURCES) {
      const done = this.sql.exec('SELECT 1 FROM lib_seeded WHERE id = ?', s.id).toArray().length > 0;
      if (done) {
        // aggiorna gli account Instagram/TikTok dei creator già presenti
        const cur = this.source(s.id);
        if (cur && (cur.instagram !== s.instagram || cur.tiktok !== s.tiktok)) this.upsertSource({ ...cur, instagram: s.instagram, tiktok: s.tiktok });
        continue;
      }
      this.upsertSource(s);
      this.sql.exec('INSERT INTO lib_seeded (id) VALUES (?)', s.id);
    }
  }

  // ---- chiavi e configurazione ----------------------------------------------------

  async keys(): Promise<LibraryKeys> {
    const stored = (await this.storage.get<LibraryKeys>('lib:keys')) ?? {};
    return {
      geminiKey: stored.geminiKey || this.envKeys.geminiKey,
      youtubeKey: stored.youtubeKey || this.envKeys.youtubeKey,
      apifyToken: stored.apifyToken || this.envKeys.apifyToken,
      geminiModel: stored.geminiModel || (await this.storage.get<string>('lib:model')) || this.envKeys.geminiModel || DEFAULT_GEMINI_MODEL,
    };
  }

  async setKeys(k: LibraryKeys) {
    const cur = (await this.storage.get<LibraryKeys>('lib:keys')) ?? {};
    const next = { ...cur };
    for (const name of ['geminiKey', 'youtubeKey', 'apifyToken', 'geminiModel'] as const) {
      const v = k[name];
      if (typeof v === 'string') next[name] = v.trim() || undefined;
    }
    await this.storage.put('lib:keys', next);
    // nuova chiave: i creator in errore si ritentano subito
    this.sql.exec('UPDATE lib_sources SET next_check = 0 WHERE check_error IS NOT NULL');
  }

  async config(): Promise<LibraryConfig> {
    return { ...DEFAULT_CONFIG, ...((await this.storage.get<Partial<LibraryConfig>>('lib:config')) ?? {}) };
  }

  async setConfig(c: Partial<LibraryConfig>) {
    const cur = await this.config();
    const next = { ...cur };
    for (const k of Object.keys(DEFAULT_CONFIG) as (keyof LibraryConfig)[]) {
      const v = Number(c[k]);
      if (Number.isFinite(v) && v >= 0 && v <= 1000) next[k] = v;
    }
    await this.storage.put('lib:config', next);
  }

  // ---- fonti --------------------------------------------------------------------------

  sources(): (Source & { lastChecked: number; checkError: string | null; items: number; tips: number })[] {
    const counts = new Map(
      this.sql
        .exec<{ source_id: string; items: number; tips: number }>(
          `SELECT i.source_id, COUNT(DISTINCT i.id) AS items, COUNT(t.id) AS tips
           FROM lib_items i LEFT JOIN lib_tips t ON t.item_id = i.id WHERE i.source_id IS NOT NULL GROUP BY i.source_id`,
        )
        .toArray()
        .map((r) => [r.source_id, r]),
    );
    return this.sql
      .exec<{ id: string; data: string; enabled: number; last_checked: number; check_error: string | null }>(
        'SELECT id, data, enabled, last_checked, check_error FROM lib_sources ORDER BY added_at',
      )
      .toArray()
      .map((r) => ({
        ...(JSON.parse(r.data) as Source),
        enabled: !!r.enabled,
        lastChecked: r.last_checked,
        checkError: r.check_error,
        items: counts.get(r.id)?.items ?? 0,
        tips: counts.get(r.id)?.tips ?? 0,
      }));
  }

  upsertSource(s: Source) {
    const id = s.id.replace(/[^\w-]/g, '').slice(0, 64);
    if (!id || !s.name) throw new Error('Fonte non valida');
    const clean: Source = {
      id,
      name: String(s.name).slice(0, 100),
      areas: (s.areas ?? []).slice(0, 4),
      why: s.why?.slice(0, 300),
      lang: s.lang,
      youtubeChannelId: s.youtubeChannelId && /^UC[\w-]{22}$/.test(s.youtubeChannelId) ? s.youtubeChannelId : undefined,
      youtubeHandle: s.youtubeHandle ? `@${s.youtubeHandle.replace(/^@/, '')}`.slice(0, 60) : undefined,
      instagram: s.instagram?.replace(/^@/, '').slice(0, 60) || undefined,
      tiktok: s.tiktok?.replace(/^@/, '').slice(0, 60) || undefined,
      enabled: s.enabled !== false,
    };
    this.sql.exec(
      `INSERT INTO lib_sources (id, data, enabled, added_at) VALUES (?, ?, ?, ?)
       ON CONFLICT(id) DO UPDATE SET data = excluded.data, enabled = excluded.enabled`,
      id,
      JSON.stringify(clean),
      clean.enabled ? 1 : 0,
      Date.now(),
    );
    return clean;
  }

  removeSource(id: string) {
    this.sql.exec('DELETE FROM lib_sources WHERE id = ?', id);
  }

  private source(id: string | null): Source | null {
    if (!id) return null;
    const r = this.sql.exec<{ data: string }>('SELECT data FROM lib_sources WHERE id = ?', id).toArray()[0];
    return r ? (JSON.parse(r.data) as Source) : null;
  }

  // ---- contenuti --------------------------------------------------------------------

  /** Aggiunge un link condiviso dall'utente (app o Comando Rapido). */
  ingest(rawUrl: string, note?: string): { ok: boolean; id?: string; status?: string; error?: string } {
    const p = parseContentUrl(rawUrl);
    if (!p) return { ok: false, error: 'Link non riconosciuto' };
    const existing = this.sql.exec<{ status: string }>('SELECT status FROM lib_items WHERE id = ?', p.id).toArray()[0];
    if (existing) {
      if (existing.status === 'error') this.sql.exec(`UPDATE lib_items SET status = 'queued', attempts = 0, priority = 10 WHERE id = ?`, p.id);
      return { ok: true, id: p.id, status: existing.status === 'error' ? 'queued' : existing.status };
    }
    // Instagram/TikTok: video presi con Apify; pagine web: per ora restano in attesa.
    const status: ItemStatus = p.platform === 'web' ? 'waiting' : 'queued';
    this.addItem({ id: p.id, platform: p.platform, url: p.url, sourceId: this.guessSource(rawUrl), title: '', priority: 10, status, note });
    return { ok: true, id: p.id, status };
  }

  private guessSource(url: string): string | null {
    const handle = /instagram\.com\/([\w.]+)\/(?:reel|p)\//.exec(url)?.[1] ?? /tiktok\.com\/@([\w.]+)/.exec(url)?.[1];
    if (!handle) return null;
    return this.sources().find((s) => s.instagram === handle || s.tiktok === handle)?.id ?? null;
  }

  private addItem(i: { id: string; platform: Platform; url: string; sourceId: string | null; title: string; published?: string; priority: number; status: ItemStatus; note?: string; durationSec?: number }) {
    this.sql.exec(
      `INSERT OR IGNORE INTO lib_items (id, platform, url, source_id, title, published, status, priority, note, added_at, duration_sec)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      i.id,
      i.platform,
      i.url,
      i.sourceId,
      i.title,
      i.published ?? '',
      i.status,
      i.priority,
      i.note?.slice(0, 500) ?? null,
      Date.now(),
      i.durationSec ?? null,
    );
  }

  items(limit = 50, status?: string): ItemRow[] {
    const where = status ? 'WHERE i.status = ?' : '';
    const args = status ? [status, limit] : [limit];
    return this.sql
      .exec<ItemRow>(
        `SELECT i.id, i.platform, i.url, i.source_id, i.title, i.published, i.status, i.priority, i.attempts, i.error, i.summary, i.note, i.added_at, i.processed_at,
           (SELECT COUNT(*) FROM lib_tips t WHERE t.item_id = i.id) AS tips
         FROM lib_items i ${where} ORDER BY COALESCE(i.processed_at, i.added_at) DESC LIMIT ?`,
        ...args,
      )
      .toArray();
  }

  itemTips(id: string): StoredTip[] {
    return this.allTips(id);
  }

  retry(id: string) {
    this.sql.exec(`UPDATE lib_items SET status = 'queued', attempts = 0, error = NULL, priority = MAX(priority, 10) WHERE id = ?`, id);
  }

  deleteItem(id: string) {
    this.sql.exec('DELETE FROM lib_tips WHERE item_id = ?', id);
    for (const o of this.sql.exec<{ ex_key: string }>('SELECT ex_key FROM lib_technique WHERE item_id = ?', id).toArray()) this.markSheet(o.ex_key, '');
    this.sql.exec('DELETE FROM lib_technique WHERE item_id = ?', id);
    this.sql.exec('DELETE FROM lib_items WHERE id = ?', id);
  }

  stats() {
    const byStatus = Object.fromEntries(
      this.sql
        .exec<{ status: string; n: number }>('SELECT status, COUNT(*) AS n FROM lib_items GROUP BY status')
        .toArray()
        .map((r) => [r.status, r.n]),
    );
    const tips = this.sql.exec<{ n: number }>('SELECT COUNT(*) AS n FROM lib_tips').one().n;
    const creators = this.sql
      .exec<{ data: string }>(
        `SELECT DISTINCT s.data FROM lib_sources s JOIN lib_items i ON i.source_id = s.id WHERE i.status = 'done'`,
      )
      .toArray()
      .map((r) => (JSON.parse(r.data) as Source).name);
    const sheets = this.sql.exec<{ n: number }>('SELECT COUNT(*) AS n FROM lib_sheets WHERE data IS NOT NULL').one().n;
    return { byStatus, tips, creators, sheets };
  }

  private allTips(itemId?: string): StoredTip[] {
    const rows = this.sql
      .exec<{
        id: number;
        item_id: string;
        kind: string;
        area: string;
        text: string;
        exercise: string | null;
        keywords: string;
        ts: string | null;
        evidence: string | null;
        url: string;
        title: string;
        source_id: string | null;
        sdata: string | null;
      }>(
        `SELECT t.*, i.url, i.title, i.source_id, s.data AS sdata
         FROM lib_tips t JOIN lib_items i ON i.id = t.item_id LEFT JOIN lib_sources s ON s.id = i.source_id
         ${itemId ? 'WHERE t.item_id = ?' : ''}`,
        ...(itemId ? [itemId] : []),
      )
      .toArray();
    return rows.map((r) => ({
      id: r.id,
      itemId: r.item_id,
      kind: r.kind as Tip['kind'],
      area: r.area as Area,
      text: r.text,
      exercise: r.exercise,
      keywords: JSON.parse(r.keywords) as string[],
      timestamp: r.ts,
      evidence: r.evidence as Tip['evidence'],
      url: r.url,
      title: r.title,
      sourceName: r.sdata ? (JSON.parse(r.sdata) as Source).name : 'link condiviso',
    }));
  }

  search(query: string, area?: Area, limit = 8): StoredTip[] {
    return searchTips(this.allTips(), query, { area, limit });
  }

  // ---- elaborazione (chiamata dal cron ogni minuto) -----------------------------

  /** Un passo di lavoro: controlla un creator e/o analizza un video. Ritorna cosa ha fatto. */
  async tick(now = Date.now()): Promise<string[]> {
    const lock = (await this.storage.get<number>('lib:lock')) ?? 0;
    if (lock > now) return ['busy'];
    if (!this.budgetLeft()) return ['tetto mensile della spesa AI raggiunto: Biblioteca e video in pausa'];
    await this.storage.put('lib:lock', now + 10 * 60_000);
    const log: string[] = [];
    try {
      const cfg = await this.config();
      const keys = await this.keys();
      log.push(...(await this.videoTick(keys, now)));
      log.push(...(await this.researchNext(now)));
      log.push(...(await this.discover(cfg, keys, now)));
      log.push(...(await this.discoverSocial(keys, now)));
      log.push(...(await this.processNext(cfg, keys, now)));
    } finally {
      await this.storage.put('lib:lock', 0);
    }
    return log;
  }

  /** Trova nuovi video di UN creator per volta (quello controllato meno di recente). */
  private async discover(cfg: LibraryConfig, keys: LibraryKeys, now: number): Promise<string[]> {
    const due = this.sql
      .exec<{ id: string; data: string; last_checked: number }>(
        `SELECT id, data, last_checked FROM lib_sources WHERE enabled = 1 AND next_check <= ? ORDER BY next_check LIMIT 1`,
        now,
      )
      .toArray()[0];
    if (!due) return [];
    const src = JSON.parse(due.data) as Source;
    if (!src.youtubeChannelId && !src.youtubeHandle) {
      this.sql.exec('UPDATE lib_sources SET last_checked = ?, next_check = ?, check_error = NULL WHERE id = ?', now, now + cfg.checkEveryH * 3600_000, due.id);
      return [];
    }
    // primo giro = nessun video ancora preso da questo creator
    const first = this.sql.exec<{ n: number }>('SELECT COUNT(*) AS n FROM lib_items WHERE source_id = ?', due.id).one().n === 0;
    try {
      // Solo una chiave YouTube vera: le chiavi Gemini di AI Studio non valgono per la Data API (401).
      const ytKey = keys.youtubeKey;
      let videos: VideoInfo[] = [];
      let usedApi = false;
      if (ytKey) {
        try {
          videos = await this.ytUploads(src, ytKey, first ? 150 : 25, first);
          usedApi = true;
        } catch (e) {
          if (!src.youtubeChannelId) throw e;
        }
      }
      if (!usedApi) {
        if (!src.youtubeChannelId && src.youtubeHandle) {
          // ricava l'ID dalla pagina del canale
          const page = await this.fetcher(`${this.envKeys.youtubeBase ? `${this.envKeys.youtubeBase}/page` : 'https://www.youtube.com'}/${src.youtubeHandle}`, {
            headers: { 'accept-language': 'en', cookie: 'CONSENT=YES+1' },
          });
          const id = page.ok ? channelIdFromHtml(await page.text()) : null;
          if (id) {
            src.youtubeChannelId = id;
            this.upsertSource(src);
          }
        }
        if (!src.youtubeChannelId) throw new Error('Canale non trovato: serve il channel ID (UC…) o una chiave YouTube Data API');
        const res = await this.fetcher(`${this.envKeys.youtubeBase ? `${this.envKeys.youtubeBase}/rss` : 'https://www.youtube.com/feeds'}/videos.xml?channel_id=${src.youtubeChannelId}`);
        if (!res.ok) throw new Error(`Feed YouTube: ${res.status}`);
        videos = parseYoutubeRss(await res.text());
      }
      const seen = new Set(
        this.sql.exec<{ id: string }>('SELECT id FROM lib_items WHERE source_id = ?', due.id).toArray().map((r) => r.id),
      );
      let picked: VideoInfo[];
      if (first) {
        picked = pickVideos(videos, seen, cfg.backfillPerSource);
      } else {
        // dopo il primo giro: solo i video usciti dopo l'ultimo controllo (max 3)
        picked = pickVideos(
          videos.filter((v) => !v.published || Date.parse(v.published) > due.last_checked - 86_400_000),
          seen,
          3,
        );
      }
      for (const v of picked) {
        this.addItem({
          id: `yt:${v.videoId}`,
          platform: 'youtube',
          url: `https://www.youtube.com/watch?v=${v.videoId}`,
          sourceId: due.id,
          title: v.title,
          published: v.published,
          priority: first ? 1 : 5,
          status: 'queued',
          durationSec: v.durationSec,
        });
      }
      this.sql.exec('UPDATE lib_sources SET last_checked = ?, next_check = ?, check_error = NULL WHERE id = ?', now, now + cfg.checkEveryH * 3600_000, due.id);
      return [`${src.name}: ${videos.length} video trovati, ${picked.length} in coda${usedApi ? ' (Data API)' : ' (RSS)'}`];
    } catch (e) {
      const msg = e instanceof Error ? e.message : String(e);
      // riprova presto: 10 minuti se c'è una chiave (Data API), altrimenti un'ora
      const retry = keys.youtubeKey || keys.geminiKey ? 10 * 60_000 : 3600_000;
      this.sql.exec('UPDATE lib_sources SET next_check = ?, check_error = ? WHERE id = ?', now + retry, msg.slice(0, 300), due.id);
      return [`${src.name}: errore ${msg}`];
    }
  }

  /** Ultimi video caricati, con durata e visualizzazioni (YouTube Data API, ~1 unità ogni 50 video). */
  private async ytUploads(src: Source, key: string, max: number, verify = false): Promise<VideoInfo[]> {
    let channelId = src.youtubeChannelId;
    // Al primo giro l'handle vince sull'ID (gli ID iniziali vengono da siti di statistiche).
    if (src.youtubeHandle && (!channelId || verify)) {
      const r = await this.ytGet(`/channels?part=id&forHandle=${encodeURIComponent(src.youtubeHandle!)}`, key);
      channelId = (r.items as { id: string }[] | undefined)?.[0]?.id;
      if (!channelId) throw new Error(`Canale ${src.youtubeHandle} non trovato`);
      if (channelId !== src.youtubeChannelId) this.upsertSource({ ...src, youtubeChannelId: channelId });
    }
    const out: VideoInfo[] = [];
    let page = '';
    while (out.length < max) {
      const r = await this.ytGet(
        `/playlistItems?part=snippet,contentDetails&maxResults=50&playlistId=${uploadsPlaylist(channelId!)}${page ? `&pageToken=${page}` : ''}`,
        key,
      );
      for (const it of (r.items ?? []) as { contentDetails: { videoId: string; videoPublishedAt?: string }; snippet: { title: string } }[]) {
        out.push({ videoId: it.contentDetails.videoId, title: it.snippet.title, published: it.contentDetails.videoPublishedAt ?? '' });
      }
      page = (r.nextPageToken as string) ?? '';
      if (!page) break;
    }
    for (let i = 0; i < out.length; i += 50) {
      const chunk = out.slice(i, i + 50);
      const r = await this.ytGet(`/videos?part=contentDetails,statistics&id=${chunk.map((v) => v.videoId).join(',')}`, key);
      const byId = new Map(
        ((r.items ?? []) as { id: string; contentDetails?: { duration?: string }; statistics?: { viewCount?: string } }[]).map((x) => [x.id, x]),
      );
      for (const v of chunk) {
        const d = byId.get(v.videoId);
        v.durationSec = isoDurationSec(d?.contentDetails?.duration);
        v.views = d?.statistics?.viewCount ? Number(d.statistics.viewCount) : undefined;
      }
    }
    return out.slice(0, max);
  }

  private async ytGet(path: string, key: string): Promise<Record<string, unknown>> {
    const res = await this.fetcher(`${this.envKeys.youtubeBase ?? YT_API}${path}`, { headers: { 'x-goog-api-key': key } });
    const body = (await res.json().catch(() => ({}))) as Record<string, unknown> & { error?: { message?: string } };
    if (!res.ok) throw new Error(`YouTube Data API ${res.status}: ${body.error?.message ?? ''}`.trim());
    return body;
  }

  /** Analizza il prossimo video in coda, se il budget lo consente. */
  private async processNext(cfg: LibraryConfig, keys: LibraryKeys, now: number): Promise<string[]> {
    if (!keys.geminiKey) return [];
    const nextAt = (await this.storage.get<number>('lib:nextAt')) ?? 0;
    if (nextAt > now) return [];
    const day = new Date(now).toISOString().slice(0, 10);
    const used = (await this.storage.get<{ day: string; n: number }>('lib:usage')) ?? { day, n: 0 };
    if (used.day !== day) Object.assign(used, { day, n: 0 });
    if (used.n >= cfg.dailyCap) return [];

    const item = this.sql
      .exec<ItemRow & { duration_sec: number | null }>(
        `SELECT * FROM lib_items WHERE status = 'queued' AND platform IN (${keys.apifyToken ? "'youtube', 'instagram', 'tiktok'" : "'youtube'"})
         ORDER BY priority DESC, added_at LIMIT 1`,
      )
      .toArray()[0];
    if (!item) return this.buildNextSheet(keys, now);

    this.sql.exec(`UPDATE lib_items SET status = 'running', attempts = attempts + 1 WHERE id = ?`, item.id);
    used.n++;
    await this.storage.put('lib:usage', used);
    await this.storage.put('lib:nextAt', now + cfg.gapMin * 60_000);

    const src = this.source(item.source_id);
    try {
      const lowRes = (item.duration_sec ?? 0) > 20 * 60;
      const ctx = { creator: src?.name, title: item.title || undefined, note: item.note ?? undefined, target: item.target ?? undefined };
      const analysis =
        item.platform === 'youtube' ? await this.analyzeYoutube(item.url, keys, ctx, lowRes) : await this.analyzeSocial(item as ItemRow & { media?: string | null }, keys, ctx);
      this.saveAnalysis(
        item.id,
        analysis.relevant ? analysis : { ...analysis, tips: [], exercises: [], rankings: [] },
        analysis.relevant ? 'done' : 'skipped',
        now,
      );
      return [
        `${item.title || item.url}: ${analysis.relevant ? `${analysis.tips.length} consigli, ${analysis.exercises.length} esercizi` : 'non pertinente'}`,
      ];
    } catch (e) {
      const err = e as Error & { status?: number };
      const msg = err.message ?? String(e);
      if (err.status === 429) {
        // quota esaurita: riprova più tardi senza contare il tentativo
        await this.storage.put('lib:nextAt', now + 60 * 60_000);
        this.sql.exec(`UPDATE lib_items SET status = 'queued', attempts = attempts - 1, error = ? WHERE id = ?`, msg.slice(0, 500), item.id);
        return [`Quota Gemini esaurita, riprovo tra un'ora`];
      }
      if (err.status && err.status >= 500) {
        // Gemini sovraccarico (503) o errore temporaneo: pausa di 10 minuti, il tentativo non conta
        await this.storage.put('lib:nextAt', now + 10 * 60_000);
        this.sql.exec(`UPDATE lib_items SET status = 'queued', attempts = attempts - 1, error = ? WHERE id = ?`, msg.slice(0, 500), item.id);
        return [`Gemini occupato (${err.status}), riprovo tra 10 minuti`];
      }
      const final = item.attempts + 1 >= 3;
      this.sql.exec(`UPDATE lib_items SET status = ?, error = ? WHERE id = ?`, final ? 'error' : 'queued', msg.slice(0, 500), item.id);
      if (!final) this.sql.exec('UPDATE lib_items SET priority = priority - 1 WHERE id = ?', item.id);
      return [`Errore su ${item.title || item.url}: ${msg}`];
    }
  }

  // ---- schede esercizio ------------------------------------------------------------

  private markSheet(key: string, names: string) {
    this.sql.exec(
      `INSERT INTO lib_sheets (ex_key, names, stale) VALUES (?, ?, 1)
       ON CONFLICT(ex_key) DO UPDATE SET stale = 1, names = CASE WHEN ? = '' THEN names ELSE names || '|' || ? END`,
      key,
      names,
      names,
      names,
    );
  }

  private techniques(key: string): { creator: string; t: Technique; src: SheetSource }[] {
    return this.sql
      .exec<{ data: string; item_id: string; url: string; title: string; sdata: string | null }>(
        `SELECT t.data, t.item_id, i.url, i.title, s.data AS sdata FROM lib_technique t
         JOIN lib_items i ON i.id = t.item_id LEFT JOIN lib_sources s ON s.id = i.source_id WHERE t.ex_key = ?`,
        key,
      )
      .toArray()
      .map((r) => {
        const t = JSON.parse(r.data) as Technique;
        const creator = r.sdata ? (JSON.parse(r.sdata) as Source).name : 'link condiviso';
        return { creator, t, src: { itemId: r.item_id, creator, title: r.title, url: r.url, demo: t.demo } };
      });
  }

  /** Ricostruisce una scheda "vecchia" (nuovi dati da un trainer). Con un solo trainer non serve il modello. */
  private async buildNextSheet(keys: LibraryKeys, now: number): Promise<string[]> {
    const row = this.sql.exec<{ ex_key: string }>('SELECT ex_key FROM lib_sheets WHERE stale = 1 LIMIT 1').toArray()[0];
    if (!row) return [];
    let entries = this.techniques(row.ex_key);
    // ricerca mirata: via i video su un'altra variante (es. "Spanish squat" per il back squat)
    const target = this.sql.exec<{ name: string }>('SELECT name FROM lib_research WHERE ex_key = ?', row.ex_key).toArray()[0]?.name;
    if (target) {
      const ok = entries.filter((e) => !e.src.title || titleMatch(e.src.title, target) > 0);
      if (ok.length) entries = ok;
    }
    if (!entries.length) {
      this.sql.exec('DELETE FROM lib_sheets WHERE ex_key = ?', row.ex_key);
      return [];
    }
    const name = mostCommon(entries.map((e) => e.t.name));
    const sources = entries.map((e) => e.src);
    const demo = pickDemo(entries);
    let sheet: ExerciseSheet;
    if (entries.length === 1) {
      sheet = sheetFromSingle(row.ex_key, entries[0], sources, now, demo);
    } else {
      let body: unknown;
      try {
        body = await this.gemini(keys, textRequest(SHEET_PROMPT(name, entries.map(({ creator, t }) => ({ creator, t })))));
      } catch (e) {
        if ((e as { status?: number }).status === 429) await this.storage.put('lib:nextAt', now + 60 * 60_000);
        return [`Scheda ${name}: ${(e as Error).message}`];
      }
      try {
        sheet = parseSheet(geminiText(body), row.ex_key, name, sources, now, demo);
      } catch {
        sheet = sheetFromSingle(row.ex_key, entries[0], sources, now, demo);
      }
    }
    const names = [sheet.name, sheet.nameIt, ...sheet.aliases, ...entries.flatMap((e) => [e.t.name, e.t.nameIt ?? '', ...e.t.aliases])]
      .map(exerciseKey)
      .filter(Boolean);
    this.sql.exec(
      'UPDATE lib_sheets SET data = ?, names = ?, stale = 0, updated_at = ? WHERE ex_key = ?',
      JSON.stringify(sheet),
      [...new Set(names)].join('|'),
      now,
      row.ex_key,
    );
    // schede chieste con la ricerca mirata: il testo finisce nei log per controllarne la qualità (sono conoscenze pubbliche dei trainer)
    if (this.sql.exec('SELECT 1 FROM lib_research WHERE ex_key = ?', row.ex_key).toArray().length) console.log(`library: SCHEDA COMPLETA ${row.ex_key}\n${JSON.stringify(sheet)}`);
    return [`Scheda ${sheet.nameIt}: ${entries.length} trainer`];
  }

  /** Scheda per uno dei nomi dati (nome del piano, alias…). */
  sheet(names: string[]): ExerciseSheet | null {
    const keys = names.map(exerciseKey).filter(Boolean);
    if (!keys.length) return null;
    const rows = this.sql
      .exec<{ ex_key: string; data: string | null; names: string }>('SELECT ex_key, data, names FROM lib_sheets WHERE data IS NOT NULL')
      .toArray();
    // 1) chiave esatta o alias esatto; 2) il nome del piano contiene il nome della scheda ("Barbell back squat" ⊃ "back squat")
    for (const k of keys) {
      const r = rows.find((r) => r.ex_key === k || r.names.split('|').includes(k));
      if (r) return JSON.parse(r.data!) as ExerciseSheet;
    }
    let best: { r: (typeof rows)[number]; len: number } | null = null;
    for (const r of rows) {
      for (const n of [r.ex_key, ...r.names.split('|')]) {
        if (n.length < 4) continue;
        if (keys.some((k) => ` ${k} `.includes(` ${n} `)) && (!best || n.length > best.len)) best = { r, len: n.length };
      }
    }
    return best ? (JSON.parse(best.r.data!) as ExerciseSheet) : null;
  }

  sheetList(): { key: string; name: string; nameIt: string; trainers: number }[] {
    return this.sql
      .exec<{ data: string }>('SELECT data FROM lib_sheets WHERE data IS NOT NULL ORDER BY ex_key')
      .toArray()
      .map((r) => JSON.parse(r.data) as ExerciseSheet)
      .map((s) => ({ key: s.key, name: s.name, nameIt: s.nameIt, trainers: new Set(s.sources.map((x) => x.creator)).size }));
  }

  // ---- immagini dell'utente (Nano Banana) ---------------------------------------------

  frames(key: string): { idx: number; label: string; data: string; updatedAt: number }[] {
    return this.sql
      .exec<{ idx: number; label: string; data: string; updated_at: number }>('SELECT idx, label, data, updated_at FROM user_frames WHERE ex_key = ? ORDER BY idx', key)
      .toArray()
      .map((r) => ({ idx: r.idx, label: r.label, data: r.data, updatedAt: r.updated_at }));
  }

  /** Salva (o con data vuota cancella) un fotogramma. Solo immagini JPEG/PNG/WebP in data URL, max ~1,5 MB. */
  setFrame(key: string, idx: number, label: string, data: string) {
    if (!key || !Number.isInteger(idx) || idx < 0 || idx > 7) throw new Error('Fotogramma non valido');
    if (!data) {
      this.sql.exec('DELETE FROM user_frames WHERE ex_key = ? AND idx = ?', key, idx);
      return;
    }
    if (!/^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(data) || data.length > 1_500_000) throw new Error('Immagine non valida o troppo grande');
    this.sql.exec(
      `INSERT INTO user_frames (ex_key, idx, label, data, updated_at) VALUES (?, ?, ?, ?, ?)
       ON CONFLICT(ex_key, idx) DO UPDATE SET label = excluded.label, data = excluded.data, updated_at = excluded.updated_at`,
      key,
      idx,
      label.slice(0, 80),
      data,
      Date.now(),
    );
  }

  // ---- generazione automatica dei video (vedi videoGen.ts) ------------------------------------

  private videoGenTables() {
    this.sql.exec('CREATE TABLE IF NOT EXISTS user_photos (idx INTEGER PRIMARY KEY, data TEXT NOT NULL, updated_at INTEGER NOT NULL)');
    this.sql.exec(`CREATE TABLE IF NOT EXISTS video_jobs (
      ex_id TEXT PRIMARY KEY, spec TEXT NOT NULL, stage TEXT NOT NULL, frame_tries INTEGER NOT NULL DEFAULT 0, video_tries INTEGER NOT NULL DEFAULT 0,
      frame_a TEXT, frame_b TEXT, frame_a_id TEXT, interaction_id TEXT, feedback TEXT NOT NULL DEFAULT '', qc TEXT, cost REAL NOT NULL DEFAULT 0,
      error TEXT, next_at INTEGER NOT NULL DEFAULT 0, updated_at INTEGER NOT NULL DEFAULT 0)`);
    try {
      this.sql.exec('ALTER TABLE video_jobs ADD COLUMN video_part INTEGER NOT NULL DEFAULT 0');
    } catch {
      // colonna già presente
    }
  }

  /** Foto di riferimento dell'utente (data URL JPEG/PNG/WebP, max ~1,5 MB), indici 0–5. Dati personali: solo qui. */
  setPhoto(idx: number, data: string) {
    this.videoGenTables();
    if (!Number.isInteger(idx) || idx < 0 || idx > 5) throw new Error('Foto non valida');
    if (!data) {
      this.sql.exec('DELETE FROM user_photos WHERE idx = ?', idx);
      return;
    }
    if (!/^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(data) || data.length > 1_500_000) throw new Error('Immagine non valida o troppo grande');
    this.sql.exec('INSERT OR REPLACE INTO user_photos (idx, data, updated_at) VALUES (?, ?, ?)', idx, data, Date.now());
  }

  photoCount(): number {
    this.videoGenTables();
    return this.sql.exec<{ n: number }>('SELECT COUNT(*) AS n FROM user_photos').one().n;
  }

  private photos(): Img[] {
    this.videoGenTables();
    return this.sql
      .exec<{ data: string }>('SELECT data FROM user_photos ORDER BY idx')
      .toArray()
      .map((r) => dataUrlToImg(r.data))
      .filter((x): x is Img => !!x);
  }

  /** Avvia (o riavvia) la generazione del video di un esercizio. */
  startVideoJob(spec: VideoSpec, now = Date.now()) {
    this.videoGenTables();
    if (!/^[a-z0-9-]{1,60}$/.test(spec?.id ?? '') || !Array.isArray(spec.phases) || !spec.phases.length) throw new Error('Esercizio non valido');
    // la spesa si accumula anche tra un riavvio e l'altro, così il tetto per esercizio vale davvero
    const prev = this.sql.exec<{ cost: number }>('SELECT cost FROM video_jobs WHERE ex_id = ?', spec.id).toArray()[0]?.cost ?? 0;
    this.sql.exec(
      `INSERT OR REPLACE INTO video_jobs (ex_id, spec, stage, frame_tries, video_tries, feedback, cost, next_at, updated_at) VALUES (?, ?, 'frame_a', 0, 0, '', ?, ?, ?)`,
      spec.id,
      JSON.stringify(spec),
      prev,
      now,
      now,
    );
  }

  videoJobs() {
    this.videoGenTables();
    return this.sql
      .exec<{ ex_id: string; stage: string; frame_tries: number; video_tries: number; qc: string | null; cost: number; error: string | null; updated_at: number }>(
        'SELECT ex_id, stage, frame_tries, video_tries, qc, cost, error, updated_at FROM video_jobs ORDER BY updated_at DESC',
      )
      .toArray()
      .map((r) => ({ ...r, qc: r.qc ? (JSON.parse(r.qc) as unknown) : null }));
  }

  /** Fotogrammi chiave di un lavoro (per controllarli nello Studio). */
  videoJobFrames(exId: string): { a: string | null; b: string | null } {
    this.videoGenTables();
    const r = this.sql.exec<{ frame_a: string | null; frame_b: string | null }>('SELECT frame_a, frame_b FROM video_jobs WHERE ex_id = ?', exId).toArray()[0];
    return { a: r?.frame_a ? `data:${b64Mime(r.frame_a)};base64,${r.frame_a}` : null, b: r?.frame_b ? `data:${b64Mime(r.frame_b)};base64,${r.frame_b}` : null };
  }

  /** Salva una copia per il controllo umano/Claude via API D1 (solo senza foto dell'utente). Errori ignorati. */
  private async saveReview(name: string, b64: string) {
    if (!this.reviewDb || this.photoCount()) return;
    try {
      const db = this.reviewDb;
      await db.exec('CREATE TABLE IF NOT EXISTS review_files (name TEXT NOT NULL, part INTEGER NOT NULL, data TEXT NOT NULL, created_at INTEGER NOT NULL, PRIMARY KEY (name, part))');
      const CH = 900_000;
      const stmts = [db.prepare('DELETE FROM review_files WHERE name = ?').bind(name)];
      for (let i = 0; i * CH < b64.length; i++) stmts.push(db.prepare('INSERT INTO review_files (name, part, data, created_at) VALUES (?, ?, ?, ?)').bind(name, i, b64.slice(i * CH, (i + 1) * CH), Date.now()));
      await db.batch(stmts);
    } catch (e) {
      console.log('review copy failed', String(e).slice(0, 200));
    }
  }

  private updJob(exId: string, f: Partial<Job>, now: number) {
    const keys = Object.keys(f);
    this.sql.exec(`UPDATE video_jobs SET ${keys.map((k) => `${k} = ?`).join(', ')}, updated_at = ? WHERE ex_id = ?`, ...keys.map((k) => (f as Record<string, unknown>)[k]), now, exId);
  }

  private async qcImages(keys: LibraryKeys, imgs: Img[], prompt: string): Promise<Qc> {
    const body = await this.gemini(keys, {
      contents: [{ role: 'user', parts: [...imgs.map((i) => ({ inlineData: { mimeType: i.mime, data: i.data } })), { text: prompt }] }],
      generationConfig: { temperature: 0, responseMimeType: 'application/json' },
    });
    return parseQc(geminiText(body));
  }

  /** Un passo della pipeline per il primo lavoro pronto. */
  async videoTick(keys: LibraryKeys, now = Date.now()): Promise<string[]> {
    if (!VIDEO_GEN_ENABLED) return [];
    this.videoGenTables();
    if (!keys.geminiKey) return [];
    // prova automatica con lo squat (atleta inventato finché non ci sono le foto dell'utente)
    // vg:seed-squat-N: riparte da zero a ogni nuova versione della pipeline (4 = manichino di posa per B)
    if (!(await this.storage.get('vg:seed-squat-6'))) {
      await this.storage.put('vg:seed-squat-6', now);
      this.startVideoJob(SQUAT_SPEC, now);
      console.log('library: Video back-squat: pilota riavviato (seed 6, manichino)');
    }
    if (!(await this.storage.get('vg:v3-squat'))) {
      await this.storage.put('vg:v3-squat', now);
      this.sql.exec(`UPDATE video_jobs SET stage = 'video', video_tries = 0, video_part = 0, feedback = '', error = NULL, next_at = 0 WHERE ex_id = 'back-squat' AND frame_a IS NOT NULL AND frame_b IS NOT NULL`);
      console.log('library: Video back-squat: video rifatto con V3 (discesa + estensione), fotogrammi tenuti');
    }
    const job = this.sql.exec<Job & Record<string, SqlStorageValue>>(`SELECT * FROM video_jobs WHERE stage NOT IN ('done','review','error') AND next_at <= ? ORDER BY updated_at LIMIT 1`, now).toArray()[0];
    if (!job) return [];
    const spec = JSON.parse(job.spec) as VideoSpec;
    const key = keys.geminiKey;
    const tag = `Video ${spec.id}`;
    if (job.cost > BUDGET_PER_JOB) {
      this.updJob(spec.id, { stage: 'review', error: `Tetto di spesa raggiunto (${job.cost.toFixed(2)} $)` }, now);
      return [`${tag}: tetto di spesa raggiunto, da rivedere`];
    }
    // il passo più caro (video da 6 s + controllo) deve stare sotto il tetto mensile; altrimenti si aspetta il mese dopo
    if (!this.budgetLeft(6 * COST.videoPerSec + GEMINI_WORST_CASE_USD)) return [`${tag}: tetto mensile della spesa AI raggiunto, in pausa`];
    try {
      switch (job.stage) {
        case 'frame_a': {
          const photos = this.photos();
          const moving = spec.phases.length > 1;
          const pose = moving ? POSES[`${spec.id}-bottom`] : undefined;
          if (pose) {
            // prima il punto più basso, copiato dal manichino (stage frame_a = "prima foto")
            const r = await this.paidVideo(COST.image, () => interact(this.fetcher, key, {
              model: IMAGE_MODEL,
              stream: false,
              input: [...photos.map(imgContent), { type: 'image', data: pose, mime_type: 'image/png' }, { type: 'text', text: frameBottomFirstPrompt(spec, frameFeedback(job.feedback, 'b'), photos.length > 0) }],
              response_format: { type: 'image', aspect_ratio: '16:9', image_size: '1K' },
            }));
            const out = findOutput(r, 'image');
            if (!out?.data) throw new Error(`nessuna immagine: ${summarize(r)}`);
            this.updJob(spec.id, { frame_b: out.data, frame_a_id: String(r.id ?? ''), stage: 'frame_b', cost: job.cost + COST.image, error: null }, now);
            return [`${tag}: fotogramma del punto più basso pronto (dal manichino)`];
          }
          const r = await this.paidVideo(COST.image, () => interact(this.fetcher, key, {
            model: IMAGE_MODEL,
            stream: false,
            input: [...photos.map(imgContent), { type: 'text', text: frameAPrompt(spec, frameFeedback(job.feedback, 'a'), photos.length > 0) }],
            response_format: { type: 'image', aspect_ratio: '16:9', image_size: '1K' },
          }));
          const out = findOutput(r, 'image');
          if (!out?.data) throw new Error(`nessuna immagine: ${summarize(r)}`);
          this.updJob(spec.id, { frame_a: out.data, frame_a_id: String(r.id ?? ''), frame_b: moving ? null : out.data, stage: moving ? 'frame_b' : 'frames_qc', cost: job.cost + COST.image, error: null }, now);
          return [`${tag}: fotogramma di partenza pronto`];
        }
        case 'frame_b': {
          const pose = POSES[`${spec.id}-bottom`];
          if (pose) {
            // A = B modificato ("alzati"), nella stessa conversazione se possibile
            const r = await this.paidVideo(COST.image, () => interact(this.fetcher, key, {
              model: IMAGE_MODEL,
              stream: false,
              ...(job.frame_a_id ? { previous_interaction_id: job.frame_a_id } : {}),
              input: [...(job.frame_a_id ? [] : [{ type: 'image', data: job.frame_b!, mime_type: b64Mime(job.frame_b!) }]), { type: 'text', text: frameStandFromBottomPrompt(spec, frameFeedback(job.feedback, 'a')) }],
              response_format: { type: 'image', aspect_ratio: '16:9', image_size: '1K' },
            }));
            const out = findOutput(r, 'image');
            if (!out?.data) throw new Error(`nessuna immagine: ${summarize(r)}`);
            this.updJob(spec.id, { frame_a: out.data, stage: 'frames_qc', cost: job.cost + COST.image, error: null }, now);
            return [`${tag}: fotogramma di partenza pronto (da quello in basso)`];
          }
          // senza manichino: primo tentativo = modifica di A; rifacimenti = foto nuova con A come riferimento
          const edit = !!job.frame_a_id && job.frame_tries === 0;
          const r = await this.paidVideo(COST.image, () => interact(this.fetcher, key, {
            model: IMAGE_MODEL,
            stream: false,
            ...(edit ? { previous_interaction_id: job.frame_a_id } : {}),
            input: [...(edit ? [] : [{ type: 'image', data: job.frame_a!, mime_type: b64Mime(job.frame_a!) }]), { type: 'text', text: frameBPrompt(spec, frameFeedback(job.feedback, 'b'), !edit) }],
            response_format: { type: 'image', aspect_ratio: '16:9', image_size: '1K' },
          }));
          const out = findOutput(r, 'image');
          if (!out?.data) throw new Error(`nessuna immagine: ${summarize(r)}`);
          this.updJob(spec.id, { frame_b: out.data, stage: 'frames_qc', cost: job.cost + COST.image, error: null }, now);
          return [`${tag}: fotogramma del punto più basso pronto`];
        }
        case 'frames_qc': {
          await this.saveReview(`${spec.id}-A-${job.frame_tries}.jpg`, job.frame_a!);
          if (job.frame_b !== job.frame_a) await this.saveReview(`${spec.id}-B-${job.frame_tries}.jpg`, job.frame_b!);
          const qc = await this.qcImages(keys, [...this.photos(), { mime: b64Mime(job.frame_a!), data: job.frame_a! }, { mime: b64Mime(job.frame_b!), data: job.frame_b! }], framesQcPrompt(spec, this.photoCount() > 0));
          const tries = job.frame_tries + 1;
          // redo "none": il revisore non vuole rifare nulla (i punteggi restano spesso ~0,7 anche su fotogrammi buoni)
          const ok = qcPass(qc) || (qc.redo === 'none' && qcScore(qc) >= 0.65);
          if (ok || tries >= 3) {
            this.updJob(spec.id, { stage: 'video', frame_tries: tries, qc: JSON.stringify({ frames: qc }), feedback: '', cost: job.cost + COST.check }, now);
            return [`${tag}: fotogrammi ${ok ? 'approvati' : 'accettati dopo 3 tentativi'} (${qcScore(qc).toFixed(2)})`];
          }
          // si rifà solo il fotogramma sbagliato (B parte da A, quindi se A è sbagliato si rifanno entrambi)
          const poseFirst = !!POSES[`${spec.id}-bottom`] && spec.phases.length > 1;
          // senza manichino B nasce da A; con il manichino A nasce da B: si rifà solo il fotogramma "derivato" quando basta
          const redoOnlyDerived = poseFirst ? qc.redo === 'A' : qc.redo === 'B' && spec.phases.length > 1;
          const redoB = redoOnlyDerived;
          this.updJob(spec.id, { stage: redoOnlyDerived ? 'frame_b' : 'frame_a', frame_tries: tries, qc: JSON.stringify({ frames: qc }), feedback: JSON.stringify({ a: qc.issuesA?.join('; ') ?? '', b: qc.issuesB?.join('; ') ?? '' }), cost: job.cost + COST.check }, now);
          return [`${tag}: fotogrammi da rifare (${qcScore(qc).toFixed(2)}, rifaccio ${redoB ? (poseFirst ? 'A' : 'B') : 'A e B'}) ${JSON.stringify(qc)}`];
        }
        case 'video': {
          const a = { type: 'image', data: job.frame_a!, mime_type: b64Mime(job.frame_a!) };
          const b = { type: 'image', data: job.frame_b!, mime_type: b64Mime(job.frame_b!) };
          const moving = spec.phases.length > 1;
          // movimento (V3): prima la discesa A→B da 3 s, poi in video_poll l'estensione B→A da 3 s
          const secs = moving ? 3 : 4;
          const r = await this.paidVideo(secs * COST.videoPerSec, () => interact(this.fetcher, key, {
            model: VIDEO_MODEL,
            background: true,
            input: [...(moving ? [a, b] : [a]), { type: 'text', text: moving ? videoPromptDescent(spec, job.feedback) : videoPromptOmni(spec, job.feedback) }],
            response_format: { type: 'video', aspect_ratio: '16:9', duration: `${secs}s`, resolution: '720p', delivery: 'uri' },
          }));
          if (!r.id) throw new Error(`nessun id: ${summarize(r)}`);
          this.updJob(spec.id, { stage: 'video_poll', interaction_id: String(r.id), video_part: 0, cost: job.cost + secs * COST.videoPerSec, next_at: now + 60_000, error: null }, now);
          return [`${tag}: video in generazione${moving ? ' (discesa)' : ''}`];
        }
        case 'video_poll': {
          const r = await getInteraction(this.fetcher, key, job.interaction_id!);
          const st = interactionStatus(r);
          if (st === 'queued' || st === 'in_progress' || st === '') {
            this.updJob(spec.id, { next_at: now + 60_000 }, now);
            return [`${tag}: ancora in generazione (${st || '?'})`];
          }
          if (st !== 'completed') throw new Error(`generazione ${st}: ${summarize(r)}`);
          const out = findOutput(r, 'video');
          let bytes: ArrayBuffer | null = null;
          if (out?.data) bytes = Uint8Array.from(atob(out.data), (c) => c.charCodeAt(0)).buffer;
          else if (out?.uri) {
            for (const u of [out.uri, `${out.uri}${out.uri.includes('?') ? '&' : '?'}alt=media`]) {
              const d = await this.fetcher(u, { headers: { 'x-goog-api-key': key } });
              const buf = d.ok ? await d.arrayBuffer() : null;
              if (buf && buf.byteLength > 10_000) {
                bytes = buf;
                break;
              }
            }
          }
          if (!bytes) throw new Error(`video non scaricabile: ${summarize(r)}`);
          if (spec.phases.length > 1 && !job.video_part) {
            // V3: discesa pronta (copia di revisione), ora l'estensione con la risalita
            await this.saveReview(`${spec.id}-discesa-${job.video_tries + 1}-${now}.mp4`, bytesToBase64(bytes));
            const a = { type: 'image', data: job.frame_a!, mime_type: b64Mime(job.frame_a!) };
            const ext = await this.paidVideo(3 * COST.videoPerSec, () => interact(this.fetcher, key, {
              model: VIDEO_MODEL,
              background: true,
              previous_interaction_id: job.interaction_id,
              input: [a, { type: 'text', text: videoPromptAscent(spec, job.feedback) }],
              response_format: { type: 'video', aspect_ratio: '16:9', duration: '3s', resolution: '720p', delivery: 'uri' },
            }));
            if (!ext.id) throw new Error(`estensione senza id: ${summarize(ext)}`);
            this.updJob(spec.id, { interaction_id: String(ext.id), video_part: 1, cost: job.cost + 3 * COST.videoPerSec, next_at: now + 60_000, error: null }, now);
            return [`${tag}: discesa pronta (${Math.round(bytes.byteLength / 1024)} KB), estensione con la risalita in generazione`];
          }
          const k = `ex:${spec.id}`;
          const PART = 1_400_000;
          for (let i = 0; i * PART < bytes.byteLength; i++) this.putVideoPart(k, i, bytes.slice(i * PART, (i + 1) * PART));
          await this.saveReview(`${spec.id}-video-${job.video_tries + 1}-${now}.mp4`, bytesToBase64(bytes));
          this.updJob(spec.id, { stage: 'video_qc', video_tries: job.video_tries + 1, error: null }, now);
          return [`${tag}: video scaricato (${Math.round(bytes.byteLength / 1024)} KB), lo controllo`];
        }
        case 'video_qc': {
          const v = this.video(`ex:${spec.id}`);
          if (!v) throw new Error('video mancante');
          const uri = await this.uploadToGemini(v.buffer as ArrayBuffer, keys);
          const body = await this.gemini(keys, {
            contents: [{ role: 'user', parts: [{ fileData: { fileUri: uri, mimeType: 'video/mp4' } }, ...this.photos().slice(0, 2).map((i) => ({ inlineData: { mimeType: i.mime, data: i.data } })), { text: videoQcPrompt(spec) }] }],
            generationConfig: { temperature: 0, responseMimeType: 'application/json' },
          });
          const qc = parseQc(geminiText(body));
          const prev = job.qc ? (JSON.parse(job.qc) as Record<string, unknown>) : {};
          const allQc = JSON.stringify({ ...prev, [`video${job.video_tries}`]: qc });
          if (qcPass(qc)) {
            this.updJob(spec.id, { stage: 'done', qc: allQc, cost: job.cost + COST.check }, now);
            console.log(`library: VIDEO PRONTO ${spec.id} ${JSON.stringify(qc)}`);
            return [`${tag}: PRONTO (${qcScore(qc).toFixed(2)})`];
          }
          if (job.video_tries >= 2) {
            this.updJob(spec.id, { stage: 'review', qc: allQc, cost: job.cost + COST.check, error: qc.issues.join('; ') }, now);
            return [`${tag}: dopo 2 video non perfetto, da rivedere: ${qc.issues.join('; ')}`];
          }
          this.updJob(spec.id, { stage: 'video', video_part: 0, qc: allQc, feedback: qc.issues.join('; '), cost: job.cost + COST.check }, now);
          return [`${tag}: video da rifare (${qcScore(qc).toFixed(2)}): ${qc.issues.join('; ')}`];
        }
        default:
          return [];
      }
    } catch (e) {
      const err = e as Error & { status?: number };
      const msg = (err.message ?? String(e)).slice(0, 800);
      // 402 = crediti prepagati Gemini finiti: pausa, riparte da sola dopo la ricarica (riprova ogni 30 min, senza contare come errore)
      if (err.status === 402) {
        this.updJob(spec.id, { error: `crediti Gemini esauriti: ${msg.slice(0, 200)}`, next_at: now + 30 * 60_000 }, now);
        return [`${tag}: in pausa, crediti Gemini esauriti (riprovo tra 30 min)`];
      }
      const transient = err.status === 429 || (err.status ?? 0) >= 500;
      const fails = (job.error?.match(/^\[(\d+)\]/)?.[1] ? Number(job.error.match(/^\[(\d+)\]/)![1]) : 0) + 1;
      const stop = !transient && fails >= 3;
      this.updJob(spec.id, { error: `[${fails}] ${msg}`, next_at: now + (transient ? 10 : 2) * 60_000, ...(stop ? { stage: 'error' as Stage } : {}) }, now);
      return [`${tag}: errore in ${job.stage}${stop ? ' (fermo)' : ''}: ${msg}`];
    }
  }

  // ---- video dell'utente (mp4 a pezzi da ≤1,5 MB: una riga SQLite tiene max 2 MB) ---------

  private videoTable() {
    this.sql.exec('CREATE TABLE IF NOT EXISTS user_videos (ex_key TEXT NOT NULL, part INTEGER NOT NULL, data BLOB NOT NULL, updated_at INTEGER NOT NULL, PRIMARY KEY (ex_key, part))');
  }

  /** Salva un pezzo del video; il pezzo 0 cancella il video precedente. Max 30 MB in tutto. */
  putVideoPart(key: string, part: number, bytes: ArrayBuffer) {
    if (!/^ex:[a-z0-9-]{1,60}$/.test(key) || !Number.isInteger(part) || part < 0 || part > 19) throw new Error('Video non valido');
    if (bytes.byteLength === 0 || bytes.byteLength > 1_500_000) throw new Error('Pezzo di video troppo grande');
    this.videoTable();
    if (part === 0) {
      const head = new Uint8Array(bytes.slice(4, 8));
      if (String.fromCharCode(...head) !== 'ftyp') throw new Error('Serve un video MP4 o MOV');
      this.sql.exec('DELETE FROM user_videos WHERE ex_key = ?', key);
    }
    this.sql.exec('INSERT OR REPLACE INTO user_videos (ex_key, part, data, updated_at) VALUES (?, ?, ?, ?)', key, part, bytes, Date.now());
  }

  video(key: string): Uint8Array | null {
    this.videoTable();
    const parts = this.sql.exec<{ data: ArrayBuffer }>('SELECT data FROM user_videos WHERE ex_key = ? ORDER BY part', key).toArray();
    if (!parts.length) return null;
    const out = new Uint8Array(parts.reduce((n, p) => n + p.data.byteLength, 0));
    let off = 0;
    for (const p of parts) {
      out.set(new Uint8Array(p.data), off);
      off += p.data.byteLength;
    }
    return out;
  }

  deleteVideo(key: string) {
    this.videoTable();
    this.sql.exec('DELETE FROM user_videos WHERE ex_key = ?', key);
  }

  /** Esercizi con un video dell'utente: chiave → data di aggiornamento. */
  videoKeys(): Record<string, number> {
    this.videoTable();
    return Object.fromEntries(
      this.sql.exec<{ ex_key: string; t: number }>('SELECT ex_key, MAX(updated_at) AS t FROM user_videos GROUP BY ex_key').toArray().map((r) => [r.ex_key, r.t]),
    );
  }

  /** Esercizi per cui l'utente ha caricato immagini: chiave → numero di fotogrammi. */
  frameCounts(): Record<string, number> {
    return Object.fromEntries(
      this.sql.exec<{ ex_key: string; n: number }>('SELECT ex_key, COUNT(*) AS n FROM user_frames GROUP BY ex_key').toArray().map((r) => [r.ex_key, r.n]),
    );
  }

  /** Risposta allo strumento search_library del coach: scheda dell'esercizio (se c'è) + consigli. */
  searchForCoach(query: string, area?: Area): string {
    const sheet = this.sheet([query]);
    const tips = this.search(query, area);
    return [sheet ? formatSheetForCoach(sheet) : '', formatTipsForCoach(tips)].filter(Boolean).join('\n\n');
  }

  /** Chiamata a Gemini registrata nella spesa del mese: prenota il caso peggiore, poi il costo dai token reali. */
  private async gemini(keys: LibraryKeys, request: unknown): Promise<unknown> {
    const r = this.spend?.charge('gemini', GEMINI_WORST_CASE_USD);
    try {
      const body = await this.geminiCall(keys, request);
      if (r) this.spend!.settle(r, geminiCost((body as { usageMetadata?: Parameters<typeof geminiCost>[0] }).usageMetadata));
      return body;
    } catch (e) {
      if (r) this.spend!.settle(r, 0);
      throw e;
    }
  }

  /** Chiamata a Gemini; se il modello non esiste più ne sceglie un altro e riprova una volta. */
  private async geminiCall(keys: LibraryKeys, request: unknown, retried = false): Promise<unknown> {
    const model = keys.geminiModel || DEFAULT_GEMINI_MODEL;
    const base = this.envKeys.geminiBase ?? GEMINI;
    const res = await this.fetcher(`${base}/models/${model}:generateContent`, {
      method: 'POST',
      headers: { 'content-type': 'application/json', 'x-goog-api-key': keys.geminiKey! },
      body: JSON.stringify(request),
    });
    const body = (await res.json().catch(() => ({}))) as { error?: { message?: string } };
    if (res.ok) return body;
    const msg = body.error?.message ?? 'errore';
    const modelGone = res.status === 404 || (res.status === 400 && /model/i.test(msg) && /not (found|supported|available)|no longer/i.test(msg));
    if (modelGone && !retried) {
      const next = await this.pickModel(keys, model);
      if (next) return this.geminiCall({ ...keys, geminiModel: next }, request, true);
    }
    if (res.status >= 500 && !retried) {
      // modello sovraccarico: prova fino a 3 altri flash (prima i "lite", meno richiesti), senza cambiarlo per sempre
      const tried: string[] = [];
      for (const alt of await this.altModels(keys, model)) {
        const r = await this.fetcher(`${base}/models/${alt}:generateContent`, {
          method: 'POST',
          headers: { 'content-type': 'application/json', 'x-goog-api-key': keys.geminiKey! },
          body: JSON.stringify(request),
        });
        const b = (await r.json().catch(() => ({}))) as { error?: { message?: string } };
        if (r.ok) {
          console.log(`library: ${model} occupato, usato ${alt}`);
          return b;
        }
        tried.push(`${alt} ${r.status}`);
        if (r.status < 500 && r.status !== 404) break;
      }
      if (tried.length) console.log(`library: anche le alternative hanno fallito: ${tried.join(', ')}`);
    }
    const e = new Error(`Gemini ${res.status} (${model}): ${msg}`) as Error & { status?: number };
    e.status = res.status;
    throw e;
  }

  /** Altri modelli flash da provare quando quello scelto è sovraccarico: prima i lite, dal più nuovo. */
  private async altModels(keys: LibraryKeys, current: string): Promise<string[]> {
    const res = await this.fetcher(`${this.envKeys.geminiBase ?? GEMINI}/models?pageSize=1000`, { headers: { 'x-goog-api-key': keys.geminiKey! } });
    if (!res.ok) return [];
    const list = ((await res.json()) as { models?: { name: string; supportedGenerationMethods?: string[] }[] }).models ?? [];
    const out: string[] = [];
    let rest = list.filter((m) => m.name.replace(/^models\//, '') !== current);
    for (let i = 0; i < 6; i++) {
      const n = chooseFlashModel(rest);
      if (!n) break;
      out.push(n);
      rest = rest.filter((m) => m.name.replace(/^models\//, '') !== n);
    }
    return [...out.filter((n) => n.includes('lite')), ...out.filter((n) => !n.includes('lite'))].slice(0, 3);
  }

  /** Elenca i modelli disponibili per la chiave e salva il miglior "flash". */
  private async pickModel(keys: LibraryKeys, current: string): Promise<string | null> {
    const res = await this.fetcher(`${this.envKeys.geminiBase ?? GEMINI}/models?pageSize=1000`, { headers: { 'x-goog-api-key': keys.geminiKey! } });
    if (!res.ok) return null;
    const list = ((await res.json()) as { models?: { name: string; supportedGenerationMethods?: string[] }[] }).models ?? [];
    const next = chooseFlashModel(list.filter((m) => m.name.replace(/^models\//, '') !== current));
    if (!next) return null;
    await this.storage.put('lib:model', next);
    // i video falliti per il modello sbagliato tornano in coda
    this.sql.exec(`UPDATE lib_items SET status = 'queued', attempts = 0, error = NULL WHERE status = 'error' AND error LIKE 'Gemini 404%'`);
    console.log(`library: modello Gemini ${current} non disponibile, passo a ${next}`);
    return next;
  }

  // ---- ricerca mirata: i video di tecnica di un esercizio ---------------------------------

  /** Chiede di preparare la scheda di un esercizio che non ce l'ha (al massimo una volta a settimana). */
  requestResearch(name: string, now = Date.now(), force = false): { queued: boolean; status: string } {
    const clean = name.replace(/\s+/g, ' ').trim().slice(0, 80);
    const key = exerciseKey(clean);
    if (key.length < 3) return { queued: false, status: 'nome non valido' };
    const r = this.sql.exec<{ requested_at: number; done_at: number | null }>('SELECT requested_at, done_at FROM lib_research WHERE ex_key = ?', key).toArray()[0];
    if (r && !force && now - r.requested_at < 7 * 24 * 3600_000) return { queued: false, status: r.done_at ? 'già cercato' : 'in coda' };
    this.sql.exec(
      `INSERT INTO lib_research (ex_key, name, requested_at) VALUES (?, ?, ?)
       ON CONFLICT(ex_key) DO UPDATE SET name = excluded.name, requested_at = excluded.requested_at, done_at = NULL, result = NULL`,
      key,
      clean,
      now,
    );
    return { queued: true, status: 'in coda' };
  }

  researchStatus(name: string): { name: string; requestedAt: number; doneAt: number | null; result: unknown } | null {
    const r = this.sql
      .exec<{ name: string; requested_at: number; done_at: number | null; result: string | null }>('SELECT * FROM lib_research WHERE ex_key = ?', exerciseKey(name))
      .toArray()[0];
    return r ? { name: r.name, requestedAt: r.requested_at, doneAt: r.done_at, result: r.result ? JSON.parse(r.result) : null } : null;
  }

  /** Cerca su YouTube i video di tecnica dei creator fidati e li mette in coda con priorità alta. */
  private async researchNext(now: number): Promise<string[]> {
    const job = this.sql
      .exec<{ ex_key: string; name: string }>('SELECT ex_key, name FROM lib_research WHERE done_at IS NULL ORDER BY requested_at LIMIT 1')
      .toArray()[0];
    if (!job) return [];
    const sources = this.sources().filter((s) => s.enabled && s.youtubeChannelId);
    const trusted = new Map(sources.map((s) => [s.youtubeChannelId!, s]));
    // una ricerca generica + una per i creator più adatti (forza/riabilitazione prima)
    const queries = [`${job.name} technique how to`, ...sources.slice(0, 7).map((s) => `${s.name.replace(/\(.*?\)/g, '')} ${job.name}`)];
    const found: ReturnType<typeof parseYoutubeSearch> = [];
    let failures = 0;
    for (const q of queries) {
      const res = await this.fetcher(`${this.envKeys.youtubeBase ? `${this.envKeys.youtubeBase}/search` : 'https://www.youtube.com/results'}?search_query=${encodeURIComponent(q)}&hl=en&gl=US`, {
        headers: { 'accept-language': 'en-US,en;q=0.9', cookie: 'CONSENT=YES+1; SOCS=CAI', 'user-agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36' },
      }).catch(() => null);
      if (!res?.ok) {
        failures++;
        continue;
      }
      found.push(...parseYoutubeSearch(await res.text()));
    }
    const seen = new Set(this.sql.exec<{ id: string }>('SELECT id FROM lib_items').toArray().map((r) => r.id));
    const picked = pickResearch(found, new Set(trusted.keys()), job.name, seen, 4);
    // video già analizzati sullo stesso esercizio: tornano in coda solo se servono per il target
    for (const v of picked) {
      this.addItem({
        id: `yt:${v.videoId}`,
        platform: 'youtube',
        url: `https://www.youtube.com/watch?v=${v.videoId}`,
        sourceId: trusted.get(v.channelId)?.id ?? null,
        title: v.title,
        priority: 9,
        status: 'queued',
        durationSec: v.durationSec,
      });
      this.sql.exec('UPDATE lib_items SET target = ? WHERE id = ?', job.name, `yt:${v.videoId}`);
    }
    const result = { searched: queries.length, failures, results: found.length, picked: picked.map((v) => ({ id: v.videoId, title: v.title, creator: trusted.get(v.channelId)?.name })) };
    this.sql.exec('UPDATE lib_research SET done_at = ?, result = ? WHERE ex_key = ?', now, JSON.stringify(result), job.ex_key);
    return [`Ricerca "${job.name}": ${found.length} risultati, ${picked.length} video in coda (${picked.map((v) => trusted.get(v.channelId)?.name).join(', ')})${failures ? `, ${failures} ricerche fallite` : ''}`];
  }

  // ---- Instagram e TikTok (Apify) -----------------------------------------------------

  private async apify(path: string, keys: LibraryKeys, init: RequestInit = {}): Promise<unknown> {
    const res = await this.fetcher(`${this.envKeys.apifyBase ?? APIFY}${path}`, {
      ...init,
      headers: { authorization: `Bearer ${keys.apifyToken}`, 'content-type': 'application/json', ...(init.headers ?? {}) },
    });
    const body = (await res.json().catch(() => ({}))) as { error?: { message?: string } };
    if (!res.ok) throw new Error(`Apify ${res.status}: ${body.error?.message ?? 'errore'}`);
    return body;
  }

  /** Due volte a settimana: una run Apify per piattaforma con tutti i creator, poi mette in coda i reel migliori. */
  private async discoverSocial(keys: LibraryKeys, now: number): Promise<string[]> {
    if (!keys.apifyToken) return [];
    const log: string[] = [];
    for (const platform of ['instagram', 'tiktok'] as SocialPlatform[]) {
      const key = `lib:social:${platform}`;
      const st = (await this.storage.get<SocialState>(key)) ?? { next: 0 };
      try {
        if (st.runId) {
          const run = ((await this.apify(`/actor-runs/${st.runId}`, keys)) as { data?: { status?: string; defaultDatasetId?: string } }).data ?? {};
          if (run.status === 'SUCCEEDED') {
            const items = (await this.apify(`/datasets/${run.defaultDatasetId ?? st.datasetId}/items?clean=true&format=json`, keys)) as unknown[];
            const posts = parseApifyPosts(platform, Array.isArray(items) ? items : []);
            const seen = new Set(this.sql.exec<{ id: string }>('SELECT id FROM lib_items WHERE platform = ?', platform).toArray().map((r) => r.id));
            const picked = pickSocial(posts, seen, SOCIAL_PICK);
            for (const p of picked) {
              this.addItem({
                id: p.id,
                platform,
                url: p.url,
                sourceId: this.sourceForHandle(platform, p.handle),
                title: p.caption.split('\n')[0].slice(0, 140) || `Reel di @${p.handle}`,
                published: p.published,
                priority: 6, // i link ai video scadono: prima dei video YouTube
                status: 'queued',
                durationSec: p.durationSec ?? undefined,
              });
              if (p.mediaUrl) this.sql.exec('UPDATE lib_items SET media = ? WHERE id = ?', p.mediaUrl, p.id);
            }
            log.push(`${platform}: ${posts.length} post trovati, ${picked.length} in coda`);
            await this.storage.put(key, { next: now + SOCIAL_EVERY_MS } satisfies SocialState);
          } else if (run.status && !['READY', 'RUNNING'].includes(run.status)) {
            await this.storage.put(key, { next: now + 6 * 3600_000, error: `run ${run.status}` } satisfies SocialState);
            log.push(`${platform}: run Apify ${run.status}, riprovo tra 6 ore`);
          } else if (now - (st.startedAt ?? now) > 30 * 60_000) {
            await this.storage.put(key, { next: now + 3600_000, error: 'run troppo lunga' } satisfies SocialState);
          }
          continue;
        }
        if (st.next > now) continue;
        const handles = [
          ...new Set(
            this.sources()
              .filter((s) => s.enabled)
              .map((s) => s[platform])
              .filter((h): h is string => !!h),
          ),
        ];
        if (!handles.length) {
          await this.storage.put(key, { next: now + SOCIAL_EVERY_MS } satisfies SocialState);
          continue;
        }
        const actor = platform === 'instagram' ? APIFY_INSTAGRAM : APIFY_TIKTOK;
        const run = ((await this.apify(`/acts/${actor}/runs?maxTotalChargeUsd=0.5`, keys, {
          method: 'POST',
          body: JSON.stringify(apifyInput(platform, handles, SOCIAL_PER_PROFILE)),
        })) as { data?: { id?: string; defaultDatasetId?: string } }).data;
        if (!run?.id) throw new Error('Apify: run non avviata');
        await this.storage.put(key, { next: now + SOCIAL_EVERY_MS, runId: run.id, datasetId: run.defaultDatasetId, startedAt: now } satisfies SocialState);
        log.push(`${platform}: cerco i nuovi post di ${handles.length} creator`);
      } catch (e) {
        await this.storage.put(key, { next: now + 6 * 3600_000, error: (e as Error).message } satisfies SocialState);
        log.push(`${platform}: ${(e as Error).message}`);
      }
    }
    return log;
  }

  private sourceForHandle(platform: SocialPlatform, handle: string): string | null {
    const h = handle.toLowerCase();
    return this.sources().find((s) => s[platform]?.toLowerCase() === h)?.id ?? null;
  }

  /** Scarica il video del post (se il link è scaduto lo riprende da Apify) e lo fa analizzare a Gemini. */
  private async analyzeSocial(item: ItemRow & { media?: string | null }, keys: LibraryKeys, ctx: { creator?: string; title?: string; note?: string; target?: string }) {
    const platform = item.platform as SocialPlatform;
    let video = item.media ? await this.download(item.media, keys) : null;
    if (!video) {
      const actor = platform === 'instagram' ? APIFY_INSTAGRAM : APIFY_TIKTOK;
      const items = (await this.apify(`/acts/${actor}/run-sync-get-dataset-items?timeout=180&maxTotalChargeUsd=0.05`, keys, {
        method: 'POST',
        body: JSON.stringify(apifySingleInput(platform, item.url)),
      })) as unknown[];
      const post = parseApifyPosts(platform, Array.isArray(items) ? items : [])[0];
      if (!post?.mediaUrl) throw new Error('Video non trovato (post privato, rimosso o non è un video)');
      this.sql.exec(
        `UPDATE lib_items SET media = ?, title = CASE WHEN title = '' THEN ? ELSE title END, source_id = COALESCE(source_id, ?) WHERE id = ?`,
        post.mediaUrl,
        post.caption.split('\n')[0].slice(0, 140),
        this.sourceForHandle(platform, post.handle),
        item.id,
      );
      if (!ctx.title) ctx.title = post.caption.slice(0, 300);
      video = await this.download(post.mediaUrl, keys);
      if (!video) throw new Error('Non riesco a scaricare il video');
    }
    const prompt = ANALYSIS_PROMPT({ ...ctx, title: ctx.title });
    const part = video.byteLength <= INLINE_MAX ? { base64: bytesToBase64(video), mime: 'video/mp4' } : { fileUri: await this.uploadToGemini(video, keys), mime: 'video/mp4' };
    const body = await this.gemini(keys, geminiVideoRequest(part, prompt));
    const text = geminiText(body);
    if (!text) throw new Error('Gemini: risposta vuota');
    return parseAnalysis(text);
  }

  private async download(url: string, keys: LibraryKeys): Promise<ArrayBuffer | null> {
    const headers: Record<string, string> = { 'user-agent': 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Mobile/15E148' };
    if (url.startsWith('https://api.apify.com/')) headers.authorization = `Bearer ${keys.apifyToken}`;
    const res = await this.fetcher(url, { headers }).catch(() => null);
    if (!res?.ok) return null;
    const len = Number(res.headers.get('content-length') ?? 0);
    if (len > VIDEO_MAX) throw new Error('Video troppo grande');
    const buf = await res.arrayBuffer();
    return buf.byteLength > 10_000 ? buf : null;
  }

  /** Files API di Gemini (video oltre ~18 MB): upload resumable e attesa dello stato ACTIVE. */
  private async uploadToGemini(video: ArrayBuffer, keys: LibraryKeys): Promise<string> {
    const base = (this.envKeys.geminiBase ?? GEMINI).replace('/v1beta', '');
    const start = await this.fetcher(`${base}/upload/v1beta/files`, {
      method: 'POST',
      headers: {
        'x-goog-api-key': keys.geminiKey!,
        'X-Goog-Upload-Protocol': 'resumable',
        'X-Goog-Upload-Command': 'start',
        'X-Goog-Upload-Header-Content-Length': String(video.byteLength),
        'X-Goog-Upload-Header-Content-Type': 'video/mp4',
        'content-type': 'application/json',
      },
      body: JSON.stringify({ file: { display_name: 'reel' } }),
    });
    const uploadUrl = start.headers.get('x-goog-upload-url');
    if (!uploadUrl) throw new Error(`Gemini upload ${start.status}`);
    const up = await this.fetcher(uploadUrl, {
      method: 'POST',
      headers: { 'X-Goog-Upload-Offset': '0', 'X-Goog-Upload-Command': 'upload, finalize' },
      body: video,
    });
    let file = ((await up.json().catch(() => ({}))) as { file?: { name: string; uri: string; state?: string } }).file;
    if (!file) throw new Error(`Gemini upload ${up.status}`);
    for (let i = 0; i < 20 && file.state === 'PROCESSING'; i++) {
      await new Promise((r) => setTimeout(r, 3000));
      const g: Response = await this.fetcher(`${this.envKeys.geminiBase ?? GEMINI}/${file.name}`, { headers: { 'x-goog-api-key': keys.geminiKey! } });
      file = ((await g.json().catch(() => ({}))) as { name: string; uri: string; state?: string }) ?? file;
    }
    if (file.state !== 'ACTIVE') throw new Error(`Gemini: file ${file.state ?? 'sconosciuto'}`);
    return file.uri;
  }

  async analyzeYoutube(url: string, keys: LibraryKeys, ctx: { creator?: string; title?: string; note?: string; target?: string }, lowRes = false) {
    const body = await this.gemini(keys, geminiRequest(url, ANALYSIS_PROMPT(ctx), { lowRes }));
    const text = geminiText(body);
    if (!text) throw new Error('Gemini: risposta vuota (video privato, troppo lungo o bloccato?)');
    return parseAnalysis(text);
  }

  // ---- trascrizioni integrali di un creator -----------------------------------------

  /** Mette in coda TUTTI i video di un creator (YouTube + reel Instagram). Ripetibile: aggiunge solo i nuovi. */
  transcribeCreator(job: TranscribeJob, opts: { igLimit?: number; now?: number } = {}) {
    const now = opts.now ?? Date.now();
    const igLimit = Math.max(1, Math.min(2000, Math.round(opts.igLimit ?? 1000)));
    this.sql.exec(
      `INSERT INTO tr_jobs (id, data, created, yt_state, ig_state) VALUES (?, ?, ?, ?, ?)
       ON CONFLICT(id) DO UPDATE SET data = excluded.data, yt_state = excluded.yt_state, ig_state = excluded.ig_state`,
      job.id,
      JSON.stringify(job),
      now,
      JSON.stringify(job.youtube ? { todo: true } : {}),
      JSON.stringify(job.instagram ? { todo: true, limit: igLimit } : {}),
    );
    return this.transcribeStatus(job.id);
  }

  transcribeStatus(creator?: string) {
    const jobs = this.sql
      .exec<{ id: string; data: string; created: number; yt_state: string; ig_state: string }>(
        `SELECT * FROM tr_jobs ${creator ? 'WHERE id = ?' : ''} ORDER BY created`,
        ...(creator ? [creator] : []),
      )
      .toArray();
    return jobs.map((j) => {
      const counts = this.sql
        .exec<{ platform: string; status: string; n: number; minutes: number; words: number; tokens_in: number; tokens_out: number }>(
          `SELECT platform, status, COUNT(*) AS n, ROUND(SUM(COALESCE(duration_sec, 0)) / 60.0) AS minutes, SUM(COALESCE(words, 0)) AS words,
             SUM(tokens_in) AS tokens_in, SUM(tokens_out) AS tokens_out
           FROM tr_items WHERE creator = ? GROUP BY platform, status`,
          j.id,
        )
        .toArray();
      const errors = this.sql
        .exec<{ id: string; title: string; error: string; attempts: number; status: string }>(
          `SELECT id, title, error, attempts, status FROM tr_items WHERE creator = ? AND error IS NOT NULL AND status != 'duplicate' ORDER BY status, id LIMIT 50`,
          j.id,
        )
        .toArray();
      return {
        job: JSON.parse(j.data) as TranscribeJob,
        youtube: JSON.parse(j.yt_state),
        instagram: JSON.parse(j.ig_state),
        counts,
        errors,
      };
    });
  }

  /** Esporta le trascrizioni finite (a pagine). */
  transcripts(creator: string, offset = 0, limit = 50) {
    return this.sql
      .exec<Record<string, SqlStorageValue>>(
        `SELECT id, platform, url, title, caption, published, duration_sec, views, words, truncated, text, done_at
         FROM tr_items WHERE creator = ? AND status = 'done' ORDER BY published, id LIMIT ? OFFSET ?`,
        creator,
        Math.max(1, Math.min(200, limit)),
        Math.max(0, offset),
      )
      .toArray();
  }

  /** Rimette in coda i video in errore (o tutti, con all=true: ritrascrive da capo). */
  transcribeRetry(creator: string, all = false) {
    this.sql.exec(
      `UPDATE tr_items SET status = 'queued', attempts = 0, error = NULL, parts = '[]', next_seg = 0
       WHERE creator = ? AND ${all ? "status IN ('done', 'error')" : "status = 'error'"}`,
      creator,
    );
    return this.transcribeStatus(creator);
  }

  /** Un passo della coda trascrizioni (cron ogni minuto): elenca i video dei job nuovi e trascrive un segmento. */
  async transcribeTick(now = Date.now()): Promise<string[]> {
    const lock = (await this.storage.get<number>('tr:lock')) ?? 0;
    if (lock > now) return [];
    if (!this.budgetLeft()) return ['tetto mensile della spesa AI raggiunto: trascrizioni in pausa'];
    await this.storage.put('tr:lock', now + 12 * 60_000);
    const log: string[] = [];
    try {
      const keys = await this.keys();
      log.push(...(await this.transcribeDiscover(keys, now)));
      log.push(...(await this.transcribeNext(keys, now)));
    } catch (e) {
      log.push(`errore: ${String(e)}`);
    } finally {
      await this.storage.put('tr:last', { at: now, log: log.slice(0, 10) });
      await this.storage.put('tr:lock', 0);
    }
    return log;
  }

  private async transcribeDiscover(keys: LibraryKeys, now: number): Promise<string[]> {
    const log: string[] = [];
    const jobs = this.sql.exec<{ id: string; data: string; yt_state: string; ig_state: string }>('SELECT * FROM tr_jobs').toArray();
    for (const j of jobs) {
      const job = JSON.parse(j.data) as TranscribeJob;
      const yt = JSON.parse(j.yt_state) as { todo?: boolean; error?: string; found?: number; channelId?: string; at?: number; retryAt?: number };
      if (yt.todo && job.youtube && (yt.retryAt ?? 0) <= now) {
        try {
          const { channelId, videos, via } = await this.ytAllUploads(job.youtube, keys.youtubeKey);
          for (const v of videos) {
            this.sql.exec(
              `INSERT OR IGNORE INTO tr_items (creator, id, platform, url, title, published, duration_sec, views, added_at)
               VALUES (?, ?, 'youtube', ?, ?, ?, ?, ?, ?)`,
              job.id,
              `yt:${v.videoId}`,
              `https://www.youtube.com/watch?v=${v.videoId}`,
              v.title,
              v.published,
              v.durationSec ?? null,
              v.views ?? null,
              now,
            );
          }
          this.sql.exec('UPDATE tr_jobs SET yt_state = ? WHERE id = ?', JSON.stringify({ found: videos.length, channelId, via, at: now }), j.id);
          log.push(`trascrizioni ${job.name}: ${videos.length} video YouTube in coda (${via})`);
        } catch (e) {
          this.sql.exec('UPDATE tr_jobs SET yt_state = ? WHERE id = ?', JSON.stringify({ todo: true, error: (e as Error).message, retryAt: now + 30 * 60_000 }), j.id);
          log.push(`trascrizioni ${job.name}: YouTube ${(e as Error).message}`);
        }
      }
      const ig = JSON.parse(j.ig_state) as SocialState & { todo?: boolean; limit?: number; found?: number; at?: number };
      if (ig.todo && job.instagram && keys.apifyToken && (ig.next ?? 0) <= now) {
        try {
          if (!ig.runId) {
            const run = ((await this.apify(`/acts/${APIFY_INSTAGRAM}/runs?maxTotalChargeUsd=3`, keys, {
              method: 'POST',
              body: JSON.stringify({ username: [job.instagram], resultsLimit: ig.limit ?? 1000 }),
            })) as { data?: { id?: string; defaultDatasetId?: string } }).data;
            if (!run?.id) throw new Error('Apify: run non avviata');
            this.sql.exec('UPDATE tr_jobs SET ig_state = ? WHERE id = ?', JSON.stringify({ ...ig, runId: run.id, datasetId: run.defaultDatasetId, startedAt: now, error: undefined }), j.id);
            log.push(`trascrizioni ${job.name}: cerco i reel di @${job.instagram}`);
            continue;
          }
          const run = ((await this.apify(`/actor-runs/${ig.runId}`, keys)) as { data?: { status?: string; defaultDatasetId?: string } }).data ?? {};
          if (run.status === 'SUCCEEDED' || (run.status && !['READY', 'RUNNING'].includes(run.status))) {
            const items = (await this.apify(`/datasets/${run.defaultDatasetId ?? ig.datasetId}/items?clean=true&format=json`, keys)) as unknown[];
            const posts = parseApifyPosts('instagram', Array.isArray(items) ? items : []);
            for (const p of posts) {
              this.sql.exec(
                `INSERT OR IGNORE INTO tr_items (creator, id, platform, url, title, caption, published, duration_sec, views, media, added_at)
                 VALUES (?, ?, 'instagram', ?, ?, ?, ?, ?, ?, ?, ?)`,
                job.id,
                p.id,
                p.url,
                p.caption.split('\n')[0].slice(0, 140),
                p.caption,
                p.published,
                p.durationSec,
                p.views,
                p.mediaUrl,
                now,
              );
              // link nuovo per i reel già in coda (quelli vecchi scadono)
              if (p.mediaUrl) this.sql.exec(`UPDATE tr_items SET media = ? WHERE creator = ? AND id = ? AND status != 'done'`, p.mediaUrl, job.id, p.id);
            }
            this.sql.exec('UPDATE tr_jobs SET ig_state = ? WHERE id = ?', JSON.stringify({ found: posts.length, run: run.status, at: now }), j.id);
            log.push(`trascrizioni ${job.name}: ${posts.length} reel Instagram in coda (run ${run.status})`);
          } else if (now - (ig.startedAt ?? now) > 60 * 60_000) {
            this.sql.exec('UPDATE tr_jobs SET ig_state = ? WHERE id = ?', JSON.stringify({ todo: true, limit: ig.limit, next: now + 10 * 60_000, error: 'run Apify troppo lunga' }), j.id);
          }
        } catch (e) {
          this.sql.exec('UPDATE tr_jobs SET ig_state = ? WHERE id = ?', JSON.stringify({ todo: true, limit: ig.limit, next: now + 30 * 60_000, error: (e as Error).message }), j.id);
          log.push(`trascrizioni ${job.name}: Instagram ${(e as Error).message}`);
        }
      }
    }
    return log;
  }

  /** Tutti i video caricati da un canale (handle o ID), con durata e visualizzazioni. */
  private async ytAllUploads(handle: string, key?: string): Promise<{ channelId: string; videos: VideoInfo[]; via: string }> {
    if (!key) return this.ytAllUploadsNoKey(handle);
    let channelId = handle.startsWith('UC') ? handle : '';
    if (!channelId) {
      const r = await this.ytGet(`/channels?part=id&forHandle=${encodeURIComponent(handle)}`, key);
      channelId = (r.items as { id: string }[] | undefined)?.[0]?.id ?? '';
      if (!channelId) throw new Error(`Canale ${handle} non trovato`);
    }
    const out: VideoInfo[] = [];
    let page = '';
    for (let i = 0; i < 40; i++) {
      const r = await this.ytGet(
        `/playlistItems?part=snippet,contentDetails&maxResults=50&playlistId=${uploadsPlaylist(channelId)}${page ? `&pageToken=${page}` : ''}`,
        key,
      );
      for (const it of (r.items ?? []) as { contentDetails: { videoId: string; videoPublishedAt?: string }; snippet: { title: string } }[]) {
        out.push({ videoId: it.contentDetails.videoId, title: it.snippet.title, published: it.contentDetails.videoPublishedAt ?? '' });
      }
      page = (r.nextPageToken as string) ?? '';
      if (!page) break;
    }
    for (let i = 0; i < out.length; i += 50) {
      const chunk = out.slice(i, i + 50);
      const r = await this.ytGet(`/videos?part=contentDetails,statistics&id=${chunk.map((v) => v.videoId).join(',')}`, key);
      const byId = new Map(
        ((r.items ?? []) as { id: string; contentDetails?: { duration?: string }; statistics?: { viewCount?: string } }[]).map((x) => [x.id, x]),
      );
      for (const v of chunk) {
        const d = byId.get(v.videoId);
        v.durationSec = isoDurationSec(d?.contentDetails?.duration);
        v.views = d?.statistics?.viewCount ? Number(d.statistics.viewCount) : undefined;
      }
    }
    return { channelId, videos: out, via: 'Data API' };
  }

  /** Senza chiave: pagina pubblica della playlist "uploads" (+ continuazioni) e feed RSS per le date. */
  private async ytAllUploadsNoKey(handle: string): Promise<{ channelId: string; videos: VideoInfo[]; via: string }> {
    const yt = 'https://www.youtube.com';
    const headers = {
      'accept-language': 'it-IT,it;q=0.9,en;q=0.8',
      cookie: 'CONSENT=YES+1; SOCS=CAI',
      'user-agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36',
    };
    let channelId = handle.startsWith('UC') ? handle : '';
    if (!channelId) {
      const page = await this.fetcher(`${yt}/${handle}`, { headers });
      channelId = (page.ok ? channelIdFromHtml(await page.text()) : null) ?? '';
      if (!channelId) throw new Error(`Canale ${handle} non trovato (pagina ${page.status})`);
    }
    const res = await this.fetcher(`${yt}/playlist?list=${uploadsPlaylist(channelId)}`, { headers });
    if (!res.ok) throw new Error(`Playlist YouTube: ${res.status}`);
    const html = await res.text();
    let page = parsePlaylistData(extractJsonAfter(html, 'ytInitialData'));
    const apiKey = /"INNERTUBE_API_KEY":"([^"]+)"/.exec(html)?.[1];
    const clientVersion = /"INNERTUBE_CLIENT_VERSION":"([^"]+)"/.exec(html)?.[1] ?? '2.20261201.00.00';
    const byId = new Map<string, VideoInfo>();
    const add = (p: typeof page) => p.videos.forEach((v) => byId.has(v.videoId) || byId.set(v.videoId, { videoId: v.videoId, title: v.title, published: '', durationSec: v.durationSec }));
    add(page);
    for (let i = 0; i < 30 && page.continuation && apiKey; i++) {
      const r = await this.fetcher(`${yt}/youtubei/v1/browse?key=${apiKey}&prettyPrint=false`, {
        method: 'POST',
        headers: { ...headers, 'content-type': 'application/json' },
        body: JSON.stringify({ context: { client: { clientName: 'WEB', clientVersion, hl: 'it', gl: 'IT' } }, continuation: page.continuation }),
      });
      if (!r.ok) break;
      page = parsePlaylistData(await r.json());
      add(page);
    }
    if (!byId.size) throw new Error('Playlist YouTube: nessun video letto (pagina cambiata?)');
    // date di pubblicazione dal feed RSS (solo gli ultimi ~15 video)
    const rss = await this.fetcher(`${yt}/feeds/videos.xml?channel_id=${channelId}`).catch(() => null);
    if (rss?.ok) for (const v of parseYoutubeRss(await rss.text())) {
      const cur = byId.get(v.videoId);
      if (cur) cur.published = v.published;
      else byId.set(v.videoId, v);
    }
    return { channelId, videos: [...byId.values()], via: 'pagina playlist' };
  }

  /** Durata e data di pubblicazione dalla pagina pubblica del video (best effort). */
  private async ytWatchMeta(url: string): Promise<{ durationSec?: number; published?: string }> {
    try {
      const res = await this.fetcher(url, {
        headers: { 'accept-language': 'it-IT,it;q=0.9', cookie: 'CONSENT=YES+1; SOCS=CAI', 'user-agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36' },
      });
      if (!res.ok) return {};
      const html = await res.text();
      const len = Number(/"lengthSeconds":"(\d+)"/.exec(html)?.[1]);
      const pub = /"(?:publishDate|uploadDate)":"([^"]+)"/.exec(html)?.[1] ?? /itemprop="(?:datePublished|uploadDate)" content="([^"]+)"/.exec(html)?.[1];
      return { ...(len > 0 ? { durationSec: len } : {}), ...(pub ? { published: pub } : {}) };
    } catch {
      return {};
    }
  }

  private async transcribeNext(keys: LibraryKeys, now: number): Promise<string[]> {
    if (!keys.geminiKey) return [];
    if (((await this.storage.get<number>('tr:nextAt')) ?? 0) > now) return [];
    const day = new Date(now).toISOString().slice(0, 10);
    const used = (await this.storage.get<{ day: string; n: number }>('tr:usage')) ?? { day, n: 0 };
    if (used.day !== day) Object.assign(used, { day, n: 0 });
    const cap = (await this.storage.get<number>('tr:dailyCap')) ?? 1000;
    if (used.n >= cap) return [];
    const batch = this.sql
      .exec<{
        creator: string;
        id: string;
        platform: string;
        url: string;
        title: string;
        caption: string;
        duration_sec: number | null;
        media: string | null;
        attempts: number;
        parts: string;
        next_seg: number;
        published: string;
      }>(
        `SELECT * FROM tr_items WHERE status IN ('queued', 'running') ${keys.apifyToken ? '' : "AND platform = 'youtube'"}
         ORDER BY CASE platform WHEN 'instagram' THEN 0 ELSE 1 END, published DESC LIMIT 4`,
      )
      .toArray()
      .slice(0, cap - used.n);
    if (!batch.length) return [];
    used.n += batch.length;
    await this.storage.put('tr:usage', used);
    for (const it of batch) this.sql.exec(`UPDATE tr_items SET status = 'running' WHERE creator = ? AND id = ?`, it.creator, it.id);
    // 4 video in parallelo (quasi tutti Shorts): le chiamate a Gemini si sovrappongono
    return (await Promise.all(batch.map((it) => this.transcribeItem(keys, now, it)))).flat();
  }

  private async transcribeItem(keys: LibraryKeys, now: number, item: TrItem): Promise<string[]> {
    const jobRow = this.sql.exec<{ data: string }>('SELECT data FROM tr_jobs WHERE id = ?', item.creator).toArray()[0];
    const creator = jobRow ? (JSON.parse(jobRow.data) as TranscribeJob).name : item.creator;
    if (item.platform === 'youtube' && item.next_seg === 0 && (!item.duration_sec || !item.published)) {
      // durata e data dalla pagina del video (la pagina della playlist non le dà sempre)
      const meta = await this.ytWatchMeta(item.url);
      if (meta.durationSec) item.duration_sec = meta.durationSec;
      this.sql.exec(
        `UPDATE tr_items SET duration_sec = COALESCE(?, duration_sec), published = CASE WHEN published = '' THEN COALESCE(?, '') ELSE published END WHERE creator = ? AND id = ?`,
        meta.durationSec ?? null,
        meta.published ?? null,
        item.creator,
        item.id,
      );
    }
    const segs = item.platform === 'youtube' ? segments(item.duration_sec) : [[0, null] as [number, null]];
    const seg = segs[Math.min(item.next_seg, segs.length - 1)];
    const label = `${item.title || item.id}${segs.length > 1 ? ` (parte ${item.next_seg + 1}/${segs.length})` : ''}`;
    try {
      let body: unknown;
      if (item.platform === 'youtube') {
        const prompt = TRANSCRIPT_PROMPT({ creator, title: item.title, startSec: seg[0], endSec: segs.length > 1 ? seg[1] : null });
        body = await this.gemini(keys, transcriptRequest({ fileUri: item.url }, prompt, segs.length > 1 ? { startSec: seg[0], endSec: seg[1] } : {}));
      } else {
        // stesso video già pubblicato come Short su YouTube: si trascrive una volta sola
        const key = dupKey(item.title);
        if (key.length >= 15) {
          const twin = this.sql
            .exec<{ id: string; title: string }>(`SELECT id, title FROM tr_items WHERE creator = ? AND platform = 'youtube'`, item.creator)
            .toArray()
            .find((y) => dupKey(y.title) === key);
          if (twin) {
            this.sql.exec(`UPDATE tr_items SET status = 'duplicate', error = ?, media = NULL WHERE creator = ? AND id = ?`, `uguale a ${twin.id}`, item.creator, item.id);
            return [`${label}: già su YouTube (${twin.id})`];
          }
        }
        let video = item.media ? await this.download(item.media, keys) : null;
        if (!video) {
          const items = (await this.apify(`/acts/${APIFY_INSTAGRAM}/run-sync-get-dataset-items?timeout=180&maxTotalChargeUsd=0.05`, keys, {
            method: 'POST',
            body: JSON.stringify(apifySingleInput('instagram', item.url)),
          })) as unknown[];
          const post = parseApifyPosts('instagram', Array.isArray(items) ? items : [])[0];
          if (!post?.mediaUrl) throw new Error('Video non trovato (post rimosso o non è un video)');
          this.sql.exec('UPDATE tr_items SET media = ? WHERE creator = ? AND id = ?', post.mediaUrl, item.creator, item.id);
          video = await this.download(post.mediaUrl, keys);
          if (!video) throw new Error('Non riesco a scaricare il video');
        }
        const part = video.byteLength <= INLINE_MAX ? { base64: bytesToBase64(video), mime: 'video/mp4' } : { fileUri: await this.uploadToGemini(video, keys), mime: 'video/mp4' };
        body = await this.gemini(keys, transcriptRequest(part, TRANSCRIPT_PROMPT({ creator, title: item.caption.slice(0, 300) })));
      }
      const usage = (body as { usageMetadata?: { promptTokenCount?: number; candidatesTokenCount?: number } }).usageMetadata ?? {};
      this.sql.exec(
        'UPDATE tr_items SET tokens_in = tokens_in + ?, tokens_out = tokens_out + ? WHERE creator = ? AND id = ?',
        usage.promptTokenCount ?? 0,
        usage.candidatesTokenCount ?? 0,
        item.creator,
        item.id,
      );
      const text = cleanTranscript(geminiText(body));
      if (!text) throw new Error(`Gemini: risposta vuota (${finishReason(body) || 'nessun motivo'})`);
      const truncated = finishReason(body) === 'MAX_TOKENS' ? 1 : 0;
      const parts = [...(JSON.parse(item.parts) as string[]), text];
      const next = item.next_seg + 1;
      if (next < segs.length) {
        this.sql.exec(
          `UPDATE tr_items SET status = 'running', parts = ?, next_seg = ?, truncated = MAX(truncated, ?), error = NULL WHERE creator = ? AND id = ?`,
          JSON.stringify(parts),
          next,
          truncated,
          item.creator,
          item.id,
        );
        return [`trascritto ${label}`];
      }
      const full = parts.join('\n\n');
      this.sql.exec(
        `UPDATE tr_items SET status = 'done', text = ?, words = ?, parts = '[]', next_seg = ?, truncated = MAX(truncated, ?), error = NULL, done_at = ?, media = NULL
         WHERE creator = ? AND id = ?`,
        full,
        wordCount(full),
        next,
        truncated,
        now,
        item.creator,
        item.id,
      );
      return [`trascritto ${label}: ${wordCount(full)} parole`];
    } catch (e) {
      const err = e as Error & { status?: number };
      const msg = (err.message ?? String(e)).slice(0, 500);
      if (err.status === 429 || (err.status && err.status >= 500)) {
        await this.storage.put('tr:nextAt', now + (err.status === 429 ? 30 : 5) * 60_000);
        this.sql.exec(`UPDATE tr_items SET error = ? WHERE creator = ? AND id = ?`, msg, item.creator, item.id);
        return [`trascrizioni: Gemini ${err.status}, pausa`];
      }
      const final = item.attempts + 1 >= 3;
      this.sql.exec(
        `UPDATE tr_items SET status = ?, attempts = attempts + 1, error = ? WHERE creator = ? AND id = ?`,
        final ? 'error' : 'running',
        msg,
        item.creator,
        item.id,
      );
      return [`trascrizioni: errore su ${label}: ${msg}`];
    }
  }

  private saveAnalysis(itemId: string, a: Analysis, status: ItemStatus, now: number) {
    if (a.title) this.sql.exec(`UPDATE lib_items SET title = ? WHERE id = ? AND title = ''`, a.title, itemId);
    this.sql.exec('DELETE FROM lib_tips WHERE item_id = ?', itemId);
    const old = this.sql.exec<{ ex_key: string }>('SELECT ex_key FROM lib_technique WHERE item_id = ?', itemId).toArray();
    this.sql.exec('DELETE FROM lib_technique WHERE item_id = ?', itemId);
    for (const o of old) this.markSheet(o.ex_key, '');
    for (const t of a.exercises) {
      const key = exerciseKey(t.name);
      if (!key) continue;
      this.sql.exec('INSERT INTO lib_technique (item_id, ex_key, data) VALUES (?, ?, ?)', itemId, key, JSON.stringify(t));
      this.markSheet(key, [t.name, t.nameIt ?? '', ...t.aliases].join('|'));
    }
    // classifiche degli esercizi → consigli "selection", per scegliere gli esercizi del piano
    const tips: Tip[] = [
      ...a.tips.map((t) => ({ ...t, kind: 'tip' as const })),
      ...a.rankings.map((r) => ({
        kind: 'selection' as const,
        area: 'strength' as const,
        text: `${r.target}: migliori ${r.best.join(', ') || '–'}${r.avoid.length ? `; da evitare ${r.avoid.join(', ')}` : ''}. ${r.why}`.trim(),
        exercise: null,
        keywords: [r.target, ...r.best, ...r.avoid, 'best exercises', 'migliori esercizi'],
        timestamp: null,
        evidence: null,
      })),
    ];
    for (const t of tips) {
      this.sql.exec(
        'INSERT INTO lib_tips (item_id, kind, area, text, exercise, keywords, ts, evidence) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
        itemId,
        t.kind,
        t.area,
        t.text,
        t.exercise,
        JSON.stringify(t.keywords),
        t.timestamp,
        t.evidence,
      );
    }
    this.sql.exec(`UPDATE lib_items SET status = ?, summary = ?, error = NULL, processed_at = ? WHERE id = ?`, status, a.summary.slice(0, 1000), now, itemId);
  }
}

function mostCommon(xs: string[]): string {
  const c = new Map<string, number>();
  for (const x of xs) c.set(x, (c.get(x) ?? 0) + 1);
  return [...c.entries()].sort((a, b) => b[1] - a[1])[0][0];
}
