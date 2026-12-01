// Sea-floor scenery behind the Lagoon screen: coral, kelp, shells, a smiling starfish; moon and stars at bedtime.
import { OUT, ol, olThin } from '../mermaid/style';
import { star } from '../mermaid/geometry';

export function LagoonScene({ night }: { night: boolean }) {
  return (
    <svg className="lagoonScene" viewBox="0 0 1000 700" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      {night && (
        <g>
          <path d="M130 70 a60 60 0 1 0 60 90 a48 48 0 1 1 -60 -90 z" fill="#fff3a8" {...ol} />
          {[[300, 60], [520, 40], [700, 90], [860, 50], [420, 150], [900, 200], [80, 260], [640, 210]].map(([x, y], i) => (
            <path key={i} className="tw" style={{ animationDelay: `${i * 0.3}s` }} d={star(x, y, i % 2 ? 9 : 6, i % 2 ? 4 : 2.6)} fill={['#fff', '#ffe27a', '#ffc2da'][i % 3]} />
          ))}
        </g>
      )}
      {/* far reef city */}
      {[[40, 380, 110], [150, 420, 80], [780, 360, 130], [900, 410, 90]].map(([x, y, h], i) => (
        <g key={i} opacity=".25"><rect x={x} y={y} width="80" height={h + 400} rx="40" fill={night ? '#a9a6f0' : '#ffffff'} /></g>
      ))}
      <path d="M0 600 C200 560 400 610 600 585 C780 565 900 600 1000 590 V700 H0 Z" fill={night ? '#e8d8f6' : '#fdebc9'} {...ol} />
      {[[60, 600, '#ff9ccb'], [890, 596, '#8cc4ff'], [160, 610, '#c9b2ff']].map(([x, y, c], i) => (
        <path key={i} d={`M${x} ${y} c-6 -40 8 -44 0 -80 M${x} ${Number(y) - 40} c14 -10 22 -8 28 -26 M${x} ${Number(y) - 30} c-16 -8 -24 -6 -28 -24`} fill="none" stroke={String(c)} strokeWidth="14" strokeLinecap="round" />
      ))}
      {[[30, 600], [960, 600], [110, 605]].map(([x, y], i) => (
        <path key={i} className="sway" style={{ transformOrigin: `${x}px ${y}px`, animationDelay: `${i * 0.5}s` }} d={`M${x} ${y} C${x - 18} ${y - 50} ${x + 18} ${y - 90} ${x} ${y - 150} C${x + 14} ${y - 90} ${x - 6} ${y - 50} ${x + 12} ${y} Z`} fill="#8fdcb0" {...olThin} />
      ))}
      <g transform="translate(250 640)">
        <path d={star(0, 0, 30, 15)} fill="#ffb0c8" {...ol} />
        <path d="M-10 -2 q4 -5 8 0 M4 -2 q4 -5 8 0" fill="none" stroke={OUT} strokeWidth="2" strokeLinecap="round" /><path d="M-3 6 q4 4 8 0" fill="none" stroke={OUT} strokeWidth="2" strokeLinecap="round" />
      </g>
      <path d="M720 650 c-30 0 -40 -40 0 -46 c40 6 30 46 0 46 z" fill="#d9c9ff" {...ol} />
      {[-14, -5, 5, 14].map((d) => <path key={d} d={`M720 648 L${720 + d} 610`} stroke={OUT} strokeOpacity=".3" strokeWidth="2" />)}
      {[[420, 660], [560, 650], [840, 655]].map(([x, y], i) => <ellipse key={i} cx={x} cy={y} rx="14" ry="8" fill="#fff" {...olThin} />)}
    </svg>
  );
}
