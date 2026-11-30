// Bits shared by the place drawings.
import { OUT, ol, olThin } from '../../mermaid/style';
import { SeaFish, type Species } from '../sealife';

export const SceneSvg = ({ children, className }: { children: React.ReactNode; className?: string }) => (
  <svg viewBox="0 0 1600 900" className={`sceneSvg ${className ?? ''}`} aria-hidden="true" preserveAspectRatio="xMinYMin slice">{children}</svg>
);

/** A fish seen through a window. Faces right; `flip` faces left; `turn` makes it turn around with the back-and-forth "drift". */
export function Fish({ x, y, color, flip = false, delay = 0, scale = 1, turn = false }: { x: number; y: number; color: string; flip?: boolean; delay?: number; scale?: number; turn?: boolean }) {
  const species: Species = ({ '#ffd84d': 'butterfly', '#ff8fab': 'clown', '#b48cff': 'tang', '#7fd3ee': 'angel' } as Record<string, Species>)[color] ?? 'goldie';
  const k = scale * 0.6;
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -k : k} ${k})`}>
      <g className={turn ? 'fishTurn' : ''}>
        <g className="fishBob" style={{ animationDelay: `${delay}s` }}><SeaFish species={species} /></g>
      </g>
    </g>
  );
}

/** Seaweed that sways. */
export function Kelp({ x, y, h, color = '#5cc98a', delay = 0 }: { x: number; y: number; h: number; color?: string; delay?: number }) {
  return (
    <g className="sway" style={{ transformOrigin: `${x}px ${y}px`, animationDelay: `${delay}s` }}>
      <path d={`M${x} ${y} C${x - 18} ${y - h * 0.3} ${x + 18} ${y - h * 0.6} ${x} ${y - h} C${x + 14} ${y - h * 0.6} ${x - 6} ${y - h * 0.3} ${x + 12} ${y} Z`} fill={color} {...ol} />
    </g>
  );
}

/** Hanging lamp that gently swings. */
export function Lamp({ x, len, color }: { x: number; len: number; color: string }) {
  return (
    <g className="lamp" style={{ transformOrigin: `${x}px 0px` }}>
      <path d={`M${x} 0 V${len}`} stroke={OUT} strokeWidth="3" />
      <path d={`M${x - 34} ${len + 30} C${x - 30} ${len - 4} ${x + 30} ${len - 4} ${x + 34} ${len + 30} Z`} fill={color} {...ol} />
      <circle cx={x} cy={len + 34} r="10" fill="#fff6c2" {...olThin} />
    </g>
  );
}

export const CHAIR = (x: number, y: number, color: string) => (
  <g>
    <path d={`M${x - 50} ${y - 150} C${x - 56} ${y - 220} ${x + 56} ${y - 220} ${x + 50} ${y - 150} L${x + 44} ${y - 40} L${x - 44} ${y - 40} Z`} fill={color} {...ol} />
    {[-30, -10, 10, 30].map((d) => <path key={d} d={`M${x + d} ${y - 190} L${x + d * 0.9} ${y - 60}`} stroke={OUT} strokeOpacity=".25" strokeWidth="3" />)}
    <rect x={x - 58} y={y - 46} width="116" height="22" rx="10" fill={color} {...ol} />
    <path d={`M${x - 46} ${y - 24} L${x - 50} ${y + 60} M${x + 46} ${y - 24} L${x + 50} ${y + 60}`} stroke={OUT} strokeWidth="9" strokeLinecap="round" />
  </g>
);
