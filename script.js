const form = document.getElementById("contactForm");
const fields = ["name", "email", "phone", "topic", "message"];
const progressBar = document.getElementById("progressBar");
const msgCount = document.getElementById("msgCount");
const submitBtn = document.getElementById("submitBtn");
const successMsg = document.getElementById("success");

const rules = {
  name: v => /^[A-Za-zА-Яа-яІіЇїЄєҐґ\s-]{2,}$/.test(v),
  email: v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v),
  phone: v => /^\+380\d{9}$/.test(v),
  topic: v => v !== "",
  message: v => v.length >= 20 && v.length <= 500
};

const messages = {
  name: "Ім'я має містити мінімум 2 літери",
  email: "Невірний формат email",
  phone: "Телефон має бути у форматі +380XXXXXXXXX",
  topic: "Оберіть тему",
  message: "Повідомлення 20–500 символів"
};

function debounce(fn, delay = 300) {
  let t;
  return (...args) => {
    clearTimeout(t);
    t = setTimeout(() => fn(...args), delay);
  };
}

function validateField(id) {
  const el = document.getElementById(id);
  const val = el.value.trim();
  const valid = rules[id](val);
  const error = el.parentElement.querySelector(".error");
  const icon = el.parentElement.querySelector(".icon");

  if (id === "message") msgCount.textContent = val.length;

  el.classList.toggle("valid", valid);
  el.classList.toggle("invalid", !valid);
  error.textContent = valid ? "" : messages[id];
  icon.textContent = valid ? "✓" : "✗";

  icon.style.opacity = 1;
  icon.style.transform = "scale(1.2)";
  setTimeout(() => icon.style.transform = "scale(1)", 150);

  updateProgress();
}

function updateProgress() {
  const validCount = fields.filter(id => 
    document.getElementById(id).classList.contains("valid")
  ).length;
  const percent = (validCount / fields.length) * 100;
  progressBar.style.width = percent + "%";
  submitBtn.disabled = percent !== 100;
}

fields.forEach(id => {
  document.getElementById(id).addEventListener("input", debounce(() => validateField(id)));
});

form.addEventListener("submit", e => {
  e.preventDefault();
  submitBtn.classList.add("loading");
  submitBtn.textContent = "Відправка...";

  setTimeout(() => {
    submitBtn.classList.remove("loading");
    submitBtn.textContent = "Відправити";
    successMsg.textContent = "Форму успішно відправлено!";
    form.reset();
    progressBar.style.width = "0%";
    msgCount.textContent = "0";
    fields.forEach(id => {
      const el = document.getElementById(id);
      el.classList.remove("valid", "invalid");
      el.parentElement.querySelector(".icon").style.opacity = 0;
    });
  }, 1000);
});
