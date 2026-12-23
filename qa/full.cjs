const {chromium}=require('../tmp/node_modules/playwright'),path=require('path');
const [w,...ps]=process.argv.slice(2);
(async()=>{const b=await chromium.launch({channel:'chrome'});const U='file://'+path.resolve('../../index-final.html');
for(const p of ps){const pg=await b.newPage({viewport:{width:+w,height:900}});await pg.goto(U+'#'+p);await pg.waitForTimeout(600);
 const H=await pg.evaluate(()=>document.body.scrollHeight);for(let y=0;y<H;y+=500){await pg.evaluate(y=>scrollTo(0,y),y);await pg.waitForTimeout(120)}
 await pg.waitForTimeout(1200);await pg.evaluate(()=>scrollTo(0,0));await pg.waitForTimeout(300);
 await pg.screenshot({path:`../tmp/full/${p}-${w}.png`,fullPage:true});await pg.close()}
await b.close()})();
