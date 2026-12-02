import { renderToStaticMarkup } from 'react-dom/server';
import { readFileSync, writeFileSync } from 'node:fs';
import { Mermaid } from '../src/mermaid/Mermaid';
import { DEFAULT_LOOK, type Look } from '../src/content/cosmetics';
const L = (p: Partial<Look>): Look => ({ ...DEFAULT_LOOK, ...p });
const lily = L({ hairColor: 'pink', top: 'tank', topColor: 'lavender', acc: 'flower', fins: 'fins-flower', pet: 'fish', eyeColor: 'gold', eyes: 'sparkly' });
const looks: [string, Look, boolean?][] = [
  ['Lily (like your picture)', lily],
  ['Space buns', L({ hairStyle: 'bun', hairColor: 'lilac', top: 'star', topColor: 'mint', eyes: 'big', eyeColor: 'purple', tailColor: 'lavender', cheeks: 'hearts' })],
  ['Pigtails, baby', L({ size: 'baby', hairStyle: 'pigtails', hairColor: 'lemon', eyes: 'round', top: 'tee', topColor: 'sky', tailColor: 'sky', mouth: 'o' })],
  ['Grown-up, waves', L({ size: 'grownup', hairStyle: 'mega-waves', hairColor: 'red', eyes: 'lashes', eyeColor: 'green', top: 'bow', topColor: 'white', tailColor: 'gold', lipColor: 'red', necklace: 'necklace-pearls' })],
  ['Curly, braids skin', L({ skin: 'cocoa', hairStyle: 'curly', hairColor: 'black', eyes: 'starry', eyeColor: 'brown', top: 'hoodie', topColor: 'pink', tailColor: 'rose', mouth: 'grin' })],
  ['Hat + heart glasses', L({ hat: 'hat-beanie', glasses: 'glasses-heart', acc: 'flower', necklace: 'necklace-pearls', top: 'tank', topColor: 'lavender' })],
  ['Twin', lily, true],
];
const ref = Buffer.from(readFileSync(process.argv[3])).toString('base64');
const cells = renderToStaticMarkup(<>{looks.map(([t, l, tw]) => <figure key={t}><div className="m"><Mermaid look={l} twin={tw} still tier={1} /></div><figcaption>{t}</figcaption></figure>)}</>);
const css = readFileSync('src/styles.css', 'utf8').split('\n').filter((l) => l.includes('Layer [stroke')).join('');
writeFileSync(process.argv[2], `<!doctype html><style>${css}body{margin:0;padding:14px;background:linear-gradient(#d8ecff,#e9d8ff);display:grid;grid-template-columns:repeat(4,230px);gap:10px;font:800 14px system-ui;color:#4a2a45}figure{margin:0;text-align:center}.m{height:330px;aspect-ratio:200/330;margin:auto}svg{width:100%;height:100%;overflow:visible}img{height:360px;border-radius:16px}</style><figure><img src="data:image/png;base64,${ref}"><figcaption>Your picture</figcaption></figure>${cells}`);
