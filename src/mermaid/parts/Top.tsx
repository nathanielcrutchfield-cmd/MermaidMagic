// Tops she wears over her body. 'shells' is the classic shell top (drawn in the tail colour).
import { MIRROR, OUT, ol, olThin } from '../style';
import { star } from '../geometry';
import { ShellTop } from './Body';

const BODY = 'M79 162 C86 155 114 155 121 162 C124 176 124 190 122 202 L78 202 C76 190 76 176 79 162 Z';
const SHORT_SLEEVE = 'M83 162 C72 166 65 176 64 186 L77 189 C78 180 81 174 87 169 Z';
const LONG_SLEEVE = 'M83 162 C70 169 61 186 62 200 L77 203 C77 192 81 181 88 172 Z';

function Sleeves({ d, fill }: { d: string; fill: string }) {
  return <><path d={d} fill={fill} {...ol} /><g transform={MIRROR}><path d={d} fill={fill} {...ol} /></g></>;
}

export function Top({ kind, color, tail }: { kind: string; color: string; tail: string }) {
  switch (kind) {
    case 'tee': return (
      <>
        <Sleeves d={SHORT_SLEEVE} fill={color} />
        <path d={BODY} fill={color} {...ol} />
        <path d="M92 158 Q100 166 108 158" fill="none" stroke={OUT} strokeWidth="2.4" strokeLinecap="round" />
      </>
    );
    case 'tank': return (
      <>
        <path d={BODY} fill={color} {...ol} />
        {[172, 182, 192].map((y) => <path key={y} d={`M78 ${y} H122`} stroke="#fff" strokeWidth="4" opacity=".8" />)}
        <path d="M86 158 V166 M114 158 V166" stroke={color} strokeWidth="5" /><path d="M86 156 V166 M114 156 V166" stroke={OUT} strokeWidth="1.6" fill="none" />
      </>
    );
    case 'hoodie': return (
      <>
        <path d="M78 160 C70 146 80 136 100 136 C120 136 130 146 122 160 Z" fill={color} {...ol} />
        <Sleeves d={LONG_SLEEVE} fill={color} />
        <path d={BODY} fill={color} {...ol} />
        <path d="M95 160 V176 M105 160 V176" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" />
        <circle cx="95" cy="178" r="2" fill="#fff" /><circle cx="105" cy="178" r="2" fill="#fff" />
        <path d="M86 186 H114 L112 198 H88 Z" fill={color} {...olThin} />
      </>
    );
    case 'sweater': return (
      <>
        <Sleeves d={LONG_SLEEVE} fill={color} />
        <path d={BODY} fill={color} {...ol} />
        {[84, 92, 100, 108, 116].map((x) => <path key={x} d={`M${x} 166 v32`} stroke={OUT} strokeOpacity=".18" strokeWidth="2.4" />)}
        <path d="M100 188 C92 180 92 172 98 172 C100 172 100 174 100 175 C100 174 100 172 102 172 C108 172 108 180 100 188 Z" fill="#ff6f9f" stroke={OUT} strokeWidth="1.4" />
        <path d="M88 158 Q100 168 112 158" fill="none" stroke={OUT} strokeWidth="5" opacity=".25" />
      </>
    );
    case 'star': return (
      <>
        <Sleeves d={SHORT_SLEEVE} fill={color} />
        <path d={BODY} fill={color} {...ol} />
        <path d={star(100, 181, 11, 4.6)} fill="#ffd84d" {...olThin} />
      </>
    );
    case 'bow': return (
      <>
        <path d={BODY} fill={color} {...ol} />
        <path d="M86 158 V166 M114 158 V166" stroke={OUT} strokeWidth="3" />
        <path d="M100 172 C90 160 78 164 80 172 C82 182 94 178 100 172 Z M100 172 C110 160 122 164 120 172 C118 182 106 178 100 172 Z" fill="#ff6fae" {...olThin} />
        <circle cx="100" cy="172" r="4" fill="#ff8fc0" {...olThin} />
      </>
    );
    default: return <ShellTop fill={tail} />;
  }
}
