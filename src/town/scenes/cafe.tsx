// The Bubble Café drawings (1600 × 900).
import { OUT, ol, olThin } from '../../mermaid/style';
import { CHAIR, Fish, Kelp, Lamp, SceneSvg } from './common';

export function CafeBack() {
  return (
    <SceneSvg>
      <defs>
        <pattern id="cafeWall" width="80" height="40" patternUnits="userSpaceOnUse">
          <path d="M0 40 A40 40 0 0 1 80 40" fill="none" stroke="#fff" strokeOpacity=".35" strokeWidth="3" />
        </pattern>
        <linearGradient id="cafeSea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#6fd6f0" /><stop offset="1" stopColor="#2b8fc4" /></linearGradient>
        <clipPath id="cafePort"><circle cx="760" cy="200" r="118" /></clipPath>
      </defs>
      <rect width="1600" height="660" fill="#bfeaf3" />
      <rect width="1600" height="660" fill="url(#cafeWall)" />
      <rect y="570" width="1600" height="90" fill="#93d3e3" />
      <path d="M0 570 H1600" stroke={OUT} strokeWidth="3" />
      {/* porthole window with the sea outside */}
      <g clipPath="url(#cafePort)">
        <rect x="620" y="60" width="300" height="300" fill="url(#cafeSea)" />
        <Kelp x={680} y={330} h={150} delay={0.4} />
        <Kelp x={840} y={330} h={120} color="#3fb57a" />
        <g className="drift"><Fish x={720} y={170} color="#ffd84d" /><Fish x={800} y={240} color="#ff8fab" flip delay={1} scale={0.8} /></g>
      </g>
      <circle cx="760" cy="200" r="118" fill="none" stroke="#f4c96b" strokeWidth="22" />
      <circle cx="760" cy="200" r="130" fill="none" stroke={OUT} strokeWidth="3" />
      <circle cx="760" cy="200" r="107" fill="none" stroke={OUT} strokeWidth="3" />
      {[0, 60, 120, 180, 240, 300].map((a) => <circle key={a} cx={760 + 119 * Math.cos((a * Math.PI) / 180)} cy={200 + 119 * Math.sin((a * Math.PI) / 180)} r="5" fill="#fff6c2" {...olThin} />)}
      {/* menu board */}
      <rect x="1100" y="60" width="330" height="200" rx="14" fill="#a8744a" {...ol} />
      <rect x="1116" y="76" width="298" height="168" rx="8" fill="#2f5d5a" />
      <text x="1265" y="120" textAnchor="middle" fontSize="34" fontWeight="800" fill="#fff">MENU</text>
      <path d="M1150 150 h36 l-4 40 h-28 z M1186 160 c14 0 14 20 0 20" fill="none" stroke="#fff" strokeWidth="4" strokeLinejoin="round" />
      <path d="M1240 190 l8 -30 h34 l8 30 z M1244 160 c0 -24 42 -24 42 0" fill="none" stroke="#fff" strokeWidth="4" strokeLinejoin="round" />
      <circle cx="1370" cy="172" r="22" fill="none" stroke="#fff" strokeWidth="4" /><circle cx="1370" cy="172" r="7" fill="none" stroke="#fff" strokeWidth="4" />
      {/* jar shelf */}
      <rect x="40" y="170" width="330" height="16" rx="5" fill="#a8744a" {...ol} />
      {[['#ff9ec4', 70], ['#ffd84d', 130], ['#9be87a', 190], ['#b48cff', 250], ['#7fd3ee', 310]].map(([c, x]) => (
        <g key={x}><rect x={Number(x) - 22} y="114" width="44" height="56" rx="10" fill="#fff" fillOpacity=".7" {...olThin} /><rect x={Number(x) - 16} y="134" width="32" height="32" rx="7" fill={String(c)} /><rect x={Number(x) - 24} y="104" width="48" height="14" rx="5" fill={String(c)} {...olThin} /></g>
      ))}
      <Lamp x={300} len={20} color="#ff9ec4" />
      <Lamp x={1000} len={50} color="#ffd84d" />
      <Lamp x={1500} len={30} color="#b48cff" />
      {/* floor */}
      <rect y="660" width="1600" height="240" fill="#f6d2b0" />
      <path d="M0 660 H1600" stroke={OUT} strokeWidth="3" />
      {[0, 1, 2, 3].map((i) => <path key={i} d={`M0 ${710 + i * 50} H1600`} stroke="#e0b48c" strokeWidth="3" />)}
      {Array.from({ length: 12 }, (_, i) => <path key={i} d={`M${(i * 160 + (i % 2) * 80) % 1600} ${710 + (i % 4) * 50} v50`} stroke="#e0b48c" strokeWidth="3" />)}
      {/* oven */}
      <rect x="860" y="380" width="220" height="280" rx="26" fill="#ff9e8a" {...ol} />
      <rect x="880" y="396" width="180" height="40" rx="12" fill="#ffc2b5" {...olThin} />
      {[905, 945, 985].map((x) => <circle key={x} cx={x} cy="416" r="9" fill="#fff" {...olThin} />)}
      <circle cx="1035" cy="416" r="8" fill="#9be87a" {...olThin} />
      <rect x="895" y="455" width="150" height="160" rx="18" fill="#5b3a52" {...ol} />
      <rect x="908" y="468" width="124" height="134" rx="12" fill="#7a4a6a" />
      <rect x="905" y="628" width="130" height="14" rx="7" fill="#fff" {...olThin} />
      <path d="M915 480 L940 470" stroke="#fff" strokeOpacity=".5" strokeWidth="5" strokeLinecap="round" />
      {/* cake display case */}
      <rect x="1120" y="530" width="440" height="110" rx="14" fill="#ff9ec4" {...ol} />
      <rect x="1120" y="430" width="440" height="110" rx="10" fill="#e8fbff" fillOpacity=".75" {...ol} />
      <path d="M1120 430 h440 v-26 c-24 22 -48 22 -55 0 c-24 22 -48 22 -55 0 c-24 22 -48 22 -55 0 c-24 22 -48 22 -55 0 c-24 22 -48 22 -55 0 c-24 22 -48 22 -55 0 c-24 22 -48 22 -55 0 c-24 22 -48 22 -55 0 z" fill="#ffd84d" {...ol} />
      {[1170, 1250, 1330, 1410, 1490].map((x, i) => (
        <g key={x}>
          <ellipse cx={x} cy="515" rx="30" ry="16" fill={['#e0a368', '#ff8fc0', '#e0a368', '#c98b5a', '#ff8fc0'][i]} {...olThin} />
          <ellipse cx={x} cy="508" rx="22" ry="10" fill={['#ff8fc0', '#fff4f8', '#b48cff', '#fff4f8', '#ffd84d'][i]} {...olThin} />
        </g>
      ))}
      <path d="M1140 450 L1170 440" stroke="#fff" strokeWidth="6" strokeLinecap="round" />
      {/* table and chairs */}
      {CHAIR(1190, 840, '#ffc46b')}
      {CHAIR(1510, 840, '#ffc46b')}
      <path d="M1350 772 V870 M1310 878 H1390" stroke={OUT} strokeWidth="12" strokeLinecap="round" />
      <ellipse cx="1350" cy="760" rx="110" ry="30" fill="#ffe0ec" {...ol} />
      {/* trash bin */}
      <path d="M22 790 L108 790 L100 888 L30 888 Z" fill="#9fd0a8" {...ol} />
      <rect x="14" y="772" width="102" height="22" rx="8" fill="#7fbf8c" {...ol} />
      <path d="M50 810 v60 M65 810 v60 M80 810 v60" stroke={OUT} strokeOpacity=".3" strokeWidth="4" />
    </SceneSvg>
  );
}

export function CafeFront() {
  return (
    <SceneSvg>
      {/* counter */}
      <rect x="40" y="470" width="770" height="185" rx="12" fill="#ff9ec4" {...ol} />
      {[120, 270, 420, 570, 720].map((x) => (
        <g key={x}>
          <path d={`M${x - 40} 600 C${x - 42} 540 ${x + 42} 540 ${x + 40} 600 Z`} fill="#ffc2da" {...olThin} />
          {[-24, -8, 8, 24].map((d) => <path key={d} d={`M${x} 598 L${x + d} 556`} stroke={OUT} strokeOpacity=".3" strokeWidth="2" />)}
        </g>
      ))}
      <rect x="28" y="448" width="794" height="30" rx="10" fill="#fff1e0" {...ol} />
      {/* coffee machine */}
      <rect x="75" y="285" width="190" height="80" rx="20" fill="#8fc8ff" {...ol} />
      <rect x="85" y="360" width="40" height="92" rx="8" fill="#6fb2f0" {...ol} />
      <rect x="215" y="360" width="40" height="92" rx="8" fill="#6fb2f0" {...ol} />
      <rect x="140" y="360" width="60" height="22" rx="6" fill="#cfd8e3" {...ol} />
      <path d="M160 382 v10 M180 382 v10" stroke={OUT} strokeWidth="5" strokeLinecap="round" />
      <rect x="80" y="440" width="180" height="14" rx="6" fill="#cfd8e3" {...ol} />
      {[115, 150, 185, 220].map((x, i) => <circle key={x} cx={x} cy="322" r="11" fill={['#ff6fae', '#ffd84d', '#9be87a', '#fff'][i]} {...olThin} />)}
      <path d="M100 300 L130 296" stroke="#fff" strokeOpacity=".7" strokeWidth="6" strokeLinecap="round" />
      {/* stack of cups */}
      {[0, 1, 2, 3].map((i) => (
        <g key={i}>
          <path d={`M296 ${448 - i * 34} L364 ${448 - i * 34} L358 ${408 - i * 34} L302 ${408 - i * 34} Z`} fill="#fff" {...ol} />
        </g>
      ))}
      {/* batter bowl and whisk */}
      <path d="M708 300 L760 400" stroke="#cfd8e3" strokeWidth="9" strokeLinecap="round" />
      <path d="M690 400 C690 470 810 470 810 400 Z" fill="#7fd3ee" {...ol} />
      <ellipse cx="750" cy="400" rx="60" ry="14" fill="#f7e2b5" {...ol} />
      <path d="M704 420 C712 440 730 450 746 452" fill="none" stroke="#fff" strokeOpacity=".6" strokeWidth="5" strokeLinecap="round" />
    </SceneSvg>
  );
}
