import { star } from '../geometry';
import { OUT } from '../style';
import { tone } from '../tone';

// Eye style index: 0 Round, 1 Sparkly, 2 Happy, 3 Big, 4 Long Lashes, 5 Wink, 6 Starry, 7 Sleepy.
type EyeProps = { cx: number; cy: number; right: boolean; style: number; color: string; skin: string; twin: boolean; sleeping: boolean };

const LASH = { fill: 'none', stroke: OUT, strokeLinecap: 'round', strokeLinejoin: 'round' } as const;

function ClosedEye({ cx, cy, s }: { cx: number; cy: number; s: number }) {
  return (
    <>
      <path d={`M${cx - 12} ${cy + 5} Q${cx} ${cy - 10} ${cx + 12} ${cy + 5}`} {...LASH} strokeWidth="4" />
      <path d={`M${cx + s * 11} ${cy + 1} l${s * 5} -4`} {...LASH} strokeWidth="2.6" />
    </>
  );
}

function Eye({ cx, cy, right, style, color, skin, twin, sleeping }: EyeProps) {
  const s = right ? 1 : -1; // outer corner direction
  if (sleeping) {
    return (
      <>
        <path d={`M${cx - 12} ${cy} Q${cx} ${cy + 10} ${cx + 12} ${cy}`} {...LASH} strokeWidth="3.4" />
        <path d={`M${cx + s * 11} ${cy + 1} l${s * 5} 3`} {...LASH} strokeWidth="2.6" />
      </>
    );
  }
  if (!twin && (style === 2 || (style === 5 && right))) return <ClosedEye cx={cx} cy={cy} s={s} />;
  const big = style === 3 || style === 6;
  const iris = `ir${color.replace(/[^a-z0-9]/gi, '')}`;
  const rx = big ? 17 : 15.5, ry = big ? 20.5 : 18.5, ir = big ? 14.5 : 13;
  return (
    <>
      {/* gem eye: deep at the top, glowing at the bottom, like Nate's paintings */}
      <defs>
        <linearGradient id={iris} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={tone(color, -0.55)} />
          <stop offset=".45" stopColor={color} />
          <stop offset="1" stopColor={tone(color, 0.55)} />
        </linearGradient>
      </defs>
      <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill="#fff" stroke={OUT} strokeWidth="2" />
      <ellipse cx={cx} cy={cy + 1.5} rx={ir} ry={ir * 1.08} fill={`url(#${iris})`} />
      <ellipse cx={cx} cy={cy + 1.5} rx={ir} ry={ir * 1.08} fill="none" stroke={tone(color, -0.6)} strokeWidth="1.4" />
      <path d={`M${cx - ir * 0.7} ${cy + 6} Q${cx} ${cy + ir + 1} ${cx + ir * 0.7} ${cy + 6}`} fill="none" stroke="#fff" strokeWidth="2" opacity=".55" strokeLinecap="round" />
      {style === 6 && !twin
        ? <path d={star(cx, cy + 1, ir * 0.62, ir * 0.27)} fill={tone(color, -0.75)} />
        : <ellipse cx={cx} cy={cy} rx={ir * 0.42} ry={ir * 0.5} fill={tone(color, -0.75)} />}
      {style === 1 && !twin ? (
        <>
          <path d={star(cx + 4.5, cy - 3, 5.5, 2.2)} fill="#fff" />
          <path d={star(cx - 5, cy + 7, 2.8, 1.1)} fill="#fff" />
        </>
      ) : (
        <>
          <ellipse cx={cx + 4} cy={cy - 4} rx={big ? 5.6 : 5} ry={big ? 6.4 : 5.8} fill="#fff" />
          <path d={star(cx - 4.5, cy + 5.5, 3.6, 1.3)} fill="#fff" />
          <circle cx={cx + 6} cy={cy + 6} r="1.4" fill="#fff" opacity=".9" />
          {big && <circle cx={cx + 7} cy={cy + 4} r="1.4" fill="#fff" />}
        </>
      )}
      {twin ? (
        <>
          {/* heavy half-closed lid, slanting down toward the nose */}
          <path d={`M${cx - 17} ${cy - 20} L${cx + 17} ${cy - 20} L${cx + 17} ${cy - (right ? 6 : -2)} L${cx - 17} ${cy - (right ? -2 : 6)} Z`} fill={skin} />
          <path d={`M${cx - 15} ${cy - (right ? -2 : 6)} L${cx + 15} ${cy - (right ? 6 : -2)}`} {...LASH} strokeWidth="4" />
        </>
      ) : style === 7 ? (
        <>
          {/* sleepy: soft lid over the top third */}
          <path d={`M${cx - rx - 2} ${cy - ry - 4} H${cx + rx + 2} V${cy - 5} C${cx + 8} ${cy - 1} ${cx - 8} ${cy - 1} ${cx - rx - 2} ${cy - 5} Z`} fill={skin} />
          <path d={`M${cx - rx} ${cy - 5} C${cx - 8} ${cy - 1} ${cx + 8} ${cy - 1} ${cx + rx} ${cy - 5}`} {...LASH} strokeWidth="3.6" />
          <path d={`M${cx + s * rx} ${cy - 5} l${s * 6} -2`} {...LASH} strokeWidth="2.4" />
        </>
      ) : (
        <>
          <path d={`M${cx - rx - 1} ${cy - 2} C${cx - rx + 2} ${cy - ry - 2} ${cx + rx - 2} ${cy - ry - 2} ${cx + rx + 1} ${cy - 4}`} {...LASH} strokeWidth="3.8" />
          <path d={`M${cx + s * (rx - 1)} ${cy - 8} l${s * 6} -5 M${cx + s * (rx + 1)} ${cy - 3} l${s * 6} -2`} {...LASH} strokeWidth="2.4" />
          {/* soft lower lashes */}
          <path d={`M${cx - rx * 0.55} ${cy + ry - 1} Q${cx} ${cy + ry + 2.5} ${cx + rx * 0.55} ${cy + ry - 1}`} fill="none" stroke={OUT} strokeWidth="1.4" strokeOpacity=".35" strokeLinecap="round" />
          <path d={`M${cx + s * rx * 0.75} ${cy + ry - 4} l${s * 3} 2`} stroke={OUT} strokeWidth="1.4" strokeOpacity=".45" strokeLinecap="round" />
          {style === 4 && <path d={`M${cx + s * (rx - 5)} ${cy - 13} l${s * 5} -8 M${cx} ${cy - ry - 1} l${s * 1} -8 M${cx - s * 6} ${cy - ry} l${-s * 2} -7`} {...LASH} strokeWidth="2.4" />}
        </>
      )}
    </>
  );
}

function Brows({ kind }: { kind: string }) {
  switch (kind) {
    case 'angry': return <path d="M60 82 L92 92 M140 82 L108 92" {...LASH} strokeWidth="4" />;
    case 'thick': return <path d="M63 84 Q76 77 89 82 M137 84 Q124 77 111 82" {...LASH} strokeWidth="5" strokeOpacity=".75" />;
    case 'arched': return <path d="M64 86 Q72 74 88 80 M136 86 Q128 74 112 80" {...LASH} strokeWidth="2.8" strokeOpacity=".65" />;
    case 'straight': return <path d="M65 82 L88 81 M135 82 L112 81" {...LASH} strokeWidth="3.4" strokeOpacity=".65" />;
    case 'none': return null;
    default: return <path d="M64 84 Q76 78 88 83 M136 84 Q124 78 112 83" {...LASH} strokeWidth="2.6" strokeOpacity=".6" />;
  }
}

function Heart({ x, y, r }: { x: number; y: number; r: number }) {
  return <path d={`M${x} ${y + r} C${x - r * 1.6} ${y} ${x - r} ${y - r} ${x} ${y - r * 0.3} C${x + r} ${y - r} ${x + r * 1.6} ${y} ${x} ${y + r} Z`} fill="#ff6f9f" />;
}

function Cheeks({ kind, twin }: { kind: string; twin: boolean }) {
  const pts: [number, number][] = [[62, 128], [138, 128]];
  switch (kind) {
    case 'none': return twin ? <>{pts.map(([x, y]) => <ellipse key={x} cx={x} cy={y} rx="10" ry="6" fill="#ff7f9f" opacity=".15" />)}</> : null;
    case 'rosy': return <>{pts.map(([x, y]) => <ellipse key={x} cx={x} cy={y} rx="14" ry="9" fill="#ff6f8f" opacity=".5" />)}</>;
    case 'freckles': return (
      <>
        {pts.map(([x, y]) => <ellipse key={x} cx={x} cy={y} rx="10" ry="6" fill="#ff7f9f" opacity=".3" />)}
        {pts.flatMap(([x, y]) => [[-6, -3], [0, 1], [6, -2], [-3, 5], [4, 5]].map(([dx, dy], i) => <circle key={`${x}${i}`} cx={x + dx} cy={y + dy} r="1.4" fill="#a0603c" />))}
      </>
    );
    case 'hearts': return <>{pts.map(([x, y]) => <Heart key={x} x={x} y={y} r={6} />)}</>;
    case 'stars': return <>{pts.map(([x, y]) => <path key={x} d={star(x, y, 7, 3)} fill="#ffd84d" stroke={OUT} strokeWidth="1" />)}</>;
    default: return (
      <>
        {pts.map(([x, y]) => <ellipse key={x} cx={x} cy={y} rx="13" ry="8" fill="#ff8fab" opacity=".42" />)}
        {pts.map(([x, y]) => <g key={`d${x}`}><circle cx={x - 4} cy={y - 1} r="1.3" fill="#fff" opacity=".85" /><circle cx={x + 1} cy={y - 2.5} r="1" fill="#fff" opacity=".75" /></g>)}
      </>
    );
  }
}

function Mouth({ kind, lip, sleeping }: { kind: string; lip: string; sleeping: boolean }) {
  if (kind === 'smirk') return <path d="M90 134 Q103 138 112 127" {...LASH} strokeWidth="3" />;
  if (sleeping) return <path d="M93 132 Q100 137 107 132" fill="none" stroke={lip} strokeWidth="2.8" strokeLinecap="round" />;
  const mouthFill = '#8a2a4c';
  switch (kind) {
    case 'grin': return (
      <>
        <path d="M84 127 Q100 150 116 127 Q100 131 84 127 Z" fill={mouthFill} stroke={lip} strokeWidth="2.6" strokeLinejoin="round" />
        <path d="M88 129 Q100 133 112 129 L111 133 Q100 136 89 133 Z" fill="#fff" />
      </>
    );
    case 'cute': return (
      <>
        <path d="M91 129 Q100 142 109 129 Q100 133 91 129 Z" fill="#8a2a4c" stroke={lip} strokeWidth="2.2" strokeLinejoin="round" />
        <ellipse cx="100" cy="136" rx="4" ry="2" fill="#ff8fab" />
      </>
    );
    case 'cat': return <path d="M90 130 Q95 136 100 131 Q105 136 110 130" fill="none" stroke={lip} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />;
    case 'o': return <ellipse cx="100" cy="133" rx="5" ry="6" fill={mouthFill} stroke={lip} strokeWidth="2.6" />;
    case 'tongue': return (
      <>
        <path d="M88 129 Q100 142 112 129 Q100 133 88 129 Z" fill={mouthFill} stroke={lip} strokeWidth="2.4" strokeLinejoin="round" />
        <path d="M100 134 C98 144 110 146 108 134 Z" fill="#ff8fab" stroke={OUT} strokeWidth="1.6" />
      </>
    );
    default: return <path d="M93 130 Q100 137 107 130" fill="none" stroke={lip} strokeWidth="3" strokeLinecap="round" />;
  }
}

export function Face(p: { style: number; color: string; skin: string; twin: boolean; sleeping: boolean; brows?: string; cheeks?: string; mouth?: string; lip?: string }) {
  const { brows = 'soft', cheeks = 'blush', mouth = 'smile', lip = '#D0587A', ...eye } = p;
  return (
    <>
      <Brows kind={brows} />
      <Eye cx={76} cy={106} right={false} {...eye} />
      <Eye cx={124} cy={106} right {...eye} />
      <Cheeks kind={cheeks} twin={p.twin} />
      <ellipse cx="100" cy="121" rx="1.8" ry="1.3" fill="#c47a7a" opacity=".55" />
      <Mouth kind={mouth} lip={lip} sleeping={p.sleeping} />
    </>
  );
}
