// Boutique props on Nate's painted room (public/scenes/boutique.webp).
import { OUT, ol, olThin } from '../../mermaid/style';
import { star } from '../../mermaid/geometry';
import { SceneSvg } from './common';

export const BOUTIQUE_PHOTO_MIRROR = { x: 368, y: 452, w: 124, h: 226 };

export function BoutiquePhotoBack() {
  return (
    <SceneSvg>
      {/* hat boxes on the left wall shelf */}
      {[[360, 214, 70, '#ffb3d6'], [436, 222, 56, '#a8e4f0'], [496, 214, 50, '#ffe27a']].map(([x, y, w, c], i) => (
        <g key={i}>
          <rect x={Number(x)} y={Number(y)} width={Number(w)} height={268 - Number(y)} rx="8" fill={String(c)} {...ol} />
          <rect x={Number(x) - 4} y={Number(y) - 6} width={Number(w) + 8} height="12" rx="5" fill={String(c)} {...olThin} />
          <path d={`M${Number(x) + Number(w) / 2} ${Number(y)} V268`} stroke="#fff" strokeWidth="5" opacity=".8" />
        </g>
      ))}
      {/* shopping bags on the right wall shelf */}
      {[[1070, '#ff9ccb'], [1130, '#8fdcc0'], [1190, '#c9b2ff']].map(([x, c]) => (
        <g key={String(x)}>
          <path d={`M${x} 392 h48 l-4 -56 h-40 z`} fill={String(c)} {...ol} />
          <path d={`M${Number(x) + 12} 338 c0 -18 24 -18 24 0`} fill="none" stroke={OUT} strokeWidth="3" />
          <path d={star(Number(x) + 24, 366, 7, 3)} fill="#fff" />
        </g>
      ))}
      {/* standing mirror */}
      <ellipse cx="430" cy="726" rx="80" ry="10" fill="#7a4a8a" opacity=".16" />
      <path d="M396 690 L380 724 M464 690 L480 724" stroke={OUT} strokeWidth="8" strokeLinecap="round" />
      <rect x="356" y="440" width="148" height="250" rx="74" fill="#ffe27a" {...ol} />
      <rect x="368" y="452" width="124" height="226" rx="62" fill="#eefaff" {...ol} />
      <path d="M386 520 C390 494 402 478 418 472" fill="none" stroke="#fff" strokeWidth="7" strokeLinecap="round" />
      <path d={star(430, 430, 18, 8)} fill="#ffb3d6" {...ol} />
    </SceneSvg>
  );
}
