// Sunny Side Diner machines and props on Nate's painted room (public/scenes/diner.webp).
import { OUT, ol, olThin } from '../../mermaid/style';
import { SceneSvg } from './common';
import { PhotoCutout } from './photo';

const shadow = (x: number, y: number, w: number) => <ellipse cx={x} cy={y} rx={w / 2} ry="7" fill="#7a4a8a" opacity=".16" />;

export function DinerPhotoBack() {
  return (
    <SceneSvg>
      {/* fridge (left) */}
      {shadow(88, 762, 170)}
      <rect x="12" y="382" width="152" height="378" rx="30" fill="#a8ecd6" {...ol} />
      <path d="M12 512 H164" stroke={OUT} strokeWidth="2.4" />
      <rect x="138" y="420" width="12" height="64" rx="6" fill="#e9eef5" {...olThin} />
      <rect x="138" y="540" width="12" height="90" rx="6" fill="#e9eef5" {...olThin} />
      <path d="M32 400 L40 480" stroke="#fff" strokeWidth="8" strokeLinecap="round" opacity=".6" />
      <circle cx="56" cy="430" r="11" fill="#ff9ccb" {...olThin} /><path d="M82 600 l9 -16 l9 16 z" fill="#ffe27a" {...olThin} />
      {/* top shelf: bread, batter jug, glasses */}
      <path d="M1152 252 C1144 218 1160 200 1176 198 L1210 198 C1226 200 1240 218 1232 252 Z" fill="#f6e3bd" {...ol} />
      <rect x="1166" y="214" width="52" height="20" rx="6" fill="#ff9aa6" {...olThin} />
      <path d="M1250 196 L1304 196 L1306 252 L1248 252 Z" fill="#fff" fillOpacity=".9" {...ol} />
      <path d="M1250 214 L1304 214 L1306 252 L1248 252 Z" fill="#f7e2b5" />
      <path d="M1304 206 C1318 206 1318 236 1305 238" fill="none" stroke={OUT} strokeWidth="4" />
      {[0, 1, 2].map((i) => <path key={i} d={`M${1324 + i * 22} 252 L${1327 + i * 22} 210 L${1342 + i * 22} 210 L${1345 + i * 22} 252 Z`} fill="#eefaff" {...olThin} />)}
      {/* second shelf: plates */}
      {[0, 1, 2].map((i) => <ellipse key={i} cx="1200" cy={342 - i * 9} rx="52" ry="9" fill="#fff" {...olThin} />)}
      {/* stove + pan */}
      <rect x="858" y="440" width="144" height="22" rx="8" fill="#e9eef5" {...ol} />
      <path d="M866 446 L840 440" stroke={OUT} strokeWidth="10" strokeLinecap="round" /><path d="M866 446 L840 440" stroke="#8a6a86" strokeWidth="5" strokeLinecap="round" />
      <ellipse cx="930" cy="440" rx="62" ry="13" fill="#9a8aa8" {...ol} />
      <ellipse cx="930" cy="437" rx="50" ry="8" fill="#7a6a88" />
      {/* griddle */}
      <rect x="1012" y="428" width="152" height="30" rx="8" fill="#9a8aa8" {...ol} />
      <path d="M1026 436 H1150" stroke="#fff" strokeOpacity=".3" strokeWidth="4" />
      {/* toaster */}
      {shadow(1217, 462, 96)}
      <rect x="1174" y="388" width="88" height="72" rx="22" fill="#e9eef5" {...ol} />
      <path d="M1196 396 H1240" stroke={OUT} strokeWidth="6" strokeLinecap="round" />
      <path d="M1186 406 L1190 448" stroke="#fff" strokeWidth="6" strokeLinecap="round" opacity=".8" />
      {/* juicer */}
      {shadow(1324, 462, 100)}
      <rect x="1282" y="398" width="84" height="62" rx="16" fill="#ffbb6b" {...ol} />
      <path d="M1286 398 C1286 340 1362 340 1362 398 Z" fill="#eefaff" fillOpacity=".7" {...ol} />
      {[1306, 1324, 1342].map((x) => <circle key={x} cx={x} cy="376" r="10" fill="#ffc77a" {...olThin} />)}
      {/* bell on table 1 */}
      <path d="M232 452 C232 418 278 418 278 452 Z" fill="#ffe27a" {...ol} />
      <rect x="224" y="448" width="62" height="9" rx="4" fill="#ffe27a" {...olThin} />
      <circle cx="255" cy="418" r="5" fill="#ffe27a" {...olThin} />
      {/* trash */}
      <path d="M766 790 L854 790 L846 895 L774 895 Z" fill="#cfd8f0" {...ol} />
      <rect x="758" y="774" width="104" height="20" rx="8" fill="#b4c0e0" {...ol} />
    </SceneSvg>
  );
}

/** Painted counter front, drawn over Chef Pinchy so he stands behind it. */
export const DinerPhotoFront = () => <PhotoCutout photo="diner.webp" points="842,458 1600,458 1600,700 862,700 846,660" />;
