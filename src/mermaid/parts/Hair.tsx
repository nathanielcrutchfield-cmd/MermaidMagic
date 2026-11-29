// Hair is drawn in two layers: behind the head and in front (bangs).
// Style index: 0 Long, 1 Curly, 2 Pigtails, 3 Bob, 4 Bun, 5 Mega Waves.

const CURLS: [number, number][] = [[70, 60], [130, 60], [64, 86], [136, 86], [66, 112], [134, 112], [72, 136], [128, 136], [100, 38], [78, 42], [122, 42]];
const FRONT_CURLS: [number, number][] = [[82, 40], [100, 34], [118, 40], [72, 52], [128, 52]];
const BANGS = 'M70 62 C72 34 128 34 130 62 C120 50 110 56 100 44 C92 56 80 50 70 62 Z';
const BOB_FRONT = 'M68 64 C66 32 134 32 132 64 C120 56 80 56 68 64 Z';

export function HairBack({ style, fill }: { style: number; fill: string }) {
  switch (style) {
    case 1:
      return <>{CURLS.map(([x, y], i) => <circle key={i} cx={x} cy={y} r="15" fill={fill} />)}</>;
    case 2:
      return (
        <>
          <circle cx="100" cy="62" r="35" fill={fill} />
          <ellipse cx="56" cy="108" rx="14" ry="34" fill={fill} />
          <ellipse cx="144" cy="108" rx="14" ry="34" fill={fill} />
          <circle cx="62" cy="76" r="5" fill="#ff6fae" />
          <circle cx="138" cy="76" r="5" fill="#ff6fae" />
        </>
      );
    case 3:
      return <path d="M64 70 C58 28 142 28 136 70 L140 108 C122 118 78 118 60 108 Z" fill={fill} />;
    case 4:
      return (
        <>
          <circle cx="100" cy="62" r="35" fill={fill} />
          <circle cx="100" cy="24" r="17" fill={fill} />
        </>
      );
    case 5:
      return <path d="M62 64 C52 24 148 24 138 64 C160 96 140 128 158 160 C140 188 162 204 144 220 C120 212 80 212 56 220 C38 204 60 188 42 160 C60 128 40 96 62 64 Z" fill={fill} />;
    default:
      return <path d="M66 64 C60 26 140 26 134 64 C142 104 146 150 134 178 C120 170 80 170 66 178 C54 150 58 104 66 64 Z" fill={fill} />;
  }
}

export function HairFront({ style, fill, sheen }: { style: number; fill: string; sheen?: string }) {
  if (style === 1) return <>{FRONT_CURLS.map(([x, y], i) => <circle key={i} cx={x} cy={y} r="12" fill={fill} />)}</>;
  const d = style === 3 ? BOB_FRONT : BANGS;
  return (
    <>
      <path d={d} fill={fill} />
      {sheen && <path d={d} fill={sheen} />}
    </>
  );
}
