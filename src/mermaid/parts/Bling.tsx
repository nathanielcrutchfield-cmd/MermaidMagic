// Tail bling: bands worn around the narrow part of the tail, just above the fin.
// Drawn around (0,0) at the size of her tail; Mermaid.tsx places it at (100, 280).
import { OUT } from '../style';
import { star } from '../geometry';

const line = { stroke: OUT, strokeWidth: 1.4, strokeLinejoin: 'round', strokeLinecap: 'round' } as const;
const BAND = 'M-12 -4 Q0 -1 12 -4 L12 4 Q0 7 -12 4 Z';

export function TailBling({ kind }: { kind: string }) {
  switch (kind) {
    case 'fins-sneakers': // Bow Band
      return (
        <g>
          <path d={BAND} fill="#ff8fc0" {...line} />
          <path d="M0 1 C-5 -8 -14 -7 -13 0 C-12 7 -5 6 0 1 Z" fill="#ff6fae" {...line} />
          <path d="M0 1 C5 -8 14 -7 13 0 C12 7 5 6 0 1 Z" fill="#ff6fae" {...line} />
          <path d="M-2 3 l-4 9 M2 3 l4 9" stroke="#ff6fae" strokeWidth="2.6" strokeLinecap="round" />
          <circle cx="0" cy="1" r="2.8" fill="#ffc2da" {...line} />
        </g>
      );
    case 'fins-sparkle': // Sparkle Cuff
      return (
        <g>
          <path d="M-12.5 -6 Q0 -3 12.5 -6 L12.5 6 Q0 9 -12.5 6 Z" fill="#ffd84d" {...line} />
          <path d="M-12 -1.5 Q0 1.5 12 -1.5" fill="none" stroke="#fff" strokeWidth="1.4" opacity=".8" />
          {[-7, 0, 7].map((x) => <path key={x} d={star(x, 1.5, 3.6, 1.5)} fill={x ? '#ff8fc0' : '#7fd3ee'} {...line} strokeWidth={0.9} />)}
        </g>
      );
    case 'fins-boots': // Pearl Anklet
      return (
        <g>
          {[-10, -6, -2, 2, 6, 10].map((x) => <circle key={x} cx={x} cy={-1 + Math.abs(x) * -0.08 + 2} r="2.4" fill="#fff" {...line} strokeWidth={1} />)}
          <path d="M0 3 V8" stroke={OUT} strokeWidth="1" />
          <circle cx="0" cy="10" r="3" fill="#ffd0e4" {...line} strokeWidth={1} />
        </g>
      );
    case 'fins-flower': // Flower Band
      return (
        <g>
          <path d={BAND} fill="#5cc98a" {...line} />
          {[[-7, '#ffb3d1'], [0, '#ffd84d'], [7, '#b48cff']].map(([x, c]) => (
            <g key={String(x)}>
              {[0, 72, 144, 216, 288].map((a) => <circle key={a} cx={Number(x) + 2.6 * Math.cos((a * Math.PI) / 180)} cy={0.5 + 2.6 * Math.sin((a * Math.PI) / 180)} r="1.9" fill={String(c)} stroke={OUT} strokeWidth="0.7" />)}
              <circle cx={Number(x)} cy="0.5" r="1.2" fill="#fff" />
            </g>
          ))}
        </g>
      );
    default:
      return null;
  }
}
