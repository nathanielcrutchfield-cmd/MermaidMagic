// The Shell Boutique drawings (1600 × 900).
import { OUT, ol, olThin } from '../../mermaid/style';
import { star } from '../../mermaid/geometry';
import { SceneSvg } from './common';
import { Frame, Shadow, StringLights } from './decor';

export const BOUTIQUE_MIRROR = { x: 1010, y: 150, w: 150, h: 260 };

export function BoutiqueBack() {
  return (
    <SceneSvg>
      <defs><pattern id="btqWall" width="100" height="100" patternUnits="userSpaceOnUse"><rect width="50" height="100" fill="#d6fff4" /><rect x="50" width="50" height="100" fill="#c2f7ea" /></pattern></defs>
      <rect width="1600" height="660" fill="url(#btqWall)" />
      <path d="M0 0 C200 60 400 60 600 0 C800 60 1000 60 1200 0 C1400 60 1500 60 1600 0 V30 H0 Z" fill="#ff8fc0" {...ol} />
      <StringLights x1={600} x2={1200} y={30} sag={20} />
      {/* chandelier */}
      <g className="lamp" style={{ transformOrigin: '800px 0px' }}>
        <path d="M800 0 V50" stroke={OUT} strokeWidth="3" />
        <path d="M740 60 C740 44 860 44 860 60 L840 86 H760 Z" fill="#ffd84d" {...ol} />
        {[750, 775, 800, 825, 850].map((x, i) => <g key={x}><path d={`M${x} 84 V${100 + (i % 2) * 14}`} stroke={OUT} strokeWidth="1.6" /><path d={`M${x} ${104 + (i % 2) * 14} l-6 10 l6 10 l6 -10 z`} fill="#bff0ff" {...olThin} /></g>)}
        <circle className="bulb" cx="800" cy="56" r="9" fill="#fff6a8" {...olThin} />
      </g>
      {/* fashion sketches */}
      {['#ff8fc0', '#c9b2ff', '#ffd84d'].map((c, i) => {
        const x = 625 + i * 120;
        return (
          <Frame key={c} x={x} y={200} w={86} h={110} frame="#fff" bg="#fffaf0">
            <circle cx={x + 43} cy={222} r="9" fill="#ffe3d3" stroke={OUT} strokeWidth="1.4" />
            <path d={`M${x + 33} 236 h20 l8 26 l12 38 h-60 l12 -38 z`} fill={c} stroke={OUT} strokeWidth="1.4" />
          </Frame>
        );
      })}
      {/* wall lamps */}
      {[590, 1205].map((x) => (
        <g key={x}><path d={`M${x} 360 h-14`} stroke={OUT} strokeWidth="5" /><path d={`M${x - 30} 330 h32 l-6 30 h-20 z`} fill="#ffd0e4" {...ol} /><circle className="bulb" cx={x - 14} cy="366" r="7" fill="#fff6a8" {...olThin} /></g>
      ))}
      {/* shelves with cubbies (left) */}
      <rect x="30" y="120" width="540" height="520" rx="18" fill="#ffe1f0" {...ol} />
      {[263, 443, 623].map((y) => <rect key={y} x="30" y={y} width="540" height="18" rx="6" fill="#ff8fc0" {...ol} />)}
      <text x="300" y="104" textAnchor="middle" fontSize="34" fontWeight="800" fill="#ff9ccb" stroke={OUT} strokeWidth="1.5">TRY ME ON!</text>
      {/* shoe display table */}
      <rect x="590" y="443" width="420" height="24" rx="10" fill="#ffd84d" {...ol} />
      <path d="M620 467 V640 M980 467 V640" stroke={OUT} strokeWidth="10" strokeLinecap="round" />
      <rect x="610" y="600" width="380" height="18" rx="8" fill="#ffd84d" {...ol} />
      {/* dressing mirror */}
      <rect x="990" y="130" width="190" height="300" rx="95" fill="#ffd84d" {...ol} />
      <rect x="1010" y="150" width="150" height="260" rx="75" fill="#e8f8ff" {...ol} />
      <path d="M1030 220 C1036 190 1050 176 1066 170" fill="none" stroke="#fff" strokeWidth="8" strokeLinecap="round" />
      <path d={star(1085, 118, 20, 8)} fill="#ff8fc0" {...ol} />
      {/* clothes rail (decor) */}
      <path d="M1220 200 H1600" stroke={OUT} strokeWidth="8" strokeLinecap="round" />
      {['#ff8fc0', '#7fd3ee', '#ffd84d', '#c9b2ff', '#9be87a'].map((c, i) => (
        <g key={c}>
          <path d={`M${1260 + i * 70} 200 l0 14`} stroke={OUT} strokeWidth="3" />
          <path d={`M${1236 + i * 70} 214 L${1284 + i * 70} 214 L${1292 + i * 70} 300 L${1228 + i * 70} 300 Z`} fill={c} {...olThin} />
        </g>
      ))}
      {/* checkout counter */}
      <rect x="1380" y="560" width="210" height="150" rx="16" fill="#ffd0e4" {...ol} />
      <rect x="1370" y="548" width="230" height="22" rx="8" fill="#fff" {...ol} />
      <path d="M1400 600 h170 M1400 640 h170" stroke="#fff" strokeWidth="4" opacity=".8" />
      <rect x="1400" y="500" width="70" height="48" rx="8" fill="#c9b2ff" {...ol} /><rect x="1410" y="508" width="50" height="16" rx="3" fill="#bff0ff" {...olThin} />
      <path d="M1530 548 c-8 -30 -4 -40 0 -50 M1546 548 c4 -26 10 -36 16 -44 M1520 548 c-10 -20 -20 -26 -26 -30" fill="none" stroke="#6ccc96" strokeWidth="4" />
      {[[1530, 494], [1562, 502], [1494, 516]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r="9" fill={['#ff8fc0', '#ffd84d', '#ff9aa6'][i]} {...olThin} />)}
      <rect x="1518" y="530" width="30" height="20" rx="5" fill="#7fd3ee" {...olThin} />
      {/* speaker */}
      <rect x="1450" y="130" width="110" height="150" rx="18" fill="#6d5a96" {...ol} />
      <circle cx="1505" cy="180" r="22" fill="#ff8fc0" {...olThin} /><circle cx="1505" cy="245" r="14" fill="#7fd3ee" {...olThin} />
      {/* floor */}
      <rect y="660" width="1600" height="240" fill="#fff6d6" />
      {Array.from({ length: 10 }, (_, i) => <path key={i} d={`M${i * 180 - 60} 900 L${i * 180 + 60} 660`} stroke="#f2e0a8" strokeWidth="6" />)}
      {[150, 600, 1100].map((x) => <path key={x} d={`M${x} 900 L${x + 150} 660 L${x + 190} 660 L${x + 40} 900 Z`} fill="#fff" opacity=".35" />)}
      <rect y="660" width="1600" height="50" fill="#2a0f3a" opacity=".06" />
      <Shadow x={300} y={646} w={560} h={10} />
      <Shadow x={800} y={646} w={420} h={10} />
      <Shadow x={1485} y={716} w={230} h={10} />
      <ellipse cx="860" cy="790" rx="260" ry="50" fill="#ffb3d1" {...ol} />
      <ellipse cx="860" cy="790" rx="200" ry="34" fill="#ffd0e4" />
      <path d="M0 660 H1600" stroke={OUT} strokeWidth="3" />
      {/* hat boxes and shopping bags */}
      {[[1250, 700, 110, '#ff8fc0'], [1260, 646, 90, '#7fd3ee'], [1270, 600, 70, '#ffd84d']].map(([x, y, w, c], i) => (
        <g key={i}><rect x={Number(x)} y={Number(y)} width={Number(w)} height="54" rx="10" fill={String(c)} {...ol} />{[0, 1, 2].map((j) => <path key={j} d={`M${Number(x) + 14 + j * (Number(w) / 3.4)} ${Number(y) + 4} v46`} stroke="#fff" strokeWidth="6" opacity=".7" />)}<rect x={Number(x) - 4} y={Number(y) - 4} width={Number(w) + 8} height="12" rx="5" fill={String(c)} {...olThin} /></g>
      ))}
      {[[1395, '#ff9ccb'], [1445, '#2fbfa0']].map(([x, c]) => (
        <g key={String(x)}><path d={`M${x} 770 h46 l-4 -60 h-38 z`} fill={String(c)} {...ol} /><path d={`M${Number(x) + 12} 712 c0 -20 22 -20 22 0`} fill="none" stroke={OUT} strokeWidth="3" /></g>
      ))}
    </SceneSvg>
  );
}
