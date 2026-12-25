# YaNote • เว็บข้อมูลยาไทยและอังกฤษ

## เปิดใน VS Code
1. แตกไฟล์ ZIP แล้วเลือก File → Open Folder → YaNote
2. เปิด index.html ด้วยเบราว์เซอร์ หรือคลิกขวาที่ไฟล์แล้วเลือก Open with Live Server หากติดตั้งส่วนขยาย Live Server ไว้แล้ว
3. อีกวิธีสำหรับ Windows ที่มี Python คือเปิด Terminal ในโฟลเดอร์ YaNote แล้วใช้คำสั่งด้านล่าง

```sh
py -m http.server 8000 --bind 127.0.0.1
```

เปิด http://127.0.0.1:8000/ และกด Ctrl+C ใน Terminal เพื่อหยุดเซิร์ฟเวอร์

## แก้ไฟล์ไหน
- index.html — โครงหน้าเว็บหลัก
- app.js — การแสดงหน้าจอ เมนู ค้นหา ตัวกรอง รายการที่บันทึก และสลับภาษา
- medicines.js — ข้อมูลยา 12 รายการ หมวดหมู่ และแหล่งอ้างอิง ข้อความสองภาษาใช้รูปแบบ ไทย~English
- style.css — สี ตัวอักษร และการจัดวางของเว็บ
- project.js — ฟังก์ชัน useCase(), wireframe(), system() และ impact() สร้างเอกสารทั้งสี่หน้า
- project.css — รูปแบบหน้าจอและการพิมพ์เอกสาร
- art/ และ fonts/ — รูปภาพ ฟอนต์ และใบอนุญาตฟอนต์

## เปิดเอกสาร
- [Use Case Diagram](use-case/index.html)
- [UI Wireframes](wireframe/index.html)
- [Design System](design-system/index.html)
- [Business & Social Impact Analysis](impact/index.html)

หากใช้เซิร์ฟเวอร์ ให้เปิด http://127.0.0.1:8000/use-case/ แล้วเลือกงานอื่นผ่านเมนูด้านบน

## เผยแพร่
ใช้โฮสต์เว็บแบบ static เลือกโฟลเดอร์ที่มี index.html เป็นโฟลเดอร์เผยแพร่ ไม่ต้อง build หรือใช้ npm
เมื่อเผยแพร่แล้วให้แชร์ URL บนโฮสต์จริง ลิงก์ file:// หรือ 127.0.0.1 เปิดได้เฉพาะเครื่องที่ใช้งาน
การแก้โค้ดชุดนี้ไม่มีผลต่อเว็บเดิม

เนื้อหาจัดทำเพื่อการศึกษา ยังไม่ได้รับการตรวจทานโดยเภสัชกร หากเปลี่ยนข้อมูลยา ให้ทดสอบและปรับตัวเลขใน impact() และ setupImpact() ตามข้อมูลใหม่ ผลทดสอบเดิมเป็นข้อมูล ณ วันที่ระบุในรายงาน

## Version 3 Roles / เวอร์ชัน 3 บทบาท

- Project Documentation: documentation/index.html
- Role prototype: prototype/index.html
- Use Case, Wireframes, Design System, Impact: เปิดจาก Project Documentation
- roles.js: shared role & status model
- documentation.js + roles.css: documentation hub / interactive role prototype

ฟังก์ชันเดิม (Implemented): ค้นหา เรียกดู กรอง/เรียง ดูรายละเอียด บุ๊กมาร์ก สลับภาษา คู่มือฉลาก แหล่งอ้างอิง
ฟังก์ชันเสนอ (Proposed): ส่งรายงาน ยืนยันตัวตนเจ้าหน้าที่ ตรวจทาน/รับรอง แก้ไข/เผยแพร่ จัดการแหล่ง บัญชีและรายงาน ต้นแบบจำลองในหน่วยความจำของหน้าเดียว ไม่มีบัญชีจริง ไม่มีข้อมูลสุขภาพส่วนบุคคล ไม่มีการรับรองโดยเภสัชกรหรือการแก้ไขข้อมูลยาสาธารณะ รีโหลดแล้วเริ่มใหม่

### Deploy on Vercel
ใช้โฟลเดอร์ YaNote ที่มี index.html และ vercel.json เป็น Root Directory ของโปรเจกต์ ตั้ง Framework Preset เป็น Other และไม่ต้องมี Build Command หรือ Install Command ใช้ไฟล์ static จาก root เดิม (ไม่ต้องตั้ง dist) เมื่อ Deploy แล้ว เปิด /documentation/index.html, /use-case/index.html, /wireframe/index.html, /design-system/index.html, /impact/index.html และ /prototype/index.html ด้วย URL ของโปรเจกต์จริง หากใช้ Git ให้ commit โค้ดฉบับนี้แทนไฟล์เดิมใน repository ที่ผูกกับ Vercel แล้วให้ Vercel deploy commit ใหม่ ตรวจลิงก์ทั้งหมดด้วย HTTPS ก่อนส่งงาน
