import { useEffect, useState } from 'react';
import { Today } from './views/Today';
import { Train } from './views/Train';
import { Eat } from './views/Eat';
import { Shop } from './views/Shop';
import { Coach } from './views/Coach';
import { Settings } from './views/Settings';
import { daysBetween, isoDate } from './dates';
import { useAppState } from './store';

export type Tab = 'today' | 'train' | 'eat' | 'shop' | 'coach' | 'settings';

const TABS: { id: Tab; label: string; icon: string }[] = [
  { id: 'today', label: 'Today', icon: '🏠' },
  { id: 'train', label: 'Train', icon: '🏋️' },
  { id: 'eat', label: 'Eat', icon: '🥗' },
  { id: 'shop', label: 'Shop', icon: '🛒' },
  { id: 'coach', label: 'Coach', icon: '💬' },
];

function initialTab(): Tab {
  const h = location.hash.slice(1) as Tab;
  return [...TABS.map((t) => t.id), 'settings'].includes(h) ? h : 'today';
}

export default function App() {
  const [tab, setTab] = useState<Tab>(initialTab);
  const s = useAppState();
  const checkInDue = s.isDefaultPlan || daysBetween(isoDate(), s.nextCheckIn) <= 0;

  useEffect(() => {
    history.replaceState(null, '', `#${tab}`);
    window.scrollTo(0, 0);
  }, [tab]);

  return (
    <div className="app">
      <button type="button" className="gear" aria-label="Settings" onClick={() => setTab('settings')}>
        ⚙️
      </button>
      <main>
        {tab === 'today' && <Today go={setTab} />}
        {tab === 'train' && <Train />}
        {tab === 'eat' && <Eat />}
        {tab === 'shop' && <Shop />}
        {tab === 'coach' && <Coach go={setTab} />}
        {tab === 'settings' && <Settings />}
      </main>
      <nav className="tabbar">
        {TABS.map((t) => (
          <button type="button" key={t.id} className={tab === t.id ? 'active' : ''} onClick={() => setTab(t.id)}>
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
