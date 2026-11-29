// Draws the app icon from the real mermaid component. Run: npx vite-node scripts/make-icons.tsx
import { renderToStaticMarkup } from 'react-dom/server';
import { writeFileSync } from 'node:fs';
import { Mermaid } from '../src/mermaid/Mermaid';
import { DEFAULT_LOOK } from '../src/content/cosmetics';

const mm = renderToStaticMarkup(<Mermaid look={DEFAULT_LOOK} still tier={2} />)
  .replace('<svg class="mm" viewBox="0 0 200 330" aria-hidden="true">', '<g transform="translate(111 20) scale(1.45)">')
  .replace(/<\/svg>$/, '</g>');

const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
<defs><linearGradient id="bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c9f3ff"/><stop offset=".5" stop-color="#7fd3ee"/><stop offset="1" stop-color="#3a9ccf"/></linearGradient></defs>
<rect width="512" height="512" fill="url(#bg)"/>
<circle cx="70" cy="420" r="18" fill="#fff" opacity=".5"/><circle cx="440" cy="120" r="12" fill="#fff" opacity=".5"/><circle cx="430" cy="380" r="22" fill="#fff" opacity=".4"/>
${mm}</svg>`;
writeFileSync('public/icon.svg', svg);

console.log('icon.svg written; now run: node scripts/icons-png.cjs');
