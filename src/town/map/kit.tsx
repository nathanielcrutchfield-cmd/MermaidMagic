// Building blocks for drawing detailed town buildings (map coordinates, ground at y = GROUND).
import { OUT, ol, olThin } from '../../mermaid/style';
import { star } from '../../mermaid/geometry';

export const GROUND = 745;

/** Darken (amt < 1) or lighten (amt > 1) a #rrggbb colour. */
export function shade(hex: string, amt: number) {
  const n = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
  const m = n.map((v) => Math.max(0, Math.min(255, Math.round(amt > 1 ? v + (255 - v) * (amt - 1) : v * amt))));
  return `#${m.map((v) => v.toString(16).padStart(2, '0')).join('')}`;
}

/** A box with a visible side and top, for a bit of depth. */
export function Box({ x, y, w, h, d = 26, color }: { x: number; y: number; w: number; h: number; d?: number; color: string }) {
  const dy = d * 0.55;
  return (
    <g>
      <path d={`M${x + w} ${y} L${x + w + d} ${y - dy} L${x + w + d} ${y + h - dy} L${x + w} ${y + h} Z`} fill={shade(color, 0.78)} {...ol} />
      <path d={`M${x} ${y} L${x + d} ${y - dy} L${x + w + d} ${y - dy} L${x + w} ${y} Z`} fill={shade(color, 1.15)} {...ol} />
      <rect x={x} y={y} width={w} height={h} fill={color} {...ol} />
    </g>
  );
}

/** Window with frame, glass shine, cross bars and optional curtains / flower box. */
export function Win({ x, y, w, h, glass = '#9fe3ff', frame = '#fff', curtain, flowers, arch, bars = true, children }: {
  x: number; y: number; w: number; h: number; glass?: string; frame?: string; curtain?: string; flowers?: boolean; arch?: boolean; bars?: boolean; children?: React.ReactNode;
}) {
  const shape = arch ? `M${x} ${y + h} V${y + w / 2} A${w / 2} ${w / 2} 0 0 1 ${x + w} ${y + w / 2} V${y + h} Z` : `M${x} ${y} H${x + w} V${y + h} H${x} Z`;
  return (
    <g>
      <path d={shape} fill="none" stroke={OUT} strokeWidth="17" strokeLinejoin="round" />
      <path d={shape} fill={glass} stroke={frame} strokeWidth="11" strokeLinejoin="round" />
      <path d={shape} fill="none" stroke={OUT} strokeWidth="2" strokeLinejoin="round" />
      {children}
      {curtain && <>
        <path d={`M${x + 3} ${y + (arch ? w / 3 : 3)} C${x + w * 0.3} ${y + h * 0.3} ${x + w * 0.1} ${y + h * 0.6} ${x + w * 0.22} ${y + h - 4} L${x + 3} ${y + h - 4} Z`} fill={curtain} {...olThin} />
        <path d={`M${x + w - 3} ${y + (arch ? w / 3 : 3)} C${x + w * 0.7} ${y + h * 0.3} ${x + w * 0.9} ${y + h * 0.6} ${x + w * 0.78} ${y + h - 4} L${x + w - 3} ${y + h - 4} Z`} fill={curtain} {...olThin} />
      </>}
      {bars && <path d={`M${x + w / 2} ${y + (arch ? 6 : 0)} V${y + h} M${x} ${y + h * 0.55} H${x + w}`} stroke={frame} strokeWidth="5" />}
      <path d={`M${x + 8} ${y + h * 0.2 + (arch ? w * 0.2 : 0)} l${Math.min(16, w * 0.25)} -${Math.min(12, h * 0.15)}`} stroke="#fff" strokeWidth="5" strokeLinecap="round" opacity=".75" />
      {flowers && <>
        <rect x={x - 6} y={y + h} width={w + 12} height="14" rx="4" fill="#c9a07a" {...olThin} />
        {Array.from({ length: Math.max(2, Math.floor(w / 16)) }, (_, i) => <circle key={i} cx={x + 4 + i * 16} cy={y + h - 2} r="6" fill={['#ff8fc0', '#ffd84d', '#c9b2ff'][i % 3]} stroke={OUT} strokeWidth="1.4" />)}
      </>}
    </g>
  );
}

export function Door({ x, w, h, color, glass = false, round = false, handle = '#ffd84d' }: { x: number; w: number; h: number; color: string; glass?: boolean; round?: boolean; handle?: string }) {
  const y = GROUND - h;
  const d = round ? `M${x} ${GROUND} V${y + w / 2} A${w / 2} ${w / 2} 0 0 1 ${x + w} ${y + w / 2} V${GROUND} Z` : `M${x} ${GROUND} V${y} H${x + w} V${GROUND} Z`;
  return (
    <g>
      <path d={d} fill={color} {...ol} />
      {glass && <path d={`M${x + 10} ${GROUND - 14} V${y + (round ? w / 2 : 12)} ${round ? `A${w / 2 - 10} ${w / 2 - 10} 0 0 1 ${x + w - 10} ${y + w / 2}` : `H${x + w - 10}`} V${GROUND - 14} Z`} fill="#bfefff" {...olThin} />}
      {!glass && <path d={`M${x + 10} ${y + h * 0.35} H${x + w - 10} M${x + 10} ${y + h * 0.65} H${x + w - 10}`} stroke={OUT} strokeOpacity=".25" strokeWidth="3" />}
      <circle cx={x + w - 12} cy={GROUND - h * 0.45} r="5" fill={handle} {...olThin} />
      <rect x={x - 8} y={GROUND - 2} width={w + 16} height="10" rx="3" fill="#d9c3a5" {...olThin} />
    </g>
  );
}

/** Striped, scalloped awning. */
export function Awning({ x, y, w, c1, c2, n = 6 }: { x: number; y: number; w: number; c1: string; c2: string; n?: number }) {
  const sw = w / n;
  return (
    <g>
      {Array.from({ length: n }, (_, i) => (
        <path key={i} d={`M${x + i * sw} ${y} L${x + (i + 1) * sw} ${y} L${x + (i + 1) * sw + 6} ${y + 44} A${sw / 2 + 3} ${sw / 2 + 3} 0 0 1 ${x + i * sw + 6 - 6 + 6} ${y + 44} Z`} fill={i % 2 ? c2 : c1} stroke={OUT} strokeWidth="2.4" strokeLinejoin="round" />
      ))}
      <rect x={x - 6} y={y - 8} width={w + 14} height="12" rx="5" fill={c1} {...ol} />
    </g>
  );
}

/** A name board. */
export function Sign({ cx, y, text, color = '#fff', ink = OUT, w, size = 26 }: { cx: number; y: number; text: string; color?: string; ink?: string; w?: number; size?: number }) {
  const width = w ?? text.length * size * 0.62 + 34;
  return (
    <g>
      <rect x={cx - width / 2} y={y} width={width} height={size + 18} rx={(size + 18) / 2} fill={color} {...ol} />
      <text x={cx} y={y + size + 4} textAnchor="middle" fontSize={size} fontWeight="800" fill={ink}>{text}</text>
    </g>
  );
}

/** Potted sea plant. */
export function Plant({ x, color = '#ff8fc0' }: { x: number; color?: string }) {
  return (
    <g>
      <path d={`M${x - 8} ${GROUND - 34} C${x - 30} ${GROUND - 70} ${x - 10} ${GROUND - 96} ${x - 2} ${GROUND - 60} C${x} ${GROUND - 100} ${x + 22} ${GROUND - 92} ${x + 6} ${GROUND - 52} C${x + 30} ${GROUND - 80} ${x + 34} ${GROUND - 50} ${x + 10} ${GROUND - 34} Z`} fill="#5cc98a" {...olThin} />
      <circle cx={x - 6} cy={GROUND - 72} r="6" fill={color} {...olThin} /><circle cx={x + 14} cy={GROUND - 66} r="5" fill="#ffd84d" {...olThin} />
      <path d={`M${x - 18} ${GROUND - 36} H${x + 22} L${x + 16} ${GROUND} H${x - 12} Z`} fill={color} {...ol} />
    </g>
  );
}

/** Street lamp topped with a smiling jellyfish (chibi style). */
export function Lamp({ x }: { x: number }) {
  const y = GROUND - 176;
  return (
    <g>
      <path d={`M${x} ${GROUND + 20} V${y + 10}`} stroke={OUT} strokeWidth="8" strokeLinecap="round" />
      <path d={`M${x} ${GROUND + 20} V${y + 10}`} stroke="#a39af0" strokeWidth="4" strokeLinecap="round" />
      {[-14, -4, 6, 16].map((d) => <path key={d} d={`M${x + d} ${y + 14} q-4 12 2 22`} fill="none" stroke="#c9b2ff" strokeWidth="4" strokeLinecap="round" />)}
      <circle className="lampGlow" cx={x} cy={y} r="40" fill="#fff6a8" opacity=".35" />
      <path d={`M${x - 30} ${y + 14} C${x - 32} ${y - 30} ${x + 32} ${y - 30} ${x + 30} ${y + 14} Z`} fill="#b9a8ff" {...ol} />
      <path d={`M${x - 20} ${y - 8} C${x - 14} ${y - 20} ${x - 4} ${y - 24} ${x + 4} ${y - 24}`} fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" opacity=".7" />
      <circle cx={x - 9} cy={y - 2} r="3" fill={OUT} /><circle cx={x + 9} cy={y - 2} r="3" fill={OUT} />
      <path d={`M${x - 5} ${y + 5} q5 5 10 0`} fill="none" stroke={OUT} strokeWidth="2" strokeLinecap="round" />
      <ellipse cx={x - 17} cy={y + 4} rx="5" ry="3" fill="#ff8fab" opacity=".6" /><ellipse cx={x + 17} cy={y + 4} rx="5" ry="3" fill="#ff8fab" opacity=".6" />
      <circle cx={x} cy={y + 30} r="11" fill="#fff6c2" {...olThin} />
    </g>
  );
}

export function Bench({ x }: { x: number }) {
  return (
    <g>
      <rect x={x} y={GROUND - 58} width="90" height="14" rx="6" fill="#d9a066" {...ol} />
      <rect x={x} y={GROUND - 34} width="90" height="12" rx="5" fill="#d9a066" {...ol} />
      <path d={`M${x + 10} ${GROUND - 22} V${GROUND + 4} M${x + 80} ${GROUND - 22} V${GROUND + 4}`} stroke={OUT} strokeWidth="7" strokeLinecap="round" />
    </g>
  );
}

export const Starfish = ({ x, y, c = '#ff9f6b', s = 14 }: { x: number; y: number; c?: string; s?: number }) => (
  <g>
    <path d={star(x, y, s, s * 0.5)} fill={c} {...olThin} />
    <path d={`M${x - s * 0.3} ${y - s * 0.05} q${s * 0.1} -${s * 0.15} ${s * 0.2} 0 M${x + s * 0.1} ${y - s * 0.05} q${s * 0.1} -${s * 0.15} ${s * 0.2} 0`} fill="none" stroke={OUT} strokeWidth="1.4" strokeLinecap="round" />
    <path d={`M${x - s * 0.1} ${y + s * 0.15} q${s * 0.1} ${s * 0.12} ${s * 0.2} 0`} fill="none" stroke={OUT} strokeWidth="1.2" strokeLinecap="round" />
  </g>
);

/** Yellow-and-black "coming soon" tape across a closed building. */
export function SoonTape({ cx, y }: { cx: number; y: number }) {
  return (
    <g transform={`rotate(-7 ${cx} ${y})`}>
      <rect x={cx - 140} y={y - 22} width="280" height="44" rx="6" fill="#ffd84d" {...ol} />
      {Array.from({ length: 9 }, (_, i) => <path key={i} d={`M${cx - 132 + i * 32} ${y + 22} l18 -44 h10 l-18 44 z`} fill={OUT} opacity=".18" />)}
      <text x={cx} y={y + 9} textAnchor="middle" fontSize="24" fontWeight="800" fill={OUT}>Coming soon!</text>
    </g>
  );
}
