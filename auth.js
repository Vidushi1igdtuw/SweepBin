// "Database" key in localStorage
const USERS_KEY = "smarthome_users";

// helper: get users array
function loadUsers() {
const data = localStorage.getItem(USERS_KEY);
if (!data) return [];
try {
return JSON.parse(data);
} catch {
return [];
}
}

// helper: save users array
function saveUsers(users) {
localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

// SIGNUP + LOGIN
document.addEventListener("DOMContentLoaded", () => {
// SIGNUP
const signupForm = document.getElementById("signup-form");
if (signupForm) {
signupForm.addEventListener("submit", (e) => {
e.preventDefault();
  const name = document.getElementById("signup-name").value.trim();
  const email = document.getElementById("signup-email").value.trim();
  const pass = document.getElementById("signup-password").value;
  const confirm = document.getElementById("signup-confirm").value;

  if (pass !== confirm) {
    alert("Passwords do not match.");
    return;
  }

  const users = loadUsers();
  const exists = users.find(
    (u) => u.email.toLowerCase() === email.toLowerCase()
  );
  if (exists) {
    alert("User with this email already exists. Try logging in.");
    return;
  }

  users.push({ name, email, password: pass });
  saveUsers(users);
  alert("Signup successful! You can now login.");
  window.location.href = "login.html";
});
}

// LOGIN
const loginForm = document.getElementById("login-form");
if (loginForm) {
loginForm.addEventListener("submit", (e) => {
e.preventDefault();
  const email = document.getElementById("login-email").value.trim();
  const pass = document.getElementById("login-password").value;

  const users = loadUsers();
  const user = users.find(
    (u) =>
      u.email.toLowerCase() === email.toLowerCase() &&
      u.password === pass
  );

  if (!user) {
    alert("Invalid email or password.");
    return;
  }

  // Save logged-in user for this browser session
  sessionStorage.setItem("smarthome_logged_in", user.email);
  alert("Login successful!");
  window.location.href = "about.html"; // redirect to About page
});
}
});

