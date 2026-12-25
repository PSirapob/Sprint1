'use strict';
const $ = s => document.querySelector(s);
const $$ = s => Array.from(document.querySelectorAll(s));
const paths = {
 grid:'<rect x="3" y="3" width="7" height="7" rx="1.6"/><rect x="14" y="3" width="7" height="7" rx="1.6"/><rect x="3" y="14" width="7" height="7" rx="1.6"/><rect x="14" y="14" width="7" height="7" rx="1.6"/>',
 book:'<path d="M12 6c-3-2-7-2-10-1v14c3-1 7-1 10 1 3-2 7-2 10-1V5c-3-1-7-1-10 1v14"/>',
 bookmark:'<path d="M5.5 5a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v16L12 16.9 5.5 21Z"/>',
 search:'<circle cx="10.6" cy="10.6" r="7.6"/><path d="m16.4 16.4 5 5"/>',
 temp:'<path d="M14.8 13.2V5a3 3 0 0 0-6 0v8.2a5 5 0 1 0 6 0ZM11.8 9v8M18 5h2m-2 4h1"/><circle cx="11.8" cy="17.3" r="1.25" fill="currentColor"/>',
 flower:'<circle cx="12" cy="12" r="3.2"/><path d="M9.2 5.4a3.1 3.1 0 0 1 5.6 0c3.3-2.7 7 1.3 4.4 4.2a3.1 3.1 0 0 1 0 5.4c2.4 3.1-1.4 6.4-4.4 4a3.1 3.1 0 0 1-5.6 0c-3 2.4-6.8-1-4.4-4a3.1 3.1 0 0 1 0-5.4c-2.6-3 1.1-6.9 4.4-4.2Z"/>',
 stomach:'<path d="M13 2v3c0 2 1 3 2.9 2 2.8-1.4 5.6.8 5.6 5 0 6-5.2 9.2-10.3 7.4-2.7-.9-4.5-.7-4.5 2.3M9 2v3c0 3.4 1.7 4.9 2.4 6 .9 1.4.3 4-2.9 3.5-3.5-.6-6 1.7-6 7.2"/>',
 layers:'<path d="m12 3 10 5-10 5L2 8l10-5Zm-10 9 10 5 10-5M2 16l10 5 10-5"/>',
 eye:'<path d="M2 12c5.3-9.2 14.7-9.2 20 0-5.3 9.2-14.7 9.2-20 0Z"/><circle cx="12" cy="12" r="3"/>',
 leaf:'<path d="M4 18C.5 5.5 13 7 20.5 2.8 22 15 16 22 7 19M2.5 22 15 10"/>',
 sort:'<path d="M3 5h18M3 12h12M3 19h6"/>',
 down:'<path d="m6 9 6 6 6-6"/>', close:'<path d="m6 6 12 12M18 6 6 18"/>',
 check:'<path d="m4 12 5 5L20 6"/>',
 menu:'<path d="M3 5h18M3 12h18M3 19h18"/>',
 shield:'<path d="M12 2 4 5v6c0 5 4 9 8 11 4-2 8-6 8-11V5l-8-3Z"/><path d="m8.5 12 2.5 2.5 4.8-5"/>',
 pill:'<rect x="7" y="1" width="10" height="22" rx="5" transform="rotate(45 12 12)"/><path d="m8.5 8.5 7 7"/>',
 use:'<rect x="5" y="4" width="14" height="17" rx="2"/><rect x="9" y="2" width="6" height="4" rx="1" fill="white"/><path d="M9 11h6m-6 5h4"/>',
 chart:'<path d="M2 12h5l3-8 4 16 3-8h5"/>',
 alert:'<path d="M10.3 4a2 2 0 0 1 3.4 0l8.1 14a2 2 0 0 1-1.7 3H3.9a2 2 0 0 1-1.7-3l8.1-14Z"/><path d="M12 9v4m0 4v.1"/>',
 info:'<circle cx="12" cy="12" r="9.5"/><path d="M12 11v5m0-9v.2"/>',
 file:'<path d="M5 4a2 2 0 0 1 2-2h7l5 5v13a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2ZM14 2v6h5M9 12h6m-6 4h4"/>',
 link:'<path d="m10 14 4-4m-6 1-2 2a4 4 0 0 0 6 6l2-2m-4-10 2-2a4 4 0 1 1 6 6l-2 2"/>',
 list:'<path d="M8 5h13M8 12h13M8 19h13M3 5h.2M3 12h.2M3 19h.2"/>'
};
const icon = (name,size=20) => `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[name]}</svg>`;
const artwork = (n) => `<span class="art art${n}" aria-hidden="true"><i style="background-position:${(n%3)*50}% ${Math.floor(n/3)*50}%"></i></span>`;
const esc = s => String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const get = key => {try {return localStorage.getItem('yanote-'+key)} catch {return null}};
const put = (key,v) => {try {localStorage.setItem('yanote-'+key,v);return true} catch {return false}};
let language = (new URLSearchParams(location.search).get('lang') || get('lang'))==='en' ? 'en' : 'th';
function tr(s,other=false){const [th,en]=s.split('~');return (language==='en')!==other ? (en||th) : th;}
let saved=new Set();
try{const ids=JSON.parse(get('saved'));if(Array.isArray(ids))saved=new Set(ids.filter(id=>meds.some(m=>m.id===id)))}catch{}
const state=()=>({q:'',cat:'all',sort:'default'});
const searches={library:state(),saved:state()};
let page='',active='',lastFocus=null,timer;
const info=$('#info'), main=$('#content');
const brand=()=>`<a class="logo" href="#library" aria-label="${tr('YaNote หน้าหลัก~YaNote home')}"><img src="art/mark.svg" width="44" height="44" alt=""><span>Ya<b>Note</b></span></a>`;
const menu={library:"คลังยา~Medicines", guide:"คู่มืออ่านฉลากยา~Label guide",sources:"แหล่งอ้างอิง~Sources"};
function langControl(){
 return `<div class="langs" role="group" aria-label="ภาษา / Language">
 ${['th','en'].map(l=>`<button data-lang="${l}" lang="${l}" aria-label="${l==='th'?'ภาษาไทย':'English'}" aria-pressed="${language===l}">${l.toUpperCase()}</button>`).join('')}
 </div>`;
}
function header(){
 document.documentElement.lang=language;
 $('#skip').textContent=tr('ข้ามไปยังเนื้อหา~Skip to content');
 $('#navigation').innerHTML=`${brand()}<nav id="navs" aria-label="${tr('เมนูหลัก~Main')}">${Object.entries(menu).map(([k,v])=>`<a href="#${k}" ${page===k?'aria-current="page"':''}>${tr(v)}</a>`).join('')}<a href="documentation/index.html" class="project-nav">${tr('เอกสารโปรเจกต์~Project Documentation')}</a></nav>
 <div class="utilities"><a class="saved-link" href="#saved" aria-label="${tr('ยาที่บันทึกไว้~Saved medicines')}" ${page==='saved'?'aria-current="page"':''}>${icon('bookmark',21)}<span>${tr('ยาที่บันทึก~Saved')}</span><b id="savedCount" ${saved.size?'':'hidden'}>${saved.size}</b></a>
 ${langControl()}<button id="burger" aria-expanded="false" aria-controls="navs" aria-label="${tr('เมนู~Menu')}">${icon('menu',24)}</button></div>`;
 $('#foot').innerHTML=`<div class="width foot-inner">${brand()}<p>${tr('เว็บไซต์เพื่อการศึกษา ควรอ่านฉลากจริงและปรึกษาแพทย์หรือเภสัชกรก่อนตัดสินใจใช้ยา~For education. Check your label and consult a pharmacist or doctor before using medicine.')}</p><div class="footer-links"><a href="#sources">${tr('เกี่ยวกับข้อมูล~About the information')}</a><a href="documentation/index.html">${tr('เอกสารโปรเจกต์~Project Documentation')}</a></div></div>`;
}
function searchForm(savedMode=false){
 const label=tr(savedMode?'ค้นหาในยาที่บันทึก~Search saved medicines':'ค้นหาชื่อยา ภาษาไทยหรืออังกฤษ~Search medicines in Thai or English');
 return `<form class="searchbox" role="search">${icon('search',25)}<input id="q" aria-label="${label}" type="search" autocomplete="off" enterkeyhint="search" maxlength="90" spellcheck="false" placeholder="${matchMedia('(max-width:730px)').matches ? tr(savedMode?'ค้นหายาที่บันทึก~Search saved':'ชื่อยาไทย / อังกฤษ~Medicine name'):label}" value="${esc(searches[page].q)}"><button id="clear" type="button" aria-label="${tr('ล้างคำค้น~Clear search')}" ${searches[page].q?'':'hidden'}>${icon('close',19)}</button><button class="primary" type="submit">${tr('ค้นหา~Search')}</button></form>`;
}
const hero=()=>`<section class="hero">
<svg class="ripples" aria-hidden="true" viewBox="0 0 1240 360" preserveAspectRatio="none"><circle cx="1085" cy="390" r="440"/><circle cx="1085" cy="390" r="397"/><circle cx="1085" cy="390" r="350"/></svg>
<img class="heroimage" src="art/hero.webp" width="1560" height="1008" fetchpriority="high" alt="">
<div class="herocontent"><h1>${tr('รู้เรื่องยา~Medicines,')} <em>${tr('เข้าใจง่าย~made simple')}<svg viewBox="0 0 237 18" preserveAspectRatio="none" aria-hidden="true"><path d="M4 14Q109 -4 232 12" stroke="#ffb84c" stroke-width="6.5" stroke-linecap="round" fill="none"/></svg></em></h1>
<p>${tr('เช็กตัวยาสำคัญ วิธีใช้ และข้อควรระวังก่อนใช้ยา~Check active ingredients, directions and precautions.')}</p>
${searchForm()}
<div class="quick"><span>${tr('ลองค้นหา~Try')}</span>${['พาราเซตามอล~Paracetamol','เซทิริซีน~Cetirizine','ORS'].map(w=>`<button data-term="${tr(w)}">${tr(w)}</button>`).join('')}</div>
</div></section>`;
function savedHero(){
 return `<section class="subhead saved-head"><div><h1>${tr('ยาที่บันทึกไว้~Saved medicines')}</h1><p>${tr('รายการนี้เก็บไว้ในเบราว์เซอร์นี้เท่านั้น~Saved in this browser only.')}</p></div>${searchForm(true)}</section>`;
}
function catalog(){
 const s=searches[page];
 main.innerHTML=(page==='library'?hero():savedHero())+`<section class="catalog" id="catalog" aria-labelledby="cat-title">
 <div class="sectionbar"><div class="titlecount"><h2 id="cat-title">${tr('รายการยา~Medicine list')}</h2><span id="count" aria-live="polite"></span></div>
 <div class="sort">${icon('sort',19)}<select id="sort" aria-label="${tr('เรียงลำดับยา~Sort medicines')}">${[['default','เรียงลำดับ~Sort by'],['th','ชื่อ ก–ฮ~Thai ก–ฮ'],['en','ชื่อ A–Z~Name A–Z'],['rev','ชื่อ Z–A~Name Z–A']].map(([v,l])=>`<option value="${v}" ${s.sort===v?'selected':''}>${tr(l)}</option>`).join('')}</select>${icon('down',16)}</div></div>
 <div class="filterbar" role="group" aria-label="${tr('หมวดหมู่~Category')}">${Object.entries(categories).map(([key,[title,ic]])=>`<button data-cat="${key}" aria-pressed="${s.cat===key}">${icon(ic,19)}${tr(title)}</button>`).join('')}</div>
 <div id="items"></div>
 </section>
 <aside class="notice">${icon('info',22)}<div><strong>${tr('ก่อนใช้ยา~Before using medicine')}</strong><p>${tr('ภาพเป็นเพียงตัวอย่าง โปรดตรวจชื่อตัวยา รูปแบบ และความแรงบนฉลากจริงเสมอ ข้อมูลนี้สำหรับผู้ใหญ่ ไม่ใช้วินิจฉัยโรคหรือกำหนดขนาดยาเฉพาะบุคคล~Illustrations cannot identify a medicine. Always check the ingredient, form and strength on the actual label. This adult guide cannot diagnose a condition or determine your personal dose.')}</p></div><a href="#guide">${icon('book')}${tr('วิธีอ่านฉลากยา~How to read a label')}</a></aside>`;
 results();
 $('#q').oninput=e=>{s.q=e.target.value;results()};
 $('#clear').onclick=()=>{s.q='';$('#q').value='';results();$('#q').focus()};
 $('#sort').onchange=e=>{s.sort=e.target.value;results()};
 $('.searchbox').onsubmit=e=>{e.preventDefault();$('#q').blur();results();showResults()};
 const selected=$('.filterbar [aria-pressed=true]');
 if(selected.offsetLeft+selected.offsetWidth>$('.filterbar').clientWidth)$('.filterbar').scrollLeft=selected.offsetLeft-10;
}
const soft=()=>matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth';
function showResults(){
 const cat = $('#catalog');
 if (cat.getBoundingClientRect().bottom>innerHeight && cat.getBoundingClientRect().top>innerHeight*.37)
   window.scrollBy({top:cat.getBoundingClientRect().top-($( '.searchbox' ).offsetHeight+88),behavior:soft()});
}
function mark(m){
 const yes=saved.has(m.id),verb=tr(yes?'เลิกบันทึก~Unsave':'บันทึก~Save');
 return `<button class="savebtn" data-save="${m.id}" title="${verb}" aria-label="${verb} ${tr(m.name)}" aria-pressed="${yes}">${icon('bookmark',21)}</button>`;
}
const flat=s=>s.normalize("NFKC").toLowerCase().replace(/[\s.\-\/()ฯ,]+/g,'');
function results(){
 const s=searches[page],only=page==='saved';
 const q=flat(s.q.trim());
 const list=meds.filter(m=>(!only||saved.has(m.id))&&(s.cat==='all'||m.cat===s.cat||m.also===s.cat)&&
 (!q||[m.id,m.name,m.aka,m.form,m.line,categories[m.cat][0],m.name.split('~')[0]+' '+m.form.split('~')[0],m.name.split('~')[1]+' '+m.form.split('~')[1]].some(v=>flat(v).includes(q))));
 if(s.sort!=='default'){
 const ix=s.sort==='th'?0:1;
 list.sort((a,b)=>a.name.split('~')[ix].localeCompare(b.name.split('~')[ix],ix?'en':'th')*(s.sort==='rev'?-1:1));
 }
 $('#clear').hidden=!s.q;
 $('#count').textContent=language==='en'&&matchMedia('(max-width:540px)').matches?'('+list.length+')':list.length+tr(' รายการ~ '+(list.length===1?'medicine':'medicines'));
 $('#cat-title').textContent=tr(q?'ผลการค้นหา~Results':'รายการยา~Medicine list');
 $$('.filterbar button').forEach(el=>el.setAttribute('aria-pressed',el.dataset.cat===s.cat));
 const empty=only&&!saved.size;
 $('#items').innerHTML=list.length?`<div class="cards">${list.map(m=>`<article class="medcard">
 <a class="cardmain" href="#medicine/${m.id}">${artwork(m.art)}<div class="cardcopy"><h3>${tr(m.name)}</h3><p class="alt" lang="${language==='th'?'en':'th'}">${tr(m.name,true)}</p><p class="use">${tr(m.line)}</p></div></a>
 ${mark(m)}</article>`).join('')}</div>`:`<div class="empty">${icon(empty?'bookmark':'search',32)}
 <h3>${tr(empty?'ยังไม่มียาที่บันทึกไว้~No saved medicines yet':'ไม่พบรายการยาที่ตรงกัน~No matches found')}</h3>
 <p>${tr(empty?'แตะไอคอนบุ๊กมาร์กบนบัตรยาเพื่อเก็บไว้อ่านภายหลัง~Tap the bookmark on any medicine to keep it here.':'ลองใช้ชื่อสามัญบนฉลาก หรือล้างตัวกรอง คลังนี้มีข้อมูลเพียงบางรายการ~Try the generic name on the label or clear the filters. This library covers a limited set of medicines.')}</p>
 ${empty?`<a class="primary" href="#library">${tr('ไปที่คลังยา~Browse medicines')}</a>`:`<button class="primary" id="reset">${tr('ล้างคำค้นและตัวกรอง~Reset search and filters')}</button>`}</div>`;
}
function refs(ids){
 return `<div class="reflist">${ids.map(key=>{
 const [name,url,lang]=sources[key];
 return `<a href="${url}" target="_blank" rel="noopener noreferrer">${icon('file',18)}<span>${tr(name)}</span><small>${lang}${url.includes('.pdf')?' · PDF':''}</small></a>`;
 }).join('')}</div>`;
}
const labelParts=[
 ['ตัวยาสำคัญ~Active ingredient','พาราเซตามอล~Paracetamol','เป็นชื่อสารที่ออกฤทธิ์ ลองเทียบช่องนี้ของยาสองกล่อง แม้ชื่อยี่ห้อต่างกันก็อาจมีตัวยาเดียวกัน~This is the ingredient responsible for the effect. Compare it across packages. Different brands can contain the same medicine.'],
 ['ความแรง~Strength','500 มก. ต่อเม็ด~500 mg per tablet','ตัวเลขนี้บอกปริมาณตัวยาในหนึ่งเม็ด ส่วนจำนวนเม็ดที่ให้กินแต่ละครั้งต้องดูในช่องวิธีใช้~This amount is in one tablet. Check the directions separately to find the number of tablets per dose.'],
 ['รูปแบบและวิธีใช้~Form and directions','ยาเม็ดสำหรับรับประทาน~Oral tablet','เช็กว่าใช้ทางไหน ก่อนหรือหลังอาหาร ครั้งละเท่าไร เว้นกี่ชั่วโมง และได้มากที่สุดเท่าไรในหนึ่งวัน ถ้าอ่านไม่ชัดให้ถามเภสัชกร~Check the route, timing with meals, amount per dose, interval and daily limit. Ask a pharmacist if anything is unclear.'],
 ['คำเตือน~Warnings','ระวังตัวยาซ้ำ~Check for duplicate ingredients','ยาแก้หวัดบางสูตรมีพาราเซตามอลอยู่แล้ว อีกชื่อที่พบบนฉลากภาษาอังกฤษคือ acetaminophen การกินซ้ำอาจทำให้ได้รับยาเกินขนาด~Some cold remedies already contain paracetamol. English labels may call it acetaminophen. Taking both could lead to an overdose.'],
 ['วันหมดอายุ~Expiry date','EXP 31/12/2028','EXP คือวันหมดอายุ ตัวอย่างนี้หมายถึง 31 ธันวาคม ค.ศ. 2028 ตรวจอายุหลังเปิดใช้และวิธีเก็บด้วย ถ้ายาเปลี่ยนสีหรือกลิ่นให้ถามเภสัชกรก่อนใช้~EXP means expiry date. Here it is 31 December 2028. Check storage instructions and how long the product lasts once opened. Ask a pharmacist about changes in colour or smell.']
];
let selectedLabel=0;
function guide(){
 main.innerHTML=`<section class="subhead"><h1>${tr('อ่านฉลากยาให้เข้าใจ~Read a medicine label')}</h1><p>${tr('เลือกส่วนต่าง ๆ บนฉลากจำลองเพื่อดูความหมาย~Choose a field on the sample label to see what it means.')}</p></section>
 <div class="lesson"><div class="demo"><h2>${icon('pill',24)}${tr('ฉลากตัวอย่าง~Example label')}</h2>
 ${labelParts.map(([word,val],i)=>`<button class="field" data-field="${i}" aria-pressed="${selectedLabel===i}"><span>${tr(word)}</span><strong>${tr(val)}</strong></button>`).join('')}
 <small>${tr('ตัวอย่างสำหรับฝึกอ่านเท่านั้น ห้ามใช้เป็นคำสั่งรับประทานยา~For practice only. Do not use this sample as dosing instructions.')}</small></div>
 <section class="expansion"><div aria-live="polite" id="fieldinfo"></div>
 <div class="sample-actions"><button class="primary" id="nextfield"></button><a class="outline" href="#medicine/paracetamol">${tr('ดูข้อมูลพาราเซตามอล~View paracetamol')}</a></div>
 </section></div>
 <div class="guidebottom"><h2>${tr('อ่านเพิ่มเติมจากต้นฉบับ~Further reading')}</h2>${refs(['names','check','label','acet'])}</div>`;
 explainLabel();
}
function explainLabel(){
 $$('.field').forEach((btn,i)=>btn.setAttribute('aria-pressed',i===selectedLabel));
 const [word,val,txt]=labelParts[selectedLabel];
 $('#fieldinfo').innerHTML=`<span class="suptitle">${tr('จุดที่ควรดู~Label field')} ${selectedLabel+1} / ${labelParts.length}</span><h2>${tr(word)}</h2><p>${tr(txt)}</p>`;
 $('#nextfield').textContent=tr(selectedLabel===labelParts.length-1?'อ่านตั้งแต่ต้น~Start again':'ดูหัวข้อถัดไป~Next field');
}
function sourcePage(){
 main.innerHTML=`<section class="subhead"><h1>${tr('แหล่งอ้างอิง~Sources')}</h1><p>${tr('ตรวจสอบข้อมูลจากเอกสารต้นฉบับของแต่ละรายการได้ที่นี่~Open the original documents for each entry here.')}</p></section>
 <div class="resource-layout"><aside class="method"><h2>${icon('book',22)}${tr('ที่มาของข้อมูล~How we use sources')}</h2>
 <p>${tr('YaNote สรุปเอกสารกำกับยาในฐานข้อมูล อย. ไทย ร่วมกับข้อมูลจากหน่วยงานด้านสุขภาพและโรงพยาบาล โดยแยกการใช้ตามตำรับสมุนไพรออกจากผลการศึกษา~YaNote summarises Thai FDA leaflets and information from health agencies and hospitals. For herbs, we distinguish traditional use from research findings.')}</p>
 <p>${tr('คำแนะนำอาจแตกต่างกันตามประเทศและสูตรยา ตรวจฉลากของผลิตภัณฑ์จริงกับเภสัชกร โดยเฉพาะเมื่อใช้ยาอื่น มีโรคประจำตัว ตั้งครรภ์ ให้นมบุตร หรือจะใช้ยาในเด็ก~Products and recommendations differ across countries. Review your own label with a pharmacist, particularly for other medicines, health conditions, pregnancy, breastfeeding or use in children.')}</p>
 <p>${tr('เป็นโครงการเพื่อการศึกษา ไม่มีการจำหน่ายหรือจัดอันดับยา เนื้อหายังไม่ได้รับการตรวจทานโดยเภสัชกร~This educational project does not sell or rank medicines. The summaries have not been reviewed by a pharmacist.')}</p>
 <small>${tr('รวบรวมเมื่อ 24 ธันวาคม 2569~Compiled 24 December 2026')}</small></aside>
 <section class="sourcelist"><h2>${tr('เอกสารตามชื่อยา~Documents by medicine')}</h2>
 ${meds.map(m=>`<details><summary>${tr(m.name)}<span>${tr(m.name,true)}</span>${icon('down')}</summary>${refs(m.refs)}<a class="textlink" href="#medicine/${m.id}">${tr('เปิดข้อมูลยา~View entry')}</a></details>`).join('')}
 <h2>${tr('ฉลากยาและความปลอดภัย~Labels and safety')}</h2>${refs(['names','label','check','reaction','emergency'])}</section></div>`;
}
function detail(m){
 const pos=info.open?info.scrollTop:0;
 const title=(ic,key)=>`<h3>${icon(ic,22)}${tr(key)}</h3>`;
 const list=(entries,type)=>`<${type}>${entries.map(item=>`<li>${tr(item)}</li>`).join('')}</${type}>`;
 const direction=[4,8,2].includes(m.art)?({4:'วิธีทา~How to apply',8:'วิธีหยอดตา~How to use the drops',2:'วิธีผสมและดื่ม~How to mix and drink'})[m.art]:'วิธีรับประทาน~How to take it';
 info.innerHTML=`<div class="detailbar"><div class="detailtop">${icon(categories[m.cat][1],19)}${tr(categories[m.cat][0])}</div>${langControl()}${mark(m)}<button id="dismiss" aria-label="${tr('ปิด~Close')}" autofocus>${icon('close',25)}</button></div>
 <div class="detailbody">
 <div class="medtitle">${artwork(m.art)}<div><h2 id="med-name">${tr(m.name)}</h2><div class="subname">${tr(m.name,true)}</div><strong>${tr(m.form)}</strong></div></div>
 <p class="for-adults">${icon('info',18)}${tr('ข้อมูลสำหรับผู้ใหญ่ • ตรวจชื่อยาและความแรงจากฉลากจริง ภาพใช้ประกอบเท่านั้น~For adults • Check the label for the name and strength. Images are illustrative.')}</p>
 <section>${title('pill','ตัวยาและการใช้~Ingredient and use')}<p>${tr(m.about)}</p></section>
 <section>${title('chart','คาดหวังผลได้แค่ไหน~What to expect')}<p>${tr(m.effect)}</p></section>
 <section>${title('use',direction)}${list(m.how,'ol')}</section>
 <section class="caution">${title('alert','ข้อควรระวัง~Precautions') }${list(m.caution,'ul')}<p class="alerttext">${tr(m.alert)}</p></section>
 <section class="emergency">${title('shield','ถ้าสงสัยแพ้ยารุนแรง~Signs of a severe reaction')}<p>${tr('หากปาก ลิ้น หรือหน้าบวม หายใจลำบาก หรือเป็นลมหลังใช้ยา ให้หยุดยาและโทร~If your lips, tongue or face swell, you have trouble breathing or you faint after taking a medicine, stop using it and call')} <a href="tel:1669">1669</a> ${tr('ในไทยทันที~in Thailand immediately.')}</p></section>
 <section>${title('book','แหล่งอ้างอิง~Sources')}${refs(m.refs)}<details class="extra"><summary>${tr('เอกสารเกี่ยวกับการแพ้ยาและเบอร์ฉุกเฉิน~Allergy and emergency references')}${icon('down',16)}</summary>${refs(['reaction','emergency'])}</details></section>
 <a class="report-demo-link textlink" href="prototype/index.html#user">${tr('ทดลองแจ้งข้อมูลไม่ถูกต้อง (ต้นแบบ)~Try reporting incorrect information (prototype)')}</a>
 <p class="smallnote">${tr('เนื้อหาเพื่อการศึกษาเท่านั้น ไม่ใช่คำสั่งใช้ยาเฉพาะบุคคล หากเคยแพ้ส่วนประกอบของยานี้ ห้ามใช้ กรณีตั้งครรภ์ ให้นมบุตร มีโรคประจำตัว ใช้ยาอื่น หรือจะใช้ยาในเด็ก ให้ปรึกษาแพทย์หรือเภสัชกรก่อน~For education only. This is not a personal prescription. Do not use if allergic to any ingredient. Consult a doctor or pharmacist before use in children, pregnancy, breastfeeding, or with other conditions or medicines.')}</p>
 </div>`;
 if(!info.open){document.body.classList.add('modal');info.showModal()}
 info.scrollTop=pos;
}
function notifyUser(msg){
 clearTimeout(timer); const toast=$('#toast');
 toast.textContent=msg; toast.classList.add('on');
 timer=setTimeout(()=>{toast.classList.remove('on');toast.textContent=''},2450);
}
function toggleSave(id){
 const m=meds.find(m=>m.id===id);if(!m)return;
 const added=!saved.has(id);
 if(added)saved.add(id);else saved.delete(id);
 const persisted=put('saved',JSON.stringify([...saved]));
 const c=$('#savedCount');c.hidden=!saved.size;c.textContent=saved.size;
 const hadFocus=document.activeElement?.matches('[data-save]'); 
 $$('[data-save="'+id+'"]').forEach(btn=>btn.outerHTML=mark(m));
 if(page==='saved')results();
 if(hadFocus)$( (active?'#info ':'#content ')+'[data-save="'+id+'"]')?.focus({preventScroll:true});
 const msg=tr(added?'บันทึกยาแล้ว~Medicine saved':'นำออกจากรายการแล้ว~Medicine removed');
 const el=$('#toast');
 (active?info:document.body).append(el);
 notifyUser(persisted?msg:tr('หน่วยความจำถูกจำกัด การเปลี่ยนแปลงจะอยู่จนกว่าจะปิดหน้านี้~Storage unavailable. Changes last for this page only.'));
}
function resetSearch(target){
 Object.assign(searches[target],state());
 if(page===target)catalog();
}
function renderPage(){
 header();
 if(searches[page])catalog();
 else if(page==='guide')guide();
 else sourcePage();
}
function updateTitle(){
 const m=meds.find(x=>x.id===active);
 document.title='YaNote · '+tr(m?.name || ({...menu,library:'รู้เรื่องยา เข้าใจง่าย~Medicines, made simple',saved:'ยาที่บันทึกไว้~Saved medicines'})[page]);
}
function closeDetail(){
 if(history.state?.medOverlay)history.back();
 else {history.replaceState(null,'','#'+page);route()}
}
function moveToast(){
 if(info.contains($('#toast'))){
   $('#toast').classList.remove('on'); document.body.append($('#toast'));
 }
}
function route(){
 let hash=location.hash.slice(1);
 // A link from a wireframe can open an example lookup without retaining it in the URL.
 if(hash.startsWith('search/')){
   let term='';
   try{term=decodeURIComponent(hash.slice(7)).trim().slice(0,90)}catch{}
   hash='library';
   history.replaceState(null,'','#library');
   searches.library={...state(),q:term};
   if(page==='library')catalog();
 }
 if(hash==='content'){main.focus();return}
 const m=meds.find(d=>hash==='medicine/'+d.id);
 if(m){
   if(!page){page='library';renderPage()}
   if(!active)lastFocus=document.activeElement;
   active=m.id;moveToast();detail(m);
 }else{
   let restore=false;
   if(info.open){
     moveToast();info.close();document.body.classList.remove('modal');
     active='';restore=true;
   }
   const dest=['library','guide','sources','saved'].includes(hash)?hash:'library';
   if(page!==dest){page=dest;renderPage();window.scrollTo(0,0)}
   else if(restore){
     const origin=lastFocus?.isConnected?lastFocus:$('a[href="'+lastFocus?.getAttribute('href')+'"]');
     (origin||main).focus({preventScroll:true});
   }
 }
 updateTitle();
}
function hideMenu(){
 const b=$('#burger');
 if(b?.getAttribute('aria-expanded')==='true'){
   b.setAttribute('aria-expanded','false');b.innerHTML=icon('menu',24);$('#navs').classList.remove('open');
 }
}
info.addEventListener('cancel',e=>{e.preventDefault();closeDetail()});
document.addEventListener('keydown',e=>{if(e.key==='Escape')hideMenu()});
document.addEventListener('click',e=>{
 if(e.target===info){
  const r=info.getBoundingClientRect();
  if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)closeDetail();
  return;
 }
 const el=e.target.closest('button,a');
 if(el?.id==='burger'){
  if(el.getAttribute('aria-expanded')==='true')hideMenu();
  else{el.setAttribute('aria-expanded','true');el.innerHTML=icon('close',24);$('#navs').classList.add('open')}
  return;
 }
 hideMenu();
 if(!el)return;
 const d=el.dataset,s=searches[page];
 if(d.lang){
  if(language===d.lang)return;
  language=d.lang;put('lang',language);
  const url=new URL(location.href);
  if(url.searchParams.has('lang')){url.searchParams.set('lang',language);history.replaceState(history.state,'',url)}
  const y=window.scrollY;
  const opened=$$('details[open]').map(a=>$$('details').indexOf(a));
  moveToast();renderPage();
  if(active)detail(meds.find(m=>m.id===active));
  opened.forEach(i=>{if($$('details')[i])$$('details')[i].open=true});
  window.scrollTo(0,y);updateTitle();
  $((active?'#info':'#navigation')+' [data-lang="'+language+'"]').focus({preventScroll:true});return;
 }
 if(d.save){toggleSave(d.save);return}
 if(el.id==='dismiss'){closeDetail();return}
 if(d.cat){s.cat=d.cat;results();el.scrollIntoView({block:'nearest',inline:'nearest',behavior:soft()});return}
 if(d.term){s.q=d.term;s.cat='all';$('#q').value=d.term;results();showResults();return}
 if(el.id==='reset'){resetSearch(page);$('#q').focus();return}
 if(d.field!==undefined||el.id==='nextfield'){
  selectedLabel=d.field!==undefined?Number(d.field):(selectedLabel+1)%labelParts.length;
  explainLabel();
  if($('#fieldinfo').getBoundingClientRect().bottom>innerHeight)$('#fieldinfo').scrollIntoView({block:'center',behavior:soft()});
  return;
 }
 const href=el.getAttribute('href')||'';
 if(el.tagName==='A'&&!(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)){
  if(href.startsWith('#medicine/')){
    e.preventDefault();el.focus({preventScroll:true});
    history.pushState({medOverlay:true},'',href);route();
  }else if(href==='#library'||href==='#saved'){
    resetSearch(href.slice(1));window.scrollTo(0,0);
  }else if(href==='#'+page)window.scrollTo({top:0,behavior:soft()});
 }
});
for(const max of [540,730])matchMedia('(max-width:'+max+'px)').addEventListener('change',()=>{
 if(!searches[page])return;
 const focused=$('#q')===document.activeElement;
 catalog();if(focused)$('#q').focus({preventScroll:true});
});
window.addEventListener('hashchange',route);
route();
