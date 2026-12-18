const AUTH_STORAGE_KEY = "bookshelfAuthUser";
const homeUrl = new URL("/project-bookshelf/index.html?menu=open", window.location.origin).href;

const form = document.querySelector("#auth-form");
const nameGroup = document.querySelector("#name-field-group");
const nameInput = document.querySelector("#auth-name");
const emailInput = document.querySelector("#auth-email");
const passwordInput = document.querySelector("#auth-password");
const submitBtn = document.querySelector("#auth-submit-btn");
const errorEl = document.querySelector("#auth-error");
const modeSignupBtn = document.querySelector("#mode-signup-btn");
const modeSigninBtn = document.querySelector("#mode-signin-btn");

let mode = "signup";

function setMode(nextMode) {
  mode = nextMode;
  const isSignup = mode === "signup";

  if (nameGroup) nameGroup.hidden = !isSignup;
  if (submitBtn) submitBtn.textContent = isSignup ? "SIGN UP" : "SIGN IN";
  modeSignupBtn?.classList.toggle("is-active", isSignup);
  modeSigninBtn?.classList.toggle("is-active", !isSignup);
  if (errorEl) {
    errorEl.hidden = true;
    errorEl.textContent = "";
  }
}

modeSignupBtn?.addEventListener("click", () => setMode("signup"));
modeSigninBtn?.addEventListener("click", () => setMode("signin"));

function showError(message) {
  if (!errorEl) return;
  errorEl.textContent = message;
  errorEl.hidden = false;
}

form?.addEventListener("submit", (event) => {
  event.preventDefault();

  const name = nameInput?.value.trim() || "";
  const email = emailInput?.value.trim() || "";
  const password = passwordInput?.value.trim() || "";

  if (mode === "signup" && !name) {
    showError("Please enter your name.");
    nameInput?.focus();
    return;
  }

  if (!email || !email.includes("@")) {
    showError("Please enter a valid email address.");
    emailInput?.focus();
    return;
  }

  if (!password || password.length < 4) {
    showError("Please enter a password (min 4 characters).");
    passwordInput?.focus();
    return;
  }

  const derivedName =
    name || email.split("@")[0]?.replace(/[._-]/g, " ") || "Stephen";
  const formattedName =
    derivedName.charAt(0).toUpperCase() + derivedName.slice(1);

  localStorage.setItem(
    AUTH_STORAGE_KEY,
    JSON.stringify({
      loggedIn: true,
      name: formattedName,
      email,
    }),
  );

  window.location.href = homeUrl;
});
