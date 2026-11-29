import { MIRROR, OUT, SHADE, ol, olThin } from '../style';

/** Short chubby arm, drawn for the left side and mirrored for the right. */
function Arm({ skin }: { skin: string }) {
  return (
    <>
      <path d="M82 164 C70 170 62 186 63 202 C64 211 74 213 77 205 C77 192 81 181 88 173 Z" fill={skin} {...ol} />
      <path d="M70 196 C68 202 70 207 75 206" {...SHADE} fill="none" stroke="#2a0f3a" strokeWidth="2" />
    </>
  );
}

export function Torso({ skin }: { skin: string }) {
  return (
    <>
      <rect x="91" y="140" width="18" height="22" rx="4" fill={skin} {...ol} />
      <Arm skin={skin} />
      <g transform={MIRROR}><Arm skin={skin} /></g>
      <path d="M79 162 C86 155 114 155 121 162 C125 176 124 191 121 206 L79 206 C76 191 75 176 79 162 Z" fill={skin} {...ol} />
      <path d="M92 158 Q100 166 108 158" fill="none" stroke={OUT} strokeOpacity=".25" strokeWidth="2" strokeLinecap="round" />
    </>
  );
}

/** Two scallop shells, same colour as the tail. */
export function ShellTop({ fill }: { fill: string }) {
  const shell = (cx: number) => (
    <>
      <path d={`M${cx - 10} ${182} C${cx - 11} ${170} ${cx + 11} ${170} ${cx + 10} ${182} Z`} fill={fill} {...olThin} />
      <path d={`M${cx} ${182} V${172} M${cx - 5} ${181} L${cx - 3} ${174} M${cx + 5} ${181} L${cx + 3} ${174}`} stroke={OUT} strokeOpacity=".4" strokeWidth="1.4" strokeLinecap="round" />
    </>
  );
  return <>{shell(90)}{shell(110)}</>;
}

/** Big chibi head with ears and a soft shadow under the hairline. */
export function Head({ skin }: { skin: string }) {
  return (
    <>
      <ellipse cx="40" cy="108" rx="9" ry="12" fill={skin} {...ol} />
      <ellipse cx="160" cy="108" rx="9" ry="12" fill={skin} {...ol} />
      <path d="M100 40 C139 40 163 64 163 99 C163 131 137 152 100 152 C63 152 37 131 37 99 C37 64 61 40 100 40 Z" fill={skin} {...ol} />
      <ellipse cx="100" cy="84" rx="50" ry="10" {...SHADE} opacity={0.07} />
      <path d="M86 150 Q100 158 114 150" fill="none" stroke="#2a0f3a" strokeOpacity=".12" strokeWidth="6" />
    </>
  );
}
