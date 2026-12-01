// Drawings of things you can pick up. Each is drawn in a 100×100 box, centred.
import { OUT, ol, olThin } from '../mermaid/style';
import { CATEGORIES } from '../content/cosmetics';
import { star } from '../mermaid/geometry';
import { TailBling } from '../mermaid/parts/Bling';

const Steam = () => (
  <g className="steam">
    <path d="M42 22 C36 14 48 10 42 2 M58 22 C52 14 64 10 58 2" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" opacity=".8" />
  </g>
);

function Mug({ fill, top, extra, steam }: { fill?: string; top?: string; extra?: JSX.Element; steam?: boolean }) {
  return (
    <>
      {steam && <Steam />}
      <path d="M70 46 C88 44 90 70 70 72" fill="none" stroke={OUT} strokeWidth="9" />
      <path d="M70 46 C88 44 90 70 70 72" fill="none" stroke={fill ?? '#fff'} strokeWidth="4" />
      <path d="M22 32 L76 32 L70 84 C69 90 29 90 28 84 Z" fill={fill ?? '#fff'} {...ol} />
      <ellipse cx="49" cy="33" rx="27" ry="7" fill={top ?? '#e8f2fb'} {...olThin} />
      <path d="M30 44 L33 78" stroke="#fff" strokeOpacity=".7" strokeWidth="4" strokeLinecap="round" />
      {extra}
    </>
  );
}

const DOTS = [[38, 30, '#ff6fae'], [50, 26, '#7fd3ee'], [60, 31, '#ffd84d'], [44, 36, '#9be87a'], [56, 36, '#b48cff']] as const;
const Sprinkles = ({ dy = 0 }: { dy?: number }) => <>{DOTS.map(([x, y, c], i) => <rect key={i} x={x} y={y + dy} width="6" height="3" rx="1.5" fill={c} transform={`rotate(${i * 40} ${x + 3} ${y + dy + 1})`} />)}</>;

function Liner() {
  return (
    <>
      <path d="M24 56 L76 56 L68 92 L32 92 Z" fill="#ff9ec4" {...ol} />
      <path d="M36 58 L40 90 M50 58 V90 M64 58 L60 90" stroke={OUT} strokeOpacity=".35" strokeWidth="2" />
    </>
  );
}

function Donut({ sprinkles }: { sprinkles?: boolean }) {
  return (
    <>
      <ellipse cx="50" cy="62" rx="36" ry="24" fill="#e0a368" {...ol} />
      <path d="M18 58 C20 40 80 40 82 58 C80 66 74 62 70 68 C64 64 58 70 50 66 C42 72 34 64 28 68 C24 62 20 66 18 58 Z" fill="#ff8fc0" {...olThin} />
      <ellipse cx="50" cy="56" rx="10" ry="6" fill="#e0a368" {...olThin} />
      {sprinkles && <Sprinkles dy={18} />}
    </>
  );
}

function Ball({ color }: { color: string }) {
  return (
    <>
      <circle cx="50" cy="56" r="32" fill={color} {...ol} />
      <path d="M30 44 C34 34 44 28 54 28" fill="none" stroke="#fff" strokeOpacity=".7" strokeWidth="6" strokeLinecap="round" />
      <path d="M22 62 C40 70 62 70 80 60" fill="none" stroke="#fff" strokeOpacity=".5" strokeWidth="4" />
    </>
  );
}


function Plate({ children }: { children?: React.ReactNode }) {
  return (<><ellipse cx="50" cy="74" rx="44" ry="14" fill="#fff" {...ol} /><ellipse cx="50" cy="72" rx="30" ry="8" fill="#eef6fb" />{children}</>);
}
function Pancakes({ syrup, butter }: { syrup?: boolean; butter?: boolean }) {
  return (
    <Plate>
      {[62, 52, 42].map((y) => <ellipse key={y} cx="50" cy={y} rx="34" ry="10" fill="#f2b766" {...olThin} />)}
      {syrup && <path d="M22 40 C30 30 70 30 78 40 C76 48 72 44 70 54 C66 46 60 50 56 46 C50 52 44 46 38 50 C34 44 28 48 22 40 Z" fill="#b5651d" opacity=".9" />}
      {(butter || syrup) && <rect x="42" y="28" width="16" height="10" rx="3" fill="#ffe680" {...olThin} />}
    </Plate>
  );
}
function Toast({ butter, toasted = true }: { butter?: boolean; toasted?: boolean }) {
  return (
    <>
      <path d="M24 86 L24 40 C14 38 14 14 34 14 L66 14 C86 14 86 38 76 40 L76 86 Z" fill={toasted ? '#c98b4a' : '#f2d9a6'} {...ol} />
      <path d="M32 80 L32 44 C24 42 24 24 38 22 L62 22 C76 24 76 42 68 44 L68 80 Z" fill={toasted ? '#e8b46a' : '#fff4dc'} />
      {butter && <rect x="38" y="40" width="24" height="16" rx="4" fill="#ffe680" {...olThin} />}
    </>
  );
}
function Glass({ juice }: { juice?: boolean }) {
  return (
    <>
      <path d="M28 18 L72 18 L66 88 L34 88 Z" fill="#e8f7ff" fillOpacity=".8" {...ol} />
      {juice && <path d="M30 34 L70 34 L66 86 L34 86 Z" fill="#ffa53b" />}
      {juice && <circle cx="66" cy="22" r="12" fill="#ffb84d" {...olThin} />}
      <path d="M36 26 L38 78" stroke="#fff" strokeWidth="5" strokeLinecap="round" opacity=".8" />
    </>
  );
}
function Dye({ color }: { color: string }) {
  const fill = color === 'rainbow' ? 'url(#dyeRb)' : color;
  return (
    <>
      <defs><linearGradient id="dyeRb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFB3C7" /><stop offset=".33" stopColor="#FFE4A8" /><stop offset=".66" stopColor="#B8F2C2" /><stop offset="1" stopColor="#A8D4F5" /></linearGradient></defs>
      <rect x="42" y="8" width="16" height="16" rx="4" fill="#fff" {...olThin} />
      <path d="M36 24 L64 24 L72 40 L72 86 C72 92 28 92 28 86 L28 40 Z" fill={fill} {...ol} />
      <rect x="32" y="50" width="36" height="22" rx="6" fill="#fff" {...olThin} />
      <path d={star(50, 61, 7, 3)} fill={fill} {...olThin} />
      <path d="M34 34 L34 44" stroke="#fff" strokeWidth="4" strokeLinecap="round" opacity=".7" />
    </>
  );
}
const MINI_CROWN = 'M22 70 L28 34 L40 52 L50 26 L60 52 L72 34 L78 70 Z';


/** Colours used to show what's in a bowl or a smoothie. */
export const INGREDIENT_COLORS: Record<string, string> = {
  flour: '#fffaf0', sugar: '#ffffff', butter: '#ffe680', milk: '#f4fbff', egg: '#ffc22e', chocolate: '#7a4a2a', sprinkles: '#ff8fc0',
  strawberry: '#ff5f7a', ice: '#e8f8ff', banana: '#ffe066', blueberry: '#5a6cff', orange: '#ffa53b',
};
const BATTER: Record<string, string> = {
  batter: '#f7e2b5', 'batter-cake': '#fbe6b8', 'batter-choc': '#8b5a3c', 'batter-straw': '#ffb3c4', 'batter-muffin': '#e8d2ff', 'batter-mystery': '#c9f2d0',
  'dough-cookie': '#e9c48a', 'dough-choc': '#e2b77a',
};

function Bowl({ contents = [], batter }: { contents?: string[]; batter?: string }) {
  return (
    <>
      {batter ? (
        <path d="M18 54 C22 34 78 34 82 54 Z" fill={batter} {...olThin} />
      ) : contents.map((c, i) => (
        <circle key={i} cx={28 + ((i * 13) % 44)} cy={50 - (i % 2) * 7} r="9" fill={INGREDIENT_COLORS[c] ?? '#fff'} {...olThin} />
      ))}
      <path d="M10 52 C10 92 90 92 90 52 Z" fill="#7fd3ee" {...ol} />
      <ellipse cx="50" cy="52" rx="40" ry="8" fill="none" stroke={OUT} strokeWidth="3" />
      <path d="M20 62 C24 74 34 80 44 82" fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round" opacity=".6" />
    </>
  );
}

function Cake({ base, frosting, top }: { base: string; frosting: string; top?: React.ReactNode }) {
  return (
    <Plate>
      <path d="M18 70 L18 44 C18 32 82 32 82 44 L82 70 Z" fill={base} {...ol} />
      <path d="M18 46 C18 30 82 30 82 46 C76 54 72 46 66 54 C60 46 54 56 50 50 C44 56 38 46 32 54 C26 46 22 54 18 46 Z" fill={frosting} {...olThin} />
      <path d="M18 58 H82" stroke={frosting} strokeWidth="5" />
      {top}
    </Plate>
  );
}

function Cookies({ chips }: { chips?: boolean }) {
  return (
    <Plate>
      {[[34, 58], [64, 56], [50, 44]].map(([x, y], i) => (
        <g key={i}>
          <circle cx={x} cy={y} r="17" fill="#e0a368" {...olThin} />
          {(chips ? [[-6, -4], [5, 3], [-2, 7], [7, -6]] : [[-5, -3], [6, 4]]).map(([dx, dy], j) => <circle key={j} cx={x + dx} cy={y + dy} r="2.6" fill={chips ? '#5a3220' : '#c98b4a'} />)}
        </g>
      ))}
    </Plate>
  );
}

function Muffins({ dots, top }: { dots: string; top: string }) {
  return (
    <Plate>
      {[34, 66].map((x) => (
        <g key={x}>
          <path d={`M${x - 16} 52 L${x + 16} 52 L${x + 12} 72 L${x - 12} 72 Z`} fill="#ffb3d1" {...olThin} />
          <path d={`M${x - 19} 54 C${x - 22} 30 ${x + 22} 30 ${x + 19} 54 Z`} fill={top} {...olThin} />
          {[[-7, -8], [5, -12], [8, -2], [-2, -2]].map(([dx, dy], j) => <circle key={j} cx={x + dx} cy={44 + dy} r="2.6" fill={dots} />)}
        </g>
      ))}
    </Plate>
  );
}

function mixColors(list: string[]) {
  if (!list.length) return '#fff';
  const rgb = list.map((k) => INGREDIENT_COLORS[k] ?? '#ffffff').map((h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)));
  const avg = [0, 1, 2].map((c) => Math.round(rgb.reduce((s, x) => s + x[c], 0) / rgb.length));
  return `rgb(${avg.join(',')})`;
}

function Smoothie({ contents = [] }: { contents?: string[] }) {
  return (
    <>
      <path d="M60 4 L52 40" stroke="#ff6fae" strokeWidth="7" strokeLinecap="round" />
      <path d="M26 24 L74 24 L66 90 L34 90 Z" fill={mixColors(contents)} {...ol} />
      <path d="M24 20 C24 6 76 6 76 20 Z" fill="#fff" {...olThin} />
      <path d="M34 34 L37 80" stroke="#fff" strokeWidth="5" strokeLinecap="round" opacity=".6" />
    </>
  );
}

function Sack({ label, color }: { label: string; color: string }) {
  return (
    <>
      <path d="M26 30 C22 20 30 12 36 16 L64 16 C70 12 78 20 74 30 L80 86 C80 92 20 92 20 86 Z" fill={color} {...ol} />
      <path d="M30 22 L70 22" stroke={OUT} strokeWidth="3" />
      <rect x="26" y="48" width="48" height="24" rx="6" fill="#fff" {...olThin} />
      <text x="50" y="65" textAnchor="middle" fontSize="12" fontWeight="800" fill={OUT}>{label}</text>
    </>
  );
}

/** Pretend outfit pieces, drawn in the same 100×100 box (also used when she wears them). */
const WEAR_ART: Record<string, () => JSX.Element> = {
  'fins-sneakers': () => <g transform="translate(50 46) scale(3)"><TailBling kind="fins-sneakers" /></g>,
  'fins-sparkle': () => <g transform="translate(50 50) scale(3)"><TailBling kind="fins-sparkle" /></g>,
  'fins-boots': () => <g transform="translate(50 40) scale(3)"><TailBling kind="fins-boots" /></g>,
  'fins-flower': () => <g transform="translate(50 50) scale(3)"><TailBling kind="fins-flower" /></g>,
  'hat-sun': () => (<><ellipse cx="50" cy="66" rx="46" ry="14" fill="#ffe39a" {...ol} /><path d="M26 64 C26 30 74 30 74 64 Z" fill="#ffe39a" {...ol} /><path d="M26 58 C40 62 60 62 74 58" stroke="#ff6fae" strokeWidth="7" fill="none" /></>),
  'hat-beanie': () => (<><path d="M18 72 C16 26 84 26 82 72 Z" fill="#7fd3ee" {...ol} /><rect x="14" y="64" width="72" height="16" rx="7" fill="#5ab0d6" {...ol} /><circle cx="50" cy="24" r="10" fill="#fff" {...ol} /></>),
  'hat-cap': () => (<><path d="M20 66 C20 30 80 30 80 66 Z" fill="#ff6b6b" {...ol} /><path d="M70 62 C90 60 98 66 98 72 L66 72 Z" fill="#ff6b6b" {...ol} /><circle cx="50" cy="34" r="4" fill={OUT} /></>),
  'hat-party': () => (<><path d="M50 10 L74 76 L26 76 Z" fill="#b48cff" {...ol} />{[[44, 40, '#ffd84d'], [56, 56, '#7fd3ee'], [40, 64, '#ff8fc0']].map(([x, y, c]) => <circle key={String(c)} cx={x} cy={y} r="5" fill={String(c)} />)}<circle cx="50" cy="10" r="8" fill="#ffd84d" {...olThin} /></>),
  'hat-bunny': () => (<>{[34, 66].map((x, i) => <g key={x} transform={`rotate(${i ? 10 : -10} ${x} 70)`}><path d={`M${x - 11} 72 C${x - 16} 20 ${x - 6} 0 ${x} 0 C${x + 6} 0 ${x + 16} 20 ${x + 11} 72 Z`} fill="#fff" {...ol} /><path d={`M${x - 5} 64 C${x - 8} 30 ${x - 3} 14 ${x} 14 C${x + 3} 14 ${x + 8} 30 ${x + 5} 64 Z`} fill="#ffc2da" /></g>)}<path d="M14 80 Q50 56 86 80" fill="none" stroke="#ff8fc0" strokeWidth="7" strokeLinecap="round" /></>),
  'hat-cat': () => (<>{[26, 74].map((x, i) => <g key={x}><path d={`M${x - 18} 70 L${x + (i ? 6 : -6)} 22 L${x + 18} 70 Z`} fill="#b48cff" {...ol} /><path d={`M${x - 9} 66 L${x + (i ? 4 : -4)} 38 L${x + 9} 66 Z`} fill="#ffc2da" /></g>)}<path d="M10 78 Q50 56 90 78" fill="none" stroke="#b48cff" strokeWidth="8" strokeLinecap="round" /><path d="M10 78 Q50 56 90 78" fill="none" stroke={OUT} strokeWidth="2" /></>),
  'hat-flowers': () => (<>{[14, 32, 50, 68, 86].map((x, i) => { const y = 72 - Math.sin((x / 100) * Math.PI) * 14; const c = ['#ff8fc0', '#ffd84d', '#b48cff', '#7fd3ee', '#ff8fc0'][i]; return <g key={x}>{[0, 72, 144, 216, 288].map((a) => <circle key={a} cx={x + 7 * Math.cos((a * Math.PI) / 180)} cy={y + 7 * Math.sin((a * Math.PI) / 180)} r="6" fill={c} stroke={OUT} strokeWidth="1.4" />)}<circle cx={x} cy={y} r="4" fill="#fff" stroke={OUT} strokeWidth="1.4" /></g>; })}</>),
  'hat-witch': () => (<><ellipse cx="50" cy="76" rx="48" ry="12" fill="#6b4bd6" {...ol} /><path d="M26 74 C34 50 44 20 64 4 C60 26 66 50 74 74 Z" fill="#6b4bd6" {...ol} /><path d="M30 66 C44 70 58 70 72 66 L73 72 C58 76 44 76 29 72 Z" fill="#ffd84d" {...olThin} /><path d={star(56, 44, 6, 2.6)} fill="#ffd84d" /></>),
  'glasses-heart': () => (<>{[30, 70].map((x) => <path key={x} d={`M${x} 64 C${x - 26} 44 ${x - 14} 24 ${x} 40 C${x + 14} 24 ${x + 26} 44 ${x} 64 Z`} fill="#ff6fae" {...ol} />)}<path d="M44 44 Q50 38 56 44" stroke={OUT} strokeWidth="4" fill="none" /></>),
  'glasses-star': () => (<>{[30, 70].map((x) => <path key={x} d={star(x, 48, 20, 9)} fill="#ffd84d" {...ol} />)}<path d="M46 46 L54 46" stroke={OUT} strokeWidth="4" /></>),
  'glasses-round': () => (<>{[30, 70].map((x) => <circle key={x} cx={x} cy="48" r="17" fill="#3b2a5a" fillOpacity=".75" stroke={OUT} strokeWidth="4" />)}<path d="M47 46 Q50 42 53 46" stroke={OUT} strokeWidth="4" fill="none" /><path d="M22 42 L28 38 M62 42 L68 38" stroke="#fff" strokeWidth="3" strokeLinecap="round" /></>),
  'necklace-pearls': () => (<>{Array.from({ length: 9 }, (_, i) => { const a = ((20 + i * 17.5) * Math.PI) / 180; return <circle key={i} cx={50 + 36 * Math.cos(a)} cy={28 + 36 * Math.sin(a)} r="6.5" fill="#fff" {...olThin} />; })}</>),
  'necklace-shell': () => (<><path d="M14 34 Q50 70 86 34" fill="none" stroke="#ffd84d" strokeWidth="4" /><path d="M38 66 C36 48 64 48 62 66 Z" fill="#ffb3d1" {...ol} /><path d="M50 66 L44 54 M50 66 V52 M50 66 L56 54" stroke={OUT} strokeWidth="1.6" /></>),
  'necklace-heart': () => (<><path d="M14 34 Q50 64 86 34" fill="none" stroke="#cfd8e3" strokeWidth="4" /><path d="M50 78 C30 64 34 50 44 52 C48 52 50 56 50 58 C50 56 52 52 56 52 C66 50 70 64 50 78 Z" fill="#ff4d6d" {...ol} /></>),
};
export const wearArt = (kind: string) => WEAR_ART[kind];


function Sandwich({ layers, toasted }: { layers: string[]; toasted?: boolean }) {
  const crust = toasted ? '#c98b4a' : '#e9c48a', inside = toasted ? '#f2c27a' : '#fff4dc';
  const slice = (y: number) => (<><path d={`M16 ${y + 12} C14 ${y - 4} 30 ${y - 8} 50 ${y - 6} C70 ${y - 8} 86 ${y - 4} 84 ${y + 12} Z`} fill={crust} {...olThin} /><path d={`M22 ${y + 10} C22 ${y} 34 ${y - 2} 50 ${y - 1} C66 ${y - 2} 78 ${y} 78 ${y + 10} Z`} fill={inside} /></>);
  return (
    <Plate>
      {slice(58)}
      {layers.map((c, i) => <path key={i} d={`M14 ${56 - i * 7} Q30 ${50 - i * 7} 50 ${56 - i * 7} Q70 ${50 - i * 7} 86 ${56 - i * 7} L84 ${62 - i * 7} H16 Z`} fill={c} stroke={OUT} strokeWidth="1.6" strokeLinejoin="round" />)}
      {slice(46 - layers.length * 7 + 7)}
      {toasted && <path d="M30 40 l8 4 M50 38 l8 4 M66 40 l6 3" stroke="#8a5a2a" strokeWidth="2.4" strokeLinecap="round" />}
    </Plate>
  );
}

/** A plate holding food before it's built into a sandwich (shows what's on it). */
function PlateWith({ contents = [] }: { contents?: string[] }) {
  return (
    <Plate>
      {contents.slice(0, 5).map((k, i) => {
        const Draw = ART[k];
        return Draw ? <svg key={i} x={12 + (i % 3) * 22} y={26 - Math.floor(i / 3) * 14} width="40" height="40" viewBox="0 0 100 100" overflow="visible"><Draw /></svg> : null;
      })}
    </Plate>
  );
}

const ART: Record<string, () => JSX.Element> = {
  cup: () => <Mug />,
  coffee: () => <Mug top="#7a4a2a" steam />,
  latte: () => <Mug top="#f3d9b5" steam extra={<path d="M49 38 C44 32 38 34 41 38 L49 44 L57 38 C60 34 54 32 49 38 Z" fill="#c98b5a" />} />,
  'latte-sprinkles': () => <Mug top="#f3d9b5" steam extra={<Sprinkles />} />,
  milk: () => (
    <>
      <path d="M38 14 L62 14 L62 28 L72 42 L72 88 C72 92 28 92 28 88 L28 42 L38 28 Z" fill="#fff" {...ol} />
      <rect x="36" y="8" width="28" height="10" rx="3" fill="#7fd3ee" {...olThin} />
      <rect x="28" y="52" width="44" height="22" fill="#a6dcff" {...olThin} />
      <text x="50" y="68" textAnchor="middle" fontSize="12" fontWeight="800" fill={OUT}>MILK</text>
    </>
  ),
  sprinkles: () => (
    <>
      <path d="M34 34 L66 34 L68 88 C68 92 32 92 32 88 Z" fill="#ffb3d1" {...ol} />
      <path d="M32 34 C32 16 68 16 68 34 Z" fill="#fff" {...ol} />
      {[[44, 24], [50, 20], [56, 24]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="2" fill={OUT} />)}
      <Sprinkles dy={32} />
    </>
  ),

  cupcake: () => (
    <>
      <path d="M24 58 C22 36 78 36 76 58 Z" fill="#c98b5a" {...ol} />
      <path d="M30 46 C30 24 70 24 70 46 C62 40 38 40 30 46 Z" fill="#fff4f8" {...ol} />
      <path d="M44 22 C50 12 58 18 52 26" fill="#fff4f8" {...olThin} />
      <Liner />
    </>
  ),
  'cupcake-sprinkles': () => (
    <>
      {ART.cupcake()}
      <Sprinkles dy={4} />
      <circle cx="50" cy="16" r="6" fill="#ff4d6d" {...olThin} />
    </>
  ),
  donut: () => <Donut />,
  'donut-sprinkles': () => <Donut sprinkles />,
  'ball-red': () => <Ball color="#ff6b6b" />,
  'ball-blue': () => <Ball color="#5aa9ff" />,
  'ball-yellow': () => <Ball color="#ffd84d" />,
  egg: () => <ellipse cx="50" cy="56" rx="24" ry="32" fill="#fffaf0" {...ol} />,
  'egg-fried': () => <Plate><path d="M18 62 C14 44 34 40 44 46 C54 36 80 42 80 58 C84 72 60 78 46 74 C30 80 16 74 18 62 Z" fill="#fff" {...olThin} /><circle cx="50" cy="58" r="12" fill="#ffc22e" {...olThin} /></Plate>,
  'pancake-batter': () => (
    <>
      <path d="M30 20 L70 20 L74 86 C74 92 26 92 26 86 Z" fill="#fff" fillOpacity=".85" {...ol} />
      <path d="M28 44 L72 44 L74 86 C74 92 26 92 26 86 Z" fill="#f7e2b5" />
      <path d="M70 30 C86 30 88 60 72 62" fill="none" stroke={OUT} strokeWidth="5" />
      <path d="M30 20 L22 12" stroke={OUT} strokeWidth="5" strokeLinecap="round" />
    </>
  ),
  pancakes: () => <Pancakes />,
  'pancakes-butter': () => <Pancakes butter />,
  'pancakes-syrup': () => <Pancakes syrup />,
  bread: () => <Toast toasted={false} />,
  toast: () => <Toast />,
  'toast-butter': () => <Toast butter />,
  glass: () => <Glass />,
  juice: () => <Glass juice />,
  syrup: () => (
    <>
      <path d="M38 28 L62 28 L70 44 L70 88 C70 92 30 92 30 88 L30 44 Z" fill="#c27a2c" {...ol} />
      <rect x="40" y="10" width="20" height="20" rx="4" fill="#ff6b6b" {...olThin} />
      <rect x="34" y="52" width="32" height="20" rx="5" fill="#fff4dc" {...olThin} />
      <text x="50" y="66" textAnchor="middle" fontSize="10" fontWeight="800" fill={OUT}>SYRUP</text>
    </>
  ),
  butter: () => (
    <>
      <ellipse cx="50" cy="72" rx="40" ry="14" fill="#7fd3ee" {...ol} />
      <rect x="30" y="44" width="40" height="28" rx="6" fill="#ffe680" {...ol} />
      <path d="M36 50 L48 50" stroke="#fff" strokeWidth="4" strokeLinecap="round" />
    </>
  ),
  scissors: () => (
    <>
      <path d="M44 48 L80 14 M56 48 L20 14" stroke="#cfd8e3" strokeWidth="9" strokeLinecap="round" />
      <path d="M44 48 L80 14 M56 48 L20 14" stroke={OUT} strokeWidth="3" fill="none" />
      <circle cx="34" cy="72" r="15" fill="none" stroke="#ff6fae" strokeWidth="9" />
      <circle cx="66" cy="72" r="15" fill="none" stroke="#ff6fae" strokeWidth="9" />
      <circle cx="50" cy="50" r="5" fill={OUT} />
    </>
  ),
  comb: () => (
    <>
      <rect x="14" y="36" width="72" height="20" rx="8" fill="#b48cff" {...ol} />
      {Array.from({ length: 9 }, (_, i) => <rect key={i} x={20 + i * 7.4} y="54" width="4" height="26" rx="2" fill="#b48cff" stroke={OUT} strokeWidth="1.5" />)}
    </>
  ),
  'acc-bow': () => (<><path d="M50 50 C36 26 10 30 14 50 C18 70 40 64 50 50 Z M50 50 C64 26 90 30 86 50 C82 70 60 64 50 50 Z" fill="#ff6fae" {...ol} /><circle cx="50" cy="50" r="8" fill="#ff8fc0" {...ol} /></>),
  'acc-flower': () => (<>{[0, 72, 144, 216, 288].map((a) => <circle key={a} cx={50 + 16 * Math.cos(((a - 90) * Math.PI) / 180)} cy={52 + 16 * Math.sin(((a - 90) * Math.PI) / 180)} r="14" fill="#ffb3d1" {...olThin} />)}<circle cx="50" cy="52" r="10" fill="#ffd84d" {...olThin} /></>),
  'acc-starfish': () => <path d={star(50, 52, 34, 15)} fill="#FF9F6B" {...ol} />,
  'acc-crown': () => (<><path d={MINI_CROWN} fill="#F7C948" {...ol} /><circle cx="50" cy="56" r="6" fill="#ff6fae" {...olThin} /></>),
  'acc-pearl-tiara': () => (<>{Array.from({ length: 7 }, (_, i) => { const a = ((200 + i * 23) * Math.PI) / 180; return <circle key={i} cx={50 + 34 * Math.cos(a)} cy={78 + 34 * Math.sin(a)} r={i === 3 ? 9 : 7} fill="#fff" {...olThin} />; })}</>),
};
for (const o of CATEGORIES.hairColor.options) ART[`dye-${o.id}`] = () => <Dye color={o.value} />;
for (const [k, c] of Object.entries(BATTER)) ART[k] = () => <Bowl batter={c} />;
Object.assign(ART, WEAR_ART, {
  ice: () => (<>{[[30, 56, -8], [56, 46, 10], [48, 70, -4], [70, 66, 6]].map(([x, y, r], i) => <g key={i} transform={`rotate(${r} ${x} ${y})`}><rect x={x - 13} y={y - 13} width="26" height="26" rx="6" fill="#e8f8ff" stroke={OUT} strokeWidth="2.4" /><path d={`M${x - 7} ${y - 6} l6 -3`} stroke="#fff" strokeWidth="3" strokeLinecap="round" /><rect x={x - 9} y={y - 9} width="18" height="18" rx="4" fill="#bfe8f5" opacity=".5" /></g>)}</>),
  cheese: () => (<><path d="M14 74 L86 74 L86 52 L14 40 Z" fill="#ffd84d" {...ol} /><path d="M14 40 L86 52 L60 30 Z" fill="#ffe680" {...ol} />{[[30, 60, 6], [58, 64, 5], [74, 60, 4], [44, 68, 3]].map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} fill="#f2c94c" stroke={OUT} strokeWidth="1.4" />)}</>),
  ham: () => (<><ellipse cx="50" cy="56" rx="38" ry="26" fill="#ff9eae" {...ol} /><ellipse cx="50" cy="56" rx="28" ry="17" fill="#ffc2cc" /><path d="M30 50 C40 44 56 44 66 50" stroke="#fff" strokeWidth="4" fill="none" opacity=".7" strokeLinecap="round" /></>),
  lettuce: () => (<><path d="M50 86 C16 80 8 44 30 30 C34 18 48 14 54 22 C66 12 86 22 82 40 C96 54 82 84 50 86 Z" fill="#7ed957" {...ol} /><path d="M50 84 V36 M50 60 l-16 -12 M50 52 l14 -12 M50 70 l16 -10" stroke="#4fae3a" strokeWidth="3" strokeLinecap="round" /></>),
  tomato: () => (<><circle cx="50" cy="58" r="30" fill="#ff5f5f" {...ol} /><path d="M38 30 L50 36 L62 30 L56 40 L64 44 L50 44 L36 44 L44 40 Z" fill="#5cc98a" {...olThin} /><path d="M34 50 C36 42 42 38 48 37" stroke="#fff" strokeWidth="5" fill="none" strokeLinecap="round" opacity=".6" /></>),
  plate: () => <Plate />,
  'sandwich-cheese': () => <Sandwich layers={['#ffd84d']} />,
  'sandwich-ham': () => <Sandwich layers={['#ff9eae', '#ffd84d']} />,
  'sandwich-egg': () => <Sandwich layers={['#fffaf0', '#ffc22e']} />,
  'sandwich-veggie': () => <Sandwich layers={['#7ed957', '#ff5f5f']} />,
  'grilled-cheese': () => <Sandwich layers={['#ffc22e']} toasted />,
  salad: () => (<Plate>{[[30, 50, '#7ed957'], [50, 44, '#5cc98a'], [70, 50, '#7ed957'], [40, 56, '#4fae3a'], [62, 58, '#7ed957']].map(([x, y, c], i) => <ellipse key={i} cx={x} cy={y} rx="16" ry="10" fill={String(c)} stroke={OUT} strokeWidth="1.6" />)}{[[38, 46], [62, 46], [50, 56]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r="6" fill="#ff5f5f" stroke={OUT} strokeWidth="1.4" />)}<rect x="56" y="38" width="12" height="9" rx="2" fill="#ffd84d" stroke={OUT} strokeWidth="1.2" /></Plate>),
  'snack-plate': () => (<Plate>{[[30, 56, '#ffd84d'], [50, 48, '#ff9eae'], [70, 56, '#7ed957'], [48, 62, '#ff5f5f']].map(([x, y, c], i) => <circle key={i} cx={x} cy={y} r="11" fill={String(c)} stroke={OUT} strokeWidth="1.6" />)}<path d="M40 40 q10 -10 20 0" stroke={OUT} strokeWidth="2" fill="none" /></Plate>),
  'milk-glass': () => (<><path d="M28 18 L72 18 L66 88 L34 88 Z" fill="#e8f7ff" fillOpacity=".8" {...ol} /><path d="M30 30 L70 30 L66 86 L34 86 Z" fill="#fff" /><path d="M36 26 L38 78" stroke="#dff2fb" strokeWidth="5" strokeLinecap="round" /></>),
  flour: () => <Sack label="FLOUR" color="#fff4dc" />,
  sugar: () => (<><path d="M30 28 L70 28 L72 88 C72 92 28 92 28 88 Z" fill="#fff" fillOpacity=".85" {...ol} /><path d="M30 46 L70 46 L72 88 C72 92 28 92 28 88 Z" fill="#fff" /><rect x="26" y="16" width="48" height="14" rx="5" fill="#ff8fc0" {...olThin} />{[40, 52, 60, 46].map((x, i) => <rect key={i} x={x} y={56 + i * 6} width="5" height="5" fill="#e6eef5" />)}<text x="50" y="44" textAnchor="middle" fontSize="11" fontWeight="800" fill={OUT}>SUGAR</text></>),
  chocolate: () => (<><path d="M22 30 L78 30 L74 88 L26 88 Z" fill="#7a4a2a" {...ol} /><rect x="30" y="44" width="40" height="22" rx="5" fill="#fff4dc" {...olThin} /><text x="50" y="59" textAnchor="middle" fontSize="10" fontWeight="800" fill={OUT}>CHOCO</text>{[30, 44, 58, 70].map((x) => <path key={x} d={`M${x} 26 l5 -10 l5 10 z`} fill="#5a3220" />)}</>),
  cake: () => <Cake base="#fbe6b8" frosting="#fff4f8" top={<circle cx="50" cy="26" r="7" fill="#ff4d6d" {...olThin} />} />,
  'cake-choc': () => <Cake base="#8b5a3c" frosting="#5a3220" top={<circle cx="50" cy="26" r="7" fill="#ff4d6d" {...olThin} />} />,
  'cake-straw': () => <Cake base="#ffd0da" frosting="#ff8fab" top={<path d="M44 22 C40 34 60 34 56 22 Z" fill="#ff4d6d" {...olThin} />} />,
  'cake-sprinkles': () => <Cake base="#fbe6b8" frosting="#fff4f8" top={<Sprinkles dy={10} />} />,
  cookies: () => <Cookies />,
  'cookies-choc': () => <Cookies chips />,
  muffins: () => <Muffins dots="#3a4adf" top="#e9c48a" />,
  'muffin-surprise': () => <Muffins dots="#ff6fae" top="#9be87a" />,
  strawberry: () => (<><path d="M50 88 C20 66 22 30 50 34 C78 30 80 66 50 88 Z" fill="#ff5f7a" {...ol} /><path d="M36 30 L50 22 L64 30 L56 34 L50 28 L44 34 Z" fill="#5cc98a" {...olThin} />{[[40, 50], [56, 48], [48, 62], [60, 64], [42, 70]].map(([x, y], i) => <ellipse key={i} cx={x} cy={y} rx="2" ry="3" fill="#ffe680" />)}</>),
  banana: () => (<><path d="M18 30 C24 70 58 86 86 70 C82 64 76 66 70 66 C48 66 34 50 30 26 Z" fill="#ffe066" {...ol} /><path d="M18 30 L22 20" stroke="#7a5a2a" strokeWidth="6" strokeLinecap="round" /></>),
  blueberry: () => (<>{[[38, 58], [62, 58], [50, 40]].map(([x, y], i) => <g key={i}><circle cx={x} cy={y} r="16" fill="#5a6cff" {...ol} /><path d={`M${x - 4} ${y - 10} l4 4 l4 -4`} stroke={OUT} strokeWidth="2" fill="none" /></g>)}</>),
  orange: () => (<><circle cx="50" cy="56" r="30" fill="#ffa53b" {...ol} /><path d="M50 26 C54 16 66 14 70 20 C62 22 56 24 50 26 Z" fill="#5cc98a" {...olThin} /><path d="M34 44 C38 38 44 34 50 34" stroke="#fff" strokeWidth="5" fill="none" strokeLinecap="round" opacity=".6" /></>),
  brush: () => (<><rect x="44" y="50" width="12" height="44" rx="6" fill="#ff8fc0" {...ol} /><ellipse cx="50" cy="34" rx="24" ry="26" fill="#ff8fc0" {...ol} /><ellipse cx="50" cy="34" rx="16" ry="18" fill="#fff" {...olThin} />{[[-8, -8], [0, -10], [8, -8], [-8, 0], [0, 0], [8, 0], [-6, 8], [6, 8]].map(([dx, dy], i) => <circle key={i} cx={50 + dx} cy={34 + dy} r="2" fill={OUT} />)}</>),
});

export function ItemArt({ kind, contents }: { kind: string; contents?: string[] }) {
  const Draw = ART[kind];
  const body = kind === 'bowl' ? <Bowl contents={contents} /> : kind === 'plate' ? <PlateWith contents={contents} /> : kind === 'smoothie' ? <Smoothie contents={contents} /> : Draw ? <Draw /> : <circle cx="50" cy="50" r="30" fill="#fff" {...ol} />;
  return <svg viewBox="0 0 100 100" className="itemSvg" aria-hidden="true">{body}</svg>;
}

export const ITEM_NAMES: Record<string, string> = {
  cup: 'A cup', coffee: 'Coffee', latte: 'Latte', 'latte-sprinkles': 'Sprinkle latte', milk: 'Milk', sprinkles: 'Sprinkles',
  batter: 'Cupcake batter', cupcake: 'Cupcake', 'cupcake-sprinkles': 'Sprinkle cupcake', donut: 'Donut', 'donut-sprinkles': 'Sprinkle donut',
  'ball-red': 'Red ball', 'ball-blue': 'Blue ball', 'ball-yellow': 'Yellow ball',
  egg: 'An egg', 'egg-fried': 'Fried egg', 'pancake-batter': 'Pancake batter', pancakes: 'Pancakes', 'pancakes-butter': 'Pancakes with butter',
  'pancakes-syrup': 'Pancakes with syrup', bread: 'Bread', toast: 'Toast', 'toast-butter': 'Buttery toast', glass: 'A glass', juice: 'Orange juice',
  syrup: 'Syrup', butter: 'Butter', scissors: 'Scissors', comb: 'A comb', 'acc-bow': 'A bow', 'acc-flower': 'A flower', 'acc-starfish': 'A starfish clip',
  'acc-crown': 'A crown', 'acc-pearl-tiara': 'A pearl tiara',
  flour: 'Flour', sugar: 'Sugar', chocolate: 'Chocolate chips', bowl: 'A mixing bowl', smoothie: 'A smoothie',
  'batter-cake': 'Cake batter', 'batter-choc': 'Chocolate cake batter', 'batter-straw': 'Strawberry cake batter', 'batter-muffin': 'Muffin batter',
  'batter-mystery': 'Mystery mix', 'dough-cookie': 'Cookie dough', 'dough-choc': 'Chocolate chip cookie dough',
  cake: 'A cake', 'cake-choc': 'A chocolate cake', 'cake-straw': 'A strawberry cake', 'cake-sprinkles': 'A sprinkle cake', cookies: 'Cookies',
  'cookies-choc': 'Chocolate chip cookies', muffins: 'Blueberry muffins', 'muffin-surprise': 'Surprise muffins',
  strawberry: 'A strawberry', banana: 'A banana', blueberry: 'Blueberries', orange: 'An orange', brush: 'A hair brush',
  'fins-sneakers': 'A bow band', 'fins-sparkle': 'A sparkle cuff', 'fins-boots': 'A pearl anklet', 'fins-flower': 'A flower band', 'hat-sun': 'A sun hat', 'hat-beanie': 'A beanie',
  'hat-cap': 'A cap', 'hat-party': 'A party hat', 'glasses-heart': 'Heart sunglasses', 'glasses-star': 'Star sunglasses', 'glasses-round': 'Cool sunglasses',
  ice: 'Ice', cheese: 'Cheese', ham: 'Ham', lettuce: 'Lettuce', tomato: 'A tomato', plate: 'A plate', 'sandwich-cheese': 'A cheese sandwich', 'sandwich-ham': 'A ham sandwich',
  'sandwich-egg': 'An egg sandwich', 'sandwich-veggie': 'A veggie sandwich', 'grilled-cheese': 'Grilled cheese', salad: 'A salad', 'snack-plate': 'A snack plate', 'milk-glass': 'A glass of milk',
  'necklace-pearls': 'A pearl necklace', 'necklace-shell': 'A shell necklace', 'necklace-heart': 'A heart necklace',
};
for (const o of CATEGORIES.hairColor.options) ITEM_NAMES[`dye-${o.id}`] = `${o.label} hair color`;

/** True if this item kind has a drawing (used by tests). */
export const hasArt = (kind: string) => kind in ART || kind === 'bowl' || kind === 'smoothie' || kind === 'plate';
