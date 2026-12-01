// Detailed sea creatures. Everything is drawn FACING RIGHT around (0,0); flip with scale(-1 1) to face left.
import { useId } from 'react';
import { OUT } from '../mermaid/style';

const o = { stroke: OUT, strokeWidth: 2.6, strokeLinejoin: 'round', strokeLinecap: 'round' } as const;
const thin = { stroke: OUT, strokeWidth: 1.6, strokeLinejoin: 'round', strokeLinecap: 'round' } as const;
const uidOf = () => useId().replace(/:/g, '');

export type Species = 'clown' | 'tang' | 'butterfly' | 'angel' | 'goldie' | 'puffer';

function Eye({ x, y, r = 7.5 }: { x: number; y: number; r?: number }) {
  return (
    <g>
      <circle cx={x} cy={y} r={r} fill="#fff" {...thin} />
      <circle cx={x + 1} cy={y + 0.5} r={r * 0.66} fill="#1d0e26" />
      <circle cx={x + 2.6} cy={y - 2} r={r * 0.3} fill="#fff" />
      <circle cx={x - 1} cy={y + 2.6} r={r * 0.14} fill="#fff" />
    </g>
  );
}

/** Rows of little scale arcs (drawn inside a clipped body). */
function Scales({ x1, x2, y1, y2, color }: { x1: number; x2: number; y1: number; y2: number; color: string }) {
  const out: JSX.Element[] = [];
  for (let y = y1, r = 0; y <= y2; y += 8, r++) for (let x = x1 + (r % 2) * 5; x <= x2; x += 10) out.push(<path key={`${x},${y}`} d={`M${x - 5} ${y} a5 5 0 0 0 10 0`} fill="none" stroke={color} strokeWidth="1.4" opacity=".35" />);
  return <>{out}</>;
}

const FISH_BODY = 'M40 0 C40 -21 12 -29 -12 -24 C-25 -21 -32 -11 -34 0 C-32 11 -25 21 -12 24 C12 29 40 21 40 0 Z';
const TALL_BODY = 'M38 0 C38 -28 10 -36 -12 -30 C-26 -25 -32 -12 -33 0 C-32 12 -26 25 -12 30 C10 36 38 28 38 0 Z';

const PAL: Record<Exclude<Species, 'puffer' | 'angel'>, { body: string; belly: string; fin: string; back: string; tail?: string }> = {
  clown: { body: '#ff8a3d', belly: '#ffc08a', fin: '#ff8a3d', back: '#e0641f' },
  tang: { body: '#3d6fe0', belly: '#7fa8ff', fin: '#2a4fb8', back: '#2a4fb8', tail: '#ffd84d' },
  butterfly: { body: '#ffd84d', belly: '#fff6c2', fin: '#ffc22e', back: '#f2b31c' },
  goldie: { body: '#ff9f4d', belly: '#ffd9a8', fin: '#ffb878', back: '#ef7f2a' },
};

/** A fish of the given species, ~90 wide, facing right. Tail flaps; fins flutter. */
export function SeaFish({ species }: { species: Species }) {
  const id = uidOf();
  if (species === 'puffer') return <Puffer />;
  if (species === 'angel') return <Angel />;
  const p = PAL[species];
  const body = species === 'butterfly' || species === 'tang' ? TALL_BODY : FISH_BODY;
  const tailFill = p.tail ?? p.fin;
  return (
    <g>
      <defs><clipPath id={`fb${id}`}><path d={body} /></clipPath></defs>
      {/* tail */}
      <g className="tailFlap">
        {species === 'goldie' ? (
          <path d="M-31 0 C-44 -10 -62 -30 -70 -20 C-62 -8 -58 -2 -60 0 C-58 2 -62 8 -70 20 C-62 30 -44 10 -31 0 Z" fill={tailFill} {...o} />
        ) : (
          <path d="M-31 0 L-54 -21 C-49 -8 -49 8 -54 21 Z" fill={tailFill} {...o} />
        )}
        {[-12, 0, 12].map((d) => <path key={d} d={`M-34 0 L-${species === 'goldie' ? 62 : 50} ${d * 1.3}`} stroke={OUT} strokeOpacity=".3" strokeWidth="1.4" />)}
      </g>
      {/* dorsal + bottom fins */}
      <path d={species === 'butterfly' || species === 'tang' ? 'M-18 -28 C-8 -46 18 -44 26 -30 Z' : 'M-14 -23 C-6 -40 12 -38 20 -26 Z'} fill={p.fin} {...o} />
      <path d="M-8 -30 L-4 -38 M2 -30 L6 -40 M12 -29 L14 -36" stroke={OUT} strokeOpacity=".3" strokeWidth="1.3" />
      <path d={species === 'butterfly' || species === 'tang' ? 'M-14 28 C-6 42 10 40 16 30 Z' : 'M-12 22 C-6 33 6 33 12 24 Z'} fill={p.fin} {...o} />
      {/* body with shading and pattern */}
      <path d={body} fill={p.body} {...o} />
      <g clipPath={`url(#fb${id})`}>
        <path d="M44 8 C30 28 -10 34 -38 14 L-38 40 H44 Z" fill={p.belly} />
        <path d="M44 -10 C26 -30 -12 -32 -38 -12 L-38 -40 H44 Z" fill={p.back} opacity=".55" />
        <Scales x1={-26} x2={14} y1={-18} y2={18} color={OUT} />
        {species === 'clown' && [16, -6, -27].map((x) => (
          <path key={x} d={`M${x + 6} -40 C${x + 12} -14 ${x + 12} 14 ${x + 6} 40 L${x - 3} 40 C${x + 3} 14 ${x + 3} -14 ${x - 3} -40 Z`} fill="#fff" stroke={OUT} strokeWidth="2" />
        ))}
        {species === 'tang' && <path d="M32 -12 C10 -24 -16 -22 -28 -8 C-14 -12 2 -8 6 0 C-6 6 -18 14 -24 20 C-6 18 18 8 32 -12 Z" fill="#1d1d4a" />}
        {species === 'butterfly' && (
          <>
            <path d="M30 -40 C24 -10 24 10 30 40 L20 40 C15 10 15 -10 20 -40 Z" fill="#3b2a5a" />
            <circle cx="-14" cy="-14" r="5" fill="#3b2a5a" stroke="#fff" strokeWidth="2" />
            <path d="M-30 -30 C-26 -10 -26 10 -30 30" fill="none" stroke="#ff8a3d" strokeWidth="4" />
          </>
        )}
        <path d="M14 -16 C8 -6 8 6 14 16" fill="none" stroke={OUT} strokeOpacity=".35" strokeWidth="2" />
        <path d="M30 -10 C24 -16 14 -19 4 -19" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" opacity=".55" />
      </g>
      {/* side fin flutters */}
      <path className="finFlap" d="M10 6 C2 10 -2 18 6 18 C10 16 12 12 10 6 Z" fill={species === 'tang' ? '#ffd84d' : p.fin} {...thin} />
      <Eye x={species === 'butterfly' ? 24 : 25} y={-5} />
      <ellipse cx="22" cy="7" rx="4" ry="2.4" fill="#ff7f9f" opacity=".45" />
      <path d="M38 4 q-3 3 -6 1" fill="none" stroke={OUT} strokeWidth="1.8" strokeLinecap="round" />
    </g>
  );
}

function Angel() {
  const id = uidOf();
  const body = 'M34 0 C30 -18 14 -30 -4 -30 C-20 -26 -30 -12 -32 0 C-30 12 -20 26 -4 30 C14 30 30 18 34 0 Z';
  return (
    <g>
      <defs><clipPath id={`ab${id}`}><path d={body} /></clipPath></defs>
      <g className="tailFlap"><path d="M-30 0 L-50 -16 C-46 -6 -46 6 -50 16 Z" fill="#7fd3ee" {...o} /></g>
      <path d="M-4 -29 C-14 -50 -34 -66 -44 -64 C-30 -50 -24 -36 -20 -24 Z" fill="#ffd84d" {...o} />
      <path d="M-4 29 C-14 50 -34 66 -44 64 C-30 50 -24 36 -20 24 Z" fill="#ffd84d" {...o} />
      <path d={body} fill="#ffe680" {...o} />
      <g clipPath={`url(#ab${id})`}>
        {[16, 2, -12, -26].map((x) => <path key={x} d={`M${x} -36 C${x - 6} -10 ${x - 6} 10 ${x} 36`} fill="none" stroke="#5aa9ff" strokeWidth="5" />)}
        <path d="M40 8 C26 30 -10 34 -36 14 L-36 40 H40 Z" fill="#fff8d6" opacity=".7" />
        <path d="M24 -12 C18 -20 8 -24 -2 -24" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" opacity=".6" />
      </g>
      <path className="finFlap" d="M8 6 C0 10 -2 18 6 18 C10 16 10 12 8 6 Z" fill="#ffd84d" {...thin} />
      <Eye x={20} y={-5} r={7} />
      <path d="M32 4 q-3 3 -6 1" fill="none" stroke={OUT} strokeWidth="1.8" strokeLinecap="round" />
    </g>
  );
}

function Puffer() {
  const id = uidOf();
  return (
    <g>
      <defs><clipPath id={`pb${id}`}><circle cx="0" cy="0" r="30" /></clipPath></defs>
      <g className="tailFlap"><path d="M-28 0 L-44 -12 C-40 -4 -40 4 -44 12 Z" fill="#ffd84d" {...o} /></g>
      {Array.from({ length: 16 }, (_, i) => { const a = (i / 16) * Math.PI * 2; return <path key={i} d={`M${29 * Math.cos(a - 0.08)} ${29 * Math.sin(a - 0.08)} L${37 * Math.cos(a)} ${37 * Math.sin(a)} L${29 * Math.cos(a + 0.08)} ${29 * Math.sin(a + 0.08)}`} fill="#fff2a8" {...thin} />; })}
      <circle cx="0" cy="0" r="30" fill="#ffe066" {...o} />
      <g clipPath={`url(#pb${id})`}>
        <path d="M-34 6 C-10 20 14 20 34 6 V40 H-34 Z" fill="#fffaf0" />
        <path d="M-34 -8 C-10 -24 14 -24 34 -8 V-40 H-34 Z" fill="#e8b830" opacity=".5" />
        {[[-14, -14], [2, -20], [-20, 0], [-6, -4], [10, -8]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r="3.4" fill="#a8742a" opacity=".7" />)}
        <path d="M14 -20 C8 -24 0 -25 -6 -24" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" opacity=".7" />
      </g>
      <path className="finFlap" d="M4 6 C-4 10 -6 18 2 18 C6 16 6 12 4 6 Z" fill="#ffd84d" {...thin} />
      <Eye x={16} y={-6} r={9} />
      <ellipse cx="14" cy="8" rx="5" ry="3" fill="#ff7f9f" opacity=".5" />
      <ellipse cx="29" cy="4" rx="3" ry="4" fill="#ff8fab" {...thin} />
    </g>
  );
}

/** Jellyfish with a see-through frilly bell, glowing insides, oral arms and long tentacles. */
export function Jellyfish({ color = '#ffb3e0' }: { color?: string }) {
  const scallops = Array.from({ length: 8 }, (_, i) => `A5 5 0 0 1 ${40 - (i + 1) * 10} 0`).join(' ');
  return (
    <g>
      {[-26, -14, 14, 26].map((x, i) => <path key={x} className="tentacle" style={{ animationDelay: `${i * 0.3}s` }} d={`M${x} 2 C${x - 8} 30 ${x + 8} 56 ${x - 2} 90 C${x - 8} 110 ${x + 4} 124 ${x} 140`} fill="none" stroke={color} strokeWidth="2.4" opacity=".75" />)}
      {[-10, 0, 10].map((x, i) => (
        <path key={x} className="tentacle" style={{ animationDelay: `${i * 0.4 + 0.2}s` }} d={`M${x - 4} 2 C${x - 10} 22 ${x + 6} 34 ${x - 2} 56 C${x + 10} 40 ${x + 8} 20 ${x + 4} 2 Z`} fill={color} fillOpacity=".75" {...thin} />
      ))}
      <path d={`M-40 0 C-40 -52 40 -52 40 0 ${scallops} Z`} fill={color} fillOpacity=".7" {...o} />
      <path d="M-30 -4 C-30 -40 30 -40 30 -4 Z" fill="#fff" opacity=".3" />
      {[-15, -5, 5, 15].map((x) => <path key={x} d={`M${x - 4} -14 a4 5 0 1 1 8 0`} fill="none" stroke="#ff6fae" strokeWidth="2.6" opacity=".7" />)}
      <path d="M-26 -22 C-20 -32 -10 -36 0 -37" fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round" opacity=".75" />
      <circle cx="-9" cy="-14" r="3" fill={OUT} /><circle cx="9" cy="-14" r="3" fill={OUT} />
      <circle cx="-8" cy="-15" r="1" fill="#fff" /><circle cx="10" cy="-15" r="1" fill="#fff" />
      <path d="M-4 -8 q4 4 8 0" fill="none" stroke={OUT} strokeWidth="1.8" strokeLinecap="round" />
      <ellipse cx="-16" cy="-8" rx="4" ry="2.4" fill="#ff6f9f" opacity=".5" /><ellipse cx="16" cy="-8" rx="4" ry="2.4" fill="#ff6f9f" opacity=".5" />
    </g>
  );
}

/** Seahorse facing right: ridged body, crown, snout, fluttering back fin, curly tail. ~60 wide, ~110 tall. */
export function Seahorse({ color = '#ffd84d' }: { color?: string }) {
  const id = uidOf();
  const body = 'M8 -44 C24 -46 30 -30 24 -18 C34 -8 32 12 20 22 C14 28 12 36 14 44 C18 56 8 64 0 58 C-6 54 -4 46 2 46 C6 46 6 50 4 50 C2 42 0 34 2 26 C-6 18 -10 6 -6 -6 C-10 -14 -10 -26 -4 -34 C-2 -40 2 -44 8 -44 Z';
  return (
    <g>
      <defs><clipPath id={`sh${id}`}><path d={body} /></clipPath></defs>
      <path className="finFlap" d="M-6 -6 C-22 -10 -26 6 -10 12 Z" fill="#fff6c2" {...thin} />
      <path d="M24 -36 L44 -34 C48 -33 48 -27 44 -26 L22 -26" fill={color} {...o} />
      <path d={body} fill={color} {...o} />
      <g clipPath={`url(#sh${id})`}>
        <path d="M30 -20 C34 0 24 20 10 28 L40 40 V-30 Z" fill="#fff" opacity=".35" />
        {[-18, -10, -2, 6, 14, 22, 30, 38].map((y) => <path key={y} d={`M-12 ${y} Q8 ${y + 5} 34 ${y - 2}`} fill="none" stroke={OUT} strokeOpacity=".3" strokeWidth="1.6" />)}
      </g>
      <path d="M0 -42 l-2 -10 l6 6 l2 -10 l4 9 l4 -7 l0 10" fill={color} {...thin} />
      <circle cx="12" cy="-32" r="5" fill="#fff" {...thin} /><circle cx="13" cy="-32" r="3.2" fill="#1d0e26" /><circle cx="14.4" cy="-33.4" r="1.2" fill="#fff" />
      <ellipse cx="18" cy="-22" rx="3.5" ry="2" fill="#ff7f9f" opacity=".5" />
    </g>
  );
}

/** Crab: shaded shell with spots, stalk eyes, big pincers, jointed legs. ~90 wide. */
export function Crab({ color = '#ff7a6b' }: { color?: string }) {
  const id = uidOf();
  const shell = 'M-30 4 C-34 -18 -12 -26 0 -26 C12 -26 34 -18 30 4 C26 16 -26 16 -30 4 Z';
  const leg = (s: number, i: number) => `M${s * 22} ${4 + i * 4} l${s * 12} ${-2 + i * 2} l${s * 6} ${10}`;
  return (
    <g>
      {[0, 1, 2].flatMap((i) => [1, -1].map((s) => <path key={`${s}${i}`} d={leg(s, i)} fill="none" stroke={OUT} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />))}
      {[0, 1, 2].flatMap((i) => [1, -1].map((s) => <path key={`c${s}${i}`} d={leg(s, i)} fill="none" stroke={color} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />))}
      {[1, -1].map((s) => (
        <g key={s} className={s > 0 ? 'clawR' : 'clawL'}>
          <path d={`M${s * 24} -8 C${s * 34} -14 ${s * 36} -22 ${s * 34} -28`} fill="none" stroke={OUT} strokeWidth="7" strokeLinecap="round" />
          <path d={`M${s * 24} -8 C${s * 34} -14 ${s * 36} -22 ${s * 34} -28`} fill="none" stroke={color} strokeWidth="3.6" strokeLinecap="round" />
          <path d={`M${s * 34} -28 C${s * 22} -32 ${s * 22} -46 ${s * 34} -50 C${s * 42} -52 ${s * 48} -46 ${s * 46} -40 L${s * 38} -40 L${s * 46} -34 C${s * 46} -28 ${s * 40} -26 ${s * 34} -28 Z`} fill={color} {...o} />
          <path d={`M${s * 30} -44 C${s * 32} -48 ${s * 36} -49 ${s * 40} -48`} fill="none" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" opacity=".7" />
        </g>
      ))}
      {[-8, 8].map((x) => <path key={x} d={`M${x} -22 L${x * 1.3} -36`} stroke={OUT} strokeWidth="3.4" strokeLinecap="round" />)}
      {[-8, 8].map((x) => <g key={x + 1}><circle cx={x * 1.3} cy="-38" r="5" fill="#fff" {...thin} /><circle cx={x * 1.3 + 0.8} cy="-38" r="3" fill="#1d0e26" /><circle cx={x * 1.3 + 2} cy="-39.4" r="1" fill="#fff" /></g>)}
      <path d={shell} fill={color} {...o} />
      <g clipPath={`url(#cs${id})`}>
        <path d="M-34 -2 C-10 8 10 8 34 -2 V20 H-34 Z" fill="#fff" opacity=".25" />
        {[[-16, -12, 3], [-4, -18, 2.4], [10, -14, 3.4], [20, -6, 2.2], [-22, -2, 2]].map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} fill="#fff" opacity=".45" />)}
      </g>
      <defs><clipPath id={`cs${id}`}><path d={shell} /></clipPath></defs>
      <path d="M-20 -16 C-14 -22 -6 -24 2 -24" fill="none" stroke="#fff" strokeWidth="3.4" strokeLinecap="round" opacity=".6" />
      <path d="M-5 2 q5 5 10 0" fill="none" stroke={OUT} strokeWidth="2" strokeLinecap="round" />
      <ellipse cx="-14" cy="0" rx="4" ry="2.4" fill="#ff4d6d" opacity=".4" /><ellipse cx="14" cy="0" rx="4" ry="2.4" fill="#ff4d6d" opacity=".4" />
    </g>
  );
}

/** Manta ray seen from above, gliding right. ~160 wide. */
export function Manta() {
  const id = uidOf();
  const wings = 'M48 0 C40 -10 20 -16 4 -40 C-4 -54 -16 -66 -30 -70 C-24 -50 -26 -30 -34 -12 C-40 -4 -44 0 -44 0 C-44 0 -40 4 -34 12 C-26 30 -24 50 -30 70 C-16 66 -4 54 4 40 C20 16 40 10 48 0 Z';
  return (
    <g>
      <defs><clipPath id={`mr${id}`}><path d={wings} /></clipPath></defs>
      <path d="M-44 0 C-70 2 -90 -4 -110 6" fill="none" stroke={OUT} strokeWidth="5" strokeLinecap="round" />
      <path d="M-44 0 C-70 2 -90 -4 -110 6" fill="none" stroke="#6b5bd6" strokeWidth="2.4" strokeLinecap="round" />
      <g className="mantaWings"><path d={wings} fill="#6b5bd6" {...o} /></g>
      <g clipPath={`url(#mr${id})`}>
        <path d="M-34 -70 C-24 -50 -26 -30 -34 -12 L-60 -12 V-80 Z M-34 70 C-24 50 -26 30 -34 12 L-60 12 V80 Z" fill="#fff" opacity=".35" />
        {[[-4, -30, 4], [-14, -44, 3], [2, 28, 4], [-12, 40, 3], [14, -14, 2.6], [12, 16, 2.6]].map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} fill="#fff" opacity=".4" />)}
        <path d="M40 -4 C20 -10 4 -24 -8 -44" fill="none" stroke="#fff" strokeWidth="4" opacity=".4" strokeLinecap="round" />
      </g>
      <path d="M46 -6 C56 -10 60 -4 54 -2 M46 6 C56 10 60 4 54 2" fill="#5a4ac0" {...thin} />
      <circle cx="40" cy="-8" r="3.4" fill="#fff" {...thin} /><circle cx="40.6" cy="-8" r="1.8" fill="#1d0e26" />
      <circle cx="40" cy="8" r="3.4" fill="#fff" {...thin} /><circle cx="40.6" cy="8" r="1.8" fill="#1d0e26" />
    </g>
  );
}

/** Big sea turtle carrying little fish to school, facing right. ~280 wide. */
export function TurtleBus() {
  const id = uidOf();
  const shell = 'M-110 6 C-110 -60 -50 -82 0 -82 C60 -82 104 -52 100 6 Z';
  return (
    <g>
      <defs><clipPath id={`tb${id}`}><path d={shell} /></clipPath></defs>
      {/* back flippers */}
      <path className="flipBack" d="M-96 4 C-120 10 -134 28 -120 34 C-104 34 -90 22 -82 8 Z" fill="#8fdc8a" {...o} />
      <path className="flipFront" d="M60 4 C80 20 92 48 74 54 C56 54 44 30 40 10 Z" fill="#8fdc8a" {...o} />
      {[[66, 30], [74, 42], [58, 22]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r="3.4" fill="#5cb85c" />)}
      {/* head */}
      <g className="turtleHead">
        <path d="M92 -16 C104 -40 150 -42 158 -18 C164 0 140 12 118 8 C104 6 94 0 92 -16 Z" fill="#8fdc8a" {...o} />
        <path d="M150 -26 C154 -20 154 -12 150 -8" fill="none" stroke="#fff" strokeWidth="3" opacity=".6" strokeLinecap="round" />
        {[[118, -24, 4], [108, -10, 3], [130, -6, 3]].map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} fill="#5cb85c" />)}
        <circle cx="140" cy="-22" r="8" fill="#fff" {...thin} /><circle cx="142" cy="-22" r="5" fill="#1d0e26" /><circle cx="144" cy="-25" r="2" fill="#fff" />
        <path d="M146 -4 q6 2 10 -4" fill="none" stroke={OUT} strokeWidth="2.4" strokeLinecap="round" />
        <ellipse cx="134" cy="-8" rx="6" ry="3.4" fill="#ff7f9f" opacity=".5" />
      </g>
      {/* shell */}
      <path d={shell} fill="#4fbf7a" {...o} />
      <g clipPath={`url(#tb${id})`}>
        <path d="M-60 -50 L-20 -66 L24 -66 L64 -48 L50 -10 L10 0 L-30 0 L-70 -14 Z" fill="#6fd08f" {...thin} />
        <path d="M-20 -66 L-30 0 M24 -66 L10 0 M-70 -14 L-110 -10 M64 -48 L100 -30 M50 -10 L100 0" fill="none" stroke={OUT} strokeOpacity=".45" strokeWidth="2.4" />
        <path d="M-120 -4 H110 V20 H-120 Z" fill="#2f9a5a" opacity=".5" />
        <path d="M-80 -44 C-60 -66 -30 -74 0 -76" fill="none" stroke="#fff" strokeWidth="6" strokeLinecap="round" opacity=".4" />
      </g>
      <path d="M-116 6 H106 C106 18 -116 18 -116 6 Z" fill="#ffe39a" {...o} />
      {/* passenger seat */}
      <rect x="-70" y="-108" width="140" height="30" rx="12" fill="#ffd84d" {...o} />
      <path d="M-62 -96 H62" stroke="#fff" strokeWidth="3" opacity=".6" />
      {(['clown', 'tang', 'butterfly', 'goldie'] as Species[]).map((sp, i) => (
        <g key={sp} transform={`translate(${-48 + i * 32} -112) scale(0.32)`}><SeaFish species={sp} /></g>
      ))}
    </g>
  );
}

/** Axolotl facing right: frilly gills, big smile, little legs, long finned tail. ~110 wide. */
export function Axolotl({ color = '#ffb3d1', gill = '#ff6fae' }: { color?: string; gill?: string }) {
  const id = uidOf();
  const body = 'M30 -6 C10 -20 -30 -18 -50 -8 C-62 -2 -64 8 -52 10 C-30 14 10 18 30 10 Z';
  const head = 'M60 -2 C60 -26 18 -30 14 -10 C10 10 30 22 46 18 C58 14 60 8 60 -2 Z';
  const gills = [[-16, -1], [-8, 0], [0, 1]];
  return (
    <g>
      <defs><clipPath id={`ax${id}`}><path d={body} /></clipPath><clipPath id={`ah${id}`}><path d={head} /></clipPath></defs>
      <g className="tailFlap"><path d="M-48 -6 C-70 -24 -94 -16 -100 -4 C-92 6 -72 10 -48 8 Z" fill={color} fillOpacity=".85" {...o} /></g>
      <path d="M-30 10 l-6 12 l-6 -2 M10 12 l-2 13 l-6 0" fill="none" stroke={OUT} strokeWidth="6" strokeLinecap="round" />
      <path d="M-30 10 l-6 12 l-6 -2 M10 12 l-2 13 l-6 0" fill="none" stroke={color} strokeWidth="3" strokeLinecap="round" />
      <path d="M-46 -10 C-30 -24 -2 -22 14 -14" fill="none" stroke={OUT} strokeWidth="2" />
      <path d={body} fill={color} {...o} />
      <g clipPath={`url(#ax${id})`}>
        <path d="M40 4 C10 12 -30 10 -60 4 V20 H40 Z" fill="#fff" opacity=".35" />
        {[[-36, -8], [-20, -12], [-4, -10], [-28, 0]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r="2.4" fill={gill} opacity=".5" />)}
      </g>
      {/* frilly gills */}
      {gills.map(([dy, dx], i) => (
        <g key={i} className="finFlap" style={{ animationDelay: `${i * 0.15}s` }}>
          <path d={`M${26 + dx} ${-14 + i * 3} C${14 + dx} ${-34 + i * 8} ${4 + dx} ${-36 + i * 10} ${-2 + dx} ${-30 + i * 10}`} fill="none" stroke={OUT} strokeWidth="7" strokeLinecap="round" />
          <path d={`M${26 + dx} ${-14 + i * 3} C${14 + dx} ${-34 + i * 8} ${4 + dx} ${-36 + i * 10} ${-2 + dx} ${-30 + i * 10}`} fill="none" stroke={gill} strokeWidth="4" strokeLinecap="round" />
          {[0.3, 0.6, 0.9].map((t) => <circle key={t} cx={26 + dx - 28 * t} cy={-14 + i * 3 - 18 * Math.sin(t * Math.PI) - (i * 5) * t + dy * 0.1} r="2.2" fill={gill} {...thin} strokeWidth={0.8} />)}
        </g>
      ))}
      <path d={head} fill={color} {...o} />
      <g clipPath={`url(#ah${id})`}><path d="M62 6 C46 16 28 16 12 6 V30 H62 Z" fill="#fff" opacity=".35" /></g>
      <path d="M28 -20 C34 -24 42 -24 48 -22" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" opacity=".7" />
      <circle cx="42" cy="-8" r="5" fill="#1d0e26" /><circle cx="43.6" cy="-9.8" r="1.8" fill="#fff" />
      <path d="M38 8 Q48 14 58 6" fill="none" stroke={OUT} strokeWidth="2.2" strokeLinecap="round" />
      <ellipse cx="34" cy="4" rx="4" ry="2.4" fill="#ff4d8d" opacity=".45" />
    </g>
  );
}

/** Dolphin facing right. ~120 wide. */
export function Dolphin({ color = '#7fb6e8' }: { color?: string }) {
  const id = uidOf();
  const body = 'M58 4 C66 2 70 6 64 8 C54 12 40 14 26 16 C0 20 -30 16 -46 8 C-54 4 -58 0 -60 -2 C-40 -12 -10 -22 20 -20 C36 -18 48 -8 58 4 Z';
  return (
    <g>
      <defs><clipPath id={`do${id}`}><path d={body} /></clipPath></defs>
      <g className="tailFlap"><path d="M-56 -2 C-70 -16 -84 -18 -88 -14 C-80 -6 -76 -2 -78 2 C-80 8 -84 12 -80 16 C-72 14 -64 8 -56 2 Z" fill={color} {...o} /></g>
      <path d="M0 -20 C2 -34 -6 -42 -14 -44 C-10 -34 -10 -26 -14 -18 Z" fill={color} {...o} />
      <path d={body} fill={color} {...o} />
      <g clipPath={`url(#do${id})`}>
        <path d="M70 6 C40 14 0 18 -60 4 V30 H70 Z" fill="#f4fbff" />
        <path d="M50 -4 C30 -18 0 -20 -30 -10" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" opacity=".5" />
      </g>
      <path className="finFlap" d="M10 8 C4 18 -4 24 -6 20 C-4 14 0 10 4 6 Z" fill={color} {...thin} />
      <circle cx="40" cy="-4" r="4.4" fill="#1d0e26" /><circle cx="41.4" cy="-5.6" r="1.6" fill="#fff" />
      <path d="M50 8 Q58 10 64 7" fill="none" stroke={OUT} strokeWidth="2" strokeLinecap="round" />
      <ellipse cx="44" cy="4" rx="3.6" ry="2" fill="#ff7f9f" opacity=".45" />
    </g>
  );
}

/** Shark (the twin's pet) facing right. ~120 wide. */
export function Shark({ color = '#8a93a8' }: { color?: string }) {
  const id = uidOf();
  const body = 'M62 2 C50 -14 20 -20 -10 -16 C-34 -12 -50 -6 -58 0 C-50 6 -34 12 -10 16 C20 20 50 16 62 2 Z';
  return (
    <g>
      <defs><clipPath id={`sk${id}`}><path d={body} /></clipPath></defs>
      <g className="tailFlap"><path d="M-54 0 L-80 -26 C-76 -12 -74 -4 -76 0 C-74 6 -76 14 -78 22 Z" fill={color} {...o} /></g>
      <path d="M4 -17 C6 -32 -4 -42 -12 -44 C-8 -32 -10 -24 -16 -15 Z" fill={color} {...o} />
      <path d={body} fill={color} {...o} />
      <g clipPath={`url(#sk${id})`}>
        <path d="M66 4 C40 12 0 16 -60 4 V30 H66 Z" fill="#eef1f6" />
        {[18, 12, 6].map((x) => <path key={x} d={`M${x} -8 C${x - 3} -2 ${x - 3} 4 ${x} 8`} fill="none" stroke={OUT} strokeOpacity=".5" strokeWidth="1.8" />)}
      </g>
      <path className="finFlap" d="M8 8 C0 18 -8 22 -10 18 C-6 12 -2 8 2 6 Z" fill={color} {...thin} />
      <path d="M36 -6 L46 -8" stroke={OUT} strokeWidth="3" strokeLinecap="round" />
      <circle cx="42" cy="-3" r="3" fill="#1d0e26" /><circle cx="43" cy="-4" r="1" fill="#e0245e" />
      <path d="M40 8 L58 6" stroke={OUT} strokeWidth="2" /><path d="M44 8 l2 3 l2 -3 l2 3 l2 -3 l2 3" fill="#fff" stroke={OUT} strokeWidth="1" />
    </g>
  );
}

/** Little octopus pet. ~90 wide. */
export function Octopus({ color = '#c9a6ff' }: { color?: string }) {
  const id = uidOf();
  const head = 'M-30 4 C-34 -40 34 -40 30 4 C26 16 -26 16 -30 4 Z';
  return (
    <g>
      <defs><clipPath id={`oc${id}`}><path d={head} /></clipPath></defs>
      {[-24, -12, 0, 12, 24].map((x, i) => (
        <g key={x} className="tentacle" style={{ animationDelay: `${i * 0.2}s` }}>
          <path d={`M${x} 8 C${x - 6} 26 ${x + 10} 34 ${x + (i % 2 ? 8 : -8)} 40`} fill="none" stroke={OUT} strokeWidth="11" strokeLinecap="round" />
          <path d={`M${x} 8 C${x - 6} 26 ${x + 10} 34 ${x + (i % 2 ? 8 : -8)} 40`} fill="none" stroke={color} strokeWidth="7" strokeLinecap="round" />
          {[18, 28].map((y) => <circle key={y} cx={x + (y === 28 ? 3 : -1)} cy={y} r="1.6" fill="#fff" opacity=".8" />)}
        </g>
      ))}
      <path d={head} fill={color} {...o} />
      <g clipPath={`url(#oc${id})`}>
        <path d="M-34 4 C-10 14 10 14 34 4 V20 H-34 Z" fill="#fff" opacity=".3" />
        {[[-16, -20, 3], [12, -24, 2.4], [18, -10, 2]].map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} fill="#a37ef0" />)}
      </g>
      <path d="M-18 -18 C-12 -26 -2 -28 6 -28" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" opacity=".6" />
      {[-9, 9].map((x) => <g key={x}><circle cx={x} cy="-4" r="5.4" fill="#fff" {...thin} /><circle cx={x + 1} cy="-3.6" r="3.4" fill="#1d0e26" /><circle cx={x + 2.2} cy="-5" r="1.2" fill="#fff" /></g>)}
      <path d="M-4 6 q4 4 8 0" fill="none" stroke={OUT} strokeWidth="1.8" strokeLinecap="round" />
      <ellipse cx="-17" cy="4" rx="4" ry="2.4" fill="#ff6f9f" opacity=".5" /><ellipse cx="17" cy="4" rx="4" ry="2.4" fill="#ff6f9f" opacity=".5" />
    </g>
  );
}

/** Small swimming sea turtle facing right. ~110 wide. */
export function SeaTurtle() {
  const id = uidOf();
  const shell = 'M-44 4 C-44 -28 -20 -38 2 -38 C26 -38 42 -24 40 4 Z';
  return (
    <g>
      <defs><clipPath id={`st${id}`}><path d={shell} /></clipPath></defs>
      <path className="flipBack" d="M-38 2 C-50 6 -58 16 -50 20 C-42 20 -36 12 -32 4 Z" fill="#8fdc8a" {...o} />
      <path className="flipFront" d="M22 2 C32 12 38 26 28 28 C18 28 14 16 12 4 Z" fill="#8fdc8a" {...o} />
      <path d="M36 -8 C42 -22 64 -22 68 -10 C72 2 60 8 50 6 C42 4 36 0 36 -8 Z" fill="#8fdc8a" {...o} />
      <circle cx="58" cy="-11" r="4.6" fill="#1d0e26" /><circle cx="59.6" cy="-12.6" r="1.6" fill="#fff" />
      <path d="M62 0 q4 1 6 -3" fill="none" stroke={OUT} strokeWidth="1.8" strokeLinecap="round" />
      <path d={shell} fill="#4fbf7a" {...o} />
      <g clipPath={`url(#st${id})`}>
        <path d="M-24 -22 L-6 -30 L14 -30 L30 -20 L24 -2 L4 2 L-14 2 L-30 -6 Z" fill="#6fd08f" {...thin} />
        <path d="M-6 -30 L-14 2 M14 -30 L4 2" stroke={OUT} strokeOpacity=".45" strokeWidth="1.8" />
        <path d="M-34 -18 C-24 -32 -10 -36 4 -36" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" opacity=".45" />
      </g>
      <path d="M-46 4 H42 C42 10 -46 10 -46 4 Z" fill="#ffe39a" {...o} />
    </g>
  );
}

/** A pet by its id, drawn facing right at about 90 wide. */
export function PetArt({ kind }: { kind: string }) {
  switch (kind) {
    case 'fish': return <SeaFish species="clown" />;
    case 'crab': return <Crab />;
    case 'turtle': return <SeaTurtle />;
    case 'puffer': return <SeaFish species="puffer" />;
    case 'octopus': return <Octopus />;
    case 'axolotl': return <g transform="scale(0.85)"><Axolotl /></g>;
    case 'dolphin': return <g transform="scale(0.8)"><Dolphin /></g>;
    case 'shark': return <g transform="scale(0.8)"><Shark /></g>;
    default: return null;
  }
}

/** Sea puppy: floppy ears, shell collar, little fin tail. Facing right, ~110 wide. */
export function SeaPup({ color = '#e9c48a' }: { color?: string }) {
  const id = uidOf();
  const head = 'M8 -30 C10 -58 66 -60 68 -28 C70 -6 52 6 38 6 C22 6 6 -6 8 -30 Z';
  const body = 'M-40 4 C-44 -20 -20 -28 4 -24 C26 -20 30 6 22 22 C10 34 -30 32 -40 4 Z';
  return (
    <g>
      <defs><clipPath id={`pb${id}`}><path d={body} /></clipPath><clipPath id={`ph${id}`}><path d={head} /></clipPath></defs>
      <g className="tailFlap"><path d="M-38 -2 C-56 -18 -70 -8 -64 4 C-70 14 -56 22 -38 8 Z" fill="#7fd3ee" {...o} /></g>
      <path d="M-24 26 v12 M-8 28 v12 M10 26 v12" stroke={OUT} strokeWidth="9" strokeLinecap="round" />
      <path d="M-24 26 v12 M-8 28 v12 M10 26 v12" stroke={color} strokeWidth="5" strokeLinecap="round" />
      <path d={body} fill={color} {...o} />
      <g clipPath={`url(#pb${id})`}><path d="M-44 14 C-20 26 10 26 30 14 V40 H-44 Z" fill="#fff4dc" /><circle cx="-18" cy="-8" r="8" fill="#c98b4a" opacity=".6" /></g>
      <path d="M10 -4 C20 4 36 8 50 4" fill="none" stroke="#ff6fae" strokeWidth="6" strokeLinecap="round" />
      <path d="M30 8 c-6 0 -8 10 0 12 c8 -2 6 -12 0 -12 z" fill="#ffb3d1" {...thin} />
      <path d="M14 -40 C0 -44 -6 -20 4 -10 C12 -14 16 -26 14 -40 Z" fill="#c98b4a" {...o} />
      <path d={head} fill={color} {...o} />
      <g clipPath={`url(#ph${id})`}><ellipse cx="50" cy="-12" rx="18" ry="13" fill="#fff4dc" /><circle cx="28" cy="-44" r="9" fill="#c98b4a" opacity=".55" /></g>
      <path d="M58 -46 C74 -54 80 -30 70 -20 C64 -26 60 -36 58 -46 Z" fill="#c98b4a" {...o} />
      <path d="M24 -46 C32 -54 42 -56 50 -54" fill="none" stroke="#fff" strokeWidth="3.4" strokeLinecap="round" opacity=".6" />
      <circle cx="44" cy="-30" r="5" fill="#1d0e26" /><circle cx="45.6" cy="-31.8" r="1.8" fill="#fff" />
      <ellipse cx="64" cy="-18" rx="5.4" ry="4" fill="#3b2a3a" />
      <path d="M50 -8 Q56 -2 62 -8" fill="none" stroke={OUT} strokeWidth="2" strokeLinecap="round" />
      <path d="M54 -6 q2 8 6 0" fill="#ff8fab" {...thin} />
      <ellipse cx="34" cy="-16" rx="5" ry="3" fill="#ff6f9f" opacity=".45" />
    </g>
  );
}

/** Sea kitty: pointy ears, stripes, fin tail. Facing right, ~110 wide. */
export function SeaKitty({ color = '#ffb878' }: { color?: string }) {
  const id = uidOf();
  const head = 'M8 -26 C8 -54 64 -56 66 -26 C68 -4 52 6 38 6 C22 6 8 -4 8 -26 Z';
  const body = 'M-40 4 C-44 -20 -20 -28 4 -24 C26 -20 30 6 22 22 C10 34 -30 32 -40 4 Z';
  return (
    <g>
      <defs><clipPath id={`kb${id}`}><path d={body} /></clipPath><clipPath id={`kh${id}`}><path d={head} /></clipPath></defs>
      <g className="tailFlap"><path d="M-38 -2 C-60 -10 -66 -36 -56 -44 C-50 -30 -44 -18 -36 -12 Z" fill={color} {...o} /><path d="M-56 -44 l-6 -8 l10 2 z" fill="#b48cff" {...thin} /></g>
      <path d="M-24 26 v12 M-8 28 v12 M10 26 v12" stroke={OUT} strokeWidth="9" strokeLinecap="round" />
      <path d="M-24 26 v12 M-8 28 v12 M10 26 v12" stroke={color} strokeWidth="5" strokeLinecap="round" />
      <path d={body} fill={color} {...o} />
      <g clipPath={`url(#kb${id})`}><path d="M-44 14 C-20 26 10 26 30 14 V40 H-44 Z" fill="#fff4dc" />{[-30, -16, -2].map((x) => <path key={x} d={`M${x} -24 q4 10 0 18`} fill="none" stroke="#e8954a" strokeWidth="4" />)}</g>
      <path d="M10 -4 C20 4 36 8 50 4" fill="none" stroke="#b48cff" strokeWidth="6" strokeLinecap="round" />
      <circle cx="30" cy="12" r="5" fill="#ffd84d" {...thin} />
      <path d="M14 -40 L18 -66 L34 -48 Z M50 -50 L64 -66 L64 -38 Z" fill={color} {...o} />
      <path d="M19 -46 L20 -58 L28 -49 Z M54 -50 L61 -58 L61 -44 Z" fill="#ffc2da" />
      <path d={head} fill={color} {...o} />
      <g clipPath={`url(#kh${id})`}><ellipse cx="46" cy="-8" rx="18" ry="11" fill="#fff4dc" />{[28, 38].map((x) => <path key={x} d={`M${x} -54 q2 8 -2 14`} fill="none" stroke="#e8954a" strokeWidth="3.4" />)}</g>
      <path d="M24 -44 C32 -52 42 -54 50 -52" fill="none" stroke="#fff" strokeWidth="3.4" strokeLinecap="round" opacity=".6" />
      <ellipse cx="38" cy="-26" rx="4.6" ry="6" fill="#2a8a5a" /><circle cx="39.4" cy="-28.4" r="1.6" fill="#fff" />
      <ellipse cx="58" cy="-26" rx="4.2" ry="5.6" fill="#2a8a5a" /><circle cx="59.2" cy="-28" r="1.4" fill="#fff" />
      <path d="M48 -14 l3 3 l3 -3 z" fill="#ff8fab" {...thin} />
      <path d="M45 -8 q6 5 12 0 M60 -14 l14 -3 M60 -10 l14 2 M36 -14 l-12 -3 M36 -10 l-12 2" fill="none" stroke={OUT} strokeWidth="1.6" strokeLinecap="round" />
    </g>
  );
}
