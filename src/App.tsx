import { useEffect, useState } from 'react';
import { Today } from './views/Today';
import { Train } from './views/Train';
import { Eat } from './views/Eat';
import { Shop } from './views/Shop';
import { Coach } from './views/Coach';
import { Settings } from './views/Settings';
import { Figures } from './views/Figures';
import { Library } from './views/Library';
import { Studio } from './views/Studio';
import { WorkoutMode } from './workout/WorkoutMode';
import { daysBetween, isoDate } from './dates';
import { useAppState } from './store';
import { resumePendingJob } from './views/Coach';
import { startSync } from './server';
import { setState } from './store';
import { ErrorBoundary } from './components/ErrorBoundary';

startSync();

export type Tab = 'today' | 'train' | 'eat' | 'shop' | 'coach' | 'settings' | 'figures' | 'train-mobility' | 'library' | 'studio';

const TABS: { id: Tab; label: string; icon: string }[] = [
  { id: 'today', label: 'Today', icon: '🏠' },
  { id: 'train', label: 'Train', icon: '🏋️' },
  { id: 'eat', label: 'Eat', icon: '🥗' },
  { id: 'shop', label: 'Shop', icon: '🛒' },
  { id: 'coach', label: 'Coach', icon: '💬' },
];

function parseHash(): { tab: Tab; ack: string | null } {
  const h = decodeURIComponent(location.hash.slice(1));
  if (h.startsWith('ack=')) return { tab: 'today', ack: h.slice(4) };
  const main = h.split('/')[0];
  const tab = ([...TABS.map((t) => t.id), 'settings', 'figures', 'train-mobility', 'library', 'studio'] as string[]).includes(main) ? (main as Tab) : 'today';
  return { tab, ack: null };
}

export default function App() {
  const [tab, setTab] = useState<Tab>(() => parseHash().tab);
  const [ack, setAck] = useState<string | null>(() => parseHash().ack);
  const s = useAppState();
  const checkInDue = !!s.pendingJob || s.isDefaultPlan || daysBetween(isoDate(), s.nextCheckIn) <= 0;

  useEffect(() => {
    history.replaceState(null, '', `#${tab}`);
    window.scrollTo(0, 0);
  }, [tab]);

  // Notification taps (service worker message or URL hash) and background jobs.
  useEffect(() => {
    const go = () => {
      const p = parseHash();
      setTab(p.tab);
      setAck(p.ack);
    };
    const onMsg = (e: MessageEvent) => {
      if (e.data?.type === 'navigate' && typeof e.data.url === 'string') {
        location.hash = new URL(e.data.url).hash;
        go();
      }
    };
    const onVisible = () => {
      if (document.visibilityState === 'visible') void resumePendingJob();
    };
    window.addEventListener('hashchange', go);
    navigator.serviceWorker?.addEventListener('message', onMsg);
    document.addEventListener('visibilitychange', onVisible);
    void resumePendingJob();
    return () => {
      window.removeEventListener('hashchange', go);
      navigator.serviceWorker?.removeEventListener('message', onMsg);
      document.removeEventListener('visibilitychange', onVisible);
    };
  }, []);

  if (s.activeWorkout)
    return (
      <ErrorBoundary
        standalone
        onHome={() => {
          // le serie già fatte sono salvate: si esce dalla modalità allenamento
          setState({ activeWorkout: null });
          setTab('today');
        }}
      >
        <WorkoutMode />
      </ErrorBoundary>
    );

  return (
    <div className="app">
      <button type="button" className="gear" aria-label="Settings" onClick={() => setTab('settings')}>
        ⚙️
      </button>
      <main>
        <ErrorBoundary key={tab} onHome={() => setTab('today')}>
        {tab === 'today' && <Today go={setTab} highlight={ack} />}
        {tab === 'train' && <Train />}
        {tab === 'train-mobility' && <Train initial="mobility" />}
        {tab === 'eat' && <Eat />}
        {tab === 'shop' && <Shop go={setTab} />}
        {tab === 'coach' && <Coach go={setTab} />}
        {tab === 'settings' && <Settings />}
        {tab === 'figures' && <Figures />}
        {tab === 'library' && <Library go={setTab} />}
        {tab === 'studio' && <Studio go={setTab} />}
        </ErrorBoundary>
      </main>
      <nav className="tabbar">
        {TABS.map((t) => (
          <button type="button" key={t.id} className={tab === t.id || (t.id === 'train' && tab === 'train-mobility') || (t.id === 'coach' && (tab === 'library' || tab === 'studio')) ? 'active' : ''} onClick={() => setTab(t.id)}>
            <span className="tab-icon">
              {t.icon}
              {t.id === 'coach' && checkInDue && <span className="dot" />}
            </span>
            <span className="tab-label">{t.label}</span>
          </button>
        ))}
      </nav>
    </div>
  );
}
