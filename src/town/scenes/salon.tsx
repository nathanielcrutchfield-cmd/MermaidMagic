// The Seashell Salon drawings (1600 × 900).
import { OUT, ol, olThin } from '../../mermaid/style';
import { star } from '../../mermaid/geometry';
import { SceneSvg } from './common';
import { BigPlant, Frame, Shadow, StringLights } from './decor';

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
      {Array.from({ length: 11 }, (_, i) => <rect key={i} x={20 + i * 150} y="612" width="120" height="34" rx="8" fill="none" stroke="#fff" strokeOpacity=".7" strokeWidth="3" />)}
      <path d="M0 600 H1600" stroke={OUT} strokeWidth="3" />
      <StringLights x1={20} x2={500} y={20} sag={16} />
      <StringLights x1={930} x2={1580} y={20} sag={18} />
      {/* shell & pearl chandelier */}
      <g className="lamp" style={{ transformOrigin: '1200px 0px' }}>
        <path d="M1200 0 V60" stroke={OUT} strokeWidth="3" />
        <path d="M1150 70 C1150 50 1250 50 1250 70 C1240 96 1160 96 1150 70 Z" fill="#ffd84d" {...ol} />
        {[1150, 1175, 1200, 1225, 1250].map((x, i) => <g key={x}><path d={`M${x} 80 V${110 + (i % 2) * 16}`} stroke={OUT} strokeWidth="1.6" /><circle cx={x} cy={114 + (i % 2) * 16} r="7" fill="#fff" {...olThin} /></g>)}
        <circle className="bulb" cx="1200" cy="64" r="10" fill="#fff6a8" {...olThin} />
      </g>
      {/* hairstyle pictures */}
      {[['#ff8fc0', 'M0 0'], ['#7fd3ee', 'M0 0'], ['#ffd84d', 'M0 0']].map(([c], i) => {
        const x = 90 + i * 140;
        return (
          <Frame key={i} x={x} y={320} w={96} h={100} frame="#ffc46b" bg="#fff">
            {i === 0 && <path d={`M${x + 18} 410 C${x + 10} 340 ${x + 86} 340 ${x + 78} 410 Z`} fill={String(c)} stroke={OUT} strokeWidth="1.6" />}
            {i === 1 && <>{[[x + 30, 356], [x + 66, 356], [x + 24, 384], [x + 72, 384], [x + 48, 344]].map(([cx, cy], j) => <circle key={j} cx={cx} cy={cy} r="15" fill={String(c)} stroke={OUT} strokeWidth="1.6" />)}</>}
            {i === 2 && <><circle cx={x + 26} cy={344} r="14" fill={String(c)} stroke={OUT} strokeWidth="1.6" /><circle cx={x + 70} cy={344} r="14" fill={String(c)} stroke={OUT} strokeWidth="1.6" /><path d={`M${x + 22} 380 C${x + 22} 346 ${x + 74} 346 ${x + 74} 380 Z`} fill={String(c)} stroke={OUT} strokeWidth="1.6" /></>}
            <circle cx={x + 48} cy={378} r="20" fill="#ffe3d3" stroke={OUT} strokeWidth="1.6" />
            <circle cx={x + 41} cy={376} r="3" fill={OUT} /><circle cx={x + 55} cy={376} r="3" fill={OUT} />
            <path d={`M${x + 42} 388 q6 5 12 0`} fill="none" stroke="#d0587a" strokeWidth="2" />
          </Frame>
        );
      })}
      {/* floor */}
      <rect y="660" width="1600" height="240" fill="#fff0f7" />
      {Array.from({ length: 4 }, (_, r) => Array.from({ length: 20 }, (_, c) => ((r + c) % 2 ? <rect key={`${r}-${c}`} x={c * 80} y={660 + r * 60} width="80" height="60" fill="#ffd6ea" /> : null)))}
      <path d="M0 660 H1600" stroke={OUT} strokeWidth="3" />
      {/* fluffy rug under the chair */}
      <path d={Array.from({ length: 24 }, (_, i) => { const a = (i / 24) * Math.PI * 2; const r = i % 2 ? 1 : 1.06; return `${i ? 'L' : 'M'}${710 + 210 * r * Math.cos(a)} ${830 + 46 * r * Math.sin(a)}`; }).join(' ') + 'Z'} fill="#ffd0e4" {...ol} />
      <ellipse cx="710" cy="830" rx="150" ry="30" fill="none" stroke="#fff" strokeWidth="5" strokeDasharray="10 8" />
      <Shadow x={710} y={812} w={190} h={14} />
      <Shadow x={185} y={790} w={240} h={10} />
      <Shadow x={425} y={792} w={200} h={10} />
      <Shadow x={1500} y={806} w={180} h={12} />
      <BigPlant x={1330} y={810} pot="#ffd84d" />
      {[...Array(4)].map((_, i) => <path key={i} d={`M${200 + i * 380} 900 L${330 + i * 380} 660 L${360 + i * 380} 660 L${230 + i * 380} 900 Z`} fill="#fff" opacity=".25" />)}
      {/* big shell mirror */}
      <path d={`M520 470 C500 200 540 40 710 40 C880 40 920 200 900 470 Z`} fill="#ffb3d1" {...ol} />
      {shells.map((x, i) => <path key={i} d={`M710 470 L${x - 10} ${i % 2 ? 60 : 54}`} stroke={OUT} strokeOpacity=".2" strokeWidth="4" />)}
      <ellipse cx="710" cy="277" rx="112" ry="165" fill="url(#glass)" {...ol} />
      <path d="M640 170 C650 140 670 124 690 118 M630 220 L640 196" fill="none" stroke="#fff" strokeWidth="8" strokeLinecap="round" />
      <path d={star(710, 30, 24, 10)} fill="#ffd84d" {...ol} />
      {/* vanity bulbs around the mirror */}
      {Array.from({ length: 11 }, (_, i) => { const a = Math.PI * (1.08 + i * 0.084); return <circle key={i} className="bulb" style={{ animationDelay: `${i * 0.2}s` }} cx={710 + 196 * Math.cos(a) * 0.98} cy={300 + 250 * Math.sin(a)} r="10" fill="#fff6a8" {...olThin} />; })}
      {/* towel stack */}
      {['#ff8fc0', '#7fd3ee', '#fff'].map((c, i) => <rect key={c} x="236" y={592 - i * 18} width="70" height="18" rx="8" fill={c} {...olThin} />)}
      {/* salon chair */}
      <path d="M612 660 C600 540 820 540 808 660 Z" fill="#ff8fc0" {...ol} />
      <rect x="590" y="650" width="240" height="44" rx="20" fill="#ff9ccb" {...ol} />
      <rect x="696" y="694" width="28" height="100" fill="#cfd8e3" {...ol} />
      <ellipse cx="710" cy="806" rx="90" ry="20" fill="#cfd8e3" {...ol} />
      {/* accessory shelf (left) */}
      <rect x="55" y="253" width="455" height="18" rx="6" fill="#ffc46b" {...ol} />
      <path d="M90 271 l20 30 M475 271 l-20 30" stroke={OUT} strokeWidth="6" strokeLinecap="round" />
      {/* tool table */}
      <rect x="320" y="606" width="210" height="20" rx="8" fill="#c9b2ff" {...ol} />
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
