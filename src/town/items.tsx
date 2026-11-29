// Drawings of things you can pick up. Each is drawn in a 100×100 box, centred.
import { OUT, ol, olThin } from '../mermaid/style';
import { CATEGORIES } from '../content/cosmetics';
import { star } from '../mermaid/geometry';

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
  batter: () => (
    <>
      <path d="M26 58 C26 40 74 40 74 58 Z" fill="#f7e2b5" {...ol} />
      <Liner />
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

export function ItemArt({ kind }: { kind: string }) {
  const Draw = ART[kind];
  return <svg viewBox="0 0 100 100" className="itemSvg" aria-hidden="true">{Draw ? <Draw /> : <circle cx="50" cy="50" r="30" fill="#fff" {...ol} />}</svg>;
}

export const ITEM_NAMES: Record<string, string> = {
  cup: 'A cup', coffee: 'Coffee', latte: 'Latte', 'latte-sprinkles': 'Sprinkle latte', milk: 'Milk', sprinkles: 'Sprinkles',
  batter: 'Cupcake batter', cupcake: 'Cupcake', 'cupcake-sprinkles': 'Sprinkle cupcake', donut: 'Donut', 'donut-sprinkles': 'Sprinkle donut',
  'ball-red': 'Red ball', 'ball-blue': 'Blue ball', 'ball-yellow': 'Yellow ball',
  egg: 'An egg', 'egg-fried': 'Fried egg', 'pancake-batter': 'Pancake batter', pancakes: 'Pancakes', 'pancakes-butter': 'Pancakes with butter',
  'pancakes-syrup': 'Pancakes with syrup', bread: 'Bread', toast: 'Toast', 'toast-butter': 'Buttery toast', glass: 'A glass', juice: 'Orange juice',
  syrup: 'Syrup', butter: 'Butter', scissors: 'Scissors', comb: 'A comb', 'acc-bow': 'A bow', 'acc-flower': 'A flower', 'acc-starfish': 'A starfish clip',
  'acc-crown': 'A crown', 'acc-pearl-tiara': 'A pearl tiara',
};
for (const o of CATEGORIES.hairColor.options) ITEM_NAMES[`dye-${o.id}`] = `${o.label} hair color`;
