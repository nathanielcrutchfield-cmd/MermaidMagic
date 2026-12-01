import { SHINE, ol } from '../style';

// Hair is two layers: behind the head and in front (bangs).
// Style index: 0 Long, 1 Curly, 2 Pigtails, 3 Bob, 4 Space Buns, 5 Mega Waves, 6 Ponytail, 7 Braids.

const CAP = 'M34 104 C26 52 64 24 100 24 C136 24 174 52 166 104 Z';
const LONG = 'M36 98 C22 44 68 20 100 20 C132 20 178 44 164 98 C178 140 182 190 172 226 C166 244 148 246 138 236 C128 250 110 250 100 240 C90 250 72 250 62 236 C52 246 34 244 28 226 C18 190 22 140 36 98 Z';
const WAVES = 'M36 96 C22 40 68 18 100 18 C132 18 178 40 164 96 C186 128 158 156 180 186 C168 210 188 232 166 252 C150 262 136 248 120 258 C108 266 92 266 80 258 C64 248 50 262 34 252 C12 232 32 210 20 186 C42 156 14 128 36 96 Z';
const BOB = 'M36 104 C26 50 64 26 100 26 C136 26 174 50 164 104 C168 124 170 142 164 160 C150 168 132 162 124 156 L76 156 C68 162 50 168 36 160 C30 142 32 124 36 104 Z';
// Soft scalloped fringe.
const BANGS = 'M40 104 C34 56 64 32 100 32 C136 32 166 56 160 104 C156 92 148 84 138 82 C132 92 118 94 112 84 C106 94 94 94 88 84 C82 94 68 92 62 82 C52 84 44 92 40 104 Z';
const BOB_BANGS = 'M40 100 C36 54 66 32 100 32 C134 32 164 54 160 100 C152 86 142 80 128 80 L72 80 C58 80 48 86 40 100 Z';
const SIDE_LOCK = 'M42 90 C28 130 32 180 46 210 C58 218 68 204 66 178 C64 142 60 112 54 88 Z';

const CURLS: [number, number, number][] = [[46, 84, 22], [154, 84, 22], [40, 120, 22], [160, 120, 22], [44, 156, 21], [156, 156, 21], [54, 188, 19], [146, 188, 19], [74, 34, 24], [126, 34, 24], [100, 26, 24], [58, 52, 22], [142, 52, 22]];
const FRONT_CURLS: [number, number, number][] = [[52, 84, 13], [148, 84, 13], [62, 64, 15], [138, 64, 15], [80, 50, 16], [120, 50, 16], [100, 46, 16]];

/** Big glossy highlight on the hair (the shiny "candy" look). */
function Shine({ big = false }) {
  return (
    <>
      <path d={big ? 'M56 74 C58 52 74 40 94 37 C80 46 70 58 66 74 Z' : 'M58 72 C60 52 76 41 94 38 C82 47 72 58 68 72 Z'} fill="#fff" opacity=".6" />
      <circle cx="104" cy="40" r="3.4" fill="#fff" opacity=".7" />
      <path d="M120 42 C128 44 136 50 140 56" fill="none" stroke="#fff" strokeOpacity=".5" strokeWidth="4" strokeLinecap="round" />
    </>
  );
}

export function HairBack({ style, fill }: { style: number; fill: string }) {
  switch (style) {
    case 1:
      return <>{CURLS.map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} fill={fill} {...ol} />)}</>;
    case 2:
      return (
        <>
          {[[-1, 34], [1, 166]].map(([s, x]) => (
            <g key={x}>
              <path d={`M${x} 118 C${x + s * 28} 132 ${x + s * 26} 186 ${x + s * 6} 206 C${x - s * 10} 196 ${x - s * 12} 150 ${x} 118 Z`} fill={fill} {...ol} />
              <path d={`M${x + s * 8} 140 C${x + s * 16} 158 ${x + s * 14} 176 ${x + s * 6} 190`} {...SHINE} strokeWidth="3.5" />
            </g>
          ))}
          <path d={CAP} fill={fill} {...ol} />
          <circle cx="40" cy="116" r="7" fill="#ff6fae" {...ol} />
          <circle cx="160" cy="116" r="7" fill="#ff6fae" {...ol} />
        </>
      );
    case 3:
      return <path d={BOB} fill={fill} {...ol} />;
    case 4:
      return (
        <>
          {[52, 148].map((x) => (
            <g key={x}>
              <circle cx={x} cy="36" r="27" fill={fill} {...ol} />
              <path d={`M${x - 14} 26 C${x - 8} 16 ${x + 4} 14 ${x + 12} 20`} {...SHINE} strokeWidth="4" />
            </g>
          ))}
          <path d={CAP} fill={fill} {...ol} />
        </>
      );
    case 6:
      return (
        <>
          <path d="M120 40 C170 30 186 90 176 150 C170 190 150 210 146 222 C134 200 150 170 150 140 C150 100 138 70 116 60 Z" fill={fill} {...ol} />
          <path d="M160 80 C168 110 166 150 154 184" {...SHINE} strokeWidth="4" />
          <path d={CAP} fill={fill} {...ol} />
          <circle cx="124" cy="44" r="9" fill="#ff6fae" {...ol} />
        </>
      );
    case 7:
    case 8:
      return <path d={CAP} fill={fill} {...ol} />;
    case 5:
      return (
        <>
          <path d={WAVES} fill={fill} {...ol} />
          <path d="M28 190 C36 206 32 222 40 236 M172 190 C164 206 168 222 160 236" {...SHINE} strokeWidth="4" />
        </>
      );
    default:
      return (
        <>
          <path d={LONG} fill={fill} {...ol} />
          <path d="M32 150 C32 180 36 204 42 222 M168 150 C168 180 164 204 158 222" {...SHINE} strokeWidth="5" />
        </>
      );
  }
}

export function HairFront({ style, fill, sheen }: { style: number; fill: string; sheen?: string }) {
  if (style === 1) {
    return (
      <>
        {FRONT_CURLS.map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} fill={fill} {...ol} />)}
        <path d="M74 44 C80 40 88 39 94 40" {...SHINE} strokeWidth="4" />
      </>
    );
  }
  if (style === 8) {
    // Short hair (family only): a tidy crop with a swoopy fringe.
    const crop = 'M38 100 C30 50 64 28 100 28 C138 28 170 50 162 100 C156 80 148 70 140 66 C124 70 96 62 86 50 C76 62 56 70 46 74 C42 82 40 90 38 100 Z';
    return (
      <>
        <path d={crop} fill={fill} {...ol} />
        <path d="M70 46 C80 38 94 34 106 34" fill="none" stroke="#fff" strokeOpacity=".55" strokeWidth="5" strokeLinecap="round" />
      </>
    );
  }
  const d = style === 3 ? BOB_BANGS : BANGS;
  const locks = style === 0 || style === 5;
  const braids = style === 7;
  return (
    <>
      {locks && (
        <>
          <path d={SIDE_LOCK} fill={fill} {...ol} />
          <path d={SIDE_LOCK} fill={fill} {...ol} transform="translate(200 0) scale(-1 1)" />
        </>
      )}
      {braids && [44, 156].map((x) => (
        <g key={x}>
          {[118, 140, 162, 184, 206].map((y, i) => <ellipse key={y} cx={x + (i % 2 ? 2 : -2)} cy={y} rx={13 - i} ry="13" fill={fill} {...ol} />)}
          <circle cx={x} cy="222" r="6" fill="#ff6fae" {...ol} />
        </g>
      ))}
      <path d={d} fill={fill} {...ol} />
      {sheen && <path d={d} fill={sheen} />}
      <Shine big={style === 3} />
    </>
  );
}
