/* Shared proposed role model for project documentation. No authentication or live writes. */
const ROLE_MODEL=[
 {id:'user',label:'ผู้ใช้ทั่วไป~General User',purpose:'อ่านและแจ้งปัญหา~Read & report',items:[
 ['ค้นหายา~Search medicines',true],['เรียกดูรายการยา~Browse medicines',true],
 ['กรองและเรียงรายการยา~Filter and sort medicines',true],['ดูรายละเอียดของยา~View medicine details',true],
 ['บันทึก / ยกเลิกบันทึกยา~Manage bookmarks',true],['เปลี่ยนภาษา~Switch language',true],
 ['ศึกษาการอ่านฉลาก~View label guide',true],['ดูแหล่งอ้างอิง~View references',true],['แจ้งข้อมูลที่ไม่ถูกต้อง~Report incorrect information',false]]},
 {id:'pharmacist',label:'เภสัชกร~Pharmacist',purpose:'ตรวจสอบและรับรอง~Review & verify',items:[
 ['เข้าสู่ระบบเจ้าหน้าที่~Sign in as staff',false],['ตรวจสอบข้อมูลยา~Review medicine information',false],
 ['เสนอการแก้ไขเนื้อหา~Suggest content corrections',false],['รับรองเนื้อหาที่ตรวจแล้ว~Verify medical accuracy',false]]},
 {id:'admin',label:'ผู้ดูแลระบบ~Admin',purpose:'จัดการและเผยแพร่~Manage & publish',items:[
 ['เข้าสู่ระบบเจ้าหน้าที่~Sign in as staff',false],['เพิ่มและแก้ไขข้อมูลยา~Add and edit medicine information',false],
 ['จัดการแหล่งอ้างอิง~Manage reference sources',false],['ส่งฉบับร่างให้ตรวจ~Submit draft for review',false],['เผยแพร่เนื้อหาที่ผ่านการตรวจ~Publish verified information',false],
 ['จัดการบัญชีและสิทธิ์~Manage users and roles',false],['จัดการรายงานปัญหา~Manage reported issues',false]]}
];
const STATUS_MODEL=[
 ['draft','ฉบับร่าง~Draft','#556b7c','#f0f4f6'],
 ['pending','รอตรวจสอบ~Pending review','#854908','#fff6e9'],
 ['changes','ต้องแก้ไข~Changes requested','#a3312d','#fff0ef'],
 ['verified','ผ่านการตรวจ (ตัวอย่าง)~Verified (sample)','#00685f','#e5f7f3'],
 ['published','เผยแพร่ (ตัวอย่าง)~Published (sample)','#205d81','#e8f4fb']
];
