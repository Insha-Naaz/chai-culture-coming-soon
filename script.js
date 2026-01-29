// -----------------------------
// Chai Culture - Coming Soon JS
// -----------------------------

document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("signupForm");
  const emailInput = form.querySelector("input");

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const email = emailInput.value.trim();

    // Basic email validation
    if (!isValidEmail(email)) {
      alert("Please enter a valid email address.");
      return;
    }

    // Simulated successful submission
    alert(
      "Thank you for joining Chai Culture!\n\nWe’ll notify you as soon as we launch."
    );

    // Reset input field
    emailInput.value = "";
  });
});

// -----------------------------
// Utility Functions
// -----------------------------
function isValidEmail(email) {
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailPattern.test(email);
}
