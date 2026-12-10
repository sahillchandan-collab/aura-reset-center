// Run: NODE_PATH=/opt/node22/lib/node_modules node script.js
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');
const PAGE = '/home/user/aura-reset-center/crm/sales/index.html';
const DIR = __dirname, SHOTS = path.join(DIR, 'shots'), IMG = path.join(DIR, 'img');
const STUB = fs.readFileSync(path.join(DIR, 'stub.js'), 'utf8');
fs.mkdirSync(SHOTS, { recursive: true });

const dxb = (d = new Date()) => d.toLocaleDateString('en-CA', { timeZone: 'Asia/Dubai' });
const addDays = (iso, n) => { const d = new Date(iso + 'T12:00:00'); d.setDate(d.getDate() + n); return dxb(d); };
const T = dxb(), NOW = Date.now(), H = 3600e3;
const OWNER = 'u_owner', REP = 'u_yasir';
const names = { [OWNER]: 'Sahill Chandan', [REP]: 'Yasir Ahmed' };

function seed(opts = {}) {
  const s = {
    [`staff/${OWNER}`]: { name: 'Sahill Chandan' },
    [`staff/${REP}`]: { name: 'Yasir Ahmed' },
    [`data/users/${REP}/prefs`]: { tourOff: true },
    [`data/users/${OWNER}/prefs`]: { tourOff: true },
    [`data/users/${REP}/well/days/${T}`]: { water: 3, lastWater: NOW, med: 1 },
    'leads/l1': { repId: REP, business: 'Sample Client', phone: '+971 50 000 0000', interest: 'Off-plan', budget: 1500000, area: 'Dubai South', source: 'Instagram', stage: 'Contacted', createdAt: NOW - 30 * H, updatedAt: NOW - 2 * H },
    'leads/l2': { repId: REP, business: 'Second Client', phone: '+971 55 000 0000', interest: 'Golden visa', budget: 2200000, area: 'DAMAC Hills', source: 'Referral', stage: 'Viewing booked', nextStep: 'Viewing on site', nextDate: addDays(T, 1), createdAt: NOW - 50 * H, updatedAt: NOW - 5 * H },
    'leads/l3': { repId: REP, business: 'Third Client', phone: '', interest: 'Secondary', budget: 900000, area: 'Arjan', source: 'Portal', stage: 'Won', createdAt: NOW - 200 * H, updatedAt: NOW - 20 * H },
    'activities/a1': { repId: REP, type: 'call', business: 'Sample Client', leadId: 'l1', outcome: 'Interested', date: T, time: '10:12', createdAt: NOW - 2 * H },
    'activities/a2': { repId: REP, type: 'call', business: 'Second Client', leadId: 'l2', outcome: 'Viewing booked', date: T, time: '10:40', createdAt: NOW - 1.5 * H },
    'activities/a3': { repId: REP, type: 'meeting', business: 'Second Client', leadId: 'l2', property: '3BR villa, DAMAC Hills', date: T, time: '17:00', where: 'At the property', createdAt: NOW - 1.5 * H + 1 },
    'activities/a4': { repId: REP, type: 'followup', business: 'Sample Client', leadId: 'l1', date: T, notes: 'Send off-plan shortlist', createdAt: NOW - 30 * H },
    'activities/a5': { repId: REP, type: 'call', business: 'Third Client', leadId: 'l3', outcome: 'Call back', date: addDays(T, -1), time: '12:00', createdAt: NOW - 26 * H },
  };
  return Object.assign(s, opts.extra || {});
}

const errors = [];
async function newPage(browser, who, width, extraSeed) {
  const ctx = await browser.newContext({ viewport: { width, height: width < 600 ? 860 : 900 }, deviceScaleFactor: 1 });
  const page = await ctx.newPage();
  const tag = `${who}@${width}`;
  page.on('pageerror', (e) => errors.push(`[${tag}] pageerror: ${e.message}`));
  page.on('console', (m) => { if (m.type() === 'error') { const t = m.text(); if (/fonts\.(googleapis|gstatic)\.com|ERR_|net::/.test(t) && /Failed to load resource|net::/.test(t)) return; errors.push(`[${tag}] console: ${t}`); } });
  await page.route('http://crm.test/**', (r) => r.fulfill({ contentType: 'text/html; charset=utf-8', body: fs.readFileSync(PAGE, 'utf8') }));
  const cfg = { me: who === 'owner' ? OWNER : REP, owner: who === 'owner', names, seed: seed({ extra: extraSeed }) };
  await page.addInitScript(`window.__CRM_CFG=${JSON.stringify(cfg)};\n${STUB}`);
  await page.goto('http://crm.test/');
  await page.waitForTimeout(1800);
  return { ctx, page, tag };
}
const shot = async (page, name, full = true) => { const f = path.join(SHOTS, name + '.png'); await page.screenshot({ path: f, fullPage: full }); return f; };
const tab = async (page, k) => { await page.click(`nav.tabs [data-tab="${k}"]`); await page.waitForTimeout(400); };
const closeSheet = async (page) => { if (await page.isVisible('#sheetBg')) { await page.click('#sheet [data-close]'); await page.waitForTimeout(200); } };
async function overflowCheck(page, tag, where) {
  const o = await page.evaluate(() => { const w = document.documentElement.clientWidth; const bad = []; document.querySelectorAll('body *').forEach((e) => { const r = e.getBoundingClientRect(); if (r.width && r.right > w + 1 && !e.closest('.scroll,.hz .seg,iframe,.tour-card,.toast') && getComputedStyle(e).position !== 'fixed') bad.push((e.id ? '#' + e.id : e.tagName.toLowerCase() + '.' + [...e.classList].join('.')) + ' ' + Math.round(r.right) + '>' + w); }); return { sw: document.documentElement.scrollWidth, w, bad: bad.slice(0, 6) }; });
  if (o.sw > o.w + 1 || o.bad.length) errors.push(`[${tag}] horizontal overflow on ${where}: scrollWidth ${o.sw} > ${o.w}; ${o.bad.join(', ')}`);
}


(async () => {
  const browser = await chromium.launch();
  for (const width of [400, 1280]) {
    // Rep writes a key handover letter from a template
    const { ctx, page, tag } = await newPage(browser, 'rep', width);
    await tab(page, 'papers');
    await page.click('[data-writeletter]');
    await page.waitForTimeout(400);
    await page.selectOption('#le_tpl', { label: 'Key handover acknowledgement' });
    await page.fill('#le_client', 'Sample Client'); await page.dispatchEvent('#le_client', 'change');
    await page.waitForTimeout(500);
    const blanks = await page.textContent('#le_blanks');
    if (!/blank/.test(blanks || '')) errors.push(`[${tag}] blanks counter missing`);
    // fill blanks by editing the body directly
    const body = await page.inputValue('#le_body');
    const filled = body.replace(/\[2\]/g, '2').replace(/\[1\]/g, '1').replace(/\[[^\]]+\]/g, 'Apartment 1204, Sample Residences, Arjan');
    await page.fill('#le_body', filled);
    await page.fill('#le_toAddr', 'Owner, Apartment 1204, Sample Residences, Arjan');
    await page.fill('#le_subject', 'Key handover acknowledgement: Apartment 1204, Sample Residences');
    await page.waitForTimeout(600);
    const prevTxt = await page.frameLocator('#docFrame').locator('body').innerText();
    if (!/Handed over by/i.test(prevTxt) || !/Sample Client/.test(prevTxt)) errors.push(`[${tag}] preview missing ack block or client`);
    await overflowCheck(page, tag, 'letter editor');
    await shot(page, `letters-${width}-editor`, false);
    await page.click('[data-lesave="draft"]'); await page.waitForTimeout(500);
    await closeSheet(page); await page.waitForTimeout(300);
    const listTxt = await page.textContent('#paperList');
    if (!/Key handover/i.test(listTxt)) errors.push(`[${tag}] saved draft not in list: ${listTxt}`);
    // reopen, edit, send
    await page.click('#paperList [data-openpaper]'); await page.waitForTimeout(500);
    await page.click('[data-editletter]'); await page.waitForTimeout(400);
    await page.selectOption('#le_closing', 'Yours faithfully,');
    await page.click('[data-lesave="send"]'); await page.waitForTimeout(600);
    const listTxt2 = await page.textContent('#paperList');
    await shot(page, `letters-${width}-list`, false);
    await ctx.close();
  }
  // Owner approves the rep's letter (seeded) and sees signature/stamp
  const seedL = { 'approvals/u_yasir/items/p1': { repId: 'u_yasir', kind: 'letter', title: 'Key handover · Sample Client', client: 'Sample Client', status: 'pending',
    letter: { type: 'Key handover', to: 'Sample Client', toAddr: 'Owner, Apartment 1204', subject: 'Key handover acknowledgement', body: 'Dear Sample Client,\n\nThis confirms receipt.\n\n| Item | Qty |\n|---|---|\n| Main door key | 2 |', closing: 'Yours faithfully,', ackLabel: 'Handed over by', ackName: 'Sample Client', ref: 'BPL-261210-1111', date: dxb() }, createdAt: Date.now(), updatedAt: Date.now() } };
  const { ctx, page, tag } = await newPage(browser, 'owner', 1280, seedL);
  await tab(page, 'papers'); await page.waitForTimeout(400);
  const pend = await page.$('#ownerPend [data-openpaper]');
  if (pend) { await pend.click(); await page.waitForTimeout(500); await page.click('[data-approve]'); await page.waitForTimeout(700);
    const html = await page.evaluate(() => { for (const u in OF) for (const o of OF[u]) return letterHTML(o.letter, o.seal); return ''; });
    if (!html) errors.push(`[${tag}] no official letter after approve`);
    else { if (!/Yours faithfully/.test(html) || !/Handed over by/.test(html)) errors.push(`[${tag}] signed letter missing closing/ack`); if (/<mark>/.test(html)) errors.push(`[${tag}] signed letter has highlights`);
      const c2 = await browser.newContext({ viewport: { width: 900, height: 1200 } }); const p2 = await c2.newPage(); await p2.setContent(html, { waitUntil: 'networkidle' }); await p2.waitForTimeout(500); await p2.screenshot({ path: path.join(SHOTS, 'letters-signed.png'), fullPage: true }); await c2.close(); }
  } else errors.push(`[${tag}] owner cannot see pending letter`);
  await ctx.close();
  await browser.close();
  fs.writeFileSync(path.join(SHOTS, 'letters-errors.txt'), errors.join('\n'));
  console.log(errors.length ? 'FAIL\n' + errors.join('\n') : 'PASS letters');
})();
