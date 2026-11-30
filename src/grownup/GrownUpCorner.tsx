import { useState } from 'react';
import { useGame } from '../store';
import { ROUTINES, ROUTINE_IDS, type Routine } from '../content/chores';
import { CHORE_REWARD, TEST_GIFT } from '../content/economy';
import * as G from '../lib/game';
import { useUI } from '../ui/uiStore';
import { useTown } from '../town/townStore';
import { useSettings } from '../ui/settingsStore';

export function GrownUpCorner({ onClose }: { onClose: () => void }) {
  const g = useGame();
  const setUI = useUI((s) => s.set);
  const [armed, setArmed] = useState(false);
  const [draft, setDraft] = useState({ routine: 'morning' as Routine, icon: '', plainName: '', funName: '' });
  const voice = useSettings((v) => v.voice);
  const setSettings = useSettings((v) => v.set);
  const pending = g.chores.filter((c) => g.status[c.id] === 'pending');

  /** Apply a rule that might level up; remember the level-up to celebrate on close. */
  const levelUp = (fn: (s: G.GameState) => { state: G.GameState; newTier?: string }) => {
    let tier: string | undefined;
    g.apply((s) => { const r = fn(s); tier = r.newTier; return r.state; });
    if (tier) setUI({ later: `${g.mermaidName} reached ${tier}!` });
  };

  const add = () => {
    if (!draft.plainName.trim()) return;
    g.apply((s) => G.addChore(s, draft));
    setDraft({ ...draft, icon: '', plainName: '', funName: '' });
  };

  const eraseAll = () => {
    if (!armed) return setArmed(true);
    g.resetAll();
    useTown.getState().resetTown();
    setUI({ modal: null, tab: 'dress', later: '' });
  };

  return (
    <div className="pp">
      <h3>Grown-up Corner</h3>

      <h4>Waiting for a check ({pending.length})</h4>
      {pending.map((c) => (
        <div className="row" key={c.id}>
          <span style={{ fontSize: 26 }}>{c.icon}</span>
          <span className="grow">{c.plainName}</span>
          <button className="mini ok" onClick={() => levelUp((s) => G.approve(s, c.id))}>✓ Done</button>
          <button className="mini no" onClick={() => g.apply((s) => G.reject(s, c.id))}>Not yet</button>
        </div>
      ))}
      {!pending.length && <p className="tiny">Nothing waiting.</p>}
      {pending.length > 1 && <button className="mini ok" onClick={() => levelUp(G.approveAll)}>✓ Approve all</button>}

      <h4>Chore lists</h4>
      {ROUTINE_IDS.map((r) => (
        <div key={r}>
          <b>{ROUTINES[r].icon} {ROUTINES[r].label}</b>
          {G.choresFor(g, r).map((c) => (
            <div className="row" key={c.id}>
              <span>{c.icon}</span>
              <span className="grow">{c.funName} <span className="tiny">({c.plainName})</span></span>
              <button className="mini" aria-label={`Delete ${c.plainName}`} onClick={() => g.apply((s) => G.deleteChore(s, c.id))}>✕</button>
            </div>
          ))}
        </div>
      ))}
      <div className="row">
        <select value={draft.routine} onChange={(e) => setDraft({ ...draft, routine: e.target.value as Routine })}>
          {ROUTINE_IDS.map((r) => <option key={r} value={r}>{ROUTINES[r].label}</option>)}
        </select>
        <input placeholder="🐟" maxLength={4} style={{ width: 70 }} value={draft.icon} onChange={(e) => setDraft({ ...draft, icon: e.target.value })} />
        <input className="grow" placeholder="Feed the fish" value={draft.plainName} onChange={(e) => setDraft({ ...draft, plainName: e.target.value })} />
      </div>
      <div className="row">
        <input className="grow" placeholder="Mermaid name (optional)" value={draft.funName} onChange={(e) => setDraft({ ...draft, funName: e.target.value })} />
        <button className="mini ok" onClick={add}>+ Add chore</button>
      </div>

      <h4>Family in the bubbles</h4>
      {g.family.map((f) => (
        <div className="row" key={f.id}>
          <span style={{ fontSize: 24 }}>{f.icon}</span>
          <input className="grow" defaultValue={f.name} maxLength={14} onChange={(e) => g.apply((s) => G.renameFamily(s, f.id, e.target.value))} />
        </div>
      ))}

      <h4>Settings</h4>
      <div className="row">
        <span className="grow">Read words out loud <span className="tiny">(off = kids read the word bubbles themselves)</span></span>
        <button className={`mini ${voice ? 'ok' : ''}`} onClick={() => setSettings({ voice: !voice })}>{voice ? '🔊 On' : '🔇 Off'}</button>
      </div>

      <h4>Testing tools</h4>
      <div className="row">
        <button className="mini" onClick={() => g.apply((s) => G.giveTest(s, 'shells').state)}>+{TEST_GIFT.shells} 🐚</button>
        <button className="mini" onClick={() => levelUp((s) => G.giveTest(s, 'sparkle'))}>+{TEST_GIFT.sparkle} ✨</button>
        <button className="mini" onClick={() => g.apply((s) => ({ ...s, status: {} }))}>Reset today</button>
        <button className="mini no" onClick={eraseAll}>{armed ? 'Tap again to erase' : 'Erase everything'}</button>
      </div>
      <p className="tiny">Each approved chore = +{CHORE_REWARD.shells} shells and +{CHORE_REWARD.sparkle} sparkle. Progress is saved on this device only.</p>
      <p style={{ textAlign: 'center' }}><button className="btn go" onClick={onClose}>Back to the lagoon</button></p>
    </div>
  );
}
