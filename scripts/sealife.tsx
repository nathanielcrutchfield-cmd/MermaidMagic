import { renderToStaticMarkup } from 'react-dom/server';
import { writeFileSync } from 'node:fs';
import { SeaFish, Jellyfish, Seahorse, Crab, Manta, TurtleBus, type Species } from '../src/town/sealife';
const fish: Species[] = ['clown', 'tang', 'butterfly', 'angel', 'goldie', 'puffer'];
const cell = (el: JSX.Element, vb = '-80 -80 160 160') => `<div class=c><svg viewBox="${vb}">${renderToStaticMarkup(el)}</svg></div>`;
writeFileSync(process.argv[2], `<!doctype html><style>body{margin:0;padding:12px;background:#4fbfe3;display:grid;grid-template-columns:repeat(4,220px);gap:10px}.c{width:220px;height:220px;background:#8fe3f5;border-radius:16px}svg{width:100%;height:100%;overflow:visible}</style>
${fish.map((f) => cell(<SeaFish species={f} />)).join('')}${cell(<Jellyfish />, '-80 -60 160 210')}${cell(<Seahorse />, '-60 -70 120 140')}${cell(<Crab />, '-70 -70 140 140')}${cell(<Manta />, '-120 -90 200 180')}<div class=c style="grid-column:span 2;width:450px">${`<svg viewBox="-150 -140 330 220">${renderToStaticMarkup(<TurtleBus />)}</svg>`}</div>`);
