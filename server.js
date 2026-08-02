import express from "express";
import { MongoClient, ObjectId } from "mongodb";
import { additionalSeedExercises } from "./seed-extra.js";

const app = express();
const port = Number(process.env.PORT || 3000);
const mongoUri = process.env.MONGODB_URI || "mongodb://127.0.0.1:27017";
const dbName = process.env.MONGODB_DB || "testing_techniques_lab";
const adminPassword = process.env.ADMIN_PASSWORD || "09871234";

const techniques = [
  { value: "ep", label: "EP" },
  { value: "bva2", label: "BVA-2" },
  { value: "bva3", label: "BVA-3" },
  { value: "decision-table", label: "Decision Table" },
  { value: "0-switch", label: "0-switch" },
  { value: "1-switch", label: "1-switch" },
  { value: "combinatorial", label: "Combinatorial" },
  { value: "1-wise", label: "1-wise" },
  { value: "2-wise", label: "2-wise" }
];

const seedExercises = [
  {
    technique: "ep",
    type: "radio",
    question: "ระบบรับอายุผู้สมัครตั้งแต่ 18-60 ปี ข้อใดเป็นการแบ่ง Equivalence Partition ที่เหมาะสมที่สุด",
    options: ["อายุต่ำกว่า 18, อายุ 18-60, อายุมากกว่า 60", "อายุ 18, อายุ 60", "อายุ 17, 18, 60, 61", "อายุเลขคู่และอายุเลขคี่"],
    answer: "0",
    explanation: "ควรแบ่งเป็น 3 กลุ่ม ได้แก่ ต่ำกว่า 18 ซึ่งไม่ถูกต้อง, 18-60 ซึ่งถูกต้อง และมากกว่า 60 ซึ่งไม่ถูกต้อง"
  },
  {
    technique: "ep",
    type: "radio",
    question: "ช่องจำนวนสินค้ารับค่า 1-20 ชิ้น หากต้องเลือกค่าตัวแทนจากทุก Partition ข้อใดเหมาะสม",
    options: ["1, 20", "0, 10, 21", "1, 10, 20", "0, 1, 20, 21"],
    answer: "1",
    explanation: "ค่า 0 เป็นตัวแทนกลุ่มต่ำกว่าช่วง, 10 เป็นตัวแทนกลุ่มที่ถูกต้อง และ 21 เป็นตัวแทนกลุ่มสูงกว่าช่วง"
  },
  {
    technique: "ep",
    type: "radio",
    question: "ระบบรับเกรดเฉพาะ A, B, C, D และ F ข้อใดเป็น Valid Equivalence Partition",
    options: ["ตัวอักษรทั้งหมด", "A, B, C, D และ F", "เฉพาะ A", "ค่าที่ไม่ใช่ตัวเลข"],
    answer: "1",
    explanation: "ค่าที่ระบบยอมรับคือ A, B, C, D และ F จึงรวมเป็น Valid Partition ได้"
  },
  {
    technique: "ep",
    type: "radio",
    question: "ระบบสมัครสมาชิกกำหนดรหัสผ่านต้องมีความยาว 8-16 ตัวอักษร ข้อใดเป็นชุดค่าตัวแทนตาม EP ที่เหมาะสม",
    options: ["8, 16", "7, 8, 16, 17", "6, 12, 20", "8, 12, 16"],
    answer: "2",
    explanation: "EP ควรเลือกตัวแทนจาก 3 กลุ่ม คือสั้นกว่า 8, อยู่ในช่วง 8-16 และยาวกว่า 16 เช่น 6, 12, 20"
  },
  {
    technique: "ep",
    type: "radio",
    question: "ระบบเลือกวิธีจัดส่งได้เฉพาะ Standard, Express และ Pickup ข้อใดเป็น Invalid Equivalence Partition",
    options: ["วิธีจัดส่งอื่นที่ไม่ใช่ Standard, Express หรือ Pickup", "Standard, Express และ Pickup", "เฉพาะ Express", "ทุกวิธีจัดส่งที่ระบบแสดงให้เลือก"],
    answer: "0",
    explanation: "Invalid Partition คือกลุ่มค่าที่ระบบไม่ควรยอมรับ เช่นวิธีจัดส่งอื่นนอกเหนือจาก Standard, Express และ Pickup"
  },
  {
    technique: "bva2",
    type: "set",
    question: "ระบบรับอายุ 18-60 ปี จงระบุค่าทดสอบตาม BVA-2",
    answer: "17,18,60,61",
    explanation: "ขอบเขตล่างใช้ 17 และ 18 ส่วนขอบเขตบนใช้ 60 และ 61"
  },
  {
    technique: "bva2",
    type: "set",
    question: "ระบบรับคะแนน 0-100 คะแนน จงระบุค่าทดสอบตาม BVA-2",
    answer: "-1,0,100,101",
    explanation: "เลือกสองค่ารอบขอบเขตล่างคือ -1, 0 และรอบขอบเขตบนคือ 100, 101"
  },
  {
    technique: "bva2",
    type: "set",
    question: "ระบบรับจำนวนสินค้า 1-20 ชิ้น จงระบุค่าทดสอบตาม BVA-2",
    answer: "0,1,20,21",
    explanation: "ขอบเขตล่างคือ 1 จึงใช้ 0, 1 และขอบเขตบนคือ 20 จึงใช้ 20, 21"
  },
  {
    technique: "bva2",
    type: "set",
    question: "ระบบรับราคาสินค้าตั้งแต่ 500-5000 บาท จงระบุค่าทดสอบตาม BVA-2",
    answer: "499,500,5000,5001",
    explanation: "BVA-2 เลือกค่าก่อนขอบเขตล่างและค่าที่ขอบเขตล่าง คือ 499, 500 และค่าที่ขอบเขตบนกับค่าหลังขอบเขตบน คือ 5000, 5001"
  },
  {
    technique: "bva2",
    type: "set",
    question: "ระบบจองห้องพักได้ตั้งแต่ 7-30 วัน จงระบุค่าทดสอบตาม BVA-2",
    answer: "6,7,30,31",
    explanation: "ขอบเขตล่าง 7 ใช้ 6, 7 และขอบเขตบน 30 ใช้ 30, 31"
  },
  {
    technique: "bva3",
    type: "set",
    question: "ระบบรับอายุ 18-60 ปี จงระบุค่าทดสอบตาม BVA-3",
    answer: "17,18,19,59,60,61",
    explanation: "ขอบเขตล่างใช้ 17, 18, 19 และขอบเขตบนใช้ 59, 60, 61"
  },
  {
    technique: "bva3",
    type: "set",
    question: "ระบบรับคะแนน 0-100 คะแนน จงระบุค่าทดสอบตาม BVA-3",
    answer: "-1,0,1,99,100,101",
    explanation: "แต่ละขอบเขตใช้ค่าก่อนขอบเขต ค่าที่ขอบเขต และค่าหลังขอบเขต"
  },
  {
    technique: "bva3",
    type: "set",
    question: "ระบบรับจำนวนสินค้า 5-30 ชิ้น จงระบุค่าทดสอบตาม BVA-3",
    answer: "4,5,6,29,30,31",
    explanation: "ขอบเขตล่าง 5 ใช้ 4, 5, 6 และขอบเขตบน 30 ใช้ 29, 30, 31"
  },
  {
    technique: "bva3",
    type: "set",
    question: "ระบบรับราคาสินค้าตั้งแต่ 500-5000 บาท จงระบุค่าทดสอบตาม BVA-3",
    answer: "499,500,501,4999,5000,5001",
    explanation: "BVA-3 ใช้ 3 ค่ารอบแต่ละขอบเขต คือ 499, 500, 501 รอบขอบเขตล่าง และ 4999, 5000, 5001 รอบขอบเขตบน"
  },
  {
    technique: "bva3",
    type: "set",
    question: "ระบบจองห้องพักได้ตั้งแต่ 7-30 วัน จงระบุค่าทดสอบตาม BVA-3",
    answer: "6,7,8,29,30,31",
    explanation: "ขอบเขตล่าง 7 ใช้ 6, 7, 8 และขอบเขตบน 30 ใช้ 29, 30, 31"
  },
  ...additionalSeedExercises
].map((exercise, index) => ({ ...exercise, seedKey: `${exercise.technique}-${index + 1}` }));

let exercises;
let attempts;

function serialize(exercise) {
  return {
    id: String(exercise._id),
    technique: exercise.technique,
    type: exercise.type,
    question: exercise.question,
    options: exercise.options || [],
    answer: exercise.answer,
    explanation: exercise.explanation || "",
    placeholder: exercise.placeholder || ""
  };
}

function validateExercise(body) {
  const techniqueValues = new Set(techniques.map(item => item.value));
  const technique = String(body.technique || "").trim();
  const type = String(body.type || "").trim();
  const question = String(body.question || "").trim();
  const answer = String(body.answer || "").trim();
  const explanation = String(body.explanation || "").trim();

  if (!techniqueValues.has(technique)) return "กรุณาเลือกประเภทเทคนิคให้ถูกต้อง";
  if (!["radio", "set"].includes(type)) return "กรุณาเลือกชนิดคำถามให้ถูกต้อง";
  if (!question) return "กรุณากรอกคำถาม";
  if (!answer) return "กรุณากรอกคำตอบ";

  if (type === "radio") {
    const options = String(body.options || "")
      .split("\n")
      .map(option => option.trim())
      .filter(Boolean);
    const answerIndex = Number(answer);
    if (options.length < 2) return "คำถามแบบตัวเลือกต้องมีตัวเลือกอย่างน้อย 2 ตัวเลือก";
    if (!Number.isInteger(answerIndex) || answerIndex < 0 || answerIndex >= options.length) {
      return "คำตอบของคำถามแบบตัวเลือกต้องเป็นเลขลำดับตัวเลือก เริ่มจาก 0";
    }
  }

  return null;
}

async function connectDatabase() {
  const client = new MongoClient(mongoUri);
  await client.connect();
  const db = client.db(dbName);
  exercises = db.collection("exercises");
  attempts = db.collection("attempts");
  await exercises.createIndex({ technique: 1 });
  await exercises.createIndex({ seedKey: 1 }, { unique: true, sparse: true });
  await attempts.createIndex({ exerciseId: 1 });
  await attempts.createIndex({ technique: 1, answeredAt: -1 });

  for (const exercise of seedExercises) {
    await exercises.updateOne(
      { seedKey: exercise.seedKey },
      { $setOnInsert: { ...exercise, createdAt: new Date() } },
      { upsert: true }
    );
  }
}

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(process.cwd()));

app.get("/api/techniques", (req, res) => {
  res.json(techniques);
});

app.post("/api/admin/verify", (req, res) => {
  const ok = String(req.body.password || "") === adminPassword;
  res.status(ok ? 200 : 401).json({ ok, error: ok ? undefined : "รหัสผ่านไม่ถูกต้อง" });
});

app.get("/api/exercises/random", async (req, res) => {
  const technique = String(req.query.technique || "").trim();
  const limit = Math.min(Number(req.query.limit || 5), 20);
  const techniqueValues = new Set(techniques.map(item => item.value));

  if (!techniqueValues.has(technique)) {
    res.status(400).json({ error: "Unknown technique" });
    return;
  }

  const rows = await exercises
    .aggregate([
      { $match: { technique } },
      { $sample: { size: Number.isFinite(limit) ? limit : 5 } }
    ])
    .toArray();

  res.json(rows.map(serialize));
});

app.post("/api/exercises", async (req, res) => {
  if (String(req.body.password || "") !== adminPassword) {
    res.status(401).json({ error: "รหัสผ่านไม่ถูกต้อง" });
    return;
  }

  const validationError = validateExercise(req.body);
  if (validationError) {
    res.status(400).json({ error: validationError });
    return;
  }

  const type = String(req.body.type).trim();
  const doc = {
    technique: String(req.body.technique).trim(),
    type,
    question: String(req.body.question).trim(),
    answer: String(req.body.answer).trim(),
    explanation: String(req.body.explanation || "").trim(),
    createdAt: new Date()
  };

  if (type === "radio") {
    doc.options = String(req.body.options)
      .split("\n")
      .map(option => option.trim())
      .filter(Boolean);
  } else {
    doc.placeholder = String(req.body.placeholder || "").trim();
  }

  const result = await exercises.insertOne(doc);
  res.status(201).json({ id: String(result.insertedId) });
});

app.post("/api/attempts", async (req, res) => {
  const exerciseId = String(req.body.exerciseId || "").trim();
  const technique = String(req.body.technique || "").trim();
  const type = String(req.body.type || "").trim();
  const response = String(req.body.response ?? "").trim();
  const expectedAnswer = String(req.body.expectedAnswer ?? "").trim();
  const correct = Boolean(req.body.correct);

  if (!exerciseId || !technique || !type) {
    res.status(400).json({ error: "Missing attempt data" });
    return;
  }

  const exercise = ObjectId.isValid(exerciseId)
    ? await exercises.findOne({ _id: ObjectId.createFromHexString(exerciseId) })
    : null;
  const result = await attempts.insertOne({
    exerciseId,
    technique,
    type,
    question: exercise?.question || String(req.body.question || "").trim(),
    response,
    expectedAnswer,
    correct,
    userAgent: req.get("user-agent") || "",
    answeredAt: new Date()
  });

  res.status(201).json({ id: String(result.insertedId) });
});

app.get("/api/attempts/summary", async (req, res) => {
  const technique = String(req.query.technique || "").trim();
  const match = technique ? { technique } : {};
  const rows = await attempts
    .aggregate([
      { $match: match },
      {
        $group: {
          _id: "$exerciseId",
          technique: { $first: "$technique" },
          question: { $first: "$question" },
          attempts: { $sum: 1 },
          correct: { $sum: { $cond: ["$correct", 1, 0] } }
        }
      },
      {
        $project: {
          _id: 0,
          exerciseId: "$_id",
          technique: 1,
          question: 1,
          attempts: 1,
          correct: 1,
          incorrect: { $subtract: ["$attempts", "$correct"] },
          correctRate: {
            $cond: [{ $eq: ["$attempts", 0] }, 0, { $divide: ["$correct", "$attempts"] }]
          }
        }
      },
      { $sort: { correctRate: 1, attempts: -1 } }
    ])
    .toArray();

  res.json(rows);
});

connectDatabase()
  .then(() => {
    app.listen(port, () => {
      console.log(`Testing Techniques Lab running at http://127.0.0.1:${port}`);
    });
  })
  .catch(error => {
    console.error("Cannot connect to MongoDB", error);
    process.exit(1);
  });
