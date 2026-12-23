// usage: node shot.cjs <outdir> <k> <page:home|service> <widths...>  -> full-page pngs (scaled) + overflow audit
const {chromium}=require('../tmp/node_modules/playwright'),sharp=require('../tmp/node_modules/sharp'),path=require('path');
const [o,k,p,...ws]=process.argv.slice(2);
(async()=>{const b=await chromium.launch({channel:'chrome'});
for(const w of ws.map(Number)){const pg=await b.newPage({viewport:{width:w,height:860},reducedMotion:'reduce'});
pg.on('pageerror',e=>console.log('ERR',e.message));pg.on('console',m=>{if(m.type()==='error')console.log('CONSOLE',m.text())});
await pg.goto('file://'+path.resolve('../../index-final.html')+`#${p}`);await pg.waitForTimeout(1500);
const a=await pg.evaluate(()=>{const W=document.documentElement.clientWidth,over=[];document.querySelectorAll('#stage *').forEach(e=>{const r=e.getBoundingClientRect();if(r.width&&(r.right>W+1||r.left<-1)&&getComputedStyle(e).position!=='fixed'){let x=e;while(x&&x!==document.body){const cs=getComputedStyle(x);if(cs.overflowX!=='visible'&&x!==e)return;x=x.parentElement}over.push(e.className||e.tagName)}});
const small=[...document.querySelectorAll('#stage a,#stage button,#stage summary,#stage input,#stage select')].filter(e=>{const r=e.getBoundingClientRect();return r.width&&r.height<40&&!e.closest('p,li,.a-crumb,nav[aria-label="مسار الصفحة"]')}).map(e=>e.className||e.textContent.trim().slice(0,20));
const imgs=[...document.querySelectorAll('#stage img')].filter(i=>!i.getAttribute('src')).length;
return {sw:document.documentElement.scrollWidth,W,over:[...new Set(over)].slice(0,8),small:[...new Set(small)].slice(0,8),imgs,h:document.documentElement.scrollHeight}});
console.log(w,JSON.stringify(a));
const f=`${o}/k${k}${p[0]}-${w}.png`;await pg.screenshot({path:f,fullPage:true});
const m=await sharp(f).metadata(),H=w>500?2600:3000,c=[];let x=0;for(let y=0;y<m.height;y+=H){c.push({input:await sharp(f).extract({left:0,top:y,width:m.width,height:Math.min(H,m.height-y)}).toBuffer(),left:x,top:0});x+=m.width+20}
await sharp({create:{width:x,height:Math.min(H,m.height),channels:3,background:'#888'}}).composite(c).png().toBuffer().then(B=>sharp(B).resize({width:Math.min(x,2000)}).png().toFile(f.replace(".png","-s.png")));;await pg.close()}
await b.close()})();
