const loginPopup = document.querySelector(".login-popup");
const close = document.querySelector(".close");
const loginButton = document.querySelector("#loginButton");
const loginForm = document.querySelector("#loginForm");

// Show popup when "Login" button is clicked
loginButton.addEventListener("click", function (e) {
  e.preventDefault(); // Prevent default link behavior
  loginPopup.classList.add("show");
});

// Close popup when "×" is clicked
close.addEventListener("click", function () {
  loginPopup.classList.remove("show");
  resetForm(); // Clear input fields when popup is closed
});

// Validate form on submit and make API request for login validation
loginForm.addEventListener("submit", async function (e) {
  e.preventDefault(); // Prevent form from refreshing the page

  const email = document.querySelector("#email").value.trim();
  const password = document.querySelector("#password").value.trim();

  // Validate email and password
  if (!validateEmail(email)) {
    alert("Please enter a valid email address.");
    return;
  }

  if (password === "") {
    alert("Password cannot be empty.");
    return;
  }

  try {
    // Send login data to the backend
    const response = await fetch("http://localhost:3000/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ email, password }),
    });

    const result = await response.json();

    if (result.success) {
      alert("Login successful!");
      resetForm(); // Clear the form
      loginPopup.classList.remove("show");
      window.location.href = "stats.html"; // Redirect to dashboard or main page
    } else {
      alert(result.message || "Invalid email or password. Please try again.");
    }
  } catch (error) {
    console.error("Error during login:", error);
    alert("Something went wrong. Please try again later.");
  }
});

// Helper function to validate email format
function validateEmail(email) {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email);
}

// Helper function to reset form inputs
function resetForm() {
  document.querySelector("#email").value = "";
  document.querySelector("#password").value = "";
}
