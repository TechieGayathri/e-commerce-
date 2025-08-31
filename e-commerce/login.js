let isLogin = true; // default mode = Login

const title = document.getElementById("title");
const nameField = document.getElementById("nameField");
const toggleBtn = document.getElementById("toggleBtn");
const actionBtn = document.getElementById("actionBtn");

// Toggle between Login & Signup
toggleBtn.onclick = function () {
  if (isLogin) {
    // Switch to Sign Up
    isLogin = false;
    title.innerText = "Sign Up";
    nameField.style.display = "block";
    toggleBtn.innerText = "Switch to Login";
    actionBtn.innerText = "Sign Up";
  } else {
    // Switch to Login
    isLogin = true;
    title.innerText = "Login";
    nameField.style.display = "none";
    toggleBtn.innerText = "Switch to Sign Up";
    actionBtn.innerText = "Login";
  }
};

// Handle form submission
document.getElementById("authForm").addEventListener("submit", function(e) {
  e.preventDefault();

  if (isLogin) {
    alert("Login successful! Redirecting to home...");
  } else {
    alert("Account created successfully! Redirecting to home...");
  }

  // Redirect after alert
  window.location.href = "index.html";
});

