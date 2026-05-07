document.addEventListener("DOMContentLoaded", function () {
  const logoutBtn = document.querySelector(".logout");
  const loginLink = document.querySelector(".login-link");
  const isLoggedIn = localStorage.getItem("isLoggedIn") === "true";
  if (loginLink && logoutBtn) {
    loginLink.style.display = isLoggedIn ? "none" : "inline-flex";
    logoutBtn.style.display = isLoggedIn ? "inline-flex" : "none";
  }
  if (logoutBtn) logoutBtn.addEventListener("click", () => window.location.href = "logout.html");
});
