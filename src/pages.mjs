// Inner pages: brand, intersection (match), trust pages, order tracking.
import {TEL,TELH,WA,WAH,num,ic,waIc,img,devices,areas,brands,creds,faults} from './data.mjs';
import {header,footer,book,areasSec,head,faqSec,pad2,cnt} from './page.mjs';
import {ph} from './blog.mjs';
const page=(cur,body)=>`<div class="site">${header(cur)}<main id="main">${body}</main>${footer()}</div>`;
const callBtns=`<div class="btn-row phead-cta"><a href="#f-book" class="btn btn-primary btn-lg">احجز زيارة ${ic('arrow')}</a><a href="${TELH}" class="btn btn-outline btn-lg">${num(TEL)} ${ic('phone')}</a></div>`;
const heroCard=(crumb,h1,sub)=>`<section class="shero"><div class="wrap"><div class="banner" data-clip>${img('drum','حلة غسالة أوتوماتيك من الستانلس')}</div>
<div class="scard" data-in><div class="scard-main"><nav class="crumb" aria-label="مسار الصفحة"><a href="#home">الرئيسية</a>${crumb.map((c,i)=>i<crumb.length-1?`${ic('chev')}<a href="${c[0]}">${c[1]}</a>`:`${ic('chev')}<span aria-current="page">${c[1]}</span>`).join('')}</nav>
<h1>${h1} <span class="h1-sub">${sub}</span></h1></div>
<div class="callpanel"><a href="${TELH}" class="callpanel-num"><span class="callpanel-ic">${ic('phone')}</span><span class="callpanel-tx"><small>الخط الساخن، اتصل الآن</small><b>${num(TEL)}</b></span><span class="callpanel-go">${ic('arrow')}</span></a>
<div class="callpanel-row"><a href="${WAH}" class="btn btn-wa">${waIc()} واتساب</a><a href="#f-book" class="btn btn-outline">احجز أونلاين</a></div></div></div></div></section>`;
const facts=(list)=>`<section class="trust" aria-label="معلومات سريعة"><div class="wrap"><div class="trust-row">${list.map(([i,t,v])=>`<div class="trust-item" data-rv><span class="icon-chip">${ic(i)}</span><div><span>${t}</span><b class="fact-v">${num(v)}</b></div></div>`).join('')}</div></div></section>`;
const trustLinks=(cur)=>`<section class="sec sec-tight"><div class="wrap">${head('تعرف علينا أكثر','لماذا يثق بنا عملاؤنا','')}<div class="tlinks">${[['#about','user','من نحن','قصتنا وطريقة عملنا'],['#team','tool','فريق العمل والفنيون','من يدخل بيتك'],['#certs','award','الاعتمادات والشهادات','تراخيص بالمستندات الفعلية'],['#warranty','shield','الضمان وما بعد البيع','ما يغطيه الضمان وكيف تطالب به']].filter(x=>x[0]!==cur).map(([h,i,t,s])=>`<a href="${h}" class="card tlink" data-rv><span class="icon-chip">${ic(i)}</span><span><b>${t}</b><small>${s}</small></span><span class="svc-go">${ic('arrow')}</span></a>`).join('')}</div></div></section>`;

/* ---------- Brand page: Kiriazi ---------- */
const bDev=['wash','fridge','ac','heater'];
export const brand=()=>page('brand',`
<section class="phead"><div class="wrap"><div class="phead-box phead-split" data-in><div>
<nav class="crumb" aria-label="مسار الصفحة"><a href="#home">الرئيسية</a>${ic('chev')}<a href="#brand">الماركات</a>${ic('chev')}<span aria-current="page">كريازي</span></nav>
<p class="eyebrow">صيانة كريازي</p><h1>صيانة أجهزة كريازي في بيتك</h1><p class="lead">غسالات وثلاجات وتكييفات وسخانات كريازي، بقطع غيار أصلية وفنيين يعرفون الماركة جيدًا. داخل الضمان وخارجه.</p>${callBtns}</div>
<div class="brand-tile">${img('b-kiriazi','شعار كريازي')}<span>نصلح أجهزة كريازي منذ ${num('15')} عامًا</span></div></div></div></section>
<section class="sec"><div class="wrap">${head('الأجهزة','أجهزة كريازي التي نصلحها','اختر جهازك لتعرف الأعطال الشائعة والأسعار.')}
<div class="svc-wrap" data-rv>${devices.filter(d=>bDev.includes(d.k)).map((d,i)=>`<a class="svc" href="${d.k==='wash'?'#match':'#service'}">${img(d.k,d.n+' كريازي','svc-img')}<span class="svc-tx"><span class="svc-n">${pad2(i)}</span><b>${d.n} كريازي</b><small>${d.d}</small></span><span class="svc-go">${ic('arrow')}</span></a>`).join('')}</div></div></section>
<section class="sec sec-soft"><div class="wrap">${head('ملاحظات فنية','أشهر أعطال كريازي حسب الموديل','ملاحظات من زياراتنا اليومية، تساعدك تشرح العطل للفني من أول مكالمة.')}
<div class="notes">${[['wash','الغسالات الفول أوتوماتيك','7 و8 و10 كيلو',['توقف التصريف بسبب انسداد الفلتر أو الطلمبة','صوت عالٍ أثناء العصر من رولمان البلي','عطل الكارتة بعد انقطاع الكهرباء']],['fridge','الثلاجات النوفروست','من 16 إلى 22 قدم',['تكوّن ثلج خلف الفريزر من عطل الديفروست','ضعف التبريد في الجزء السفلي','تسريب مياه أسفل الثلاجة']],['ac','التكييفات السبليت','1.5 و2.25 و3 حصان',['ضعف التبريد ونقص الفريون','تسريب مياه من الوحدة الداخلية','فصل الكمبروسر بعد دقائق']],['heater','سخانات الغاز','6 و10 لتر',['السخان لا يشتعل أو ينطفئ فجأة','ضعف درجة حرارة المياه','صوت فرقعة عند الاشتعال']]].map(([k,t,m,l])=>`<article class="card note" data-rv><div class="note-top">${img(k,t,'note-img')}<div><h3>${t}</h3><span class="tag-time">${num(m)}</span></div></div><ul class="checks">${l.map(x=>`<li>${ic('check')} ${x}</li>`).join('')}</ul></article>`).join('')}</div></div></section>
<section class="sec"><div class="wrap">${head('في محافظتك','صيانة كريازي في ست محافظات','فريق ثابت في كل محافظة، فلا ننتظر فنيًا قادمًا من مدينة أخرى.')}
<div class="govs">${areas.map(([g])=>`<a href="#match" class="card gov" data-rv><span class="icon-chip">${ic('pin')}</span><span class="gov-tx"><b>${g}</b><small>صيانة كريازي في ${g}</small></span><span class="svc-go">${ic('arrow')}</span></a>`).join('')}</div></div></section>
<section class="sec sec-soft sec-tight"><div class="wrap">${head('ماركات أخرى','نصلح أيضًا','')}<div class="brands brands-row" data-rv>${brands.filter(b=>b[0]!=='b-kiriazi').map(([k,n])=>`<a href="#brand" aria-label="صيانة ${n}">${img(k,n)}</a>`).join('')}</div></div></section>
${faqSec([['هل تستخدمون قطع غيار كريازي أصلية؟','نعم، نستخدم قطع كريازي الأصلية، ونذكر نوع القطعة ورقمها في إيصال الضمان.'],['هل تصلحون أجهزة كريازي داخل ضمان الوكيل؟','نصلح الأجهزة خارج ضمان الوكيل. إذا كان جهازك داخل ضمان الوكيل ننصحك بالتواصل معه أولًا حتى لا يسقط الضمان.'],['كم تكلفة صيانة غسالة كريازي؟','رسوم الفحص 150 ج.م وتُخصم عند الإصلاح، والسعر النهائي يُعرض قبل البدء حسب العطل والقطعة.']],'أسئلة عن صيانة كريازي','')}
${book({t:'احجز صيانة جهاز كريازي',l:'حجز صيانة كريازي',b:'كريازي'})}`);

/* ---------- Intersection page: Kiriazi washers in Mansoura ---------- */
const zones=[['حي الجامعة','خلال ساعتين'],['توريل','خلال ساعتين'],['المشاية','خلال ساعتين'],['جديلة','خلال 3 ساعات'],['سندوب','خلال 3 ساعات'],['شارع الجمهورية','خلال ساعتين'],['طلخا','خلال 3 ساعات'],['ميت خميس','خلال 4 ساعات']];
export const match=()=>page('service',`
${heroCard([['#service','صيانة الغسالات'],['#brand','كريازي'],['','المنصورة']],'صيانة غسالات كريازي','في المنصورة')}
${facts([['cal','مواعيد الحجز','7 أيام في الأسبوع'],['user','فنيون في المنصورة','14 فنيًا'],['shield','ضمان مكتوب','حتى 12 شهرًا'],['doc','رسوم الفحص','150 ج.م']])}
<section class="sec"><div class="wrap local"><div data-rv><p class="eyebrow">في المنصورة</p><h2>فرع المنصورة يغطي المدينة كلها</h2><p class="sub">فريق غسالات ثابت في المنصورة، معه قطع كريازي الأكثر طلبًا في السيارة، فيُنهي أغلب الأعطال في زيارة واحدة.</p>
<ul class="checks"><li>${ic('check')} قطع غيار كريازي أصلية</li><li>${ic('check')} الحجز متاح ${num('7')} أيام في الأسبوع</li><li>${ic('check')} نقل الغسالة للورشة مجانًا عند الحاجة</li></ul></div>
<div class="card zones-box" data-rv><b>مناطق التغطية في المنصورة</b><ul class="zones">${zones.map(([z])=>`<li>${ic('pin')} ${z}</li>`).join('')}</ul></div></div></section>
<section class="sec sec-soft" id="f-faults"><div class="wrap">${head('أعطال غسالات كريازي','أكثر ما نصلحه في غسالات كريازي بالمنصورة','')}
<div class="faults">${faults.slice(0,4).map((f,i)=>`<article class="fault" data-rv><span class="fault-n">${pad2(i)}</span><div><h3>${f.t}</h3><p>${f.c} ${f.f}</p></div></article>`).join('')}</div></div></section>
<section class="sec"><div class="wrap">${head('آراء من المنصورة','عملاء كريازي في المنصورة','')}
<div class="reviews-grid">${[['غسالة كريازي كانت مش بتصرف، الفني وصل بعد الظهر وغير الطلمبة في نص ساعة.','منى إبراهيم','حي الجامعة'],['السعر اتقال قبل ما يبدأ، وكتب الضمان على الغسالة بتاريخ اليوم.','محمد الشناوي','توريل'],['أول مرة فني يشرحلي العطل بالتفصيل، والغسالة شغالة من شهرين بدون مشاكل.','دعاء رمضان','طلخا']].map(([q,n,c])=>`<figure class="card review" data-rv><div class="review-top"><span class="stars" aria-label="5 من 5">${ic('star').repeat(5)}</span><span class="review-dev">غسالة كريازي</span></div><blockquote>${q}</blockquote><figcaption><span class="avatar" aria-hidden="true">${n[0]}</span><span><b>${n}</b><small>${c}، المنصورة</small></span></figcaption></figure>`).join('')}</div></div></section>
${faqSec([['هل تصلون لكل مناطق المنصورة؟','نعم، نغطي المنصورة وطلخا والقرى القريبة، ونحدد معك موعد الزيارة عند الحجز.'],['هل الإصلاح يتم في المنزل؟','أغلب أعطال غسالات كريازي تُصلح في المنزل. الأعطال الكبيرة تُنقل لورشة فرع المنصورة، والنقل مجاني.'],['كم تكلفة صيانة غسالة كريازي في المنصورة؟','رسوم الفحص 150 ج.م وتُخصم عند الإصلاح. يحدد الفني العطل ويعرض عليك السعر النهائي قبل البدء.'],['هل أحتاج أكون في البيت وقت الزيارة؟','نعم، أو أي شخص بالغ ينوب عنك، ويتصل بك الفني قبل الوصول.']],'أسئلة من عملاء المنصورة','')}
${book({t:'احجز صيانة غسالة كريازي في المنصورة',l:'حجز صيانة غسالة كريازي في المنصورة',d:'wash',b:'كريازي',a:'الدقهلية',c:'المنصورة',fx:1})}`);

/* ---------- About ---------- */
export const about=()=>page('about',`
${ph([['#about','من نحن']],'من نحن','مركز صيانة معتمد، بنظام عمل واضح','بدأنا ورشةً صغيرة في المنصورة، واليوم فريق من أكثر من 120 فنيًا معتمدًا في ست محافظات بالدلتا.')}
<section class="sec sec-tight"><div class="wrap about"><div class="about-img" data-rv>${img('shop','واجهة مركز المعتمدون')}</div>
<div data-rv><p class="eyebrow">قصتنا</p><h2>نصلح الجهاز كما نحب أن يُصلح جهازنا</h2><p class="sub">أسسنا المعتمدون لأن العميل كان يدفع دون أن يعرف السعر، ويستلم جهازه دون ضمان. لذلك بنينا نظامًا بسيطًا: فني معتمد، سعر مكتوب قبل البدء، وضمان مكتوب بعد الإصلاح.</p>
<dl class="stats"><div><dt>سنة في صيانة الأجهزة</dt><dd>${cnt('+',15)}</dd></div><div><dt>جهاز تم إصلاحه</dt><dd>${cnt('+',40000)}</dd></div><div><dt>فنيًا معتمدًا</dt><dd>${cnt('+',120)}</dd></div><div><dt>فروع في الدلتا</dt><dd>${cnt('',6)}</dd></div></dl></div></div></section>
<section class="sec sec-soft"><div class="wrap">${head('قيمنا','أربعة التزامات في كل زيارة','')}
<div class="values">${[['doc','السعر قبل الإصلاح','لا يبدأ الفني إلا بعد موافقتك على سعر مكتوب.'],['clock','احترام الموعد','نلتزم بالموعد المتفق عليه، ويتصل الفني قبل الوصول.'],['award','قطع غيار أصلية','قطع أصلية أو معتمدة من الوكيل، مذكورة في الإيصال.'],['shield','ضمان مكتوب','حتى 12 شهرًا على القطعة والمصنعية.']].map(([i,t,d])=>`<article class="card value" data-rv><span class="icon-chip">${ic(i)}</span><h3>${t}</h3><p>${d}</p></article>`).join('')}</div></div></section>
${trustLinks('#about')}${book()}`);

/* ---------- Team ---------- */
const techs=[['م. محمود سامي','رئيس قسم الغسالات','الدقهلية',14],['أحمد عبد الله','فني ثلاجات وديب فريزر','الشرقية',9],['كريم فؤاد','فني تكييفات','الغربية',7],['محمد السيد','فني سخانات','المنوفية',11],['إسلام حمدي','فني غسالات','الدقهلية',6],['حسام عادل','فني ثلاجات','القليوبية',8],['عمر نبيل','فني غسالات أطباق','كفر الشيخ',5],['يوسف رجب','فني تكييفات','الشرقية',10]];
export const team=()=>page('about',`
${ph([['#about','من نحن'],['#team','فريق العمل والفنيون']],'فريق العمل والفنيون','من يدخل بيتك، نعرفه جيدًا','كل فني في المعتمدون موظف ثابت، يجتاز تدريبًا معتمدًا وفحصًا أمنيًا، ويحمل بطاقة تعريف برقم يمكنك التحقق منه.')}
<section class="sec sec-tight"><div class="wrap"><div class="team-banner" data-clip>${img('team','فريق فنيي المعتمدون في الورشة')}</div></div></section>
<section class="sec sec-soft"><div class="wrap">${head('الفنيون','تعرف على بعض فنيينا','تُعرض بيانات الفنيين بموافقتهم.')}
<div class="techs">${techs.map(([n,r,g,y],i)=>`<article class="card tech" data-rv><span class="tech-av" aria-hidden="true">${n.replace('م. ','')[0]}</span><h3>${n}</h3><p>${r}</p><dl><div><dt>المحافظة</dt><dd>${g}</dd></div><div><dt>الخبرة</dt><dd>${num(y+' سنة')}</dd></div></dl><span class="tag">بطاقة رقم ${num(String(1040+i*7))}</span></article>`).join('')}</div></div></section>
<section class="sec"><div class="wrap">${head('معايير الانضمام','كيف نختار فنيينا','')}
<ol class="std">${[['فحص الخبرة','اختبار عملي على أعطال حقيقية في ورشة المركز.'],['فحص أمني','صحيفة حالة جنائية سارية وبيانات موثقة.'],['تدريب معتمد','برنامج تدريب على معايير الجودة وخدمة العملاء.'],['متابعة مستمرة','تقييم كل زيارة من العميل، ومراجعة شهرية للأداء.']].map(([t,d],i)=>`<li class="card" data-rv><span class="std-n">${num(i+1)}</span><h3>${t}</h3><p>${d}</p></li>`).join('')}</ol></div></section>
${trustLinks('#team')}${book()}`);

/* ---------- Certificates ---------- */
const docs=[['award','شهادة ISO 9001:2015','نظام إدارة الجودة','جهة منح معتمدة','4827-1930','مارس 2025','مارس 2028'],['gov','ترخيص مركز صيانة','وزارة التجارة والصناعة','وزارة التجارة والصناعة','58214','يناير 2024','يناير 2027'],['doc','السجل التجاري','شركة المعتمدون','مكتب السجل التجاري بالمنصورة','104736','2011','ساري']];
export const certs=()=>page('about',`
${ph([['#about','من نحن'],['#certs','الاعتمادات والشهادات']],'الاعتمادات والشهادات','تراخيصنا، بالمستندات الفعلية','نعرض كل اعتماد بصيغته الدقيقة ورقمه، ويمكنك طلب صورة المستند في أي وقت.')}
<section class="sec sec-tight"><div class="wrap docs">${docs.map(([i,t,s,by,n,from,to])=>`<article class="card doc" data-rv><div class="doc-paper" aria-hidden="true"><span class="doc-seal">${ic(i)}</span><b>${t}</b><i></i><i></i><i class="short"></i><span class="doc-no">${num(n)}</span></div>
<div class="doc-body"><h2>${t}</h2><p>${s}</p><dl><div><dt>جهة الإصدار</dt><dd>${by}</dd></div><div><dt>الرقم</dt><dd>${num(n)}</dd></div><div><dt>تاريخ الإصدار</dt><dd>${num(from)}</dd></div><div><dt>صالحة حتى</dt><dd>${num(to)}</dd></div></dl><span class="tag">المستند الأصلي يُرفع عند الإطلاق</span></div></article>`).join('')}
<div class="note-box" data-rv>${ic('shield')}<p>نعرض الاعتمادات بصيغتها الدقيقة وبالمستندات الفعلية فقط. للتحقق من أي رقم، اتصل بنا على ${num(TEL)} وسنرسل لك صورة المستند.</p></div></div></section>
${trustLinks('#certs')}${book()}`);

/* ---------- Warranty & after-sales ---------- */
export const warrantyPage=()=>page('about',`
${ph([['#about','من نحن'],['#warranty','الضمان وما بعد البيع']],'الضمان وما بعد البيع','ضمان مكتوب، وسياسة واضحة لكل جهاز','تعرف ما يغطيه الضمان، ومدته حسب عمر جهازك، وكيف تطالب به في مكالمة واحدة.')}
<section class="sec sec-tight"><div class="wrap"><div class="warranty-nums w3">${[['12','شهرًا ضمان على القطعة والمصنعية','tile-sky'],['0','رسوم لإعادة الزيارة لنفس العطل',''],['3','خطوات فقط للمطالبة بالضمان','']].map(([b,s,c])=>`<div class="tile ${c}" data-rv><b>${num(b)}</b><span>${s}</span></div>`).join('')}</div></div></section>
<section class="sec sec-soft"><div class="wrap">${head('السياسة','مدة الضمان حسب حالة جهازك','')}
<div class="policies">${[['check','أجهزة عمرها أقل من 5 سنوات','12 شهرًا',['ضمان على القطعة المغيرة والمصنعية','زيارة المطالبة مجانية','قطعة بديلة فورًا إن تكرر العطل']],['clock','أجهزة عمرها أكثر من 5 سنوات','6 أشهر',['نفحص الجهاز ونخبرك بجدوى الإصلاح قبل البدء','ضمان 6 أشهر على القطعة والمصنعية','لا نغير قطعًا إلا إذا كان الإصلاح مجديًا']],['tool','أجهزة خارج ضمان الوكيل','حسب الإصلاح',['نصلح كل الماركات مهما كان عمر الجهاز','مدة الضمان مكتوبة في الإيصال','قطع أصلية أو معتمدة من الوكيل']]].map(([i,t,d,l],k)=>`<article class="card policy${k===1?' policy-hl':''}" data-rv><span class="icon-chip">${ic(i)}</span><h3>${t}</h3><b class="policy-d">${num(d)}</b><ul class="checks">${l.map(x=>`<li>${ic('check')} ${x}</li>`).join('')}</ul></article>`).join('')}</div></div></section>
<section class="sec"><div class="wrap cover">${head('التغطية','ما يشمله الضمان وما لا يشمله','')}<div class="cover-grid">
<div class="card cover-col" data-rv><h3>${ic('check')} يشمله الضمان</h3><ul>${['القطعة التي تم تغييرها','المصنعية وإعادة التركيب','تكرار نفس العطل خلال مدة الضمان','زيارة الفني للمطالبة'].map(x=>`<li>${x}</li>`).join('')}</ul></div>
<div class="card cover-col cover-no" data-rv><h3>${ic('close')} لا يشمله الضمان</h3><ul>${['الأعطال الناتجة عن الكهرباء أو سوء الاستخدام','فتح الجهاز أو إصلاحه بواسطة شخص آخر','القطع التي لم يتم تغييرها','الكسر أو الأضرار الخارجية'].map(x=>`<li>${x}</li>`).join('')}</ul></div></div></div></section>
<section class="sec sec-soft"><div class="wrap">${head('المطالبة بالضمان','ثلاث خطوات فقط','')}
<ol class="std">${[['اتصل بنا','على الخط الساخن أو واتساب، ومعك رقم الإيصال أو رقم موبايلك.'],['زيارة فحص','يفحص الفني الجهاز ويتأكد أن العطل مشمول بالضمان.'],['إصلاح مجاني','إصلاح أو تغيير القطعة دون أي رسوم إضافية.']].map(([t,d],i)=>`<li class="card" data-rv><span class="std-n">${num(i+1)}</span><h3>${t}</h3><p>${d}</p></li>`).join('')}</ol></div></section>
${trustLinks('#warranty')}${book()}`);

/* ---------- Order tracking ---------- */
export const track=()=>page('track',`
${ph([['#track','تتبع طلبك']],'تتبع طلبك','اعرف موعد وصول الفني','أدخل رقم الموبايل الذي حجزت به، وستظهر لك حالة طلبك وموعد الزيارة.')}
<section class="sec sec-tight"><div class="wrap track">
<form class="card track-form" data-track novalidate aria-label="تتبع حالة الطلب">
<label class="field"><span>رقم الموبايل</span><input name="tp" type="tel" dir="ltr" inputmode="tel" required pattern="01[0125][0-9]{8}" placeholder="01012345678" autocomplete="tel"></label>
<label class="field"><span>رقم الطلب (اختياري)</span><input name="to" dir="ltr" placeholder="MT-24816"></label>
<button class="btn btn-primary btn-lg" type="submit">${ic('search')} تتبع الطلب</button><output role="status" class="form-out"></output></form>
<div class="track-empty" data-track-empty><span class="track-empty-ic">${ic('search')}</span><h2>حالة طلبك ستظهر هنا</h2><p>بعد إدخال رقم الموبايل، ستعرف:</p><ul class="checks">${['مرحلة الطلب الحالية','اسم الفني ورقم بطاقته','موعد الوصول المتوقع'].map(x=>`<li>${ic('check')} ${x}</li>`).join('')}</ul></div>
<div class="track-res card" data-track-result hidden tabindex="-1">
<div class="track-top"><div><small>رقم الطلب</small><b>${num('MT-24816')}</b></div><span class="track-badge"><i class="live" aria-hidden="true"></i> الفني في الطريق</span></div>
<dl class="track-info"><div><dt>الجهاز</dt><dd>غسالة كريازي</dd></div><div><dt>العنوان</dt><dd>حي الجامعة، المنصورة</dd></div><div><dt>الفني</dt><dd>إسلام حمدي، بطاقة ${num('1068')}</dd></div><div><dt>موعد الوصول المتوقع</dt><dd>${num('اليوم 4:30 م')}</dd></div></dl>
<ol class="timeline">${[['تم استلام الطلب',num('اليوم 11:05 ص'),'done'],['تم تأكيد الموعد',num('اليوم 11:40 ص'),'done'],['الفني في الطريق',num('منذ 10 دقائق'),'now'],['تم الإصلاح','','']].map(([t,s,c])=>`<li class="${c}"><span class="tl-dot">${c==='done'?ic('check'):''}</span><div><b>${t}</b>${s?`<small>${s}</small>`:''}</div></li>`).join('')}</ol>
<div class="track-act"><a href="${TELH}" class="btn btn-primary">اتصل بالمركز ${ic('phone')}</a><a href="${WAH}" class="btn btn-outline">${waIc('ic-wa')} واتساب</a></div>
<p class="track-demo">هذه نتيجة تجريبية لعرض شكل الصفحة.</p></div></div></section>
${book({t:'تحتاج زيارة جديدة؟'})}`);

export const css2=`
.sec-tight{padding:56px 0}
/* inner page head */
.phead{padding:24px 0 0}
.phead-box{background:var(--soft);border-radius:var(--r-xl);padding:48px}
.phead-box h1{font-size:clamp(30px,3.6vw,48px);max-width:20ch}
.phead-box .lead{margin-bottom:0}
.phead-cta{margin-top:28px}
.phead-split{display:grid;grid-template-columns:1.5fr 1fr;gap:48px;align-items:center}
.brand-tile{background:#fff;border-radius:var(--r-lg);padding:40px 32px;display:flex;flex-direction:column;align-items:center;gap:20px;text-align:center;font-size:14px;color:var(--mut)}
.brand-tile img{max-width:220px;max-height:90px;object-fit:contain}
.fact-v{font-size:19px!important;margin-top:2px}
/* blog filter + pager */
.filter-bar{display:flex;justify-content:space-between;align-items:center;gap:16px;margin-bottom:28px}
.seg{flex:1;display:flex;gap:4px;background:var(--soft);border-radius:var(--r-pill);padding:5px;max-width:100%;overflow-x:auto;scrollbar-width:none}
.chip{flex:1 0 auto;justify-content:center;display:inline-flex;align-items:center;gap:8px;min-height:44px;padding:0 16px;border-radius:var(--r-pill);border:0;background:transparent;font:500 14.5px "Alexandria",sans-serif;color:var(--mut);cursor:pointer;white-space:nowrap;transition:background var(--t),color var(--t),box-shadow var(--t)}
.chip i{font-style:normal;font-size:12px;font-weight:600;min-width:24px;height:22px;padding:0 7px;border-radius:var(--r-pill);background:#fff;color:var(--mut);display:grid;place-items:center}
.chip:hover{color:var(--ink)}
.chip[aria-pressed=true]{background:#fff;color:var(--ink);font-weight:600;box-shadow:0 6px 16px -10px rgba(14,35,66,.45)}
.chip[aria-pressed=true] i{background:var(--navy);color:#fff}
.filter-res{margin:0;color:var(--mut);font-size:14px;white-space:nowrap}
.pager{display:flex;justify-content:center;align-items:center;gap:10px;margin-top:40px}
.pg-nums{display:flex;gap:6px}
.pg{min-width:44px;height:44px;border-radius:var(--r-md);border:0;background:#fff;box-shadow:inset 0 0 0 1.5px var(--line);font:600 15px "Alexandria",sans-serif;color:var(--ink);cursor:pointer;display:inline-flex;align-items:center;justify-content:center;gap:8px;padding:0 14px;transition:background var(--t),color var(--t),box-shadow var(--t)}
.pg:hover:not(:disabled){box-shadow:inset 0 0 0 1.5px var(--acc)}
.pg[aria-current=page]{background:var(--navy);color:#fff;box-shadow:none}
.pg:disabled{opacity:.4;cursor:default}.pg svg{width:18px;height:18px}
/* posts */
.posts{display:grid;grid-template-columns:repeat(3,1fr);gap:20px}
.post-link{display:flex;flex-direction:column;height:100%;background:#fff;border:1px solid var(--line);border-radius:var(--r-lg);overflow:hidden;text-decoration:none;color:var(--ink);transition:transform var(--t),box-shadow var(--t)}
.post-link:hover{transform:translateY(-2px);box-shadow:var(--sh)}
.post-img{width:100%;aspect-ratio:16/10;object-fit:cover;display:block}
.post-body{padding:22px 24px 24px;display:flex;flex-direction:column;flex:1}
.post-cat{align-self:flex-start;font-size:12.5px;font-weight:600;color:var(--blue);background:var(--sky);border-radius:var(--r-sm);padding:3px 10px}
.post h3{font-size:18px;margin:12px 0 6px}.post p{color:var(--mut);font-size:14.5px;margin:0 0 16px;flex:1}
.post-meta{display:flex;align-items:center;flex-wrap:wrap;gap:6px;font-size:12.5px;color:var(--mut)}.post-meta svg{width:15px;height:15px}.post-meta i{width:4px;height:4px;border-radius:50%;background:#B9C7D6;margin:0 6px}
.post-feat{margin-bottom:20px}.post-feat .post-link{display:grid;grid-template-columns:1.2fr 1fr}.post-feat .post-img{height:100%;aspect-ratio:auto;min-height:320px}
.post-feat .post-body{padding:40px;justify-content:center}.post-feat h3{font-size:clamp(22px,2.2vw,30px)}.post-feat p{flex:none;font-size:16px}
.posts-empty{text-align:center;color:var(--mut);padding:40px 0}
/* article */
.art-head{padding:40px 0 0}
.art-narrow{max-width:820px}
.art-head h1{font-size:clamp(28px,3.4vw,44px);margin-top:14px}
.art-meta{display:flex;align-items:center;flex-wrap:wrap;gap:12px 14px;margin-top:24px;font-size:14px}
.art-meta>span:nth-child(2){display:flex;flex-direction:column;line-height:1.4}.art-meta small{color:var(--mut)}.art-meta .post-meta{margin-inline-start:auto}
.art-img{margin-top:36px;border-radius:var(--r-xl);overflow:hidden;height:420px}.art-img img{width:100%;height:100%;object-fit:cover;display:block}
.art-grid{display:grid;grid-template-columns:minmax(0,1fr) 320px;gap:64px;align-items:start}
.prose{font-size:17px;line-height:1.95;max-width:720px}
.prose h2{font-size:clamp(22px,2vw,26px);margin:40px 0 10px}
.prose p{margin:0 0 18px}.prose ol{padding-inline-start:22px;margin:0 0 18px}.prose li{margin-bottom:8px}
.callout{display:flex;gap:16px;background:var(--sky);border-radius:var(--r-lg);padding:22px 24px;margin:28px 0}
.callout>svg{width:24px;height:24px;color:var(--blue);flex:none;margin-top:4px}
.callout b{display:block;margin-bottom:4px}.callout p{margin:0;font-size:15.5px;color:var(--ink)}
.callout-cta{justify-content:space-between;align-items:center;flex-wrap:wrap;background:var(--soft);border:1px solid var(--line)}
.art-side{position:sticky;top:100px;display:grid;gap:16px}
.toc{border:1px solid var(--line);border-radius:var(--r-lg);padding:24px}
.toc ol{list-style:none;margin:14px 0 0;padding:0;display:grid;gap:2px;counter-reset:t}
.toc li{counter-increment:t}.toc a{display:flex;gap:10px;align-items:center;min-height:40px;color:var(--mut);text-decoration:none;font-size:14.5px}
.toc a::before{content:counter(t);width:24px;height:24px;border-radius:50%;background:var(--soft);display:grid;place-items:center;font-size:12px;font-weight:700;color:var(--blue);flex:none}
.toc a:hover{color:var(--ink)}
.side-call{background:var(--sky);border-radius:var(--r-lg);padding:24px;display:grid;gap:12px}
.side-call small{color:var(--blue);font-weight:600}
.side-num{display:flex;align-items:center;justify-content:space-between;background:var(--navy);color:#fff;border-radius:var(--r-md);padding:12px 18px;text-decoration:none;font-size:32px;font-weight:700}.side-num svg{width:24px;height:24px}
.side-link{display:flex;align-items:center;justify-content:center;gap:8px;min-height:44px;color:var(--blue);font-weight:600;font-size:14.5px;text-decoration:none}.side-link svg{width:18px;height:18px}
/* brand notes */
.notes{display:grid;grid-template-columns:1fr 1fr;gap:20px}
.note{padding:24px}.note-top{display:flex;gap:18px;align-items:center}
.note-img{width:84px;height:84px;border-radius:var(--r-md);object-fit:cover;flex:none}
.note h3{margin-bottom:6px}.note .checks{margin-top:20px;font-size:15px}
.brands-row{grid-template-columns:repeat(5,1fr)}
/* brand governorates */
.govs{display:grid;grid-template-columns:repeat(3,1fr);gap:16px}
.gov{display:flex;align-items:center;gap:16px;padding:20px 22px;text-decoration:none;color:var(--ink)}
.gov:hover{border-color:var(--acc);transform:translateY(-2px);box-shadow:var(--sh)}
.gov:hover .svc-go{background:var(--navy);color:#fff;box-shadow:none}
.gov-tx{flex:1;display:flex;flex-direction:column;line-height:1.5}.gov-tx b{font-size:18px}.gov-tx small{color:var(--mut);font-size:13.5px}
/* match */
.local{display:grid;grid-template-columns:1fr 1fr;gap:64px;align-items:center}
.zones-box{padding:28px}.zones-box>b{display:block;font-size:17px;margin-bottom:16px}
.zones{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:1fr 1fr;gap:10px}
.zones li{display:flex;align-items:center;gap:10px;min-height:48px;padding:0 14px;background:var(--soft);border-radius:var(--r-md);font-weight:500}.zones li svg{width:18px;height:18px;color:var(--blue);flex:none}
.reviews-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:20px}.reviews-grid .review{flex:none}
/* about, team */
.about-more{margin-top:24px}
.values{display:grid;grid-template-columns:repeat(4,1fr);gap:20px}
.value{padding:28px}.value h3{margin:20px 0 6px}.value p{margin:0;color:var(--mut);font-size:14.5px}
.tlinks{display:grid;grid-template-columns:repeat(3,1fr);gap:16px}
.tlink{display:flex;align-items:center;gap:16px;padding:20px;text-decoration:none;color:var(--ink)}
.tlink:hover{border-color:var(--acc);transform:translateY(-2px)}
.tlink>span:nth-child(2){flex:1;display:flex;flex-direction:column}.tlink small{color:var(--mut);font-size:13.5px}
.team-banner{border-radius:var(--r-xl);overflow:hidden;height:440px}.team-banner img{width:100%;height:100%;object-fit:cover;display:block}
.techs{display:grid;grid-template-columns:repeat(4,1fr);gap:20px}
.tech{padding:28px 24px;text-align:center;display:flex;flex-direction:column;align-items:center}
.tech-av{width:72px;height:72px;border-radius:50%;background:var(--sky);color:var(--blue);display:grid;place-items:center;font-size:26px;font-weight:700;margin-bottom:16px}
.tech p{margin:4px 0 16px;color:var(--mut);font-size:14px}
.tech dl{display:grid;grid-template-columns:1fr 1fr;width:100%;margin:0 0 16px;border-top:1px solid var(--line);padding-top:14px}
.tech dt{font-size:12px;color:var(--mut)}.tech dd{margin:0;font-weight:600;font-size:14px}
.std{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:20px}
.std li{padding:28px}.std h3{margin:18px 0 6px}.std p{margin:0;color:var(--mut);font-size:14.5px}
.std-n{width:44px;height:44px;border-radius:50%;background:var(--navy);color:#fff;display:grid;place-items:center;font-weight:700}
/* certificates */
.docs{display:grid;gap:20px}
.doc{display:grid;grid-template-columns:260px 1fr;gap:40px;padding:28px;align-items:center}
.doc-paper{aspect-ratio:3/4;background:linear-gradient(#fff,#fff) padding-box,repeating-linear-gradient(45deg,var(--sky2) 0 6px,var(--sky) 6px 12px) border-box;border:8px solid transparent;border-radius:var(--r-md);box-shadow:0 1px 0 var(--line),var(--sh);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;padding:24px;text-align:center}
.doc-seal{width:64px;height:64px;border-radius:50%;background:var(--sky);color:var(--blue);display:grid;place-items:center}.doc-seal svg{width:30px;height:30px}
.doc-paper b{font-size:15px}.doc-paper i{display:block;width:80%;height:6px;border-radius:3px;background:var(--soft)}.doc-paper i.short{width:50%}
.doc-no{font-size:13px;font-weight:700;color:var(--blue)}
.doc-body h2{font-size:clamp(22px,2.2vw,28px)}.doc-body>p{color:var(--mut);margin:4px 0 20px}
.doc-body dl{display:grid;grid-template-columns:1fr 1fr;gap:1px;background:var(--line);border:1px solid var(--line);border-radius:var(--r-md);overflow:hidden;margin:0 0 16px}
.doc-body dl div{background:#fff;padding:14px 18px}.doc-body dt{font-size:12.5px;color:var(--mut)}.doc-body dd{margin:0;font-weight:600}
.note-box{display:flex;gap:14px;align-items:flex-start;background:var(--sky);border-radius:var(--r-lg);padding:22px 24px}.note-box svg{width:24px;height:24px;color:var(--blue);flex:none;margin-top:3px}.note-box p{margin:0}
/* warranty page */
.w3{grid-template-columns:repeat(3,1fr)!important}
.policies{display:grid;grid-template-columns:repeat(3,1fr);gap:20px}
.policy{padding:28px}.policy h3{margin:20px 0 4px}.policy-d{display:block;font-size:30px;color:var(--blue)}
.policy-hl{border-color:var(--acc);box-shadow:inset 0 0 0 1px var(--acc)}
.cover-grid{display:grid;grid-template-columns:1fr 1fr;gap:20px}
.cover-col{padding:28px}.cover-col h3{display:flex;align-items:center;gap:10px}.cover-col h3 svg{width:24px;height:24px;color:var(--ok)}
.cover-no h3 svg{color:var(--err)}
.cover-col ul{margin:16px 0 0;padding-inline-start:20px;color:var(--mut);display:grid;gap:8px}
/* tracking */
.track{display:grid;grid-template-columns:1fr 1.4fr;gap:24px;align-items:start}
.track-form{padding:32px;display:grid;gap:16px}
.track-empty{border:1.5px dashed #C8D5E2;border-radius:var(--r-lg);padding:40px;display:flex;flex-direction:column;align-items:flex-start}.track-empty-ic{width:56px;height:56px;border-radius:50%;background:var(--sky);color:var(--blue);display:grid;place-items:center;margin-bottom:16px}.track-empty-ic svg{width:26px;height:26px}.track-empty h2{font-size:22px}.track-empty>p{color:var(--mut);margin:6px 0 0}
.track-res{padding:32px}.track-res:focus{outline:0}
.track-top{display:flex;justify-content:space-between;align-items:center;gap:16px;flex-wrap:wrap;padding-bottom:20px;border-bottom:1px solid var(--line)}
.track-top small{display:block;color:var(--mut);font-size:13px}.track-top b{font-size:24px}
.track-badge{display:inline-flex;align-items:center;gap:8px;background:#E8F5EE;color:#166534;border-radius:var(--r-pill);padding:6px 14px;font-size:14px;font-weight:600}
.track-info{display:grid;grid-template-columns:1fr 1fr;gap:16px 24px;margin:20px 0 28px}.track-info dt{font-size:12.5px;color:var(--mut)}.track-info dd{margin:0;font-weight:600}
.timeline{list-style:none;margin:0 0 28px;padding:0}
.timeline li{position:relative;display:flex;gap:16px;padding-bottom:22px}
.timeline li:not(:last-child)::before{content:"";position:absolute;inset-inline-start:13px;top:30px;bottom:2px;width:2px;background:var(--line)}
.timeline li.done:not(:last-child)::before{background:var(--blue)}
.tl-dot{width:28px;height:28px;border-radius:50%;border:2px solid var(--line);background:#fff;display:grid;place-items:center;flex:none}.tl-dot svg{width:16px;height:16px}
.done .tl-dot{background:var(--blue);border-color:var(--blue);color:#fff}
.now .tl-dot{border-color:var(--blue);box-shadow:0 0 0 5px var(--sky)}.now .tl-dot::after{content:"";width:10px;height:10px;border-radius:50%;background:var(--blue)}
.timeline b{display:block}.timeline small{color:var(--mut);font-size:13px}
.timeline li:not(.done):not(.now) b{color:var(--mut);font-weight:500}
.track-act{display:flex;flex-wrap:wrap;gap:10px}
.track-demo{margin:16px 0 0;font-size:12.5px;color:var(--mut)}
.check-field{display:flex;align-items:center;gap:10px;font-size:14px;min-height:44px;cursor:pointer}
.check-field input{width:20px;height:20px;accent-color:var(--navy);margin:0}
@media (max-width:1120px){.techs{grid-template-columns:repeat(3,1fr)}.values{grid-template-columns:1fr 1fr}}
@media (max-width:960px){
 .phead-box{padding:36px}.phead-split,.local,.art-grid,.track{grid-template-columns:1fr;gap:32px}
 .posts,.reviews-grid{grid-template-columns:1fr 1fr}.posts>:last-child:nth-child(odd){grid-column:span 2}
 .post-feat .post-link{grid-template-columns:1fr}.post-feat .post-img{min-height:0;aspect-ratio:16/9}.post-feat .post-body{padding:28px}
 .art-side{position:static;grid-template-columns:1fr 1fr}.art-img{height:320px}
 .notes,.cover-grid{grid-template-columns:1fr}.govs{grid-template-columns:1fr 1fr}.policies{grid-template-columns:1fr}
 .tlinks{grid-template-columns:1fr}.techs{grid-template-columns:1fr 1fr}
 .doc{grid-template-columns:200px 1fr;gap:28px}.team-banner{height:320px}.brands-row{grid-template-columns:repeat(3,1fr)}
}
@media (max-width:600px){
 .sec-tight{padding:40px 0}
 .phead-box{padding:24px;border-radius:var(--r-lg)}.phead-cta .btn{flex:1 1 100%}
 .brand-tile{padding:28px 20px}
 .govs,.posts,.reviews-grid,.values,.techs,.w3,.track-info,.art-side{grid-template-columns:1fr!important}.posts>:last-child:nth-child(odd){grid-column:auto}
 .filter-bar{flex-direction:column;align-items:stretch;gap:12px}.filter-res{text-align:start}.pg-nav span{display:none}.pg-nav{padding:0}
 .art-img{height:220px;border-radius:var(--r-lg)}.art-meta .post-meta{margin-inline-start:0;width:100%}
 .prose{font-size:16px}.callout{padding:18px}.callout-cta .btn{width:100%}
 .doc{grid-template-columns:1fr;padding:20px}.doc-paper{max-width:200px;margin-inline:auto}.doc-body dl{grid-template-columns:1fr}
 .team-banner{height:220px;border-radius:var(--r-lg)}.brands-row{grid-template-columns:repeat(2,1fr)}
 .note-img{width:64px;height:64px}.zones-box{padding:20px}
 .track-form,.track-res,.track-empty{padding:22px}.track-act .btn{flex:1 1 100%}
}`;
