'use strict';
const key=document.body.dataset.doc;
const docs={
 'use-case':['Developer','Use Case Diagram','','',useCase],
 wireframe:['Designer','UI Wireframes','จากช่องค้นหาถึงข้อควรระวัง~From search to precautions','ภาพร่างหน้าจอแสดงตำแหน่งข้อมูลและการใช้งานบนคอมพิวเตอร์กับมือถือ ลองใช้ปุ่มและช่องค้นหาจริงได้จากลิงก์ใต้ภาพ~These low-fidelity layouts show how desktop and mobile readers reach essential information. Links below the sketches open the working screens.',wireframe],
 'design-system':['Designer','Design System','ภาษาและรูปแบบที่ใช้ใน YaNote~The visual language of YaNote','ระบบสี ตัวอักษร และส่วนประกอบสำหรับอ่านข้อมูลยาสองภาษา ใช้คำบอกสถานะควบคู่กับสีและไอคอน~Colours, typography and components for bilingual medicine information. Words and icons communicate state alongside colour.',system],
 impact:['Business','Business & Social Impact Analysis','การค้นหายาสองภาษา ความเข้าใจฉลาก และต้นทุนดูแลข้อมูล~Bilingual lookup, label comprehension and maintenance costs','YaNote เปิดให้อ่านข้อมูลยาได้ฟรี รายงานนี้แยกผลทดสอบระบบออกจากเป้าหมายการทดลองกับผู้อ่านและประมาณการค่าใช้จ่ายของทีม~YaNote offers free access to medicine information. This report separates software test results from proposed reader outcomes and estimated maintenance costs.',impact]
};
const $=s=>document.querySelector(s);
let lang='th';
try{if(localStorage.getItem('yanote-lang')==='en')lang='en'}catch{}
const t=s=>lang==='en'?s.split('~')[1]||s.split('~')[0]:s.split('~')[0];
const logo=()=>`<a href="../index.html" class="logo"><img src="../art/mark.svg" alt="" width="40" height="40"><span>Ya<b>Note</b></span></a>`;
const heading=(s,desc='')=>`<div class="sec-title"><h2>${t(s)}</h2>${desc?`<p>${t(desc)}</p>`:''}</div>`;
function table(head,rows){
 return `<div class="table-clip"><table><thead><tr>${head.map(i=>`<th scope="col">${t(i)}</th>`).join('')}</tr></thead><tbody>${rows.map(row=>`<tr>${row.map((cell,i)=>i?`<td data-name="${t(head[i])}">${t(cell)}</td>`:`<th scope="row">${t(cell)}</th>`).join('')}</tr>`).join('')}</tbody></table></div>`;
}
function draw(){
 const [role,title,subject,description,contents]=docs[key];
 const more=key==='wireframe'?roleWireframes():key==='design-system'?roleDesign():key==='impact'?roleImpact():'';
 document.documentElement.lang=lang;
 $('.doc-header').innerHTML=`<div>${logo()}<div class="doc-nav">${Object.entries(docs).map(([k,d])=>`<a href="../${k}/index.html" ${k===key?'aria-current="page"':''}>${k==='impact'?'Impact analysis':d[1]}</a>`).join('')}</div>
 <div class="langs" role="group" aria-label="ภาษา / Language"><button aria-label="ภาษาไทย" data-language="th" aria-pressed="${lang==='th'}">TH</button><button aria-label="English" data-language="en" aria-pressed="${lang==='en'}">EN</button></div></div>`;
 $('.doc').innerHTML=`<section class="doc-title"><div class="doc-actions"><button class="copy">${t('คัดลอกลิงก์~Copy link')}</button><button class="print">${t('พิมพ์ / PDF~Print / PDF')}</button></div>
 <span class="topic">YaNote <b>·</b> ${role}</span><h1>${title}</h1>
 ${subject?`<h2>${t(subject)}</h2><p>${t(description)}</p>`:''}</section>${contents()}${more}`;
 $('.doc-footer').innerHTML=`<div><strong>YaNote · ${role}</strong><a class="role-link outline" href="../documentation/index.html">${t('เอกสารโปรเจกต์~Project Documentation')}</a><a class="primary" href="../index.html">${t('เปิดเว็บไซต์~Open website')}</a></div>`;
 document.querySelectorAll('[data-language]').forEach(b=>b.onclick=()=>{
 lang=b.dataset.language;try{localStorage.setItem('yanote-lang',lang)}catch{} draw();
 });
 if(key==='impact')setupImpact();
 if(key==='design-system')setupDemo();
 if(key==='wireframe')setupFrame();
 $('.print').onclick=()=>window.print();
 $('.copy').onclick=async()=>{
   const b=$('.copy');
   try{await navigator.clipboard.writeText(location.href);b.textContent=t('คัดลอกแล้ว~Link copied');setTimeout(()=>b.textContent=t('คัดลอกลิงก์~Copy link'),2100)}
   catch{const input=document.createElement('input');input.value=location.href;input.readOnly=true;input.setAttribute('aria-label','URL');b.replaceWith(input);input.select()}
 };
}
function stateBadge(s){return `<span class="rstate ${s[0]}" style="--state-fg:${s[2]};--state-bg:${s[3]}">${t(s[1])}</span>`}
function prototypeLink(role,label='เปิดต้นแบบ~Open prototype'){return `<a class="outline role-link" href="../prototype/index.html#${role}">${t(label)} →</a>`}
function useCase(){
 const panels=ROLE_MODEL.map((role,i)=>{
   const w=390,h=role.items.length*59+105, ax=36, left=92, cx=237, r=142, y0=90;
   const actorY=y0+Math.floor((role.items.length-1)/2)*59;
   return `<figure class="role-uml"><svg role="img" aria-label="${t(role.label)} · ${role.items.map(x=>t(x[0])).join(', ')}" viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg">
   <rect x="${left}" y="10" width="292" height="${h-20}" rx="11" fill="white" stroke="#536e7d" stroke-width="1.4"/>
   <text x="${cx}" y="36" font-size="17" font-weight="700" fill="#00685f">YaNote</text>
   <g fill="none" stroke="#17394b" stroke-width="2.7" stroke-linecap="round" transform="translate(${ax} ${actorY})"><circle cy="-24" r="12"/><path d="M0 -12V29M-17 0H17M0 29L-14 49M0 29L14 49"/></g>
   <text x="${ax}" y="${actorY+69}" font-size="12" font-weight="700">${i===0?t('ผู้ใช้~User'):i===1?t('เภสัชกร~Pharmacist'):'Admin'}</text>
   ${role.items.map(([label,live],j)=>{
      const y=y0+j*59;
      const words=t(label);let lines=[words];
      if(lang==='en'&&words.length>29){const arr=words.split(' ');let a='',b='';for(const word of arr){if(!b&&(a+' '+word).trim().length<=25)a=(a+' '+word).trim();else b=(b+' '+word).trim()}lines=[a,b]}
      return `<line x1="53" y1="${actorY}" x2="${cx-r}" y2="${y}" stroke="#718797" stroke-width="1.3"/><ellipse cx="${cx}" cy="${y}" rx="${r}" ry="24" fill="${live?'#e5f7f3':'#f4f8fa'}" stroke="${live?'#007f73':'#617585'}" stroke-width="1.4" ${live?'':'stroke-dasharray="5 3"'}/><text x="${cx}" y="${y+(lines.length===2?-3:5)}" font-size="${lang==='en'?13.6:15}">${lines.map((line,k)=>`<tspan x="${cx}" dy="${k?16:0}">${line}</tspan>`).join('')}</text>`;
   }).join('')}</svg><figcaption><b>${t(role.label)}</b><span>${t(role.purpose)}</span></figcaption></figure>`;
 });
 return `<div class="role-intro"><h2>${t('ใครทำอะไรได้บ้าง?~Who can do what?')}</h2><p>${t('ขอบเขตระบบที่เสนอสำหรับ YaNote ทั้งสามบทบาท เภสัชกรและแอดมินใช้ฟังก์ชันสาธารณะของผู้ใช้ทั่วไปได้เช่นกัน~Proposed YaNote scope for all three roles. Pharmacists and admins can also use every public user function.')}</p>
 <div class="role-legend"><span><i></i>${t('มีในเว็บปัจจุบัน~Implemented')}</span><span><i class="planned"></i>${t('เสนอ / ต้นแบบ~Proposed / prototype')}</span></div></div>
 <div class="role-uml-grid">${panels.join('')}</div>
 ${heading('สิทธิ์การใช้งาน~Role permissions')}
 ${table(['ฟังก์ชัน~Use case','General User','Pharmacist','Admin'],[...ROLE_MODEL[0].items.map(([n,live])=>[live?n:n.split('~').map(v=>v+' *').join('~'),'✓','✓','✓']),['เข้าสู่ระบบเจ้าหน้าที่ *~Sign in as staff *','—','✓ *','✓ *'],...ROLE_MODEL[1].items.slice(1).map(([n])=>[n.split('~').map(v=>v+' *').join('~'),'—','✓ *','—']),...ROLE_MODEL[2].items.slice(1).map(([n])=>[n.split('~').map(v=>v+' *').join('~'),'—','—','✓ *'])])}
 <p class="role-footnote">* ${t('เสนอสำหรับระบบในอนาคต ยังไม่มีการยืนยันตัวตน การรับรอง หรือการเผยแพร่จริง~Proposed scope. Real authentication, verification and publication are not implemented.')}</p>`;
}
function roleWireframes(){
 const wire=(role,title,rows,action)=>`<figure class="staff-wire"><div class="staff-browser"><b>YaNote</b><span>TH / EN</span></div><div class="staff-frame"><aside><b>${role}</b><span>${t('ภาพรวม~Dashboard')}</span><span>${t('รายการงาน~Work queue')}</span><span>${t('ประวัติ~History')}</span></aside><div class="staff-main"><h3>${t(title)}</h3>${rows.map(([label,detail])=>`<div class="staff-wire-row"><b>${t(label)}</b><span>${t(detail)}</span></div>`).join('')}<div class="wf-box wf-dark">${t(action)}</div></div></div><figcaption><h3>${t(title)}</h3>${prototypeLink(role==='Pharmacist'?'pharmacist':role==='Admin'?'admin':'user')}</figcaption></figure>`;
 return `${heading('หน้าจอที่เสนอเพิ่มสำหรับ 3 Roles~Proposed screens for all three roles','Wireframes เพิ่มเติม • การเข้าสู่ระบบและการจัดการงานจริงยังไม่ได้พัฒนา~Additional wireframes. Staff sign-in and live workflow are not implemented.')}
 <div class="staff-wire-grid">
 ${wire('General User','แจ้งปัญหาข้อมูลยา~Report incorrect information',[['เลือกรายการยา~Select medicine',' Paracetamol'],['เลือกประเภทปัญหา~Issue category','แหล่งอ้างอิง / คำแปล / เนื้อหา~Source / translation / content'],['ติดตามสถานะตัวอย่าง~Sample status','รอตรวจสอบ~Pending review']],'ส่งรายงานตัวอย่าง~Submit sample report')}
 ${wire('Pharmacist','เข้าสู่ระบบเจ้าหน้าที่~Staff sign-in',[['บัญชีเจ้าหน้าที่~Staff account','ช่องกรอกอีเมล~Email field'],['รหัสผ่าน~Password','••••••••'],['ตรวจสอบสิทธิ์~Verify role','เฉพาะบัญชีที่ได้รับอนุญาต~Authorized staff only']],'เข้าสู่ระบบ (แบบร่าง)~Sign in (wireframe)')}
 ${wire('Pharmacist','คิวตรวจสอบเนื้อหา~Review dashboard',[['รายการรอตรวจ~Pending entries','Paracetamol · TH / EN'],['เทียบเนื้อหากับแหล่งอ้างอิง~Compare against references','ฉบับร่าง + ต้นฉบับ + ประวัติการแก้ไข~Draft + sources + revision history'],['ผลการตรวจ~Review decision','ขอแก้ไข / ผ่านการตรวจ~Request changes / verify']],'บันทึกผลตัวอย่าง~Save sample decision')}
 ${wire('Admin','จัดการและเผยแพร่~Content dashboard',[['จัดการรายการยา~Medicine records','เพิ่ม / แก้ไข / ส่งตรวจ~Add / edit / submit'],['จัดการแหล่งอ้างอิง~Source records','ชื่อแหล่งและลิงก์~Source title and URL'],['เผยแพร่หลังตรวจ~Publish after review','ปุ่มปิดใช้งานจนกว่าจะผ่านการตรวจ~Disabled until verified']],'เผยแพร่ (ตัวอย่าง)~Publish (sample)')}
 ${wire('Admin','จัดการบัญชีและรายงาน~Users & reports',[['บัญชีเจ้าหน้าที่~Staff accounts','กำหนด Role และสถานะบัญชี~Assign role and account status'],['รายงานจากผู้ใช้~User reports','รอตรวจ / ส่งต่อ / ปิดเรื่อง~Open / assigned / resolved'],['บันทึกการดำเนินการ~Audit trail','ผู้ทำรายการ / เวลา / การเปลี่ยนแปลง~Actor / time / change']],'บันทึกการจัดการตัวอย่าง~Save sample action')}
 </div><div class="callout">${t('เมื่อแก้ไขเนื้อหาหลังผ่านการตรวจ ต้องส่งให้เภสัชกรตรวจฉบับใหม่ก่อนเผยแพร่ ข้อมูลยาจริงบนเว็บเดิมจะไม่ถูกเปลี่ยนจากต้นแบบ~Edits after verification must return to review before publication. The prototype leaves the current public medicine data unchanged.')}</div>`;
}
function roleDesign(){
 return `${heading('องค์ประกอบสำหรับแต่ละบทบาท (Proposed)~Role-specific components (Proposed)','ใช้สีและฟอนต์ชุดเดิม เพิ่มป้ายสถานะที่อ่านออกแม้ไม่เห็นสี~Keep the existing palette and typography. Status labels remain understandable without colour.')}
 <div class="spec-grid role-specs"><div><h3>${t('บทบาทและสิทธิ์~Role chips')}</h3><div class="role-chip-list">${ROLE_MODEL.map(r=>`<span class="role-chip ${r.id}">${t(r.label)}</span>`).join('')}</div><p>${t('ป้าย Role ใช้ระบุบทบาทที่กำลังใช้งาน การควบคุมสิทธิ์จริงต้องตรวจฝั่งเซิร์ฟเวอร์~Role chips identify the current workspace. Production authorization must be enforced on the server.')}</p></div>
 <div><h3>${t('สถานะบทความ~Editorial status')}</h3><div class="role-chip-list">${STATUS_MODEL.map(stateBadge).join('')}</div><p>${t('แสดงชื่อสถานะพร้อมสี ฉบับที่แก้ไขหลังตรวจจะกลับเป็น Draft~Combine text and colour. Editing a verified revision returns it to Draft.')}</p></div>
 <div><h3>${t('การดำเนินการตรวจ~Review actions')}</h3><div class="role-chip-list"><span class="outline">${t('ขอแก้ไข~Request changes')}</span><span class="primary">${t('รับรองฉบับนี้~Verify revision')}</span></div><p>${t('ให้เภสัชกรตรวจข้อความกับแหล่งอ้างอิงครบทั้งสองภาษาก่อนรับรอง~Pharmacists compare both language versions against sources before verification.')}</p></div>
 <div><h3>${t('ปุ่มเผยแพร่~Publish control')}</h3><div class="role-chip-list"><button class="primary" disabled>${t('เผยแพร่~Publish')}</button>${stateBadge(STATUS_MODEL[1])}</div><div class="role-chip-list"><span class="primary">${t('เผยแพร่~Publish')}</span>${stateBadge(STATUS_MODEL[3])}</div><p>${t('เปิดให้กดเมื่อฉบับปัจจุบันผ่านการตรวจแล้วเท่านั้น สถานะบนต้นแบบไม่มีผลต่อเว็บจริง~Enable only for the verified current revision. Prototype statuses do not affect the live site.')}</p></div>
 </div>${prototypeLink('pharmacist','ลองสลับบทบาทในต้นแบบ~Try the role prototype')}`;
}
function roleImpact(){
 return `<section class="report-section"><div class="report-heading"><span class="evidence proposed">${t('เป้าหมายสำหรับ 3 Roles · ยังไม่ได้วัด~Three-role targets · Not measured')}</span><h2>${t('การกำกับคุณภาพข้อมูลยา~Content governance impact')}</h2><p>${t('กำหนด KPI ที่วัดได้จากระบบจริงในอนาคต ใช้ยา 12 รายการ × 2 ภาษาเป็นขอบเขตเริ่มต้น~Define measurable KPIs for a future production system. Initial scope is 12 medicines × 2 languages.')}</p></div>
 ${table(['ผลกระทบ / ผู้รับผิดชอบ~Outcome / owner','วิธีวัด~Measurement','เป้าหมาย~Target'],[
 ['คุณภาพข้อมูล / Pharmacist~Content quality / Pharmacist','จำนวนฉบับภาษาที่เภสัชกรตรวจและลงนาม ÷ 24 × 100~Language versions reviewed and signed off ÷ 24 × 100','24/24 (100%) ก่อนเผยแพร่~24/24 (100%) before release'],
 ['ควบคุมการเผยแพร่ / Admin~Publication control / Admin','ฉบับที่ไม่ได้รับอนุมัติแต่เผยแพร่ได้ ÷ จำนวนครั้งที่ทดสอบ~Unapproved versions released ÷ attempted releases','0/24 (0%) ในชุดทดสอบ 24 กรณี~0/24 (0%) in 24 test attempts'],
 ['ตอบสนองรายงาน / Admin~Report response / Admin','รายงานที่คัดแยกภายใน 48 ชั่วโมง ÷ รายงานทั้งหมด × 100~Reports triaged within 48 hours ÷ all reports × 100','≥18/20 (90%) ในรอบนำร่อง~≥18/20 (90%) in a pilot'],
 ['ตรวจคำกล่าวอ้าง / Pharmacist~Claim review / Pharmacist','คำกล่าวเกินหลักฐานที่ยังค้างก่อนเผยแพร่~Unresolved unsupported claims at release','0 จุดค้างใน 24 ฉบับ~0 unresolved across 24 versions'],
 ['ตรวจสิทธิ์ / Admin~Access control / Admin','การเรียกคำสั่งโดย Role ที่ไม่มีสิทธิ์ซึ่งถูกปฏิเสธ ÷ จำนวนกรณีทดสอบ~Denied unauthorized operations ÷ test attempts','12/12 (100%) ในชุดทดสอบสิทธิ์~12/12 (100%) in access tests']
 ])}
 <div class="study-grid"><div><h3>${t('ต้นทุนตรวจทานเพิ่ม (จำลอง)~Additional review cost (scenario)')}</h3><p>${t('สมมติ 15 นาทีต่อฉบับ × 24 ฉบับ = 360 นาที (6 ชั่วโมง) และอัตรา 600 บาท/ชั่วโมง = 3,600 บาทต่อรอบตรวจครบทั้งคลัง ยังไม่รวมการแก้ไขและตรวจซ้ำ~Assume 15 minutes per language version × 24 = 360 minutes (6 hours), valued at ฿600/hour = ฿3,600 per full-library review. Excludes corrections and repeat review.')}</p></div><div><h3>${t('วิธีเก็บหลักฐาน~Evidence collection')}</h3><p>${t('บันทึกหมายเลขฉบับ ผู้ตรวจ เวลาและผลการตัดสินใจ รวมถึงเวลารับและคัดแยกรายงาน ทดสอบการปฏิเสธคำสั่งข้ามสิทธิ์บนเซิร์ฟเวอร์ก่อนเปิดใช้จริง ไม่เก็บข้อมูลสุขภาพส่วนบุคคลในต้นแบบ~Log revisions, reviewers, timestamps, decisions and report triage times. Test server-side denial of cross-role actions before launch. The prototype collects no personal health data.')}</p></div></div>
 <p class="method-note">${t('ตัวเลขทั้งหมดในส่วนนี้เป็นเป้าหมายและสมมติฐานสำหรับการพัฒนารอบถัดไป ยังไม่มีการตรวจทานโดยเภสัชกรหรือผลลัพธ์ทางคลินิกจริง~All figures in this section are targets or assumptions for the next development phase. No pharmacist review or clinical outcomes have been measured.')}</p></section>`;
}

let frameSizer;
function setupFrame(){
 const host=$('.wf-large'), control=$('.wf-scale');
 let large=false;
 frameSizer?.disconnect();
 function size(){
   const width=host.clientWidth-parseFloat(getComputedStyle(host).paddingLeft)*2;
   host.style.setProperty('--fit',String(Math.max(.2,Math.min(1,(width-2)/795))));
   control.hidden=width>=795;
   control.setAttribute('aria-pressed',large);
   control.textContent=large?t('ย่อให้พอดีหน้าจอ~Fit to screen'):t('ขยายภาพร่างคอมพิวเตอร์~Enlarge desktop layout');
 }
 control.onclick=()=>{large=!large;host.classList.toggle('fullsize',large);size();host.scrollLeft=0};
 frameSizer=new ResizeObserver(size);
 frameSizer.observe(host);
 size();
}
function wireframe(){
 const pill=(s,active=false)=>`<span class="wf-box ${active?'wf-dark':''}">${t(s)}</span>`;
 const line=(n=94)=>`<i class="wf-line" style="width:${n}%"></i>`;
 const bar=`<div class="wf-bar"><b>YaNote</b><span>TH / EN</span><i></i></div>`;
 const result=(drug,sub)=>`<div class="wf-result"><span class="placeholder"></span><div><b>${t(drug)}</b><small>${t(sub)}</small>${line(83)}</div><span class="wf-bookmark"></span></div>`;
 const para=result('พาราเซตามอล~Paracetamol','Paracetamol~พาราเซตามอล');
 const search=`<div class="wf-search"><span>${t('ชื่อยาไทย / อังกฤษ~Medicine name')}</span>${pill('ค้นหา~Search',true)}</div>`;
 const pick=`<div class="wf-pick">${pill('ทั้งหมด~All',true)}${pill('ปวดและไข้~Pain & fever') }${pill('ภูมิแพ้~Allergy')}</div>`;
 const phone=(title,ref,body,explain,action='เปิดหน้าจอจริง~Open live screen')=>`<figure class="sketch"><div class="phone">${bar}${body}</div><figcaption><h3>${t(title)}</h3><p>${t(explain)}</p><a href="../index.html${ref}">${t(action)}</a></figcaption></figure>`;
 return `<button type="button" aria-controls="desktop-model" class="wf-scale" hidden></button><div class="wf-large" id="desktop-model"><div class="wf-desktop">
 <div class="wf-bar"><b>YaNote</b><span>${t('คลังยา　 คู่มืออ่านฉลากยา　 แหล่งอ้างอิง~Medicines　 Label guide　 Sources')}</span><span>${t('ยาที่บันทึก~Saved')}　 TH / EN</span></div>
 <div class="wf-hero"><div><strong>${t('รู้เรื่องยา เข้าใจง่าย~Medicines, made simple')}</strong>${line(75)}${search}</div><div class="placeholder"></div></div>
 <div class="wf-split"><b>${t('รายการยา~Medicine list')}</b>${pill('เรียงลำดับ~Sort by')}</div>
 <div class="wf-pick desktop-filters">${['ทั้งหมด~All','ปวดและไข้~Pain & fever','ภูมิแพ้~Allergy','ทางเดินอาหาร~Digestion','ผิวหนัง~Skin','ดวงตา~Eyes','สมุนไพร~Herbal'].map((v,i)=>pill(v,i===0)).join('')}</div>
 <div class="wf-grid">${para}${result('เซทิริซีน~Cetirizine','Cetirizine~เซทิริซีน') }${result('ผงเกลือแร่ ORS~Oral rehydration salts','Oral rehydration salts~ผงเกลือแร่ ORS')}</div>
 </div></div>
 <p class="wfcaption">${t('หน้าคลังยาบนคอมพิวเตอร์แสดงบัตรยา 3 คอลัมน์ ช่องค้นหาอยู่เหนือหมวดหมู่และตัวเลือกการเรียง~The desktop library places search above categories, sorting and a three-column grid of medicine cards.')}</p>
 ${heading('หน้าจอมือถือ~Mobile screens','กรอบกากบาทแทนภาพประกอบ เส้นสีเทาแทนเนื้อหา ส่วนที่มีพื้นทึบแสดงปุ่มหลักหรือสถานะที่เลือก~Crossed boxes stand for artwork. Grey lines represent text. A solid fill marks a primary action or a selected state.')}
 <div class="sketches">
 ${phone('ค้นหาและเลือกยา~Find a medicine','',`<div class="wf-phone-hero"><div><b>${t('รู้เรื่องยา~Medicines,')}<br>${t('เข้าใจง่าย~made simple')}</b><span class="placeholder"></span></div>${search}</div>${pick}${para}${result('เซทิริซีน~Cetirizine','Cetirizine~เซทิริซีน')}`,'แตะบัตรเพื่ออ่านรายละเอียด หรือแตะบุ๊กมาร์กเพื่อบันทึกโดยไม่เปิดบัตร~Open a card to read it, or use its bookmark to save it directly.')}
 ${phone('ผลการค้นหา~Search results','#search/acetaminophen',`<div class="wf-phone-hero"><b>${t('ค้นหาชื่อยา~Find a medicine')}</b><div class="wf-search"><span>acetaminophen</span><span>×</span>${pill('ค้นหา~Search',true)}</div></div>
 <div class="wf-split wf-section"><b>${t('ผลการค้นหา (1)~Results (1)')}</b>${pill('เรียงลำดับ~Sort by')}</div>${pick}
 ${para}
 <div class="wf-section wf-block"><b>${t('ข้อมูลเพื่อการศึกษา~Educational information')}</b>${line(97)}${line(69)}</div>`,'เมื่อพิมพ์ acetaminophen จะแสดงบัตรพาราเซตามอลเพียงใบเดียว กด × เพื่อล้างคำค้น~Searching for acetaminophen returns one paracetamol card. Select × to clear the query.','ดูผลการค้นหาจริง~View the live result')}
 ${phone('อ่านรายละเอียด~Review an entry','#medicine/paracetamol',`<div class="wf-sheet"><div class="wf-split"><b>${t('ปวดและไข้~Pain & fever')}</b><span>TH / EN　×</span></div>${para}<b>${t('ตัวยาและการใช้~Ingredient and use')}</b>${line(100)}${line(66)}<b>${t('คาดหวังผลได้แค่ไหน~What to expect')}</b>${line(93)}<b>${t('วิธีรับประทาน~Directions')}</b>${line(90)}<div class="wf-warning">${t('ข้อควรระวัง~Precautions') }${line(76)}</div><b>${t('แหล่งอ้างอิง~Sources')}</b></div>`,'เลื่อนอ่านได้โดยปุ่มภาษาและปุ่มปิดอยู่ด้านบน ปิดแล้วกลับไปยังผลการค้นหาเดิม~Language and close controls stay visible as the sheet scrolls. Closing returns to the same results.')}
 ${phone('ยาที่บันทึกไว้~Saved medicines','#saved',`<div class="wf-phone-hero"><b>${t('ยาที่บันทึกไว้~Saved medicines')}</b>${line(83)}<div class="wf-search"><span>${t('ค้นหาที่บันทึกไว้~Search saved')}</span>${pill('ค้นหา~Search',true)}</div></div>
 <div class="wf-split wf-section"><b>${t('รายการยา (1)~Medicine list (1)')}</b>${pill('เรียงลำดับ~Sort by')}</div>${pick}
 <div class="wf-kept">${para}</div><div class="wf-toast">${t('บันทึกยาแล้ว~Medicine saved')}</div>`,'ตัวอย่างเมื่อบันทึกไว้ 1 รายการ แตะไอคอนทึบเพื่อนำออก รายการจริงขึ้นกับเบราว์เซอร์ที่ใช้~Example with one saved entry. Tap the filled bookmark to remove it. The live list depends on this browser.')}
 ${phone('ฝึกอ่านฉลาก~Explore the label','#guide',`<div class="wf-block"><b>${t('อ่านฉลากยาให้เข้าใจ~Read a medicine label')}</b>${line(78)}</div><div class="wf-label">${['ตัวยาสำคัญ~Active ingredient','ความแรง~Strength','วิธีใช้~Directions','คำเตือน~Warnings','วันหมดอายุ~Expiry date'].map((w,i)=>pill(w,i===1)).join('')}</div><b>${t('ความแรง~Strength')}</b>${line(97)}${line(94)}${line(64)}${pill('ดูหัวข้อถัดไป~Next field',true)}`,'เลือกจุดบนฉลากจำลองเพื่ออ่านคำอธิบายทีละส่วน หรือกดดูหัวข้อถัดไป~Select a label field for an explanation, then step through the others.')}
 ${phone('ตรวจแหล่งอ้างอิง~Check the sources','#sources',`<div class="wf-block"><b>${t('แหล่งอ้างอิง~Sources')}</b>${line(92)}</div>
 <div class="wf-section"><b>${t('ที่มาของข้อมูล~How we use sources')}</b>${line(98)}${line(79)}</div>
 <div class="wf-section"><b>${t('เอกสารตามชื่อยา~Documents by medicine')}</b></div>
 <div class="wf-refs"><div class="wf-split"><b>${t('พาราเซตามอล~Paracetamol')}</b><span>−</span></div>
 <span>${t('อย. ไทย~Thai FDA')} · TH ↗</span><span>NHS · EN ↗</span><span>U.S. FDA · EN ↗</span>
 <b>${t('เปิดข้อมูลยา~View entry')} →</b></div>
 <div class="wf-split wf-fold"><b>${t('เซทิริซีน~Cetirizine')}</b><span>+</span></div>`,'ขยายชื่อยา เลือกต้นฉบับตามภาษาที่กำกับ หรือไปยังหน้าข้อมูลยาของรายการนั้น~Expand a medicine, follow the source in the indicated language, or open the matching entry.')}
 </div>
 ${heading('สถานะที่ต้องรองรับ~Additional states')}
 ${table(['หน้าจอ~Screen','สิ่งที่แสดง~What appears','ทางเลือกของผู้ใช้~User action'],[
 ['ไม่พบยา~No matches','แจ้งว่าคลังข้อมูลมีขอบเขตจำกัด~Explain the limited library coverage.','ล้างคำค้นและตัวกรอง~Clear search and filters.'],
 ['รายการที่บันทึกว่าง~No bookmarks','แสดงไอคอนและวิธีบันทึก~Show the bookmark icon and brief instructions.','กลับไปที่คลังยา~Return to the library.'],
 ['แหล่งข้อมูล~Sources','ชื่อยาและรายการอ้างอิงแบบพับได้~Expandable references grouped by medicine.','เปิดต้นฉบับหรือกลับมาดูข้อมูลยา~Open a source or revisit the entry.']
 ])}`;
}
function contrast(a,b){
 const luminance=hex=>{
    const [red,green,blue]=hex.slice(1).match(/../g).map(x=>parseInt(x,16)/255).map(x=>x<=.04045?x/12.92:((x+.055)/1.055)**2.4);
    return .2126*red+.7152*green+.0722*blue;
 };
 const [lo,hi]=[luminance(a),luminance(b)].sort((x,y)=>x-y);
 return ((hi+.05)/(lo+.05)).toFixed(2);
}
function system(){
 const palette=[['#152F43','ข้อความหลัก~Primary text'],['#007F73','ปุ่มหลัก~Primary action'],['#E5F7F3','พื้นหลังเน้น~Selected surface'],['#FFF6E9','พื้นคำเตือน~Precaution panel'],['#924808','หัวข้อคำเตือน~Caution text'],['#A3312D','ภาวะฉุกเฉิน~Emergency']];
 return `<div class="swatches">${palette.map(([color,label])=>`<div><i style="background:${color}"></i><b>${color}</b><span>${t(label)}</span></div>`).join('')}</div>
 ${heading('ตัวอักษร~Typography','ใช้ Noto Sans Thai สำหรับภาษาไทย และ DM Sans สำหรับอักษรละตินกับตัวเลข~Noto Sans Thai for Thai text and DM Sans for Latin text and numerals.')}
 <div class="type-spec"><div><b>Display · 700</b><h3>รู้เรื่องยา <i>เข้าใจง่าย</i></h3></div><div><b>Heading · 700</b><strong>วิธีใช้ยา / Directions</strong></div><div><b>Body · 400</b><p>${t('ตรวจชื่อตัวยาและความแรงบนฉลากก่อนใช้~Check the active ingredient and strength before use.')}</p></div><div><b>Label · 400</b><small>Paracetamol · 500 mg</small></div></div>
 ${heading('ส่วนประกอบบนหน้าจอ~Interface components','ตัวอย่างด้านล่างแสดงหน้าตาและสถานะของส่วนประกอบ~These specimens show the appearance and states of actual components.')}
 <div class="spec-grid">
 <div><h3>${t('ปุ่มและหมวดหมู่~Buttons and categories')}</h3>
 <div class="spec-sample"><span class="primary">${t('ค้นหา~Search')}</span><span class="chip selected">${t('ทั้งหมด~All')}</span><span class="chip">${t('ภูมิแพ้~Allergy')}</span></div>
 <p>${t('ปุ่มหลักมุมโค้ง 12 พิกเซล หมวดที่เลือกใช้พื้นสีเขียวเข้มและระบุสถานะด้วย aria-pressed~Primary buttons use a 12 px radius. A solid teal fill and aria-pressed convey filter selection.')}</p></div>
 <div><h3>${t('บัตรยา~Medicine card')}</h3><div class="spec-sample"><div class="art"><i style="background-position:0% 0%"></i></div><div><strong>${t('พาราเซตามอล~Paracetamol')}</strong><br>${t('Paracetamol~พาราเซตามอล')}<br>${t('บรรเทาปวดและลดไข้~Pain and fever relief')}</div>${bookmark(false)}</div>
 <p>${t('ชื่อภาษาที่เลือกมาก่อน อีกภาษาอยู่ถัดลงมา ไอคอนบันทึกอยู่แยกจากพื้นที่เปิดบัตร~Lead with the selected language, then show the alternate name. The save control is separate from the card link.')}</p></div>
 <div class="spec-demo"><h3>${t('ช่องค้นหา~Search field')}</h3>
 <div class="field-demo">
 <form class="searchbox" id="sample-search" role="search">
 <svg width="21" height="21" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/></svg>
 <input id="sample-input" type="search" maxlength="90" autocomplete="off" aria-label="${t('ทดลองค้นหายา~Sample medicine search')}" placeholder="${t('ชื่อยาไทย / อังกฤษ~Medicine name')}">
 <button type="button" id="sample-clear" aria-label="${t('ล้างคำค้น~Clear search')}" hidden>×</button>
 <button type="submit" class="primary">${t('ค้นหา~Search')}</button></form>
 <div class="sample-echo" role="status" id="sample-count"></div></div>
 <p>${t('ลองพิมพ์ ORS หรือชื่อยาในคลัง ช่องที่กำลังใช้งานมีเส้นขอบสีเขียว ปุ่ม × ล้างข้อความและคืนโฟกัสให้ช่องค้นหา~Try ORS or another name in the library. A green ring shows focus. The × button clears the text and returns focus to the field.')}</p></div>
 <div class="spec-demo"><h3>${t('การบันทึก~Bookmarks')}</h3>
 <div class="bookmark-samples"><span>${bookmark(false)}${t('ยังไม่บันทึก~Unsaved')}</span><span>${bookmark(true)}${t('บันทึกแล้ว~Saved')}</span></div>
 <div class="bookmark-demo"><button class="savebtn" id="demo-bookmark" type="button" aria-pressed="false" aria-label="${t('ทดลองบันทึก~Try saving')}">${bookmark(false)}</button>
 <span id="sample-feedback" role="status">${t('แตะไอคอนเพื่อทดลอง~Tap the icon to try it')}</span></div>
 <p>${t('ปุ่ม 40 × 40 พิกเซลเปลี่ยนทั้งรูปทรงและข้อความ ใช้ aria-pressed ระบุสถานะ การทดลองในหน้านี้ไม่มีผลกับรายการที่บันทึกจริง~The 40 × 40 px control changes its icon and feedback text. Its aria-pressed state follows the selection. This example leaves real bookmarks untouched.')}</p></div>
 <div><h3>${t('คำเตือน~Precautions')}</h3><div class="example-warn"><strong>${t('ข้อควรระวัง~Precautions')}</strong><p>${t('ตรวจชื่อสารสำคัญเพื่อหลีกเลี่ยงการใช้ยาซ้ำ~Compare active ingredients to avoid duplicate doses.')}</p></div><p>${t('ให้คำเตือนอ่านได้ทันที แยกอาการฉุกเฉินด้วยหัวข้อที่ระบุสิ่งที่ต้องทำ~Keep warnings visible. Give urgent actions a separate, clearly worded heading.')}</p></div>
 <div><h3>${t('ภาษาและการเข้าถึง~Language and access')}</h3><div class="spec-sample"><span class="fake-lang"><b>TH</b> EN</span><span class="fake-lang">TH <b>EN</b></span></div><p>${t('เมื่อเปลี่ยนภาษาให้คงรายการยา คำค้น และหมวดที่เลือกไว้ ใช้เส้นขอบแสดงจุดโฟกัส และใช้ Esc ปิดรายละเอียด~Retain the entry, query and category when switching languages. Show keyboard focus and allow Escape to close details.')}</p></div>
 </div>
 ${heading('ขนาดและการจัดวาง~Layout rules')}
 ${table(['ช่วงความกว้าง~Viewport','บัตรต่อแถว~Cards per row','การจัดเนื้อหา~Layout'],[
 ['961 px +','3','ความกว้างเนื้อหาสูงสุด 1,200 พิกเซล~Content is capped at 1,200 px.'],
 ['631–960 px','2','แถบหมวดเลื่อนแนวนอนได้ ระยะห่างลดลง~Categories scroll horizontally with tighter spacing.'],
 ['≤ 630 px','1','ชื่อและภาพอยู่คนละด้าน รายละเอียดเปิดจากด้านล่าง~Title and artwork share the row. Medicine details open in a bottom sheet.']
 ])}
 <div class="scale-pairs">
 <div><h3>${t('ระยะห่างและมุมโค้ง~Spacing and corner radii')}</h3><div class="ruler">${[4,8,12,16,24,32].map(n=>`<span><i style="height:${n}px"></i>${n}</span>`).join('')}</div>
 <p>${t('หน่วยเป็นพิกเซล ใช้ระยะ 4–8 ระหว่างไอคอนกับข้อความ และ 16–24 ภายในบัตร มุมปุ่ม 12 ช่องค้นหา 18 และแถบหัวเรื่องบนจอใหญ่ 28~All values in px. Use 4–8 between icons and text and 16–24 within cards. Use a 12 px button radius, 18 px search radius and 28 px desktop hero radius.')}</p></div>
 <div><h3>${t('ความต่างสีและแป้นพิมพ์~Contrast and keyboard focus')}</h3><div class="contrast-ratios">${[['#152F43','#ffffff'],['#ffffff','#007F73'],['#924808','#FFF6E9']].map(([fg,bg])=>`<span style="background:${bg};color:${fg}">${contrast(fg,bg)}∶1</span>`).join('')}</div>
 <p>${t('ตามลำดับคือข้อความหลัก ปุ่มหลัก และหัวข้อคำเตือน ใช้ Tab เพื่อเลื่อนจุดโฟกัสไปตามหน้าจอ กด Enter เพื่อเปิดลิงก์ และกด Esc เพื่อปิดหน้ารายละเอียด~The ratios cover body text, primary buttons and caution titles, in order. Tab moves focus, Enter opens links and Escape closes a detail view.')}</p></div></div>
 <div class="callout">${t('หลักการเขียน ใช้ชื่อสามัญ ระบุสิ่งที่ยาอาจช่วยได้พร้อมข้อจำกัด งดคำรับรองผล การจัดอันดับ และการผลักดันแบรนด์~Writing rule — use generic names, explain expected effects and limitations together, and avoid guarantees, rankings and brand promotion.')}</div>`;
}
function bookmark(filled){
 return `<svg aria-hidden="true" viewBox="0 0 24 24" width="21" height="21" stroke="currentColor" stroke-width="2" stroke-linejoin="round" fill="${filled?'currentColor':'none'}"><path d="M5.5 5a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v16L12 16.9 5.5 21Z"/></svg>`;
}
const sampleState={q:'',marked:false};
function setupDemo(){
 const input=$('#sample-input'),toggle=$('#demo-bookmark'),echo=$('#sample-count');
 const flat=s=>s.normalize("NFKC").toLowerCase().replace(/[\s.\-\/()ฯ,]+/g,'');
 function reflect(){
   sampleState.q=input.value;
   const q=flat(sampleState.q.trim());
   $('#sample-clear').hidden=!sampleState.q;
   const rows=meds.filter(m=>[m.id,m.name,m.aka,m.form,m.line,categories[m.cat][0],...[0,1].map(i=>m.name.split('~')[i]+' '+m.form.split('~')[i])].some(s=>flat(s).includes(q)));
   echo.textContent=!q?t('ลองค้นจากยา 12 รายการ~Try searching all 12 entries'):!rows.length?t('ไม่พบรายการยาที่ตรงกัน ลองล้างคำค้น~No matches. Try clearing your search.'):t('จำนวนผลลัพธ์ ~Matches ')+rows.length;
   if(q&&rows.length&&rows.length<=3){
     for(const m of rows){
       const link=document.createElement('a'); link.href='../index.html#medicine/'+m.id;
       link.textContent=t(m.name); echo.append(link);
     }
   }
 }
 input.value=sampleState.q;
 input.oninput=reflect;
 $('#sample-clear').onclick=()=>{input.value='';reflect();input.focus()};
 $('#sample-search').onsubmit=e=>{e.preventDefault();reflect();echo.querySelector('a')?.focus()};
 function setBookmark(){
    toggle.setAttribute('aria-pressed',String(sampleState.marked));
    $('#sample-feedback').textContent=t(sampleState.marked?'บันทึกยาแล้ว~Medicine saved':'นำออกจากรายการแล้ว~Medicine removed');
 }
 toggle.onclick=()=>{sampleState.marked=!sampleState.marked;setBookmark()};
 if(sampleState.marked)setBookmark();
 reflect();
}
// Snapshot from the bilingual search audit, 25 December 2026.
// Each row was tested in both UI languages, with no filters active.
const auditTerms=[
 ['พาราเซตามอล','Paracetamol','acetaminophen'],
 ['เซทิริซีน','Cetirizine','ซิทิริซีน'],
 ['ผงเกลือแร่ ORS','Oral rehydration salts','โออาร์เอส'],
 ['ไอบูโพรเฟน','Ibuprofen','ไอบิวโพรเฟน'],
 ['โคลไตรมาโซล','Clotrimazole','โคลไทรมาโซล'],
 ['ขมิ้นชัน','Turmeric','Curcuma longa'],
 ['ลอราทาดีน','Loratadine','ลอแรทาดีน'],
 ['ไซเมทิโคน','Simethicone','simeticone'],
 ['ไฮโปรเมลโลส','Hypromellose','HPMC'],
 ['โอเมพราโซล','Omeprazole','โอมีพราโซล'],
 ['ขิง','Ginger','Zingiber officinale'],
 ['ไฮโดรคอร์ติโซน','Hydrocortisone','ไฮโดรคอร์ทิโซน']
];
const negativeTerms=['แอสไพริน','อะม็อกซีซิลลิน','เมตฟอร์มิน','aspirin','amoxicillin','metformin'];
const estimates={minutes:10,perLink:1,rate:300};
const number=(n,precision=2)=>n.toLocaleString('en-US',{maximumFractionDigits:precision});
const baht=n=>'฿'+number(n);
function reportHead(kind,tag,title,intro){
 return `<div class="report-heading"><span class="evidence ${kind}">${t(tag)}</span><h2>${t(title)}</h2><p>${t(intro)}</p></div>`;
}
function impact(){
 const kpi=(n,title,note)=>`<div><strong>${n}</strong><b>${t(title)}</b><span>${t(note)}</span></div>`;
 const adjust=(field,min,max,step,label)=>`<label for="cost-${field}"><span>${t(label)}</span><output id="v-${field}" for="cost-${field}">${number(estimates[field])}</output>
 <input type="range" id="cost-${field}" min="${min}" max="${max}" step="${step}" data-est="${field}" value="${estimates[field]}"></label>`;
 const explain=(h,body)=>`<details class="report-details"><summary>${t(h)}<span aria-hidden="true"></span></summary>${body}</details>`;
 const docIds=[...new Set(meds.flatMap(m=>m.refs))];
 const otherIds=Object.keys(sources).filter(k=>!docIds.includes(k));
 const urls=keys=>`<ul class="source-check">${keys.map(k=>`<li><a href="${sources[k][1]}" target="_blank" rel="noopener noreferrer">${t(sources[k][0])}</a> <small>${sources[k][2]}</small></li>`).join('')}</ul>`;
 return `<div class="audit-summary">
 ${kpi('84/84','การค้นหาผ่านเกณฑ์~Search checks passed','42 คำ × 2 ภาษาหน้าจอ~42 terms × 2 interfaces')}
 ${kpi('24/24','หน้าที่มีวิธีใช้และคำเตือน~Versions with safety information','ยา 12 รายการ × 2 ภาษา~12 entries × 2 languages')}
 ${kpi('26','แหล่งอ้างอิงยาไม่ซ้ำ~Distinct medicine sources','จากลิงก์ที่แสดง 54 ตำแหน่ง~Across 54 link placements')}
 </div>
 <section class="report-section">
 ${reportHead('observed','ผลทดสอบระบบ · 25 ธ.ค. 2569~System test · 25 Dec 2026','ค้นจากฉลากอีกภาษาได้แค่ไหน~Can readers search across languages?','ในหน้าภาษาไทย ค้นชื่ออังกฤษได้ตรงทั้ง 12 รายการ และในหน้าอังกฤษก็ค้นชื่อไทยได้ครบ 12 รายการเช่นกัน รวม 24 จาก 24 กรณีข้ามภาษา~All 12 English names returned the intended entry in the Thai interface. All 12 Thai names also worked in English, giving 24 of 24 cross-language matches.')}
 ${table(['กลุ่มคำค้น~Query group','เกณฑ์ที่ตรวจในเบราว์เซอร์~Browser check','ผลจากสองภาษา~Both interfaces'],[
 ['ชื่อหลัก~Displayed names','12 ชื่อไทยและ 12 ชื่ออังกฤษ ต้องขึ้นบัตรที่ตรงเพียงใบเดียว~Each of 12 Thai and 12 English names must return only its intended card.','48/48 (100%)'],
 ['ชื่อเรียกอื่น~Alternative terms','เลือกอีก 1 คำต่อยา เช่น acetaminophen ต้องได้เฉพาะพาราเซตามอล~One additional term per entry. For example, acetaminophen must return only paracetamol.','24/24 (100%)'],
 ['ชื่อนอกคลัง~Out-of-library names','6 คำที่ไม่มีในคลัง ต้องไม่แสดงบัตรยาตัวอื่น~Six terms absent from the library must return no cards.','12/12 (100%)']
 ])}
 <p class="method-note">${t('ทดสอบโดยไม่เลือกหมวดเฉพาะ ผลนี้ครอบคลุมเฉพาะชุดคำค้นที่ระบุ จำนวน 84 คือจำนวนครั้งที่ทดสอบ ยังไม่มีผลประเมินความเข้าใจจากผู้ใช้จริง~Tests used the All filter. These results cover only this query set. The 84 observations are software checks. Reader comprehension has yet to be measured.')}</p>
 ${explain('ดูคำค้นทั้ง 42 คำและผลที่คาดหวัง~Inspect all 42 test terms and expected matches',`<p>${t('คำค้นทั้ง 3 ช่องในแถวเดียวกันต้องแสดงยารายการเดียวกัน~All three terms in a row should return the same single entry.')}</p>${table(['ชื่อไทย~Thai name','ชื่ออังกฤษ~English name','คำค้นอื่น~Other term'],auditTerms)}<p><b>${t('คำที่ต้องไม่พบบัตรยา~Expected to show no cards')}</b> · ${negativeTerms.join(' · ')}</p>`)}
 <div class="report-note"><b>${t('ข้อจำกัดด้านภาษา~Language coverage')}</b><p>${t('ทั้ง 24 ฉบับมีวิธีใช้ ข้อควรระวัง และลิงก์อ้างอิงอย่างน้อย 1 แหล่ง แต่มีเพียง 11/12 รายการ (91.7%) ที่มีต้นฉบับภาษาไทย ไฮโดรคอร์ติโซนอ้างอิงเฉพาะภาษาอังกฤษ ควรหาแหล่งภาษาไทยที่ตรงสูตรเพิ่มอีก 1 รายการ จึงจะครบ 12/12~All 24 versions include directions, precautions and at least one source. Only 11 of 12 entries (91.7%) have a Thai-language source. Hydrocortisone currently cites English only. One matching Thai reference would close that gap.')}</p>
 <a href="../index.html#sources">${t('ดูเอกสารตามชื่อยา~View sources by medicine')}</a></div></section>
 <section class="report-section social">
 ${reportHead('proposed','เป้าหมายการทดลอง · ยังไม่ได้เก็บข้อมูล~Pilot targets · No participants tested','ผู้อ่านเข้าใจฉลากและข้อจำกัดของยาหรือไม่~Can readers interpret the label and spot unsupported claims?','เสนอให้ผู้ใหญ่ 20 คน แบ่งเป็นกลุ่มภาษาไทย 10 คนและภาษาอังกฤษ 10 คน ทดลองอ่านฉลากสมมติอย่างเดียว (A) และอ่านฉลากพร้อม YaNote (B) แล้วเปรียบเทียบคำตอบของคนเดิมทั้งสองครั้ง~Recruit 20 adults, 10 per language. Each person completes four tasks using a fictional label alone (A) and four matched tasks using a label with YaNote (B). Compare paired scores.')}
 ${table(['สิ่งที่ประเมิน~Outcome','เกณฑ์ให้คะแนน~Scoring rule','เป้าหมายเมื่อใช้เว็บ (B)~Target with YaNote (B)'],[
 ['ระบุตัวยาซ้ำ~Duplicate ingredient','ตอบถูกว่าฉลาก 2 ยี่ห้อมีตัวยาสำคัญเดียวกันหรือไม่~Correctly identify whether two labels share an active ingredient.','อย่างน้อย 8/10 คนต่อภาษา รวม ≥16/20 (80%)~At least 8/10 per language, ≥16/20 overall (80%).'],
 ['หาคำเตือน~Find a warning','ระบุคำเตือนตรงกับเฉลยภายใน 45 วินาที เริ่มจับเวลาเมื่อเห็นโจทย์~Locate the specified warning within 45 seconds of seeing the task.','อย่างน้อย 8/10 คนต่อภาษา รวม ≥16/20 (80%)~At least 8/10 per language, ≥16/20 overall (80%).'],
 ['อ่านความแรงของยา~Interpret strength','แยกปริมาณตัวยาต่อเม็ดออกจากจำนวนเม็ดต่อครั้งได้ถูกทั้งสองส่วน~Explain both strength per tablet and the number of tablets per dose correctly.','อย่างน้อย 9/10 คนต่อภาษา รวม ≥18/20 (90%)~At least 9/10 per language, ≥18/20 overall (90%).'],
 ['แยกคำกล่าวเกินจริง~Spot overclaims','เลือกข้อความที่อ้างผลเกินหลักฐาน พร้อมชี้ข้อจำกัดที่ระบุในเอกสาร~Identify an unsupported claim and point to the relevant limitation in the source.','อย่างน้อย 9/10 คนต่อภาษา รวม ≥18/20 (90%)~At least 9/10 per language, ≥18/20 overall (90%).']
 ])}
 <div class="study-grid">
 <div><h3>${t('วิธีเปรียบเทียบ~Comparison protocol')}</h3><p>${t('ในแต่ละภาษาให้ 5 คนเริ่มจาก A อีก 5 คนเริ่มจาก B ใช้โจทย์คนละชุดที่ยากใกล้เคียงกัน รวม 20 คน × 4 งาน × 2 วิธี = 160 คำตอบ ให้ 1 คะแนนเมื่อตอบถูก และ 0 เมื่อตอบผิดหรือหมดเวลา~In each language, 5 people start with A and 5 with B. Rotate equivalent sets to reduce recall. Score 20 × 4 × 2 = 160 responses. Award 1 for correct answers and 0 for errors or timeouts.')}</p></div>
 <div><h3>${t('ผลต่างที่ต้องรายงาน~How to report the difference')}</h3><p>${t('รายงานแยกแต่ละงานและภาษา ผลต่าง = (จำนวนคนตอบถูกใน B − A) ÷ จำนวนคน × 100 ถ้าได้ 14/20 กับ 16/20 จะเพิ่มจาก 70% เป็น 80% หรือ 10 จุดร้อยละ ตัวเลขนี้เป็นเพียงตัวอย่างการคิด~For each task and language, divide the change in correct answers (B minus A) by the number of participants and multiply by 100. For example, 14/20 versus 16/20 gives 70% versus 80%, a 10 percentage point gain. These counts are illustrative.')}</p></div>
 </div>
 <p class="method-note">${t('งานอ่านความแรงและแยกคำกล่าวเกินจริงกำหนดให้พลาดได้ไม่เกิน 1 คนต่อกลุ่ม งานระบุตัวยาซ้ำและหาคำเตือนพลาดได้ไม่เกิน 2 คน เกณฑ์นี้ใช้ตัดสินใจปรับต้นแบบ ผลทดลองใช้ยืนยันว่าลดความผิดพลาดในการใช้ยาจริงไม่ได้~The design targets allow at most one miss per language on interpretation and claims, and two on lookup tasks. They guide prototype changes. The study cannot establish a reduction in real-world medication errors.')}</p></section>
 <section class="report-section business">
 ${reportHead('model','แบบจำลองต้นทุน · ปรับค่าได้~Cost scenario · Adjustable assumptions','ต้นทุนการดูแลคลังยาฟรี~What does it cost to maintain the free library?','ผู้ใช้เข้าถึงข้อมูลได้ฟรี (0 บาท) ไม่มีการขายหรือโฆษณายา จึงประเมินภาระงานของทีมที่ดูแลเนื้อหา เปรียบเทียบการเปิดลิงก์ทุกตำแหน่งกับการรวม URL ซ้ำแล้วตรวจปลายทางครั้งเดียวต่อรอบ~Access costs ฿0 and the site carries no medicine sales or ads. To estimate the work behind the service, compare checking every citation with checking each unique destination once per cycle.')}
 <div class="formula"><b>${t('ลดการเปิดลิงก์ซ้ำได้ 28 ครั้งต่อรอบ~28 fewer link openings per cycle')}</b>
 <p>${t('เอกสารอ้างอิงยาปรากฏ 27 ตำแหน่งต่อภาษา รวม 54 ตำแหน่ง เมื่อตัด URL ที่ซ้ำกันเหลือ 26 ปลายทาง ทั้งสองวิธีตรวจลิงก์ทั่วไปอีก 5 รายการเท่ากัน จึงใช้ 59 ครั้งเทียบกับ 31 ครั้ง ลดลง 28 ÷ 59 = 47.5%~The 27 medicine citations per language give 54 placements but only 26 distinct URLs. Both methods also check 5 general links once. That gives 59 versus 31 destination checks, a reduction of 28 ÷ 59 = 47.5%.')}</p></div>
 <div class="model-tool">
 <div class="model-caption"><h3>${t('สมมติฐานต่อรอบเดือน~Monthly assumptions')}</h3><button type="button" id="restore-cost">${t('คืนค่าเริ่มต้น~Reset values')}</button></div>
 <div class="adjustments">
 ${adjust('minutes',5,30,1,'ตรวจเนื้อหา (นาที/ฉบับ)~Editing (min/version)')}
 ${adjust('perLink',0.5,3,0.5,'เช็กลิงก์ (นาที/ครั้ง)~Link check (min/check)')}
 ${adjust('rate',100,900,50,'มูลค่าแรง (บาท/ชั่วโมง)~Time value (THB/hour)')}
 </div>
 <div class="est-results" aria-live="polite"></div></div>
 <p class="method-note">${t('ทั้งสองวิธียังคงตรวจข้อความครบ 24 ฉบับ รวมถึงความตรงกันของข้อความกับแหล่งอ้างอิง ตัวแปรเวลาและค่าแรงใช้จำลองงบเท่านั้น ต้นทุนส่วนนี้ไม่รวมค่าโฮสต์ การพัฒนา การแปลใหม่ และการตรวจรับรองทางคลินิก~Both methods retain all 24 editorial checks, including matching the text to the source. Time and hourly values are illustrative. This estimate excludes hosting, development, new translations and clinical review.')}</p>
 ${explain('ตรวจรายการ URL ที่ไม่ซ้ำทั้ง 31 แหล่ง~View the 31 distinct source URLs',`<h3>${t('เอกสารอ้างอิงยา 26 แหล่ง~26 medicine sources')}</h3>${urls(docIds)}<h3>${t('ฉลากและความปลอดภัย 5 แหล่ง~5 label and safety sources')}</h3>${urls(otherIds)}`)}
 <div class="report-note"><b>${t('การตรวจเนื้อหาก่อนขยายคลัง~Clinical review before expansion')}</b><p>${t('ยังไม่มีการรับรองโดยเภสัชกร (0/24 ฉบับ) เป้าหมายที่เสนอคือให้เภสัชกรตรวจครบ 24/24 ฉบับ และแก้ข้อผิดพลาดสำคัญที่ค้างอยู่ให้เหลือ 0 จุดก่อนเพิ่มรายการยา~Pharmacist review is outstanding (0/24 versions signed off). The proposal is to review 24/24 versions and resolve all critical discrepancies before adding more entries.')}</p></div></section>`;
}
function setupImpact(){
 const inputs=[...document.querySelectorAll('.adjustments input[data-est]')];
 function update(){
   const {minutes,perLink,rate}=estimates;
   const editing=24*minutes, every=editing+59*perLink, unique=editing+31*perLink, saved=every-unique;
   const price=m=>baht(m*rate/60);
   const min=m=>number(m)+t(' นาที~ min');
   const bar=(label,amount,links)=>`<div class="cost-row"><div class="cost-top"><b>${t(label)}</b><span>${min(amount)} · ${price(amount)}</span></div>
   <div class="cost-bar" aria-hidden="true"><i style="width:${100*editing/every}%"></i><i style="width:${100*(amount-editing)/every}%"></i></div>
   <div class="cost-rule">24 × ${number(minutes)} + ${links} × ${number(perLink)} = ${min(amount)}</div></div>`;
   for(const input of inputs){
     const key=input.dataset.est;
     $('#v-'+key).textContent=number(estimates[key]);
   }
   $('.est-results').innerHTML=`<div class="cost-legend"><span>${t('ตรวจเนื้อหา~Editorial checks')}</span><span>${t('ตรวจปลายทางลิงก์~Destination checks')}</span></div>
   ${bar('เปิดทุกตำแหน่ง~Every placement',every,59)}
   ${bar('เปิดปลายทางละหนึ่งครั้ง~Each destination once',unique,31)}
   <div class="cost-saving"><b>${t('เวลาที่ลดได้ต่อเดือน~Monthly time saved')}</b>
   <strong>${min(saved)} · ${number(100*saved/every,1)}%</strong>
   <span>${t('มูลค่าเวลาที่ลดได้~Estimated time value')} ${price(saved)}${t('/เดือน หรือ ~ per month or ')}${price(saved*12)}${t(' ใน 12 รอบเดือน~ over 12 monthly cycles')}</span></div>
   <p class="cost-rule">${t('มูลค่าเวลา = จำนวนนาที × อัตราต่อชั่วโมง ÷ 60 ปัดราคาแสดงผลเป็นทศนิยมไม่เกิน 2 ตำแหน่ง~Time value = minutes × hourly rate ÷ 60. Figures are rounded to two decimal places for display.')}</p>`;
 }
 for(const input of inputs){
   input.addEventListener('input',()=>{estimates[input.dataset.est]=Number(input.value);update()});
 }
 $('#restore-cost').onclick=()=>{
   Object.assign(estimates,{minutes:10,perLink:1,rate:300});
   for(const input of inputs)input.value=estimates[input.dataset.est];
   update();
 };
 update();
}
draw();
