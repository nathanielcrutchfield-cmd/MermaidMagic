// Start screen: big logo, the mermaid and her twin, and one giant Play button.
import { useGame } from '../store';
import { tierIndex } from '../lib/game';
import { chime, say } from '../lib/sound';
import { Mermaid } from '../mermaid/Mermaid';
import { TwinMermaid } from '../mermaid/TwinMermaid';
import { Kelp } from '../town/scenes/common';

export function TitleScreen({ onPlay }: { onPlay: () => void }) {
  const look = useGame((s) => s.look);
  const sparkle = useGame((s) => s.sparkle);
  return (
    <div className="title">
      <svg className="titleKelp" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
        {[60, 170, 1430, 1540, 280, 1320].map((x, i) => <g key={x} transform={`translate(${x} 900) scale(2.6) translate(${-x} -900)`}><Kelp x={x} y={900} h={110 + (i % 3) * 35} color={i % 2 ? '#5cc98a' : '#3fb57a'} delay={i * 0.4} /></g>)}
        {Array.from({ length: 7 }, (_, i) => <path key={i} className="ray" style={{ animationDelay: `${i * 0.6}s` }} d={`M${150 + i * 230} 0 l110 0 l180 900 l-130 0 z`} fill="#fff" opacity=".12" />)}
      </svg>
      <h1 className="logo"><span>Mermaid</span><span>Magic</span></h1>
      <div className="titleCast">
        <div className="titleMe"><Mermaid look={look} tier={tierIndex(sparkle)} /></div>
        <div className="titleTwin"><TwinMermaid /></div>
      </div>
      <button className="playBtn" aria-label="Play" onClick={() => { chime(3); say('Mermaid Magic!'); onPlay(); }}>
        <svg viewBox="0 0 100 100" aria-hidden="true"><path d="M36 24 L78 50 L36 76 Z" fill="#fff" stroke="#4a2a45" strokeWidth="5" strokeLinejoin="round" /></svg>
      </button>
      <div className="version">Version {__BUILD__}</div>
    </div>
  );
}
