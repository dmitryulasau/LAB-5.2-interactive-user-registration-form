// SELECTING ELEMENTS
const form = document.getElementById("registrationForm"); // Form

const username = document.getElementById("username"); // Username input
const email = document.getElementById("email"); // Email input
const password = document.getElementById("password"); // Password input
const confirmPassword = document.getElementById("confirmPassword"); // Confirm password input

const usernameError = document.getElementById("usernameError"); // Username error
const emailError = document.getElementById("emailError"); // Email error
const passwordError = document.getElementById("passwordError"); // Password error
const confirmPasswordError = document.getElementById("confirmPasswordError"); // Confirm password error

function showError(input, errorSpan, message) {
  errorSpan.textContent = message;
  input.classList.add("invalid");
  input.classList.remove("valid");
}

function clearError(input, errorSpan) {
  errorSpan.textContent = "";
  input.classList.add("valid");
  input.classList.remove("invalid");
}

function validateUsername() {
  if (username.validity.valueMissing) {
    showError(username, usernameError, "Username is required.");
    return false;
  }
  if (username.validity.tooShort) {
    showError(username, usernameError, "Username must be at least 3 characters.");
    return false;
  }
  if (username.validity.patternMismatch) {
    showError(username, usernameError, "Only letters and numbers are allowed.");
    return false;
  }
  clearError(username, usernameError);
  return true;
}

function validateEmail() {
  if (email.validity.valueMissing) {
    showError(email, emailError, "Email is required.");
    return false;
  }
  if (email.validity.typeMismatch) {
    showError(email, emailError, "Please enter a valid email.");
    return false;
  }
  clearError(email, emailError);
  return true;
}

function validatePassword() {
  if (password.validity.valueMissing) {
    showError(password, passwordError, "Password is required.");
    return false;
  }
  if (password.validity.tooShort) {
    showError(password, passwordError, "Password must be at least 8 characters.");
    return false;
  }
  if (password.validity.patternMismatch) {
    showError(password, passwordError, "Password needs an uppercase letter, a lowercase letter, and a number.");
    return false;
  }
  clearError(password, passwordError);
  return true;
}

function validateConfirmPassword() {
  if (confirmPassword.validity.valueMissing) {
    showError(confirmPassword, confirmPasswordError, "Please confirm your password.");
    return false;
  }
  if (confirmPassword.value !== password.value) {
    showError(confirmPassword, confirmPasswordError, "Passwords do not match.");
    return false;
  }
  clearError(confirmPassword, confirmPasswordError);
  return true;
}

username.addEventListener("input", validateUsername);
email.addEventListener("input", validateEmail);
confirmPassword.addEventListener("input", validateConfirmPassword);

password.addEventListener("input", function () {
  validatePassword();
  if (confirmPassword.value !== "") {
    validateConfirmPassword();
  }
});

const savedUsername = localStorage.getItem("username");

if (savedUsername) {
  username.value = savedUsername;
}

form.addEventListener("submit", function (event) {
  event.preventDefault();

  // Check all errprs
  const isUsernameValid = validateUsername();
  const isEmailValid = validateEmail();
  const isPasswordValid = validatePassword();
  const isConfirmValid = validateConfirmPassword();

  if (isUsernameValid && isEmailValid && isPasswordValid && isConfirmValid) {
    localStorage.setItem("username", username.value);
    alert("Registration successful!");

    form.reset();

    const inputs = form.querySelectorAll("input");
    for (const input of inputs) {
      input.classList.remove("valid", "invalid");
    }

    username.value = localStorage.getItem("username");
  } else {
    const firstInvalid = form.querySelector(".invalid");
    firstInvalid.focus();
  }
});
