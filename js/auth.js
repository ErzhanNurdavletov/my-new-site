document.addEventListener("DOMContentLoaded", () => {
  const user = localStorage.getItem("user");

  // === Если пользователь не вошёл и не на login/register — перенаправляем ===
  const authPages = ["login.html", "register.html"];
  const isAuthPage = authPages.some(page => window.location.pathname.endsWith(page));

  if (!user && !isAuthPage) {
    window.location.href = "login.html";
    return;
  }

  // === Если вошёл и находится на login/register — на главную ===
  if (user && isAuthPage) {
    window.location.href = "index.html";
    return;
  }

  // === ЛОГИН ===
  const loginForm = document.getElementById("login-form");
  if (loginForm) {
    loginForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const email = document.getElementById("login-email").value.trim();
      const password = document.getElementById("login-password").value.trim();

      const savedUser = JSON.parse(localStorage.getItem("registeredUser"));
      if (savedUser && savedUser.email === email && savedUser.password === password) {
        localStorage.setItem("user", email);
        window.location.href = "index.html";
      } else {
        alert("Неверный email или пароль!");
      }
    });
  }

  // === РЕГИСТРАЦИЯ ===
  const registerForm = document.getElementById("register-form");
  if (registerForm) {
    registerForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const email = document.getElementById("reg-email").value.trim();
      const password = document.getElementById("reg-password").value.trim();

      if (!email || !password) {
        alert("Введите email и пароль!");
        return;
      }

      localStorage.setItem("registeredUser", JSON.stringify({ email, password }));
      alert("Регистрация успешна! Теперь войдите.");
      window.location.href = "login.html";
    });
  }

  // === ВЫХОД ===
  const logoutLink = document.getElementById("logout-link");
  if (logoutLink) {
    logoutLink.addEventListener("click", (e) => {
      e.preventDefault();
      localStorage.removeItem("user");
      window.location.href = "login.html";
    });
  }

  // === Приветствие на главной ===
  const welcomeText = document.getElementById("welcome-text");
  if (welcomeText && user) {
    welcomeText.textContent = `Вы вошли как ${user}`;
  }
});
