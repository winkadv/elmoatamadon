// Final site: homepage + washing-machine service page on one design system.
import {blogSec} from './blog.mjs';
import {faqSvc,parts,TEL,TELH,WA,WAH,num,ic,waIc,logo,img,devices,areas,brands,creds,reviews,faults,prices,faqHome,hours} from './data.mjs';
export const cnt=(pre,n)=>`<bdi dir="ltr">${pre}<span data-count="${n}">${Number(n).toLocaleString('en-US')}</span></bdi>`;
export const head=(eye,h,p,cls='')=>`<div class="head ${cls}" data-rv><p class="eyebrow">${eye}</p><h2>${h}</h2>${p?`<p class="sub">${p}</p>`:''}</div>`;
export const allReviews=[[...reviews[0],'غسالة'],[...reviews[1],'مكيف'],[...reviews[2],'ثلاجة'],
 ['اتصلت الصبح وجالي الفني بعد الظهر، والسخان شغال من ساعتها بدون مشاكل.','محمد عبد الحميد','شبين الكوم','سخان'],
 ['الفني كان محترم جدًا ومعاه بطاقة تعريف، وكتب الضمان على الجهاز قدامي.','هبة السيد','بنها','غسالة أطباق'],
 ['غيروا كارتة الغسالة بقطعة أصلية، والسعر كان نفس اللي قالوه في التليفون.','أحمد شوقي','كفر الشيخ','غسالة'],
 ['المكيف رجع يبرد كويس بعد التنظيف وشحن الفريون، والمتابعة بعدها كانت ممتازة.','ياسمين عادل','المحلة الكبرى','مكيف'],
 ['ثاني مرة أتعامل معاهم، نفس الالتزام بالمواعيد ونفس الأمانة في التسعير.','عمرو حسن','ميت غمر','ثلاجة']];
export const pad2=i=>num(String(i+1).padStart(2,'0'));

/* ---------- Navbar (from v7 / 3) ---------- */
export const NAV=[['#home','الرئيسية','home'],['#service','الخدمات','service'],['#brand','الماركات','brand'],['#about','من نحن','about'],['#blog','المدونة','blog'],['#track','تتبع طلبك','track']];
export const header=(p)=>`<header class="hd"><div class="wrap hd-in"><a href="#home" class="brand" aria-label="المعتمدون، الصفحة الرئيسية">${logo('logo')}</a>
<nav class="nav" aria-label="القائمة الرئيسية">${NAV.map(([h,t,k])=>`<a href="${h}"${k===p?' aria-current="page"':''}>${t}</a>`).join('')}<a href="${TELH}" class="btn btn-primary nav-call">اتصل ${num(TEL)} ${ic('phone')}</a></nav>
<a href="#f-book" class="btn btn-outline hd-book">احجز زيارة</a><a href="${TELH}" class="btn btn-primary hd-call">${num(TEL)} ${ic('phone')}</a>
<button class="burger" type="button" data-menu aria-expanded="false" aria-label="فتح القائمة">${ic('menu','b-open')}${ic('close','b-close')}</button></div></header>`;

/* ---------- Footer + mobile call bar (from v7 / 3) ---------- */
export const footer=()=>`<footer class="ft"><div class="wrap"><div class="ft-top"><div>${logo('logo')}<p>مركز صيانة معتمد للأجهزة المنزلية في دلتا مصر.</p></div><a href="${TELH}" class="ft-hot"><span class="ft-hot-tx"><small>الخط الساخن</small><b>${num(TEL)}</b></span><span class="ft-hot-ic">${ic('phone')}</span></a></div>
<div class="ft-grid"><div><h3>الخدمات</h3><ul>${devices.map(d=>`<li><a href="#service">صيانة ${d.n}</a></li>`).join('')}</ul></div><div><h3>المحافظات</h3><ul>${areas.map(a=>`<li><a href="#match">${a[0]}</a></li>`).join('')}</ul></div>
<div><h3>تواصل</h3><ul><li>الخط الساخن ${num(TEL)}</li><li>واتساب ${num(WA)}</li><li>${hours}</li></ul></div><div><h3>الشركة</h3><ul>${[['#about','من نحن'],['#team','فريق العمل والفنيون'],['#certs','الاعتمادات والشهادات'],['#warranty','الضمان وما بعد البيع'],['#blog','المدونة'],['#track','تتبع طلبك']].map(([h,t])=>`<li><a href="${h}">${t}</a></li>`).join('')}</ul></div></div>
<p class="ft-low">© 2026 شركة المعتمدون لصيانة الأجهزة المنزلية. الأرقام والاعتمادات المعروضة بيانات تجريبية.</p></div></footer>`;

/* ---------- Areas (from v6 / 1) ---------- */
export const areasSec=(t)=>`<section class="sec" id="f-areas"><div class="wrap areas"><div><div class="head" data-rv><p class="eyebrow">مناطق الخدمة</p><h2>${t}</h2><p class="sub">فرق ثابتة في كل محافظة، فلا ننتظر فنيًا قادمًا من مدينة أخرى.</p></div>
<div class="brands" data-rv>${brands.map(([k,n])=>`<a href="#brand" aria-label="صيانة ${n}">${img(k,n)}</a>`).join('')}</div></div>
<ul class="area-list">${areas.map(([g,c])=>`<li class="card area" data-rv><span class="icon-chip">${ic('pin')}</span><div><b>${g}</b><span>${c}</span></div></li>`).join('')}</ul></div></section>`;

/* ---------- Book now (from v7 / 3) ---------- */
export const book=(o={})=>{const sel=(v,x)=>v===x?' selected':'';return `<section class="sec" id="f-book"><div class="wrap"><div class="book" data-rv>
<div class="book-side"><p class="eyebrow">احجز الآن</p><h2>${o.t||'فني معتمد في بيتك اليوم'}</h2><p class="sub">اتصل بالخط الساخن أو املأ النموذج، ونتواصل معك لتأكيد الموعد.</p>
<a href="${TELH}" class="giant"><small>الخط الساخن</small><b>${num(TEL)}</b></a><a href="${WAH}" class="btn btn-white">${waIc('ic-wa')} واتساب ${num(WA)}</a></div>
<form class="book-form" data-form novalidate aria-label="${o.l||'حجز زيارة صيانة'}"><div class="fgrid">
<label class="field"><span>الاسم</span><input name="n" required autocomplete="name"></label>
<label class="field"><span>رقم الموبايل</span><input name="p" type="tel" dir="ltr" inputmode="tel" required pattern="01[0125][0-9]{8}" placeholder="01012345678" autocomplete="tel"></label>
<label class="field"><span>الجهاز</span><select name="d" required><option value="">اختر الجهاز</option>${devices.map(d=>`<option${sel(o.d,d.k)}>${d.n}</option>`).join('')}</select></label>
<label class="field"><span>العلامة التجارية</span><select name="b"><option value="">اختر</option>${brands.map(b=>`<option${sel(o.b,b[1])}>${b[1]}</option>`).join('')}<option>أخرى</option></select></label>
<label class="field"><span>المحافظة</span><select name="a" required><option value="">اختر المحافظة</option>${areas.map(a=>`<option${sel(o.a,a[0])}>${a[0]}</option>`).join('')}</select></label>
<label class="field"><span>المدينة</span><input name="c" required autocomplete="address-level2"${o.c?` value="${o.c}"`:''}></label>
<label class="field wide"><span>وصف العطل (اختياري)</span>${o.fx?`<select name="x"><option value="">اختر العطل إن عرفته</option>${faults.map(f=>`<option>${f.t}</option>`).join('')}</select>`:'<textarea name="x" rows="2" placeholder="مثال: الغسالة لا تصرّف المياه"></textarea>'}</label>
<label class="check-field wide"><input type="checkbox" name="ow"><span>الجهاز خارج فترة الضمان</span></label></div>
<button class="btn btn-primary btn-lg btn-block" type="submit">تأكيد طلب الزيارة ${ic('arrow')}</button><output role="status" class="form-out"></output></form></div></div></section>`};

export const faqSec=(list,h,sub,id='f-faq')=>`<section class="sec sec-soft" id="${id}"><div class="wrap">${head('الأسئلة الشائعة',h,sub)}
<div class="faq">${list.map(([q,a])=>`<details class="qa" data-rv><summary>${q}<span class="qa-ic">${ic('plus')}</span></summary><p>${a}</p></details>`).join('')}</div>
<p class="faq-more" data-rv>لم تجد سؤالك؟ <a href="${TELH}">اتصل بنا على ${num(TEL)}</a></p></div></section>`;

/* ---------- How we work (from v7 / 2, enhanced) ---------- */
const flow=[['phone','اتصل أو احجز','على الخط الساخن أو واتساب أو من نموذج الحجز.','دقيقة واحدة'],['cal','تأكيد الموعد','يتصل بك المركز لتحديد وقت الزيارة المناسب لك.','خلال ساعة'],['tool','فحص وتسعير','يحدد الفني العطل ويكتب السعر قبل أن يبدأ.','في نفس الزيارة'],['shield','إصلاح وضمان','تستلم الجهاز يعمل مع ملصق ضمان وإيصال باسمك.','حتى 12 شهرًا']];
const how=()=>`<section class="sec sec-soft" id="f-how"><div class="wrap"><div class="how" data-flow>
<div class="how-top">${head('كيف نعمل','من مكالمتك حتى الضمان، في أربع خطوات','خطوات واضحة، وتصلك رسالة نصية عند كل مرحلة.')}<a href="#f-book" class="btn btn-primary btn-lg how-cta" data-rv>احجز زيارة ${ic('arrow')}</a></div>
<ol class="how-steps"><span class="how-track" aria-hidden="true"><span data-line></span></span>${flow.map(([i,t,d,m],k)=>`<li data-step><div class="how-node"><span class="how-ic">${ic(i)}</span><span class="how-n">${num(k+1)}</span></div><h3>${t}</h3><p>${d}</p></li>`).join('')}</ol></div></div></section>`;

export const home=()=>`<div class="site">${header('home')}<main id="main">
<!-- Hero (from v6 / 1) -->
<section class="hero"><div class="wrap hero-grid"><div class="hero-text">
<p class="eyebrow" data-in>مركز صيانة معتمد ${num('ISO 9001:2015')}</p>
<h1 data-in>صيانة الأجهزة المنزلية في بيتك، بضمان مكتوب.</h1>
<p class="lead" data-in>فنيون معتمدون للغسالات والثلاجات والمكيفات والسخانات في ست محافظات بالدلتا. السعر قبل الإصلاح، والضمان حتى ${num('12')} شهرًا.</p>
<div class="btn-row" data-in><a href="#f-book" class="btn btn-primary btn-lg">احجز زيارة ${ic('arrow')}</a><a href="${TELH}" class="btn btn-outline btn-lg">${num(TEL)} ${ic('phone')}</a></div>
<ul class="ticks" data-in><li>${ic('check')} داخل الضمان وخارجه</li><li>${ic('check')} قطع غيار أصلية</li><li>${ic('check')} زيارة في نفس اليوم</li></ul></div>
<div class="hero-media" data-in>${img('lobby','استقبال مركز المعتمدون لصيانة الأجهزة المنزلية','hero-img')}
<div class="hero-badge"><b>${num('4.8')}</b><span><span class="stars" aria-label="5 من 5">${ic('star').repeat(5)}</span><span>تقييم أكثر من ${num('3,000')} عميل</span></span></div></div></div></section>
<!-- Services (from v7 / 3) -->
<section class="sec" id="f-services"><div class="wrap">${head('خدماتنا','صيانة ست فئات من الأجهزة','فريق متخصص لكل جهاز، وقطع الغيار الشائعة في سيارة الفني.')}
<div class="svc-wrap" data-rv>${devices.map((d,i)=>`<a class="svc" href="#service">${img(d.k,'صيانة '+d.n,'svc-img')}<span class="svc-tx"><span class="svc-n">${pad2(i)}</span><b>صيانة ${d.n}</b><small>${d.d}</small></span><span class="svc-go">${ic('arrow')}</span></a>`).join('')}</div></div></section>
${how()}
<!-- About (from v6 / 1) -->
<section class="sec"><div class="wrap about"><div class="about-img" data-rv>${img('team','فريق فنيي المعتمدون في ورشة المركز')}</div>
<div data-rv><p class="eyebrow">من نحن</p><h2>فريق واحد، ومعايير واحدة في كل زيارة</h2><p class="sub">كل فني في المعتمدون يجتاز تدريبًا معتمدًا قبل أول زيارة، ويحمل بطاقة تعريف وجهاز تسعير موحد. ونتابع معك بعد الإصلاح للتأكد من أداء الجهاز.</p>
<a href="#about" class="btn btn-outline about-more">اعرف المزيد عنا ${ic('arrow')}</a>
<dl class="stats"><div><dt>سنة في صيانة الأجهزة</dt><dd>${cnt('+',15)}</dd></div><div><dt>جهاز تم إصلاحه</dt><dd>${cnt('+',40000)}</dd></div><div><dt>فنيًا معتمدًا</dt><dd>${cnt('+',120)}</dd></div><div><dt>متوسط تقييم العملاء</dt><dd>${num('4.8 / 5')}</dd></div></dl></div></div></section>
<!-- Testimonials (from v6 / 1, looped slider) -->
<section class="sec sec-soft" aria-roledescription="carousel" aria-label="آراء العملاء"><div class="wrap"><div class="slider-head">${head('آراء العملاء','ماذا يقول عملاؤنا','تقييمات من عملاء في محافظات الدلتا بعد زيارات صيانة حقيقية.')}
<div class="slider-ctl" data-rv><button type="button" class="slider-btn" data-prev aria-label="الرأي السابق">${ic('arrow','flip')}</button><button type="button" class="slider-btn" data-next aria-label="الرأي التالي">${ic('arrow')}</button></div></div>
<div class="slider" data-slider="${allReviews.length}" data-rv><div class="slider-track">${[0,1].map(k=>allReviews.map(([q,n,c,d])=>`<figure class="card review"${k?' aria-hidden="true" inert':''}><div class="review-top"><span class="stars" aria-label="5 من 5">${ic('star').repeat(5)}</span><span class="review-dev">${d}</span></div><blockquote>${q}</blockquote><figcaption><span class="avatar" aria-hidden="true">${n[0]}</span><span><b>${n}</b><small>${c}</small></span></figcaption></figure>`).join('')).join('')}</div></div></div></section>
${areasSec('نغطي ست محافظات')}
${blogSec()}${book()}
${faqSec(faqHome,'إجابات واضحة قبل الحجز','')}
</main>${footer()}</div>`;

export const service=()=>`<div class="site">${header('service')}<main id="main">
<!-- Hero (from v7 / 3, reworked) -->
<section class="shero"><div class="wrap"><div class="banner" data-clip>${img('drum','حلة غسالة أوتوماتيك من الستانلس')}</div>
<div class="scard" data-in><div class="scard-main"><nav class="crumb" aria-label="مسار الصفحة"><a href="#home">الرئيسية</a>${ic('chev')}<a href="#home">الخدمات</a>${ic('chev')}<span aria-current="page">صيانة الغسالات</span></nav>
<h1>صيانة الغسالات <span class="h1-sub">في بيتك، وفي نفس اليوم</span></h1></div>
<div class="callpanel"><a href="${TELH}" class="callpanel-num"><span class="callpanel-ic">${ic('phone')}</span><span class="callpanel-tx"><small>الخط الساخن، اتصل الآن</small><b>${num(TEL)}</b></span><span class="callpanel-go">${ic('arrow')}</span></a>
<div class="callpanel-row"><a href="${WAH}" class="btn btn-wa">${waIc()} واتساب</a><a href="#f-book" class="btn btn-outline">احجز أونلاين</a></div></div></div></div></section>
<!-- Trust bar (from v6 / 1) -->
<section class="trust" aria-label="الاعتمادات والتراخيص"><div class="wrap"><div class="trust-row">${creds.map(c=>`<div class="trust-item" data-rv><span class="icon-chip">${ic(c.i)}</span><div><b>${c.t}</b><span>${c.s}</span><small class="tag">${num(c.v)}</small></div></div>`).join('')}</div></div></section>
<!-- Common faults (from v7 / 3) -->
<section class="sec" id="f-faults"><div class="wrap">${head('الأعطال الشائعة','ما المشكلة في غسالتك؟','أكثر ستة أعطال نصلحها يوميًا، وسبب كل عطل وطريقة إصلاحه.')}
<div class="faults">${faults.map((f,i)=>`<article class="fault" data-rv><span class="fault-n">${pad2(i)}</span><div><h3>${f.t}</h3><p>${f.c} ${f.f}</p></div></article>`).join('')}</div>
<div class="faults-cta" data-rv><span>عطل غسالتك غير موجود هنا؟</span><a href="${TELH}" class="btn btn-primary">اتصل بنا ${num(TEL)} ${ic('phone')}</a></div></div></section>
<!-- Common spare parts -->
<section class="sec sec-soft" id="f-parts"><div class="wrap">${head('قطع الغيار الشائعة','قطع أصلية، وسعرها معلن قبل التركيب','أكثر القطع التي نغيرها في الغسالات، ونوفر أغلبها في سيارة الفني لإنهاء الإصلاح في نفس الزيارة.')}
<div class="parts">${parts.map((p,i)=>`<article class="card part" data-rv><span class="part-n">${pad2(i)}</span><h3>${p.t}</h3><p>${p.d}</p><div class="part-foot"><span class="part-price"><small>يبدأ من</small><b>${num(p.p.replace('من ',''))}</b></span><span class="part-w">ضمان ${num(p.w)}</span></div></article>`).join('')}</div></div></section>
<!-- Pricing (from v6 / 1) -->
<section class="sec" id="f-prices"><div class="wrap pricing"><div data-rv><p class="eyebrow">الأسعار</p><h2>تعرف السعر قبل أن نبدأ</h2><p class="sub">لا رسوم مخفية. يكتب الفني السعر في الطلب، ولا يبدأ إلا بموافقتك.</p>
<ul class="checks">${['قطع غيار أصلية أو معتمدة من الوكيل','إيصال ضمان مكتوب باسمك','يمكنك الاحتفاظ بالقطعة القديمة'].map(t=>`<li>${ic('check')} ${t}</li>`).join('')}</ul></div>
<table class="price-table" data-rv><caption class="sr">أسعار صيانة الغسالات</caption><thead><tr><th scope="col">الخدمة</th><th scope="col">السعر</th></tr></thead><tbody>${prices.map(([a,b,c])=>`<tr><th scope="row">${a}<small>${c}</small></th><td>${num(b)}</td></tr>`).join('')}</tbody></table></div></section>
<!-- Warranty (from v7 / 3) -->
<section class="sec sec-soft" id="f-warranty"><div class="wrap warranty"><div class="warranty-img" data-rv>${img('sticker','ملصقات ضمان المعتمدون على جهاز تم إصلاحه')}</div>
<div data-rv>${head('الضمان','ضمان مكتوب على الغسالة نفسها','ملصق برقم تسلسلي وتاريخ الصيانة ومدة الضمان، ونسخة في إيصالك.')}
<div class="warranty-nums"><div class="tile tile-sky"><b>${num('12')}</b><span>شهرًا ضمان على القطعة والمصنعية</span></div><div class="tile"><b>${num('0')}</b><span>رسوم لإعادة الزيارة لنفس العطل</span></div></div></div></div></section>
${areasSec('صيانة غسالات في ست محافظات')}${faqSec(faqSvc,'أسئلة عن صيانة الغسالات','')}${book({t:'احجز فحص غسالتك اليوم',l:'حجز فحص غسالة',d:'wash',fx:1})}
</main>${footer()}</div>`;

export const css=`
:root{--ink:#0E2342;--mut:#55657B;--line:#E3E9F0;--soft:#F5F7FA;--sky:#E6F2FB;--sky2:#D3E8F6;--acc:#73B2D8;--navy:#112E54;--navy-h:#1B3F6E;--blue:#1F5C88;--wa:#128C4B;--wa-h:#0E7A40;--ok:#2C8A5A;--err:#B42318;
--r-sm:10px;--r-md:14px;--r-lg:20px;--r-xl:28px;--r-pill:999px;--sh:0 24px 48px -32px rgba(14,35,66,.45);--t:.2s ease}
*,*::before,*::after{box-sizing:border-box}html{-webkit-text-size-adjust:100%;scroll-behavior:smooth}
body{margin:0;background:#fff;color:var(--ink);font:400 16px/1.75 "Alexandria",system-ui,sans-serif;overflow-x:hidden}
img{max-width:100%}[hidden]{display:none!important}[id]{scroll-margin-top:100px}
:focus-visible{outline:3px solid var(--acc);outline-offset:2px;border-radius:6px}
a,button,summary{-webkit-tap-highlight-color:transparent}
.skip{position:absolute;inset-inline-start:12px;top:-60px;z-index:100;background:var(--navy);color:#fff;padding:10px 16px;border-radius:var(--r-sm);text-decoration:none}.skip:focus{top:12px}
.sr{position:absolute!important;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}
@media (prefers-reduced-motion:reduce){*,*::before,*::after{animation-duration:.01ms!important;transition-duration:.01ms!important;scroll-behavior:auto!important}}
.wrap{width:min(1240px,100% - 40px);margin-inline:auto}
h1,h2,h3{margin:0;font-weight:700;line-height:1.45;text-wrap:balance}
h1{font-size:clamp(32px,4.4vw,56px);line-height:1.45}
h2{font-size:clamp(26px,3vw,40px)}
h3{font-size:18px}
.lead{font-size:clamp(16px,1.35vw,18px);color:var(--mut);max-width:56ch;margin:20px 0 28px}
.sub{color:var(--mut);margin:12px 0 0;max-width:58ch}
.eyebrow{display:flex;align-items:center;gap:10px;font-size:13.5px;font-weight:600;color:var(--blue);margin:0 0 12px}
.head{max-width:680px;margin-bottom:44px}
.sec{padding:96px 0}.sec-soft{background:var(--soft)}
/* buttons */
.btn{display:inline-flex;align-items:center;justify-content:center;gap:10px;min-height:48px;padding:0 22px;border-radius:var(--r-md);border:0;font:600 15px/1 "Alexandria",sans-serif;text-decoration:none;cursor:pointer;white-space:nowrap;transition:background var(--t),box-shadow var(--t),transform .15s}
.btn svg{width:20px;height:20px;flex:none}
.btn:hover{transform:translateY(-1px)}.btn:active{transform:translateY(1px)}
.btn-lg{min-height:56px;padding:0 28px;font-size:16px}
.btn-block{width:100%}
.btn-primary{background:var(--navy);color:#fff}.btn-primary:hover{background:var(--navy-h);box-shadow:0 12px 24px -14px rgba(17,46,84,.7)}
.btn-outline{background:#fff;color:var(--ink);box-shadow:inset 0 0 0 1.5px var(--line)}.btn-outline:hover{background:var(--soft);box-shadow:inset 0 0 0 1.5px #C8D5E2}
.btn-wa{background:var(--wa);color:#fff}.btn-wa:hover{background:var(--wa-h)}
.btn-white{background:#fff;color:var(--ink)}.btn-white:hover{background:var(--soft)}.ic-wa{color:var(--wa)}
/* shared atoms */
.card{background:#fff;border:1px solid var(--line);border-radius:var(--r-lg);transition:border-color var(--t),transform var(--t),box-shadow var(--t)}
.icon-chip{width:44px;height:44px;border-radius:var(--r-md);background:var(--sky);color:var(--blue);display:grid;place-items:center;flex:none}.icon-chip svg{width:22px;height:22px}
.tag{display:inline-block;font-size:12px;background:var(--soft);border:1px dashed #B9C7D6;border-radius:6px;padding:2px 8px;color:var(--ink)}
.tag-time{display:inline-flex;align-items:center;gap:6px;font-size:13px;font-weight:600;color:var(--blue);background:var(--sky);border-radius:var(--r-sm);padding:4px 12px;white-space:nowrap}.tag-time svg{width:15px;height:15px}
.ticks{list-style:none;padding:0;margin:24px 0 0;display:flex;flex-wrap:wrap;gap:10px 24px;font-size:14px;color:var(--mut)}
.ticks li,.checks li{display:flex;align-items:center;gap:8px}.ticks svg,.checks svg{width:18px;height:18px;color:var(--ok);flex:none}
.checks{list-style:none;padding:0;margin:24px 0 0;display:grid;gap:12px}
.stars{display:flex;gap:2px;color:#E0A526}.stars svg{width:16px;height:16px;fill:currentColor}
.live{display:inline-block;width:8px;height:8px;border-radius:50%;background:#22A35A;animation:pulse 2s infinite}
@keyframes pulse{0%{box-shadow:0 0 0 0 rgba(34,163,90,.5)}70%{box-shadow:0 0 0 8px rgba(34,163,90,0)}100%{box-shadow:0 0 0 0 rgba(34,163,90,0)}}
.btn-row{display:flex;flex-wrap:wrap;gap:12px}
/* navbar */
.hd{position:sticky;top:0;z-index:20;background:rgba(255,255,255,.95);backdrop-filter:blur(10px);border-bottom:1px solid var(--line)}
.hd-in{display:flex;align-items:center;gap:20px;height:80px}
.brand{display:flex;align-items:center;min-height:44px}.logo{width:100px;height:auto;display:block}
.nav{display:flex;gap:28px;margin-inline:auto;font-size:15px;font-weight:500}
.nav a:not(.btn){color:var(--ink);text-decoration:none;min-height:44px;display:flex;align-items:center;position:relative}
.nav a:not(.btn)::after{content:"";position:absolute;inset-inline:0;bottom:6px;height:2px;background:var(--acc);transform:scaleX(0);transform-origin:right;transition:transform .25s}
.nav a:not(.btn):hover::after,.nav a[aria-current]::after{transform:scaleX(1)}
.nav-call{display:none}
.hd-call{font-size:17px}
.burger{position:relative;display:none;width:48px;height:48px;border:1px solid var(--line);border-radius:var(--r-md);background:#fff;color:var(--ink);align-items:center;justify-content:center;cursor:pointer}
/* hero (home) */
.hero{padding:56px 0 72px}
.hero-grid{display:grid;grid-template-columns:1.05fr 1fr;gap:56px;align-items:center}
.hero-media{position:relative}
.hero-img{width:100%;aspect-ratio:1/1.02;object-fit:cover;border-radius:var(--r-xl);display:block}
.hero-badge{position:absolute;inset-inline-end:-20px;bottom:36px;background:#fff;border-radius:var(--r-lg);padding:16px 20px;box-shadow:var(--sh);display:flex;align-items:center;gap:14px}
.hero-badge>span{white-space:nowrap}.hero-badge>b{font-size:34px;line-height:1}.hero-badge>span{font-size:13px;color:var(--mut);line-height:1.5;display:flex;flex-direction:column;gap:2px}
/* services */
.svc-wrap{display:grid;grid-template-columns:1fr 1fr;gap:12px;background:var(--soft);border-radius:var(--r-xl);padding:12px}
.svc{display:flex;align-items:center;gap:20px;background:#fff;border-radius:var(--r-lg);padding:12px;padding-inline-end:24px;text-decoration:none;color:var(--ink);transition:transform var(--t),box-shadow var(--t)}
.svc:hover{transform:translateY(-2px);box-shadow:var(--sh)}
.svc-img{width:128px;height:128px;border-radius:var(--r-md);object-fit:cover;flex:none}
.svc-tx{display:flex;flex-direction:column;flex:1;min-width:0}.svc-n{font-size:12.5px;font-weight:700;color:var(--acc)}.svc-tx b{font-size:19px}.svc-tx small{font-size:14px;color:var(--mut)}
.svc-go{width:44px;height:44px;border-radius:50%;box-shadow:inset 0 0 0 1.5px var(--line);display:grid;place-items:center;flex:none;transition:background var(--t),color var(--t),box-shadow var(--t)}.svc-go svg{width:20px;height:20px}
.svc:hover .svc-go{background:var(--navy);color:#fff;box-shadow:none}
/* how we work */
.how{background:#fff;border-radius:var(--r-xl);padding:48px;border:1px solid var(--line)}
.how-top{display:flex;justify-content:space-between;align-items:flex-end;gap:32px;margin-bottom:56px}.how-top .head{margin:0}
.how-steps{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(4,1fr);gap:28px;position:relative}
.how-track{position:absolute;top:31px;inset-inline:calc((100% - 84px) / 8);height:2px;background:var(--line)}
.how-track span{position:absolute;inset:0;background:var(--blue);transform-origin:right}
.how-steps li{position:relative;text-align:center;display:flex;flex-direction:column;align-items:center}
.how-node{position:relative;width:64px;height:64px;margin:0 auto 24px}
.how-ic{width:64px;height:64px;border-radius:50%;background:#fff;box-shadow:inset 0 0 0 2px var(--line),0 0 0 8px #fff;display:grid;place-items:center;color:var(--mut);transition:background .4s,color .4s,box-shadow .4s}.how-ic svg{width:26px;height:26px}
.how-n{position:absolute;top:-4px;inset-inline-end:-6px;width:26px;height:26px;border-radius:50%;background:var(--sky);color:var(--blue);font-size:13px;font-weight:700;display:grid;place-items:center;border:2px solid #fff;transition:background .4s,color .4s}
.how-steps li.on .how-ic,.how-steps li:hover .how-ic{background:var(--navy);color:#fff;box-shadow:0 0 0 8px #fff,0 14px 28px -12px rgba(17,46,84,.6)}
.how-steps li.on .how-n{background:var(--acc);color:#fff}
.how-steps h3{font-size:19px}.how-steps p{color:var(--mut);font-size:14.5px;margin:6px 0 0}
/* about */
.about{display:grid;grid-template-columns:1fr 1fr;gap:64px;align-items:center}
.about-img img{width:100%;aspect-ratio:16/11.5;object-fit:cover;border-radius:var(--r-xl);display:block}
.stats{display:grid;grid-template-columns:1fr 1fr;gap:1px;background:var(--line);border:1px solid var(--line);border-radius:var(--r-lg);overflow:hidden;margin:32px 0 0}
.stats div{background:#fff;padding:22px;display:flex;flex-direction:column-reverse}
.stats dd{margin:0;font-size:clamp(28px,2.6vw,36px);font-weight:700;line-height:1.2}.stats dt{font-size:13.5px;color:var(--mut)}
/* spare parts */
.parts{display:grid;grid-template-columns:repeat(3,1fr);gap:20px}
.part{padding:28px;display:flex;flex-direction:column}
.part:hover{border-color:var(--acc);transform:translateY(-2px);box-shadow:var(--sh)}
.part-n{font-size:13px;font-weight:700;color:var(--acc)}
.part h3{font-size:19px;margin:6px 0 8px}
.part p{color:var(--mut);font-size:14.5px;margin:0 0 24px;flex:1}
.part-foot{display:flex;justify-content:space-between;align-items:flex-end;gap:12px;padding-top:18px;border-top:1px dashed var(--line)}
.part-price small{display:block;font-size:12px;color:var(--mut);line-height:1.4}.part-price b{font-size:22px;color:var(--blue);line-height:1.3}
.part-w{font-size:13px;font-weight:600;color:var(--ink);background:var(--soft);border-radius:var(--r-pill);padding:5px 12px;white-space:nowrap}
/* testimonials slider */
.slider-head{display:flex;justify-content:space-between;align-items:flex-end;gap:24px;margin-bottom:44px}.slider-head .head{margin:0}
.slider-ctl{display:flex;gap:10px;flex:none}
.slider-btn{width:52px;height:52px;border-radius:50%;border:0;background:#fff;color:var(--ink);box-shadow:inset 0 0 0 1.5px var(--line);display:grid;place-items:center;cursor:pointer;transition:background var(--t),color var(--t),box-shadow var(--t)}
.slider-btn:hover{background:var(--navy);color:#fff;box-shadow:none}.slider-btn svg{width:20px;height:20px}.flip{transform:scaleX(-1)}
.slider{overflow:hidden;margin:-12px;padding:12px;touch-action:pan-y}
.slider-track{display:flex;gap:20px;will-change:transform}
.review{margin:0;padding:28px;display:flex;flex-direction:column;flex:0 0 calc((100% - 40px) / 3);user-select:none}
.review-top{display:flex;justify-content:space-between;align-items:center;gap:12px}
.review-dev{font-size:12.5px;font-weight:600;color:var(--blue);background:var(--sky);border-radius:var(--r-sm);padding:3px 10px}
.review blockquote{margin:16px 0 24px;font-size:16px;flex:1}
.review figcaption{display:flex;align-items:center;gap:12px}
.avatar{width:44px;height:44px;border-radius:50%;background:var(--sky);color:var(--blue);display:grid;place-items:center;font-weight:700;flex:none}
.review figcaption>span:last-child{display:flex;flex-direction:column;line-height:1.4;font-size:14px}.review small{color:var(--mut)}
/* areas */
.areas{display:grid;grid-template-columns:1fr 1.3fr;gap:64px;align-items:start}
.brands{display:grid;grid-template-columns:repeat(3,1fr);gap:12px}
.brands a{height:72px;border:1px solid var(--line);border-radius:var(--r-md);display:grid;place-items:center;padding:0 16px;transition:border-color var(--t)}.brands a:hover{border-color:var(--acc)}
.brands img{max-height:34px;max-width:100%;object-fit:contain}
.area-list{list-style:none;padding:0;margin:0;display:grid;grid-template-columns:1fr 1fr;gap:16px}
.area{display:flex;gap:14px;padding:20px}.area:hover{border-color:var(--acc)}
.area b{display:block;font-size:17px}.area span:not(.icon-chip){font-size:13.5px;color:var(--mut)}
/* book */
.book{display:grid;grid-template-columns:1fr 1.25fr;gap:12px;background:var(--soft);border-radius:var(--r-xl);padding:12px}
.book>*,.fgrid>*{min-width:0}
.book-side{background:var(--sky);border-radius:var(--r-lg);padding:40px;display:flex;flex-direction:column;align-items:flex-start}
.book-side .sub{margin-bottom:auto}
.giant{display:flex;flex-direction:column;text-decoration:none;color:var(--blue);margin:32px 0 20px}.giant small{font-size:14px;color:var(--mut)}.giant b{font-size:clamp(56px,7vw,96px);line-height:1}
.book-form{background:#fff;border-radius:var(--r-lg);padding:36px}
.fgrid{display:grid;grid-template-columns:1fr 1fr;gap:14px;margin-bottom:20px}.wide{grid-column:1/-1}
.field{display:flex;flex-direction:column;gap:6px;font-size:13.5px;font-weight:600}
.field input,.field select,.field textarea{min-height:52px;border:1.5px solid var(--line);border-radius:var(--r-sm);padding:0 14px;font:400 15px "Alexandria",sans-serif;color:var(--ink);background:#fff;width:100%}
.field textarea{padding:12px 14px;resize:vertical}
.field :focus{outline:0;border-color:var(--blue);box-shadow:0 0 0 4px rgba(115,178,216,.25)}
.field [aria-invalid=true]{border-color:#C2410C;background:#FFF8F6}
.form-out{display:block;font-size:14px;margin-top:10px;color:#166534}.form-out:empty{display:none}.form-out.err{color:var(--err)}
/* faq */
.faq{display:grid;grid-template-columns:1fr 1fr;gap:12px;align-items:start}
.qa{background:#fff;border-radius:var(--r-lg);border:1px solid transparent;transition:border-color var(--t)}.qa[open]{border-color:var(--sky2)}
.qa summary{display:flex;justify-content:space-between;align-items:center;gap:16px;padding:22px 24px;cursor:pointer;list-style:none;font-weight:600;font-size:16.5px}
.qa summary::-webkit-details-marker{display:none}
.qa-ic{width:36px;height:36px;border-radius:var(--r-sm);background:var(--soft);display:grid;place-items:center;flex:none;transition:transform .25s,background var(--t)}.qa-ic svg{width:18px;height:18px}
.qa[open] .qa-ic{transform:rotate(45deg);background:var(--sky);color:var(--blue)}
.qa p{margin:0;padding:0 24px 22px;color:var(--mut)}
.faq-more{text-align:center;margin:32px 0 0;color:var(--mut)}.faq-more a{color:var(--blue);font-weight:600}
/* footer */
.ft{background:var(--soft);border-top:1px solid var(--line);padding:64px 0 24px;font-size:14px}
.ft-top{display:grid;grid-template-columns:repeat(4,1fr);gap:32px;align-items:end;padding-bottom:40px;border-bottom:1px solid var(--line);margin-bottom:40px}.ft-top>div{grid-column:span 3}.ft-top p{color:var(--mut)}
.ft-hot{display:flex;text-decoration:none;color:var(--blue)}.ft-hot-tx{display:flex;flex-direction:column}.ft-hot small{color:var(--mut)}.ft-hot-ic{display:none}.ft-hot b{font-size:clamp(44px,5vw,72px);line-height:1}
.ft-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:32px}
.ft h3{font-size:15px;margin-bottom:12px}.ft ul{list-style:none;margin:0;padding:0;display:grid;gap:8px;color:var(--mut)}.ft li small{display:block;font-size:12px}
.ft a{color:var(--mut);text-decoration:none}.ft a:hover{color:var(--ink)}.ft li a{display:inline-flex;align-items:center;min-height:28px}.ft .ft-hot{color:var(--blue)}
.ft-low{margin:40px 0 0;text-align:center;font-size:13px;color:var(--mut)}
/* service hero */
.shero{padding:24px 0 0}
.banner{border-radius:var(--r-xl);overflow:hidden;height:400px}.banner img{width:100%;height:100%;object-fit:cover;display:block}
.scard{position:relative;margin:-140px 40px 0;background:#fff;border-radius:var(--r-xl);padding:40px;box-shadow:var(--sh);border:1px solid var(--line);display:grid;grid-template-columns:1.45fr 1fr;gap:48px;align-items:center}
.crumb{display:flex;align-items:center;gap:6px;flex-wrap:wrap;font-size:13px;color:var(--mut);margin-bottom:20px}.crumb a{color:var(--mut)}.crumb svg{width:14px;height:14px}
.scard h1{font-size:clamp(30px,3.6vw,48px)}
.h1-sub{display:block;color:var(--blue)}
.scard .lead{margin:16px 0 0}
.scard .ticks{margin-top:20px}
.callpanel{display:flex;flex-direction:column;gap:14px}
.callpanel-num{display:flex;align-items:center;gap:16px;background:var(--navy);color:#fff;border-radius:var(--r-md);padding:14px 16px;padding-inline-end:20px;text-decoration:none;transition:background var(--t),transform .15s}
.callpanel-num:hover{background:var(--navy-h);transform:translateY(-1px)}
.callpanel-ic{width:52px;height:52px;border-radius:var(--r-md);background:rgba(255,255,255,.1);display:grid;place-items:center;flex:none}.callpanel-ic svg{width:24px;height:24px}
.callpanel-tx{display:flex;flex-direction:column;flex:1;min-width:0}.callpanel-tx small{font-size:12.5px;color:#B9CDE3}.callpanel-tx b{font-size:clamp(30px,3vw,40px);line-height:1.15;letter-spacing:.02em}
.callpanel-go{width:40px;height:40px;border-radius:50%;background:var(--acc);color:var(--navy);display:grid;place-items:center;flex:none;transition:transform var(--t)}.callpanel-go svg{width:18px;height:18px}
.callpanel-num:hover .callpanel-go{transform:translateX(-4px)}
.callpanel-row{display:grid;grid-template-columns:1fr 1fr;gap:10px}
/* trust bar */
.trust{padding:48px 0 0}
.trust-row{display:grid;grid-template-columns:repeat(4,1fr);border:1px solid var(--line);border-radius:var(--r-lg)}
.trust-item{display:flex;gap:14px;padding:24px 22px;align-items:flex-start}.trust-item+.trust-item{border-inline-start:1px solid var(--line)}
.trust-item b{display:block;font-size:15px}.trust-item div>span{display:block;font-size:13px;color:var(--mut)}.trust-item .tag{margin-top:8px}
/* faults */
.faults{display:grid;grid-template-columns:1fr 1fr;gap:0 48px}
.fault{display:grid;grid-template-columns:52px 1fr;gap:16px;padding:28px 0;border-top:1px solid var(--line)}
.fault-n{font-size:28px;font-weight:700;color:var(--acc);line-height:1.2}
.fault h3{font-size:18.5px}.fault p{margin:6px 0 12px;color:var(--mut);font-size:15px}
.faults-cta{display:flex;justify-content:space-between;align-items:center;gap:16px;flex-wrap:wrap;margin-top:28px;padding:20px 24px;background:var(--soft);border-radius:var(--r-lg);font-weight:600}
/* pricing */
.pricing{display:grid;grid-template-columns:1fr 1.2fr;gap:64px;align-items:center}
.price-table{width:100%;border-collapse:separate;border-spacing:0;background:#fff;border:1px solid var(--line);border-radius:var(--r-lg);overflow:hidden}
.price-table th,.price-table td{padding:20px 24px;text-align:start;border-bottom:1px solid var(--line)}
.price-table tr:last-child>*{border-bottom:0}.price-table thead th{background:var(--soft);font-size:13px;color:var(--mut);font-weight:600}
.price-table tbody th{font-weight:600}.price-table small{display:block;font-weight:400;color:var(--mut);font-size:13px}
.price-table td{font-weight:700;font-size:20px;white-space:nowrap;text-align:end;color:var(--blue)}
/* warranty */
.warranty{display:grid;grid-template-columns:1.1fr 1fr;gap:56px;align-items:center}
.warranty-img img{width:100%;aspect-ratio:4/3.2;object-fit:cover;border-radius:var(--r-xl);display:block}
.warranty .head{margin-bottom:28px}
.warranty-nums{display:grid;grid-template-columns:1fr 1fr;gap:12px}
.tile{background:var(--soft);border-radius:var(--r-lg);padding:28px;display:flex;flex-direction:column;justify-content:flex-end;min-height:170px}
.tile b{font-size:clamp(40px,4vw,56px);line-height:1}.tile span{color:var(--mut);font-size:14px;margin-top:8px}
.sec-soft .tile{background:#fff}.tile-sky,.sec-soft .tile-sky{background:var(--sky)}.tile-sky b{color:var(--blue)}
/* responsive */
@media (max-width:1120px){.hd-book{display:none}.nav{gap:20px}.hero-badge{inset-inline-end:16px}}
@media (max-width:960px){

 .burger{display:inline-flex}.hd-call{margin-inline-start:auto}
 .nav{position:absolute;top:100%;inset-inline:0;flex-direction:column;gap:0;background:#fff;border-bottom:1px solid var(--line);padding:8px 20px 20px;display:flex;margin:0;box-shadow:0 20px 30px -20px rgba(14,35,66,.25);
  visibility:hidden;opacity:0;clip-path:inset(0 0 100% 0);transition:clip-path .45s cubic-bezier(.65,0,.35,1),opacity .3s ease,visibility 0s linear .45s}
 .hd.open .nav{visibility:visible;opacity:1;clip-path:inset(0 0 -40px 0);transition:clip-path .45s cubic-bezier(.65,0,.35,1),opacity .2s ease,visibility 0s}
 .nav>a{opacity:0;transform:translateY(-8px);transition:opacity .25s ease,transform .25s ease}
 .hd.open .nav>a{opacity:1;transform:none;transition:opacity .35s ease,transform .35s cubic-bezier(.2,.7,.2,1)}
 .hd.open .nav>a:nth-child(2){transition-delay:.05s}.hd.open .nav>a:nth-child(3){transition-delay:.1s}.hd.open .nav>a:nth-child(4){transition-delay:.15s}.hd.open .nav>a:nth-child(5){transition-delay:.2s}.hd.open .nav>a:nth-child(6){transition-delay:.25s}.hd.open .nav>a:nth-child(7){transition-delay:.3s}
 .burger svg{position:absolute;inset:0;margin:auto;transition:transform .35s cubic-bezier(.65,0,.35,1),opacity .25s}
 .b-close{opacity:0;transform:rotate(-90deg) scale(.6)}
 .hd.open .b-open{opacity:0;transform:rotate(90deg) scale(.6)}.hd.open .b-close{opacity:1;transform:none}
 .hd.open .burger{background:var(--soft)}.nav a:not(.btn){min-height:52px;border-bottom:1px solid var(--line)}.nav a:not(.btn)::after{display:none}
 .nav-call{display:inline-flex;margin-top:14px}
 .hero-grid,.about,.areas,.pricing,.warranty{grid-template-columns:1fr;gap:40px}
 .hero-img{aspect-ratio:16/11}
 .svc-wrap,.faq,.faults{grid-template-columns:1fr}
 .parts{grid-template-columns:1fr 1fr}
 .how{padding:36px}.how-top{flex-direction:column;align-items:flex-start;gap:20px}
 .how-steps{grid-template-columns:1fr 1fr;row-gap:40px}.how-track{display:none}
 .review{flex-basis:calc((100% - 20px) / 2)}
 .book{grid-template-columns:1fr}
 .scard{margin:-100px 16px 0;grid-template-columns:1fr;gap:28px;padding:32px}
 .banner{height:340px}
 .trust-row{grid-template-columns:1fr 1fr}.trust-item:nth-child(3){border-inline-start:0}.trust-item:nth-child(n+3){border-top:1px solid var(--line)}
 .ft-grid,.ft-top{grid-template-columns:1fr 1fr}.ft-top>div{grid-column:auto}
 .sec{padding:72px 0}
}
@media (max-width:600px){
 .wrap{width:calc(100% - 32px)}

 .hd-in{height:70px;gap:10px}.logo{width:84px}.hd-call{padding:0 14px;font-size:16px;min-height:46px}.burger{width:46px;height:46px}
 .hero{padding:32px 0 48px}.btn-row .btn{flex:1 1 100%}
 .hero-badge{inset-inline-end:12px;bottom:12px;padding:12px 14px}.hero-badge>b{font-size:26px}
 .svc-wrap{padding:8px;border-radius:var(--r-lg)}.svc{gap:14px;padding:10px;padding-inline-end:14px}.svc-img{width:88px;height:88px}.svc-tx small{display:none}
 .how{padding:24px}
 .how-steps{grid-template-columns:1fr;row-gap:0}
 .how-steps li{text-align:start;align-items:stretch;display:grid;grid-template-columns:64px 1fr;column-gap:18px;padding-bottom:32px}
 .how-steps li .how-node{grid-row:span 3;margin:0}
 .how-steps li:not(:last-child)::before{content:"";position:absolute;top:72px;bottom:6px;inset-inline-start:31px;width:2px;background:var(--line)}
 .how-steps p{margin-bottom:10px}.how-steps .tag-time{justify-self:start}
 .how-top .btn{width:100%}
 .stats div{padding:16px}
 .area-list,.fgrid,.ft-grid,.ft-top,.warranty-nums{grid-template-columns:1fr}.review{flex-basis:100%;padding:24px}.slider-head{margin-bottom:28px;flex-direction:column;align-items:flex-start;gap:20px}.slider-btn{width:48px;height:48px}
 .trust-item{flex-direction:column;gap:10px;padding:16px 14px}.trust-item .icon-chip{width:38px;height:38px;border-radius:var(--r-sm)}.trust-item .icon-chip svg{width:19px;height:19px}.trust-item b{font-size:14px;line-height:1.5}.trust-item div>span{font-size:12px}.trust-item .tag{font-size:11px;padding:2px 6px}
 h1{line-height:1.55}
 .brands{grid-template-columns:repeat(2,1fr)}
 .book{padding:8px;border-radius:var(--r-lg)}.book-side,.book-form{padding:24px}
 .banner{height:240px;border-radius:var(--r-lg)}.scard{margin:-56px 8px 0;padding:22px;border-radius:var(--r-lg)}
 .callpanel{padding:0}.callpanel-num{padding:12px;gap:12px}.callpanel-ic{width:46px;height:46px}
 .faults-cta .btn{width:100%}
 .parts{grid-template-columns:1fr}.part{padding:22px}
 .h1-sub{font-size:.74em;margin-top:4px}
 .book-side .btn{white-space:normal;max-width:100%;padding:0 16px}
 .price-table th,.price-table td{padding:16px}.price-table td{font-size:17px}
 .tile{min-height:130px;padding:22px}
 .sec{padding:56px 0}
 .ft{padding:48px 0 20px}
 .ft-top{gap:20px;padding-bottom:28px;margin-bottom:28px}.ft-top p{margin:12px 0 0}
 .ft-hot{align-items:center;justify-content:space-between;background:#fff;border:1px solid var(--line);border-radius:var(--r-lg);padding:18px 20px}
 .ft-hot b{font-size:40px}
 .ft-hot-ic{display:grid;place-items:center;width:52px;height:52px;border-radius:50%;background:var(--navy);color:#fff;flex:none}.ft-hot-ic svg{width:22px;height:22px}
 .ft-grid{grid-template-columns:1fr 1fr;gap:28px 16px}
 .ft-grid>div:nth-child(n+3){grid-column:1/-1;padding-top:24px;border-top:1px solid var(--line)}
 .ft-grid>div:nth-child(4) ul{gap:0}.ft-grid>div:nth-child(4) li{display:flex;justify-content:space-between;align-items:center;gap:12px;padding:10px 0;border-bottom:1px dashed var(--line)}.ft-grid>div:nth-child(4) li:last-child{border-bottom:0}.ft li small{font-size:12.5px;white-space:nowrap}
 .ft h3{font-size:14.5px;margin-bottom:14px}.ft ul{gap:10px;font-size:13.5px}
 .ft-low{margin-top:28px;padding-top:20px;border-top:1px solid var(--line);font-size:12px;line-height:1.7}
}
@media (max-width:350px){.callpanel-row{grid-template-columns:1fr}}`;
