// Turns public/icon.svg into the PNG icons iPad needs. Uses the pre-installed Playwright.
const { readFileSync } = require('node:fs');
const { chromium } = require('playwright');
(async () => {
  const svg = readFileSync('public/icon.svg');
  const browser = await chromium.launch();
  const page = await browser.newPage();
  for (const [name, size] of [['icon-192.png', 192], ['icon-512.png', 512], ['apple-touch-icon.png', 180]]) {
    await page.setViewportSize({ width: size, height: size });
    await page.setContent(`<style>*{margin:0}</style><img src="data:image/svg+xml;base64,${svg.toString('base64')}" width="${size}" height="${size}">`);
    await page.screenshot({ path: `public/${name}` });
  }
  await browser.close();
  console.log('pngs written');
})();
