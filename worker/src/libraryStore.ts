// Biblioteca: archivio SQLite nel Durable Object + elaborazione (YouTube via Gemini).
import {
  ANALYSIS_PROMPT,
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
} from './library';
import { DEFAULT_SOURCES } from './creators';

export interface LibraryKeys {
  /** Solo per test locali (mock). */
  geminiBase?: string;
  youtubeBase?: string;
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
export const DEFAULT_GEMINI_MODEL = 'gemini-2.5-flash';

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
  tips?: number;
};

const GEMINI = 'https://generativelanguage.googleapis.com/v1beta';
const YT_API = 'https://www.googleapis.com/youtube/v3';

export class Library {
  constructor(
    private storage: DurableObjectStorage,
    private envKeys: LibraryKeys,
    private fetcher: typeof fetch = (input, init) => fetch(input, init),
  ) {
    this.migrate();
  }

  private get sql() {
    return this.storage.sql;
  }

  private migrate() {
    this.sql.exec(`CREATE TABLE IF NOT EXISTS lib_sources (
      id TEXT PRIMARY KEY, data TEXT NOT NULL, enabled INTEGER NOT NULL DEFAULT 1,
      added_at INTEGER NOT NULL, last_checked INTEGER NOT NULL DEFAULT 0, check_error TEXT)`);
    this.sql.exec(`CREATE TABLE IF NOT EXISTS lib_items (
      id TEXT PRIMARY KEY, platform TEXT NOT NULL, url TEXT NOT NULL, source_id TEXT,
      title TEXT NOT NULL DEFAULT '', published TEXT NOT NULL DEFAULT '', status TEXT NOT NULL,
      priority INTEGER NOT NULL DEFAULT 1, attempts INTEGER NOT NULL DEFAULT 0, error TEXT,
      summary TEXT, note TEXT, added_at INTEGER NOT NULL, processed_at INTEGER, duration_sec INTEGER)`);
    this.sql.exec(`CREATE TABLE IF NOT EXISTS lib_tips (
      id INTEGER PRIMARY KEY AUTOINCREMENT, item_id TEXT NOT NULL, kind TEXT NOT NULL, area TEXT NOT NULL,
      text TEXT NOT NULL, exercise TEXT, keywords TEXT NOT NULL, ts TEXT, evidence TEXT)`);
    this.sql.exec(`CREATE INDEX IF NOT EXISTS lib_tips_item ON lib_tips(item_id)`);
    this.sql.exec(`CREATE INDEX IF NOT EXISTS lib_items_status ON lib_items(status, priority)`);
    // Semina i creator scelti; quelli aggiunti in futuro a DEFAULT_SOURCES arrivano da soli,
    // quelli rimossi dall'utente non tornano.
    this.sql.exec('CREATE TABLE IF NOT EXISTS lib_seeded (id TEXT PRIMARY KEY)');
    for (const s of DEFAULT_SOURCES) {
      const done = this.sql.exec('SELECT 1 FROM lib_seeded WHERE id = ?', s.id).toArray().length > 0;
      if (done) continue;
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
      geminiModel: stored.geminiModel || this.envKeys.geminiModel || DEFAULT_GEMINI_MODEL,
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
    // Instagram/TikTok/pagine web: servono Apify o altro, per ora restano in attesa.
    const status: ItemStatus = p.platform === 'youtube' ? 'queued' : 'waiting';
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
    return { byStatus, tips, creators };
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
    await this.storage.put('lib:lock', now + 10 * 60_000);
    const log: string[] = [];
    try {
      const cfg = await this.config();
      const keys = await this.keys();
      log.push(...(await this.discover(cfg, keys, now)));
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
        `SELECT id, data, last_checked FROM lib_sources WHERE enabled = 1 AND last_checked < ? ORDER BY last_checked LIMIT 1`,
        now - cfg.checkEveryH * 3600_000,
      )
      .toArray()[0];
    if (!due) return [];
    const src = JSON.parse(due.data) as Source;
    if (!src.youtubeChannelId && !src.youtubeHandle) {
      this.sql.exec('UPDATE lib_sources SET last_checked = ?, check_error = NULL WHERE id = ?', now, due.id);
      return [];
    }
    const first = due.last_checked === 0;
    try {
      const ytKey = keys.youtubeKey || keys.geminiKey;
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
        if (!src.youtubeChannelId) throw new Error('Serve il channel ID (UC…) o una chiave YouTube Data API');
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
      this.sql.exec('UPDATE lib_sources SET last_checked = ?, check_error = NULL WHERE id = ?', now, due.id);
      return [`${src.name}: ${videos.length} video trovati, ${picked.length} in coda${usedApi ? ' (Data API)' : ' (RSS)'}`];
    } catch (e) {
      const msg = e instanceof Error ? e.message : String(e);
      // riprova tra un'ora, non tra 12
      this.sql.exec('UPDATE lib_sources SET last_checked = ?, check_error = ? WHERE id = ?', now - cfg.checkEveryH * 3600_000 + 3600_000, msg.slice(0, 300), due.id);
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
        `SELECT * FROM lib_items WHERE status = 'queued' AND platform = 'youtube' ORDER BY priority DESC, added_at LIMIT 1`,
      )
      .toArray()[0];
    if (!item) return [];

    this.sql.exec(`UPDATE lib_items SET status = 'running', attempts = attempts + 1 WHERE id = ?`, item.id);
    used.n++;
    await this.storage.put('lib:usage', used);
    await this.storage.put('lib:nextAt', now + cfg.gapMin * 60_000);

    const src = this.source(item.source_id);
    try {
      const lowRes = (item.duration_sec ?? 0) > 20 * 60;
      const analysis = await this.analyzeYoutube(item.url, keys, { creator: src?.name, title: item.title || undefined, note: item.note ?? undefined }, lowRes);
      this.saveAnalysis(item.id, analysis.relevant ? analysis : { ...analysis, tips: [] }, analysis.relevant ? 'done' : 'skipped', now);
      return [`${item.title || item.url}: ${analysis.relevant ? `${analysis.tips.length} consigli` : 'non pertinente'}`];
    } catch (e) {
      const err = e as Error & { status?: number };
      const msg = err.message ?? String(e);
      if (err.status === 429) {
        // quota esaurita: riprova più tardi senza contare il tentativo
        await this.storage.put('lib:nextAt', now + 60 * 60_000);
        this.sql.exec(`UPDATE lib_items SET status = 'queued', attempts = attempts - 1, error = ? WHERE id = ?`, msg.slice(0, 500), item.id);
        return [`Quota Gemini esaurita, riprovo tra un'ora`];
      }
      const final = item.attempts + 1 >= 3;
      this.sql.exec(`UPDATE lib_items SET status = ?, error = ? WHERE id = ?`, final ? 'error' : 'queued', msg.slice(0, 500), item.id);
      if (!final) this.sql.exec('UPDATE lib_items SET priority = priority - 1 WHERE id = ?', item.id);
      return [`Errore su ${item.title || item.url}: ${msg}`];
    }
  }

  async analyzeYoutube(url: string, keys: LibraryKeys, ctx: { creator?: string; title?: string; note?: string }, lowRes = false) {
    const model = keys.geminiModel || DEFAULT_GEMINI_MODEL;
    const res = await this.fetcher(`${this.envKeys.geminiBase ?? GEMINI}/models/${model}:generateContent`, {
      method: 'POST',
      headers: { 'content-type': 'application/json', 'x-goog-api-key': keys.geminiKey! },
      body: JSON.stringify(geminiRequest(url, ANALYSIS_PROMPT(ctx), { lowRes })),
    });
    const body = (await res.json().catch(() => ({}))) as { error?: { message?: string } };
    if (!res.ok) {
      const e = new Error(`Gemini ${res.status}: ${body.error?.message ?? 'errore'}`) as Error & { status?: number };
      e.status = res.status;
      throw e;
    }
    const text = geminiText(body);
    if (!text) throw new Error('Gemini: risposta vuota (video privato, troppo lungo o bloccato?)');
    return parseAnalysis(text);
  }

  private saveAnalysis(itemId: string, a: { summary: string; tips: Tip[]; title?: string }, status: ItemStatus, now: number) {
    if (a.title) this.sql.exec(`UPDATE lib_items SET title = ? WHERE id = ? AND title = ''`, a.title, itemId);
    this.sql.exec('DELETE FROM lib_tips WHERE item_id = ?', itemId);
    for (const t of a.tips) {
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
