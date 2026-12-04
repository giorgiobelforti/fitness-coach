import { useCallback, useEffect, useState } from 'react';
import { call, serverReady } from '../server';
import type { Tab } from '../App';

// Tipi della risposta del server (worker/src/libraryStore.ts)
interface Source {
  id: string;
  name: string;
  areas: string[];
  why?: string;
  lang?: string;
  youtubeChannelId?: string;
  youtubeHandle?: string;
  instagram?: string;
  tiktok?: string;
  enabled: boolean;
  lastChecked: number;
  checkError: string | null;
  items: number;
  tips: number;
}
interface Item {
  id: string;
  platform: string;
  url: string;
  source_id: string | null;
  title: string;
  status: 'queued' | 'running' | 'done' | 'skipped' | 'error' | 'waiting';
  error: string | null;
  summary: string | null;
  tips: number;
}
interface Tip {
  id: number;
  kind: 'tip' | 'technique';
  area: string;
  text: string;
  exercise: string | null;
  timestamp: string | null;
  evidence: string | null;
  sourceName: string;
  title: string;
  url: string;
}
interface LibraryData {
  stats: { byStatus: Record<string, number>; tips: number; creators: string[] };
  sources: Source[];
  items: Item[];
  keys: { gemini: boolean; youtube: boolean; apify: boolean; geminiModel: string };
}

const post = <T,>(path: string, body: unknown) => call<T>(path, { method: 'POST', body: JSON.stringify(body) });
const put = <T,>(path: string, body: unknown) => call<T>(path, { method: 'PUT', body: JSON.stringify(body) });

const STATUS: Record<Item['status'], string> = {
  queued: '⏳ in coda',
  running: '⚙️ in analisi',
  done: '✅',
  skipped: '➖ non pertinente',
  error: '⚠️ errore',
  waiting: '🕓 in attesa (Instagram/TikTok in arrivo)',
};

const AREA_LABEL: Record<string, string> = {
  strength: 'forza',
  mobility: 'mobilità',
  yoga: 'yoga',
  rehab: 'fisioterapia',
  nutrition: 'nutrizione',
  cardio: 'cardio',
  recovery: 'recupero',
  other: 'altro',
};

function tipLink(t: Tip) {
  const m = t.timestamp && /^(?:(\d+):)?(\d{1,2}):(\d{2})$/.exec(t.timestamp);
  if (!m || !t.url.includes('youtube.com/watch')) return t.url;
  return `${t.url}&t=${Number(m[1] ?? 0) * 3600 + Number(m[2]) * 60 + Number(m[3])}s`;
}

function TipList({ tips }: { tips: Tip[] }) {
  return (
    <div className="lib-tips">
      {tips.map((t) => (
        <div key={t.id} className="lib-tip">
          <p className="small muted">
            {t.kind === 'technique' ? '🎯 ' : '💡 '}
            {t.sourceName}
            {t.exercise ? ` · ${t.exercise}` : ''} · {AREA_LABEL[t.area] ?? t.area}
            {t.evidence === 'strong' ? ' · 🔬 solida' : t.evidence === 'opinion' ? ' · opinione' : ''}
          </p>
          <p className="cue">{t.text}</p>
          <a className="small link" href={tipLink(t)} target="_blank" rel="noreferrer">
            ▶ {t.title || 'video'}
            {t.timestamp ? ` @${t.timestamp}` : ''}
          </a>
        </div>
      ))}
    </div>
  );
}

export function Library({ go }: { go: (t: Tab) => void }) {
  const [data, setData] = useState<LibraryData | null>(null);
  const [err, setErr] = useState('');
  const [msg, setMsg] = useState('');
  const [link, setLink] = useState('');
  const [q, setQ] = useState('');
  const [results, setResults] = useState<Tip[] | null>(null);
  const [open, setOpen] = useState<Record<string, Tip[] | 'loading'>>({});
  const [gemini, setGemini] = useState('');
  const [yt, setYt] = useState('');
  const [showKeys, setShowKeys] = useState(false);
  const [showSources, setShowSources] = useState(false);

  const load = useCallback(async () => {
    try {
      setData(await call<LibraryData>('/library'));
      setErr('');
    } catch (e) {
      setErr((e as Error).message);
    }
  }, []);

  useEffect(() => {
    if (!serverReady()) return;
    void load();
    const t = setInterval(() => void load(), 20_000);
    return () => clearInterval(t);
  }, [load]);

  if (!serverReady()) {
    return (
      <div className="view">
        <header className="page-head">
          <h1>📚 Biblioteca</h1>
        </header>
        <div className="card">
          <p>La Biblioteca vive sul server del coach. Collega prima il server in ⚙️ → Notifiche.</p>
          <button type="button" className="btn primary" onClick={() => go('settings')}>
            Apri Impostazioni
          </button>
        </div>
      </div>
    );
  }

  const act = async (fn: () => Promise<unknown>, ok?: string) => {
    setMsg('');
    try {
      await fn();
      if (ok) setMsg(ok);
      await load();
    } catch (e) {
      setMsg(`⚠️ ${(e as Error).message}`);
    }
  };

  const toggleItem = async (id: string) => {
    if (open[id]) {
      setOpen(({ [id]: _, ...rest }) => rest);
      return;
    }
    setOpen((o) => ({ ...o, [id]: 'loading' }));
    const r = await call<{ tips: Tip[] }>(`/library/item?id=${encodeURIComponent(id)}`).catch(() => ({ tips: [] }));
    setOpen((o) => ({ ...o, [id]: r.tips }));
  };

  const st = data?.stats.byStatus ?? {};
  const names = new Map(data?.sources.map((s) => [s.id, s.name]));

  return (
    <div className="view">
      <header className="page-head row between">
        <div>
          <p className="muted">Quello che il coach ha imparato</p>
          <h1>📚 Biblioteca</h1>
        </div>
        <button type="button" className="btn ghost small" onClick={() => go('coach')}>
          ← Coach
        </button>
      </header>

      {err && <p className="error">{err}</p>}

      <button type="button" className="card studio-link" onClick={() => go('studio')}>
        <strong>📸 Studio immagini</strong>
        <span className="small muted">I prompt per Nano Banana e il caricamento dei tuoi video degli esercizi →</span>
      </button>

      {data && (
        <div className="card">
          <div className="targets">
            <div>
              <strong>{data.stats.tips}</strong>
              <p className="small muted">consigli</p>
            </div>
            <div>
              <strong>{st.done ?? 0}</strong>
              <p className="small muted">video letti</p>
            </div>
            <div>
              <strong>{(st.queued ?? 0) + (st.running ?? 0)}</strong>
              <p className="small muted">in coda</p>
            </div>
            <div>
              <strong>{data.sources.filter((s) => s.enabled).length}</strong>
              <p className="small muted">creator</p>
            </div>
          </div>
          {!data.keys.gemini && (
            <p className="small" style={{ marginTop: 10 }}>
              Per leggere i video serve una chiave Gemini gratuita. <button type="button" className="link" onClick={() => setShowKeys(true)}>Aggiungila</button>
            </p>
          )}
        </div>
      )}

      <div className="card">
        <h3>🔎 Cerca</h3>
        <form
          className="row gap"
          onSubmit={(e) => {
            e.preventDefault();
            if (!q.trim()) return;
            void call<{ tips: Tip[] }>(`/library/search?q=${encodeURIComponent(q)}`).then(
              (r) => setResults(r.tips),
              (e) => setMsg(`⚠️ ${(e as Error).message}`),
            );
          }}
        >
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="es. stacco rumeno, spalle, proteine" />
          <button type="submit" className="btn primary">
            Cerca
          </button>
        </form>
        {results && (results.length ? <TipList tips={results} /> : <p className="small muted">Nessun risultato.</p>)}
      </div>

      <div className="card">
        <h3>➕ Aggiungi un video</h3>
        <p className="muted small">Incolla un link YouTube (Instagram e TikTok: in arrivo). Il coach lo guarda e ne estrae i consigli.</p>
        <form
          className="row gap"
          onSubmit={(e) => {
            e.preventDefault();
            void act(async () => {
              const r = await post<{ status: string }>('/library/ingest', { url: link });
              setLink('');
              setMsg(r.status === 'waiting' ? 'Salvato: verrà letto quando Instagram/TikTok saranno attivi.' : 'Aggiunto ✓');
            });
          }}
        >
          <input value={link} onChange={(e) => setLink(e.target.value)} placeholder="https://youtu.be/…" inputMode="url" />
          <button type="submit" className="btn primary" disabled={!link.trim()}>
            Aggiungi
          </button>
        </form>
        {msg && <p className="small">{msg}</p>}
      </div>

      {data && (
        <div className="card">
          <button type="button" className="row between" style={{ width: '100%' }} onClick={() => setShowSources((v) => !v)}>
            <h3>👥 Creator seguiti</h3>
            <span className="muted">{showSources ? '▲' : '▼'}</span>
          </button>
          {showSources &&
            data.sources.map((s) => (
              <div key={s.id} className="reminder-row">
                <div className="reminder-info">
                  <strong>{s.name}</strong>
                  <span className="small muted">
                    {s.areas.map((a) => AREA_LABEL[a] ?? a).join(', ')}
                    {s.lang === 'it' ? ' · 🇮🇹' : ''} · {s.tips} consigli
                  </span>
                  {s.why && <span className="small muted">{s.why}</span>}
                  {s.checkError && <span className="small" style={{ color: 'var(--danger)' }}>{s.checkError}</span>}
                </div>
                <button
                  type="button"
                  className={`btn small ${s.enabled ? 'primary' : 'ghost'}`}
                  onClick={() => void act(() => post('/library/sources', { ...s, enabled: !s.enabled }))}
                >
                  {s.enabled ? 'Attivo' : 'Spento'}
                </button>
              </div>
            ))}
        </div>
      )}

      {data && data.items.length > 0 && (
        <div className="card">
          <div className="row between">
            <h3>🎬 Ultimi video</h3>
            <button type="button" className="btn ghost small" onClick={() => void act(() => post('/library/run', {}), 'Fatto un giro di lavoro ✓')}>
              Lavora ora
            </button>
          </div>
          {data.items.map((i) => (
            <div key={i.id} className="lib-item">
              <button type="button" className="lib-item-head" onClick={() => i.tips > 0 && void toggleItem(i.id)}>
                <span className="lib-item-title">{i.title || i.url}</span>
                <span className="small muted">
                  {i.source_id ? `${names.get(i.source_id) ?? i.source_id} · ` : ''}
                  {STATUS[i.status]}
                  {i.tips ? ` · ${i.tips} consigli ${open[i.id] ? '▲' : '▼'}` : ''}
                </span>
              </button>
              {i.summary && <p className="small">{i.summary}</p>}
              {i.status === 'error' && (
                <p className="small" style={{ color: 'var(--danger)' }}>
                  {i.error}{' '}
                  <button type="button" className="link" onClick={() => void act(() => post('/library/retry', { id: i.id }))}>
                    Riprova
                  </button>
                </p>
              )}
              {open[i.id] === 'loading' && <p className="small muted">…</p>}
              {Array.isArray(open[i.id]) && <TipList tips={open[i.id] as Tip[]} />}
            </div>
          ))}
        </div>
      )}

      <div className="card">
        <button type="button" className="row between" style={{ width: '100%' }} onClick={() => setShowKeys((v) => !v)}>
          <h3>🔑 Chiavi</h3>
          <span className="muted">{showKeys ? '▲' : '▼'}</span>
        </button>
        {showKeys && (
          <>
            <p className="muted small">
              Gemini guarda i video YouTube (gratis fino a ~8 ore di video al giorno). Crea la chiave su aistudio.google.com → Get API key.
              {data?.keys.gemini ? ' ✓ Chiave salvata.' : ''}
            </p>
            <input type="password" autoComplete="off" placeholder="Chiave Gemini (AIza…)" value={gemini} onChange={(e) => setGemini(e.target.value)} />
            <p className="muted small">
              Facoltativa: chiave YouTube Data API, per trovare i video migliori di ogni canale (gratis). Se non c'è, il server prova con la chiave Gemini e poi con il feed RSS.
              {data?.keys.youtube ? ' ✓ Chiave salvata.' : ''}
            </p>
            <input type="password" autoComplete="off" placeholder="Chiave YouTube Data API (facoltativa)" value={yt} onChange={(e) => setYt(e.target.value)} />
            <button
              type="button"
              className="btn primary"
              disabled={!gemini.trim() && !yt.trim()}
              onClick={() =>
                void act(async () => {
                  await put('/library/keys', { ...(gemini.trim() ? { geminiKey: gemini } : {}), ...(yt.trim() ? { youtubeKey: yt } : {}) });
                  setGemini('');
                  setYt('');
                }, 'Chiavi salvate sul server ✓')
              }
            >
              Salva chiavi
            </button>
          </>
        )}
      </div>
    </div>
  );
}
