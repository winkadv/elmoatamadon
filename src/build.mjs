import fs from 'node:fs';import {home,service,css,header,footer,book} from './page.mjs';import {brand,match,about,team,certs,warrantyPage,track,css2} from './pages.mjs';import {blog,article} from './blog.mjs';
const R='../../',N='../tmp/node_modules/',b=p=>fs.readFileSync(p).toString('base64');
const ar='U+0600-06FF,U+0750-077F,U+0870-08FF,U+200C-200E,U+2010-2011,U+FB50-FDFF,U+FE70-FEFC',la='U+0000-00FF,U+2000-200B,U+2012-206F,U+2212';
const ff=(file,u)=>`@font-face{font-family:"Alexandria";font-weight:100 900;font-display:swap;src:url(data:font/woff2;base64,${b(N+'@fontsource-variable/alexandria/files/'+file)}) format("woff2");unicode-range:${u}}`;
const logoSvg=fs.readFileSync(R+'assets/logo-dark.svg','utf8'),sym=`<symbol id="logo" viewBox="${logoSvg.match(/viewBox="([^"]+)"/)[1]}">${logoSvg.replace(/^[\s\S]*?<svg[^>]*>/,'').replace(/<\/svg>\s*$/,'')}</symbol>`;
const PH=Object.fromEntries(fs.readdirSync('img').map(f=>[f.replace('.webp',''),'data:image/webp;base64,'+b('img/'+f)]));
const out=`<!doctype html>
<html lang="ar" dir="rtl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>المعتمدون | صيانة الأجهزة المنزلية في بيتك بضمان مكتوب</title>
<meta name="description" content="صيانة الغسالات والثلاجات والمكيفات والسخانات في المنزل بفني معتمد وضمان مكتوب حتى 12 شهرًا، في ست محافظات بالدلتا. الخط الساخن 19999.">
<meta name="robots" content="noindex"><meta name="theme-color" content="#ffffff">
<!-- Font: Alexandria, SIL Open Font License 1.1 -->
<style>${ff('alexandria-arabic-wght-normal.woff2',ar)}${ff('alexandria-latin-wght-normal.woff2',la)}${css}${css2}</style></head><body>
<svg width="0" height="0" style="position:absolute" aria-hidden="true">${sym}</svg>
<a class="skip" href="#main">تخطَّ إلى المحتوى</a>
<div id="stage"></div>
<!-- slug: / --><template id="t-home">${home()}</template>
<!-- slug: /صيانة/غسالات/ --><template id="t-service">${service()}</template>
<!-- slug: /ماركات/كريازي/ --><template id="t-brand">${brand()}</template>
<!-- slug: /صيانة/غسالات/كريازي/المنصورة/ --><template id="t-match">${match()}</template>
<!-- slug: /من-نحن/ --><template id="t-about">${about()}</template>
<!-- slug: /فريق-العمل/ --><template id="t-team">${team()}</template>
<!-- slug: /الاعتمادات/ --><template id="t-certs">${certs()}</template>
<!-- slug: /الضمان/ --><template id="t-warranty">${warrantyPage()}</template>
<!-- slug: /المدونة/ --><template id="t-blog">${blog(header,footer,book)}</template>
<!-- slug: /المدونة/الغسالة-لا-تصرف-المياه/ --><template id="t-article">${article(header,footer,book)}</template>
<!-- slug: /تتبع-الطلب/ --><template id="t-track">${track()}</template>
<script>${fs.readFileSync(N+'gsap/dist/gsap.min.js','utf8')}</script><script>${fs.readFileSync(N+'gsap/dist/ScrollTrigger.min.js','utf8')}</script>
<script>const PH=${JSON.stringify(PH)};${fs.readFileSync('app.js','utf8')}</script></body></html>`;
fs.writeFileSync(R+'index-final.html',out);console.log((out.length/1024|0)+'KB');
