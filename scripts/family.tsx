import { renderToStaticMarkup } from 'react-dom/server';
import { writeFileSync } from 'node:fs';
import { FamilyPortrait } from '../src/ui/FamilyPortrait';
import { FAMILY_LOOK_IDS, FAMILY_LOOKS } from '../src/content/family';
const cells = FAMILY_LOOK_IDS.map((id) => `<figure><div class=full>${renderToStaticMarkup(<FamilyPortrait member={{ look: id }} still />)}</div><div class=bub>${renderToStaticMarkup(<FamilyPortrait member={{ look: id }} close still />)}</div><figcaption>${FAMILY_LOOKS[id].label}</figcaption></figure>`).join('');
writeFileSync(process.argv[2], `<!doctype html><style>body{margin:0;padding:12px;background:linear-gradient(#c9f3ff,#7fd3ee);display:grid;grid-template-columns:repeat(5,200px);gap:10px;font:800 15px system-ui}figure{margin:0;text-align:center}.full{height:240px}.bub{width:110px;height:110px;margin:auto;border-radius:50%;background:radial-gradient(circle at 32% 28%,#fff 0,rgba(255,255,255,.55) 20%,rgba(190,170,255,.45) 60%,rgba(140,110,230,.6) 100%)}.famArt{width:100%;height:100%;display:block;overflow:visible}.famArt svg{width:100%;height:100%;overflow:visible}</style>${cells}`);
