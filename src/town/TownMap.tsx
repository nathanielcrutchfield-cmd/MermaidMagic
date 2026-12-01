// The scrolling underwater town. Tap a place: the mermaid swims there and goes in.
import { useState } from 'react';
import { useGame } from '../store';
import { tierIndex } from '../lib/game';
import { chime, say } from '../lib/sound';
import { MAP_PLACES, MAP_W, type MapPlace } from '../content/places';
import { useTown } from './townStore';
import { OUT, ol, olThin } from '../mermaid/style';
import { Mermaid } from '../mermaid/Mermaid';
import { BUILDINGS, LOT_W } from './map/buildings';
import { Bench, Lamp, SoonTape, Starfish, GROUND } from './map/kit';
import { Kelp } from './scenes/common';
import { SceneBubbles } from './Ambient';
import { Axolotl, Crab, Dolphin, Jellyfish, Manta, SeaFish, Seahorse, TurtleBus, type Species } from './sealife';
import { useStageScale } from './useStageScale';

const W = MAP_W, H = 900;



/** Far-away reef city, drawn faint so the buildings stand out. */
function Skyline() {
  const towers = Array.from({ length: Math.ceil(W / 120) }, (_, i) => ({ x: i * 120 + ((i * 37) % 50), h: 120 + ((i * 53) % 140), dome: i % 3 === 0 }));
  return (
    <g opacity=".35">
      {towers.map((t, i) => (
        <g key={i}>
          <rect x={t.x} y={560 - t.h} width="70" height={t.h + 140} rx="18" fill="#2f86b8" />
          {t.dome && <circle cx={t.x + 35} cy={560 - t.h} r="40" fill="#2f86b8" />}
          {[0, 1, 2].map((r) => <rect key={r} x={t.x + 18} y={590 - t.h + r * 40} width="12" height="18" rx="5" fill="#bfefff" opacity=".6" />)}
        </g>
      ))}
    </g>
  );
}

function Coral({ x, y, c, s = 1 }: { x: number; y: number; c: string; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M0 0 C-4 -40 6 -50 0 -80 M0 -40 C14 -52 22 -50 30 -70 M0 -30 C-16 -40 -24 -38 -30 -60 M0 -60 C10 -66 12 -76 18 -88" fill="none" stroke={OUT} strokeWidth="16" strokeLinecap="round" />
      <path d="M0 0 C-4 -40 6 -50 0 -80 M0 -40 C14 -52 22 -50 30 -70 M0 -30 C-16 -40 -24 -38 -30 -60 M0 -60 C10 -66 12 -76 18 -88" fill="none" stroke={c} strokeWidth="10" strokeLinecap="round" />
    </g>
  );
}

function BrainCoral({ x, c }: { x: number; c: string }) {
  return (
    <g>
      <path d={`M${x - 40} ${GROUND + 4} C${x - 44} ${GROUND - 50} ${x + 44} ${GROUND - 50} ${x + 40} ${GROUND + 4} Z`} fill={c} {...ol} />
      <path d={`M${x - 26} ${GROUND - 6} C${x - 20} ${GROUND - 30} ${x - 6} ${GROUND - 10} ${x} ${GROUND - 30} C${x + 8} ${GROUND - 10} ${x + 20} ${GROUND - 30} ${x + 26} ${GROUND - 8}`} fill="none" stroke={OUT} strokeOpacity=".35" strokeWidth="3" />
    </g>
  );
}

function Chest({ x }: { x: number }) {
  return (
    <g>
      <rect x={x} y={GROUND + 60} width="70" height="40" rx="6" fill="#c98b4a" {...ol} />
      <path d={`M${x} ${GROUND + 62} C${x} ${GROUND + 36} ${x + 70} ${GROUND + 36} ${x + 70} ${GROUND + 62} Z`} fill="#d9a066" {...ol} />
      <rect x={x + 30} y={GROUND + 58} width="10" height="14" fill="#ffd84d" {...olThin} />
      <circle className="lampGlow" cx={x + 35} cy={GROUND + 44} r="16" fill="#fff6a8" opacity=".4" />
    </g>
  );
}

function MapBack() {
  const gaps = MAP_PLACES.map((p) => p.x + LOT_W + 40);
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="sceneSvg" aria-hidden="true">
      <defs>
        <linearGradient id="sea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8fe3f5" /><stop offset=".55" stopColor="#4fbfe3" /><stop offset="1" stopColor="#2f9fd0" /></linearGradient>
        <pattern id="sand" width="60" height="40" patternUnits="userSpaceOnUse"><circle cx="10" cy="10" r="2.5" fill="#f2cf9a" /><circle cx="40" cy="28" r="2" fill="#f2cf9a" /><circle cx="52" cy="8" r="1.6" fill="#e8bd84" /></pattern>
      </defs>
      <rect width={W} height={H} fill="url(#sea)" />
      {Array.from({ length: Math.ceil(W / 550) }, (_, i) => <path key={i} className="ray" style={{ animationDelay: `${i * 0.8}s` }} d={`M${200 + i * 550} 0 L${320 + i * 550} 0 L${500 + i * 550} 700 L${360 + i * 550} 700 Z`} fill="#fff" opacity=".12" />)}
      <Skyline />
      <path d={`M0 560 ${Array.from({ length: Math.ceil(W / 200) + 1 }, (_, i) => `Q${i * 200 + 100} ${520 + (i % 3) * 20} ${i * 200 + 200} ${560 + (i % 2) * 14}`).join(' ')} V720 H0 Z`} fill="#3fa7cf" opacity=".5" />
      <rect y="700" width={W} height="200" fill="#ffe6b3" />
      <rect y="700" width={W} height="200" fill="url(#sand)" />
      <path d={`M0 700 ${Array.from({ length: Math.ceil(W / 400) }, (_, i) => `C${i * 400 + 130} 686 ${i * 400 + 270} 714 ${i * 400 + 400} 700`).join(' ')}`} fill="none" stroke={OUT} strokeWidth="3" />
      {/* the road */}
      <rect y="772" width={W} height="62" fill="#e9d2b0" />
      {Array.from({ length: Math.ceil(W / 46) }, (_, i) => <ellipse key={i} cx={i * 46 + 23} cy={803 + (i % 2) * 6} rx="18" ry="9" fill="#d9bd94" stroke={OUT} strokeOpacity=".2" strokeWidth="2" />)}
      <path d={`M0 772 H${W} M0 834 H${W}`} stroke={OUT} strokeOpacity=".4" strokeWidth="3" />
      {/* between buildings: kelp, coral, lamps */}
      {gaps.map((gx, i) => (
        <g key={gx}>
          <Kelp x={gx - 22} y={712} h={150 + (i % 3) * 40} color={i % 2 ? '#5cc98a' : '#3fb57a'} delay={i * 0.4} />
          <Kelp x={gx + 6} y={712} h={110 + (i % 2) * 50} color="#4fbf7a" delay={i * 0.4 + 0.6} />
          {i % 2 ? <Coral x={gx + 30} y={GROUND} c="#ff8fab" s={0.8} /> : <BrainCoral x={gx + 26} c="#ffb86b" />}
        </g>
      ))}
      {/* sea floor details in front */}
      {Array.from({ length: Math.ceil(W / 260) }, (_, i) => (
        <g key={i}>
          <Starfish x={90 + i * 260} y={862 + (i % 2) * 14} c={['#ff9f6b', '#ff8fc0', '#ffd84d'][i % 3]} s={12} />
          <path d={`M${190 + i * 260} 880 c-12 -18 24 -18 12 0 z`} fill="#fff4f8" {...olThin} />
          {i % 3 === 1 && <Coral x={150 + i * 260} y={900} c={['#b48cff', '#ff8fab'][i % 2]} s={0.7} />}
        </g>
      ))}
      <Chest x={W - 300} />
    </svg>
  );
}

/** Things standing in front of the buildings (lamps, benches). */
function MapFront() {
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="sceneSvg" aria-hidden="true">
      {MAP_PLACES.map((p, i) => (
        <g key={p.id}>
          <Lamp x={p.x + LOT_W + 40} />
          {i % 3 === 1 && <Bench x={p.x - 70} />}
        </g>
      ))}
    </svg>
  );
}




/** One fish that keeps swimming across the whole town (always facing the way it moves). */
function Swimmer({ sp, y, dir, dur, delay, size = 0.6 }: { sp: Species; y: number; dir: 1 | -1; dur: number; delay: number; size?: number }) {
  return (
    <g className={dir > 0 ? 'swimR' : 'swimL'} style={{ animationDuration: `${dur}s`, animationDelay: `${-delay}s` }}>
      <g transform={`translate(0 ${y}) scale(${dir * size} ${size})`}>
        <g className="fishBob" style={{ animationDelay: `${delay * 0.3}s` }}><SeaFish species={sp} /></g>
      </g>
    </g>
  );
}

function MapLife() {
  const school = (sp: Species, y: number, dir: 1 | -1, dur: number, delay: number, n = 3) =>
    Array.from({ length: n }, (_, i) => <Swimmer key={i} sp={sp} y={y + (i % 2) * 34 + i * 6} dir={dir} dur={dur} delay={delay + i * 0.9} size={0.55 - i * 0.05} />);
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="sceneSvg" aria-hidden="true">
      {school('butterfly', 150, 1, 36, 0)}
      {school('clown', 250, -1, 42, 14)}
      {school('tang', 600, 1, 48, 22, 2)}
      <Swimmer sp="angel" y={430} dir={-1} dur={56} delay={30} size={0.7} />
      <Swimmer sp="goldie" y={340} dir={1} dur={44} delay={8} size={0.6} />
      <Swimmer sp="puffer" y={520} dir={-1} dur={70} delay={40} size={0.75} />
      <g className="swimR" style={{ animationDuration: '62s', animationDelay: '-20s' }}><g transform="translate(0 470) scale(0.7)"><g className="fishBob"><Axolotl /></g></g></g>
      <g className="swimL" style={{ animationDuration: '50s', animationDelay: '-5s' }}><g transform="translate(0 210) scale(-0.75 0.75)"><g className="fishBob"><Dolphin /></g></g></g>
      <g className="bus"><g transform="translate(0 150) scale(0.75)"><TurtleBus /></g></g>
      <g className="manta"><g transform="translate(0 280) scale(0.8)"><Manta /></g></g>
      {[700, 2500, 3600].map((x, i) => (
        <g key={x} className="crabWalk" style={{ animationDelay: `${-i * 4}s` }}><g transform={`translate(${x} 808) scale(0.6)`}><g className="crabBob"><Crab /></g></g></g>
      ))}
      {[[1400, 300, '#ffd84d', 1], [2700, 340, '#ff8fc0', -1], [3950, 280, '#9be87a', 1]].map(([x, y, c, d], i) => (
        <g key={String(x)} className="jelly" style={{ animationDelay: `${i * 0.8}s` }}><g transform={`translate(${x} ${y}) scale(${0.7 * Number(d)} 0.7)`}><Seahorse color={String(c)} /></g></g>
      ))}
      {[[1060, 180, '#ffb3e0'], [2180, 140, '#c9b6ff'], [2960, 220, '#ffd0a8'], [3800, 170, '#b4f0d6']].map(([x, y, c], i) => (
        <g key={String(x)} className="jelly" style={{ animationDelay: `${i * 0.7}s` }}><g transform={`translate(${x} ${y}) scale(0.75)`}><Jellyfish color={String(c)} /></g></g>
      ))}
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
    setLean(p.x + LOT_W / 2 > me.x ? 12 : -12);
    setMe({ x: p.x + LOT_W / 2, y: 610 });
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
              <button key={p.id} className={`hit building ${wobble === p.id ? 'wobble' : ''}`} style={{ left: p.x - 30, top: 200, width: LOT_W + 60, height: 580 }} onClick={() => go(p)} aria-label={p.name}>
                <svg viewBox={`${p.x - 30} 200 ${LOT_W + 60} 580`} className="sceneSvg">
                  {(() => { const B = BUILDINGS[p.id]; return B ? <B x={p.x} /> : null; })()}
                  {!p.open && <SoonTape cx={p.x + LOT_W / 2} y={640} />}
                </svg>
              </button>
            ))}
            <div className="mapShadow" style={{ left: me.x - 50 }} />
            <div className="layer" style={{ zIndex: 1500 }}><MapFront /></div>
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
