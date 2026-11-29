import { star } from '../geometry';
import { OUT } from '../style';

// Eye style index: 0 Round, 1 Sparkly, 2 Happy, 3 Big.
type EyeProps = { cx: number; cy: number; right: boolean; style: number; color: string; skin: string; twin: boolean; sleeping: boolean };

const LASH = { fill: 'none', stroke: OUT, strokeLinecap: 'round', strokeLinejoin: 'round' } as const;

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
  if (style === 2 && !twin) {
    return (
      <>
        <path d={`M${cx - 12} ${cy + 5} Q${cx} ${cy - 10} ${cx + 12} ${cy + 5}`} {...LASH} strokeWidth="4" />
        <path d={`M${cx + s * 11} ${cy + 1} l${s * 5} -4`} {...LASH} strokeWidth="2.6" />
      </>
    );
  }
  const big = style === 3;
  const rx = big ? 15 : 13.5, ry = big ? 18 : 16, ir = big ? 12.5 : 11;
  return (
    <>
      <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill="#fff" stroke={OUT} strokeWidth="2" />
      <circle cx={cx} cy={cy + 2} r={ir} fill={color} />
      <ellipse cx={cx} cy={cy + 7} rx={ir * 0.75} ry={ir * 0.45} fill="#fff" opacity=".28" />
      <circle cx={cx} cy={cy + 2} r={ir * 0.45} fill="#1d0e26" />
      {style === 1 && !twin ? (
        <>
          <path d={star(cx + 4.5, cy - 3, 5.5, 2.2)} fill="#fff" />
          <path d={star(cx - 5, cy + 7, 2.8, 1.1)} fill="#fff" />
        </>
      ) : (
        <>
          <circle cx={cx + 4.5} cy={cy - 3} r={big ? 5 : 4.2} fill="#fff" />
          <circle cx={cx - 4.5} cy={cy + 7} r={big ? 2.4 : 2} fill="#fff" />
          {big && <circle cx={cx + 7} cy={cy + 4} r="1.4" fill="#fff" />}
        </>
      )}
      {twin ? (
        <>
          {/* heavy half-closed lid, slanting down toward the nose */}
          <path d={`M${cx - 17} ${cy - 20} L${cx + 17} ${cy - 20} L${cx + 17} ${cy - (right ? 6 : -2)} L${cx - 17} ${cy - (right ? -2 : 6)} Z`} fill={skin} />
          <path d={`M${cx - 15} ${cy - (right ? -2 : 6)} L${cx + 15} ${cy - (right ? 6 : -2)}`} {...LASH} strokeWidth="4" />
        </>
      ) : (
        <>
          <path d={`M${cx - rx - 1} ${cy - 2} C${cx - rx + 2} ${cy - ry - 2} ${cx + rx - 2} ${cy - ry - 2} ${cx + rx + 1} ${cy - 4}`} {...LASH} strokeWidth="3.8" />
          <path d={`M${cx + s * (rx - 1)} ${cy - 8} l${s * 6} -5 M${cx + s * (rx + 1)} ${cy - 3} l${s * 6} -2`} {...LASH} strokeWidth="2.4" />
        </>
      )}
    </>
  );
}

export function Face(p: { style: number; color: string; skin: string; twin: boolean; sleeping: boolean }) {
  return (
    <>
      {p.twin ? (
        <path d="M60 82 L92 92 M140 82 L108 92" {...LASH} strokeWidth="4" />
      ) : (
        <path d="M64 84 Q76 78 88 83 M136 84 Q124 78 112 83" {...LASH} strokeWidth="2.6" strokeOpacity=".6" />
      )}
      <Eye cx={76} cy={106} right={false} {...p} />
      <Eye cx={124} cy={106} right {...p} />
      <ellipse cx="62" cy="128" rx="10" ry="6" fill="#ff7f9f" opacity={p.twin ? 0.15 : 0.45} />
      <ellipse cx="138" cy="128" rx="10" ry="6" fill="#ff7f9f" opacity={p.twin ? 0.15 : 0.45} />
      <path d="M98 120 q2 2.5 4 0" {...LASH} strokeWidth="2" strokeOpacity=".5" />
      {p.twin ? (
        <path d="M90 134 Q103 138 112 127" {...LASH} strokeWidth="3" />
      ) : p.sleeping ? (
        <path d="M93 132 Q100 137 107 132" {...LASH} strokeWidth="2.8" />
      ) : (
        <>
          <path d="M88 129 Q100 146 112 129 Q100 133 88 129 Z" fill="#8a2a4c" stroke={OUT} strokeWidth="2.2" strokeLinejoin="round" />
          <ellipse cx="100" cy="138" rx="5.5" ry="2.6" fill="#ff8fab" />
        </>
      )}
    </>
  );
}
