// One building on the town map, drawn from a few settings (colour, roof shape, icon).
import { OUT, ol, olThin } from '../mermaid/style';
import type { MapPlace } from '../content/places';

function Roof({ p, cx }: { p: MapPlace; cx: number }) {
  const c = p.roofColor;
  switch (p.roof) {
    case 'shell':
      return (
        <g>
          <path d={`M${cx - 160} 480 C${cx - 170} 330 ${cx + 170} 330 ${cx + 160} 480 Z`} fill={c} {...ol} />
          {[-120, -70, -24, 24, 70, 120].map((d) => <path key={d} d={`M${cx} 478 L${cx + d} ${370 + Math.abs(d) * 0.35}`} stroke={OUT} strokeOpacity=".3" strokeWidth="4" />)}
        </g>
      );
    case 'dome':
      return (
        <g>
          <path d={`M${cx - 150} 480 C${cx - 150} 320 ${cx + 150} 320 ${cx + 150} 480 Z`} fill={c} {...ol} />
          <path d={`M${cx - 110} 470 C${cx - 100} 380 ${cx - 40} 350 ${cx} 350`} fill="none" stroke="#fff" strokeOpacity=".5" strokeWidth="10" strokeLinecap="round" />
          <circle cx={cx} cy="318" r="14" fill="#ffd84d" {...ol} />
        </g>
      );
    case 'wave':
      return <path d={`M${cx - 160} 480 L${cx - 150} 370 C${cx - 110} 330 ${cx - 80} 400 ${cx - 40} 360 C${cx} 320 ${cx + 30} 400 ${cx + 70} 360 C${cx + 110} 320 ${cx + 140} 380 ${cx + 150} 370 L${cx + 160} 480 Z`} fill={c} {...ol} />;
    case 'tent':
      return (
        <g>
          <path d={`M${cx - 160} 480 L${cx} 300 L${cx + 160} 480 Z`} fill={c} {...ol} />
          {[-100, -40, 20, 80].map((d) => <path key={d} d={`M${cx} 300 L${cx + d} 480 L${cx + d + 30} 480 Z`} fill="#fff" fillOpacity=".7" />)}
          <path d={`M${cx} 300 V262`} stroke={OUT} strokeWidth="4" />
          <path d={`M${cx} 262 l34 10 l-34 10 z`} fill="#ff6fae" {...olThin} className="flag" />
        </g>
      );
    default:
      return (
        <g>
          <path d={`M${cx - 165} 485 L${cx} 330 L${cx + 165} 485 Z`} fill={c} {...ol} />
          <path d={`M${cx - 120} 470 L${cx} 360`} stroke="#fff" strokeOpacity=".45" strokeWidth="9" strokeLinecap="round" />
        </g>
      );
  }
}

export function Building({ p }: { p: MapPlace }) {
  const cx = p.x + 150;
  return (
    <g className={p.open ? '' : 'closed'}>
      <ellipse cx={cx} cy="748" rx="170" ry="18" fill="#000" opacity=".12" />
      <rect x={p.x + 10} y="460" width="280" height="285" rx="22" fill={p.color} {...ol} />
      {[cx - 75, cx + 75].map((x) => (
        <g key={x}>
          <circle cx={x} cy="590" r="32" fill="#9fe3ff" {...ol} />
          <path d={`M${x - 16} ${578} L${x - 4} ${570}`} stroke="#fff" strokeWidth="6" strokeLinecap="round" />
        </g>
      ))}
      <path d={`M${cx - 42} 745 L${cx - 42} 672 C${cx - 42} 620 ${cx + 42} 620 ${cx + 42} 672 L${cx + 42} 745 Z`} fill={p.open ? '#ffb86b' : '#c8bcd6'} {...ol} />
      <circle cx={cx + 26} cy="700" r="5" fill={OUT} />
      <Roof p={p} cx={cx} />
      <circle cx={cx} cy="420" r="44" fill="#fff" {...ol} />
      <text x={cx} y="438" textAnchor="middle" fontSize="48">{p.icon}</text>
      <rect x={cx - 115} y="490" width="230" height="44" rx="22" fill="#fff" {...ol} />
      <text x={cx} y="521" textAnchor="middle" fontSize="26" fontWeight="800" fill={OUT}>{p.name}</text>
      {!p.open && (
        <g transform={`rotate(-8 ${cx} 640)`}>
          <rect x={cx - 95} y="615" width="190" height="46" rx="10" fill="#ffd84d" {...ol} />
          <text x={cx} y="647" textAnchor="middle" fontSize="24" fontWeight="800" fill={OUT}>Coming soon!</text>
        </g>
      )}
    </g>
  );
}
