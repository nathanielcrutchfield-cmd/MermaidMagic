// Drawings of things you can pick up. Each is drawn in a 100×100 box, centred.
import { OUT, ol, olThin } from '../mermaid/style';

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
};

export function ItemArt({ kind }: { kind: string }) {
  const Draw = ART[kind];
  return <svg viewBox="0 0 100 100" className="itemSvg" aria-hidden="true">{Draw ? <Draw /> : <circle cx="50" cy="50" r="30" fill="#fff" {...ol} />}</svg>;
}

export const ITEM_NAMES: Record<string, string> = {
  cup: 'A cup', coffee: 'Coffee', latte: 'Latte', 'latte-sprinkles': 'Sprinkle latte', milk: 'Milk', sprinkles: 'Sprinkles',
  batter: 'Cupcake batter', cupcake: 'Cupcake', 'cupcake-sprinkles': 'Sprinkle cupcake', donut: 'Donut', 'donut-sprinkles': 'Sprinkle donut',
  'ball-red': 'Red ball', 'ball-blue': 'Blue ball', 'ball-yellow': 'Yellow ball',
};
