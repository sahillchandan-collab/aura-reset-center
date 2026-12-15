const fs=require('fs'),path=require('path');
let src=fs.readFileSync(path.join(__dirname,'test-letters.js'),'utf8');
src=src.slice(0,src.indexOf('\n(async () => {'));
eval(src+`
(async () => {
  const browser = await chromium.launch();
  for (const w of [400,1280]) {
    const { ctx, page, tag } = await newPage(browser, 'rep', w, { 'staff/u_yasir': { name: 'Yasir Salah', title: 'Managing Partner' } });
    await tab(page,'papers');
    // 1) Ask Layla, signed by me
    await page.click('[data-newletter]'); await page.waitForTimeout(300);
    if (!(await page.$('#lt_signAs'))) errors.push('['+tag+'] no signer choice in Ask Layla form');
    await page.click('#lt_signAs [data-v="me"]'); await page.waitForTimeout(150);
    if ((await page.inputValue('#lt_signTitle'))!=='Managing Partner') errors.push('['+tag+'] staff designation not prefilled');
    if (await page.isHidden('#lt_titleWrap')) errors.push('['+tag+'] designation field not shown');
    await page.fill('#lt_signTitle','Senior Property Consultant');
    await page.fill('#ltDetails','Salary certificate for embassy.');
    await page.screenshot({ path: path.join(SHOTS,'sign-ask-'+w+'.png') });
    await page.click('#ltForm [type=submit]'); await page.waitForTimeout(1500);
    const html = await page.evaluate(()=>{ const it=(AP[me]||[]).find(x=>x.kind==='letter'); return it?letterHTML(it.letter,null):''; });
    if (!/Yasir Salah<\\/b><br>Senior Property Consultant/.test(html)) errors.push('['+tag+'] draft footer not Yasir: '+(html.match(/class=line>.{0,160}/)||[''])[0]);
    await closeSheet(page);
    // 2) Letter editor, signed by me, then switch back
    await page.click('[data-writeletter]'); await page.waitForTimeout(400);
    
    await page.click('#le_signAs [data-v="me"]'); await page.waitForTimeout(700);
    let t = await page.frameLocator('#docFrame').locator('.line').innerText();
    if (!/Yasir Salah/.test(t)||!/Managing Partner/.test(t)) errors.push('['+tag+'] editor preview footer: '+t);
    await overflowCheck(page, tag, 'letter editor signer');
    await page.screenshot({ path: path.join(SHOTS,'sign-editor-'+w+'.png') });
    await page.click('#le_signAs [data-v="owner"]'); await page.waitForTimeout(700);
    t = await page.frameLocator('#docFrame').locator('.line').innerText();
    if (!/Owner/.test(t)) errors.push('['+tag+'] owner footer not restored: '+t);
    await ctx.close();
  }
  // 3) owner approves a rep letter signed by the rep: signature shows rep name, stamp present
  const seedL = { 'approvals/u_yasir/items/p9': { repId:'u_yasir', kind:'letter', title:'Letter · X', client:'X', status:'pending', letter:{ type:'Letter', to:'X', subject:'S', body:'Dear X,\\n\\nHello.', signAs:'me', signerName:'Yasir Ahmed', signerTitle:'Property Consultant', ref:'BPL-1', date:dxb() }, createdAt:Date.now(), updatedAt:Date.now() } };
  const { ctx, page, tag } = await newPage(browser, 'owner', 1280, seedL);
  await tab(page,'papers'); await page.waitForTimeout(400);
  const pend = await page.$('#ownerPend [data-openpaper]');
  if (pend) { await pend.click(); await page.waitForTimeout(500); await page.click('[data-approve]'); await page.waitForTimeout(700);
    const html = await page.evaluate(()=>{ for (const u in OF) for (const o of OF[u]) return letterHTML(o.letter,o.seal); return ''; });
    if (!/class=sigs[^>]*>Yasir Ahmed</.test(html)) errors.push('['+tag+'] signed signature not Yasir');
    if (!/class=stamp/.test(html)) errors.push('['+tag+'] no stamp');
    const c2 = await browser.newContext({ viewport:{width:900,height:1200} }); const p2=await c2.newPage(); await p2.setContent(html,{waitUntil:'networkidle'}); await p2.waitForTimeout(400); await p2.screenshot({path:path.join(SHOTS,'sign-signed.png'),fullPage:true}); await c2.close();
  } else errors.push('['+tag+'] no pending letter');
  await ctx.close(); await browser.close();
  console.log(errors.length ? 'FAIL\\n' + errors.join('\\n') : 'PASS signer');
})();`);
