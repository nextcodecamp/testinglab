# Testing Techniques Lab

เว็บแอปสำหรับเรียนรู้
- Equivalence Partitioning
- Boundary Value Analysis แบบ 2 ค่า (BVA-2)
- Boundary Value Analysis แบบ 3 ค่า (BVA-3)
- Decision Table
- 0-switch
- 1-switch
- Combinatorial
- 1-wise
- 2-wise

## วิธีใช้งาน
1. เปิด MongoDB ที่เครื่อง local หรือกำหนด `MONGODB_URI`
2. ติดตั้ง dependency ด้วย `npm install`
3. รันเว็บด้วย `npm run dev`
4. เปิด `http://127.0.0.1:3000`
5. เลือกบทเรียนและทำแบบฝึกหัด ระบบจะสุ่มโจทย์จาก MongoDB ครั้งละ 5 ข้อ

เทคนิค Decision Table, 0-switch, 1-switch, Combinatorial, 1-wise และ 2-wise ใช้หน้า `technique.html` ร่วมกัน โดยเปลี่ยนเนื้อหาตาม query string เช่น `technique.html?technique=2-wise`

หน้าเพิ่มแบบฝึกหัดอยู่ที่ `add-exercise.html`
- รหัสผ่าน: `09871234`
- เลือกประเภทเทคนิคได้: EP, BVA-2, BVA-3, Decision Table, 0-switch, 1-switch, Combinatorial, 1-wise, 2-wise

คะแนนจะถูกเก็บใน Local Storage ของเว็บเบราว์เซอร์

## การวิเคราะห์ความยากง่ายของคำถาม
ทุกครั้งที่ผู้เรียนกดตรวจคำตอบ ระบบจะบันทึกข้อมูลลง MongoDB collection `attempts`
- `exerciseId`
- `technique`
- `question`
- `response`
- `expectedAnswer`
- `correct`
- `answeredAt`

ดูสรุปความยากง่ายรายข้อได้ที่ API:
- `GET /api/attempts/summary`
- `GET /api/attempts/summary?technique=ep`
