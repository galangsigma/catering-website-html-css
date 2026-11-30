var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateLogin() {
  var email = document.getElementById("email").value;
  var password = document.getElementById("password").value;

  if (!emailPattern.test(email)) {
    alert("Please enter a valid email address.");
    return false;
  }

  if (password.trim() === "") {
    alert("Please enter your password.");
    return false;
  }

  window.location.href = "index.html";
  return false;
}

function validateRegister() {
  var email = document.getElementById("email").value;
  var password = document.getElementById("password").value;
  var confirmPassword = document.getElementById("confirm-password").value;

  if (!emailPattern.test(email)) {
    alert("Please enter a valid email address.");
    return false;
  }

  if (password.trim() === "") {
    alert("Please enter your password.");
    return false;
  }

  if (password !== confirmPassword) {
    alert("Passwords do not match.");
    return false;
  }

  alert("Account registration successful!");
  window.location.href = "login.html";
  return false;
}
