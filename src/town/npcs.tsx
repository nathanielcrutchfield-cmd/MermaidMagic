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
