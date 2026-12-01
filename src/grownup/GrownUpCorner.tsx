import { useState } from 'react';
import { useGame } from '../store';
import { ROUTINES, ROUTINE_IDS, type Routine } from '../content/chores';
import { CHORE_REWARD, TEST_GIFT } from '../content/economy';
import * as G from '../lib/game';
import { useUI } from '../ui/uiStore';
import { useTown } from '../town/townStore';
import { ChoreManager } from './ChoreEditor';
import { FamilyPortrait } from '../ui/FamilyPortrait';
import { FAMILY_LOOKS, FAMILY_LOOK_IDS } from '../content/family';
import { useSettings } from '../ui/settingsStore';

export function GrownUpCorner({ onClose }: { onClose: () => void }) {
  const g = useGame();
  const setUI = useUI((s) => s.set);
  const [armed, setArmed] = useState(false);
  const voice = useSettings((v) => v.voice);
  const setSettings = useSettings((v) => v.set);
  const pending = g.chores.filter((c) => g.status[c.id] === 'pending');

  /** Apply a rule that might level up; remember the level-up to celebrate on close. */
  const levelUp = (fn: (s: G.GameState) => { state: G.GameState; newTier?: string }) => {
    let tier: string | undefined;
    g.apply((s) => { const r = fn(s); tier = r.newTier; return r.state; });
    if (tier) setUI({ later: `${g.mermaidName} reached ${tier}!` });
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

      <h4>Chores <span className="tiny">(only grown-ups can change these)</span></h4>
      <ChoreManager />

      <h4>Family in the bubbles</h4>
      {g.family.map((f) => (
        <div className="row" key={f.id}>
          <span className="famMini"><FamilyPortrait member={f} close still /></span>
          <input className="grow" defaultValue={f.name} maxLength={14} onChange={(e) => g.apply((s) => G.renameFamily(s, f.id, e.target.value))} />
          <select value={f.look} aria-label={`Look for ${f.name}`} onChange={(e) => g.apply((s) => G.setFamilyLook(s, f.id, e.target.value))}>
            {FAMILY_LOOK_IDS.map((id) => <option key={id} value={id}>{FAMILY_LOOKS[id].label}</option>)}
          </select>
        </div>
      ))}

      <h4>Settings</h4>
      <div className="row">
        <span className="grow">Grown-up PIN <span className="tiny">(asked every time someone opens Grown-up Corner)</span></span>
        <button className="mini" onClick={() => { setSettings({ pinHash: '', pinSalt: '' }); setUI({ modal: 'gate' }); }}>Change PIN</button>
      </div>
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
      <p className="tiny">Progress is saved on this device only.</p>
      <p style={{ textAlign: 'center' }}><button className="btn go" onClick={onClose}>Back to the lagoon</button></p>
    </div>
  );
}
