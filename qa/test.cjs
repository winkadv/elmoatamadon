// Interaction tests for all 10 views at 390 and 1280.
const {chromium}=require('../tmp/node_modules/playwright'),path=require('path');
(async()=>{const b=await chromium.launch({channel:'chrome'});const U='file://'+path.resolve('../../index-final.html');
for(const w of [390,1280])for(const k of [0])for(const p of ['home','service','brand','match','about','team','certs','warranty','blog','article','track']){
 const pg=await b.newPage({viewport:{width:w,height:860}});const errs=[];pg.on('pageerror',e=>errs.push(e.message));
 await pg.goto(U+`#${p}`);await pg.waitForTimeout(400);const r={};
 if(w<900){const m=pg.locator('#stage [data-menu]');await m.click();r.menu=await pg.evaluate(()=>{const n=document.querySelector('#stage header nav');return getComputedStyle(n).display!=='none'&&n.getBoundingClientRect().height>100});await m.click()}
 const f=pg.locator('#stage form[data-form]').first();if(await f.count()){await f.scrollIntoViewIfNeeded();await pg.waitForTimeout(1200);
 const steps=await f.locator('[data-step]').count();
 if(steps){await f.locator('[data-next]').first().click();r.blockEmpty=await f.locator('[data-step]').nth(1).isHidden();
  await f.locator('[data-pick="d"]').first().click();await f.locator('[data-next]').first().click();r.step2=await f.locator('[data-step]').nth(1).isVisible();
  await f.locator('select[name=a]').selectOption({index:1});await f.locator('input[name=c]').fill('المنصورة');await f.locator('[data-step]').nth(1).locator('[data-next]').click();
  await f.locator('input[name=n]').fill('أحمد');await f.locator('input[name=p]').fill('01012345678');await f.locator('[data-pick="t"]').first().click();await f.locator('button[type=submit]').click();}
 else{await f.locator('button[type=submit]').click();r.err=await f.locator('output').textContent();
  for(const pick of ['d','f']){const c=f.locator(`[data-pick="${pick}"]`);if(await c.count())await c.first().click()}
  await f.locator('input[name=n]').fill('أحمد');await f.locator('input[name=p]').fill('01012345678');
  for(const s of await f.locator('input[required]:not(.sr)').all())if(!(await s.inputValue()))await s.fill('المنصورة');
  for(const s of await f.locator('select[required]').all())if(!(await s.inputValue()))await s.selectOption({index:1});
  await f.locator('button[type=submit]').click()}
 r.ok=(await f.locator('output').textContent()).includes('تم استلام');}
 const tabs=pg.locator('#stage [role=tab]');if(await tabs.count()){await tabs.nth(2).scrollIntoViewIfNeeded();await pg.waitForTimeout(1200);await tabs.nth(2).click();r.tab=await pg.evaluate(()=>[...document.querySelectorAll('#stage [role=tabpanel]')].filter(x=>!x.hidden).length===1&&!document.querySelectorAll('#stage [role=tabpanel]')[2].hidden)}
 const ql=pg.locator('#stage details:not([open]) summary');const q=await ql.count()?await ql.first().elementHandle():null;if(q){await q.scrollIntoViewIfNeeded();await pg.waitForTimeout(1200);await q.click();r.faq=await q.evaluate(s=>s.parentElement.open)}
 const ids=await pg.evaluate(()=>{const a=[...document.querySelectorAll('#stage [id]')].map(e=>e.id);return a.filter((x,i)=>a.indexOf(x)!==i)});
 const dead=await pg.evaluate(()=>[...document.querySelectorAll('#stage a[href^="#"]')].map(a=>a.getAttribute('href')).filter(h=>!document.getElementById("t-"+h.slice(1))&&!/^#k\d-|^#whatsapp$|^#main$/.test(h)&&!document.querySelector(h)));
 const tels=await pg.evaluate(()=>document.querySelectorAll('#stage a[href^="tel:"]').length);
 console.log(w,k,p,JSON.stringify({...r,dup:ids,dead:[...new Set(dead)],tels,errs}));await pg.close()}
await b.close()})();
