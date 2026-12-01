// Ocean Café machines and props, placed on Nate's painted room (public/scenes/cafe.webp).
import { OUT, ol, olThin } from '../../mermaid/style';
import { SceneSvg } from './common';
import { PhotoCutout } from './photo';

const shadow = (x: number, y: number, w: number) => <ellipse cx={x} cy={y} rx={w / 2} ry="7" fill="#7a4a8a" opacity=".16" />;

export function CafePhotoBack() {
  const C = 565; // counter top
  return (
    <SceneSvg>
      {/* coffee machine on the counter */}
      {shadow(437, C, 180)}
      <rect x="352" y="368" width="170" height="70" rx="26" fill="#a9d8ff" {...ol} />
      <rect x="362" y="432" width="36" height="128" rx="12" fill="#8cc4ff" {...ol} />
      <rect x="476" y="432" width="36" height="128" rx="12" fill="#8cc4ff" {...ol} />
      <rect x="412" y="434" width="50" height="20" rx="7" fill="#e9eef5" {...ol} />
      <path d="M430 454 v10 M444 454 v10" stroke={OUT} strokeWidth="4" strokeLinecap="round" />
      <rect x="356" y="552" width="162" height="13" rx="6" fill="#e9eef5" {...ol} />
      {[388, 420, 452, 484].map((x, i) => <circle key={x} cx={x} cy="400" r="9" fill={['#ff9ccb', '#ffe27a', '#a8f0c8', '#fff'][i]} {...olThin} />)}
      <path d="M368 386 C374 378 384 374 394 373" fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round" opacity=".8" />
      {/* smoothie maker */}
      {shadow(590, C, 96)}
      <rect x="548" y="524" width="84" height="41" rx="13" fill="#ffb3d6" {...ol} />
      <circle cx="590" cy="545" r="8" fill="#fff" {...olThin} />
      <path d="M554 524 L548 404 C548 386 632 386 632 404 L626 524 Z" fill="#eefaff" fillOpacity=".6" {...ol} />
      <rect x="552" y="372" width="76" height="22" rx="9" fill="#ff9ccb" {...ol} />
      <path d="M562 414 L566 506" stroke="#fff" strokeWidth="6" strokeLinecap="round" opacity=".85" />
      {/* little countertop oven */}
      {shadow(1170, C, 186)}
      <rect x="1082" y="392" width="176" height="172" rx="30" fill="#ffc2b5" {...ol} />
      <rect x="1096" y="404" width="148" height="26" rx="10" fill="#ffd9cf" {...olThin} />
      {[1114, 1140, 1166].map((x) => <circle key={x} cx={x} cy="417" r="7" fill="#fff" {...olThin} />)}
      <circle cx="1222" cy="417" r="7" fill="#a8f0c8" {...olThin} />
      <rect x="1100" y="434" width="140" height="108" rx="18" fill="#8a6a86" {...ol} />
      <rect x="1110" y="444" width="120" height="88" rx="12" fill="#a882a4" />
      <path d="M1118 452 L1140 444" stroke="#fff" strokeWidth="5" strokeLinecap="round" opacity=".5" />
      <rect x="1112" y="548" width="116" height="10" rx="5" fill="#fff" {...olThin} />
      {/* egg carton on the left shelf */}
      <rect x="208" y="306" width="104" height="44" rx="9" fill="#f2dfc0" {...ol} />
      {[226, 252, 278, 300].map((x) => <ellipse key={x} cx={x} cy="304" rx="10" ry="13" fill="#fffaf0" {...olThin} />)}
      <path d="M208 314 H312" stroke={OUT} strokeWidth="2" />
      {/* fruit crates on the right top shelf */}
      {[['#ff8fa3', 1280], ['#ffe27a', 1362], ['#8a9cff', 1444], ['#ffbb6b', 1526]].map(([c, x]) => (
        <g key={String(x)}>
          {[[-20, 168], [0, 160], [20, 168], [-10, 150], [10, 150]].map(([dx, y], i) => <circle key={i} cx={Number(x) + dx} cy={y} r="13" fill={String(c)} {...olThin} />)}
          <rect x={Number(x) - 38} y="176" width="76" height="82" rx="10" fill="#e8c19a" {...ol} />
          <path d={`M${Number(x) - 38} 202 H${Number(x) + 38} M${Number(x) - 38} 228 H${Number(x) + 38}`} stroke={OUT} strokeOpacity=".3" strokeWidth="2.4" />
        </g>
      ))}
      {/* right lower shelf: cups, bowls, ice, donut dome */}
      {[0, 1, 2, 3].map((i) => <path key={i} d={`M1258 ${380 - i * 26} L1314 ${380 - i * 26} L1308 ${352 - i * 26} L1264 ${352 - i * 26} Z`} fill="#fff" {...ol} />)}
      {[0, 1, 2].map((i) => <path key={i} d={`M1328 ${370 - i * 20} C1328 ${398 - i * 20} 1416 ${398 - i * 20} 1416 ${370 - i * 20} Z`} fill="#a9e4f5" {...ol} />)}
      <path d="M1428 334 H1486 L1480 380 H1434 Z" fill="#d9f2fb" {...ol} />
      {[1440, 1456, 1472].map((x, i) => <rect key={x} x={x - 7} y={318 + (i % 2) * 4} width="14" height="14" rx="4" fill="#eefaff" stroke={OUT} strokeWidth="1.6" />)}
      <ellipse cx="1533" cy="372" rx="34" ry="8" fill="#ffd9ea" {...ol} />
      <ellipse cx="1533" cy="362" rx="22" ry="10" fill="#ff9ccb" {...olThin} />
      <path d="M1500 370 C1500 300 1566 300 1566 370 Z" fill="#eefaff" fillOpacity=".55" {...ol} />
      <circle cx="1533" cy="304" r="5" fill="#ffe27a" {...olThin} />
      {/* trash */}
      <path d="M212 790 L300 790 L292 895 L220 895 Z" fill="#b5e6c4" {...ol} />
      <rect x="204" y="774" width="104" height="20" rx="8" fill="#94d6a8" {...ol} />
    </SceneSvg>
  );
}

/** The painted counter front, drawn over Ollie so he stands behind it. */
export const CafePhotoFront = () => <PhotoCutout photo="cafe.webp" points="322,552 1278,552 1278,640 1236,640 1236,792 362,792 362,640 322,640" />;
