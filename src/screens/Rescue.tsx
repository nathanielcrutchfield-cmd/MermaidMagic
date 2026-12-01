import { useGame } from '../store';
import { FamilyPortrait } from '../ui/FamilyPortrait';
import { allRescued, popBubble, rescueCost } from '../lib/game';
import { twinNameOf } from '../lib/twin';
import { chime, say } from '../lib/sound';
import { confetti } from '../ui/effects';
import { seenPages } from '../lib/story';
import { useUI } from '../ui/uiStore';

export function Rescue() {
  const g = useGame();

  const pop = (id: string, name: string) => {
    const r = popBubble(g, id);
    if (!r.ok) return say(`You need ${r.missing} more sparkle to pop this bubble!`);
    g.apply(() => r.state);
    chime(4); confetti(); say(`Pop! You saved ${name}! Hooray!`);
  };

  return (
    <>
      <h2>🫧 Save Your Family</h2>
      <p className="sub">{twinNameOf(g)} trapped your family in magic bubbles! Sparkle pops them. You have <b>{g.sparkle} ✨</b></p>
      <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fill,minmax(150px,1fr))', maxWidth: 760 }}>
        {g.family.map((f) => {
          if (g.rescued.includes(f.id)) {
            return <div key={f.id} className="fam freed"><div className="fi"><FamilyPortrait member={f} close /></div><b>{f.name}</b><span>Saved! 💖</span></div>;
          }
          const cost = rescueCost(g, f.id), ready = g.sparkle >= cost;
          return (
            <button key={f.id} className={`fam ${ready ? 'ready' : ''}`} onClick={() => pop(f.id, f.name)}>
              <div className="fi"><FamilyPortrait member={f} close still /></div><b>{f.name}</b>
              <span>{ready ? 'Tap to pop! ✨' : `Needs ${cost} ✨`}</span>
            </button>
          );
        })}
      </div>
      {allRescued(g) && <div className="banner">🎉 You saved the whole family! Chapter 2 is coming soon…</div>}
      <button className="storyBtn" disabled={!seenPages(g).length} onClick={() => useUI.getState().set({ modal: 'story', story: { pages: seenPages(g), replay: true } })}>📖 Story so far</button>
    </>
  );
}
