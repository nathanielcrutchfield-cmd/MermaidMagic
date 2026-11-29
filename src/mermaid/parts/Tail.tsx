// Tail style index: 0 Classic, 1 Flowy, 2 Butterfly, 3 Double Fins.
const BODY = 'M74 150 C70 200 84 240 96 262 L104 262 C116 240 130 200 126 150 Z';
const FIN = 'M100 256 C82 262 64 282 58 302 C78 293 92 290 100 278 C108 290 122 293 142 302 C136 282 118 262 100 256 Z';

function Fin({ style, fill }: { style: number; fill: string }) {
  switch (style) {
    case 1:
      return <path d="M100 254 C72 262 46 292 38 316 C58 300 80 298 92 284 C96 296 104 296 108 284 C120 298 142 300 162 316 C154 292 128 262 100 254 Z" fill={fill} />;
    case 2:
      return (
        <>
          <ellipse cx="78" cy="280" rx="32" ry="15" transform="rotate(-38 78 280)" fill={fill} />
          <ellipse cx="122" cy="280" rx="32" ry="15" transform="rotate(38 122 280)" fill={fill} />
        </>
      );
    case 3:
      return (
        <>
          <path d={FIN} fill={fill} />
          <path d="M76 186 C58 180 48 196 46 212 C58 204 68 204 78 200 Z" fill={fill} />
          <path d="M124 186 C142 180 152 196 154 212 C142 204 132 204 122 200 Z" fill={fill} />
        </>
      );
    default:
      return <path d={FIN} fill={fill} />;
  }
}

export function Tail({ style, fill, uid, shimmer }: { style: number; fill: string; uid: string; shimmer: boolean }) {
  return (
    <>
      <Fin style={style} fill={fill} />
      <path d="M100 262 L80 292 M100 262 L100 284 M100 262 L120 292" stroke="#fff" strokeOpacity=".45" strokeWidth="2" fill="none" strokeLinecap="round" />
      <path d={BODY} fill={fill} />
      <path d={BODY} fill={`url(#sc${uid})`} />
      {shimmer && <path d={BODY} fill={`url(#sh${uid})`} />}
      <path d="M73 152 Q86 146 100 152 Q114 146 127 152 L127 158 Q114 152 100 158 Q86 152 73 158 Z" fill="#fff" opacity=".55" />
    </>
  );
}
