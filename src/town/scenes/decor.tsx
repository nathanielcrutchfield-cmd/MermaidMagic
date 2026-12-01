// Shared room decorations: makes the insides of places feel lived-in and detailed.
import { OUT, ol, olThin } from '../../mermaid/style';
import { star } from '../../mermaid/geometry';

const BULBS = ['#ff8fc0', '#ffd84d', '#7fd3ee', '#9be87a', '#c9b2ff'];

/** A droopy string of twinkling lights from x1 to x2. */
export function StringLights({ x1, x2, y, sag = 40 }: { x1: number; x2: number; y: number; sag?: number }) {
  const n = Math.floor((x2 - x1) / 60);
  const pt = (t: number) => ({ x: x1 + (x2 - x1) * t, y: y + Math.sin(t * Math.PI) * sag });
  return (
    <g>
      <path d={`M${x1} ${y} Q${(x1 + x2) / 2} ${y + sag * 2} ${x2} ${y}`} fill="none" stroke={OUT} strokeWidth="2.5" />
      {Array.from({ length: n + 1 }, (_, i) => {
        const p = pt(i / n);
        return (
          <g key={i}>
            <rect x={p.x - 4} y={p.y} width="8" height="6" fill="#cfd8e3" stroke={OUT} strokeWidth="1.2" />
            <ellipse className="bulb" style={{ animationDelay: `${(i % 5) * 0.35}s` }} cx={p.x} cy={p.y + 14} rx="7" ry="10" fill={BULBS[i % 5]} stroke={OUT} strokeWidth="1.6" />
          </g>
        );
      })}
    </g>
  );
}

/** Wall clock with a moving minute hand. */
export function Clock({ x, y, r = 40, face = '#fff', rim = '#ff8fc0' }: { x: number; y: number; r?: number; face?: string; rim?: string }) {
  return (
    <g>
      <circle cx={x} cy={y} r={r + 8} fill={rim} {...ol} />
      <circle cx={x} cy={y} r={r} fill={face} {...ol} />
      {Array.from({ length: 12 }, (_, i) => <circle key={i} cx={x + (r - 9) * Math.cos((i * Math.PI) / 6)} cy={y + (r - 9) * Math.sin((i * Math.PI) / 6)} r={i % 3 ? 2 : 3.5} fill={OUT} />)}
      <path d={`M${x} ${y} L${x + r * 0.35} ${y - r * 0.3}`} stroke={OUT} strokeWidth="5" strokeLinecap="round" />
      <g className="clockHand" style={{ transformOrigin: `${x}px ${y}px` }}><path d={`M${x} ${y} V${y - r * 0.7}`} stroke="#ff8aa0" strokeWidth="3.5" strokeLinecap="round" /></g>
      <circle cx={x} cy={y} r="4" fill={OUT} />
    </g>
  );
}

/** A framed picture. Pass the picture as children (drawn inside a w×h box at x,y). */
export function Frame({ x, y, w, h, frame = '#d9a066', bg = '#fff8e8', children }: { x: number; y: number; w: number; h: number; frame?: string; bg?: string; children?: React.ReactNode }) {
  return (
    <g>
      <path d={`M${x + w / 2} ${y - 22} L${x + 10} ${y} M${x + w / 2} ${y - 22} L${x + w - 10} ${y}`} stroke={OUT} strokeWidth="2" />
      <circle cx={x + w / 2} cy={y - 22} r="4" fill={OUT} />
      <rect x={x - 8} y={y - 8} width={w + 16} height={h + 16} rx="6" fill={frame} {...ol} />
      <rect x={x} y={y} width={w} height={h} fill={bg} {...olThin} />
      {children}
      <path d={`M${x + 6} ${y + h - 10} L${x + 18} ${y + 6}`} stroke="#fff" strokeWidth="4" opacity=".5" strokeLinecap="round" />
    </g>
  );
}

/** Plant hanging from the ceiling, with trailing vines. */
export function HangingPlant({ x, len = 90 }: { x: number; len?: number }) {
  return (
    <g className="lamp" style={{ transformOrigin: `${x}px 0px` }}>
      <path d={`M${x} 0 V${len} M${x} ${len} L${x - 30} ${len + 20} M${x} ${len} L${x + 30} ${len + 20}`} stroke={OUT} strokeWidth="2" />
      {[-34, -14, 10, 30].map((dx, i) => (
        <path key={dx} d={`M${x + dx} ${len + 40} C${x + dx - 10} ${len + 80} ${x + dx + 12} ${len + 110} ${x + dx} ${len + 140 + i * 18}`} fill="none" stroke="#6ccc96" strokeWidth="5" strokeLinecap="round" />
      ))}
      {[-34, -14, 10, 30].flatMap((dx, i) => [60, 90, 120].map((dy) => <ellipse key={`${dx}${dy}`} cx={x + dx + (dy % 60 ? 6 : -6)} cy={len + dy + i * 4} rx="8" ry="5" fill="#5cc98a" stroke={OUT} strokeWidth="1.4" />))}
      <path d={`M${x - 36} ${len + 18} H${x + 36} L${x + 28} ${len + 52} H${x - 28} Z`} fill="#ff9e8a" {...ol} />
    </g>
  );
}

/** Big potted plant standing on the floor (bottom at y). */
export function BigPlant({ x, y, pot = '#7fd3ee', leaf = '#5cc98a' }: { x: number; y: number; pot?: string; leaf?: string }) {
  const leaves = [[-60, -150], [-30, -190], [10, -200], [44, -170], [64, -120], [-70, -90], [70, -80]];
  return (
    <g>
      {leaves.map(([dx, dy], i) => (
        <path key={i} d={`M${x} ${y - 60} C${x + dx * 0.3} ${y - 60 + dy * 0.6} ${x + dx * 0.8} ${y - 60 + dy * 0.8} ${x + dx} ${y - 60 + dy * 0.6} C${x + dx * 0.6} ${y - 60 + dy * 0.3} ${x + dx * 0.2} ${y - 70} ${x} ${y - 60} Z`} fill={i % 2 ? leaf : '#6ccc96'} {...olThin} />
      ))}
      <path d={`M${x - 44} ${y - 66} H${x + 44} L${x + 34} ${y} H${x - 34} Z`} fill={pot} {...ol} />
      <rect x={x - 50} y={y - 74} width="100" height="16" rx="6" fill={pot} {...ol} />
    </g>
  );
}

/** Soft shadow on the floor. */
export const Shadow = ({ x, y, w, h = 18, o = 0.18 }: { x: number; y: number; w: number; h?: number; o?: number }) => (
  <ellipse cx={x} cy={y} rx={w / 2} ry={h} fill="#2a0f3a" opacity={o} />
);

/** Wood floor with planks, grain lines, and darker toward the back wall. */
export function WoodFloor({ y, color = '#f6d2b0', line = '#e0b48c', id }: { y: number; color?: string; line?: string; id: string }) {
  const rows = Math.ceil((900 - y) / 48);
  return (
    <g>
      <defs><linearGradient id={`${id}Fl`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2a0f3a" stopOpacity=".16" /><stop offset=".4" stopColor="#2a0f3a" stopOpacity="0" /></linearGradient></defs>
      <rect y={y} width="1600" height={900 - y} fill={color} />
      {Array.from({ length: rows }, (_, r) => (
        <g key={r}>
          <path d={`M0 ${y + r * 48} H1600`} stroke={line} strokeWidth="3" />
          {Array.from({ length: 8 }, (_, c) => { const px = ((c * 220 + r * 110) % 1760) - 80; return (
            <g key={c}>
              <path d={`M${px} ${y + r * 48} v48`} stroke={line} strokeWidth="3" />
              <path d={`M${px + 30} ${y + r * 48 + 18} c30 -6 60 6 100 0 M${px + 60} ${y + r * 48 + 32} c20 -4 40 4 70 0`} fill="none" stroke={line} strokeWidth="1.6" opacity=".6" />
            </g>
          ); })}
        </g>
      ))}
      <rect y={y} width="1600" height={900 - y} fill={`url(#${id}Fl)`} />
    </g>
  );
}

/** Wall panels (wainscoting) + baseboard just above the floor line. */
export function Wainscot({ top, floor, color, trim = '#fff' }: { top: number; floor: number; color: string; trim?: string }) {
  return (
    <g>
      <rect y={top} width="1600" height={floor - top} fill={color} />
      {Array.from({ length: 11 }, (_, i) => <rect key={i} x={20 + i * 150} y={top + 16} width="120" height={floor - top - 40} rx="8" fill="none" stroke={trim} strokeOpacity=".6" strokeWidth="4" />)}
      <rect y={top - 6} width="1600" height="12" fill={trim} {...olThin} />
      <rect y={floor - 16} width="1600" height="16" fill={trim} {...olThin} />
    </g>
  );
}

/** Scalloped fabric valance along the top of the wall. */
export function Valance({ c1, c2 }: { c1: string; c2: string }) {
  return (
    <g>
      <rect width="1600" height="22" fill={c1} />
      {Array.from({ length: 20 }, (_, i) => <path key={i} d={`M${i * 80} 20 h80 v8 a40 26 0 0 1 -80 0 z`} fill={i % 2 ? c1 : c2} stroke={OUT} strokeWidth="2.4" />)}
    </g>
  );
}

/** Star / moon mobile hanging from the ceiling. */
export function Mobile({ x }: { x: number }) {
  return (
    <g className="lamp" style={{ transformOrigin: `${x}px 0px` }}>
      <path d={`M${x} 0 V60 M${x - 90} 60 H${x + 90}`} stroke={OUT} strokeWidth="3" />
      {[[-90, 120, '#ffd84d'], [-30, 150, '#ff8fc0'], [30, 110, '#7fd3ee'], [90, 140, '#c9b2ff']].map(([dx, len, c], i) => (
        <g key={i}>
          <path d={`M${x + Number(dx)} 60 V${len}`} stroke={OUT} strokeWidth="2" />
          {i % 2
            ? <path d={`M${x + Number(dx) + 10} ${Number(len) - 4} a22 22 0 1 0 0 44 a16 16 0 1 1 0 -44 z`} fill={String(c)} {...olThin} />
            : <path d={star(x + Number(dx), Number(len) + 20, 22, 10)} fill={String(c)} {...olThin} />}
        </g>
      ))}
    </g>
  );
}
