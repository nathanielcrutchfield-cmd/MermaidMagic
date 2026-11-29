import { useGame } from '../store';
import { tierProgress } from '../lib/game';
import { useUI } from './uiStore';

export function Header({ onLock }: { onLock: () => void }) {
  const shells = useGame((s) => s.shells);
  const sparkle = useGame((s) => s.sparkle);
  const p = tierProgress(sparkle);
  return (
    <header>
      <div className="pill">🐚 {shells}</div>
      <div className="meter">
        <div>✨ {p.name}{p.next ? ` · ${p.next.needed} to ${p.next.name}` : ''}</div>
        <div className="bar"><div className="fill" style={{ width: `${p.percent}%` }} /></div>
      </div>
      <button className="lock" onClick={onLock} aria-label="Grown-ups">🔒</button>
    </header>
  );
}

const TABS = [
  { id: 'home', icon: '🏝️', label: 'Lagoon' },
  { id: 'chores', icon: '🐚', label: 'Chores' },
  { id: 'dress', icon: '🪞', label: 'Dress Up' },
  { id: 'rescue', icon: '🫧', label: 'Rescue' },
  { id: 'town', icon: '🐠', label: 'Town' },
] as const;

export function Nav({ onTab }: { onTab: (t: (typeof TABS)[number]['id']) => void }) {
  const tab = useUI((s) => s.tab);
  return (
    <nav>
      {TABS.map((t) => (
        <button key={t.id} className={tab === t.id ? 'on' : ''} onClick={() => onTab(t.id)}>
          <span>{t.icon}</span>{t.label}
        </button>
      ))}
    </nav>
  );
}
