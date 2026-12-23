// Blog: data, homepage section, listing page, article page.
import {TEL,TELH,WAH,num,ic,waIc,img} from './data.mjs';
export const cats=['غسالات','ثلاجات','تكييفات','سخانات','نصائح عامة'];
export const posts=[
 {k:'wash',c:'غسالات',t:'الغسالة لا تصرّف المياه؟ خمسة أسباب وحل كل منها',e:'من الفلتر المسدود إلى طلمبة الصرف التالفة، تعرف على السبب قبل أن تتصل بالفني.',d:'18 ديسمبر 2026',r:'6'},
 {k:'fridge',c:'ثلاجات',t:'الثلاجة لا تبرد: متى تحلها بنفسك ومتى تحتاج فني؟',e:'خطوات بسيطة تفحصها في دقائق، وعلامات تعني أن العطل في الكمبروسر أو الفريون.',d:'12 ديسمبر 2026',r:'5'},
 {k:'actech',c:'تكييفات',t:'تنظيف المكيف قبل الصيف: دليل خطوة بخطوة',e:'تنظيف الفلاتر كل أسبوعين يوفر الكهرباء ويطيل عمر الكمبروسر.',d:'5 ديسمبر 2026',r:'7'},
 {k:'heater',c:'سخانات',t:'سخان الغاز: أربع علامات تحذيرية لا تتجاهلها',e:'رائحة الغاز ولون اللهب وصوت الاشتعال، متى تغلق المحبس وتتصل فورًا.',d:'28 نوفمبر 2026',r:'4'},
 {k:'board',c:'غسالات',t:'أكواد أعطال الغسالات الأوتوماتيك وما تعنيه',e:'دليل مختصر لأشهر الأكواد التي تظهر على شاشة الغسالة، وما الذي يمكنك فعله.',d:'20 نوفمبر 2026',r:'8'},
 {k:'dish',c:'نصائح عامة',t:'كيف تطيل عمر غسالة الأطباق خمس سنوات إضافية',e:'عادات يومية صغيرة تمنع الانسداد والروائح وتآكل الرشاشات.',d:'14 نوفمبر 2026',r:'5'},
 {k:'door',c:'نصائح عامة',t:'هل يستحق إصلاح جهاز عمره أكثر من خمس سنوات؟',e:'كيف نحسب جدوى الإصلاح، ومتى ننصحك بصراحة بشراء جهاز جديد.',d:'6 نوفمبر 2026',r:'6'},
 {k:'ac',c:'تكييفات',t:'المكيف يسرّب مياه من الوحدة الداخلية: ما السبب؟',e:'غالبًا خرطوم التصريف أو الفلتر، وأحيانًا نقص الفريون. هكذا تفرّق بينها.',d:'30 أكتوبر 2026',r:'5'},
 {k:'fridgelogo',c:'ثلاجات',t:'تكوّن الثلج في الفريزر النوفروست: الأسباب والحل',e:'الثلج في النوفروست علامة على عطل في دائرة الديفروست، وليس أمرًا طبيعيًا.',d:'24 أكتوبر 2026',r:'6'},
 {k:'drum',c:'غسالات',t:'صوت عالٍ أثناء العصر: هل هو رولمان البلي؟',e:'كيف تميز صوت رولمان البلي عن اختلال توزيع الغسيل أو المساعدين.',d:'17 أكتوبر 2026',r:'5'},
 {k:'heater',c:'سخانات',t:'السخان الكهربائي لا يسخّن المياه: خمس خطوات للفحص',e:'من الترموستات إلى السخان نفسه، ابدأ بالأسهل قبل أن تتصل بالفني.',d:'9 أكتوبر 2026',r:'4'},
 {k:'actech',c:'تكييفات',t:'متى يحتاج المكيف شحن فريون فعلًا؟',e:'ليس كل ضعف في التبريد نقص فريون. علامات تساعدك تعرف قبل الدفع.',d:'2 أكتوبر 2026',r:'5'},
 {k:'micro',c:'نصائح عامة',t:'الميكروويف يعمل ولا يسخّن: ما الذي تعطل؟',e:'الماجنترون أو الدايود أو المكثف، ولماذا لا يجب فتحه بنفسك.',d:'25 سبتمبر 2026',r:'4'},
 {k:'board',c:'نصائح عامة',t:'كيف تحمي أجهزتك من تذبذب الكهرباء',e:'المنظم المناسب لكل جهاز، ومتى تفصل الأجهزة أثناء انقطاع التيار.',d:'18 سبتمبر 2026',r:'6'},
 {k:'sticker',c:'نصائح عامة',t:'كيف تقرأ ملصق الضمان على جهازك',e:'الرقم التسلسلي وتاريخ الصيانة ومدة الضمان، وما تفعله إن تكرر العطل.',d:'11 سبتمبر 2026',r:'3'},
];
const card=(p,cls='',f='')=>`<article class="post ${cls}" data-cat="${p.c}"${f} data-rv><a href="#article" class="post-link">${img(p.k,p.t,'post-img')}<div class="post-body"><span class="post-cat">${p.c}</span><h3>${p.t}</h3><p>${p.e}</p><span class="post-meta">${ic('cal')} ${num(p.d)}<i aria-hidden="true"></i>${ic('clock')} ${num(p.r)} دقائق قراءة</span></div></a></article>`;
const ph=(crumb,eye,h,p,extra='')=>`<section class="phead"><div class="wrap"><div class="phead-box" data-in><nav class="crumb" aria-label="مسار الصفحة"><a href="#home">الرئيسية</a>${crumb.map((c,i)=>i<crumb.length-1?`${ic('chev')}<a href="${c[0]}">${c[1]}</a>`:`${ic('chev')}<span aria-current="page">${c[1]}</span>`).join('')}</nav><p class="eyebrow">${eye}</p><h1>${h}</h1>${p?`<p class="lead">${p}</p>`:''}${extra}</div></div></section>`;
export {ph,card};

export const blogSec=()=>`<section class="sec sec-soft" id="f-blog"><div class="wrap"><div class="slider-head"><div class="head" data-rv><p class="eyebrow">المدونة</p><h2>نصائح صيانة من فنيين معتمدين</h2><p class="sub">مقالات قصيرة تساعدك تفهم عطل جهازك وتحافظ عليه.</p></div><a href="#blog" class="btn btn-outline" data-rv>كل المقالات ${ic('arrow')}</a></div>
<div class="posts">${posts.slice(0,3).map(p=>card(p)).join('')}</div></div></section>`;

export const blog=(header,footer,book)=>`<div class="site">${header('blog')}<main id="main">
${ph([['#blog','المدونة']],'المدونة','نصائح صيانة من فنيين معتمدين','مقالات عملية عن أعطال الأجهزة المنزلية، تساعدك تعرف السبب قبل الزيارة وتحافظ على أجهزتك بعدها.')}
<section class="sec sec-tight"><div class="wrap">
<div class="filter-bar" id="f-posts" data-rv><div class="seg" role="group" aria-label="تصنيف المقالات"><button type="button" class="chip" data-filter="all" aria-pressed="true">الكل<i>${num(posts.length)}</i></button>${cats.map(c=>`<button type="button" class="chip" data-filter="${c}" aria-pressed="false">${c}<i>${num(posts.filter(p=>p.c===c).length)}</i></button>`).join('')}</div><p class="filter-res" data-res aria-live="polite">${num(posts.length)} مقالًا</p></div>
${card(posts[0],'post-feat',' data-feat')}
<div class="posts" data-posts>${posts.map((p,i)=>card(p,'',i===0?' data-f="1"':'')).join('')}</div>
<p class="posts-empty" hidden>لا توجد مقالات في هذا التصنيف حتى الآن.</p>
<nav class="pager" aria-label="صفحات المقالات" data-pager><button type="button" class="pg pg-nav" data-pg="prev">${ic('arrow','flip')}<span>السابق</span></button><div class="pg-nums" data-pgnums></div><button type="button" class="pg pg-nav" data-pg="next"><span>التالي</span>${ic('arrow')}</button></nav></div></section>
${book()}</main>${footer()}</div>`;

export const article=(header,footer,book)=>`<div class="site">${header('blog')}<main id="main">
<section class="art-head"><div class="wrap art-narrow" data-in><nav class="crumb" aria-label="مسار الصفحة"><a href="#home">الرئيسية</a>${ic('chev')}<a href="#blog">المدونة</a>${ic('chev')}<span aria-current="page">غسالات</span></nav>
<span class="post-cat">غسالات</span><h1>${posts[0].t}</h1><p class="lead">${posts[0].e}</p>
<div class="art-meta"><span class="avatar" aria-hidden="true">م</span><span><b>م. محمود سامي</b><small>رئيس قسم الغسالات</small></span><span class="post-meta">${ic('cal')} ${num(posts[0].d)}<i aria-hidden="true"></i>${ic('clock')} ${num(posts[0].r)} دقائق قراءة</span></div></div>
<div class="wrap"><div class="art-img" data-clip>${img('wash','غسالة أوتوماتيك أمامية التحميل')}</div></div></section>
<section class="sec sec-tight"><div class="wrap art-grid">
<article class="prose">
<p>عدم تصريف المياه من أكثر أعطال الغسالات الأوتوماتيك شيوعًا، وفي حالات كثيرة يكون السبب بسيطًا يمكنك فحصه بنفسك في دقائق. في هذا المقال نشرح الأسباب الخمسة الأكثر تكرارًا كما نراها في زياراتنا اليومية، وما الذي يمكنك فعله في كل حالة.</p>
<div class="callout">${ic('shield')}<div><b>قبل أن تبدأ</b><p>افصل الغسالة من الكهرباء وأغلق محبس المياه، وضع إناءً منخفضًا وفوطة أمام الغسالة قبل فتح الفلتر.</p></div></div>
<h2 id="a1">١. فلتر الطرد مسدود</h2>
<p>الفلتر موجود غالبًا خلف غطاء صغير أسفل واجهة الغسالة. تتجمع فيه العملات المعدنية والوبر ودبابيس الشعر، فيمنع خروج المياه.</p>
<ol><li>افتح الغطاء وأخرج الخرطوم الصغير لتصريف المياه المتبقية.</li><li>لف الفلتر عكس عقارب الساعة ونظفه تحت ماء جارٍ.</li><li>أعد تركيبه بإحكام وجرب برنامج تصريف فقط.</li></ol>
<h2 id="a2">٢. خرطوم الصرف مثني أو مسدود</h2>
<p>تأكد أن الخرطوم خلف الغسالة غير مضغوط بين الغسالة والحائط، وأن ارتفاع نهايته لا يزيد عن متر واحد من الأرض.</p>
<h2 id="a3">٣. طلمبة الصرف تالفة</h2>
<p>إذا سمعت صوت همهمة دون خروج مياه بعد تنظيف الفلتر، فالغالب أن ريشة الطلمبة مكسورة أو أن ملفها محروق. هنا يحتاج الأمر إلى فني لقياسها وتغييرها بقطعة أصلية.</p>
<h2 id="a4">٤. مشكلة في حساس مستوى المياه</h2>
<p>الحساس يخبر الكارتة بكمية المياه داخل الحلة. إذا تعطل قد لا تبدأ الغسالة مرحلة التصريف أصلًا، وغالبًا يظهر كود خطأ على الشاشة.</p>
<h2 id="a5">٥. عطل في كارتة التحكم</h2>
<p>أقل الأسباب تكرارًا، ويظهر عادة بعد انقطاع أو تذبذب في الكهرباء. نفحص الكارتة ونحاول إصلاحها أولًا قبل أن نقترح تغييرها.</p>
<div class="callout callout-cta"><div><b>جربت كل ما سبق والمياه لا تزال في الحلة؟</b><p>فني معتمد يصلك اليوم، ويعرض عليك السعر قبل البدء.</p></div><a href="${TELH}" class="btn btn-primary">اتصل ${num(TEL)} ${ic('phone')}</a></div>
</article>
<aside class="art-side"><div class="toc"><b>في هذا المقال</b><ol><li><a href="#a1">فلتر الطرد مسدود</a></li><li><a href="#a2">خرطوم الصرف</a></li><li><a href="#a3">طلمبة الصرف</a></li><li><a href="#a4">حساس مستوى المياه</a></li><li><a href="#a5">كارتة التحكم</a></li></ol></div>
<div class="side-call"><small>تحتاج فني الآن؟</small><a href="${TELH}" class="side-num">${num(TEL)} ${ic('phone')}</a><a href="${WAH}" class="btn btn-wa btn-block">${waIc()} واتساب</a><a href="#service" class="side-link">صيانة الغسالات ${ic('arrow')}</a></div></aside>
</div></section>
<section class="sec sec-soft"><div class="wrap"><div class="slider-head"><div class="head" data-rv><p class="eyebrow">اقرأ أيضًا</p><h2>مقالات ذات صلة</h2></div><a href="#blog" class="btn btn-outline" data-rv>كل المقالات ${ic('arrow')}</a></div>
<div class="posts">${[posts[4],posts[6],posts[1]].map(p=>card(p)).join('')}</div></div></section>
${book({t:'احجز فحص غسالتك اليوم',l:'حجز فحص غسالة',d:'wash',fx:1})}</main>${footer()}</div>`;
