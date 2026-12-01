import { useGame } from '../store';
import { ROUTINES, ROUTINE_IDS } from '../content/chores';
import { choresToday, markDone } from '../lib/game';
import { confetti } from '../ui/effects';
import { chime, say } from '../lib/sound';
import { useUI } from '../ui/uiStore';

export function Chores() {
  const routine = useUI((s) => s.routine);
  const setUI = useUI((s) => s.set);
  const chores = useGame((s) => s.chores);
  const status = useGame((s) => s.status);
  const apply = useGame((s) => s.apply);
  const g = useGame();
  const list = choresToday(g, routine);
  const R = ROUTINES[routine];

  const tap = (id: string) => {
    const c = chores.find((x) => x.id === id)!;
    const st = status[id];
    if (!st) {
      apply((s) => markDone(s, id));
      if (c.needsApproval) { chime(2); say(`${c.plainName}. Great job! Ask a grown-up to check it.`); }
      else { chime(4); confetti(); say(`${c.plainName}. Great job! +${c.shells} shells!`); }
    } else if (st === 'pending') say('Waiting for a grown-up to check!');
    else say('You already did that one! Yay!');
  };

  return (
    <>
      <h2>{R.icon} {R.label}</h2>
      <p className="sub">Tap a shell when you finish!</p>
      <div className="tabs">
        {ROUTINE_IDS.map((k) => (
          <button key={k} className={k === routine ? 'on' : ''} onClick={() => { setUI({ routine: k }); say(ROUTINES[k].label + ' chores'); }}>
            {ROUTINES[k].icon} {ROUTINES[k].label}
          </button>
        ))}
      </div>
      <div className="grid">
        {list.map((c) => {
          const st = status[c.id] ?? '';
          return (
            <button key={c.id} className={`chore ${st}`} onClick={() => tap(c.id)}>
              <div className="ci">{c.icon}</div>
              <div className="cn">{c.funName}</div>
              <div className="cp">{c.plainName}</div>
              <div className="cs">{st === 'done' ? `✅ Done! +${c.shells} 🐚` : st === 'pending' ? '⏳ Grown-up check' : 'Tap when done'}</div>
            </button>
          );
        })}
        {!list.length && <p className="sub">No chores here today! 🎉</p>}
      </div>
    </>
  );
}
