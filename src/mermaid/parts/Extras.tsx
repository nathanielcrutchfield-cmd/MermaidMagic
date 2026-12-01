import { star } from '../geometry';
import { PetArt } from '../../town/sealife';
import { ol, olThin, SHINE } from '../style';

const CROWN = 'M78 34 L84 10 L93 24 L100 4 L107 24 L116 10 L122 34 Z';

// Accessory index: 0 None, 1 Starfish, 2 Flower, 3 Bow, 4 Crown, 5 Pearl Tiara.
export function Accessory({ index, twin }: { index: number; twin: boolean }) {
  if (twin) {
    return (
      <>
        <path d={CROWN} fill="#3b2a5a" {...ol} />
        <circle cx="100" cy="24" r="4" fill="#e0245e" {...olThin} />
      </>
    );
  }
  switch (index) {
    case 1:
      return <path d={star(140, 50, 14, 6)} fill="#FF9F6B" {...ol} />;
    case 2:
      return (
        <>
          {[0, 72, 144, 216, 288].map((a) => (
            <circle key={a} cx={(140 + 8 * Math.cos(((a - 90) * Math.PI) / 180)).toFixed(1)} cy={(52 + 8 * Math.sin(((a - 90) * Math.PI) / 180)).toFixed(1)} r="7" fill="#ffb3d1" {...olThin} />
          ))}
          <circle cx="140" cy="52" r="5" fill="#ffd84d" {...olThin} />
        </>
      );
    case 3:
      return (
        <>
          <path d="M100 30 C88 14 66 16 68 32 C70 46 90 42 100 30 Z" fill="#ff6fae" {...ol} />
          <path d="M100 30 C112 14 134 16 132 32 C130 46 110 42 100 30 Z" fill="#ff6fae" {...ol} />
          <path d="M76 26 C80 22 86 22 90 25 M110 25 C114 22 120 22 124 26" {...SHINE} strokeWidth="3" />
          <circle cx="100" cy="30" r="6" fill="#ff8fc0" {...ol} />
        </>
      );
    case 4:
      return (
        <>
          <path d={CROWN} fill="#F7C948" {...ol} />
          <circle cx="100" cy="24" r="4" fill="#ff6fae" {...olThin} />
          <circle cx="86" cy="28" r="2.6" fill="#7fd3ee" {...olThin} />
          <circle cx="114" cy="28" r="2.6" fill="#7fd3ee" {...olThin} />
        </>
      );
    case 5:
      return (
        <>
          {Array.from({ length: 7 }, (_, i) => {
            const a = ((212 + i * 19.3) * Math.PI) / 180;
            return <circle key={i} cx={(100 + 62 * Math.cos(a)).toFixed(1)} cy={(96 + 62 * Math.sin(a)).toFixed(1)} r={i === 3 ? 6 : 4.5} fill="#fff" {...olThin} />;
          })}
        </>
      );
    default:
      return null;
  }
}

/** Her pet swims beside her tail, drawn (not emoji). */
export function Pet({ emoji }: { emoji: string }) {
  if (!emoji) return null;
  return (
    <g className="petb">
      <g transform="translate(168 262) scale(0.42)"><PetArt kind={emoji} /></g>
    </g>
  );
}

const TWINKLES: [number, number][] = [[20, 90], [180, 70], [22, 200], [178, 180], [40, 300], [162, 312], [100, 2], [12, 140]];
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

const WISPS: [number, number][] = [[24, 130], [176, 120], [30, 240], [170, 250], [100, 320]];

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

export const Zzz = () => <text x="160" y="10" fontSize="22" fill="#fff" fontWeight="800" stroke="#4a2a45" strokeWidth="1">Z z z</text>;
