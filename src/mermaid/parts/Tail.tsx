import { star } from '../geometry';
import { MIRROR, OUT, SHADE, SHINE, ol } from '../style';

// Tail style index: 0 Classic, 1 Flowy, 2 Butterfly, 3 Double Fins.
const BODY = 'M78 200 C72 236 84 268 97 292 L103 292 C116 268 128 236 122 200 Z';
const BODY_SHADE = 'M104 204 C120 206 124 236 112 268 C108 278 104 286 103 290 C110 266 116 238 104 204 Z';
// Two round, glossy lobes (the chibi "bubble" fin).
const FIN = 'M100 286 C80 278 50 286 48 306 C46 324 70 328 86 316 C94 310 98 302 100 296 C102 302 106 310 114 316 C130 328 154 324 152 306 C150 286 120 278 100 286 Z';
const FIN_GLOSS = <><path d="M54 308 C56 322 74 324 86 314 M146 308 C144 322 126 324 114 314" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" opacity=".55" /><path d="M60 296 C66 290 76 288 84 290" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" opacity=".7" /><path d="M116 290 C124 288 134 290 140 296" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" opacity=".7" /></>;
const FLOWY = 'M100 284 C78 290 50 306 34 330 C52 322 68 324 82 316 C88 326 96 326 100 314 C104 326 112 326 118 316 C132 324 148 322 166 330 C150 306 122 290 100 284 Z';

function Fin({ style, fill }: { style: number; fill: string }) {
  const ribs = <path d="M100 296 L84 314 M100 296 L100 312 M100 296 L116 314" fill="none" stroke={OUT} strokeOpacity=".3" strokeWidth="1.8" strokeLinecap="round" />;
  switch (style) {
    case 1:
      return <><path d={FLOWY} fill={fill} {...ol} />{ribs}</>;
    case 2:
      return (
        <>
          <path d="M100 290 C84 270 48 274 44 300 C42 322 76 326 100 300 Z" fill={fill} {...ol} />
          <path d="M100 290 C116 270 152 274 156 300 C158 322 124 326 100 300 Z" fill={fill} {...ol} />
          <path d="M58 296 C66 286 80 286 90 292 M142 296 C134 286 120 286 110 292" {...SHINE} strokeWidth="3" />
        </>
      );
    default:
      return <><path d={FIN} fill={fill} {...ol} />{FIN_GLOSS}</>;
  }
}

/** Little side fins at the hips (Double Fins style). */
function HipFin({ fill }: { fill: string }) {
  return <path d="M80 222 C62 214 48 226 46 244 C58 238 70 238 80 236 Z" fill={fill} {...ol} />;
}

export function Tail({ style, fill, uid, shimmer }: { style: number; fill: string; uid: string; shimmer: boolean }) {
  return (
    <>
      {style === 3 && <><HipFin fill={fill} /><g transform={MIRROR}><HipFin fill={fill} /></g></>}
      <Fin style={style} fill={fill} />
      <path d={BODY} fill={fill} {...ol} />
      <path d={BODY} fill={`url(#sc${uid})`} />
      <path d={BODY_SHADE} {...SHADE} />
      {shimmer && <path d={BODY} fill={`url(#sh${uid})`} />}
      <path d="M86 216 C84 236 88 256 94 272" {...SHINE} strokeWidth="3.5" />
      {/* glitter: tiny sparkles scattered over the scales */}
      {GLITTER.map(([x, y, r], i) => <circle key={i} className="glint" style={{ animationDelay: `${i * 0.35}s` }} cx={x} cy={y} r={r} fill="#fff" />)}
      <path d={star(108, 232, 3.4, 1.2)} fill="#fff" opacity=".9" />
      <path d={star(92, 258, 2.6, 1)} fill="#fff" opacity=".8" />
    </>
  );
}

const GLITTER: [number, number, number][] = [[90, 214, 1.4], [112, 220, 1.1], [98, 238, 1.3], [116, 248, 1], [88, 236, 0.9], [106, 266, 1.2], [96, 280, 1], [110, 204, 1]];

/** White sash covering the join between body and tail (drawn above the torso). */
export const Sash = () => (
  <path d="M77 198 Q88 192 100 198 Q112 192 123 198 L123 207 Q112 201 100 207 Q88 201 77 207 Z" fill="#fff" {...ol} strokeWidth={2.4} />
);
