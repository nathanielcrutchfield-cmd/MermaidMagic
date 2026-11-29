import { star } from '../geometry';

// Eye style index: 0 Round, 1 Sparkly, 2 Happy, 3 Big.
type EyeProps = { cx: number; cy: number; right: boolean; style: number; color: string; skin: string; twin: boolean; sleeping: boolean };

function Eye({ cx, cy, right, style, color, skin, twin, sleeping }: EyeProps) {
  if (twin) {
    // Narrowed, half-lidded eyes
    return (
      <>
        <circle cx={cx} cy={cy} r="5.5" fill="#fff" />
        <circle cx={cx} cy={cy + 1} r="3.8" fill={color} />
        <circle cx={cx} cy={cy + 1} r="1.8" fill="#1b1030" />
        <rect x={cx - 7} y={cy - 9} width="14" height="8" fill={skin} />
        <path d={`M${cx - 6.5} ${cy - 1} L${cx + 6.5} ${cy - 1}`} stroke="#2a1b3d" strokeWidth="2.2" strokeLinecap="round" />
      </>
    );
  }
  if (sleeping) return <path d={`M${cx - 5} ${cy - 1} Q${cx} ${cy + 4} ${cx + 5} ${cy - 1}`} stroke="#3a2a4a" strokeWidth="2.6" fill="none" strokeLinecap="round" />;
  if (style === 2) return <path d={`M${cx - 5} ${cy + 2} Q${cx} ${cy - 5} ${cx + 5} ${cy + 2}`} stroke="#3a2a4a" strokeWidth="2.8" fill="none" strokeLinecap="round" />;

  const lash = (
    <>
      <path d={`M${cx - 5} ${cy - 11} Q${cx} ${cy - 14} ${cx + 5} ${cy - 11}`} stroke="#8a6a5a" strokeWidth="1.6" fill="none" strokeLinecap="round" opacity=".7" />
      <path d={`M${right ? cx + 5.5 : cx - 5.5} ${cy - 2} l${right ? 2.5 : -2.5} -1.5`} stroke="#3a2a4a" strokeWidth="1.6" strokeLinecap="round" />
    </>
  );
  if (style === 3) {
    return (
      <>
        <ellipse cx={cx} cy={cy} rx="6.5" ry="8" fill="#fff" />
        <ellipse cx={cx} cy={cy + 1} rx="5.5" ry="7" fill={color} />
        <ellipse cx={cx} cy={cy + 1.5} rx="2.6" ry="3.4" fill="#1b1030" />
        <circle cx={cx + 2} cy={cy - 2.5} r="2.2" fill="#fff" />
        <circle cx={cx - 2} cy={cy + 3.5} r="1.1" fill="#fff" />
        {lash}
      </>
    );
  }
  return (
    <>
      <circle cx={cx} cy={cy} r="6" fill="#fff" />
      <circle cx={cx} cy={cy + 0.5} r="4.3" fill={color} />
      <circle cx={cx} cy={cy + 0.5} r="2" fill="#1b1030" />
      {style === 1 ? (
        <>
          <path d={star(cx + 1.8, cy - 1.8, 2.6, 1)} fill="#fff" />
          <circle cx={cx - 2} cy={cy + 2.4} r=".9" fill="#fff" />
        </>
      ) : (
        <circle cx={cx + 1.6} cy={cy - 1.6} r="1.4" fill="#fff" />
      )}
      {lash}
    </>
  );
}

export function Face(p: { style: number; color: string; skin: string; twin: boolean; sleeping: boolean }) {
  return (
    <>
      <Eye cx={88} cy={68} right={false} {...p} />
      <Eye cx={112} cy={68} right {...p} />
      {p.twin ? (
        <>
          {/* angled brows + smirk */}
          <path d="M81 57 L94 61 M119 57 L106 61" stroke="#2a1b3d" strokeWidth="3" strokeLinecap="round" />
          <path d="M92 84 Q101 86 109 79" stroke="#5a2a4a" strokeWidth="2.6" fill="none" strokeLinecap="round" />
        </>
      ) : (
        <>
          <circle cx="81" cy="78" r="5" fill="#ff8fb3" opacity=".45" />
          <circle cx="119" cy="78" r="5" fill="#ff8fb3" opacity=".45" />
          <path d="M98.5 74 q1.5 2 3 0" stroke="#c08070" strokeWidth="1.4" fill="none" strokeLinecap="round" />
          <path d={`M92 82 Q100 ${p.sleeping ? 86 : 90} 108 82`} stroke="#d0587a" strokeWidth="2.6" fill="none" strokeLinecap="round" />
        </>
      )}
    </>
  );
}
