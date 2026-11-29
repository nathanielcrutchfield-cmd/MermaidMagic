import { useGame } from '../store';
import { CATEGORIES, CATEGORY_IDS, type CategoryId, type Option } from '../content/cosmetics';
import { isOwned, pickOption, tierIndex } from '../lib/game';
import { chime, say } from '../lib/sound';
import { confetti } from '../ui/effects';
import { useUI } from '../ui/uiStore';
import { Mermaid } from '../mermaid/Mermaid';

const RAINBOW_SWATCH = 'linear-gradient(#FFB3C7,#FFE4A8,#B8F2C2,#A8D4F5,#D3B8F5)';

function OptionFace({ cat, o }: { cat: CategoryId; o: Option }) {
  const type = CATEGORIES[cat].type;
  if (type === 'color') return <div className="sw" style={{ background: o.value === 'rainbow' ? RAINBOW_SWATCH : o.value }} />;
  if (type === 'pet') return o.value ? <span className="pe">{o.value}</span> : <>None</>;
  return <>{o.label}</>;
}

export function DressUp() {
  const cat = useUI((s) => s.dressCat);
  const setUI = useUI((s) => s.set);
  const g = useGame();
  const C = CATEGORIES[cat];

  const pick = (o: Option) => {
    const r = pickOption(g, cat, o.id);
    if (r.kind === 'tooPoor') return say(`You need ${r.missing} more shells. Do chores to earn shells!`);
    g.apply(() => r.state);
    if (r.kind === 'bought') { chime(4); confetti(); say('You unlocked it!'); return; }
    chime(1);
    if (C.type === 'style' && o.id !== 'none') say(o.label);
  };

  return (
    <div className="dress">
      <div className="preview">
        <div className="stage"><Mermaid look={g.look} tier={tierIndex(g.sparkle)} /></div>
        <input className="nameIn" value={g.mermaidName} maxLength={14} aria-label="Mermaid name"
          onChange={(e) => g.apply((s) => ({ ...s, mermaidName: e.target.value.slice(0, 14) }))} />
      </div>
      <div>
        <div className="cats">
          {CATEGORY_IDS.map((k) => (
            <button key={k} className={`cat ${k === cat ? 'on' : ''}`} onClick={() => { setUI({ dressCat: k }); say(CATEGORIES[k].label); }}>
              <span>{CATEGORIES[k].icon}</span>{CATEGORIES[k].label}
            </button>
          ))}
        </div>
        <div className="opts">
          {C.options.map((o: Option) => (
            <button key={o.id} className={`opt ${g.look[cat] === o.id ? 'sel' : ''}`} onClick={() => pick(o)} aria-label={o.label}>
              <OptionFace cat={cat} o={o} />
              {!isOwned(g, cat, o.id) && <div className="lk">🔒 {o.cost} 🐚</div>}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
