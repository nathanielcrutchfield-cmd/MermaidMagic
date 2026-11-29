import { renderToStaticMarkup } from 'react-dom/server';
import { writeFileSync } from 'node:fs';
import { Mermaid } from '../src/mermaid/Mermaid';
import { DEFAULT_LOOK, type Look } from '../src/content/cosmetics';
const L = (p: Partial<Look>): Look => ({ ...DEFAULT_LOOK, ...p });
const faces: Look[] = [
  L({ glasses: 'glasses-round', eyes: 'big' }), L({ glasses: 'glasses-heart', eyes: 'round', size: 'baby' }), L({ glasses: 'glasses-star', eyes: 'lashes', size: 'grownup' }),
];
const tails: Look[] = ['fins-sneakers', 'fins-sparkle', 'fins-boots', 'fins-flower'].map((f, i) => L({ fins: f, tailStyle: ['classic', 'flowy', 'butterfly', 'double-fins'][i], tailColor: ['seafoam', 'rose', 'lavender', 'sky'][i] }));
const cell = (l: Look, vb: string) => `<div style="width:220px;height:220px;background:#fff;border-radius:16px">${renderToStaticMarkup(<Mermaid look={l} viewBox={vb} still />)}</div>`;
writeFileSync(process.argv[2], `<!doctype html><style>body{margin:0;padding:12px;background:#7fd3ee;display:grid;grid-template-columns:repeat(4,220px);gap:10px}svg{width:100%;height:100%}</style>${faces.map((l) => cell(l, '30 50 140 120')).join('')}<div></div>${tails.map((l) => cell(l, '20 180 160 150')).join('')}`);
