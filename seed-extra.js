export const additionalSeedExercises = [
  {
    technique: "decision-table",
    type: "radio",
    question: "Decision Table เหมาะที่สุดกับสถานการณ์ใด",
    options: ["ระบบมีหลายเงื่อนไขที่ทำให้เกิดผลลัพธ์ต่างกัน", "ระบบรับตัวเลขเพียงช่วงเดียว", "ระบบต้องเลือกค่ากลางของช่วง", "ระบบไม่มีเงื่อนไขใด ๆ"],
    answer: "0",
    explanation: "Decision Table ใช้จัดความสัมพันธ์ระหว่างหลายเงื่อนไขและผลลัพธ์ที่เกิดจากแต่ละชุดเงื่อนไข"
  },
  {
    technique: "decision-table",
    type: "radio",
    question: "ถ้าระบบให้ส่วนลดเมื่อเป็นสมาชิกและยอดซื้อเกิน 1000 บาท ตารางตัดสินใจควรมีเงื่อนไขใด",
    options: ["เป็นสมาชิก และยอดซื้อเกิน 1000 บาท", "ชื่อสินค้า และสีสินค้า", "วันที่สมัคร และรหัสไปรษณีย์", "จำนวนตัวอักษรของชื่อผู้ใช้"],
    answer: "0",
    explanation: "เงื่อนไขที่มีผลต่อการตัดสินใจให้ส่วนลดคือสถานะสมาชิกและยอดซื้อ"
  },
  {
    technique: "decision-table",
    type: "radio",
    question: "ใน Decision Table คำว่า Action หมายถึงอะไร",
    options: ["ผลลัพธ์หรือการทำงานที่ระบบต้องทำ", "ค่าขอบเขตล่างของข้อมูล", "จำนวนรอบที่ทดสอบซ้ำ", "ค่าที่ป้อนผิดรูปแบบ"],
    answer: "0",
    explanation: "Action คือผลลัพธ์หรือสิ่งที่ระบบทำเมื่อเงื่อนไขชุดหนึ่งเป็นจริง"
  },
  {
    technique: "decision-table",
    type: "radio",
    question: "ถ้ามี 2 เงื่อนไขแบบจริง/เท็จทั้งหมด จำนวน rule สูงสุดใน Decision Table คือเท่าใด",
    options: ["2", "3", "4", "8"],
    answer: "2",
    explanation: "เงื่อนไขจริง/เท็จ 2 ตัวมีชุดความเป็นไปได้ 2 x 2 = 4 rule"
  },
  {
    technique: "decision-table",
    type: "radio",
    question: "ข้อใดเป็นประโยชน์สำคัญของ Decision Table",
    options: ["ช่วยเห็น rule ที่ตกหล่นหรือขัดแย้งกัน", "ช่วยลดข้อมูลให้เหลือค่าขอบเท่านั้น", "ใช้แทนการทดสอบ UI เสมอ", "ทำให้ไม่ต้องระบุผลลัพธ์ที่คาดหวัง"],
    answer: "0",
    explanation: "ตารางช่วยให้ตรวจครบทุกชุดเงื่อนไขและเห็น rule ที่ซ้ำ ขาด หรือขัดแย้งได้ง่าย"
  },
  {
    technique: "0-switch",
    type: "radio",
    question: "0-switch testing เน้นทดสอบสิ่งใด",
    options: ["สถานะหรือ transition เดี่ยวโดยไม่สนใจลำดับต่อเนื่อง", "transition ต่อกันสองครั้ง", "ค่าขอบเขตสามค่า", "ทุกคู่ค่าของ parameter"],
    answer: "0",
    explanation: "0-switch มักครอบคลุมแต่ละ state หรือ transition เดี่ยว ยังไม่เน้นคู่ transition ต่อเนื่อง"
  },
  {
    technique: "0-switch",
    type: "radio",
    question: "ระบบสถานะคำสั่งซื้อมี Created -> Paid -> Shipped ข้อใดเป็น test แบบ 0-switch",
    options: ["ตรวจ transition Created -> Paid", "ตรวจ Created -> Paid -> Shipped", "ตรวจทุกคู่ของวิธีจ่ายเงินกับขนส่ง", "ตรวจค่า -1, 0, 1"],
    answer: "0",
    explanation: "การตรวจ transition เดี่ยว Created -> Paid เป็นแนวคิด 0-switch"
  },
  {
    technique: "0-switch",
    type: "radio",
    question: "ข้อใดควรเป็นเป้าหมายขั้นต่ำของ 0-switch testing",
    options: ["ครอบคลุม transition ที่อนุญาตแต่ละเส้นอย่างน้อยหนึ่งครั้ง", "ครอบคลุม transition ต่อเนื่องทุกคู่", "ครอบคลุมทุก combination ของ input", "ครอบคลุมเฉพาะค่าที่ผิด"],
    answer: "0",
    explanation: "0-switch ต้องการให้แต่ละ transition ที่ระบุใน state model ถูกทดสอบอย่างน้อยหนึ่งครั้ง"
  },
  {
    technique: "0-switch",
    type: "radio",
    question: "ถ้าระบบไม่อนุญาตให้สถานะ Draft ข้ามไป Approved โดยตรง ควรทดสอบอะไร",
    options: ["ทดสอบว่า Draft -> Approved ถูกปฏิเสธ", "ทดสอบเฉพาะ Approved -> Published", "ไม่ต้องทดสอบเพราะเป็นเส้นที่ไม่มีในโมเดล", "ทดสอบค่า 0 และ 1 เท่านั้น"],
    answer: "0",
    explanation: "transition ที่ไม่อนุญาตควรถูกทดสอบว่าไม่สามารถเกิดขึ้นได้"
  },
  {
    technique: "0-switch",
    type: "radio",
    question: "0-switch ต่างจาก 1-switch อย่างไร",
    options: ["0-switch ตรวจ transition เดี่ยว ส่วน 1-switch ตรวจ transition ต่อเนื่องเป็นคู่", "0-switch ใช้กับตัวเลขเท่านั้น", "0-switch ต้องใช้ Decision Table เสมอ", "0-switch ไม่เกี่ยวกับ state model"],
    answer: "0",
    explanation: "1-switch เพิ่มความเข้มขึ้นโดยดูคู่ของ transition ที่เกิดติดกัน"
  },
  {
    technique: "1-switch",
    type: "radio",
    question: "1-switch testing เน้นทดสอบสิ่งใด",
    options: ["คู่ของ transition ที่เกิดต่อเนื่องกัน", "ค่าเดียวในแต่ละ partition", "ตัวเลือกทุกตัวเพียงครั้งเดียว", "เงื่อนไขจริง/เท็จเท่านั้น"],
    answer: "0",
    explanation: "1-switch ครอบคลุม transition sequence ความยาวสองเส้น เช่น A -> B -> C"
  },
  {
    technique: "1-switch",
    type: "radio",
    question: "จากลำดับ Created -> Paid -> Shipped ข้อใดเป็น 1-switch sequence",
    options: ["Created -> Paid -> Shipped", "Created -> Paid", "Paid เท่านั้น", "Created และ Shipped แบบไม่ต่อกัน"],
    answer: "0",
    explanation: "1-switch ตรวจคู่ transition ต่อเนื่อง คือ Created -> Paid และ Paid -> Shipped ในเส้นทางเดียว"
  },
  {
    technique: "1-switch",
    type: "radio",
    question: "เหตุใด 1-switch จึงละเอียดกว่า 0-switch",
    options: ["เพราะตรวจผลของ transition หนึ่งที่ตามหลัง transition ก่อนหน้า", "เพราะใช้เฉพาะค่าขอบเขต", "เพราะไม่ต้องมี expected result", "เพราะสุ่ม input ทั้งหมด"],
    answer: "0",
    explanation: "ข้อผิดพลาดบางอย่างเกิดเมื่อ transition สองเส้นเกิดติดกัน 1-switch จึงจับได้มากกว่า"
  },
  {
    technique: "1-switch",
    type: "radio",
    question: "ถ้า state model มี A -> B, B -> C, B -> D ข้อใดเป็นชุด 1-switch ที่ถูกต้อง",
    options: ["A -> B -> C และ A -> B -> D", "A -> B เท่านั้น", "B -> C และ B -> D เท่านั้น", "A -> C และ A -> D"],
    answer: "0",
    explanation: "1-switch สร้างเส้นทางจาก transition ที่ต่อกันได้ จึงได้ A -> B -> C และ A -> B -> D"
  },
  {
    technique: "1-switch",
    type: "radio",
    question: "ข้อมูลใดจำเป็นที่สุดก่อนออกแบบ 1-switch test",
    options: ["state model พร้อม transition ที่อนุญาต", "สีของปุ่มในหน้าจอ", "จำนวนผู้ใช้ทั้งหมด", "ค่าขอบเขตของช่องตัวเลข"],
    answer: "0",
    explanation: "ต้องรู้ state และ transition ก่อนจึงสร้าง sequence ของ transition ต่อเนื่องได้"
  },
  {
    technique: "combinatorial",
    type: "radio",
    question: "Combinatorial testing ใช้เมื่อใดเหมาะที่สุด",
    options: ["มีหลายปัจจัยและแต่ละปัจจัยมีหลายค่า", "มี input ตัวเดียวเป็นช่วงตัวเลข", "ต้องทดสอบเฉพาะ transition ของสถานะ", "ต้องตรวจ syntax ของโค้ด"],
    answer: "0",
    explanation: "เทคนิคนี้ช่วยเลือกชุดทดสอบจากการผสมค่าหลายปัจจัยโดยลดจำนวนจาก exhaustive testing"
  },
  {
    technique: "combinatorial",
    type: "radio",
    question: "ถ้ามี Browser 3 ค่า และ OS 2 ค่า การทดสอบทุก combination มีทั้งหมดกี่ชุด",
    options: ["2", "3", "5", "6"],
    answer: "3",
    explanation: "จำนวน combination ทั้งหมดคือ 3 x 2 = 6 ชุด"
  },
  {
    technique: "combinatorial",
    type: "radio",
    question: "ข้อใดเป็นตัวอย่าง parameter ใน Combinatorial testing",
    options: ["Browser", "Expected result", "Bug severity", "Test report"],
    answer: "0",
    explanation: "Parameter คือปัจจัยที่มีหลายค่า เช่น Browser, OS, Language หรือ Payment Method"
  },
  {
    technique: "combinatorial",
    type: "radio",
    question: "ข้อใดเป็น value ของ parameter Payment Method",
    options: ["Credit Card", "Login Page", "Correct Result", "Boundary"],
    answer: "0",
    explanation: "Credit Card เป็นค่าหนึ่งของ parameter Payment Method"
  },
  {
    technique: "combinatorial",
    type: "radio",
    question: "ประโยชน์หลักของ Combinatorial testing คืออะไร",
    options: ["เหมาะกับการทดสอบที่ค่าของพารามิเตอร์หนึ่ง ๆ อาจแทนด้วยค่าอื่น ๆ", "ทำให้ไม่ต้องทดสอบค่าผิด", "แทน unit test ได้ทั้งหมด", "ใช้เฉพาะกับ database"],
    answer: "0",
    explanation: "Combinatorial testing เหมาะกับการทดสอบหลายพารามิเตอร์ โดยใช้ค่าตัวแทนของแต่ละพารามิเตอร์มาผสมเป็นชุดทดสอบ"
  },
  {
    technique: "1-wise",
    type: "radio",
    question: "1-wise testing ต้องครอบคลุมสิ่งใด",
    options: ["ค่าของแต่ละ parameter อย่างน้อยหนึ่งครั้ง", "ค่าทุกคู่ของ parameter", "ทุก transition ต่อเนื่อง", "ทุก rule ใน decision table"],
    answer: "0",
    explanation: "1-wise หรือ each-choice coverage ต้องให้ value แต่ละตัวปรากฏอย่างน้อยหนึ่งครั้ง"
  },
  {
    technique: "1-wise",
    type: "radio",
    question: "ถ้า Browser มี Chrome, Firefox, Safari ชุดทดสอบ 1-wise ต้องทำอย่างไร",
    options: ["ให้ทั้งสาม browser ปรากฏอย่างน้อยหนึ่งครั้ง", "ทดสอบ Chrome เท่านั้น", "ทดสอบทุกคู่ browser กับ OS เท่านั้น", "ทดสอบเฉพาะ browser ที่ใช้น้อยที่สุด"],
    answer: "0",
    explanation: "ค่าทุกค่าของ parameter Browser ต้องถูกครอบคลุมอย่างน้อยหนึ่งครั้ง"
  },
  {
    technique: "1-wise",
    type: "radio",
    question: "1-wise เหมาะกับกรณีใด",
    options: ["ต้องการ smoke test จำนวนไม่มาก", "ต้องการจับ bug จากทุกคู่ interaction", "ต้องการทดสอบทุก combination", "ต้องการทดสอบค่าขอบเขต"],
    answer: "0",
    explanation: "1-wise ให้ coverage ขั้นพื้นฐาน เหมาะกับ smoke test หรือรอบที่ต้องการ test case น้อย"
  },
  {
    technique: "1-wise",
    type: "radio",
    question: "ข้อจำกัดสำคัญของ 1-wise คืออะไร",
    options: ["อาจพลาดข้อผิดพลาดที่เกิดจากการจับคู่ของสอง parameter", "ต้องใช้จำนวน test case มากที่สุดเสมอ", "ใช้กับ parameter หลายค่าไม่ได้", "ไม่สามารถระบุ expected result ได้"],
    answer: "0",
    explanation: "เพราะ 1-wise สนใจค่าเดี่ยว จึงอาจไม่ครอบคลุม interaction ระหว่างสอง parameter"
  },
  {
    technique: "1-wise",
    type: "radio",
    question: "ชุดใดครอบคลุม 1-wise สำหรับ Color = Red, Blue และ Size = S, M",
    options: ["(Red,S), (Blue,M)", "(Red,S) เท่านั้น", "(Red,S), (Red,M) เท่านั้น", "(Blue,S) เท่านั้น"],
    answer: "0",
    explanation: "ชุด (Red,S), (Blue,M) ทำให้ Red, Blue, S และ M ปรากฏครบทุกค่า"
  },
  {
    technique: "2-wise",
    type: "radio",
    question: "2-wise testing ต้องครอบคลุมสิ่งใด",
    options: ["คู่ค่าของ parameter ทุกคู่", "ค่าของ parameter เพียงค่าเดียว", "transition เดี่ยว", "rule เฉพาะที่เป็นจริงทั้งหมด"],
    answer: "0",
    explanation: "2-wise หรือ pairwise ต้องให้ทุกคู่ค่าระหว่าง parameter สองตัวปรากฏอย่างน้อยหนึ่งครั้ง"
  },
  {
    technique: "2-wise",
    type: "radio",
    question: "เหตุใด 2-wise จึงนิยมใช้มากกว่า exhaustive testing ในหลายระบบ",
    options: ["ช่วยลดจำนวน test case แต่ยังจับ interaction ของสองปัจจัยได้", "ไม่ต้องออกแบบ expected result", "ทดสอบได้เฉพาะหน้าจอเดียว", "ใช้แทน requirement ได้"],
    answer: "0",
    explanation: "หลาย defect เกิดจาก interaction ของสองปัจจัย 2-wise จึงให้ความคุ้มค่าดีเมื่อเทียบกับจำนวน test case"
  },
  {
    technique: "2-wise",
    type: "radio",
    question: "ถ้ามี Browser และ OS เป็น parameter คู่ใดต้องปรากฏใน 2-wise",
    options: ["Chrome กับ Windows", "Chrome กับ Firefox", "Windows กับ macOS", "Expected กับ Actual"],
    answer: "0",
    explanation: "2-wise ครอบคลุมคู่ค่าจากคนละ parameter เช่น Browser=Chrome กับ OS=Windows"
  },
  {
    technique: "2-wise",
    type: "radio",
    question: "ข้อใดต่างระหว่าง 1-wise และ 2-wise",
    options: ["1-wise ครอบคลุมค่าเดี่ยว แต่ 2-wise ครอบคลุมคู่ค่า", "1-wise ใช้กับ state แต่ 2-wise ใช้กับ boundary", "1-wise ต้องมี database แต่ 2-wise ไม่ต้องมี", "ไม่มีความแตกต่าง"],
    answer: "0",
    explanation: "ความต่างหลักคือระดับ coverage จากค่าเดี่ยวเป็นคู่ค่าระหว่าง parameter"
  },
  {
    technique: "2-wise",
    type: "radio",
    question: "เมื่อใดควรพิจารณาใช้ 2-wise",
    options: ["เมื่อมีหลาย parameter และต้องการครอบคลุม interaction ระหว่างสองปัจจัย", "เมื่อมี input เดียวเป็นช่วง 1-100", "เมื่อมี state transition เพียงเส้นเดียว", "เมื่อไม่มีตัวเลือกใด ๆ"],
    answer: "0",
    explanation: "2-wise เหมาะกับระบบที่มีหลายปัจจัยและความเสี่ยงมาจาก interaction ระหว่างปัจจัย"
  }
];
