// ========= ELEMENTS =========
const result = document.getElementById("result");
const lengthInput = document.getElementById("length");
const upperEl = document.getElementById("upper");
const numEl = document.getElementById("num");
const symEl = document.getElementById("sym");

const strengthText = document.getElementById("strengthText");
const charCount = document.getElementById("charCount");
const historyList = document.getElementById("history");

// ========= LOAD SETTINGS =========
lengthInput.value = localStorage.getItem("len") || 12;

// ========= RANDOM CHAR =========
function randomChar(str) {
  return str[Math.floor(Math.random() * str.length)];
}

// ========= SHUFFLE =========
function shuffle(str) {
  return str.split('').sort(() => 0.5 - Math.random()).join('');
}

// ========= GENERATE PASSWORD =========
function generate() {
  let len = Number(lengthInput.value);

  let lower = "abcdefghijklmnopqrstuvwxyz";
  let upper = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  let numbers = "0123456789";
  let symbols = "!@#$%^&*";

  let pool = lower;
  let guaranteed = "";

  if (upperEl.checked) {
    pool += upper;
    guaranteed += randomChar(upper);
  }

  if (numEl.checked) {
    pool += numbers;
    guaranteed += randomChar(numbers);
  }

  if (symEl.checked) {
    pool += symbols;
    guaranteed += randomChar(symbols);
  }

  let pass = guaranteed;

  for (let i = pass.length; i < len; i++) {
    pass += randomChar(pool);
  }

  pass = shuffle(pass);
  result.value = pass;

  updateStrength(pass);
  updateCounter(pass);
  addHistory(pass);

  localStorage.setItem("len", len);
}

// ========= STRENGTH =========
function updateStrength(pass) {
  if (!strengthText) return;

  if (pass.length < 8) {
    strengthText.innerText = "Weak";
  } else if (pass.length < 12) {
    strengthText.innerText = "Medium";
  } else {
    strengthText.innerText = "Strong";
  }
}

// ========= CHARACTER COUNT =========
function updateCounter(pass) {
  if (charCount) {
    charCount.innerText = "Characters: " + pass.length;
  }
}

// ========= COPY =========
function copyPass() {
  if (!result.value) return;

  navigator.clipboard.writeText(result.value);
}

// ========= SHOW / HIDE =========
function togglePass() {
  result.type = result.type === "password" ? "text" : "password";
}

// ========= HISTORY =========
function addHistory(pass) {
  if (!historyList) return;

  const li = document.createElement("li");
  li.innerText = pass;
  historyList.prepend(li);

  if (historyList.children.length > 5) {
    historyList.removeChild(historyList.lastChild);
  }
}

// ========= AUTO GENERATE ON CHANGE =========
[lengthInput, upperEl, numEl, symEl].forEach(el => {
  if (el) el.addEventListener("input", generate);
});

// ========= KEYBOARD =========
document.addEventListener("keydown", e => {
  if (e.key === "Enter") generate();
});

// ========= INITIAL RUN =========
generate();
