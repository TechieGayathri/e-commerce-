// Handle Contact Form Submission
document.getElementById("contactForm").addEventListener("submit", function(e) {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();

  if (name === "" || email === "" || message === "") {
    alert("Please fill out all fields.");
    return;
  }

  // Simulate sending message (you can later connect to backend or email service)
  alert("Thank you " + name + "! Your message has been sent successfully.");

  // Clear form
  document.getElementById("contactForm").reset();
});
