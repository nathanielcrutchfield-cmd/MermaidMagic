// Town characters, drawn with shading and texture to match the sea life.
import { useId } from 'react';
import { OUT, ol, olThin } from '../mermaid/style';

const uidOf = () => useId().replace(/:/g, '');

/** Big shiny cartoon eyes that blink. */
function Eyes({ cx, cy, gap, r = 13, color = '#3a2a6a' }: { cx: number; cy: number; gap: number; r?: number; color?: string }) {
  return (
    <g className="blink" style={{ transformOrigin: `${cx}px ${cy}px` }}>
      {(gap ? [cx - gap, cx + gap] : [cx]).map((x) => (
        <g key={x}>
          <ellipse cx={x} cy={cy} rx={r} ry={r * 1.15} fill="#fff" stroke={OUT} strokeWidth="2.4" />
          <circle cx={x + 1} cy={cy + 2} r={r * 0.78} fill={color} />
          <circle cx={x + 1} cy={cy + 2 + r * 0.25} r={r * 0.5} fill="#fff" opacity=".18" />
          <circle cx={x + 1} cy={cy + 2} r={r * 0.4} fill="#1d0e26" />
          <circle cx={x + r * 0.35} cy={cy - r * 0.3} r={r * 0.3} fill="#fff" />
          <circle cx={x - r * 0.3} cy={cy + r * 0.45} r={r * 0.13} fill="#fff" />
          <path d={`M${x - r} ${cy - r * 0.6} C${x - r * 0.5} ${cy - r * 1.35} ${x + r * 0.5} ${cy - r * 1.35} ${x + r} ${cy - r * 0.6}`} fill="none" stroke={OUT} strokeWidth="2.6" strokeLinecap="round" />
        </g>
      ))}
    </g>
  );
}

const Blush = ({ x, y, rx = 10 }: { x: number; y: number; rx?: number }) => <ellipse cx={x} cy={y} rx={rx} ry={rx * 0.55} fill="#ff8fab" opacity=".55" />;
const Shine = ({ d, w = 6 }: { d: string; w?: number }) => <path d={d} fill="none" stroke="#fff" strokeWidth={w} strokeLinecap="round" opacity=".6" />;

function Mouth({ x, y, talking, w = 14 }: { x: number; y: number; talking: boolean; w?: number }) {
  return talking ? (
    <g>
      <path d={`M${x - w} ${y} Q${x} ${y + w * 1.6} ${x + w} ${y} Q${x} ${y + w * 0.4} ${x - w} ${y} Z`} fill="#8a2a4c" stroke={OUT} strokeWidth="2.4" strokeLinejoin="round" />
      <ellipse cx={x} cy={y + w * 0.8} rx={w * 0.45} ry={w * 0.25} fill="#ff8fab" />
    </g>
  ) : (
    <path d={`M${x - w * 0.85} ${y + 1} Q${x} ${y + w} ${x + w * 0.85} ${y + 1}`} fill="none" stroke={OUT} strokeWidth="3" strokeLinecap="round" />
  );
}

/** Ollie the Octopus: café barista with chef hat, bow tie and apron. 170 × 250. */
export function Octopus({ talking }: { talking: boolean }) {
  const id = uidOf();
  const head = 'M20 120 C14 52 50 26 85 26 C120 26 156 52 150 120 C148 170 124 210 85 210 C46 210 22 170 20 120 Z';
  const arm = 'M30 150 C6 140 0 110 14 96 C22 90 30 100 24 108 C20 116 30 128 44 132 Z';
  const suckers = (pts: [number, number][]) => pts.map(([x, y], i) => <circle key={i} cx={x} cy={y} r="3.4" fill="#ffd0e8" stroke={OUT} strokeWidth="1" />);
  return (
    <svg viewBox="0 0 170 250" className="npcSvg" aria-hidden="true">
      <defs>
        <clipPath id={`oh${id}`}><path d={head} /></clipPath>
        <radialGradient id={`og${id}`} cx=".4" cy=".35" r=".75"><stop offset="0" stopColor="#e2cbff" /><stop offset="1" stopColor="#a983f0" /></radialGradient>
      </defs>
      <g className="armL"><path d={arm} fill="#c9b2ff" {...ol} />{suckers([[20, 104], [26, 118], [36, 128]])}</g>
      <g className="armR" transform="translate(170 0) scale(-1 1)"><path d={arm} fill="#c9b2ff" {...ol} />{suckers([[20, 104], [26, 118], [36, 128]])}</g>
      {[[30, 4], [60, 46], [110, 124], [140, 166]].map(([x, ex], i) => (
        <g key={i}>
          <path d={`M${x} ${200 + (i % 2) * 10} C${x - 6} 230 ${x - 12} 240 ${ex} 250`} stroke={OUT} strokeWidth="25" strokeLinecap="round" fill="none" />
          <path d={`M${x} ${200 + (i % 2) * 10} C${x - 6} 230 ${x - 12} 240 ${ex} 250`} stroke="#c9b2ff" strokeWidth="19" strokeLinecap="round" fill="none" />
        </g>
      ))}
      <path d={head} fill={`url(#og${id})`} {...ol} />
      <g clipPath={`url(#oh${id})`}>
        <path d="M10 150 C40 180 130 180 160 150 V220 H10 Z" fill="#9a70e6" opacity=".55" />
        {[[44, 160, 7], [126, 156, 6], [60, 182, 5], [108, 184, 6], [36, 80, 4], [136, 92, 5], [118, 60, 3.5]].map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} fill="#8e64dc" opacity=".55" />)}
      </g>
      <Shine d="M42 74 C52 52 70 42 92 42" w={8} />
      <path d="M52 40 C36 34 38 6 60 10 C64 -4 106 -4 110 10 C132 6 134 34 118 40 Z" fill="#fff" {...ol} />
      <path d="M70 12 C72 24 72 32 70 38 M100 12 C98 24 98 32 100 38" stroke="#e3e9f2" strokeWidth="4" />
      <rect x="52" y="34" width="66" height="14" rx="4" fill="#fff" {...ol} />
      <Eyes cx={85} cy={110} gap={26} r={15} />
      <Blush x={46} y={140} /><Blush x={124} y={140} />
      <Mouth x={85} y={142} talking={talking} w={15} />
      <path d="M50 186 L120 186 L116 212 L54 212 Z" fill="#fff" {...olThin} />
      <path d="M62 198 H108" stroke="#ffc2da" strokeWidth="4" strokeLinecap="round" />
      <path d="M85 180 L68 171 L68 191 Z M85 180 L102 171 L102 191 Z" fill="#ff9ccb" {...olThin} />
      <circle cx="85" cy="181" r="4.5" fill="#ff8fc0" {...olThin} />
    </svg>
  );
}

/** Coach Shelly: sea turtle with cap and whistle. 210 × 220. */
export function Turtle({ talking }: { talking: boolean }) {
  const id = uidOf();
  const shell = 'M40 170 C34 100 80 70 120 74 C168 78 196 118 186 176 Z';
  return (
    <svg viewBox="0 0 210 220" className="npcSvg" aria-hidden="true">
      <defs><clipPath id={`ts${id}`}><path d={shell} /></clipPath></defs>
      <g className="armL"><path d="M50 160 C20 170 8 196 20 206 C36 200 52 186 66 172 Z" fill="#8fdc8a" {...ol} /><circle cx="30" cy="196" r="3.4" fill="#5cb85c" /><circle cx="42" cy="186" r="2.6" fill="#5cb85c" /></g>
      <path d="M160 166 C186 176 200 198 188 208 C172 202 158 190 146 176 Z" fill="#8fdc8a" {...ol} />
      <path d={shell} fill="#7fd6a0" {...ol} />
      <g clipPath={`url(#ts${id})`}>
        <path d="M80 92 L112 84 L134 102 L124 132 L90 134 L72 114 Z" fill="#6fd08f" stroke={OUT} strokeOpacity=".5" strokeWidth="2.4" />
        {[[134, 102, 172, 112, 176, 150, 150, 168, 124, 132], [90, 134, 124, 132, 150, 168, 100, 176, 74, 172], [72, 114, 90, 134, 74, 172, 44, 170, 46, 140], [80, 92, 72, 114, 46, 140, 52, 108, 70, 90]].map((p, i) => (
          <path key={i} d={`M${p[0]} ${p[1]} L${p[2]} ${p[3]} L${p[4]} ${p[5]} L${p[6]} ${p[7]} L${p[8]} ${p[9]} Z`} fill={i % 2 ? '#5cc983' : '#62cc88'} stroke={OUT} strokeOpacity=".4" strokeWidth="2" />
        ))}
        <path d="M30 150 C80 176 150 176 200 150 V200 H30 Z" fill="#5cbf82" opacity=".45" />
      </g>
      <Shine d="M70 100 C86 86 104 80 122 80" w={7} />
      <path d="M36 172 L190 172 C190 186 36 186 36 172 Z" fill="#ffe39a" {...ol} />
      {[60, 90, 120, 150].map((x) => <path key={x} d={`M${x} 174 v10`} stroke={OUT} strokeOpacity=".3" strokeWidth="2" />)}
      <g className="npcHead">
        <path d="M24 92 C16 50 46 28 74 34 C104 40 112 74 98 100 C86 122 32 124 24 92 Z" fill="#8fdc8a" {...ol} />
        <path d="M30 104 C50 118 84 118 98 100 C88 122 36 126 30 104 Z" fill="#c4f0b8" />
        {[[40, 88, 3.4], [92, 84, 3], [84, 108, 2.6]].map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} fill="#5cb85c" />)}
        <path d="M26 56 C30 26 82 18 98 48 Z" fill="#ff9ccb" {...ol} />
        <path d="M40 40 C50 30 64 28 76 30" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" opacity=".6" />
        <circle cx="62" cy="30" r="5" fill="#ff8fc0" {...olThin} />
        <path d="M94 46 C110 44 120 50 122 56 L96 58 Z" fill="#ff9ccb" {...ol} />
        <Eyes cx={62} cy={74} gap={17} r={11} color="#2a6a8a" />
        <Blush x={38} y={96} rx={7} /><Blush x={88} y={96} rx={7} />
        <Mouth x={63} y={100} talking={talking} w={10} />
      </g>
      <path d="M70 118 Q76 140 96 150" fill="none" stroke="#ffd84d" strokeWidth="3.4" />
      <rect x="92" y="144" width="22" height="13" rx="5" fill="#cfd8e3" {...olThin} />
      <circle cx="99" cy="150" r="3" fill={OUT} />
    </svg>
  );
}

/** Chef Pinchy: crab in a chef hat. 210 × 170. */
export function Crab({ talking }: { talking: boolean }) {
  const id = uidOf();
  const shell = 'M40 120 C30 64 180 64 170 120 C166 160 44 160 40 120 Z';
  const claw = 'M40 96 C10 90 2 60 18 46 C26 40 36 44 34 54 L46 50 C46 40 56 36 62 44 C72 58 64 88 52 100 Z';
  return (
    <svg viewBox="0 0 210 170" className="npcSvg" aria-hidden="true">
      <defs><clipPath id={`cr${id}`}><path d={shell} /></clipPath></defs>
      {[0, 1].map((m) => (
        <g key={m} className={m ? 'armR' : 'armL'} transform={m ? 'translate(210 0) scale(-1 1)' : undefined}>
          <path d={claw} fill="#ff9b8f" {...ol} />
          <path d="M22 58 C26 50 32 48 36 50" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" opacity=".6" />
          <circle cx="44" cy="80" r="3" fill="#ffb3a8" /><circle cx="32" cy="70" r="2.4" fill="#ffb3a8" />
        </g>
      ))}
      <path d={shell} fill="#ffaa9e" {...ol} />
      <g clipPath={`url(#cr${id})`}>
        <path d="M30 128 C80 150 130 150 180 128 V170 H30 Z" fill="#f08a7c" opacity=".5" />
        {[[66, 98, 5], [150, 100, 4], [56, 116, 3], [160, 120, 3.6], [118, 86, 3]].map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} fill="#ffc2b8" opacity=".8" />)}
      </g>
      <Shine d="M62 92 C74 80 92 76 104 76" w={7} />
      {[80, 130].map((x) => <path key={x} d={`M${x} 84 L${x} 54`} stroke={OUT} strokeWidth="10" strokeLinecap="round" />)}
      {[80, 130].map((x) => <path key={x + 1} d={`M${x} 84 L${x} 54`} stroke="#ffaa9e" strokeWidth="5" strokeLinecap="round" />)}
      <Eyes cx={105} cy={48} gap={25} r={14} color="#3a2a6a" />
      <path d="M70 20 C54 14 58 -12 80 -6 C86 -18 124 -18 130 -6 C152 -12 156 14 140 20 Z" fill="#fff" {...ol} />
      <rect x="70" y="16" width="70" height="12" rx="4" fill="#fff" {...ol} />
      <Blush x={74} y={128} /><Blush x={136} y={128} />
      <Mouth x={105} y={120} talking={talking} w={14} />
      <path d="M88 150 L122 150 L118 166 L92 166 Z" fill="#fff" {...olThin} />
    </svg>
  );
}

/** Stella the Seahorse: salon stylist. 150 × 300. */
export function Seahorse({ talking }: { talking: boolean }) {
  const id = uidOf();
  const body = 'M44 110 C36 150 50 196 74 200 C104 204 116 160 104 118 Z';
  const head = 'M40 76 C30 30 80 14 104 40 C112 50 112 62 106 72 L140 82 C146 90 140 100 130 98 L100 96 C92 120 46 124 40 76 Z';
  return (
    <svg viewBox="0 0 150 300" className="npcSvg" aria-hidden="true">
      <defs><clipPath id={`sb${id}`}><path d={body} /></clipPath><clipPath id={`shh${id}`}><path d={head} /></clipPath></defs>
      <path d="M70 180 C60 230 40 250 50 276 C58 296 92 292 92 268 C92 252 72 250 70 262" fill="none" stroke={OUT} strokeWidth="26" strokeLinecap="round" />
      <path d="M70 180 C60 230 40 250 50 276 C58 296 92 292 92 268 C92 252 72 250 70 262" fill="none" stroke="#ffb3d1" strokeWidth="19" strokeLinecap="round" />
      {[200, 220, 240, 258].map((y, i) => <path key={y} d={`M${52 + i * 2} ${y + i * 4} l14 -4`} stroke={OUT} strokeOpacity=".3" strokeWidth="2" />)}
      <g className="finFlap"><path d="M48 140 C24 130 18 156 32 166 C40 160 46 156 50 160 Z" fill="#fff6c2" {...olThin} />{[0, 1, 2].map((i) => <path key={i} d={`M48 ${146 + i * 6} L${30 + i * 2} ${142 + i * 8}`} stroke={OUT} strokeOpacity=".3" strokeWidth="1.4" />)}</g>
      <path d={body} fill="#ffb3d1" {...ol} />
      <g clipPath={`url(#sb${id})`}>
        <path d="M80 110 C110 130 112 180 84 204 H120 V110 Z" fill="#fff" opacity=".35" />
        {[128, 144, 160, 176, 192].map((y) => <path key={y} d={`M40 ${y} Q72 ${y + 10} 110 ${y - 2}`} fill="none" stroke={OUT} strokeOpacity=".28" strokeWidth="2.4" />)}
      </g>
      <g className="armR"><path d="M104 140 C130 130 140 150 132 166 C124 160 114 162 104 158 Z" fill="#ffd84d" {...ol} /></g>
      <g className="npcHead">
        <path d="M48 40 C40 22 52 10 60 22 C62 8 76 6 76 20 C82 8 96 12 90 28" fill="#ff8fc0" {...ol} />
        <path d={head} fill="#ffb3d1" {...ol} />
        <g clipPath={`url(#shh${id})`}><path d="M40 96 C60 112 90 112 110 90 V130 H40 Z" fill="#ff8fc0" opacity=".4" />{[[56, 50, 3], [92, 44, 2.6], [120, 86, 2.4]].map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} fill="#ff8fc0" />)}</g>
        <Shine d="M54 40 C62 30 74 26 84 28" />
        <Eyes cx={74} cy={66} gap={0} r={16} color="#8e5bd9" />
        <path d="M60 50 l-4 -6 M66 46 l-2 -7 M74 45 l0 -7" stroke={OUT} strokeWidth="2.4" strokeLinecap="round" />
        <Blush x={58} y={94} rx={8} />
        {talking ? <ellipse cx="140" cy="90" rx="6" ry="7" fill="#8a2a4c" stroke={OUT} strokeWidth="2" /> : <path d="M134 90 L144 90" stroke={OUT} strokeWidth="3" strokeLinecap="round" />}
      </g>
      <rect x="118" y="150" width="30" height="10" rx="4" fill="#c9b2ff" {...olThin} />
      {[122, 128, 134, 140].map((x) => <path key={x} d={`M${x} 160 v6`} stroke={OUT} strokeWidth="1.6" />)}
    </svg>
  );
}

/** Jade the Jellyfish: boutique owner with a bow and pearls. 170 × 260. */
export function Jellyfish({ talking }: { talking: boolean }) {
  const id = uidOf();
  const bell = 'M10 130 C10 30 160 30 160 130 C140 120 130 140 112 128 C96 142 76 142 60 128 C44 140 30 120 10 130 Z';
  return (
    <svg viewBox="0 0 170 260" className="npcSvg" aria-hidden="true">
      <defs>
        <clipPath id={`jb${id}`}><path d={bell} /></clipPath>
        <radialGradient id={`jg${id}`} cx=".45" cy=".35" r=".7"><stop offset="0" stopColor="#f7ecff" /><stop offset="1" stopColor="#d2b0ff" /></radialGradient>
      </defs>
      {[30, 55, 85, 115, 140].map((x, i) => (
        <g key={x} className={i % 2 ? 'armL' : 'armR'}>
          <path d={`M${x} 130 C${x - 14} 170 ${x + 14} 200 ${x} 250`} fill="none" stroke={OUT} strokeWidth="12" strokeLinecap="round" />
          <path d={`M${x} 130 C${x - 14} 170 ${x + 14} 200 ${x} 250`} fill="none" stroke="#c9b6ff" strokeWidth="6" strokeLinecap="round" />
          <path d={`M${x} 140 C${x - 10} 170 ${x + 10} 200 ${x} 240`} fill="none" stroke="#fff" strokeWidth="2" opacity=".6" />
        </g>
      ))}
      {[70, 100].map((x) => <path key={x} d={`M${x - 8} 128 C${x - 16} 160 ${x + 6} 180 ${x - 4} 210 C${x + 16} 190 ${x + 12} 160 ${x + 8} 128 Z`} fill="#e8c9ff" fillOpacity=".85" {...olThin} />)}
      <path d={bell} fill={`url(#jg${id})`} {...ol} />
      <g clipPath={`url(#jb${id})`}>
        <path d="M0 110 C40 130 130 130 170 110 V150 H0 Z" fill="#c9b2ff" opacity=".4" />
        {[50, 72, 98, 120].map((x) => <path key={x} d={`M${x - 7} 118 a7 9 0 1 1 14 0`} fill="none" stroke="#ff8fc0" strokeWidth="3" opacity=".55" />)}
      </g>
      <Shine d="M34 76 C46 52 70 42 92 42" w={9} />
      <path d="M85 34 C70 14 46 18 50 34 C54 48 74 44 85 34 Z M85 34 C100 14 124 18 120 34 C116 48 96 44 85 34 Z" fill="#ff9ccb" {...ol} />
      <circle cx="85" cy="34" r="6" fill="#ff8fc0" {...olThin} />
      <Eyes cx={85} cy={88} gap={24} r={13} color="#2a8a7a" />
      <Blush x={48} y={110} rx={9} /><Blush x={122} y={110} rx={9} />
      <Mouth x={85} y={112} talking={talking} w={12} />
      {[40, 60, 85, 110, 130].map((x, i) => <circle key={x} cx={x} cy={136 + (i === 2 ? 6 : i % 2 ? 4 : 0)} r="6" fill="#fff" {...olThin} />)}
    </svg>
  );
}
