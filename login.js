const loginForm = document.getElementById("loginForm");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const rememberInput = document.getElementById("remember");
const loginBtn = document.getElementById("loginBtn");
const messageEl = document.getElementById("loginMessage");

const DAYLY_LOGIN_KEY = "daylySavedEmail";
const DAYLY_USER_KEY = "daylyUser";
const DAYLY_SESSION_KEY = "daylySession";

// If already logged in, skip login page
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

function loadSavedEmail() {
  const savedEmail = localStorage.getItem(DAYLY_LOGIN_KEY);
  if (savedEmail) {
    emailInput.value = savedEmail;
    rememberInput.checked = true;
  }
}

function saveRememberChoice(email, shouldRemember) {
  if (shouldRemember) {
    localStorage.setItem(DAYLY_LOGIN_KEY, email);
  } else {
    localStorage.removeItem(DAYLY_LOGIN_KEY);
  }
}

function getRegisteredUser() {
  const raw = localStorage.getItem(DAYLY_USER_KEY);
  if (!raw) return null;
  try {
    return JSON.parse(raw);
  } catch (error) {
    console.error("Failed to parse user data", error);
    return null;
  }
}

async function handleLogin(event) {
  event.preventDefault();
  clearMessage();

  const email = emailInput.value.trim();
  const password = passwordInput.value;

  if (!email || !password) {
    showMessage("Please fill in both email and password.", "error");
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

  const registeredUser = getRegisteredUser();
  if (!registeredUser) {
    showMessage("No account found. Please sign up first.", "error");
    return;
  }

  if (registeredUser.email !== email || registeredUser.password !== password) {
    showMessage("Incorrect email or password.", "error");
    return;
  }

  loginBtn.disabled = true;
  loginBtn.textContent = "Logging in...";

  try {
    await new Promise((resolve) => setTimeout(resolve, 600));

    saveRememberChoice(email, rememberInput.checked);
    localStorage.setItem(DAYLY_SESSION_KEY, "true");
    showMessage("Login successful. Redirecting...", "success");

    window.location.href = "index.html";
  } catch (error) {
    showMessage("Unable to log in right now. Please try again.", "error");
  } finally {
    loginBtn.disabled = false;
    loginBtn.textContent = "Log In";
  }
}

loadSavedEmail();
loginForm.addEventListener("submit", handleLogin);
