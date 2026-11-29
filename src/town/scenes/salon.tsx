// The Seashell Salon drawings (1600 × 900).
import { OUT, ol, olThin } from '../../mermaid/style';
import { star } from '../../mermaid/geometry';
import { SceneSvg } from './common';

export const MIRROR = { x: 598, y: 112, w: 224, h: 330 };

export function SalonBack() {
  const shells = Array.from({ length: 11 }, (_, i) => 540 + i * 31);
  return (
    <SceneSvg>
      <defs>
        <pattern id="salonWall" width="120" height="120" patternUnits="userSpaceOnUse"><path d={star(30, 30, 8, 3.4)} fill="#fff" opacity=".6" /><path d={star(90, 90, 6, 2.6)} fill="#fff" opacity=".45" /></pattern>
        <linearGradient id="glass" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#e8f8ff" /><stop offset="1" stopColor="#b9e4f5" /></linearGradient>
      </defs>
      <rect width="1600" height="660" fill="#f1e4ff" />
      <rect width="1600" height="660" fill="url(#salonWall)" />
      <rect y="600" width="1600" height="60" fill="#e4d0ff" />
      <path d="M0 600 H1600" stroke={OUT} strokeWidth="3" />
      {/* floor */}
      <rect y="660" width="1600" height="240" fill="#fff0f7" />
      {Array.from({ length: 4 }, (_, r) => Array.from({ length: 20 }, (_, c) => ((r + c) % 2 ? <rect key={`${r}-${c}`} x={c * 80} y={660 + r * 60} width="80" height="60" fill="#ffd6ea" /> : null)))}
      <path d="M0 660 H1600" stroke={OUT} strokeWidth="3" />
      {/* big shell mirror */}
      <path d={`M520 470 C500 200 540 40 710 40 C880 40 920 200 900 470 Z`} fill="#ffb3d1" {...ol} />
      {shells.map((x, i) => <path key={i} d={`M710 470 L${x - 10} ${i % 2 ? 60 : 54}`} stroke={OUT} strokeOpacity=".2" strokeWidth="4" />)}
      <ellipse cx="710" cy="277" rx="112" ry="165" fill="url(#glass)" {...ol} />
      <path d="M640 170 C650 140 670 124 690 118 M630 220 L640 196" fill="none" stroke="#fff" strokeWidth="8" strokeLinecap="round" />
      <path d={star(710, 30, 24, 10)} fill="#ffd84d" {...ol} />
      {/* salon chair */}
      <path d="M612 660 C600 540 820 540 808 660 Z" fill="#ff8fc0" {...ol} />
      <rect x="590" y="650" width="240" height="44" rx="20" fill="#ff6fae" {...ol} />
      <rect x="696" y="694" width="28" height="100" fill="#cfd8e3" {...ol} />
      <ellipse cx="710" cy="806" rx="90" ry="20" fill="#cfd8e3" {...ol} />
      {/* accessory shelf (left) */}
      <rect x="55" y="253" width="455" height="18" rx="6" fill="#ffc46b" {...ol} />
      <path d="M90 271 l20 30 M475 271 l-20 30" stroke={OUT} strokeWidth="6" strokeLinecap="round" />
      {/* tool table */}
      <rect x="320" y="606" width="210" height="20" rx="8" fill="#b48cff" {...ol} />
      <path d="M340 626 V790 M510 626 V790" stroke={OUT} strokeWidth="9" strokeLinecap="round" />
      {/* wash basin */}
      <path d="M80 640 C80 720 290 720 290 640 Z" fill="#fff" {...ol} />
      <rect x="70" y="630" width="230" height="20" rx="10" fill="#7fd3ee" {...ol} />
      <path d="M185 640 V600 C185 584 215 584 215 600" fill="none" stroke="#cfd8e3" strokeWidth="10" strokeLinecap="round" />
      <path d="M150 710 L140 790 M220 710 L230 790" stroke={OUT} strokeWidth="9" strokeLinecap="round" />
      {[120, 160, 205, 250].map((x, i) => <circle key={x} cx={x} cy={628 - (i % 2) * 12} r={12 + (i % 2) * 5} fill="#fff" fillOpacity=".85" {...olThin} />)}
      {/* bottle shelves (right) */}
      <rect x="925" y="253" width="560" height="18" rx="6" fill="#ffc46b" {...ol} />
      <rect x="925" y="413" width="450" height="18" rx="6" fill="#ffc46b" {...ol} />
      {/* dryer hood chair */}
      <path d="M1420 800 L1420 640 C1420 610 1580 610 1580 640 L1580 800 Z" fill="#7fd3ee" {...ol} />
      <path d="M1440 470 C1440 400 1580 400 1580 470 L1580 540 L1440 540 Z" fill="#ffd84d" {...ol} />
      <path d="M1510 540 V610" stroke="#cfd8e3" strokeWidth="12" /><path d="M1510 540 V610" stroke={OUT} strokeWidth="2" />
      <path d="M1460 460 C1470 430 1500 420 1520 420" fill="none" stroke="#fff" strokeWidth="7" strokeLinecap="round" opacity=".7" />
    </SceneSvg>
  );
}
