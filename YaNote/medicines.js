// Thai first, then English. A record describes a specific dosage form.
const fda = "https://ndi.fda.moph.go.th/uploads/";
const nhs = "https://www.nhs.uk/medicines/";
const sources = {
  para: ["อย. ไทย · พาราเซตามอล 500 มก.~Thai FDA · Paracetamol 500 mg", fda+"drug_doc/PIL_para500tab_final_edit_cap_13-4-61.pdf","TH"],
  paraEn: ["NHS · Paracetamol for adults",nhs+"paracetamol-for-adults/","EN"],
  acet: ["U.S. FDA · Acetaminophen","https://www.fda.gov/drugs/safe-use-over-counter-pain-relievers-and-fever-reducers/acetaminophen","EN"],
  cet: ["อย. ไทย · เซทิริซีน~Thai FDA · Cetirizine", fda+"drug_doc/cetirizine_PILtab-final_edit_13-4-2561.pdf","TH"],
  cetEn: ["NHS · Cetirizine",nhs+"cetirizine/","EN"],
  ors: ["อย. ไทย · ผงน้ำตาลเกลือแร่~Thai FDA · Oral rehydration salts",fda+"core/b12556501b1db6e38056d3d94fa2f724.pdf","TH"],
  mix: ["อย. ไทย · วิธีผสม ORS~Thai FDA · Preparing ORS",fda+"drug_doc/ORS_PIL_31_Aug_161.pdf","TH"],
  sip: ["อย. ไทย · การดื่ม ORS เมื่อท้องเสีย~Thai FDA · Using ORS for diarrhoea","https://dis.fda.moph.go.th/detail-infoGraphic?id=2365","TH"],
  orsEn: ["UNICEF · Facts for Life, Diarrhoea","https://www.unicef.org/madagascar/media/1206/file/Facts%20for%20life%20%28EN%29.pdf#page=117","EN"],
  ibu: ["อย. ไทย · ไอบูโพรเฟนชนิดกิน~Thai FDA · Oral ibuprofen",fda+"drug_doc/Ibuprofen_tab-syr_SPC_7-2-60_edit_14-4-61.pdf","TH"],
  ibuEn: ["NHS · Ibuprofen for adults",nhs+"ibuprofen-for-adults/","EN"],
  clot: ["อย. ไทย · โคลไทรมาโซลชนิดครีม~Thai FDA · Clotrimazole cream",fda+"drug_doc/385572126e7d8985510827fcee11bcb0.pdf","TH"],
  clotEn: ["NHS · Clotrimazole for skin",nhs+"clotrimazole/how-and-when-to-use-clotrimazole-cream-spray-and-solution/","EN"],
  herbs: ["รพ.ควนเนียง · รายการยาสมุนไพร~Khuan Niang Hospital · Herbal medicines","https://www.knhospital.go.th/phamacy/วิชาการด้านยา/รายการยาสมุนไพรโรงพยาบาบลควนเนียง.pdf#page=8","TH"],
  turmeric: ["NIH / NCCIH · Turmeric","https://www.nccih.nih.gov/health/turmeric","EN"],
  ginger: ["NIH / NCCIH · Ginger","https://www.nccih.nih.gov/health/ginger/","EN"],
  lor: ["อย. ไทย · ลอแรทาดีนชนิดน้ำเชื่อม~Thai FDA · Loratadine syrup",fda+"drug_doc/Loratadine_PILsyr-final.pdf","TH"],
  lorEn: ["NHS · Taking loratadine",nhs+"loratadine/how-and-when-to-take-loratadine/","EN"],
  lorInfo: ["NHS · About loratadine",nhs+"loratadine/about-loratadine/","EN"],
  sim: ["อย. ไทย · ไซเมทิโคนชนิดเคี้ยว~Thai FDA · Chewable simethicone", fda+"drug_doc/a62815d610f81b8148638d766b3645d2.pdf","TH"],
  simEn: ["MedlinePlus · Simethicone","https://medlineplus.gov/druginfo/meds/a682683.html","EN"],
  hyp: ["อย. ไทย · ไฮโปรเมลโลส 3 มก./มล.~Thai FDA · Hypromellose 3 mg/mL", fda+"drug_detail_corporation/doc/word/1163/b94e3efbc4e9db2c1111d3b2e7a6c39e-a1.pdf","TH"],
  hypEn: ["Thai FDA · Hypromellose eye drops", fda+"drug_detail_corporation/doc/word/1163/d341962193f5c55b09cbc3dafb9fe841-a1.pdf","EN"],
  ome: ["อย. ไทย · โอเมพราโซล~Thai FDA · Omeprazole",fda+"drug_doc/omeprazole_PIL-final_14-4-61.pdf","TH"],
  omeEn: ["MedlinePlus · Omeprazole","https://medlineplus.gov/druginfo/meds/a693050.html","EN"],
  hydro: ["NHS · Hydrocortisone for skin",nhs+"hydrocortisone-for-skin/","EN"],
  names: ["อย. ไทย · วิธีสังเกตชื่อสามัญของยา~Thai FDA · Finding the generic name","https://db.oryor.com/databank/k2/pdfs/7152.pdf#page=2","TH"],
  check: ["อย. ไทย · สังเกตยาเสื่อมคุณภาพ~Thai FDA · Checking medicine quality","https://dis.fda.moph.go.th/detail-infoGraphic?id=408","TH"],
  label: ["U.S. FDA · The Drug Facts label","https://www.fda.gov/drugs/nonprescription-over-counter-drugs-consumer-information/over-counter-drug-facts-label","EN"],
  reaction: ["อย. ไทย · เมื่อสงสัยว่าแพ้ยา~Thai FDA · Suspected drug allergy","https://dis.fda.moph.go.th/detail-infoGraphic?id=852","TH"],
  emergency: ["รัฐบาลไทย · เบอร์โทรฉุกเฉิน~Thailand.go.th · Emergency contacts","https://www.thailand.go.th/issue-focus-detail/009-017","EN"]
};
const categories = {
  all:["ทั้งหมด~All","grid"], pain:["ปวดและไข้~Pain & fever","temp"], allergy:["ภูมิแพ้~Allergy","flower"], gut:["ทางเดินอาหาร~Digestion","stomach"], skin:["ผิวหนัง~Skin","layers"], eye:["ดวงตา~Eyes","eye"], herb:["สมุนไพร~Herbal","leaf"]
};
const meds = [
{
 id:"paracetamol", cat:"pain", art:0, name:"พาราเซตามอล~Paracetamol", aka:"พารา อะเซตามิโนเฟน อะซีตามิโนเฟน acetaminophen APAP para ปวดหัว ปวดฟัน ปวดประจำเดือน headache fever",
 form:"ยาเม็ด 500 มก.~500 mg tablet", line:"บรรเทาปวดและลดไข้~Pain and fever relief",
 about:"พาราเซตามอล หรืออะเซตามิโนเฟน เป็นยาแก้ปวดและลดไข้ ยาแก้หวัดบางสูตรก็มีตัวยานี้~Paracetamol, also called acetaminophen, relieves pain and lowers fever. Some cold and flu products contain it too.",
 effect:"ช่วยบรรเทาอาการปวดเล็กน้อยถึงปานกลาง เช่น ปวดศีรษะหรือปวดฟัน ไข้ที่ลดลงไม่ได้บอกว่าสาเหตุของไข้หายแล้ว~It can ease mild to moderate pain, such as a headache or toothache. A lower temperature does not tell you whether the cause of a fever has cleared.",
 how:["สำหรับเม็ดธรรมดา 500 มก. ดูจำนวนเม็ดต่อครั้งและปริมาณสูงสุดต่อวันตามน้ำหนักตัวบนฉลาก กลืนกับน้ำ กินพร้อมอาหารหรือไม่ก็ได้~For standard 500 mg tablets, check the dose for your weight and the daily limit on the label. Swallow with water, with or without food.",
 "ใช้เฉพาะเวลาปวดหรือมีไข้ เว้นอย่างน้อย 4 ชั่วโมงระหว่างครั้ง ถ้าฉลากระบุให้เว้นนานกว่านั้น ให้ทำตามฉลาก~Use only for pain or fever. Leave at least 4 hours between doses, or longer if the label says so."],
 caution:["อย่ากินซ้ำกับยาอื่นที่มีพาราเซตามอล ตรวจชื่อทั้ง paracetamol และ acetaminophen~Do not combine products containing paracetamol. Look for both paracetamol and acetaminophen on labels.",
 "หากเป็นโรคตับ โรคไต หรือดื่มแอลกอฮอล์เป็นประจำ ควรปรึกษาแพทย์หรือเภสัชกรก่อนใช้~Ask a clinician or pharmacist first if you have liver or kidney disease or regularly drink alcohol."],
 alert:"หากกินเกินขนาดหรือสงสัยว่ากินซ้ำจนเกินขนาด ให้ไปโรงพยาบาลทันทีแม้ยังสบายดี เพราะตับอาจเสียหายได้~If you may have taken too much, go to hospital immediately, even if you feel well. An overdose can damage the liver.",
 refs:["para","paraEn","acet"]
},
{
 id:"cetirizine", cat:"allergy", art:1, name:"เซทิริซีน~Cetirizine", aka:"เซทิริซิน เซติริซีน เซติริซิน เซทิไรซีน เซไทริซีน ซิทิริซีน ซีทิริซีน cetirizine hydrochloride ยาแก้แพ้ ลมพิษ น้ำมูกไหล จาม คัน hives allergies sneezing",
 form:"ยาเม็ด 10 มก.~10 mg tablet", line:"บรรเทาอาการภูมิแพ้และลมพิษ~Allergies and hives",
 about:"ตัวยาเซทิริซีนขัดขวางการออกฤทธิ์ของฮิสตามีน ซึ่งเป็นสารที่ทำให้เกิดอาการแพ้ เช่น จาม คันตา หรือน้ำมูกไหล~Cetirizine blocks histamine, a chemical involved in sneezing, itchy eyes and a runny nose during an allergic reaction.",
 effect:"ช่วยลดอาการจากภูมิแพ้และอาการคันจากลมพิษ หากใช้แล้วอาการแย่ลงหรือไม่ดีขึ้นใน 3 วัน ให้พบแพทย์~It may reduce allergy symptoms and itching from hives. See a doctor if symptoms worsen or have not improved after 3 days.",
 how:["ขนาดทั่วไปสำหรับผู้ใหญ่ที่ไตทำงานปกติคือ 10 มก. วันละครั้ง กลืนยาเม็ดกับน้ำ ให้ยึดขนาดที่ได้รับจากแพทย์หรือเภสัชกร~The usual adult dose with normal kidney function is 10 mg once daily. Swallow with water. Follow your prescriber’s or pharmacist’s directions.",
 "ถ้าลืมและใกล้เวลาครั้งถัดไป ให้ข้ามครั้งที่ลืม ห้ามเพิ่มเป็นสองเท่า~If it is nearly time for the next dose, skip the missed one. Never double the dose."],
 caution:["ห้ามใช้หากไตทำงานบกพร่องรุนแรง หรือเคยแพ้เซทิริซีนหรือไฮดรอกซิซีน หากมีโรคไตให้ปรึกษาแพทย์ก่อน~Do not use with severe kidney impairment or an allergy to cetirizine or hydroxyzine. Ask a doctor first if you have kidney disease.",
 "บางคนง่วงหรือเวียนศีรษะ ถ้ามีอาการให้งดขับรถ หลีกเลี่ยงแอลกอฮอล์ และอย่าใช้ยาแก้แพ้ซ้อนกันเอง~It can cause drowsiness or dizziness. Do not drive if affected. Avoid alcohol and do not combine antihistamines on your own."],
 alert:"ถ้ามีอาการชักหรือสับสนหลังใช้ ให้หยุดยาและไปโรงพยาบาลทันที~Stop taking it and seek emergency care for a seizure or confusion.",
 refs:["cet","cetEn"]
},
{
 id:"ors",cat:"gut",art:2,name:"ผงเกลือแร่ ORS~Oral rehydration salts", aka:"ผงน้ำตาลเกลือแร่ โออาร์เอส ผงโออาร์เอส ท้องเสีย ท้องร่วง อาเจียน ขาดน้ำ เกลือแร่ ORS oral rehydration solution diarrhea diarrhoea dehydration",
 form:"ผงละลายน้ำ~Powder for oral solution",line:"ชดเชยน้ำและเกลือแร่ที่เสียไป~Fluid and salt replacement",
 about:"ORS เป็นผงกลูโคสผสมเกลือแร่ เช่น โซเดียมและโพแทสเซียม ใช้ผสมน้ำดื่มเมื่อสูญเสียน้ำจากท้องเสียหรืออาเจียน~ORS contains glucose and salts, including sodium and potassium. Dissolve it in water to replace losses from diarrhoea or vomiting.",
 effect:"ช่วยทดแทนน้ำและเกลือแร่ ระหว่างที่ยังถ่ายอยู่ก็อาจได้รับประโยชน์จากการชดเชยน้ำ ยานี้ไม่ได้ทำให้หยุดถ่ายทันที~The solution replaces lost fluid and salts. It can help with hydration even while diarrhoea continues. It does not stop diarrhoea immediately.",
 how:["ละลายผงทั้งซองในน้ำสะอาดตามปริมาตรที่เขียนบนซอง เช่น ถ้าซองระบุ 250 มล. ให้ตวงน้ำ 250 มล. ซองอื่นอาจใช้ปริมาณต่างกัน~Mix one whole sachet with the exact amount of clean water on its label. If it says 250 mL, measure 250 mL. Other packets may require a different volume.",
 "ค่อย ๆ จิบ ห้ามเติมน้ำตาลหรือเกลือเพิ่ม อย่าต้มหลังผสม ทำใหม่ตามฉลากและทิ้งส่วนที่เหลือภายใน 24 ชั่วโมง~Sip slowly. Do not add extra sugar or salt or boil the prepared solution. Follow the packet’s storage instructions and discard leftovers within 24 hours."],
 caution:["ผู้ที่เป็นโรคไตหรือโรคหัวใจควรถามแพทย์ก่อนใช้ อย่าปรับความเข้มข้นเอง~Ask a clinician first if you have heart or kidney disease. Do not change the concentration yourself."],
 alert:"ถ้าอาเจียนจนดื่มไม่ได้ ถ่ายมากขึ้น มีไข้สูง ตัวเย็น หรือซึมลง ให้ไปโรงพยาบาลด่วน~Seek urgent hospital care if you cannot keep fluids down, diarrhoea worsens, or you develop a high fever, cold skin or unusual drowsiness.",
 refs:["ors","mix","sip","orsEn"]
},
{
 id:"ibuprofen", cat:"pain", art:6, name:"ไอบูโพรเฟน~Ibuprofen", aka:"ไอบิวโพรเฟน ไอบูโปรเฟน NSAIDs แก้ปวด ปวดประจำเดือน ปวดกล้ามเนื้อ ปวดฟัน period pain muscle aches",
 form:"ยาเม็ด 200 มก.~200 mg tablet",line:"บรรเทาปวดและลดการอักเสบ~Pain and inflammation relief",
 about:"ไอบูโพรเฟนเป็นยาต้านการอักเสบกลุ่มที่ไม่ใช่สเตียรอยด์ (NSAIDs) ใช้บรรเทาปวด เช่น ปวดกล้ามเนื้อหรือปวดประจำเดือน~Ibuprofen is a non-steroidal anti-inflammatory drug (NSAID). It can ease muscle aches and period pain.",
 effect:"อาจช่วยลดปวด บวม และไข้ ควรใช้เฉพาะช่วงที่จำเป็น ถ้าอาการแย่ลงควรตรวจหาสาเหตุ~It may reduce pain, swelling and fever. Keep use brief and have worsening symptoms assessed.",
 how:["กลืนเม็ดธรรมดากับน้ำพร้อมหรือหลังอาหาร ใช้ขนาดต่ำสุดที่บรรเทาอาการได้ ตามคำแนะนำของแพทย์หรือเภสัชกร~Swallow standard tablets with water, with or after food. Use the lowest dose that relieves symptoms, as advised by a doctor or pharmacist.",
 "สำหรับอาการปวดทั่วไปในผู้ใหญ่ ให้เว้นแต่ละครั้งอย่างน้อย 4 ชั่วโมง และไม่เกิน 1,200 มก. ใน 24 ชั่วโมงหากแพทย์ไม่ได้สั่งเป็นอย่างอื่น~For general pain in adults, leave at least 4 hours between doses. Do not exceed 1,200 mg in 24 hours unless prescribed otherwise."],
 caution:["ห้ามใช้เมื่อสงสัยไข้เลือดออก มีเลือดออกในทางเดินอาหาร หรือเคยแพ้แอสไพรินหรือยาในกลุ่ม NSAIDs อย่าใช้ร่วมกับยาแก้ปวดกลุ่มเดียวกัน เช่น นาพรอกเซน~Do not use if dengue is suspected, you have digestive tract bleeding or you are allergic to aspirin or NSAIDs. Do not combine with another NSAID such as naproxen.",
 "หากตั้งครรภ์ เคยมีแผลในกระเพาะ เป็นโรคไต ตับ หัวใจ หอบหืด หรือใช้ยาต้านการแข็งตัวของเลือด อย่าเริ่มใช้เอง~Get medical advice before use in pregnancy, with a history of ulcers, kidney, liver or heart disease, asthma, or if taking blood thinners."],
 alert:"ถ้าถ่ายดำเหนียวเหมือนยางมะตอยหรืออาเจียนเป็นเลือด ให้หยุดยาและไปโรงพยาบาลทันที~Stop taking it and go to hospital immediately for black, tarry stools or bloody vomit.",
 refs:["ibu","ibuEn"]
},
{
 id:"clotrimazole", cat:"skin",art:4,name:"โคลไตรมาโซล~Clotrimazole", aka:"โคลไทรมาโซล โคลทริมาโซล กลาก เกลื้อน ฮ่องกงฟุต ครีม เชื้อรา athlete's foot antifungal ringworm",
 form:"ครีมทาผิว 1%~1% skin cream",line:"ใช้กับเชื้อราบางชนิดที่ผิวหนัง~For fungal skin infections",
 about:"โคลไตรมาโซลชนิดครีมทาผิวเป็นยาต้านเชื้อรา ใช้กับโรคผิวหนังจากเชื้อราบางชนิด เช่น กลากและเชื้อราที่เท้า~Clotrimazole skin cream is an antifungal medicine used for certain infections, such as ringworm and athlete’s foot.",
 effect:"แม้อาการคันจะลดลง เชื้อราอาจยังอยู่ ควรใช้ให้ครบระยะที่แนะนำเพื่อลดโอกาสกลับเป็นซ้ำ~Itching may ease before the infection clears. Completing the recommended course helps reduce the chance of it returning.",
 how:["ทาครีม 1% บาง ๆ บริเวณที่เป็น โดยทั่วไปวันละ 2–3 ครั้ง ตามฉลากของผลิตภัณฑ์~Apply a thin layer of 1% cream to the affected area, usually 2 to 3 times daily as directed on the label.",
 "โดยทั่วไปใช้ต่อเนื่องอย่างน้อย 2 สัปดาห์ ระยะเวลาขึ้นกับชนิดของเชื้อรา หากจะใช้เกิน 4 สัปดาห์ให้ปรึกษาแพทย์~Treatment usually takes at least 2 weeks and depends on the infection. Consult a doctor before using it for more than 4 weeks."],
 caution:["ใช้ภายนอกเท่านั้น หลีกเลี่ยงตา ปาก และริมฝีปาก ข้อมูลนี้ใช้กับครีมทาผิว ไม่ครอบคลุมชนิดสอดช่องคลอด~For external skin use only. Keep it away from eyes, mouth and lips. These instructions do not apply to vaginal products.",
 "อาจแสบหรือระคายผิว หากไม่แน่ใจว่าผื่นเกิดจากเชื้อราหรือไม่ ให้เภสัชกรหรือแพทย์ช่วยประเมิน~Mild stinging or irritation can occur. Have a pharmacist or doctor check the rash if you are unsure it is fungal."],
 alert:"ถ้ามีตุ่มพอง ผิวลอกเป็นบริเวณกว้าง หรือมีไข้ร่วมกับผื่น ให้หยุดใช้และรีบพบแพทย์~Stop and seek urgent medical care for blisters, widespread peeling or a rash with fever.",
 refs:["clot","clotEn"]
},
{
 id:"turmeric", cat:"herb", also:"gut",art:7,name:"ขมิ้นชัน~Turmeric",aka:"ขมิ้น ขมิ้นชัน สมุนไพร ยาสมุนไพร curcumin curcuma longa turmeric ท้องอืด ท้องเฟ้อ แน่น อาหารไม่ย่อย indigestion bloating",
 form:"แคปซูลสมุนไพร~Herbal capsule",line:"ใช้ตามตำรับเพื่อบรรเทาท้องอืด~Traditional use for bloating",
 about:"ยาสมุนไพรจากขมิ้นชันบางตำรับใช้บรรเทาอาการแน่นท้อง จุกเสียด และท้องอืด ข้อมูลนี้กล่าวถึงแคปซูลสมุนไพร~Some Thai herbal preparations of turmeric are used for bloating and uncomfortable fullness. This entry covers herbal capsules.",
 effect:"แต่ละสูตรมีปริมาณสารสำคัญต่างกัน หลักฐานยังไม่เพียงพอที่จะสรุปว่าขมิ้นชันให้ผลแน่นอน หรือว่าทุกสูตรได้ผลเหมือนกัน~Formulations differ in their active constituents. Evidence is insufficient to predict a clear benefit or the same effect across products.",
 how:["ดูปริมาณขมิ้นชันต่อแคปซูลบนฉลาก ตำรับที่อ้างอิงให้กินหลังอาหารและก่อนนอน ให้ใช้จำนวนแคปซูลตามฉลากที่ได้รับ~Check the amount of turmeric per capsule. The cited preparation is taken after meals and at bedtime. Follow the capsule count on your own label.",
 "อย่าเทียบจำนวนแคปซูลของผงสมุนไพรกับสารสกัดเข้มข้นโดยตรง~Do not assume a concentrated extract has the same dose as powdered herb."],
 caution:["ห้ามใช้หากมีท่อน้ำดีอุดตัน ผู้ที่มีนิ่วในถุงน้ำดี ตั้งครรภ์ ให้นมบุตร หรือใช้ยาต้านเกล็ดเลือดหรือยาต้านการแข็งตัวของเลือดควรปรึกษาแพทย์ก่อน~Do not use with a blocked bile duct. Consult a doctor first if you have gallstones, are pregnant or breastfeeding, or take blood thinners or antiplatelet medicines.",
 "ผลิตภัณฑ์เคอร์คูมินที่เพิ่มการดูดซึมบางชนิดมีรายงานการบาดเจ็บของตับ~Liver injury has been reported with some curcumin products formulated to increase absorption."],
 alert:"หากอ่อนเพลียผิดปกติ ปัสสาวะสีเข้ม หรือตาเหลือง ให้หยุดใช้และรีบพบแพทย์~Stop and seek prompt care for unusual tiredness, dark urine or yellowing of the eyes.",
 refs:["herbs","turmeric"]
},
{
 id:"loratadine",cat:"allergy",art:5,name:"ลอราทาดีน~Loratadine",aka:"ลอแรทาดีน ลอราตาดีน ยาแก้แพ้ ลมพิษ จาม น้ำมูกไหล น้ำเชื่อม allergy syrup hives sneezing",
 form:"น้ำเชื่อม 5 มก./5 มล.~5 mg/5 mL syrup",line:"บรรเทาจามและน้ำมูกจากภูมิแพ้~Relief from allergic sneezing",
 about:"ลอราทาดีนเป็นยาแก้แพ้ ใช้บรรเทาจาม น้ำมูกไหล คันตา และผื่นลมพิษ~Loratadine is an antihistamine for allergy symptoms such as sneezing, a runny nose, itchy eyes and hives.",
 effect:"บางคนเริ่มรู้สึกว่าอาการดีขึ้นภายใน 1–3 ชั่วโมง ระยะเวลาอาจต่างกัน อย่ากินเพิ่มเองเพื่อเร่งผล~Some people feel relief within 1 to 3 hours. Timing varies. Do not take extra doses to speed up relief.",
 how:["ตรวจความแรงก่อนตวง สูตร 5 มก./5 มล. มีตัวยา 1 มก. ในทุก 1 มล. ให้ตวงตามปริมาตรที่กำหนดด้วยกระบอกตวงยาหรือช้อนตวงยา~Check the concentration. A syrup labelled 5 mg/5 mL contains 1 mg in each mL. Measure the prescribed volume with an oral syringe or medicine spoon.",
 "กินพร้อมอาหารหรือไม่ก็ได้ อย่าใช้ช้อนกินข้าวตวงยา เด็กต้องกำหนดขนาดตามอายุหรือน้ำหนักโดยผู้เชี่ยวชาญ~Take with or without food. Avoid kitchen spoons. A professional should check a child’s dose based on age or weight."],
 caution:["หากเป็นโรคตับหรือโรคไต ให้ปรึกษาแพทย์ก่อนใช้ ห้ามใช้หากเคยแพ้ลอราทาดีนหรือเดสลอราทาดีน~Check with a doctor first if you have liver or kidney disease. Avoid if allergic to loratadine or desloratadine.",
 "อาจง่วงได้ ควรงดแอลกอฮอล์และงดขับรถหากง่วง อย่ากินร่วมกับยาแก้แพ้ตัวอื่นเอง~Drowsiness is possible. Avoid alcohol. Do not drive if sleepy or combine antihistamines without professional advice."],
 alert:"หยุดยาและรีบพบแพทย์หากใจสั่นหรือหัวใจเต้นผิดปกติ~Stop and seek urgent medical advice if you develop a racing or irregular heartbeat.",
 refs:["lor","lorEn","lorInfo"]
},
{
 id:"simethicone",cat:"gut", art:0,name:"ไซเมทิโคน~Simethicone",aka:"ไซเมธิโคน simeticone แก๊ส ขับลม ท้องอืด ท้องเฟ้อ จุกเสียด gas bloating wind",
 form:"ยาเม็ดเคี้ยว~Chewable tablet",line:"บรรเทาท้องอืดจากแก๊ส~Relief from trapped gas",
 about:"ไซเมทิโคนใช้เมื่อมีแก๊สในทางเดินอาหาร ทำให้รู้สึกแน่นท้องหรือท้องอืด~Simethicone is used for pressure, fullness and bloating caused by gas in the digestive tract.",
 effect:"อาจช่วยเมื่อแก๊สเป็นสาเหตุของความแน่นท้อง อาการปวดหรือแน่นท้องจากสาเหตุอื่นอาจไม่ดีขึ้น~It may relieve fullness caused by gas. Abdominal pain or pressure from other causes may persist.",
 how:["ดูความแรงต่อเม็ดก่อนใช้ เพราะมีหลายขนาด สำหรับชนิดเคี้ยวให้เคี้ยวจนละเอียดแล้วกลืน ดื่มน้ำตาม 1 แก้ว~Check the strength per tablet as it varies. Chew the tablet thoroughly before swallowing, then drink a glass of water.",
 "มักใช้หลังอาหารและก่อนนอนตามฉลากหรือคำแนะนำของเภสัชกร~It is usually taken after meals and at bedtime. Follow the label or pharmacist’s advice."],
 caution:["ถ้ากินเลโวไทรอกซีนรักษาไทรอยด์ ให้ปรึกษาเภสัชกรก่อน เพราะยานี้อาจลดการดูดซึมยาไทรอยด์~If you take levothyroxine for a thyroid condition, check with a pharmacist first. Simethicone may reduce how much thyroid medicine is absorbed.",
 "บางคนอาจท้องเสียหรือไม่สบายท้อง~Some people may have diarrhoea or an upset stomach."],
 alert:"ถ้าท้องอืดไม่ดีขึ้นหลังใช้ 14 วัน ควรพบแพทย์ หากอาการรุนแรงขึ้นให้พบแพทย์เร็วกว่านั้น~See a doctor if bloating persists after 14 days of use. Seek help sooner if symptoms worsen.",
 refs:["sim","simEn"]
},
{
 id:"hypromellose", cat:"eye",art:8,name:"ไฮโปรเมลโลส~Hypromellose",aka:"น้ำตาเทียม ยาหยอดตา ตาแห้ง เคืองตา ตาล้า artificial tears dry eyes lubricating drops hypromellose HPMC",
 form:"ยาหยอดตา 0.3%~0.3% eye drops",line:"เพิ่มความชุ่มชื้นเมื่อดวงตาแห้ง~Lubrication for dry eyes",
 about:"ไฮโปรเมลโลสเป็นสารหล่อลื่นในน้ำตาเทียม ข้อมูลนี้อ้างอิงสูตร 3 มก./มล. ที่ไม่มีสารกันเสีย~Hypromellose lubricates the surface of the eye. This guide covers a preservative-free 3 mg/mL preparation.",
 effect:"ช่วยลดความแห้งและความระคายเคืองได้ชั่วคราว ถ้าอาการไม่ดีขึ้นควรตรวจหาสาเหตุ~It can temporarily relieve dryness and irritation. Persistent symptoms need assessment.",
 how:["ล้างมือ ตรวจว่าน้ำยาใสและหลอดสมบูรณ์ เปิดแล้วหยอดข้างที่มีอาการโดยไม่ให้ปลายหลอดแตะตาหรือพื้นผิวใด ๆ~Wash your hands. Check the liquid is clear and the container intact. Apply to the affected eye without touching the tip to your eye or any surface.",
 "สูตรที่อ้างอิงใช้ครั้งละ 1–2 หยด วันละ 3 ครั้งหรือตามจำเป็น หากเป็นหลอดใช้ครั้งเดียวให้ทิ้งเมื่อหยอดเสร็จ ยึดฉลากของหลอดที่ใช้จริง~The referenced drops are used 1 to 2 drops at a time, three times daily or as needed. Discard single-use vials after use. Follow your own product’s label."],
 caution:["ถ้าใช้ยาตาอื่น ให้ตรวจวิธีเว้นช่วงกับเภสัชกร สูตรที่อ้างอิงให้เว้น 5–15 นาที~If using other eye medicines, check the interval with a pharmacist. The cited leaflet advises a gap of 5 to 15 minutes.",
 "หลังหยอดอาจตามัวชั่วคราว รอให้มองชัดก่อนขับรถ~Vision can briefly blur. Wait until it clears before driving."],
 alert:"หากปวดตา ตาแดงมาก หรือการมองเห็นลดลง ให้หยุดใช้และรีบพบแพทย์~Stop and get urgent medical help for eye pain, marked redness or reduced vision.",
 refs:["hyp","hypEn"]
},
{
 id:"omeprazole",cat:"gut",art:3,name:"โอเมพราโซล~Omeprazole",aka:"โอมีพราโซล ยาลดกรด กรดไหลย้อน แสบร้อนกลางอก PPI acid reflux heartburn",
 form:"แคปซูล 20 มก.~20 mg capsule",line:"ลดการหลั่งกรดในกระเพาะอาหาร~Reduces stomach acid",
 about:"โอเมพราโซลลดการสร้างกรดในกระเพาะอาหาร แพทย์หรือเภสัชกรอาจให้ใช้เมื่อมีอาการแสบร้อนกลางอกจากกรดไหลย้อน~Omeprazole lowers stomach acid production. A clinician or pharmacist may suggest it for heartburn caused by acid reflux.",
 effect:"ยาออกฤทธิ์ไม่ทันที อาจใช้เวลา 1–4 วันกว่าจะรู้สึกถึงผลเต็มที่ จึงไม่ควรกินเพิ่มเพื่อหวังผลทันที~Relief is not immediate. The full effect can take 1 to 4 days. Do not take extra capsules to speed it up.",
 how:["กลืนแคปซูลชนิดทนกรดพร้อมน้ำ อย่าบดหรือเคี้ยวเม็ดเล็ก ๆ ภายในแคปซูล~Swallow the gastro-resistant capsule with water. Do not crush or chew the granules inside.",
 "ใช้ตามเวลาและระยะที่แพทย์หรือเภสัชกรกำหนด หากลืมแล้วใกล้ครั้งถัดไป ให้ข้ามครั้งที่ลืม~Follow the schedule and treatment duration set by your clinician or pharmacist. Skip a missed dose if the next is due soon."],
 caution:["แจ้งยาที่ใช้ทั้งหมด โดยเฉพาะยาต้านเกล็ดเลือด ยาต้านการแข็งตัวของเลือด และยารักษาเชื้อราบางชนิด~Discuss all your medicines, especially antiplatelet medicines, anticoagulants and certain antifungals.",
 "ไม่ควรต่อยาเองเป็นเวลานาน เพราะอาจเพิ่มความเสี่ยงต่อภาวะแมกนีเซียมหรือวิตามินบี 12 ต่ำ~Avoid long-term use without review. It may raise the risk of low magnesium or vitamin B12 levels."],
 alert:"ถ้าอาเจียนเป็นเลือดหรือถ่ายดำ ให้ไปโรงพยาบาลทันที หากกลืนลำบากหรือน้ำหนักลดโดยไม่ทราบสาเหตุ ให้รีบพบแพทย์~Go to hospital immediately for bloody vomit or black stools. Get prompt medical care for trouble swallowing or unexplained weight loss.",
 refs:["ome","omeEn"]
},
{
 id:"ginger",cat:"herb",also:"gut",art:7,name:"ขิง~Ginger",aka:"ขิงผง แคปซูลขิง ขับลม ท้องอืด คลื่นไส้ เมารถ เมาเรือ herbal Zingiber officinale nausea motion sickness gas",
 form:"แคปซูลสมุนไพร~Herbal capsule",line:"ใช้ตามตำรับเพื่อลดแน่นท้อง~Traditional use for fullness",
 about:"ตำรับยาขิงในไทยมีการใช้เพื่อบรรเทาท้องอืดและแน่นท้อง บางตำรับระบุการใช้สำหรับคลื่นไส้จากการเดินทาง~Thai herbal preparations of ginger are used for bloating and fullness. Some are also labelled for travel-related nausea.",
 effect:"ผลขึ้นกับสาเหตุของอาการ สำหรับอาการเมารถเมาเรือ งานวิจัยส่วนใหญ่ยังไม่พบประโยชน์ชัดเจน~Effects depend on the cause of nausea. For motion sickness, most studies have not found a clear benefit.",
 how:["ตรวจชื่อและปริมาณขิงต่อแคปซูล ตำรับที่อ้างอิงสำหรับท้องอืดใช้หลังอาหาร ให้ทำตามฉลากของสูตรที่มีอยู่~Check how much ginger each capsule contains. The cited preparation for bloating is taken after meals. Follow your product’s label.",
 "วิธีใช้ต่างกันตามข้อบ่งใช้ หากฉลากไม่ชัดเจนให้นำผลิตภัณฑ์ไปถามเภสัชกร~Directions differ by intended use. Bring the product to a pharmacist if the label is unclear."],
 caution:["ผู้ใช้ยาต้านเกล็ดเลือดหรือยาต้านการแข็งตัวของเลือด และผู้ที่มีนิ่วในถุงน้ำดี ควรถามแพทย์ก่อนใช้~Consult a doctor first if you take blood thinners or antiplatelet medicines or have gallstones.",
 "อาจทำให้แสบร้อนกลางอก ไม่สบายท้อง หรือระคายปากและคอ~Ginger can cause heartburn, stomach discomfort or irritation in the mouth and throat."],
 alert:"หากอาการระคายเคืองรุนแรงหรือไม่หาย ให้หยุดใช้และปรึกษาแพทย์หรือเภสัชกร~Stop and speak to a clinician or pharmacist if irritation is severe or persistent.",
 refs:["herbs","ginger"]
},
{
 id:"hydrocortisone",cat:"skin",art:4,name:"ไฮโดรคอร์ติโซน~Hydrocortisone",aka:"ไฮโดรคอร์ทิโซน สเตียรอยด์ ผิวหนังอักเสบ คัน แมลงกัดต่อย eczema dermatitis steroid cream bite",
 form:"ครีมทาผิว~Skin cream",line:"ลดคันจากผิวหนังอักเสบบางชนิด~Relief for inflamed, itchy skin",
 about:"ไฮโดรคอร์ติโซนเป็นยาสเตียรอยด์ทาผิว ใช้ลดการอักเสบในผื่นบางชนิด เช่น ผื่นภูมิแพ้ผิวหนัง หรือปฏิกิริยาจากแมลงกัดต่อย~Hydrocortisone is a topical steroid. It is used to reduce inflammation in some types of eczema and reactions to insect bites.",
 effect:"ผิวอาจคันหรือบวมน้อยลง แต่ครีมไฮโดรคอร์ติโซนเดี่ยวไม่ได้รักษาการติดเชื้อรา ควรให้เภสัชกรประเมินผื่นก่อน~It may reduce itching and swelling. Plain hydrocortisone does not treat a fungal infection. Have a pharmacist check the rash first.",
 how:["ล้างมือก่อนใช้ ทาบาง ๆ เฉพาะบริเวณที่ได้รับคำแนะนำ โดยทั่วไปวันละ 1–2 ครั้ง ล้างมือหลังใช้ ยกเว้นเมื่อรักษาที่มือ~Wash your hands. Apply a thin layer only where advised, usually once or twice a day. Wash your hands afterwards unless treating them.",
 "อย่าใช้เกิน 7 วัน เว้นแต่แพทย์หรือเภสัชกรแนะนำ~Do not use for more than 7 days unless advised by a doctor or pharmacist."],
 caution:["อย่าทาแผลเปิดหรือปิดทับด้วยพลาสเตอร์ อย่าทาบนใบหน้าหรืออวัยวะเพศโดยไม่ปรึกษาผู้เชี่ยวชาญ~Avoid open wounds and do not cover the treated area with a plaster. Seek advice before using on the face or genitals.",
 "ยานี้อาจทำให้ผิวบางลง หลีกเลี่ยงเปลวไฟเพราะผ้าที่เปื้อนครีมติดไฟง่ายขึ้น~It may thin the skin. Keep away from naked flames because fabric in contact with the cream can catch fire more easily."],
 alert:"ถ้าผื่นแย่ลงหรือสงสัยว่ามีการติดเชื้อ ให้รีบพบแพทย์เพื่อประเมิน~Get prompt medical advice if the rash worsens or you suspect a skin infection.",
 refs:["hydro"]
}
];
