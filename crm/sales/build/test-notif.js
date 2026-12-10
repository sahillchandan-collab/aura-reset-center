const fs=require('fs'),path=require('path');
let src=fs.readFileSync(path.join(__dirname,'test-letters.js'),'utf8');
src=src.slice(0,src.indexOf('\n(async () => {'));
eval(src+`
(async () => {
  const browser = await chromium.launch();
  for (const [who,w] of [['owner',1280],['owner',400],['rep',400]]) {
    const { ctx, page, tag } = await newPage(browser, who, w, { 'notices/n1': { to: 'all', text: 'Test notification', by: 'u_owner', createdAt: Date.now() - 60000 } });
    await page.waitForTimeout(4200);
    const badge = await page.evaluate(()=>{ const b=document.querySelector('#bellN'); return b&&!b.hidden?b.textContent:''; });
    if (who==='rep' && !badge) errors.push('['+tag+'] rep has no badge for message');
    if (who==='owner' && !badge) errors.push('['+tag+'] no unread badge for owner');
    await page.click('#bellBtn'); await page.waitForTimeout(500);
    const n = await page.$$eval('#nfList .nf', x=>x.length);
    if (!n) errors.push('['+tag+'] empty feed');
    await overflowCheck(page, tag, 'notifications');
    await page.screenshot({ path: path.join(SHOTS, 'notif-'+who+'-'+w+'.png') });
    await page.click('#nfFilter [data-v="papers"]'); await page.waitForTimeout(200);
    await page.click('#sheet [data-close]'); await page.waitForTimeout(400);
    const badge2 = await page.evaluate(()=>{ const b=document.querySelector('#bellN'); return b&&!b.hidden?b.textContent:''; });
    if (badge2) errors.push('['+tag+'] badge not cleared: '+badge2);
    if (who==='owner' && w===1280) { // live toast when the rep logs something
      await page.evaluate(()=>{ window.__osc=0; const C=window.AudioContext; const P=C.prototype.createOscillator; C.prototype.createOscillator=function(){ window.__osc++; return P.call(this); }; });
      await page.mouse.click(5,300); await page.waitForTimeout(200);
      await page.evaluate(async()=>{ const db=await window.claude.use('db'); await db.collection('activities').add({repId:'u_yasir',type:'call',business:'Live Client',outcome:'Interested',date:'2026-12-10',createdAt:Date.now()+1800000,updatedAt:Date.now()+1800000}); });
      await page.waitForTimeout(900);
      const t = await page.evaluate(()=>document.querySelector('.toast')?.textContent||'');
      if (!/Live Client/.test(t)) errors.push('['+tag+'] no live toast: '+t);
      const b3 = await page.evaluate(()=>document.querySelector('#bellN')?.textContent||'');
      const osc = await page.evaluate(()=>window.__osc); if (!osc) errors.push('['+tag+'] no chime played');
      if (b3!=='1') errors.push('['+tag+'] badge after live event = '+b3);
    }
    await ctx.close();
  }
  await browser.close();
  console.log(errors.length ? 'FAIL\\n' + errors.join('\\n') : 'PASS notifications');
})();`);
