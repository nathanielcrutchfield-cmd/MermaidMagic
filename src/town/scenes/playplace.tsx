// The Splash Play Place drawings (1600 × 900).
import { OUT, ol, olThin } from '../../mermaid/style';
import { Fish, SceneSvg } from './common';
import { Mobile, Shadow } from './decor';

const BALL_COLORS = ['#ff6b6b', '#5aa9ff', '#ffd84d', '#9be87a', '#ff8fc0', '#b48cff'];
const balls = (x0: number, x1: number, y: number, rows: number, seed: number) => {
  const out: JSX.Element[] = [];
  for (let r = 0; r < rows; r++) for (let x = x0 + (r % 2) * 18; x < x1; x += 36) {
    const i = (Math.round(x) + r * 7 + seed) % BALL_COLORS.length;
    out.push(<circle key={`${r}-${x}`} cx={x} cy={y + r * 26} r="19" fill={BALL_COLORS[i]} {...olThin} />);
  }
  return out;
};

export function PlayBack() {
  return (
    <SceneSvg>
      <defs>
        <linearGradient id="playWall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#c9b6ff" /><stop offset="1" stopColor="#ffc6e6" /></linearGradient>
        <pattern id="playPad" width="90" height="90" patternUnits="userSpaceOnUse"><path d="M45 0 L90 45 L45 90 L0 45 Z" fill="none" stroke="#fff" strokeOpacity=".3" strokeWidth="3" /></pattern>
        <clipPath id="playPort1"><circle cx="800" cy="130" r="70" /></clipPath>
        <clipPath id="playPort2"><circle cx="1060" cy="130" r="70" /></clipPath>
      </defs>
      <rect width="1600" height="770" fill="url(#playWall)" />
      <rect width="1600" height="770" fill="url(#playPad)" />
      {/* portholes */}
      {[[800, 'playPort1'], [1060, 'playPort2']].map(([x, id], i) => (
        <g key={id}>
          <g clipPath={`url(#${id})`}>
            <rect x={Number(x) - 80} y="50" width="160" height="160" fill="#3fa9d8" />
            <Fish x={Number(x)} y={130 + i * 10} color={i ? '#ff8fab' : '#ffd84d'} flip={!!i} delay={i} />
          </g>
          <circle cx={x} cy="130" r="70" fill="none" stroke="#ffd84d" strokeWidth="16" />
          <circle cx={x} cy="130" r="79" fill="none" stroke={OUT} strokeWidth="3" />
          <circle cx={x} cy="130" r="62" fill="none" stroke={OUT} strokeWidth="3" />
        </g>
      ))}
      {/* rainbow mural */}
      {['#ff6b6b', '#ffa53b', '#ffd84d', '#9be87a', '#5aa9ff', '#b48cff'].map((c, i) => <path key={c} d={`M${1230 + i * 14} 330 A${180 - i * 14} ${180 - i * 14} 0 0 1 ${1590 - i * 14} 330`} fill="none" stroke={c} strokeWidth="14" />)}
      <path d="M1200 330 c10 -30 50 -30 60 0 c20 -10 40 10 30 20 h-100 c-14 -10 -4 -24 10 -20 z" fill="#fff" {...olThin} />
      <path d="M1540 330 c10 -30 50 -30 60 0 v20 h-80 c-14 -10 -4 -24 20 -20 z" fill="#fff" {...olThin} />
      <Mobile x={930} />
      {/* banner of flags */}
      <path d="M560 40 Q800 110 1180 40" fill="none" stroke={OUT} strokeWidth="3" />
      {Array.from({ length: 9 }, (_, i) => { const x = 590 + i * 66; const y = 50 + Math.sin((i / 8) * Math.PI) * 32; return <path key={i} d={`M${x} ${y} l40 4 l-22 40 z`} fill={BALL_COLORS[i % 6]} {...olThin} />; })}
      {/* climbing wall */}
      <rect x="40" y="40" width="340" height="740" rx="20" fill="#7fd3ee" {...ol} />
      <path d="M40 260 H380 M40 520 H380 M210 40 V780" stroke="#fff" strokeOpacity=".35" strokeWidth="4" />
      {[[90, 110], [180, 90], [300, 130], [120, 220], [250, 240], [330, 300], [80, 350], [200, 380], [310, 440], [110, 480], [240, 520], [150, 600], [300, 620], [80, 690], [220, 700], [330, 740]].map(([x, y], i) => (
        <path key={i} d={`M${x - 18} ${y} C${x - 22} ${y - 20} ${x + 12} ${y - 24} ${x + 18} ${y - 6} C${x + 24} ${y + 14} ${x - 10} ${y + 22} ${x - 18} ${y} Z`} fill={BALL_COLORS[i % 6]} {...olThin} />
      ))}
      <text x="210" y="30" textAnchor="middle" fontSize="0">wall</text>
      {/* padded wall cushions */}
      {['#ff8fc0', '#ffd84d', '#7fd3ee', '#9be87a', '#b48cff', '#ff8fc0', '#ffd84d'].map((c, i) => <rect key={i} x={520 + i * 100} y="690" width="92" height="80" rx="22" fill={c} {...ol} />)}
      {/* slide tower + chute */}
      <path d="M420 290 V880 M490 290 V880" stroke="#ff8fc0" strokeWidth="14" strokeLinecap="round" />
      <path d="M420 290 V880 M490 290 V880" stroke={OUT} strokeWidth="3" fill="none" />
      {[350, 430, 510, 590, 670, 750, 830].map((y) => <path key={y} d={`M420 ${y} H490`} stroke={OUT} strokeWidth="9" strokeLinecap="round" />)}
      <rect x="400" y="270" width="250" height="34" rx="12" fill="#ffd84d" {...ol} />
      <path d="M612 300 C700 330 760 420 820 560 C860 650 900 760 1010 820 L1010 860 C880 800 820 690 780 580 C730 450 680 360 612 340 Z" fill="#ff8f6b" {...ol} />
      <path d="M630 318 C700 350 750 430 800 560 C840 660 880 770 1000 830" fill="none" stroke="#fff" strokeOpacity=".5" strokeWidth="8" strokeLinecap="round" />
      {/* trampoline */}
      <path d="M1020 815 L1000 880 M1190 815 L1210 880 M1105 830 V885" stroke={OUT} strokeWidth="9" strokeLinecap="round" />
      <ellipse cx="1105" cy="805" rx="110" ry="30" fill="#ffd84d" {...ol} />
      <ellipse cx="1105" cy="803" rx="90" ry="20" fill="#4b5bd6" {...olThin} className="trampMat" />
      {/* coach's bench */}
      <rect x="1250" y="390" width="250" height="26" rx="10" fill="#ffc46b" {...ol} />
      <path d="M1275 416 V470 M1475 416 V470" stroke={OUT} strokeWidth="9" strokeLinecap="round" />
      {/* floor mats */}
      <rect y="770" width="1600" height="130" fill="#ffe6a8" />
      {Array.from({ length: 16 }, (_, i) => <rect key={i} x={i * 100} y="770" width="100" height="130" fill={['#ffd0e0', '#d6f0ff', '#e0ffd6', '#fff0b3'][i % 4]} stroke={OUT} strokeOpacity=".25" strokeWidth="3" />)}
      <path d="M0 770 H1600" stroke={OUT} strokeWidth="3" />
      {Array.from({ length: 16 }, (_, i) => <circle key={i} cx={i * 100 + 50} cy="770" r="12" fill={['#ffd0e0', '#d6f0ff', '#e0ffd6', '#fff0b3'][(i + 1) % 4]} stroke={OUT} strokeOpacity=".25" strokeWidth="3" />)}
      <rect y="770" width="1600" height="40" fill="#2a0f3a" opacity=".07" />
      {/* foam blocks + teddy */}
      {[[70, 720, '#ff6b6b'], [150, 720, '#5aa9ff'], [110, 660, '#ffd84d'], [230, 740, '#9be87a']].map(([x, y, c], i) => (
        <g key={i}><rect x={x} y={y} width="70" height="60" rx="10" fill={String(c)} {...ol} /><text x={Number(x) + 35} y={Number(y) + 42} textAnchor="middle" fontSize="32" fontWeight="800" fill="#fff">{'ABCD'[i]}</text></g>
      ))}
      <g>
        <circle cx="330" cy="742" r="34" fill="#c98b4a" {...ol} /><circle cx="330" cy="696" r="26" fill="#c98b4a" {...ol} />
        <circle cx="310" cy="676" r="10" fill="#c98b4a" {...ol} /><circle cx="350" cy="676" r="10" fill="#c98b4a" {...ol} />
        <circle cx="322" cy="694" r="3" fill={OUT} /><circle cx="338" cy="694" r="3" fill={OUT} /><ellipse cx="330" cy="704" rx="7" ry="5" fill="#e8c9a0" {...olThin} />
        <path d="M318 724 l12 8 l12 -8" fill="#ff6fae" stroke={OUT} strokeWidth="1.5" />
      </g>
      <Shadow x={1105} y={882} w={240} h={12} />
      <Shadow x={455} y={880} w={110} h={10} />
      <Shadow x={1405} y={892} w={400} h={10} />
      {/* ball pit (back half) */}
      <rect x="1220" y="640" width="370" height="140" rx="20" fill="#5aa9ff" {...ol} />
      {balls(1240, 1580, 660, 2, 3)}
    </SceneSvg>
  );
}

/** Drawn on top of the mermaid: the front of the ball pit, so she sinks in. */
export function PlayOver() {
  return (
    <SceneSvg>
      {balls(1236, 1586, 728, 2, 1)}
      <path d="M1210 760 H1600 V900 H1210 Z" fill="#ff8fc0" {...ol} />
      {[1260, 1340, 1420, 1500, 1570].map((x) => <circle key={x} cx={x} cy="830" r="20" fill="#fff" fillOpacity=".6" {...olThin} />)}
      <rect x="1200" y="748" width="400" height="26" rx="12" fill="#ffd84d" {...ol} />
    </SceneSvg>
  );
}
