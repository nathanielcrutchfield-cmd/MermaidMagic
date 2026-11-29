// The scrolling underwater town. Tap a place: the mermaid swims there and goes in.
import { useState } from 'react';
import { useGame } from '../store';
import { tierIndex } from '../lib/game';
import { chime, say } from '../lib/sound';
import { MAP_PLACES, MAP_W, type MapPlace } from '../content/places';
import { useTown } from './townStore';
import { OUT, ol, olThin } from '../mermaid/style';
import { Mermaid } from '../mermaid/Mermaid';
import { Building } from './Building';
import { Fish, Kelp } from './scenes/common';
import { SceneBubbles } from './Ambient';
import { useStageScale } from './useStageScale';

const W = MAP_W, H = 900;

function Jelly({ x, y, c, delay }: { x: number; y: number; c: string; delay: number }) {
  return (
    <g className="jelly" style={{ animationDelay: `${delay}s` }}>
      <path d={`M${x - 34} ${y} C${x - 34} ${y - 50} ${x + 34} ${y - 50} ${x + 34} ${y} Z`} fill={c} fillOpacity=".85" {...ol} />
      {[-22, -8, 8, 22].map((d) => <path key={d} d={`M${x + d} ${y} c-8 20 8 30 0 50`} fill="none" stroke={c} strokeWidth="5" strokeLinecap="round" />)}
      <circle cx={x - 10} cy={y - 18} r="4" fill={OUT} /><circle cx={x + 10} cy={y - 18} r="4" fill={OUT} />
    </g>
  );
}

/** A big friendly turtle that carries little fish across town, like a bus. */
function TurtleBus() {
  return (
    <g className="bus">
      <path d="M-120 0 C-110 -70 90 -70 100 0 Z" fill="#4fbf7a" {...ol} />
      <rect x="-90" y="-62" width="160" height="36" rx="14" fill="#ffd84d" {...ol} />
      {[-62, -22, 18, 52].map((x, i) => <circle key={x} cx={x} cy="-44" r="11" fill={['#ff8fab', '#7fd3ee', '#ffd84d', '#b48cff'][i]} {...olThin} />)}
      <path d="M100 -20 C130 -40 160 -20 150 4 C140 20 110 14 100 0 Z" fill="#8fdc8a" {...ol} />
      <circle cx="135" cy="-12" r="5" fill={OUT} />
      <path d="M-80 0 C-90 20 -60 26 -50 4 M40 0 C40 22 70 24 70 2" fill="#8fdc8a" {...ol} />
    </g>
  );
}

function MapBack() {
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="sceneSvg" aria-hidden="true">
      <defs>
        <linearGradient id="sea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8fe3f5" /><stop offset=".55" stopColor="#4fbfe3" /><stop offset="1" stopColor="#2f9fd0" /></linearGradient>
      </defs>
      <rect width={W} height={H} fill="url(#sea)" />
      {[200, 700, 1300, 1900, 2500, 3000].map((x, i) => <path key={x} className="ray" style={{ animationDelay: `${i * 0.8}s` }} d={`M${x} 0 L${x + 120} 0 L${x + 300} 700 L${x + 160} 700 Z`} fill="#fff" opacity=".12" />)}
      <path d="M0 520 C200 420 380 470 560 430 C760 390 900 470 1100 420 C1320 370 1500 460 1700 410 C1900 360 2100 450 2300 410 C2520 370 2700 450 2900 400 C3050 370 3150 420 3200 410 V700 H0 Z" fill="#3fa7cf" opacity=".55" />
      <rect y="700" width={W} height="200" fill="#ffe6b3" />
      <path d={`M0 700 C400 680 800 715 1200 698 C1600 682 2000 716 2400 700 C2800 684 3000 712 3200 698`} fill="none" stroke={OUT} strokeWidth="3" />
      <rect y="770" width={W} height="64" fill="#f2cf9a" />
      {Array.from({ length: Math.ceil(W / 50) }, (_, i) => <ellipse key={i} cx={i * 50 + 25} cy={802 + (i % 2) * 8} rx="16" ry="8" fill="#e8bd84" />)}
      <path d={`M0 770 H${W} M0 834 H${W}`} stroke={OUT} strokeOpacity=".35" strokeWidth="3" />
      {Array.from({ length: Math.ceil(W / 180) }, (_, i) => <Kelp key={i} x={40 + i * 180 + (i % 3) * 20} y={712} h={90 + (i % 4) * 40} color={i % 2 ? '#5cc98a' : '#3fb57a'} delay={i * 0.3} />)}
      {Array.from({ length: Math.ceil(W / 270) }, (_, i) => (
        <g key={i}>
          <path d={`M${120 + i * 270} 870 c-10 -40 10 -40 0 -70 M${120 + i * 270} 840 c14 -14 24 -10 30 -24 M${120 + i * 270} 850 c-14 -10 -24 -6 -30 -20`} fill="none" stroke={['#ff8fab', '#ffb86b', '#b48cff'][i % 3]} strokeWidth="10" strokeLinecap="round" />
          <circle cx={200 + i * 270} cy="880" r="10" fill="#fff4f8" {...olThin} />
        </g>
      ))}
    </svg>
  );
}

function MapLife() {
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="sceneSvg" aria-hidden="true">
      <g className="school1"><Fish x={0} y={150} color="#ffd84d" /><Fish x={50} y={180} color="#ffd84d" scale={0.8} /><Fish x={-30} y={200} color="#ffd84d" scale={0.9} /></g>
      <g className="school2"><Fish x={3600} y={260} color="#ff8fab" flip /><Fish x={3250} y={290} color="#ff8fab" flip scale={0.8} /></g>
      <g className="school3"><Fish x={0} y={620} color="#b48cff" scale={0.9} /><Fish x={-60} y={640} color="#7fd3ee" scale={0.7} /></g>
      <g transform="translate(0 110)"><TurtleBus /></g>
      <Jelly x={1060} y={180} c="#ffb3e0" delay={0} />
      <Jelly x={2180} y={140} c="#c9b6ff" delay={1.5} />
      <Jelly x={2960} y={220} c="#ffd0a8" delay={0.7} />
    </svg>
  );
}

export function TownMap({ onEnter, onExit }: { onEnter: (id: string) => void; onExit: () => void }) {
  const k = useStageScale(1600, H);
  const look = useGame((s) => s.look);
  const wear = useTown((s) => s.wear);
  const sparkle = useGame((s) => s.sparkle);
  const [me, setMe] = useState({ x: 720, y: 600 });
  const [busy, setBusy] = useState(false);
  const [wobble, setWobble] = useState<string | null>(null);
  const [lean, setLean] = useState(0);

  function go(p: MapPlace) {
    if (busy) return;
    if (!p.open) {
      setWobble(p.id); setTimeout(() => setWobble(null), 600);
      return say(`The ${p.name} is coming soon!`);
    }
    setBusy(true);
    setLean(p.x + 150 > me.x ? 12 : -12);
    setMe({ x: p.x + 150, y: 600 });
    setTimeout(() => setLean(0), 1000);
    chime(2); say(`Let's go to the ${p.name}!`);
    setTimeout(() => { setBusy(false); onEnter(p.id); }, 1100);
  }

  return (
    <div className="townRoot" style={{ background: '#4fbfe3' }}>
      <div className="scroller" ref={(el) => { if (el && !el.dataset.init) { el.dataset.init = '1'; el.scrollLeft = 200 * k; } }}>
        <div style={{ width: W * k, height: H * k, position: 'relative' }}>
          <div className="tstage" style={{ width: W, height: H, transform: `scale(${k})` }}>
            <div className="layer"><MapBack /></div>
            <div className="layer"><MapLife /></div>
            {MAP_PLACES.map((p) => (
              <button key={p.id} className={`hit building ${wobble === p.id ? 'wobble' : ''}`} style={{ left: p.x - 10, top: 250, width: 320, height: 520 }} onClick={() => go(p)} aria-label={p.name}>
                <svg viewBox={`${p.x - 10} 250 320 520`} className="sceneSvg"><Building p={p} /></svg>
              </button>
            ))}
            <div className="mapShadow" style={{ left: me.x - 50 }} />
            <div className="ent mapMermaid" style={{ left: me.x - 70, top: me.y - 115, width: 140, height: 231 }}>
              <div className="mmInner" style={{ transform: `rotate(${lean}deg)` }}><div className="swimBob"><Mermaid look={look} tier={tierIndex(sparkle)} wear={wear} /></div></div>
              <div className="breath" aria-hidden="true"><span /><span /><span /></div>
            </div>
            <SceneBubbles w={W} h={H} n={20} />
          </div>
        </div>
      </div>
      <button className="backBtn" onClick={onExit} aria-label="Back to the lagoon">⬅</button>
      <div className="placeName">🐠 Ocean Town</div>
    </div>
  );
}
