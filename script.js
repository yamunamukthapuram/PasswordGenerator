// DOM Elements
const passwordOutput = document.getElementById("passwordOutput");
const lengthRange = document.getElementById("lengthRange");
const lengthValue = document.getElementById("lengthValue");
const lowercase = document.getElementById("lowercase");
const uppercase = document.getElementById("uppercase");
const numbers = document.getElementById("numbers");
const symbols = document.getElementById("symbols");
const generateBtn = document.getElementById("generateBtn");
const copyBtn = document.getElementById("copyBtn");
const toggleVisibility = document.getElementById("toggleVisibility");
const clearGenerated = document.getElementById("clearGenerated");
const strengthBar = document.getElementById("strengthBar");
const strengthFeedback = document.getElementById("strengthFeedback");
const historyList = document.getElementById("historyList");
const darkModeToggle = document.getElementById("darkModeToggle");

let passwordHistory = [];

// Character pools
const chars = {
  lower: "abcdefghijklmnopqrstuvwxyz",
  upper: "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
  number: "0123456789",
  symbol: "!@#$%^&*()_+{}[]<>?,./"
};

// Update slider value
lengthRange.addEventListener("input", () => {
  lengthValue.textContent = lengthRange.value;
});

// Generate Password
function generatePassword() {
  let charSet = "";
  if (lowercase.checked) charSet += chars.lower;
  if (uppercase.checked) charSet += chars.upper;
  if (numbers.checked) charSet += chars.number;
  if (symbols.checked) charSet += chars.symbol;

  if (!charSet) {
    alert("Please select at least one character type.");
    return "";
  }

  let password = "";
  for (let i = 0; i < lengthRange.value; i++) {
    password += charSet[Math.floor(Math.random() * charSet.length)];
  }

  passwordOutput.value = password;
  clearGenerated.style.display = "inline"; // Show the delete "X"
  updateStrength(password);
  updateHistory(password);
  saveSettings();
  return password;
}

// Update strength
function updateStrength(password) {
  let score = 0;
  if (password.length >= 8) score += 25;
  if (/[A-Z]/.test(password)) score += 25;
  if (/[0-9]/.test(password)) score += 25;
  if (/[^A-Za-z0-9]/.test(password)) score += 25;

  strengthBar.value = score;

  if (score < 50) {
    strengthFeedback.textContent = "Strength: Weak – Add more length or symbols.";
  } else if (score < 75) {
    strengthFeedback.textContent = "Strength: Fair – Consider adding uppercase and numbers.";
  } else {
    strengthFeedback.textContent = "Strength: Strong – Good job! Secure password.";
  }
}

// Copy password
copyBtn.addEventListener("click", () => {
  if (!passwordOutput.value) return;
  navigator.clipboard.writeText(passwordOutput.value);
  alert("Password copied to clipboard!");
});

// Clear generated password
clearGenerated.addEventListener("click", () => {
  passwordOutput.value = "";
  clearGenerated.style.display = "none";
});

// Toggle Show / Hide
toggleVisibility.addEventListener("click", () => {
  if (toggleVisibility.textContent === "Show") {
    passwordOutput.type = "text";
    toggleVisibility.textContent = "Hide";
  } else {
    passwordOutput.type = "password";
    toggleVisibility.textContent = "Show";
  }
});

// Update history
function updateHistory(password) {
  passwordHistory.unshift(password);
  if (passwordHistory.length > 5) passwordHistory.pop();
  renderHistory();
}

// Render history list
function renderHistory() {
  historyList.innerHTML = "";
  passwordHistory.forEach((pwd, index) => {
    const li = document.createElement("li");

    // Password Text
    const pwdSpan = document.createElement("span");
    pwdSpan.textContent = pwd;
    pwdSpan.addEventListener("click", () => {
      navigator.clipboard.writeText(pwd);
      alert("Copied password from history!");
    });

    // Delete Button
    const deleteBtn = document.createElement("span");
    deleteBtn.textContent = "✖";
    deleteBtn.classList.add("delete-btn");
    deleteBtn.addEventListener("click", (e) => {
      e.stopPropagation(); // Prevent click on password text
      passwordHistory.splice(index, 1);
      renderHistory();
    });

    li.appendChild(pwdSpan);
    li.appendChild(deleteBtn);
    historyList.appendChild(li);
  });
}

// Save settings to LocalStorage
function saveSettings() {
  const settings = {
    length: lengthRange.value,
    lowercase: lowercase.checked,
    uppercase: uppercase.checked,
    numbers: numbers.checked,
    symbols: symbols.checked,
    darkMode: document.body.classList.contains("dark")
  };
  localStorage.setItem("passwordSettings", JSON.stringify(settings));
}

// Load settings
function loadSettings() {
  const saved = JSON.parse(localStorage.getItem("passwordSettings"));
  if (saved) {
    lengthRange.value = saved.length;
    lengthValue.textContent = saved.length;
    lowercase.checked = saved.lowercase;
    uppercase.checked = saved.uppercase;
    numbers.checked = saved.numbers;
    symbols.checked = saved.symbols;
    if (saved.darkMode) {
      document.body.classList.add("dark");
      darkModeToggle.checked = true;
    }
  }
}

// Dark mode toggle
darkModeToggle.addEventListener("change", () => {
  document.body.classList.toggle("dark");
  saveSettings();
});

// Generate password on button click
generateBtn.addEventListener("click", generatePassword);

// Initialize
loadSettings();
