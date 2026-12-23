(function(){
const stage=document.getElementById('stage'),reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;let cur=null,timers=[];
const TITLES={home:'المعتمدون | صيانة الأجهزة المنزلية في بيتك بضمان مكتوب',service:'صيانة غسالات في المنزل في نفس اليوم | المعتمدون',brand:'صيانة كريازي في بيتك | المعتمدون',match:'صيانة غسالات كريازي في المنصورة | المعتمدون',about:'من نحن | المعتمدون',team:'فريق العمل والفنيون | المعتمدون',certs:'الاعتمادات والشهادات | المعتمدون',warranty:'الضمان وما بعد البيع | المعتمدون',blog:'المدونة | المعتمدون',article:'الغسالة لا تصرّف المياه؟ خمسة أسباب وحلولها | المعتمدون',track:'تتبع طلبك | المعتمدون'};
function route(){const m=location.hash.match(/^#([a-z]+)$/);if(m&&document.getElementById('t-'+m[1])){if(m[1]!==cur)render(m[1]);else scrollTo(0,0);return}if(!cur)render('home')}
function render(p){
  if(window.ScrollTrigger)ScrollTrigger.getAll().forEach(t=>t.kill());
  timers.forEach(clearInterval);timers=[];stage.innerHTML=document.getElementById('t-'+p).innerHTML;
  stage.querySelectorAll('img[data-src]').forEach(i=>{i.src=PH[i.dataset.src]});
  cur=p;document.title=TITLES[p];
  window.scrollTo(0,0);init();
}
addEventListener('hashchange',route);
function msg(o,t,err){o.textContent=t;o.classList.toggle('err',!!err)}
function check(scope){let bad=null;scope.querySelectorAll('input,select,textarea').forEach(f=>{if(f.disabled)return;const ok=f.checkValidity();f.setAttribute('aria-invalid',!ok);if(!ok&&!bad)bad=f});if(bad)bad.focus();return !bad}
function slider(el){
  const sec=el.closest('section'),track=el.querySelector('.slider-track'),n=+el.dataset.slider;let i=0,busy=false,paused=false;
  const step=()=>{const c=track.children;return Math.abs(c[1].getBoundingClientRect().left-c[0].getBoundingClientRect().left)};
  const set=a=>{track.style.transition=a?'transform .65s cubic-bezier(.65,0,.35,1)':'none';track.style.transform='translateX('+(i*step())+'px)'};
  const go=d=>{if(busy)return;busy=true;if(d<0&&i===0){i=n;set(false);track.offsetWidth}i+=d;set(true);
    setTimeout(()=>{if(i>=n){i-=n;set(false)}busy=false},reduce?0:680)};
  sec.querySelector('[data-next]').onclick=()=>go(1);sec.querySelector('[data-prev]').onclick=()=>go(-1);
  let x0=null;el.addEventListener('pointerdown',e=>{x0=e.clientX});el.addEventListener('pointerup',e=>{if(x0===null)return;const dx=e.clientX-x0;x0=null;if(Math.abs(dx)>40)go(dx>0?1:-1)});
  sec.addEventListener('mouseenter',()=>paused=true);sec.addEventListener('mouseleave',()=>paused=false);
  sec.addEventListener('focusin',()=>paused=true);sec.addEventListener('focusout',()=>paused=false);
  addEventListener('resize',()=>set(false));
  if(!reduce)timers.push(setInterval(()=>{if(!paused&&!document.hidden)go(1)},4500));
}
function init(){
  stage.querySelectorAll('[data-menu]').forEach(b=>{const h=b.closest('header');
    b.onclick=()=>{const o=h.classList.toggle('open');b.setAttribute('aria-expanded',o);b.setAttribute('aria-label',o?'إغلاق القائمة':'فتح القائمة')};
    h.querySelectorAll('nav a').forEach(a=>a.addEventListener('click',()=>{h.classList.remove('open');b.setAttribute('aria-expanded','false')}))});
  stage.querySelectorAll('form[data-form]').forEach(f=>{const out=f.querySelector('output');
    f.addEventListener('input',e=>{if(e.target.getAttribute('aria-invalid')==='true'&&e.target.checkValidity())e.target.setAttribute('aria-invalid','false')});
    f.addEventListener('submit',e=>{e.preventDefault();if(!check(f)){msg(out,'من فضلك أكمل الحقول المطلوبة بشكل صحيح.',true);return}
      msg(out,'تم استلام طلبك. هذا عرض تجريبي، ولن يُرسل الطلب فعليًا.');f.reset()})});
  stage.querySelectorAll('[data-slider]').forEach(slider);
  const grid=stage.querySelector('[data-posts]');if(grid){const cards=[...grid.children],feat=stage.querySelector('[data-feat]'),nums=stage.querySelector('[data-pgnums]'),pager=stage.querySelector('[data-pager]'),resEl=stage.querySelector('[data-res]'),empty=stage.querySelector('.posts-empty'),per=6;let cat='all',page=1;
    const show=els=>{els.forEach(e=>e.hidden=false);if(window.gsap){gsap.set(els,{autoAlpha:1,y:0});if(!reduce)gsap.from(els,{y:16,autoAlpha:0,duration:.45,stagger:.05,ease:'power2.out',clearProps:'transform'})}};
    const apply=(scroll)=>{const list=cards.filter(c=>cat==='all'?!c.dataset.f:c.dataset.cat===cat),pages=Math.max(1,Math.ceil(list.length/per));page=Math.min(page,pages);
      cards.forEach(c=>c.hidden=true);feat.hidden=true;const vis=list.slice((page-1)*per,page*per);if(cat==='all'&&page===1)vis.unshift(feat);show(vis);
      const total=list.length+(cat==='all'?1:0);resEl.textContent=total+(total>10||total<3?' مقالًا':' مقالات');empty.hidden=total>0;
      pager.hidden=pages<2;nums.innerHTML=Array.from({length:pages},(_,i)=>`<button type="button" class="pg" data-pg="${i+1}"${i+1===page?' aria-current="page"':''} aria-label="صفحة ${i+1}">${i+1}</button>`).join('');
      pager.querySelector('[data-pg=prev]').disabled=page===1;pager.querySelector('[data-pg=next]').disabled=page===pages;
      if(scroll)stage.querySelector('#f-posts').scrollIntoView({behavior:reduce?'auto':'smooth',block:'start'})};
    stage.querySelectorAll('[data-filter]').forEach(c=>c.onclick=()=>{cat=c.dataset.filter;page=1;stage.querySelectorAll('[data-filter]').forEach(x=>x.setAttribute('aria-pressed',x===c));apply(false)});
    pager.addEventListener('click',e=>{const t=e.target.closest('[data-pg]');if(!t||t.disabled)return;const v=t.dataset.pg;page=v==='prev'?page-1:v==='next'?page+1:+v;apply(true)});
    apply(false)}
  stage.querySelectorAll('form[data-track]').forEach(f=>{const out=f.querySelector('output'),res=stage.querySelector('[data-track-result]');
    f.addEventListener('submit',e=>{e.preventDefault();if(!check(f)){msg(out,'أدخل رقم موبايل صحيح من 11 رقمًا يبدأ بـ 01.',true);res.hidden=true;return}stage.querySelector('[data-track-empty]').hidden=true;
      msg(out,'');res.hidden=false;res.focus({preventScroll:true});if(window.gsap&&!reduce)gsap.from(res.querySelectorAll('.track-top,.track-info,.timeline li,.track-act'),{y:16,autoAlpha:0,duration:.5,stagger:.08,ease:'power2.out',clearProps:'all'});
      if(innerWidth<961)res.scrollIntoView({behavior:reduce?'auto':'smooth',block:'start'})})});
  if(reduce||!window.gsap)return;
  gsap.registerPlugin(ScrollTrigger);
  gsap.from(stage.querySelectorAll('[data-in]'),{y:28,autoAlpha:0,duration:.9,stagger:.1,ease:'power3.out',clearProps:'all'});
  stage.querySelectorAll('[data-clip]').forEach(el=>gsap.fromTo(el,{clipPath:'inset(0 0 100% 0 round 28px)'},{clipPath:'inset(0 0 0% 0 round 28px)',duration:1.2,ease:'power3.inOut',clearProps:'clipPath'}));
  const rv=stage.querySelectorAll('[data-rv]');gsap.set(rv,{autoAlpha:0,y:24});
  ScrollTrigger.batch(rv,{start:'top 90%',once:true,onEnter:b=>gsap.to(b,{autoAlpha:1,y:0,duration:.7,stagger:.08,ease:'power2.out',overwrite:true})});
  stage.querySelectorAll('[data-count]').forEach(el=>{const end=+el.dataset.count,o={v:0};ScrollTrigger.create({trigger:el,start:'top 92%',once:true,onEnter:()=>gsap.to(o,{v:end,duration:1.4,ease:'power2.out',onUpdate:()=>{el.textContent=Math.round(o.v).toLocaleString('en-US')}})})});
  stage.querySelectorAll('[data-flow]').forEach(fl=>{const line=fl.querySelector('[data-line]'),steps=fl.querySelectorAll('[data-step]');
    const tl=gsap.timeline({scrollTrigger:{trigger:fl,start:'top 75%',once:true}});
    tl.fromTo(line,{scaleX:0,scaleY:0},{scaleX:1,scaleY:1,duration:1.4,ease:'power2.inOut'},0);
    steps.forEach((s,i)=>tl.add(()=>s.classList.add('on'),.15+i*.35))});
}
route();
})();
