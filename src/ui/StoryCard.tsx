import { useState } from 'react';
import { useGame } from '../store';
import type { Page } from '../lib/story';
import { speak } from '../lib/sound';
import { useSettings } from './settingsStore';
import { Mermaid } from '../mermaid/Mermaid';
import { TwinMermaid } from '../mermaid/TwinMermaid';
import { FamilyPortrait } from './FamilyPortrait';
import { tierIndex } from '../lib/game';

const STORY_BG = { backgroundImage: `url(${import.meta.env.BASE_URL}scenes/story.webp)` };

function Art({ p }: { p: Page }) {
  const g = useGame();
  const me = <Mermaid look={g.look} tier={tierIndex(g.sparkle)} />;
  const twin = <TwinMermaid />;
  if (p.art === 'family') {
    const f = g.family.find((x) => x.id === p.familyId);
    return <div className="storyArt" style={STORY_BG}><div className="sa">{me}</div><div className="sa">{f && <FamilyPortrait member={f} />}</div></div>;
  }
  if (p.art === 'both') return <div className="storyArt" style={STORY_BG}><div className="sa">{me}</div><div className="sa">{twin}</div></div>;
  return <div className="storyArt" style={STORY_BG}><div className="sa">{p.art === 'twin' ? twin : me}</div></div>;
}

/** One or more story pages with Next, and a "Hear it" voice button. */
export function StoryCard({ pages, replay, onDone }: { pages: Page[]; replay: boolean; onDone: () => void }) {
  const [i, setI] = useState(0);
  const p = pages[i];
  const last = i === pages.length - 1;
  const voice = useSettings((v) => v.voice);
  const hear = () => speak(`${p.title.replace(/[^\w\s!',.?]/g, '')} ${p.text.replace(/[^\w\s!',.?]/g, '')}`);
  return (
    <div className="story">
      <Art p={p} />
      <h3>{p.title}</h3>
      <p className="storyText">{p.text}</p>
      {pages.length > 1 && <div className="dots">{pages.map((_, j) => <span key={j} className={j === i ? 'on' : ''} />)}</div>}
      <div className="row" style={{ justifyContent: 'center' }}>
        {voice && <button className="btn" onClick={hear}>🔊 Hear it</button>}
        {last
          ? <button className="btn go" onClick={onDone}>{replay ? 'Close' : p.button ?? 'Yay! ✨'}</button>
          : <button className="btn go" onClick={() => setI(i + 1)}>Next ▶</button>}
      </div>
    </div>
  );
}
