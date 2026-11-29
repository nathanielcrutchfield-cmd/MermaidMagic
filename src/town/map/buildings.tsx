// Every town building, each its own design. x = left edge of the building's 360-wide lot.
import { OUT, ol, olThin } from '../../mermaid/style';
import { star } from '../../mermaid/geometry';
import { Awning, Box, Door, GROUND as G, Plant, Sign, Win, shade } from './kit';

const W = 360;

/** Pearl Home: a giant spiral conch shell house. */
export function HomeB({ x }: { x: number }) {
  return (
    <g>
      {Array.from({ length: 12 }, (_, i) => <path key={i} d={`M${x + i * 30} ${G + 4} C${x + i * 30} ${G - 26} ${x + i * 30 + 26} ${G - 26} ${x + i * 30 + 26} ${G + 4}`} fill="#fff4f8" {...olThin} />)}
      <path d={`M${x + 300} 420 C${x + 296} 380 ${x + 316} 360 ${x + 320} 340`} fill="none" stroke="#cfd8e3" strokeWidth="22" strokeLinecap="round" />
      <path d={`M${x + 300} 420 C${x + 296} 380 ${x + 316} 360 ${x + 320} 340`} fill="none" stroke={OUT} strokeWidth="3" />
      {[0, 1, 2].map((i) => <circle key={i} className="chimneyBub" style={{ animationDelay: `${i * 0.9}s` }} cx={x + 322} cy={330} r={9 + i * 3} fill="#fff" fillOpacity=".6" {...olThin} />)}
      <path d={`M${x + 36} ${G} C${x + 6} 610 ${x + 60} 420 ${x + 190} 386 C${x + 300} 360 ${x + 360} 470 ${x + 330} 580 C${x + 318} 660 ${x + 300} 720 ${x + 290} ${G} Z`} fill="#ffe3ee" {...ol} />
      <path d={`M${x + 190} 386 C${x + 200} 330 ${x + 236} 280 ${x + 262} 250 C${x + 262} 300 ${x + 270} 340 ${x + 300} 370 Z`} fill="#ffd0e2" {...ol} />
      {[[0.62, '#ffb3d1'], [0.44, '#ffc8de'], [0.28, '#ffb3d1']].map(([k, c], i) => (
        <path key={i} d={`M${x + 50 + i * 30} ${G - 10 - i * 40} C${x + 60 + i * 20} ${540 - i * 40} ${x + 140} ${470 - i * 30} ${x + 230 - i * 10} ${450 - i * 20} C${x + 300} ${440} ${x + 320 - Number(k) * 40} ${560} ${x + 300 - i * 20} ${G - 20 - i * 30}`} fill="none" stroke={String(c)} strokeWidth={22 - i * 4} strokeLinecap="round" />
      ))}
      <path d={`M${x + 210} 330 L${x + 250} 300 M${x + 200} 360 L${x + 270} 330`} stroke="#ffb3d1" strokeWidth="8" strokeLinecap="round" />
      <Door x={x + 128} w={86} h={120} color="#ff8fc0" round />
      <path d={`M${x + 140} ${G - 70} a10 10 0 0 1 20 0 a10 10 0 0 1 20 0 q0 14 -20 26 q-20 -12 -20 -26z`} fill="#fff" opacity=".85" />
      {[[x + 82, 560, 28], [x + 262, 500, 24], [x + 250, 620, 26]].map(([cx, cy, r], i) => (
        <g key={i}>
          <circle cx={cx} cy={cy} r={Number(r) + 8} fill="#ffd84d" {...ol} />
          <circle cx={cx} cy={cy} r={r} fill="#9fe3ff" {...ol} />
          <path d={`M${Number(cx) - r + 4} ${cy} C${Number(cx) - 6} ${Number(cy) - 6} ${Number(cx) - 4} ${Number(cy) + 10} ${cx} ${Number(cy) + Number(r)}`} fill="#ff8fc0" opacity=".8" />
          <path d={`M${Number(cx) - 10} ${Number(cy) - 12} l8 -6`} stroke="#fff" strokeWidth="5" strokeLinecap="round" />
        </g>
      ))}
      <rect x={x + 18} y={G - 70} width="10" height="70" fill="#a8744a" {...olThin} />
      <path d={`M${x + 4} ${G - 92} H${x + 42} V${G - 66} H${x + 4} Z`} fill="#7fd3ee" {...ol} />
      <path d={`M${x + 42} ${G - 92} v-14 l12 5 l-12 5`} fill="#ff6b6b" {...olThin} />
      <Plant x={x + 236} color="#b48cff" />
    </g>
  );
}

/** Bubble Café: glass dome, giant steaming cup, striped awning, cakes in the window. */
export function CafeB({ x }: { x: number }) {
  const cx = x + 170;
  return (
    <g>
      <Box x={x + 20} y={450} w={300} h={G - 450} color="#ffe3c2" />
      <Box x={x + 60} y={355} w={220} h={95} color="#ffcf9e" d={20} />
      <path d={`M${cx - 100} 355 A100 100 0 0 1 ${cx + 100} 355 Z`} fill="#bff0ff" fillOpacity=".85" {...ol} />
      {[-60, -20, 20, 60].map((d) => <path key={d} d={`M${cx + d * 0.6} 262 Q${cx + d} 300 ${cx + d * 1.55} 355`} fill="none" stroke="#fff" strokeWidth="4" />)}
      <path d={`M${cx - 70} 320 C${cx - 60} 290 ${cx - 40} 276 ${cx - 20} 270`} stroke="#fff" strokeWidth="8" strokeLinecap="round" fill="none" />
      {/* giant cup sign */}
      <g className="steamSign">
        <path d={`M${cx - 12} 222 C${cx - 26} 204 ${cx} 196 ${cx - 12} 176 M${cx + 14} 222 C${cx} 204 ${cx + 26} 196 ${cx + 14} 176`} fill="none" stroke="#fff" strokeWidth="7" strokeLinecap="round" />
      </g>
      <path d={`M${cx + 36} 236 C${cx + 66} 236 ${cx + 66} 268 ${cx + 34} 268`} fill="none" stroke={OUT} strokeWidth="13" />
      <path d={`M${cx + 36} 236 C${cx + 66} 236 ${cx + 66} 268 ${cx + 34} 268`} fill="none" stroke="#fff" strokeWidth="7" />
      <path d={`M${cx - 44} 228 H${cx + 44} L${cx + 36} 280 C${cx + 34} 290 ${cx - 34} 290 ${cx - 36} 280 Z`} fill="#fff" {...ol} />
      <ellipse cx={cx} cy={229} rx="44" ry="9" fill="#7a4a2a" {...ol} />
      <path d={`M${cx - 30} 254 C${cx - 30} 246 ${cx - 18} 246 ${cx - 18} 254`} stroke="#ff6fae" strokeWidth="5" fill="none" />
      {/* upstairs */}
      {[x + 84, x + 196].map((wx) => <Win key={wx} x={wx} y={378} w={60} h={50} curtain="#ff8fc0" flowers />)}
      <Sign cx={cx} y={462} text="Bubble Café" color="#ff8fab" ink="#fff" size={26} />
      <Awning x={x + 34} y={520} w={272} c1="#ff6fae" c2="#fff" n={8} />
      {/* cake window */}
      <Win x={x + 44} y={590} w={150} h={110} glass="#e8fbff" bars={false}>
        <path d={`M${x + 54} 640 H${x + 184} M${x + 54} 690 H${x + 184}`} stroke="#a8744a" strokeWidth="6" />
        {[[x + 74, 630, '#ff8fc0'], [x + 114, 630, '#fff4f8'], [x + 156, 630, '#8b5a3c'], [x + 84, 680, '#ffd84d'], [x + 134, 680, '#ff8fab']].map(([cx2, cy2, c], i) => (
          <g key={i}><rect x={Number(cx2) - 16} y={Number(cy2) - 16} width="32" height="16" rx="4" fill={String(c)} {...olThin} /><circle cx={cx2} cy={Number(cy2) - 20} r="4" fill="#ff4d6d" /></g>
        ))}
      </Win>
      <Door x={x + 222} w={72} h={150} color="#ffb86b" glass />
      <rect x={x + 232} y={G - 120} width="52" height="22" rx="6" fill="#fff" {...olThin} />
      <text x={x + 258} y={G - 104} textAnchor="middle" fontSize="13" fontWeight="800" fill="#ff4d6d">OPEN</text>
      {/* sandwich board */}
      <path d={`M${x - 4} ${G} L${x + 14} ${G - 64} L${x + 32} ${G}`} fill="#a8744a" {...ol} />
      <rect x={x + 2} y={G - 58} width="24" height="40" fill="#2f5d5a" {...olThin} />
    </g>
  );
}

/** Seashell Salon: scallop-shell front, spinning stripe pole, mirror window. */
export function SalonB({ x }: { x: number }) {
  const cx = x + 165;
  return (
    <g>
      <defs>
        <pattern id="pole" width="20" height="20" patternUnits="userSpaceOnUse" patternTransform="rotate(35)">
          <rect width="20" height="20" fill="#fff" /><rect width="10" height="20" fill="#ff6fae" />
          <animateTransform attributeName="patternTransform" type="translate" values="0 0; 0 20" dur="1.4s" repeatCount="indefinite" additive="sum" />
        </pattern>
      </defs>
      <path d={`M${x + 14} 480 C${x + 10} 330 ${x + 90} 250 ${cx} 250 C${x + 240} 250 ${x + 320} 330 ${x + 316} 480 Z`} fill="#d6b8ff" {...ol} />
      {Array.from({ length: 9 }, (_, i) => { const a = Math.PI + (i + 1) * (Math.PI / 10); return <path key={i} d={`M${cx} 470 L${cx + 150 * Math.cos(a)} ${470 + 210 * Math.sin(a)}`} stroke="#b48cff" strokeWidth="9" strokeLinecap="round" />; })}
      <circle cx={cx} cy={262} r="16" fill="#fff" {...ol} /><circle cx={cx - 5} cy={256} r="5" fill="#fff" opacity=".9" />
      <Box x={x + 26} y={470} w={280} h={G - 470} color="#efe3ff" d={22} />
      <Sign cx={cx} y={484} text="Seashell Salon" color="#b48cff" ink="#fff" size={24} />
      {/* stripe pole */}
      <rect x={x + 36} y={560} width="28" height="150" rx="10" fill="url(#pole)" {...ol} />
      <circle cx={x + 50} cy={556} r="14" fill="#ffd84d" {...ol} /><rect x={x + 32} y={706} width="36" height="14" rx="5" fill="#ffd84d" {...ol} />
      <Win x={x + 86} y={548} w={136} h={150} arch glass="#e8f8ff" bars={false}>
        <ellipse cx={x + 154} cy={640} rx="34" ry="46" fill="#bfe8f5" {...olThin} />
        <path d={`M${x + 120} 690 C${x + 120} 610 ${x + 188} 610 ${x + 188} 690`} fill="#ff8fc0" opacity=".5" />
        <path d={`M${x + 104} 620 C${x + 108} 600 ${x + 116} 590 ${x + 126} 586`} stroke="#fff" strokeWidth="6" fill="none" strokeLinecap="round" />
      </Win>
      <Door x={x + 236} w={62} h={130} color="#ff8fc0" round glass />
      {/* hanging scissors sign */}
      <path d={`M${x + 306} 520 H${x + 352} M${x + 340} 520 V532`} stroke={OUT} strokeWidth="5" strokeLinecap="round" />
      <circle cx={x + 340} cy={556} r="24" fill="#fff" {...ol} />
      <path d={`M${x + 332} 546 L${x + 350} 568 M${x + 350} 546 L${x + 332} 568`} stroke="#b48cff" strokeWidth="4" strokeLinecap="round" />
      <circle cx={x + 330} cy={566} r="5" fill="none" stroke="#ff6fae" strokeWidth="3" /><circle cx={x + 352} cy={566} r="5" fill="none" stroke="#ff6fae" strokeWidth="3" />
      <Plant x={x + 10} color="#ffd84d" />
    </g>
  );
}

/** Play Place: striped dome, tube slide spiralling round, flags, ball windows. */
export function PlayB({ x }: { x: number }) {
  const cx = x + 165;
  const stripes = ['#ff6b6b', '#ffd84d', '#5aa9ff', '#9be87a', '#ff8fc0', '#b48cff'];
  return (
    <g>
      <defs><clipPath id="domeClip"><path d={`M${x + 10} ${G} V560 C${x + 10} 400 ${x + 320} 400 ${x + 320} 560 V${G} Z`} /></clipPath></defs>
      {/* flags */}
      <path d={`M${cx} 330 V408`} stroke={OUT} strokeWidth="5" />
      <path d={`M${cx} 332 l40 12 l-40 12 z`} fill="#ff6fae" {...olThin} className="flag" />
      <path d={`M${x - 10} 470 Q${x + 80} 520 ${cx} 400 Q${x + 260} 520 ${x + 350} 470`} fill="none" stroke={OUT} strokeWidth="2.5" />
      {Array.from({ length: 10 }, (_, i) => { const t = i / 9; const px = x - 10 + t * 360; const py = 470 + Math.sin(t * Math.PI) * -40 + (t < 0.5 ? t * 40 : (1 - t) * 40); return <path key={i} d={`M${px} ${py} l14 2 l-8 18 z`} fill={stripes[i % 6]} {...olThin} />; })}
      <g clipPath="url(#domeClip)">
        {stripes.concat(stripes).map((c, i) => <path key={i} d={`M${cx} 300 L${x - 60 + i * 42} ${G + 40} L${x - 18 + i * 42} ${G + 40} Z`} fill={c} />)}
      </g>
      <path d={`M${x + 10} ${G} V560 C${x + 10} 400 ${x + 320} 400 ${x + 320} 560 V${G}`} fill="none" {...ol} strokeWidth={4} />
      <path d={`M${x + 50} 500 C${x + 80} 450 ${x + 120} 430 ${x + 150} 424`} stroke="#fff" strokeWidth="10" fill="none" strokeLinecap="round" opacity=".6" />
      {/* ball windows */}
      {[x + 80, x + 250].map((wx) => (
        <g key={wx}>
          <circle cx={wx} cy={560} r="34" fill="#fff" {...ol} /><circle cx={wx} cy={560} r="26" fill="#bff0ff" {...ol} />
          {[[-8, 8, '#ff6b6b'], [8, 10, '#5aa9ff'], [0, -2, '#ffd84d'], [-12, -6, '#9be87a']].map(([dx, dy, c], i) => <circle key={i} cx={wx + Number(dx)} cy={560 + Number(dy)} r="7" fill={String(c)} {...olThin} />)}
        </g>
      ))}
      <Door x={cx - 45} w={90} h={130} color="#ffd84d" round />
      <Sign cx={cx} y={480} text="Play Place" color="#fff" size={26} />
      {/* tube slide */}
      <path d={`M${x + 300} 470 C${x + 380} 480 ${x + 380} 560 ${x + 320} 590 C${x + 270} 615 ${x + 300} 680 ${x + 370} 700 L${x + 380} ${G - 4}`} fill="none" stroke={OUT} strokeWidth="38" strokeLinecap="round" />
      <path d={`M${x + 300} 470 C${x + 380} 480 ${x + 380} 560 ${x + 320} 590 C${x + 270} 615 ${x + 300} 680 ${x + 370} 700 L${x + 380} ${G - 4}`} fill="none" stroke="#ff8f6b" strokeWidth="30" strokeLinecap="round" />
      <path d={`M${x + 306} 464 C${x + 380} 472 ${x + 376} 548 ${x + 330} 576`} fill="none" stroke="#fff" strokeWidth="6" opacity=".6" strokeLinecap="round" />
      {/* climbing net */}
      <path d={`M${x - 14} ${G} L${x + 20} 590`} stroke={OUT} strokeWidth="6" />
      {[0, 1, 2, 3].map((i) => <path key={i} d={`M${x - 10 + i * 8} ${G - i * 40} H${x + 14}`} stroke="#ffd84d" strokeWidth="4" />)}
    </g>
  );
}

/** Retro diner: chrome body, neon sign tower, giant pancake stack, parked sea-scooter. */
export function DinerB({ x }: { x: number }) {
  return (
    <g>
      {/* neon tower */}
      <path d={`M${x + 300} 540 V330`} stroke={OUT} strokeWidth="10" /><path d={`M${x + 300} 540 V330`} stroke="#cfd8e3" strokeWidth="5" />
      <rect x={x + 270} y={330} width="60" height="190" rx="14" fill="#3b2a5a" {...ol} />
      {'DINER'.split('').map((ch, i) => <text key={i} className="neon" x={x + 300} y={366 + i * 34} textAnchor="middle" fontSize="30" fontWeight="800" fill="#ff8fc0" stroke="#fff" strokeWidth="1.2">{ch}</text>)}
      <path d={star(x + 300, 316, 18, 8)} fill="#ffd84d" {...ol} />
      {/* pancake stack sign */}
      <ellipse cx={x + 130} cy={512} rx="70" ry="12" fill="#fff" {...ol} />
      {[498, 482, 466].map((y) => <ellipse key={y} cx={x + 130} cy={y} rx="60" ry="15" fill="#f2b766" {...olThin} />)}
      <path d={`M${x + 76} 462 C${x + 90} 448 ${x + 170} 448 ${x + 184} 462 C${x + 180} 474 ${x + 172} 470 ${x + 168} 484 C${x + 160} 470 ${x + 140} 476 ${x + 130} 470 C${x + 118} 480 ${x + 100} 470 ${x + 92} 478 C${x + 86} 470 ${x + 80} 472 ${x + 76} 462 Z`} fill="#b5651d" />
      <rect x={x + 118} y={444} width="24" height="14" rx="3" fill="#ffe680" {...olThin} />
      {/* chrome body */}
      <rect x={x + 6} y={524} width={334} height={G - 524} rx="44" fill="#e8eef5" {...ol} />
      <path d={`M${x + 6} 600 H${x + 340}`} stroke="#ff6b6b" strokeWidth="26" /><path d={`M${x + 6} 587 H${x + 340} M${x + 6} 613 H${x + 340}`} stroke={OUT} strokeWidth="2.5" />
      <path d={`M${x + 6} 650 H${x + 340}`} stroke="#7fd3ee" strokeWidth="8" />
      {[x + 24, x + 92, x + 232, x + 290].map((wx, i) => (
        <g key={wx}>
          <rect x={wx} y={538} width="46" height="40" rx="8" fill="#9fe3ff" {...ol} />
          <circle cx={wx + 23} cy={566} r="9" fill={['#ffcba8', '#8d5a3b', '#f6cba8', '#c68a5a'][i]} {...olThin} />
          <path d={`M${wx + 6} 548 l10 -6`} stroke="#fff" strokeWidth="4" strokeLinecap="round" />
        </g>
      ))}
      <Door x={x + 148} w={64} h={140} color="#ff6b6b" glass />
      <circle cx={x + 180} cy={G - 104} r="14" fill="#bfefff" stroke={OUT} strokeWidth="2" />
      <path d={`M${x + 30} 532 C${x + 60} 528 ${x + 120} 528 ${x + 140} 530`} stroke="#fff" strokeWidth="6" strokeLinecap="round" />
      {/* sea-scooter */}
      <ellipse cx={x + 60} cy={G - 30} rx="38" ry="22" fill="#ffd84d" {...ol} />
      <circle cx={x + 30} cy={G - 30} r="12" fill="#cfd8e3" {...ol} />
      <path d={`M${x + 90} ${G - 46} l14 -18 h10`} stroke={OUT} strokeWidth="5" strokeLinecap="round" fill="none" />
    </g>
  );
}

/** School: coral brick, clock tower with bell, pencil pillars, crayon fence. */
export function SchoolB({ x }: { x: number }) {
  const cx = x + 170;
  return (
    <g>
      <defs><pattern id="brick" width="40" height="24" patternUnits="userSpaceOnUse"><rect width="40" height="24" fill="#ff9e8a" /><path d="M0 12 H40 M20 0 V12 M0 12 V24 M40 12 V24" stroke="#e8836f" strokeWidth="2" /></pattern></defs>
      {/* tower */}
      <rect x={cx - 42} y={330} width="84" height="160" fill="url(#brick)" {...ol} />
      <path d={`M${cx - 54} 334 L${cx} 262 L${cx + 54} 334 Z`} fill="#7fc8ff" {...ol} />
      <path d={`M${cx} 262 V226`} stroke={OUT} strokeWidth="4" /><path d={`M${cx} 228 l32 8 l-32 8 z`} fill="#ffd84d" {...olThin} className="flag" />
      <circle cx={cx} cy={378} r="30" fill="#fff" {...ol} />
      {Array.from({ length: 12 }, (_, i) => <circle key={i} cx={cx + 24 * Math.cos((i * Math.PI) / 6)} cy={378 + 24 * Math.sin((i * Math.PI) / 6)} r="2" fill={OUT} />)}
      <path d={`M${cx} 378 V358 M${cx} 378 L${cx + 14} 384`} stroke={OUT} strokeWidth="4" strokeLinecap="round" />
      <path d={`M${cx - 20} 470 C${cx - 20} 430 ${cx + 20} 430 ${cx + 20} 470 Z`} fill="#ffd84d" {...ol} className="bell" />
      {/* main building */}
      <path d={`M${x + 4} 500 L${cx} 440 L${x + 336} 500 Z`} fill="#7fc8ff" {...ol} />
      <rect x={x + 20} y={498} width="300" height={G - 498} fill="url(#brick)" {...ol} />
      {[0, 1].map((r) => [x + 40, x + 100, x + 222, x + 282].map((wx) => <Win key={`${r}${wx}`} x={wx} y={526 + r * 92} w={42} h={56} glass="#bfefff" />))}
      <Sign cx={cx} y={508} text="SCHOOL" color="#fff" size={22} />
      {['#ff6b6b', '#5aa9ff', '#ffd84d'].map((c, i) => <g key={c}><rect x={cx - 48 + i * 34} y={556} width="28" height="28" rx="4" fill={c} {...olThin} /><text x={cx - 34 + i * 34} y={577} textAnchor="middle" fontSize="18" fontWeight="800" fill="#fff">{'ABC'[i]}</text></g>)}
      <Door x={cx - 38} w={76} h={140} color="#a8744a" round />
      {/* pencil pillars */}
      {[cx - 62, cx + 50].map((px) => (
        <g key={px}>
          <rect x={px} y={608} width="14" height={G - 618} fill="#ffd84d" {...olThin} />
          <path d={`M${px} 608 L${px + 7} 590 L${px + 14} 608 Z`} fill="#f2d9a6" {...olThin} />
          <rect x={px} y={G - 18} width="14" height="12" fill="#ff8fc0" {...olThin} />
        </g>
      ))}
      {/* crayon fence */}
      {['#ff6b6b', '#ffd84d', '#5aa9ff', '#9be87a', '#b48cff', '#ff8fc0'].map((c, i) => (
        <g key={c}><rect x={x - 6 + i * 12} y={G - 54} width="10" height="54" fill={c} {...olThin} /><path d={`M${x - 6 + i * 12} ${G - 54} l5 -12 l5 12 z`} fill={c} {...olThin} /></g>
      ))}
    </g>
  );
}

/** Bowling: giant pin and ball on the roof, star sign, lane windows. */
export function BowlingB({ x }: { x: number }) {
  const cx = x + 170;
  return (
    <g>
      {/* giant pin */}
      <path d={`M${cx} 270 C${cx - 26} 270 ${cx - 30} 312 ${cx - 18} 340 C${cx - 50} 380 ${cx - 52} 470 ${cx - 30} 520 L${cx + 30} 520 C${cx + 52} 470 ${cx + 50} 380 ${cx + 18} 340 C${cx + 30} 312 ${cx + 26} 270 ${cx} 270 Z`} fill="#fff" {...ol} />
      <path d={`M${cx - 20} 338 H${cx + 20} M${cx - 22} 352 H${cx + 22}`} stroke="#ff4d6d" strokeWidth="7" />
      <path d={`M${cx - 14} 290 C${cx - 18} 300 ${cx - 18} 314 ${cx - 14} 322`} stroke="#e6eef5" strokeWidth="6" fill="none" strokeLinecap="round" />
      <circle cx={cx + 76} cy={486} r="40" fill="#8e5bd9" {...ol} />
      {[[-10, -14], [8, -18], [0, 0]].map(([dx, dy], i) => <circle key={i} cx={cx + 76 + dx} cy={486 + dy} r="6" fill="#3b2a5a" />)}
      <path d={`M${cx + 52} 470 C${cx + 56} 458 ${cx + 66} 452 ${cx + 76} 450`} stroke="#fff" strokeWidth="6" fill="none" strokeLinecap="round" opacity=".6" />
      <Box x={x + 18} y={520} w={300} h={G - 520} color="#7fd3ee" />
      <path d={`M${x + 18} 540 l30 18 l30 -18 l30 18 l30 -18 l30 18 l30 -18 l30 18 l30 -18 l30 18 l30 -18`} fill="none" stroke="#ff8fc0" strokeWidth="6" className="neon" />
      {/* lane windows with pins */}
      {[x + 36, x + 222].map((wx) => (
        <Win key={wx} x={wx} y={584} w={80} h={90} glass="#2e3a6e" bars={false}>
          <path d={`M${wx + 10} 668 L${wx + 30} 610 H${wx + 50} L${wx + 70} 668 Z`} fill="#c98b4a" opacity=".9" />
          {[[34, 616], [46, 616], [40, 606]].map(([dx, dy], i) => <ellipse key={i} cx={wx + dx} cy={dy} rx="4" ry="7" fill="#fff" />)}
        </Win>
      ))}
      <Door x={cx - 50} w={100} h={140} color="#5aa9ff" glass />
      <path d={`M${cx} ${G - 140} V${G}`} stroke={OUT} strokeWidth="3" />
      {/* star sign */}
      <path d={star(x + 40, 470, 52, 26)} fill="#ffd84d" {...ol} />
      <text x={x + 40} y={480} textAnchor="middle" fontSize="20" fontWeight="800" fill={OUT}>BOWL</text>
    </g>
  );
}

/** Bike & skate park: entrance arch, half-pipe, graffiti wall, parked bike. */
export function BikeB({ x }: { x: number }) {
  return (
    <g>
      {/* graffiti wall */}
      <rect x={x + 20} y={520} width="310" height="120" rx="10" fill="#cfd8e3" {...ol} />
      <path d={`M${x + 34} 600 C${x + 70} 540 ${x + 110} 640 ${x + 150} 570 C${x + 190} 520 ${x + 230} 620 ${x + 270} 560 C${x + 290} 540 ${x + 310} 560 ${x + 318} 580`} fill="none" stroke="#ff6fae" strokeWidth="14" strokeLinecap="round" />
      <path d={`M${x + 34} 620 C${x + 90} 580 ${x + 130} 650 ${x + 200} 600 C${x + 250} 570 ${x + 290} 630 ${x + 318} 610`} fill="none" stroke="#7fd3ee" strokeWidth="10" strokeLinecap="round" />
      <path d={star(x + 280, 548, 16, 7)} fill="#ffd84d" {...olThin} />
      {/* half-pipe */}
      <path d={`M${x + 10} ${G} V640 C${x + 70} 640 ${x + 90} 720 ${x + 175} 720 C${x + 260} 720 ${x + 280} 640 ${x + 340} 640 V${G} Z`} fill="#ff8fc0" {...ol} />
      <path d={`M${x + 10} 640 H${x + 30} M${x + 320} 640 H${x + 340}`} stroke="#cfd8e3" strokeWidth="8" strokeLinecap="round" />
      <path d={`M${x + 40} 660 C${x + 80} 680 ${x + 110} 710 ${x + 175} 712`} stroke="#fff" strokeWidth="5" fill="none" opacity=".6" />
      {/* entrance arch */}
      <rect x={x} y={400} width="22" height={G - 400} fill="#ffd84d" {...ol} />
      <rect x={x + 330} y={400} width="22" height={G - 400} fill="#ffd84d" {...ol} />
      <path d={`M${x - 10} 430 C${x + 80} 350 ${x + 270} 350 ${x + 362} 430 L${x + 362} 470 C${x + 270} 392 ${x + 80} 392 ${x - 10} 470 Z`} fill="#5aa9ff" {...ol} />
      <text x={x + 176} y={424} textAnchor="middle" fontSize="30" fontWeight="800" fill="#fff" stroke={OUT} strokeWidth="1.5">BIKE PARK</text>
      {/* bike */}
      {[x + 230, x + 290].map((wx) => <circle key={wx} cx={wx} cy={G - 26} r="22" fill="none" stroke={OUT} strokeWidth="6" />)}
      <path d={`M${x + 230} ${G - 26} L${x + 256} ${G - 60} L${x + 290} ${G - 26} M${x + 256} ${G - 60} L${x + 250} ${G - 76} M${x + 278} ${G - 64} L${x + 286} ${G - 80}`} stroke="#ff6b6b" strokeWidth="6" strokeLinecap="round" fill="none" />
      {/* skateboard */}
      <rect x={x + 50} y={G - 22} width="70" height="10" rx="5" fill="#b48cff" {...olThin} />
      <circle cx={x + 64} cy={G - 8} r="6" fill="#ffd84d" {...olThin} /><circle cx={x + 106} cy={G - 8} r="6" fill="#ffd84d" {...olThin} />
    </g>
  );
}

/** Shell Boutique: pearl dome, display windows with dresses, teal awning. */
export function BoutiqueB({ x }: { x: number }) {
  const cx = x + 170;
  const dress = (dx: number, c: string) => (
    <g>
      <path d={`M${dx} 618 V606`} stroke={OUT} strokeWidth="3" />
      <path d={`M${dx - 12} 620 C${dx - 12} 610 ${dx + 12} 610 ${dx + 12} 620 L${dx + 8} 636 L${dx + 24} 690 H${dx - 24} L${dx - 8} 636 Z`} fill={c} {...olThin} />
      <path d={`M${dx} 690 V704 M${dx - 12} 704 H${dx + 12}`} stroke={OUT} strokeWidth="3" />
    </g>
  );
  return (
    <g>
      <path d={`M${cx - 120} 440 A120 110 0 0 1 ${cx + 120} 440 Z`} fill="#fff" {...ol} />
      {[-80, -40, 0, 40, 80].map((d) => <path key={d} d={`M${cx + d * 0.4} 334 Q${cx + d} 380 ${cx + d * 1.4} 440`} fill="none" stroke="#ffd0e4" strokeWidth="5" />)}
      <circle cx={cx} cy={322} r="18" fill="#fff" {...ol} /><circle cx={cx - 6} cy={316} r="5" fill="#ffd0e4" />
      <Box x={x + 30} y={440} w={280} h={G - 440} color="#d6fff4" />
      <path d={`M${x + 30} 440 H${x + 310}`} stroke="#ff8fc0" strokeWidth="8" />
      <text x={cx} y={490} textAnchor="middle" fontSize="34" fontWeight="800" fontStyle="italic" fill="#ff6fae" stroke={OUT} strokeWidth="1.2">Boutique</text>
      <Awning x={x + 40} y={516} w={260} c1="#2fbfa0" c2="#fff" n={7} />
      {[x + 46, x + 214].map((wx, i) => (
        <Win key={wx} x={wx} y={596} w={84} h={116} glass="#fff8fc" bars={false}>
          <path d={`M${wx + 10} 600 L${wx + 42} 620 L${wx + 74} 600`} fill="#fff6a8" opacity=".6" />
          {dress(wx + 42, i ? '#7fd3ee' : '#ff8fc0')}
        </Win>
      ))}
      <Door x={cx - 36} w={72} h={150} color="#ff8fc0" glass handle="#ffd84d" />
      <path d={`M${cx - 52} ${G + 6} H${cx + 52}`} stroke="#ff4d6d" strokeWidth="10" />
      {[x + 14, x + 326].map((tx) => (
        <g key={tx}>
          <circle cx={tx} cy={G - 64} r="22" fill="#5cc98a" {...ol} />
          <path d={`M${tx} ${G - 42} V${G - 30}`} stroke={OUT} strokeWidth="4" />
          <path d={`M${tx - 14} ${G - 30} H${tx + 14} L${tx + 10} ${G} H${tx - 10} Z`} fill="#fff" {...ol} />
        </g>
      ))}
      <path d={`M${x + 290} 470 l8 -10 l8 10 l-8 10 z`} fill="#ffd84d" {...olThin} className="twinkleSign" />
    </g>
  );
}

export const BUILDINGS: Record<string, (p: { x: number }) => JSX.Element> = {
  home: HomeB, cafe: CafeB, salon: SalonB, playplace: PlayB, diner: DinerB, school: SchoolB, bowling: BowlingB, bikepark: BikeB, boutique: BoutiqueB,
};
export const LOT_W = W;
export { shade };
