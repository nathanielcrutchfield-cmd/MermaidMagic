// Grown-up chore editing: list, full editor, and the ideas library.
import { useState } from 'react';
import { useGame } from '../store';
import * as G from '../lib/game';
import { CHORE_ICONS, CHORE_IDEAS, DAY_LETTERS, EVERY_DAY, ROUTINES, ROUTINE_IDS, daysLabel, newChore, type Chore, type Routine } from '../content/chores';

function Editor({ start, onSave, onCancel, onDelete }: { start: Chore; onSave: (c: Chore) => void; onCancel: () => void; onDelete?: () => void }) {
  const [c, setC] = useState<Chore>(start);
  const [sure, setSure] = useState(false);
  const set = (p: Partial<Chore>) => setC({ ...c, ...p });
  const toggleDay = (d: number) => set({ days: c.days.includes(d) ? c.days.filter((x) => x !== d) : [...c.days, d].sort() });
  return (
    <div className="choreEdit">
      <div className="cePreview"><span>{c.icon}</span><b>{c.funName || c.plainName || 'New chore'}</b><small>{c.plainName}</small></div>

      <label>What to do (shown under the picture)
        <input value={c.plainName} maxLength={40} placeholder="Feed the fish" onChange={(e) => set({ plainName: e.target.value })} />
      </label>
      <label>Fun mermaid name (optional)
        <input value={c.funName === c.plainName ? '' : c.funName} maxLength={40} placeholder="Feed the Sea Pup" onChange={(e) => set({ funName: e.target.value })} />
      </label>

      <div className="ceLabel">Picture</div>
      <div className="ceIcons">
        {Object.entries(CHORE_ICONS).map(([group, icons]) => (
          <div key={group} className="ceIconGroup"><span>{group}</span>
            {icons.map((i) => <button key={i} className={c.icon === i ? 'on' : ''} onClick={() => set({ icon: i })}>{i}</button>)}
          </div>
        ))}
      </div>

      <div className="ceLabel">When</div>
      <div className="ceChips">{ROUTINE_IDS.map((r) => <button key={r} className={c.routine === r ? 'on' : ''} onClick={() => set({ routine: r })}>{ROUTINES[r].icon} {ROUTINES[r].label}</button>)}</div>

      <div className="ceLabel">Days <span className="tiny">({c.days.length ? daysLabel(c.days) : 'pick at least one'})</span></div>
      <div className="ceChips">
        {DAY_LETTERS.map((l, d) => <button key={d} className={`day ${c.days.includes(d) ? 'on' : ''}`} onClick={() => toggleDay(d)}>{l}</button>)}
        <button onClick={() => set({ days: [...EVERY_DAY] })}>Every day</button>
        <button onClick={() => set({ days: [1, 2, 3, 4, 5] })}>Weekdays</button>
        <button onClick={() => set({ days: [0, 6] })}>Weekends</button>
      </div>

      <div className="ceLabel">Reward</div>
      <div className="ceChips">
        <span className="stepper">🐚 <button onClick={() => set({ shells: Math.max(0, c.shells - 5) })}>−</button><b>{c.shells}</b><button onClick={() => set({ shells: Math.min(50, c.shells + 5) })}>+</button></span>
        <span className="stepper">✨ <button onClick={() => set({ sparkle: Math.max(0, c.sparkle - 1) })}>−</button><b>{c.sparkle}</b><button onClick={() => set({ sparkle: Math.min(3, c.sparkle + 1) })}>+</button></span>
      </div>

      <div className="ceChips">
        <button className={c.needsApproval ? 'on' : ''} onClick={() => set({ needsApproval: !c.needsApproval })}>{c.needsApproval ? '✅ Grown-up checks it' : '⭐ Counts right away (trusted)'}</button>
      </div>

      <div className="row" style={{ justifyContent: 'flex-end', marginTop: 8 }}>
        {onDelete && <button className="mini no" onClick={() => (sure ? onDelete() : setSure(true))}>{sure ? 'Tap again to delete' : '🗑 Delete'}</button>}
        <span className="grow" />
        <button className="mini" onClick={onCancel}>Cancel</button>
        <button className="mini ok" disabled={!c.plainName.trim() || !c.days.length} onClick={() => onSave(c)}>💾 Save</button>
      </div>
    </div>
  );
}

export function ChoreManager() {
  const g = useGame();
  const [editing, setEditing] = useState<Chore | 'new' | null>(null);
  const [ideas, setIdeas] = useState(false);

  if (editing) {
    const isNew = editing === 'new';
    const start = isNew ? newChore('new', { plainName: '', routine: 'anytime' }) : editing;
    return (
      <Editor
        key={start.id}
        start={start}
        onCancel={() => setEditing(null)}
        onDelete={isNew ? undefined : () => { g.apply((s) => G.deleteChore(s, start.id)); setEditing(null); }}
        onSave={(c) => { g.apply((s) => (isNew ? G.addChore(s, c) : G.updateChore(s, c.id, c))); setEditing(null); }}
      />
    );
  }

  if (ideas) {
    const have = new Set(g.chores.map((c) => c.plainName.toLowerCase()));
    return (
      <div>
        <div className="row"><b className="grow">Chore ideas — tap to add</b><button className="mini" onClick={() => setIdeas(false)}>Done</button></div>
        {ROUTINE_IDS.map((r) => {
          const list = CHORE_IDEAS.filter((i) => i.routine === r);
          return list.length ? (
            <div key={r}>
              <div className="ceLabel">{ROUTINES[r].icon} {ROUTINES[r].label}</div>
              <div className="ideaGrid">
                {list.map((i) => {
                  const added = have.has(i.plainName.toLowerCase());
                  return <button key={i.plainName} disabled={added} className="idea" onClick={() => g.apply((s) => G.addChore(s, i))}><span>{i.icon}</span>{i.plainName}{added && <em>Added ✓</em>}</button>;
                })}
              </div>
            </div>
          ) : null;
        })}
      </div>
    );
  }

  return (
    <div>
      <div className="row">
        <button className="mini ok" onClick={() => setEditing('new')}>＋ New chore</button>
        <button className="mini" onClick={() => setIdeas(true)}>💡 Chore ideas</button>
      </div>
      {ROUTINE_IDS.map((r: Routine) => {
        const list = G.choresFor(g, r);
        return (
          <div key={r}>
            <div className="ceLabel">{ROUTINES[r].icon} {ROUTINES[r].label} <span className="tiny">({list.length})</span></div>
            {!list.length && <p className="tiny">No chores here.</p>}
            {list.map((c, i) => (
              <div className={`row choreRow ${c.paused ? 'paused' : ''}`} key={c.id}>
                <span style={{ fontSize: 26 }}>{c.icon}</span>
                <span className="grow">
                  <b>{c.funName}</b> <span className="tiny">({c.plainName})</span><br />
                  <span className="tiny">{daysLabel(c.days)} · 🐚{c.shells} ✨{c.sparkle} · {c.needsApproval ? 'grown-up checks' : 'trusted'}{c.paused ? ' · PAUSED' : ''}</span>
                </span>
                <button className="mini" aria-label="Move up" disabled={i === 0} onClick={() => g.apply((s) => G.moveChore(s, c.id, -1))}>↑</button>
                <button className="mini" aria-label="Move down" disabled={i === list.length - 1} onClick={() => g.apply((s) => G.moveChore(s, c.id, 1))}>↓</button>
                <button className="mini" aria-label={c.paused ? 'Resume' : 'Pause'} onClick={() => g.apply((s) => G.updateChore(s, c.id, { paused: !c.paused }))}>{c.paused ? 'Resume' : 'Pause'}</button>
                <button className="mini" aria-label={`Edit ${c.plainName}`} onClick={() => setEditing(c)}>✏️</button>
              </div>
            ))}
          </div>
        );
      })}
    </div>
  );
}
