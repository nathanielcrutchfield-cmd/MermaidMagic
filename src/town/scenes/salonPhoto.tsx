// Seashell Salon props on Nate's painted room (public/scenes/salon.webp).
import { OUT, ol, olThin } from '../../mermaid/style';
import { SceneSvg } from './common';

export const SALON_MIRROR = { x: 702, y: 152, w: 196, h: 296 };

export function SalonPhotoBack() {
  const shellRibs = Array.from({ length: 9 }, (_, i) => -64 + i * 16);
  return (
    <SceneSvg>
      {/* fluffy rug */}
      <ellipse cx="800" cy="842" rx="230" ry="40" fill="#ffd3ea" {...ol} />
      <ellipse cx="800" cy="842" rx="180" ry="27" fill="none" stroke="#fff" strokeWidth="5" strokeDasharray="10 8" />
      {/* big shell mirror with bulbs */}
      <path d="M640 500 C624 230 690 110 800 110 C910 110 976 230 960 500 Z" fill="#ffc8e2" {...ol} />
      {shellRibs.map((d) => <path key={d} d={`M800 492 L${800 + d * 2.2} ${118 + Math.abs(d) * 0.9}`} stroke={OUT} strokeOpacity=".16" strokeWidth="4" />)}
      <ellipse cx="800" cy="300" rx="100" ry="150" fill="#eefaff" {...ol} />
      <path d="M736 210 C746 180 766 164 788 158" fill="none" stroke="#fff" strokeWidth="9" strokeLinecap="round" />
      {Array.from({ length: 11 }, (_, i) => { const a = Math.PI * (1.08 + i * 0.084); return <circle key={i} className="bulb" style={{ animationDelay: `${i * 0.2}s` }} cx={800 + 150 * Math.cos(a)} cy={330 + 210 * Math.sin(a)} r="10" fill="#fff6c2" {...olThin} />; })}
      <path d="M760 500 C760 476 840 476 840 500 Z" fill="#a8e4f0" {...ol} />
      {/* salon chair */}
      <path d="M700 700 C690 590 910 590 900 700 Z" fill="#ffb3d6" {...ol} />
      <rect x="680" y="690" width="240" height="44" rx="20" fill="#ff9ccb" {...ol} />
      <rect x="786" y="734" width="28" height="80" fill="#e9eef5" {...ol} />
      <ellipse cx="800" cy="818" rx="90" ry="18" fill="#e9eef5" {...ol} />
      {/* wash basin with bubbles and towels */}
      <path d="M56 650 C56 730 286 730 286 650 Z" fill="#fff" {...ol} />
      <rect x="46" y="640" width="250" height="20" rx="10" fill="#a8e4f0" {...ol} />
      <path d="M170 650 V610 C170 594 200 594 200 610" fill="none" stroke="#e9eef5" strokeWidth="10" strokeLinecap="round" />
      <path d="M130 720 L120 800 M210 720 L220 800" stroke={OUT} strokeWidth="9" strokeLinecap="round" />
      {[96, 136, 180, 226, 260].map((x, i) => <circle key={x} cx={x} cy={636 - (i % 2) * 10} r={11 + (i % 2) * 5} fill="#fff" fillOpacity=".85" {...olThin} />)}
      {['#ff9ccb', '#a8e4f0', '#fff'].map((c, i) => <rect key={c} x="236" y={760 - i * 18} width="72" height="18" rx="8" fill={c} {...olThin} />)}
      {/* dryer hood chair */}
      <path d="M1420 800 L1420 650 C1420 620 1580 620 1580 650 L1580 800 Z" fill="#a8e4f0" {...ol} />
      <path d="M1440 480 C1440 410 1580 410 1580 480 L1580 550 L1440 550 Z" fill="#ffe27a" {...ol} />
      <path d="M1510 550 V620" stroke="#e9eef5" strokeWidth="12" /><path d="M1510 550 V620" stroke={OUT} strokeWidth="2" />
      <path d="M1460 470 C1470 440 1500 430 1520 430" fill="none" stroke="#fff" strokeWidth="7" strokeLinecap="round" opacity=".8" />
    </SceneSvg>
  );
}
