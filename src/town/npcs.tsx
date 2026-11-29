// Town characters. Original designs in the same chunky-outline style as the mermaid.
import { OUT, ol, olThin } from '../mermaid/style';

function Eyes({ cx, cy, gap, r = 13, color = '#3a2a6a' }: { cx: number; cy: number; gap: number; r?: number; color?: string }) {
  return (
    <g className="blink" style={{ transformOrigin: `${cx}px ${cy}px` }}>
      {[cx - gap, cx + gap].map((x) => (
        <g key={x}>
          <ellipse cx={x} cy={cy} rx={r} ry={r * 1.15} fill="#fff" stroke={OUT} strokeWidth="2" />
          <circle cx={x} cy={cy + 2} r={r * 0.75} fill={color} />
          <circle cx={x} cy={cy + 2} r={r * 0.35} fill="#1d0e26" />
          <circle cx={x + r * 0.3} cy={cy - r * 0.25} r={r * 0.3} fill="#fff" />
        </g>
      ))}
    </g>
  );
}

/** Ollie the Octopus: café barista. Drawn 170 × 250; the counter hides his lower half. */
export function Octopus({ talking }: { talking: boolean }) {
  const arm = 'M30 150 C6 140 0 110 14 96 C22 90 30 100 24 108 C20 116 30 128 44 132 Z';
  return (
    <svg viewBox="0 0 170 250" className="npcSvg" aria-hidden="true">
      <g className="armL"><path d={arm} fill="#b48cff" {...ol} /></g>
      <g className="armR" transform="translate(170 0) scale(-1 1)"><path d={arm} fill="#b48cff" {...ol} /></g>
      <path d="M30 200 C20 230 10 240 4 250 M60 210 C56 232 50 244 46 250 M110 210 C114 232 120 244 124 250 M140 200 C150 230 160 240 166 250" stroke="#b48cff" strokeWidth="22" strokeLinecap="round" fill="none" />
      <path d="M20 120 C14 52 50 26 85 26 C120 26 156 52 150 120 C148 170 124 210 85 210 C46 210 22 170 20 120 Z" fill="#c9a6ff" {...ol} />
      <path d="M42 70 C52 50 70 42 88 42" fill="none" stroke="#fff" strokeOpacity=".6" strokeWidth="7" strokeLinecap="round" />
      {[[48, 160], [124, 156], [64, 180], [108, 182]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="6" fill="#a37ef0" />)}
      {/* chef hat */}
      <path d="M52 40 C36 34 38 6 60 10 C64 -4 106 -4 110 10 C132 6 134 34 118 40 Z" fill="#fff" {...ol} />
      <rect x="52" y="34" width="66" height="14" rx="4" fill="#fff" {...ol} />
      <Eyes cx={85} cy={110} gap={26} r={15} />
      <ellipse cx="46" cy="138" rx="10" ry="6" fill="#ff7f9f" opacity=".5" />
      <ellipse cx="124" cy="138" rx="10" ry="6" fill="#ff7f9f" opacity=".5" />
      {talking
        ? <path d="M70 142 Q85 166 100 142 Q85 148 70 142 Z" fill="#8a2a4c" stroke={OUT} strokeWidth="2.5" strokeLinejoin="round" />
        : <path d="M72 144 Q85 156 98 144" fill="none" stroke={OUT} strokeWidth="3" strokeLinecap="round" />}
      {/* apron + bow tie */}
      <path d="M50 186 L120 186 L116 210 L54 210 Z" fill="#fff" {...olThin} />
      <path d="M85 180 L70 172 L70 190 Z M85 180 L100 172 L100 190 Z" fill="#ff6fae" {...olThin} />
    </svg>
  );
}

/** Coach Shelly: sea turtle with a cap and whistle. Drawn 210 × 220. */
export function Turtle({ talking }: { talking: boolean }) {
  return (
    <svg viewBox="0 0 210 220" className="npcSvg" aria-hidden="true">
      <g className="armL"><path d="M50 160 C20 170 8 196 20 206 C36 200 52 186 66 172 Z" fill="#8fdc8a" {...ol} /></g>
      <path d="M160 166 C186 176 200 198 188 208 C172 202 158 190 146 176 Z" fill="#8fdc8a" {...ol} />
      {/* shell */}
      <path d="M40 170 C34 100 80 70 120 74 C168 78 196 118 186 176 Z" fill="#4fbf7a" {...ol} />
      <path d="M80 92 L112 84 L134 102 L124 132 L90 134 L72 114 Z M134 102 L170 116 M124 132 L150 168 M90 134 L74 172 M72 114 L46 140" fill="none" stroke={OUT} strokeOpacity=".45" strokeWidth="3" strokeLinejoin="round" />
      <path d="M36 172 L190 172 C190 186 36 186 36 172 Z" fill="#ffe39a" {...ol} />
      {/* head */}
      <g className="npcHead">
        <path d="M24 92 C16 50 46 28 74 34 C104 40 112 74 98 100 C86 122 32 124 24 92 Z" fill="#8fdc8a" {...ol} />
        {/* cap */}
        <path d="M26 56 C30 26 82 18 98 48 Z" fill="#ff6fae" {...ol} />
        <path d="M94 46 C110 44 120 50 122 56 L96 58 Z" fill="#ff6fae" {...ol} />
        <Eyes cx={62} cy={74} gap={17} r={11} color="#2a6a8a" />
        <ellipse cx="38" cy="94" rx="7" ry="4" fill="#ff7f9f" opacity=".5" />
        <ellipse cx="88" cy="94" rx="7" ry="4" fill="#ff7f9f" opacity=".5" />
        {talking
          ? <path d="M54 98 Q63 114 74 98 Q63 102 54 98 Z" fill="#8a2a4c" stroke={OUT} strokeWidth="2" strokeLinejoin="round" />
          : <path d="M54 100 Q63 108 72 100" fill="none" stroke={OUT} strokeWidth="2.6" strokeLinecap="round" />}
      </g>
      {/* whistle */}
      <path d="M70 118 Q76 140 96 150" fill="none" stroke="#ffd84d" strokeWidth="3" />
      <rect x="92" y="144" width="20" height="12" rx="5" fill="#cfd8e3" {...olThin} />
    </svg>
  );
}

/** Chef Pinchy: a crab in a chef hat, behind the diner counter. Drawn 210 × 170. */
export function Crab({ talking }: { talking: boolean }) {
  const claw = 'M40 96 C10 90 2 60 18 46 C26 40 36 44 34 54 L46 50 C46 40 56 36 62 44 C72 58 64 88 52 100 Z';
  return (
    <svg viewBox="0 0 210 170" className="npcSvg" aria-hidden="true">
      <g className="armL"><path d={claw} fill="#ff7a6b" {...ol} /></g>
      <g className="armR" transform="translate(210 0) scale(-1 1)"><path d={claw} fill="#ff7a6b" {...ol} /></g>
      <path d="M40 120 C30 64 180 64 170 120 C166 160 44 160 40 120 Z" fill="#ff8f7f" {...ol} />
      <path d="M62 92 C74 80 92 76 104 76" fill="none" stroke="#fff" strokeOpacity=".55" strokeWidth="7" strokeLinecap="round" />
      {/* eye stalks */}
      {[80, 130].map((x) => <path key={x} d={`M${x} 84 L${x} 54`} stroke={OUT} strokeWidth="9" strokeLinecap="round" />)}
      {[80, 130].map((x) => <path key={x + 1} d={`M${x} 84 L${x} 54`} stroke="#ff8f7f" strokeWidth="4" strokeLinecap="round" />)}
      <Eyes cx={105} cy={48} gap={25} r={14} color="#3a2a6a" />
      {/* chef hat */}
      <path d="M70 26 C54 20 58 -6 80 0 C86 -12 124 -12 130 0 C152 -6 156 20 140 26 Z" fill="#fff" {...ol} transform="translate(0 -6)" />
      <ellipse cx="74" cy="126" rx="10" ry="6" fill="#ff5f8f" opacity=".45" />
      <ellipse cx="136" cy="126" rx="10" ry="6" fill="#ff5f8f" opacity=".45" />
      {talking
        ? <path d="M90 118 Q105 140 120 118 Q105 124 90 118 Z" fill="#8a2a4c" stroke={OUT} strokeWidth="2.5" strokeLinejoin="round" />
        : <path d="M92 120 Q105 132 118 120" fill="none" stroke={OUT} strokeWidth="3" strokeLinecap="round" />}
      <path d="M88 150 L122 150 L118 166 L92 166 Z" fill="#fff" {...olThin} />
    </svg>
  );
}

/** Stella the Seahorse: salon stylist with a curly tail and a comb. Drawn 150 × 300. */
export function Seahorse({ talking }: { talking: boolean }) {
  return (
    <svg viewBox="0 0 150 300" className="npcSvg" aria-hidden="true">
      {/* curly tail */}
      <path d="M70 180 C60 230 40 250 50 276 C58 296 92 292 92 268 C92 252 72 250 70 262" fill="none" stroke={OUT} strokeWidth="26" strokeLinecap="round" />
      <path d="M70 180 C60 230 40 250 50 276 C58 296 92 292 92 268 C92 252 72 250 70 262" fill="none" stroke="#ffb3d1" strokeWidth="19" strokeLinecap="round" />
      {/* body */}
      <path d="M44 110 C36 150 50 196 74 200 C104 204 116 160 104 118 Z" fill="#ffb3d1" {...ol} />
      {[130, 148, 166, 184].map((y) => <path key={y} d={`M56 ${y} Q78 ${y + 8} 100 ${y}`} fill="none" stroke={OUT} strokeOpacity=".3" strokeWidth="3" />)}
      {/* fin */}
      <g className="armR"><path d="M104 140 C130 130 140 150 132 166 C124 160 114 162 104 158 Z" fill="#ffd84d" {...ol} /></g>
      {/* head */}
      <g className="npcHead">
        <path d="M40 76 C30 30 80 14 104 40 C112 50 112 62 106 72 L140 82 C146 90 140 100 130 98 L100 96 C92 120 46 124 40 76 Z" fill="#ffb3d1" {...ol} />
        {/* crest */}
        <path d="M48 40 C40 22 52 10 60 22 C62 8 76 6 76 20 C82 8 96 12 90 28" fill="#ff8fc0" {...ol} />
        <Eyes cx={74} cy={66} gap={0} r={16} color="#8e5bd9" />
        <ellipse cx="60" cy="92" rx="8" ry="5" fill="#ff5f8f" opacity=".45" />
        {talking
          ? <ellipse cx="140" cy="90" rx="6" ry="7" fill="#8a2a4c" stroke={OUT} strokeWidth="2" />
          : <path d="M134 90 L144 90" stroke={OUT} strokeWidth="3" strokeLinecap="round" />}
        <path d="M58 40 C64 34 72 32 78 34" fill="none" stroke="#fff" strokeOpacity=".6" strokeWidth="5" strokeLinecap="round" />
      </g>
      {/* comb in fin */}
      <rect x="118" y="150" width="30" height="10" rx="4" fill="#b48cff" {...olThin} />
    </svg>
  );
}

/** Jade the Jellyfish: boutique owner with a bow and pearl necklace. Drawn 170 × 260. */
export function Jellyfish({ talking }: { talking: boolean }) {
  return (
    <svg viewBox="0 0 170 260" className="npcSvg" aria-hidden="true">
      {[30, 55, 85, 115, 140].map((x, i) => (
        <path key={x} className={i % 2 ? 'armL' : 'armR'} d={`M${x} 130 C${x - 14} 170 ${x + 14} 200 ${x} 250`} fill="none" stroke={OUT} strokeWidth="12" strokeLinecap="round" />
      ))}
      {[30, 55, 85, 115, 140].map((x) => <path key={x + 1} d={`M${x} 130 C${x - 14} 170 ${x + 14} 200 ${x} 250`} fill="none" stroke="#c9b6ff" strokeWidth="6" strokeLinecap="round" />)}
      <path d="M10 130 C10 30 160 30 160 130 C140 120 130 140 112 128 C96 142 76 142 60 128 C44 140 30 120 10 130 Z" fill="#e8c9ff" {...ol} />
      <path d="M34 76 C46 52 70 42 92 42" fill="none" stroke="#fff" strokeOpacity=".7" strokeWidth="8" strokeLinecap="round" />
      <path d="M85 34 C70 14 46 18 50 34 C54 48 74 44 85 34 Z M85 34 C100 14 124 18 120 34 C116 48 96 44 85 34 Z" fill="#ff6fae" {...ol} />
      <Eyes cx={85} cy={92} gap={24} r={13} color="#2a8a7a" />
      <ellipse cx="48" cy="112" rx="9" ry="5" fill="#ff7f9f" opacity=".5" />
      <ellipse cx="122" cy="112" rx="9" ry="5" fill="#ff7f9f" opacity=".5" />
      {talking
        ? <path d="M72 112 Q85 132 98 112 Q85 118 72 112 Z" fill="#8a2a4c" stroke={OUT} strokeWidth="2.5" strokeLinejoin="round" />
        : <path d="M74 114 Q85 124 96 114" fill="none" stroke={OUT} strokeWidth="3" strokeLinecap="round" />}
      {[40, 60, 85, 110, 130].map((x, i) => <circle key={x} cx={x} cy={136 + (i === 2 ? 6 : i % 2 ? 4 : 0)} r="6" fill="#fff" {...olThin} />)}
    </svg>
  );
}
