// The Sunny Side Diner drawings (1600 × 900).
import { OUT, ol, olThin } from '../../mermaid/style';
import { Fish, Kelp, Lamp, SceneSvg } from './common';

export function DinerBack() {
  return (
    <SceneSvg>
      <defs><clipPath id="dinerWin"><rect x="1110" y="90" width="440" height="230" rx="30" /></clipPath></defs>
      <rect width="1600" height="620" fill="#fff4d6" />
      {Array.from({ length: 40 }, (_, i) => <rect key={i} x={i * 40} y={i % 2 ? 540 : 500} width="40" height="40" fill="#ff8f7f" />)}
      <path d="M0 500 H1600 M0 580 H1600" stroke={OUT} strokeWidth="3" />
      {/* window to the sea */}
      <g clipPath="url(#dinerWin)">
        <rect x="1110" y="90" width="440" height="230" fill="#4fbfe3" />
        <Kelp x={1170} y={330} h={140} /><Kelp x={1480} y={330} h={110} color="#3fb57a" delay={0.6} />
        <g className="drift"><Fish x={1280} y={180} color="#ffd84d" /><Fish x={1400} y={250} color="#b48cff" flip delay={0.5} scale={0.8} /></g>
      </g>
      <rect x="1110" y="90" width="440" height="230" rx="30" fill="none" stroke="#ff8f7f" strokeWidth="18" />
      <rect x="1100" y="80" width="460" height="250" rx="38" fill="none" stroke={OUT} strokeWidth="3" />
      <path d="M1330 90 V320" stroke="#ff8f7f" strokeWidth="12" /><path d="M1330 90 V320" stroke={OUT} strokeWidth="2" />
      {/* neon sign */}
      <rect x="610" y="50" width="410" height="120" rx="60" fill="#3b2a5a" {...ol} />
      <text x="815" y="128" textAnchor="middle" fontSize="54" fontWeight="800" fill="#ff8fc0" className="neon" stroke="#fff" strokeWidth="2">SUNNY SIDE</text>
      <circle cx="660" cy="110" r="18" fill="#ffd84d" className="neon" /><circle cx="970" cy="110" r="18" fill="#ffd84d" className="neon" />
      {/* pantry shelf */}
      <rect x="60" y="178" width="490" height="16" rx="5" fill="#a8744a" {...ol} />
      <path d="M100 178 C90 120 110 96 130 92 L190 92 C210 96 222 120 212 178 Z" fill="#f2d9a6" {...ol} />
      <rect x="120" y="120" width="70" height="30" rx="8" fill="#ff8f7f" {...olThin} />
      <text x="155" y="142" textAnchor="middle" fontSize="18" fontWeight="800" fill="#fff">BREAD</text>
      <path d="M270 92 L350 92 L354 178 L266 178 Z" fill="#fff" fillOpacity=".85" {...ol} />
      <path d="M268 120 L352 120 L354 178 L266 178 Z" fill="#f7e2b5" />
      <path d="M350 104 C372 104 372 150 352 152" fill="none" stroke={OUT} strokeWidth="5" />
      {[0, 1, 2].map((i) => <path key={i} d={`M${410 + i * 34} 178 L${414 + i * 34} 118 L${438 + i * 34} 118 L${442 + i * 34} 178 Z`} fill="#e8f7ff" {...olThin} />)}
      <Lamp x={300} len={0} color="#ff8f7f" />
      <Lamp x={1000} len={10} color="#7fd3ee" />
      {/* fridge */}
      <rect x="840" y="260" width="165" height="400" rx="30" fill="#9fe6d0" {...ol} />
      <path d="M840 400 H1005" stroke={OUT} strokeWidth="3" />
      <rect x="975" y="300" width="12" height="70" rx="6" fill="#cfd8e3" {...olThin} />
      <rect x="975" y="430" width="12" height="90" rx="6" fill="#cfd8e3" {...olThin} />
      <circle cx="880" cy="310" r="12" fill="#ff6fae" {...olThin} /><path d="M905 450 l8 -16 l8 16 z" fill="#ffd84d" {...olThin} />
      <path d="M860 290 L868 380" stroke="#fff" strokeWidth="8" strokeLinecap="round" opacity=".5" />
      {/* juicer on a stand */}
      <rect x="1025" y="500" width="140" height="160" rx="14" fill="#ffd84d" {...ol} />
      <rect x="1040" y="380" width="110" height="120" rx="20" fill="#ffa53b" {...ol} />
      <path d="M1048 380 C1048 320 1142 320 1142 380 Z" fill="#e8f7ff" fillOpacity=".8" {...ol} />
      {[1070, 1095, 1120].map((x) => <circle key={x} cx={x} cy="356" r="12" fill="#ffb84d" {...olThin} />)}
      {/* checker floor */}
      <rect y="620" width="1600" height="280" fill="#fff" />
      {Array.from({ length: 4 }, (_, r) => Array.from({ length: 20 }, (_, c) => ((r + c) % 2 ? <rect key={`${r}-${c}`} x={c * 80} y={620 + r * 70} width="80" height="70" fill="#ffd0c8" /> : null)))}
      <path d="M0 620 H1600" stroke={OUT} strokeWidth="3" />
      {/* booth */}
      {[1170, 1470].map((x, i) => (
        <g key={x}>
          <path d={`M${x} 760 L${x} ${470} C${x} 440 ${x + 130} 440 ${x + 130} 470 L${x + 130} 760 Z`} fill="#ff6b6b" {...ol} transform={i ? `translate(${2 * x + 130} 0) scale(-1 1)` : undefined} />
          {[0, 1, 2].map((j) => <path key={j} d={`M${x + 25 + j * 40} 480 V740`} stroke={OUT} strokeOpacity=".25" strokeWidth="4" />)}
          <rect x={x - 10} y="700" width="150" height="40" rx="14" fill="#ff8a8a" {...ol} />
          <path d={`M${x + 10} 740 V860 M${x + 120} 740 V860`} stroke={OUT} strokeWidth="9" strokeLinecap="round" />
        </g>
      ))}
      <path d="M1380 700 V860 M1340 866 H1420" stroke={OUT} strokeWidth="12" strokeLinecap="round" />
      <rect x="1290" y="686" width="180" height="24" rx="10" fill="#7fd3ee" {...ol} />
      {/* trash */}
      <path d="M22 790 L108 790 L100 888 L30 888 Z" fill="#cfd8e3" {...ol} />
      <rect x="14" y="772" width="102" height="22" rx="8" fill="#aab6c4" {...ol} />
    </SceneSvg>
  );
}

export function DinerFront() {
  return (
    <SceneSvg>
      <rect x="40" y="470" width="770" height="190" rx="10" fill="#ff6b6b" {...ol} />
      <rect x="40" y="540" width="770" height="22" fill="#fff" />
      <path d="M40 540 H810 M40 562 H810" stroke={OUT} strokeWidth="2" />
      <rect x="28" y="448" width="794" height="30" rx="10" fill="#e8eef5" {...ol} />
      {/* frying pan on a burner */}
      <ellipse cx="155" cy="455" rx="85" ry="14" fill="#3b2a5a" {...olThin} />
      <path d="M70 448 L20 440" stroke={OUT} strokeWidth="12" strokeLinecap="round" />
      <path d="M70 448 L20 440" stroke="#5b3a52" strokeWidth="6" strokeLinecap="round" />
      <ellipse cx="155" cy="446" rx="78" ry="16" fill="#5b5b6e" {...ol} />
      {/* griddle */}
      <rect x="265" y="426" width="180" height="26" rx="6" fill="#4a4a5a" {...ol} />
      <path d="M285 432 H425" stroke="#fff" strokeOpacity=".25" strokeWidth="4" />
      {/* toaster */}
      <rect x="458" y="372" width="88" height="80" rx="20" fill="#cfd8e3" {...ol} />
      <path d="M480 380 H524" stroke={OUT} strokeWidth="6" strokeLinecap="round" />
      <path d="M546 410 h12" stroke={OUT} strokeWidth="6" strokeLinecap="round" />
      <path d="M470 392 L476 440" stroke="#fff" strokeWidth="6" strokeLinecap="round" opacity=".7" />
      {/* order bell */}
      <path d="M560 446 C560 410 610 410 610 446 Z" fill="#ffd84d" {...ol} />
      <rect x="552" y="442" width="66" height="10" rx="4" fill="#ffd84d" {...ol} />
      <circle cx="585" cy="410" r="6" fill="#ffd84d" {...olThin} />
    </SceneSvg>
  );
}
