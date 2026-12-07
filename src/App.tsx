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
import { Onboarding } from './views/Onboarding';
import { WorkoutMode } from './workout/WorkoutMode';
import { daysBetween, isoDate } from './dates';
import { useAppState } from './store';
import { resumePendingJob } from './views/Coach';
import { startSync } from './server';
import { setState } from './store';
import { ErrorBoundary } from './components/ErrorBoundary';
import { MoveBanner } from './components/MoveBanner';
import { Icon, type IconName } from './components/Icons';
import { t } from './i18n';

startSync();

export type Tab = 'today' | 'train' | 'eat' | 'shop' | 'coach' | 'settings' | 'figures' | 'train-mobility' | 'library' | 'studio';

const TABS: { id: Tab; label: string; icon: IconName }[] = [
  { id: 'today', label: t('tabs.today'), icon: 'home' },
  { id: 'train', label: t('tabs.train'), icon: 'dumbbell' },
  { id: 'eat', label: t('tabs.eat'), icon: 'utensils' },
  { id: 'shop', label: t('tabs.shop'), icon: 'cart' },
  { id: 'coach', label: t('tabs.coach'), icon: 'message' },
];

/** Pagine secondarie: si aprono sopra una scheda e hanno la barra in alto con "Indietro". */
const SUBPAGES: Tab[] = ['settings', 'figures', 'library', 'studio'];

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
  const [stack, setStack] = useState<Tab[]>([]);
  const s = useAppState();
  const checkInDue = !!s.pendingJob || s.isDefaultPlan || daysBetween(isoDate(), s.nextCheckIn) <= 0;

  useEffect(() => {
    history.replaceState(null, '', `#${tab}`);
    window.scrollTo(0, 0);
    // Chat: schermata a colonna fissa, il documento non scorre (vedi .chat-mode in index.css).
    document.documentElement.classList.toggle('chat-lock', tab === 'coach');
    return () => document.documentElement.classList.remove('chat-lock');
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
          setStack([]);
          setTab('today');
        }}
      >
        <WorkoutMode />
      </ErrorBoundary>
    );

  // Primo avvio (o "Rifai il piano" dalle Impostazioni): 7 domande e poi "Il tuo piano".
  if (!s.onboardingDone) {
    const hasHistory = !!s.profile || !s.isDefaultPlan || s.chat.length > 0 || Object.keys(s.logs).length > 0;
    return (
      <ErrorBoundary standalone onHome={() => setState({ onboardingDone: true })}>
        <main className="ob-main">
          <MoveBanner />
          <Onboarding onCancel={hasHistory ? () => setState({ onboardingDone: true }) : undefined} />
        </main>
      </ErrorBoundary>
    );
  }

  // Navigazione: le pagine secondarie ricordano da dove si arriva; le schede principali azzerano la pila.
  const go = (t: Tab) => {
    setStack((st) => (SUBPAGES.includes(t) ? (t === tab ? st : [...st, tab]) : []));
    setTab(t);
  };
  const goBack = () => {
    const prev = stack.at(-1) ?? (tab === 'library' || tab === 'studio' ? 'settings' : 'today');
    setStack((st) => st.slice(0, -1));
    setTab(prev);
  };
  const sub = SUBPAGES.includes(tab);
  const base = sub ? (stack[0] ?? 'today') : tab; // scheda evidenziata nella barra

  return (
    <div className={`app${sub ? ' has-topbar' : ''}${tab === 'coach' ? ' chat-mode' : ''}`}>
      {sub && (
        <div className="topbar">
          <button type="button" className="back" onClick={goBack}>
            <Icon name="chevronLeft" />
            {t('common.back')}
          </button>
        </div>
      )}
      <main>
        <ErrorBoundary key={tab} onHome={() => go('today')}>
        {tab === 'today' && <MoveBanner />}
        {tab === 'today' && <Today go={go} highlight={ack} />}
        {tab === 'train' && <Train />}
        {tab === 'train-mobility' && <Train initial="mobility" />}
        {tab === 'eat' && <Eat />}
        {tab === 'shop' && <Shop go={go} />}
        {tab === 'coach' && <Coach go={go} />}
        {tab === 'settings' && <Settings go={go} />}
        {tab === 'figures' && <Figures />}
        {tab === 'library' && <Library go={go} />}
        {tab === 'studio' && <Studio />}
        </ErrorBoundary>
      </main>
      <nav className="tabbar">
        {TABS.map((t) => (
          <button type="button" key={t.id} className={base === t.id || (t.id === 'train' && base === 'train-mobility') ? 'active' : ''} onClick={() => go(t.id)}>
            <span className="tab-icon">
              <Icon name={t.icon} />
              {t.id === 'coach' && checkInDue && <span className="dot" />}
            </span>
            <span className="tab-label">{t.label}</span>
          </button>
        ))}
      </nav>
    </div>
  );
}
