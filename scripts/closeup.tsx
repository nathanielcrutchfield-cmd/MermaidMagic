import { renderToStaticMarkup } from 'react-dom/server';
import { writeFileSync } from 'node:fs';
import { Mermaid } from '../src/mermaid/Mermaid';
import { DEFAULT_LOOK } from '../src/content/cosmetics';
const a = { ...DEFAULT_LOOK, hairStyle: 'bun', hairColor: 'pink', acc: 'bow', eyes: 'sparkly', tailColor: 'lavender', pet: 'fish', skin: 'honey' };
const b = { ...DEFAULT_LOOK, hairStyle: 'pigtails', hairColor: 'sky', eyes: 'big', eyeColor: 'purple', tailStyle: 'butterfly', tailColor: 'rose', acc: 'crown', skin: 'cocoa' };
const m = (l: any, t = false) => `<div style="width:300px;height:495px">${renderToStaticMarkup(<Mermaid look={l} twin={t} still tier={1} />)}</div>`;
writeFileSync(process.argv[2], `<!doctype html><style>svg{width:100%;height:100%;overflow:visible}body{margin:0;display:flex;gap:10px;padding:20px;background:linear-gradient(#c9f3ff,#7fd3ee)}</style>${m(a)}${m(b)}${m(a, true)}`);
