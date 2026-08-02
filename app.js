const queryTechnique = new URLSearchParams(location.search).get("technique");
const technique = document.body.dataset.technique || queryTechnique;
const lessonTarget = 5;
const scoreTechniques = ["ep", "bva2", "bva3", "decision-table", "0-switch", "1-switch", "combinatorial", "1-wise", "2-wise"];
const totals = Object.fromEntries(scoreTechniques.map(name => [name, 5]));
const techniqueLabels = {
  ep: "Equivalence Partitioning",
  bva2: "BVA-2",
  bva3: "BVA-3",
  "decision-table": "Decision Table",
  "0-switch": "0-switch",
  "1-switch": "1-switch",
  combinatorial: "Combinatorial",
  "1-wise": "1-wise",
  "2-wise": "2-wise"
};
const techniqueLessons = {
  "decision-table": {
    description: "เทคนิคออกแบบกรณีทดสอบจากการจับคู่ระหว่างเงื่อนไขหลายตัวกับผลลัพธ์ที่ระบบต้องทำ",
    sections: [
      {
        title: "แนวคิดสำคัญ",
        items: [
          "ระบุเงื่อนไขหรือ Condition ที่มีผลต่อการตัดสินใจ",
          "ระบุผลลัพธ์หรือ Action ที่ระบบต้องทำ",
          "สร้าง rule จากชุดค่าของเงื่อนไข เช่น จริง/เท็จ แล้วตรวจว่าทุก rule มีผลลัพธ์ชัดเจน"
        ]
      },
      {
        title: "ตัวอย่าง",
        body: "ระบบให้ส่วนลดเมื่อผู้ใช้เป็นสมาชิกและยอดซื้อเกิน 1000 บาท",
        table: {
          headers: ["Condition / Result", "R1", "R2", "R3", "R4"],
          rows: [
            ["Condition: เป็นสมาชิก", "ใช่", "ใช่", "ไม่ใช่", "ไม่ใช่"],
            ["Condition: ยอดซื้อเกิน 1000 บาท", "ใช่", "ไม่ใช่", "ใช่", "ไม่ใช่"],
            ["Result", "ให้ส่วนลด", "ไม่ให้ส่วนลด", "ไม่ให้ส่วนลด", "ไม่ให้ส่วนลด"]
          ]
        }
      }
    ]
  },
  "0-switch": {
    description: "เทคนิคทดสอบ state transition โดยครอบคลุมสถานะหรือ transition เดี่ยวอย่างน้อยหนึ่งครั้ง",
    sections: [
      {
        title: "แนวคิดสำคัญ",
        items: [
          "เริ่มจากวาด state model ของระบบ",
          "เลือก transition ที่อนุญาตและไม่อนุญาตมาทดสอบ",
          "เหมาะกับการตรวจว่าการเปลี่ยนสถานะเดี่ยวทำงานถูกต้อง"
        ]
      },
      {
        title: "ตัวอย่าง",
        body: "ระบบคำสั่งซื้อมี Created -> Paid -> Shipped การทดสอบ Created -> Paid หนึ่งเส้นทางถือเป็น 0-switch เพราะตรวจ transition เดี่ยว"
      }
    ]
  },
  "1-switch": {
    description: "เทคนิคทดสอบ state transition โดยครอบคลุมคู่ของ transition ที่เกิดติดกัน",
    sections: [
      {
        title: "แนวคิดสำคัญ",
        items: [
          "สร้าง sequence ที่มี transition ต่อกันสองเส้น",
          "ช่วยเจอข้อผิดพลาดที่เกิดจากสถานะก่อนหน้ากระทบสถานะถัดไป",
          "ละเอียดกว่า 0-switch เพราะตรวจบริบทของ transition ที่เกิดติดกัน"
        ]
      },
      {
        title: "ตัวอย่าง",
        body: "จาก Created -> Paid -> Shipped ลำดับนี้เป็น 1-switch เพราะมี transition Created -> Paid และ Paid -> Shipped ต่อกัน",
        diagram: "one-switch-order"
      }
    ]
  },
  combinatorial: {
    description: "Combinatorial Testing เป็นเทคนิคการออกแบบกรณีทดสอบที่พิจารณาการผสมค่าของปัจจัย (Parameters) หลายตัว เพื่อครอบคลุมความสัมพันธ์ระหว่างข้อมูลนำเข้า อย่างไรก็ตาม การทดสอบทุกความเป็นไปได้ (Exhaustive Testing) มักทำให้จำนวนกรณีทดสอบเพิ่มขึ้นอย่างรวดเร็วเมื่อจำนวนปัจจัยหรือจำนวนค่าของแต่ละปัจจัยเพิ่มขึ้น ดังนั้น จึงมีการใช้ t-wise Testing เพื่อลดจำนวนกรณีทดสอบ โดยเลือกเฉพาะชุดข้อมูลที่ครอบคลุมการโต้ตอบของปัจจัยจำนวน t ตัว เช่น 1-wise, 2-wise (Pairwise) และ 3-wise แทนการทดสอบทุก Combination",
    sections: [
      {
        title: "หลักการ",
        items: [
          "ระบบจำนวนมากไม่ได้ผิดพลาดจากค่าเดี่ยวเพียงค่าเดียว แต่อาจผิดพลาดเมื่อค่าหลายพารามิเตอร์ถูกใช้ร่วมกัน",
          "Combinatorial testing จึงเริ่มจากการระบุพารามิเตอร์และค่าที่เป็นไปได้ของแต่ละพารามิเตอร์",
          "จากนั้นสร้างชุดทดสอบที่ครอบคลุมการผสมค่าตามระดับ coverage ที่ต้องการ เช่น 1-wise หรือ 2-wise"
        ]
      },
      {
        title: "ขั้นตอนออกแบบ",
        items: [
          "ระบุพารามิเตอร์ที่มีผลต่อพฤติกรรมของระบบ เช่น Browser, OS, Language, Payment Method",
          "กำหนดค่าที่เป็นไปได้ของแต่ละพารามิเตอร์",
          "คำนวณจำนวนชุดทดสอบทั้งหมดหากทดสอบทุก combination",
          "เลือกระดับ coverage ให้เหมาะกับความเสี่ยงและเวลาทดสอบ",
          "สร้าง test case และกำหนดผลลัพธ์ที่คาดหวังของแต่ละชุด"
        ]
      },
      {
        title: "ระดับ Coverage",
        items: [
          "1-wise ครอบคลุมค่าของแต่ละพารามิเตอร์อย่างน้อยหนึ่งครั้ง",
          "2-wise ครอบคลุมคู่ค่าระหว่างพารามิเตอร์สองตัวทุกคู่",
          "ยิ่งระดับ coverage สูง จำนวน test case มักเพิ่มขึ้น แต่ครอบคลุม interaction ได้มากขึ้น"
        ]
      },
      {
        title: "ตัวอย่าง",
        body: "ถ้ามี Browser 3 ค่า (Safari, Chrome, Firefox), OS 2 ค่า (Windows, Linux) และ Language 2 ค่า (Thai, English) การทดสอบทุก combination จะมี 3 x 2 x 2 = 12 ชุด",
        diagram: "combinatorial-matrix"
      }
    ]
  },
  "1-wise": {
    description: "เทคนิค combinatorial testing ระดับพื้นฐานที่ทำให้ค่าของแต่ละ parameter ปรากฏอย่างน้อยหนึ่งครั้ง",
    sections: [
      {
        title: "แนวคิดสำคัญ",
        items: [
          "เรียกอีกชื่อว่า each-choice coverage",
          "เหมาะกับ smoke test หรือรอบที่ต้องการจำนวน test case น้อย",
          "ข้อจำกัดคืออาจไม่ครอบคลุมข้อผิดพลาดจาก interaction ระหว่าง parameter"
        ]
      },
      {
        title: "ตัวอย่าง",
        body: "Color = Red, Blue และ Size = S, M ชุด (Red,S), (Blue,M) ครอบคลุม 1-wise เพราะทุก value ปรากฏอย่างน้อยหนึ่งครั้ง"
      }
    ]
  },
  "2-wise": {
    description: "เทคนิค pairwise testing ที่ทำให้คู่ค่าระหว่าง parameter สองตัวทุกคู่ปรากฏอย่างน้อยหนึ่งครั้ง",
    sections: [
      {
        title: "แนวคิดสำคัญ",
        items: [
          "เน้นจับข้อผิดพลาดจาก interaction ของสองปัจจัย",
          "มักให้ความคุ้มค่าดีกว่าการทดสอบทุก combination",
          "เหมาะกับระบบที่มี parameter หลายตัว เช่น Browser, OS, Language, Payment"
        ]
      },
      {
        title: "ตัวอย่าง",
        body: "ถ้ามี Browser และ OS เป็น parameter คู่เช่น Chrome-Windows, Chrome-macOS, Firefox-Windows ต้องถูกครอบคลุมในชุดทดสอบแบบ 2-wise"
      }
    ]
  }
};
let activeQuestionIds = [];

function normalizeSet(value) {
  return value
    .split(",")
    .map(v => Number(v.trim()))
    .filter(v => !Number.isNaN(v))
    .sort((a, b) => a - b);
}

function sameArray(a, b) {
  return a.length === b.length && a.every((v, i) => v === b[i]);
}

function keyFor(t) {
  return `testingLab_${t}`;
}

function getProgress(t) {
  try {
    return JSON.parse(localStorage.getItem(keyFor(t))) || {};
  } catch {
    return {};
  }
}

function saveProgress(t, p) {
  localStorage.setItem(keyFor(t), JSON.stringify(p));
}

function visibleQuestionIds() {
  if (activeQuestionIds.length) return activeQuestionIds;
  return [...document.querySelectorAll(".exercise-card")].map(card => card.dataset.question);
}

function updateLessonScore() {
  if (!technique) return;
  const p = getProgress(technique);
  const ids = visibleQuestionIds();
  const score = ids.filter(id => p[id]).length;
  const el = document.getElementById("lessonScore");
  if (el) el.textContent = `${score}/${ids.length || lessonTarget}`;
}

function setTextFeedback(feedback, correct, explanation) {
  feedback.className = `feedback ${correct ? "correct" : "incorrect"}`;
  feedback.replaceChildren();
  const title = document.createElement("strong");
  title.textContent = correct ? "✓ ถูกต้อง" : "✗ ยังไม่ถูกต้อง";
  const detail = document.createElement("span");
  detail.textContent = explanation || "";
  feedback.append(title, document.createElement("br"), detail);
}

function markCard(card, correct) {
  const feedback = card.querySelector(".feedback");
  const explanation = feedback.dataset.explanation || "";
  setTextFeedback(feedback, correct, explanation);
}

function readStudentResponse(card) {
  if (card.dataset.type === "radio") {
    const selected = card.querySelector("input[type=radio]:checked");
    return selected ? selected.value : "";
  }

  return card.querySelector(".answer-input")?.value || "";
}

async function recordAttempt(card, correct, response) {
  if (!technique) return;

  try {
    await fetch("/api/attempts", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        exerciseId: card.dataset.question,
        technique,
        type: card.dataset.type,
        question: card.querySelector("p")?.textContent || "",
        response,
        expectedAnswer: card.dataset.answer,
        correct
      })
    });
  } catch (error) {
    console.warn("Cannot record attempt", error);
  }
}

function bindExerciseChecks() {
  document.querySelectorAll(".check-answer").forEach(btn => {
    btn.addEventListener("click", () => {
      const card = btn.closest(".exercise-card");
      const type = card.dataset.type;
      const expected = card.dataset.answer;
      const response = readStudentResponse(card);
      let correct = false;

      if (type === "radio") {
        correct = response !== "" && response === expected;
      } else {
        const entered = normalizeSet(response);
        const target = normalizeSet(expected);
        correct = sameArray(entered, target);
      }

      markCard(card, correct);
      const p = getProgress(technique);
      p[card.dataset.question] = correct;
      saveProgress(technique, p);
      updateLessonScore();
      recordAttempt(card, correct, response);
    });
  });
}

function createRadioOptions(exercise, questionName) {
  const options = document.createElement("div");
  options.className = "options";

  exercise.options.forEach((optionText, index) => {
    const label = document.createElement("label");
    label.className = "option";
    const input = document.createElement("input");
    input.type = "radio";
    input.name = questionName;
    input.value = String(index);
    label.append(input, ` ${optionText}`);
    options.append(label);
  });

  return options;
}

function createSetInput(exercise) {
  const fragment = document.createDocumentFragment();
  const input = document.createElement("input");
  input.className = "answer-input";
  input.type = "text";
  input.placeholder = exercise.placeholder || "เช่น 17, 18, 60, 61";
  const small = document.createElement("small");
  small.textContent = "คั่นแต่ละค่าด้วยเครื่องหมายจุลภาค";
  fragment.append(input, small);
  return fragment;
}

function renderExercises(exercises) {
  const section = document.querySelector(".exercise-section");
  if (!section) return;

  section.querySelectorAll(".exercise-card, .exercise-status").forEach(el => el.remove());
  activeQuestionIds = exercises.map(exercise => exercise.id);

  const scoreEl = document.getElementById("lessonScore");
  if (scoreEl) scoreEl.textContent = `0/${exercises.length}`;

  exercises.forEach((exercise, index) => {
    const article = document.createElement("article");
    article.className = "exercise-card";
    article.dataset.question = exercise.id;
    article.dataset.type = exercise.type;
    article.dataset.answer = exercise.answer;

    const heading = document.createElement("h3");
    heading.textContent = `ข้อ ${index + 1}`;
    const question = document.createElement("p");
    question.textContent = exercise.question;
    article.append(heading, question);

    if (exercise.type === "radio") {
      article.append(createRadioOptions(exercise, `q_${exercise.id}`));
    } else {
      article.append(createSetInput(exercise));
    }

    const button = document.createElement("button");
    button.className = "button check-answer";
    button.textContent = "ตรวจคำตอบ";
    const feedback = document.createElement("div");
    feedback.className = "feedback";
    feedback.dataset.explanation = exercise.explanation || "";
    article.append(button, feedback);
    section.append(article);
  });

  bindExerciseChecks();
  updateLessonScore();
}

async function loadRandomExercises() {
  if (!technique) return false;

  const status = document.createElement("p");
  status.className = "exercise-status";
  status.textContent = "กำลังสุ่มแบบฝึกหัด...";
  const section = document.querySelector(".exercise-section");
  section?.append(status);

  try {
    const response = await fetch(`/api/exercises/random?technique=${encodeURIComponent(technique)}&limit=${lessonTarget}`);
    if (!response.ok) throw new Error("Cannot load exercises");
    const exercises = await response.json();
    if (!Array.isArray(exercises) || exercises.length === 0) {
      section?.querySelectorAll(".exercise-card").forEach(el => el.remove());
      activeQuestionIds = [];
      status.textContent = "ยังไม่มีแบบฝึกหัดของเทคนิคนี้ในฐานข้อมูล";
      updateLessonScore();
      return false;
    }
    renderExercises(exercises);
    return true;
  } catch (error) {
    status.textContent = "ใช้แบบฝึกหัดสำรองจากไฟล์ เนื่องจากยังเชื่อมต่อฐานข้อมูลไม่ได้";
    bindExerciseChecks();
    updateLessonScore();
    return false;
  }
}

function updateTechniqueHeader() {
  if (!technique) return;
  const label = techniqueLabels[technique] || technique;
  const lesson = techniqueLessons[technique];
  const title = document.getElementById("techniqueTitle");
  const badge = document.getElementById("techniqueBadge");
  const description = document.getElementById("techniqueDescription");
  if (title) title.textContent = label;
  if (badge) badge.textContent = label;
  if (description && lesson) description.textContent = lesson.description;
  document.title = `${label} - Testing Techniques Lab`;
  renderLessonContent(lesson);
}

function renderLessonContent(lesson) {
  const content = document.getElementById("lessonContent");
  if (!content) return;

  if (!lesson) {
    content.remove();
    return;
  }

  content.replaceChildren();
  lesson.sections.forEach(section => {
    const heading = document.createElement("h2");
    heading.textContent = section.title;
    content.append(heading);

    if (section.items) {
      const list = document.createElement("ul");
      section.items.forEach(item => {
        const li = document.createElement("li");
        li.textContent = item;
        list.append(li);
      });
      content.append(list);
    }

    if (section.body) {
      const box = document.createElement("div");
      box.className = "example-box";
      const paragraph = document.createElement("p");
      paragraph.textContent = section.body;
      box.append(paragraph);

      if (section.table) {
        const table = document.createElement("table");
        const headerRow = document.createElement("tr");
        section.table.headers.forEach(header => {
          const th = document.createElement("th");
          th.textContent = header;
          headerRow.append(th);
        });
        table.append(headerRow);

        section.table.rows.forEach(row => {
          const tr = document.createElement("tr");
          row.forEach(cell => {
            const td = document.createElement("td");
            td.textContent = cell;
            tr.append(td);
          });
          table.append(tr);
        });

        box.append(table);
      }

      if (section.diagram === "one-switch-order") {
        box.append(createOneSwitchDiagram());
      }

      if (section.diagram === "combinatorial-matrix") {
        box.append(createCombinatorialDiagram());
      }

      content.append(box);
    }
  });
}

function createSvgElement(name, attributes = {}) {
  const element = document.createElementNS("http://www.w3.org/2000/svg", name);
  Object.entries(attributes).forEach(([key, value]) => {
    element.setAttribute(key, value);
  });
  return element;
}

function createOneSwitchDiagram() {
  const svg = createSvgElement("svg", {
    class: "state-diagram",
    viewBox: "0 0 720 180",
    role: "img",
    "aria-label": "Created ไป Paid ไป Shipped เป็นลำดับ 1-switch"
  });

  const defs = createSvgElement("defs");
  const marker = createSvgElement("marker", {
    id: "arrowhead",
    markerWidth: "10",
    markerHeight: "7",
    refX: "9",
    refY: "3.5",
    orient: "auto"
  });
  marker.append(createSvgElement("polygon", {
    points: "0 0, 10 3.5, 0 7",
    fill: "#2563eb"
  }));
  defs.append(marker);
  svg.append(defs);

  const states = [
    { label: "Created", x: 110 },
    { label: "Paid", x: 360 },
    { label: "Shipped", x: 610 }
  ];

  [
    { x1: 200, x2: 270, label: "transition 1" },
    { x1: 450, x2: 520, label: "transition 2" }
  ].forEach(arrow => {
    svg.append(createSvgElement("line", {
      x1: arrow.x1,
      y1: "82",
      x2: arrow.x2,
      y2: "82",
      stroke: "#2563eb",
      "stroke-width": "4",
      "marker-end": "url(#arrowhead)"
    }));
    const text = createSvgElement("text", {
      x: String((arrow.x1 + arrow.x2) / 2),
      y: "55",
      "text-anchor": "middle",
      class: "diagram-label"
    });
    text.textContent = arrow.label;
    svg.append(text);
  });

  states.forEach(state => {
    svg.append(createSvgElement("rect", {
      x: String(state.x - 90),
      y: "46",
      width: "180",
      height: "72",
      rx: "14",
      class: "state-node"
    }));
    const text = createSvgElement("text", {
      x: String(state.x),
      y: "88",
      "text-anchor": "middle",
      class: "state-text"
    });
    text.textContent = state.label;
    svg.append(text);
  });

  const caption = createSvgElement("text", {
    x: "360",
    y: "150",
    "text-anchor": "middle",
    class: "diagram-caption"
  });
  caption.textContent = "1-switch ครอบคลุมคู่ transition: Created -> Paid และ Paid -> Shipped";
  svg.append(caption);

  return svg;
}

function createCombinatorialDiagram() {
  const svg = createSvgElement("svg", {
    class: "combo-diagram",
    viewBox: "0 0 820 640",
    role: "img",
    "aria-label": "ตัวอย่าง Combinatorial testing จาก Browser, OS และ Language รวม 12 ชุด"
  });

  const groups = [
    { title: "Browser", values: ["Safari", "Chrome", "Firefox"], x: 30, color: "#dbeafe" },
    { title: "OS", values: ["Windows", "Linux"], x: 310, color: "#dcfce7" },
    { title: "Language", values: ["Thai", "English"], x: 590, color: "#fef3c7" }
  ];

  groups.forEach(group => {
    svg.append(createSvgElement("rect", {
      x: String(group.x),
      y: "24",
      width: "200",
      height: "136",
      rx: "14",
      fill: group.color,
      stroke: "#bfdbfe",
      "stroke-width": "2"
    }));
    const title = createSvgElement("text", {
      x: String(group.x + 100),
      y: "58",
      "text-anchor": "middle",
      class: "combo-title"
    });
    title.textContent = group.title;
    svg.append(title);

    group.values.forEach((value, index) => {
      const text = createSvgElement("text", {
        x: String(group.x + 100),
        y: String(92 + index * 28),
        "text-anchor": "middle",
        class: "combo-value"
      });
      text.textContent = value;
      svg.append(text);
    });
  });

  ["3 ค่า", "x", "2 ค่า", "x", "2 ค่า", "=", "12 ชุด"].forEach((label, index) => {
    const text = createSvgElement("text", {
      x: String(145 + index * 88),
      y: "205",
      "text-anchor": "middle",
      class: index % 2 === 0 ? "combo-formula" : "combo-operator"
    });
    text.textContent = label;
    svg.append(text);
  });

  const tableX = 55;
  const tableY = 240;
  const colWidths = [86, 160, 130, 130];
  const rowHeight = 30;
  const headers = ["ชุด", "Browser", "OS", "Language"];
  const rows = [];
  ["Safari", "Chrome", "Firefox"].forEach(browser => {
    ["Windows", "Linux"].forEach(os => {
      ["Thai", "English"].forEach(language => {
        rows.push([`TC${rows.length + 1}`, browser, os, language]);
      });
    });
  });

  let x = tableX;
  headers.forEach((header, index) => {
    svg.append(createSvgElement("rect", {
      x: String(x),
      y: String(tableY),
      width: String(colWidths[index]),
      height: String(rowHeight),
      fill: "#2563eb"
    }));
    const text = createSvgElement("text", {
      x: String(x + colWidths[index] / 2),
      y: String(tableY + 20),
      "text-anchor": "middle",
      class: "combo-table-head"
    });
    text.textContent = header;
    svg.append(text);
    x += colWidths[index];
  });

  rows.forEach((row, rowIndex) => {
    let cellX = tableX;
    row.forEach((cell, colIndex) => {
      svg.append(createSvgElement("rect", {
        x: String(cellX),
        y: String(tableY + rowHeight * (rowIndex + 1)),
        width: String(colWidths[colIndex]),
        height: String(rowHeight),
        fill: rowIndex % 2 === 0 ? "#ffffff" : "#f8fafc",
        stroke: "#dbe4f0"
      }));
      const text = createSvgElement("text", {
        x: String(cellX + colWidths[colIndex] / 2),
        y: String(tableY + rowHeight * (rowIndex + 1) + 20),
        "text-anchor": "middle",
        class: "combo-table-cell"
      });
      text.textContent = cell;
      svg.append(text);
      cellX += colWidths[colIndex];
    });
  });

  return svg;
}

const resetLesson = document.getElementById("resetLesson");
if (resetLesson) {
  resetLesson.addEventListener("click", () => {
    localStorage.removeItem(keyFor(technique));
    document.querySelectorAll("input").forEach(i => {
      if (i.type === "radio") i.checked = false;
      else i.value = "";
    });
    document.querySelectorAll(".feedback").forEach(f => {
      f.className = "feedback";
      f.replaceChildren();
    });
    updateLessonScore();
  });
}

function scoreOf(t) {
  return Object.values(getProgress(t)).filter(Boolean).length;
}

scoreTechniques.forEach(t => {
  const el = document.getElementById(`${t}Score`);
  if (el) el.textContent = `${Math.min(scoreOf(t), totals[t])}/${totals[t]}`;
});

const resetAll = document.getElementById("resetScore");
if (resetAll) {
  resetAll.addEventListener("click", () => {
    scoreTechniques.forEach(t => localStorage.removeItem(keyFor(t)));
    location.reload();
  });
}

updateTechniqueHeader();
loadRandomExercises();
