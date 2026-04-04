const registerForm = document.getElementById("registerForm");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const confirmInput = document.getElementById("confirmPassword");
const registerBtn = document.getElementById("registerBtn");
const messageEl = document.getElementById("registerMessage");

const DAYLY_USER_KEY = "daylyUser";
const DAYLY_SESSION_KEY = "daylySession";

// If already logged in, skip register page
if (localStorage.getItem(DAYLY_SESSION_KEY) === "true") {
  window.location.href = "index.html";
}

function showMessage(text, type) {
  messageEl.textContent = text;
  messageEl.className = `message ${type}`;
}

function clearMessage() {
  messageEl.textContent = "";
  messageEl.className = "message";
}

function validateEmail(email) {
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailPattern.test(email);
}

async function handleRegister(event) {
  event.preventDefault();
  clearMessage();

  const name = nameInput.value.trim();
  const email = emailInput.value.trim();
  const password = passwordInput.value;
  const confirmPassword = confirmInput.value;

  if (!name || !email || !password || !confirmPassword) {
    showMessage("Please fill in all fields.", "error");
    return;
  }

  if (!validateEmail(email)) {
    showMessage("Please enter a valid email address.", "error");
    return;
  }

  if (password.length < 8) {
    showMessage("Password must be at least 8 characters.", "error");
    return;
  }

  if (password !== confirmPassword) {
    showMessage("Passwords do not match.", "error");
    return;
  }

  const existingUser = localStorage.getItem(DAYLY_USER_KEY);
  if (existingUser) {
    showMessage("An account already exists on this device.", "error");
    return;
  }

  registerBtn.disabled = true;
  registerBtn.textContent = "Creating account...";

  try {
    await new Promise((resolve) => setTimeout(resolve, 600));

    const user = { name, email, password };
    localStorage.setItem(DAYLY_USER_KEY, JSON.stringify(user));

    showMessage("Account created. Redirecting to login...", "success");
    setTimeout(() => {
      window.location.href = "login.html";
    }, 800);
  } catch (error) {
    showMessage("Unable to register right now. Please try again.", "error");
  } finally {
    registerBtn.disabled = false;
    registerBtn.textContent = "Create Account";
  }
}

registerForm.addEventListener("submit", handleRegister);
