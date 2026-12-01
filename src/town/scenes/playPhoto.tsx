// Play Place props (ball pit, trampoline) on Nate's painted room (public/scenes/playplace.webp).
import { OUT, ol, olThin } from '../../mermaid/style';
import { SceneSvg } from './common';

const BALLS = ['#ff9aa6', '#8cc4ff', '#ffe27a', '#a8f0c8', '#ffb3d6', '#c9b2ff'];
const balls = (x0: number, x1: number, y: number, rows: number, seed: number) => {
  const out: JSX.Element[] = [];
  for (let r = 0; r < rows; r++) for (let x = x0 + (r % 2) * 17; x < x1; x += 34) out.push(<circle key={`${r}-${x}`} cx={x} cy={y + r * 24} r="18" fill={BALLS[(Math.round(x) + r * 7 + seed) % 6]} {...olThin} />);
  return out;
};

export function PlayPhotoBack() {
  return (
    <SceneSvg>
      {/* trampoline under the bridge */}
      <ellipse cx="790" cy="878" rx="130" ry="12" fill="#7a4a8a" opacity=".16" />
      <path d="M690 836 L672 884 M890 836 L908 884 M790 846 V888" stroke={OUT} strokeWidth="8" strokeLinecap="round" />
      <ellipse cx="790" cy="828" rx="128" ry="30" fill="#ffe27a" {...ol} />
      <ellipse cx="790" cy="826" rx="106" ry="20" fill="#a39af0" {...olThin} className="trampMat" />
      {/* ball pit (back half) */}
      <rect x="14" y="700" width="320" height="120" rx="22" fill="#a9d8ff" {...ol} />
      {balls(32, 320, 716, 2, 3)}
    </SceneSvg>
  );
}

/** Front of the ball pit, drawn over the mermaid so she sinks in. */
export function PlayPhotoOver() {
  return (
    <SceneSvg>
      {balls(30, 330, 774, 2, 1)}
      <path d="M6 800 H342 V900 H6 Z" fill="#ffb3d6" {...ol} />
      {[50, 120, 190, 260, 320].map((x) => <circle key={x} cx={x} cy="852" r="16" fill="#fff" fillOpacity=".6" {...olThin} />)}
      <rect x="0" y="790" width="350" height="22" rx="11" fill="#ffe27a" {...ol} />
    </SceneSvg>
  );
}
