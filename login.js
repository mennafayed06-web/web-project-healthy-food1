document.addEventListener("DOMContentLoaded", function () {
    const loginBtn = document.querySelector(".signup-btn");
    const skipBtn = document.querySelector(".skip-btn");
    const nameInput = document.querySelector("input[type='text']");
    const emailInput = document.querySelector("input[type='email']");
    const passwordInput = document.querySelector("input[type='password']");
    const message = document.createElement("p");
    message.style.cssText = "text-align:center;margin-top:10px";
    loginBtn.parentElement.appendChild(message);
    loginBtn.addEventListener("click", function (e) {
        e.preventDefault();
        const name = nameInput.value.trim();
        const email = emailInput.value.trim();
        const password = passwordInput.value.trim();
        if (!name || !email || !password) {
            message.style.color = "orange";
            message.textContent = "Please fill all fields";
            return;
        }
        if (name.length < 3 || password.length < 8 || !/^[^\s@]+@[^\s@]+\.(com|net|org|edu|gov|io|co|eg)$/i.test(email)) {
            message.style.color = "red";
            message.textContent = "Invalid name, email, or password";
            return;
        }
        message.style.color = "green";
        message.textContent = "Login successful";
        localStorage.setItem("isLoggedIn", "true");
        setTimeout(() => window.location.href = "index.html", 500);
    });
    if (skipBtn) skipBtn.addEventListener("click", () => { localStorage.setItem("isLoggedIn", "false"); window.location.href = "index.html"; });
});
