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

async function renderHTML(browser, html, file, w, h) {
  const ctx = await browser.newContext({ viewport: { width: w, height: h } });
  const p = await ctx.newPage();
  p.on('pageerror', (e) => errors.push(`[render ${file}] pageerror: ${e.message}`));
  await p.setContent(html, { waitUntil: 'load' });
  await p.waitForTimeout(600);
  await p.screenshot({ path: path.join(SHOTS, file), fullPage: true });
  await ctx.close();
}

async function repRun(browser, width) {
  const { ctx, page, tag } = await newPage(browser, 'rep', width);
  const W = width;
  await shot(page, `rep-${W}-today`);
  await overflowCheck(page, tag, 'today');
  for (const k of ['leads', 'cal', 'papers']) { await tab(page, k); await shot(page, `rep-${W}-${k}`); await overflowCheck(page, tag, k); }

  // lead form
  await tab(page, 'leads');
  await page.click('[data-add="lead"]'); await page.waitForTimeout(300);
  await page.fill('#fBiz', 'Fourth Client'); await page.fill('#fPhone', '+971 52 111 2222'); await page.selectOption('#fInterest', 'Golden visa');
  await page.fill('#fBudget', '2,500,000'); await page.fill('#fArea', 'Dubai Sports City'); await page.selectOption('#fSource', 'Instagram');
  await shot(page, `rep-${W}-lead-form`, false);
  await page.click('#sheetForm button[type=submit]'); await page.waitForTimeout(400);
  const nLeads = await page.evaluate(() => document.querySelectorAll('#leadList [data-lead]').length);
  if (nLeads !== 4) errors.push(`[${tag}] expected 4 leads after save, got ${nLeads}`);
  await page.click('#leadList [data-lead]'); await page.waitForTimeout(300); await shot(page, `rep-${W}-lead-edit`, false); await closeSheet(page);

  // log a call with "Viewing booked"
  await tab(page, 'today');
  await page.click('#quick [data-add="call"]'); await page.waitForTimeout(300);
  await page.fill('#fBiz', 'Sample Client'); await page.click('#fOutcome [data-v="Viewing booked"]'); await page.waitForTimeout(150);
  await shot(page, `rep-${W}-call-form`, false);
  await page.click('#sheetForm button[type=submit]'); await page.waitForTimeout(500);
  const st = await page.evaluate(() => leads.find((l) => l.business === 'Sample Client')?.stage);
  if (st !== 'Viewing booked') errors.push(`[${tag}] lead stage after call = ${st}`);

  // log a deal
  await page.click('#quick [data-add="contract"]'); await page.waitForTimeout(300);
  await page.fill('#fBiz', 'Sample Client'); await page.click('#fDeal [data-v="Off-plan"]');
  await page.fill('#fProp', 'Sample Tower, 2BR'); await page.fill('#fPrice', '1,250,000'); await page.fill('#fPct', '2');
  const amt = await page.inputValue('#fAmt'); if (amt !== '25000') errors.push(`[${tag}] commission auto = ${amt}`);
  await shot(page, `rep-${W}-deal-form`, false);
  await page.click('#sheetForm button[type=submit]'); await page.waitForTimeout(600);
  const kpi = await page.textContent('#kpis'); if (!/Deals this month/.test(kpi) || !/25,000/.test(kpi)) errors.push(`[${tag}] KPI tile: ${kpi}`);
  await shot(page, `rep-${W}-today-after`);

  // viewing check-in / notes / check-out
  const minBtn = await page.$('#due [data-min]');
  if (minBtn) { await minBtn.click(); await page.waitForTimeout(250); await page.fill('#miPlace', 'Sample Tower lobby'); await page.click('#meetInForm button[type=submit]'); await page.waitForTimeout(600);
    await page.fill('#liveNotes', 'Budget 2.2m cash, wants golden visa, likes the villa.'); await page.waitForTimeout(1500); await shot(page, `rep-${W}-live-viewing`, false);
    await page.click('#liveMeeting [data-mout]'); await page.waitForTimeout(500); } else errors.push(`[${tag}] no Check in button on due list`);

  // calendar day with items
  await tab(page, 'cal'); await shot(page, `rep-${W}-cal-after`);

  // Brochure maker
  await tab(page, 'papers');
  await page.click('[data-mknew="brochure"]'); await page.waitForTimeout(400);
  await page.fill('#mk_client', 'Sample Client'); await page.fill('#mk_project', 'Sample Tower'); await page.fill('#mk_location', 'Dubai South');
  await page.fill('#mk_developer', 'Sample Developments'); await page.fill('#mk_unitType', '2-bedroom apartment'); await page.fill('#mk_size', '1,180');
  await page.fill('#mk_price', '1,450,000'); await page.fill('#mk_handover', 'Q4 2027'); await page.fill('#mk_yield', '7');
  await page.fill('#mk_paymentPlan', '10% on booking\n50% during construction\nOn handover 40%');
  await page.fill('#mk_features', 'Balcony with park views\nShared pool and gym\nNear Al Maktoum airport\nCovered parking\nKids play area');
  await page.fill('#mk_agentPhone', '+971 50 123 4567'); await page.fill('#mk_note', 'As discussed, this one ticks the yield and the handover date.');
  await page.setInputFiles('#mk_files', ['tower.jpg', 'living.jpg', 'pool.jpg', 'bedroom.jpg'].map((f) => path.join(IMG, f)));
  await page.waitForTimeout(1500);
  const nPh = await page.evaluate(() => MK.photos.length); if (nPh !== 4) errors.push(`[${tag}] brochure photos = ${nPh}`);
  await shot(page, `rep-${W}-brochure-maker`, false);
  if (W >= 1000) { const html = await page.evaluate(() => mkBuild()); await renderHTML(browser, html, 'brochure-full.png', 900, 1200); }
  await page.click('[data-mksave]'); await page.waitForTimeout(800);
  const dupBtn = await page.$('[data-mkdup]'); if (!dupBtn) errors.push(`[${tag}] no Duplicate button after save`);
  await page.click('[data-mkdl]'); await page.waitForTimeout(300);
  await dupBtn?.click(); await page.waitForTimeout(500);
  const cl = await page.inputValue('#mk_client'); const pj = await page.inputValue('#mk_project'); if (cl !== '' || pj !== 'Sample Tower') errors.push(`[${tag}] duplicate fields client="${cl}" project="${pj}"`);
  await page.fill('#mk_client', 'Second Client'); await page.waitForTimeout(500); await page.click('[data-mksave]'); await page.waitForTimeout(800);
  await shot(page, `rep-${W}-brochure-dup`, false);
  await closeSheet(page);
  const mkRows = await page.evaluate(() => document.querySelectorAll('#mkList [data-mkopen]').length); if (mkRows !== 2) errors.push(`[${tag}] brochure rows = ${mkRows}`);
  // reopen saved one: photos load from db
  await page.click('#mkList [data-mkopen]'); await page.waitForTimeout(800);
  const reph = await page.evaluate(() => MK.photos.filter((p) => p.data).length); if (reph !== 4) errors.push(`[${tag}] reopened brochure photos = ${reph}`);
  await closeSheet(page);

  // Invitation maker
  await page.click('[data-mknew="invite"]'); await page.waitForTimeout(400);
  await page.fill('#mk_client', 'Sample Client'); await page.selectOption('#mk_salutation', 'Ms'); await page.fill('#mk_occasion', 'Private viewing');
  await page.fill('#mk_venue', 'Sample Tower'); await page.fill('#mk_date', addDays(T, 8)); await page.fill('#mk_time', '19:00');
  await page.fill('#mk_address', 'Sample Tower sales gallery, Dubai South, Dubai'); await page.fill('#mk_dress', 'Smart casual');
  await page.fill('#mk_rsvpPhone', '+971 50 123 4567'); await page.fill('#mk_line', 'It would be a pleasure to show you the new phase before it opens to the public.');
  await page.setInputFiles('#mk_files', path.join(IMG, 'tower.jpg')); await page.waitForTimeout(1200);
  await shot(page, `rep-${W}-invite-maker`, false);
  if (W >= 1000) { const html = await page.evaluate(() => mkBuild()); await renderHTML(browser, html, 'invite-full.png', 1080, 1350);
    await page.evaluate(() => { MK.photos = []; }); const h2 = await page.evaluate(() => mkBuild()); await renderHTML(browser, h2, 'invite-nophoto.png', 1080, 1350); }
  await page.click('[data-mksave]'); await page.waitForTimeout(800); await page.click('[data-mkdl]'); await page.waitForTimeout(300);
  await closeSheet(page);
  await shot(page, `rep-${W}-papers-after`); await overflowCheck(page, tag, 'papers after');

  // Letter
  await page.click('[data-newletter]'); await page.waitForTimeout(300);
  await page.click('#ltType [data-v="Salary certificate"]'); await page.fill('#ltDetails', 'Salary certificate for my bank, monthly salary [add].');
  await page.click('#ltForm button[type=submit]'); await page.waitForTimeout(1500);
  await shot(page, `rep-${W}-letter-sheet`, false);
  if (W >= 1000) { const html = await page.evaluate(() => { const it = apItems(me).find((x) => x.kind === 'letter'); return letterHTML(it.letter, null); }); await renderHTML(browser, html, 'letter-draft.png', 900, 1200); }
  await page.click('[data-psubmit]'); await page.waitForTimeout(500);

  // Commission invoice via document maker
  await page.click('[data-doctype="Invoice"]'); await page.waitForTimeout(200);
  await page.fill('#dClient', 'Sample Client'); await page.dispatchEvent('#dClient', 'input'); await page.waitForTimeout(200);
  const dAmt = await page.inputValue('#dAmt'); if (dAmt !== '25000') errors.push(`[${tag}] invoice commission prefill = ${dAmt}`);
  await page.click('#docForm button[type=submit]'); await page.waitForTimeout(700);
  await shot(page, `rep-${W}-invoice`, false);
  const invBody = await page.evaluate(() => docsList.find((d) => d.type === 'Invoice')?.body || '');
  if (!/VAT 5% \| 1,250\.00/.test(invBody) || !/26,250\.00/.test(invBody) || !/104507623700003/.test(invBody)) errors.push(`[${tag}] invoice body wrong:\n${invBody}`);
  await page.click('[data-dl]'); await page.waitForTimeout(300); await closeSheet(page);
  // investment proposal with Layla
  await page.click('[data-doctype="Investment proposal"]'); await page.fill('#dClient', 'Sample Client'); await page.fill('#dAsk', 'Budget 1.5m, yield'); await page.click('#docForm button[type=submit]'); await page.waitForTimeout(800);
  await shot(page, `rep-${W}-proposal`, false); await closeSheet(page);

  // Layla chat modes
  await page.click('#hzBtn'); await page.waitForTimeout(300);
  for (const m of ['ask', 'checkin', 'train', 'roleplay', 'well']) { await page.click(`[data-mode="${m}"]`); await page.waitForTimeout(200); if (m === 'roleplay') { await page.click('[data-rp="Golden-visa buyer"]'); await page.waitForTimeout(500); } await shot(page, `rep-${W}-layla-${m}`, false); }
  await page.click('#hzClose');

  // Finish my day
  await tab(page, 'today'); await page.click('#finishDay'); await page.waitForTimeout(1200);
  await shot(page, `rep-${W}-day-report`, false); await closeSheet(page);
  await shot(page, `rep-${W}-today-finished`);
  const rep = await page.evaluate(() => (DR[me] || []).find((x) => x.date === dxb()));
  if (!rep || /Hours worked|punch/i.test(rep.body)) errors.push(`[${tag}] day report missing or mentions hours: ${rep && rep.body}`);
  // period report make (week) via function
  const pr = await page.evaluate(async () => { const r = await makePeriodReport(me, 'week', weekStart(dxb())); return r.body; });
  if (/Attendance|Late starts|Hours/i.test(pr)) errors.push(`[${tag}] period report mentions attendance`);
  if (W >= 1000) fs.writeFileSync(path.join(SHOTS, 'period-report.md'), pr);

  // tour
  await page.click('#helpBtn'); await page.waitForTimeout(500); await shot(page, `rep-${W}-tour-1`, false);
  let steps = 1; while (await page.isVisible('[data-tour="next"]') && steps < 25) { const txt = await page.textContent('[data-tour="next"]'); if (steps === 12) await shot(page, `rep-${W}-tour-12`, false); await page.click('[data-tour="next"]'); await page.waitForTimeout(250); steps++; if (/Start using/.test(txt)) break; }
  if (steps < 14) errors.push(`[${tag}] tour only had ${steps} steps`);

  const dls = await page.evaluate(() => window.__downloads); if (dls.length < 3) errors.push(`[${tag}] downloads: ${JSON.stringify(dls)}`);
  fs.writeFileSync(path.join(SHOTS, `downloads-${W}.json`), JSON.stringify(dls, null, 1));
  const dump = await page.evaluate(() => window.__dump());
  await ctx.close();
  return dump;
}

async function ownerRun(browser, width, repDump) {
  // Owner sees the rep's data, including the letter the rep sent for signature.
  const extra = {}; for (const [k, v] of Object.entries(repDump)) if (!k.startsWith('data/users/')) extra[k] = v;
  const { ctx, page, tag } = await newPage(browser, 'owner', width, extra);
  const W = width;
  await shot(page, `owner-${W}-team`); await overflowCheck(page, tag, 'team');
  for (const k of ['today', 'leads', 'cal', 'papers']) { await tab(page, k); await shot(page, `owner-${W}-${k}`); await overflowCheck(page, tag, k); }
  // approve the pending letter
  await tab(page, 'papers');
  const pend = await page.$('#ownerPend [data-openpaper]');
  if (pend) { await pend.click(); await page.waitForTimeout(500); await shot(page, `owner-${W}-approve`, false); await page.click('[data-approve]'); await page.waitForTimeout(600);
    if (W >= 1000) { const html = await page.evaluate(() => { for (const u in OF) for (const o of OF[u]) return letterHTML(o.letter, o.seal); return ''; }); if (html) await renderHTML(browser, html, 'letter-signed.png', 900, 1200); else errors.push(`[${tag}] no official letter after approve`); }
  } else errors.push(`[${tag}] no pending letter for the owner`);
  // switch viewing to Yasir and look at Today / papers
  await page.selectOption('#repPick', REP).catch(() => errors.push(`[${tag}] cannot pick rep`)); await page.waitForTimeout(400);
  await tab(page, 'papers'); await shot(page, `owner-${W}-papers-yasir`);
  await tab(page, 'team'); await page.click('#makeReport'); await page.waitForTimeout(600); await shot(page, `owner-${W}-team-after`);
  await ctx.close();
}

(async () => {
  const browser = await chromium.launch();
  try {
    for (const w of [400, 1280]) { const dump = await repRun(browser, w); await ownerRun(browser, w, dump); }
  } catch (e) { errors.push('TEST CRASH: ' + (e.stack || e)); }
  await browser.close();
  fs.writeFileSync(path.join(SHOTS, 'errors.txt'), errors.join('\n'));
  if (errors.length) { console.log('FAIL\n' + errors.join('\n')); process.exit(1); }
  console.log('PASS: no page errors, console errors or failed checks');
})();
