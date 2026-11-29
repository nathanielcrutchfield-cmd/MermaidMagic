// The Shell Boutique drawings (1600 × 900).
import { OUT, ol, olThin } from '../../mermaid/style';
import { star } from '../../mermaid/geometry';
import { SceneSvg } from './common';

export const BOUTIQUE_MIRROR = { x: 1010, y: 150, w: 150, h: 260 };

export function BoutiqueBack() {
  return (
    <SceneSvg>
      <defs><pattern id="btqWall" width="100" height="100" patternUnits="userSpaceOnUse"><rect width="50" height="100" fill="#d6fff4" /><rect x="50" width="50" height="100" fill="#c2f7ea" /></pattern></defs>
      <rect width="1600" height="660" fill="url(#btqWall)" />
      <path d="M0 0 C200 60 400 60 600 0 C800 60 1000 60 1200 0 C1400 60 1500 60 1600 0 V30 H0 Z" fill="#ff8fc0" {...ol} />
      {/* shelves with cubbies (left) */}
      <rect x="30" y="120" width="540" height="520" rx="18" fill="#ffe1f0" {...ol} />
      {[263, 443, 623].map((y) => <rect key={y} x="30" y={y} width="540" height="18" rx="6" fill="#ff8fc0" {...ol} />)}
      <text x="300" y="104" textAnchor="middle" fontSize="34" fontWeight="800" fill="#ff6fae" stroke={OUT} strokeWidth="1.5">TRY ME ON!</text>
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
      {['#ff8fc0', '#7fd3ee', '#ffd84d', '#b48cff', '#9be87a'].map((c, i) => (
        <g key={c}>
          <path d={`M${1260 + i * 70} 200 l0 14`} stroke={OUT} strokeWidth="3" />
          <path d={`M${1236 + i * 70} 214 L${1284 + i * 70} 214 L${1292 + i * 70} 300 L${1228 + i * 70} 300 Z`} fill={c} {...olThin} />
        </g>
      ))}
      {/* speaker */}
      <rect x="1450" y="130" width="110" height="150" rx="18" fill="#3b2a5a" {...ol} />
      <circle cx="1505" cy="180" r="22" fill="#ff8fc0" {...olThin} /><circle cx="1505" cy="245" r="14" fill="#7fd3ee" {...olThin} />
      {/* floor */}
      <rect y="660" width="1600" height="240" fill="#fff6d6" />
      {Array.from({ length: 10 }, (_, i) => <path key={i} d={`M${i * 180 - 60} 900 L${i * 180 + 60} 660`} stroke="#f2e0a8" strokeWidth="6" />)}
      <ellipse cx="860" cy="790" rx="260" ry="50" fill="#ffb3d1" {...ol} />
      <ellipse cx="860" cy="790" rx="200" ry="34" fill="#ffd0e4" />
      <path d="M0 660 H1600" stroke={OUT} strokeWidth="3" />
    </SceneSvg>
  );
}
