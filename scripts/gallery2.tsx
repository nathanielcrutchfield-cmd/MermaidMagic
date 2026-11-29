// Sheet of mixed looks using the new Dress Up options. npx vite-node scripts/gallery2.tsx <out.html>
import { renderToStaticMarkup } from 'react-dom/server';
import { writeFileSync } from 'node:fs';
import { Mermaid } from '../src/mermaid/Mermaid';
import { DEFAULT_LOOK, type Look } from '../src/content/cosmetics';

const L = (p: Partial<Look>): Look => ({ ...DEFAULT_LOOK, ...p });
const looks: [string, Look, boolean?][] = [
  ['Kid, hoodie, beanie', L({ hairStyle: 'long', hairColor: 'brown', top: 'hoodie', topColor: 'pink', hat: 'hat-beanie', cheeks: 'rosy', mouth: 'cute', eyes: 'lashes' })],
  ['Baby, bunny ears', L({ size: 'baby', hairStyle: 'pigtails', hairColor: 'blonde', top: 'tee', topColor: 'sky', hat: 'hat-bunny', eyes: 'big', mouth: 'o', cheeks: 'blush' })],
  ['Grown-up, sun hat', L({ size: 'grownup', hairStyle: 'mega-waves', hairColor: 'red', top: 'bow', topColor: 'white', hat: 'hat-sun', glasses: 'glasses-heart', lipColor: 'red', brows: 'arched', tailColor: 'gold', necklace: 'necklace-pearls' })],
  ['Braids, freckles', L({ skin: 'cocoa', hairStyle: 'braids', hairColor: 'black', top: 'star', topColor: 'purple', cheeks: 'freckles', eyes: 'starry', eyeColor: 'brown', mouth: 'grin', brows: 'thick', fins: 'fins-sneakers' })],
  ['Ponytail, cap', L({ skin: 'olive', hairStyle: 'ponytail', hairColor: 'lilac', top: 'tank', topColor: 'mint', hat: 'hat-cap', eyes: 'wink', mouth: 'tongue', cheeks: 'stars', tailStyle: 'flowy', tailColor: 'sky' })],
  ['Fantasy skin, witch', L({ skin: 'lavender', hairStyle: 'bob', hairColor: 'midnight', top: 'sweater', topColor: 'lemon', hat: 'hat-witch', eyes: 'sleepy', eyeColor: 'pink', lipColor: 'purple', cheeks: 'hearts', mouth: 'cat' })],
  ['Kitty ears, flowers', L({ skin: 'espresso', hairStyle: 'curly', hairColor: 'pink', hat: 'hat-cat', glasses: 'glasses-star', eyes: 'sparkly', mouth: 'smile', top: 'tee', topColor: 'red', fins: 'fins-sparkle' })],
  ['Her twin', L({ skin: 'olive', hairStyle: 'ponytail', hairColor: 'lilac', top: 'tank', topColor: 'mint', hat: 'hat-cap', eyes: 'wink' }), true],
];
const cells = looks.map(([label, look, twin]) => `<figure><div style="height:330px;aspect-ratio:200/330;margin:auto">${renderToStaticMarkup(<Mermaid look={look} twin={twin} still tier={1} />)}</div><figcaption>${label}</figcaption></figure>`).join('');
writeFileSync(process.argv[2], `<!doctype html><meta charset=utf-8><style>body{margin:0;background:linear-gradient(#c9f3ff,#7fd3ee)}svg{width:100%;height:100%;overflow:visible}.g{display:grid;grid-template-columns:repeat(4,230px);gap:10px;padding:14px}figure{margin:0;text-align:center;font:700 14px system-ui;color:#4a2a45}</style><div class=g>${cells}</div>`);
