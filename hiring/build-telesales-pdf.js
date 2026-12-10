// Renders hiring/telesales-hire-pack.html to PDF with Chromium.
// Usage: NODE_PATH=/opt/node22/lib/node_modules node hiring/build-telesales-pdf.js
const path = require('path');
const { chromium } = require('playwright');
(async () => {
  const src = path.join(__dirname, 'telesales-hire-pack.html');
  const out = path.join(__dirname, 'Botany-Telesales-Hire-Pack.pdf');
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.goto('file://' + src, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  const over = await page.evaluate(() => [...document.querySelectorAll('.page')]
    .map((p, i) => [i + 1, p.scrollHeight - p.clientHeight]).filter(([, d]) => d > 1));
  if (over.length) console.warn('Overflowing pages:', JSON.stringify(over));
  await page.pdf({ path: out, format: 'A4', printBackground: true, preferCSSPageSize: true });
  await browser.close();
  console.log('Wrote', out);
})();
