document.addEventListener("DOMContentLoaded", () => {
  const registerForm = document.getElementById("register-form");
  const loginForm = document.getElementById("login-form");
  const logoutLink = document.getElementById("logout-link");
  const welcomeText = document.getElementById("welcome-text");


  if (welcomeText) {
    const loggedIn = localStorage.getItem("loggedIn");
    const userEmail = localStorage.getItem("userEmail");

    if (loggedIn !== "true") {
      window.location.href = "login.html";
    } else {
      welcomeText.textContent = `Вы вошли как ${userEmail}`;
    }
  }


  if (registerForm) {
    registerForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const email = document.getElementById("register-email").value.trim();
      const password = document.getElementById("register-password").value.trim();

      if (!email || !password) {
        alert("Введите email и пароль");
        return;
      }


      localStorage.setItem("userEmail", email);
      localStorage.setItem("userPassword", password);
      alert("Регистрация прошла успешно!");
      window.location.href = "login.html";
    });
  }


  if (loginForm) {
    loginForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const email = document.getElementById("login-email").value.trim();
      const password = document.getElementById("login-password").value.trim();

      const savedEmail = localStorage.getItem("userEmail");
      const savedPassword = localStorage.getItem("userPassword");

      if (email === savedEmail && password === savedPassword) {
        localStorage.setItem("loggedIn", "true");
        alert("Вход выполнен!");
        window.location.href = "index.html";
      } else {
        alert("Неверный email или пароль!");
      }
    });
  }


  if (logoutLink) {
    logoutLink.addEventListener("click", () => {
      localStorage.removeItem("loggedIn");
      alert("Вы вышли из системы");
      window.location.href = "login.html";
    });
  }
});
