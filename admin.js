const passwordForm = document.getElementById("passwordForm");
const passwordInput = document.getElementById("adminPassword");
const verifiedPassword = document.getElementById("verifiedPassword");
const passwordFeedback = document.getElementById("passwordFeedback");
const form = document.getElementById("exerciseForm");
const exerciseFields = document.getElementById("exerciseFields");
const questionType = document.getElementById("questionType");
const optionsField = document.getElementById("optionsField");
const placeholderField = document.getElementById("placeholderField");
const feedback = document.getElementById("formFeedback");

function updateFields() {
  const isRadio = questionType.value === "radio";
  optionsField.style.display = isRadio ? "block" : "none";
  placeholderField.style.display = isRadio ? "none" : "block";
}

function showFeedback(message, ok) {
  feedback.className = `feedback ${ok ? "correct" : "incorrect"}`;
  feedback.textContent = message;
}

function showPasswordFeedback(message, ok) {
  passwordFeedback.className = `feedback ${ok ? "correct" : "incorrect"}`;
  passwordFeedback.textContent = message;
}

questionType.addEventListener("change", updateFields);
updateFields();

passwordForm.addEventListener("submit", async event => {
  event.preventDefault();

  try {
    const response = await fetch("/api/admin/verify", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password: passwordInput.value })
    });
    const data = await response.json();

    if (!response.ok) {
      showPasswordFeedback(data.error || "รหัสผ่านไม่ถูกต้อง", false);
      return;
    }

    verifiedPassword.value = passwordInput.value;
    exerciseFields.disabled = false;
    passwordInput.disabled = true;
    passwordForm.querySelector("button").disabled = true;
    showFeedback("ตรวจสอบรหัสผ่านผ่านแล้ว สามารถเพิ่มแบบฝึกหัดได้", true);
  } catch (error) {
    showPasswordFeedback("เชื่อมต่อ server ไม่ได้ กรุณาเปิดผ่าน Node server", false);
  }
});

form.addEventListener("submit", async event => {
  event.preventDefault();
  const payload = Object.fromEntries(new FormData(form));

  try {
    const response = await fetch("/api/exercises", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });
    const data = await response.json();

    if (!response.ok) {
      showFeedback(data.error || "บันทึกไม่สำเร็จ", false);
      return;
    }

    form.reset();
    verifiedPassword.value = passwordInput.value;
    updateFields();
    showFeedback(`บันทึกแบบฝึกหัดเรียบร้อยแล้ว ID: ${data.id}`, true);
  } catch (error) {
    showFeedback("เชื่อมต่อ server ไม่ได้ กรุณาเปิดผ่าน Node server", false);
  }
});
