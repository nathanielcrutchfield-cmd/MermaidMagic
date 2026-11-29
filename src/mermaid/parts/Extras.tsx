import { star } from '../geometry';

const CROWN = 'M84 40 L88 24 L94 34 L100 20 L106 34 L112 24 L116 40 Z';

// Accessory index: 0 None, 1 Starfish, 2 Flower, 3 Bow, 4 Crown, 5 Pearl Tiara.
export function Accessory({ index, twin }: { index: number; twin: boolean }) {
  if (twin) {
    return (
      <>
        <path d={CROWN} fill="#3b2a5a" />
        <circle cx="100" cy="33" r="3" fill="#e0245e" />
      </>
    );
  }
  switch (index) {
    case 1:
      return <path d={star(124, 42, 10, 4.5)} fill="#FF9F6B" />;
    case 2:
      return (
        <>
          {[0, 72, 144, 216, 288].map((a) => (
            <circle key={a} cx={(124 + 6 * Math.cos((a * Math.PI) / 180)).toFixed(1)} cy={(44 + 6 * Math.sin((a * Math.PI) / 180)).toFixed(1)} r="5" fill="#ffb3d1" />
          ))}
          <circle cx="124" cy="44" r="3.5" fill="#ffd84d" />
        </>
      );
    case 3:
      return (
        <>
          <path d="M124 44 L111 35 L111 53 Z M124 44 L137 35 L137 53 Z" fill="#ff6fae" />
          <circle cx="124" cy="44" r="4" fill="#ff8fc0" />
        </>
      );
    case 4:
      return (
        <>
          <path d={CROWN} fill="#F7C948" />
          <circle cx="100" cy="33" r="3" fill="#ff6fae" />
          <circle cx="89" cy="36" r="2" fill="#7fd3ee" />
          <circle cx="111" cy="36" r="2" fill="#7fd3ee" />
        </>
      );
    case 5:
      return (
        <>
          {Array.from({ length: 7 }, (_, i) => {
            const a = ((205 + i * 21.7) * Math.PI) / 180;
            return <circle key={i} cx={(100 + 34 * Math.cos(a)).toFixed(1)} cy={(68 + 34 * Math.sin(a)).toFixed(1)} r="3.6" fill="#fff" stroke="#e6dff0" />;
          })}
        </>
      );
    default:
      return null;
  }
}

export function Pet({ emoji }: { emoji: string }) {
  if (!emoji) return null;
  return (
    <g className="petb">
      <text x="146" y="268" fontSize="40">{emoji}</text>
    </g>
  );
}

const TWINKLES: [number, number][] = [[40, 90], [160, 70], [30, 200], [170, 180], [60, 300], [150, 306], [100, 8], [22, 140]];
const SUPER_COLORS = ['#fff', '#ffd84d', '#ff9fd0'];

/** Glitter tier: white twinkles. Super Glitter: more twinkles, in colours. */
export function Twinkles({ tier }: { tier: number }) {
  if (tier < 2) return null;
  const pts = TWINKLES.slice(0, tier >= 3 ? 8 : 5);
  return (
    <>
      {pts.map(([x, y], i) => (
        <path key={i} className="tw" d={star(x, y, 7, 2.4)} fill={tier >= 3 ? SUPER_COLORS[i % 3] : '#fff'} style={{ animationDelay: `${i * 0.27}s` }} />
      ))}
    </>
  );
}

const WISPS: [number, number][] = [[40, 120], [160, 110], [50, 230], [150, 240], [100, 300]];

/** The twin's shadow wisps. */
export function Wisps() {
  return (
    <>
      {WISPS.map(([x, y], i) => (
        <circle key={i} className="wisp" cx={x} cy={y} r={10 + i * 2} fill="#4b2a7a" style={{ animationDelay: `${i * 0.5}s` }} />
      ))}
    </>
  );
}

export const Zzz = () => <text x="132" y="34" fontSize="20" fill="#fff" fontWeight="800">Z z z</text>;
