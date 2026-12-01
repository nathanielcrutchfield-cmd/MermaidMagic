import { useGame, gameState } from '../store';
import { choresToday, isAsleep, tierIndex } from '../lib/game';
import { twinNameOf } from '../lib/twin';
import { say, speak, speakable } from '../lib/sound';
import { Mermaid } from '../mermaid/Mermaid';
import { LagoonScene } from '../ui/LagoonScene';
import { TwinMermaid } from '../mermaid/TwinMermaid';

export function Lagoon() {
  useGame(); // re-render on any change
  const s = gameState();
  const asleep = isAsleep(s);
  const today = choresToday(s);
  const pending = today.filter((c) => s.status[c.id] === 'pending').length;
  const left = today.filter((c) => !s.status[c.id]).length;
  const msg = asleep
    ? 'Sweet dreams! See you tomorrow 🌙'
    : pending ? `Ask a grown-up to check ${pending} chore${pending > 1 ? 's' : ''}!`
    : left ? `${left} chores left today. Let's earn sparkle!`
    : 'You did everything today! ✨';
  const twin = twinNameOf(s);

  return (
    <div className="home">
      <LagoonScene night={asleep} />
      <div className="stage"><Mermaid look={s.look} tier={tierIndex(s.sparkle)} sleeping={asleep} /></div>
      <div className="nameplate">{s.mermaidName}</div>
      <button className="speech" onClick={() => speak(speakable(msg))}><span>💬</span>{msg}</button>
      <button className="twinCorner" onClick={() => say(`I'm ${twin}, your evil twin! I'm your exact opposite! Hee hee hee!`)}>
        <div className="t"><TwinMermaid still /></div>
        {twin} is watching…
      </button>
    </div>
  );
}
