export function Torso({ skin }: { skin: string }) {
  return (
    <>
      <path d="M82 104 C68 120 64 140 70 156" stroke={skin} strokeWidth="10" fill="none" strokeLinecap="round" />
      <path d="M118 104 C132 118 140 130 134 148" stroke={skin} strokeWidth="10" fill="none" strokeLinecap="round" />
      <rect x="93" y="88" width="14" height="16" fill={skin} />
      <path d="M80 100 C78 122 76 140 74 154 L126 154 C124 140 122 122 120 100 C112 95 88 95 80 100 Z" fill={skin} />
    </>
  );
}

/** Shell top, same colour as the tail. */
export function ShellTop({ fill }: { fill: string }) {
  return (
    <>
      <circle cx="91" cy="119" r="8.5" fill={fill} />
      <circle cx="109" cy="119" r="8.5" fill={fill} />
      <path d="M91 112 V126 M86 114 L91 126 L96 114 M109 112 V126 M104 114 L109 126 L114 114" stroke="#fff" strokeOpacity=".6" strokeWidth="1.3" fill="none" />
    </>
  );
}

export const Head = ({ skin }: { skin: string }) => <circle cx="100" cy="66" r="31" fill={skin} />;
