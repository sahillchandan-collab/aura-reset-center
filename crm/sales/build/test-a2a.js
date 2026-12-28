// A2A document type: Layla gets the A2A format with Botany's details; the doc saves and opens.
// Run: node crm/sales/build/test-a2a.js
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const PAGE = path.join(__dirname, '..', 'index.html');
const STUB = fs.readFileSync(path.join(__dirname, 'stub.js'), 'utf8');
const REP = 'u_yasir', OWNER = 'u_owner';
(async () => {
  const b = await chromium.launch(); const page = await (await b.newContext({ viewport: { width: 420, height: 900 } })).newPage();
  const errs = []; page.on('pageerror', e => errs.push(e.message));
  await page.route('http://crm.test/**', r => r.fulfill({ contentType: 'text/html; charset=utf-8', body: fs.readFileSync(PAGE, 'utf8') }));
  const cfg = { me: REP, owner: false, names: { [OWNER]: 'Sahill Chandan', [REP]: 'Yasir Salah' }, seed: { [`staff/${OWNER}`]: { name: 'Sahill Chandan' }, [`staff/${REP}`]: { name: 'Yasir Salah' }, [`data/users/${REP}/prefs`]: { tourOff: true } } };
  await page.addInitScript(`window.__CRM_CFG=${JSON.stringify(cfg)};\n${STUB}\nconst _u=window.claude.use;window.claude.use=async n=>{const x=await _u(n);if(n!=="sample")return x;const f=async(i,o)=>{window.__lastPrompt=typeof i==="string"?i:JSON.stringify(i);return x(i,o)};Object.assign(f,x);return f;};`);
  await page.goto('http://crm.test/'); await page.waitForTimeout(1800);
  await page.click('nav.tabs [data-tab="papers"]'); await page.waitForTimeout(400);
  await page.click('[data-doctype="A2A agreement"]'); await page.waitForTimeout(200);
  await page.fill('#dClient', 'Unit 1203 Tennis Tower'); await page.fill('#dAsk', "Botany is the buyer's agent. Other agency: Test Realty, ORN 11111.");
  await page.click('#docForm button[type=submit]'); await page.waitForTimeout(1200);
  const p = await page.evaluate(() => window.__lastPrompt || '');
  const ok = { format: /Agent to Agent Agreement \(A2A\)/.test(p), orn: /ORN 42487/.test(p), lic: /1345542/.test(p), agent: /Agent name Yasir Salah/.test(p), side: /buyer's agent/.test(p),
    saved: await page.evaluate(() => Object.keys(window.__dump()).some(k => k.startsWith('docs/'))), sheet: await page.isVisible('#sheetBg'), chip: await page.textContent('[data-doctype="A2A agreement"]') };
  await page.screenshot({ path: path.join(__dirname, 'shots-a2a.png') });
  console.log(JSON.stringify(ok), errs.length ? 'ERRORS: ' + errs.join(' | ') : 'no page errors');
  await b.close();
})();
