// Renders a sheet of mermaids (every option + twins) for checking the art. npx vite-node scripts/gallery.tsx <out.html>
import { renderToStaticMarkup } from 'react-dom/server';
import { readFileSync, writeFileSync } from 'node:fs';
import { Mermaid } from '../src/mermaid/Mermaid';
import { CATEGORIES, CATEGORY_IDS, DEFAULT_LOOK, type Look } from '../src/content/cosmetics';

const looks: { look: Look; label: string; twin?: boolean; tier?: number; sleeping?: boolean }[] = [];
for (let i = 0; i < 6; i++) {
  const look = Object.fromEntries(CATEGORY_IDS.map((k) => { const o = CATEGORIES[k].options; return [k, o[(i * 2 + k.length) % o.length].id]; })) as Look;
  looks.push({ look, label: `${look.hairStyle} / ${look.tailStyle} / ${look.eyes}`, tier: i % 4 });
  if (i < 3) looks.push({ look, label: 'twin', twin: true });
}
looks.unshift({ look: DEFAULT_LOOK, label: 'default' }, { look: DEFAULT_LOOK, label: 'default twin', twin: true }, { look: DEFAULT_LOOK, label: 'sleeping', sleeping: true });
const css = readFileSync('src/styles.css', 'utf8');
const cells = looks.map((l) => `<figure><div class="stage" style="height:330px">${renderToStaticMarkup(<Mermaid look={l.look} twin={l.twin} tier={l.tier} sleeping={l.sleeping} still />)}</div><figcaption>${l.label}</figcaption></figure>`).join('');
writeFileSync(process.argv[2], `<!doctype html><meta charset=utf-8><style>${css} html,body{height:auto;overflow:visible}*{animation:none!important} .g{display:grid;grid-template-columns:repeat(4,220px);gap:8px;padding:12px} figure{margin:0;text-align:center;font:600 13px system-ui}</style><div class=g>${cells}</div>`);
