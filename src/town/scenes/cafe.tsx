// The Bubble Café drawings (1600 × 900).
import { OUT, ol, olThin } from '../../mermaid/style';
import { CHAIR, Fish, Kelp, Lamp, SceneSvg } from './common';
import { Clock, Frame, HangingPlant, Shadow, StringLights, Valance, Wainscot, WoodFloor } from './decor';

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
      <Wainscot top={570} floor={660} color="#93d3e3" />
      <Valance c1="#ff9ec4" c2="#ffc2da" />
      <StringLights x1={20} x2={560} y={40} sag={16} />
      {/* porthole window with the sea outside */}
      <g clipPath="url(#cafePort)">
        <rect x="620" y="60" width="300" height="300" fill="url(#cafeSea)" />
        <Kelp x={680} y={330} h={150} delay={0.4} />
        <Kelp x={840} y={330} h={120} color="#3fb57a" />
        <g className="drift"><Fish x={720} y={170} color="#ffd84d" turn /><Fish x={800} y={240} color="#ff8fab" turn delay={1} scale={0.8} /></g>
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
      {/* pantry shelf (ingredients sit on it) and egg carton */}
      <rect x="30" y="170" width="610" height="16" rx="5" fill="#a8744a" {...ol} />
      <path d="M60 186 l14 24 M610 186 l-14 24" stroke={OUT} strokeWidth="6" strokeLinecap="round" />
      <rect x="545" y="120" width="85" height="50" rx="8" fill="#e8d2b0" {...ol} />
      {[565, 588, 611].map((x) => <ellipse key={x} cx={x} cy="118" rx="10" ry="13" fill="#fffaf0" {...olThin} />)}
      <path d="M545 120 L630 120" stroke={OUT} strokeWidth="3" />
      {/* fruit crates at the back */}
      <rect x="1110" y="393" width="460" height="14" rx="5" fill="#a8744a" {...ol} />
      {[['#ff5f7a', 1175], ['#ffe066', 1285], ['#5a6cff', 1395], ['#ffa53b', 1505]].map(([c, x]) => (
        <g key={String(x)}>
          {[[-24, 318], [0, 310], [24, 318], [-12, 300], [12, 300]].map(([dx, y], i) => <circle key={i} cx={Number(x) + dx} cy={y} r="15" fill={String(c)} {...olThin} />)}
          <rect x={Number(x) - 48} y="322" width="96" height="71" rx="8" fill="#d9a066" {...ol} />
          <path d={`M${Number(x) - 48} 346 H${Number(x) + 48} M${Number(x) - 48} 370 H${Number(x) + 48}`} stroke={OUT} strokeOpacity=".35" strokeWidth="3" />
        </g>
      ))}
      <Lamp x={300} len={20} color="#ff9ec4" />
      <Lamp x={1000} len={50} color="#ffd84d" />
      <HangingPlant x={1530} len={24} />
      <Clock x={995} y={250} r={34} />
      {/* mug shelf under the porthole */}
      <rect x="700" y="356" width="170" height="12" rx="4" fill="#a8744a" {...ol} />
      {['#ff8fc0', '#7fd3ee', '#ffd84d', '#b48cff'].map((c, i) => (
        <g key={c}>
          <path d={`M${712 + i * 40} 322 h26 l-2 34 h-22 z`} fill={c} {...olThin} />
          <path d={`M${738 + i * 40} 330 c8 0 8 14 0 14`} fill="none" stroke={OUT} strokeWidth="3" />
        </g>
      ))}
      <Frame x={905} y={330} w={70} h={42} bg="#fff4f8">
        <path d="M925 366 l4 -16 h22 l4 16 z" fill="#ff9ec4" stroke={OUT} strokeWidth="1.4" /><circle cx="940" cy="346" r="4" fill="#ff4d6d" />
      </Frame>
      {/* floor */}
      <WoodFloor y={660} id="cafe" />
      <path d="M0 660 H1600" stroke={OUT} strokeWidth="3" />
      <ellipse cx="1350" cy="852" rx="230" ry="44" fill="#ffc2da" {...ol} />
      <ellipse cx="1350" cy="852" rx="190" ry="32" fill="none" stroke="#fff" strokeWidth="5" strokeDasharray="14 10" />
      <Shadow x={425} y={668} w={800} h={14} o={0.2} />
      <Shadow x={970} y={668} w={240} h={12} />
      <Shadow x={1340} y={648} w={460} h={10} />
      <Shadow x={65} y={892} w={110} h={8} />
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
      <Shadow x={1190} y={902} w={130} h={10} /><Shadow x={1510} y={902} w={130} h={10} /><Shadow x={1350} y={880} w={110} h={9} />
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
      {/* ice bucket on the coffee machine */}
      <path d="M200 240 H258 L252 285 H206 Z" fill="#cfe9f5" {...ol} />
      {[214, 230, 246].map((x, i) => <rect key={x} x={x - 8} y={226 + (i % 2) * 4} width="16" height="16" rx="4" fill="#e8f8ff" stroke={OUT} strokeWidth="2" />)}
      <path d="M196 240 H262" stroke={OUT} strokeWidth="5" strokeLinecap="round" />
      <path d="M206 256 H252" stroke="#fff" strokeWidth="3" opacity=".7" />
      {/* stack of cups */}
      {[0, 1, 2, 3].map((i) => (
        <g key={i}>
          <path d={`M296 ${448 - i * 34} L364 ${448 - i * 34} L358 ${408 - i * 34} L302 ${408 - i * 34} Z`} fill="#fff" {...ol} />
        </g>
      ))}
      {/* stack of mixing bowls */}
      {[0, 1, 2].map((i) => <path key={i} d={`M695 ${452 - i * 22} C695 ${486 - i * 22} 805 ${486 - i * 22} 805 ${452 - i * 22} Z`} fill="#7fd3ee" {...ol} />)}
      {/* smoothie maker */}
      <rect x="585" y="410" width="90" height="44" rx="12" fill="#ff8fc0" {...ol} />
      <circle cx="630" cy="432" r="9" fill="#fff" {...olThin} />
      <path d="M592 410 L586 290 C586 270 674 270 674 290 L668 410 Z" fill="#e8f8ff" fillOpacity=".55" {...ol} />
      <rect x="590" y="262" width="80" height="22" rx="8" fill="#ff6fae" {...ol} />
      <path d="M600 300 L604 396" stroke="#fff" strokeWidth="6" strokeLinecap="round" opacity=".8" />
    </SceneSvg>
  );
}
