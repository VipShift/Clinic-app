document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("loginForm");
  const messageDiv = document.getElementById("message");

  function showMessage(text, type = "error") {
    messageDiv.textContent = text;
    messageDiv.className =
      "message " + (type === "success" ? "success" : "error");
    messageDiv.style.opacity = 1;

    setTimeout(() => {
      messageDiv.style.opacity = 0;
    }, 4000);
  }

  form.addEventListener("submit", async function (event) {
    event.preventDefault();

    const data = {
      email: form.username.value.trim(),
      password: form.password.value.trim(),
    };

    if (!data.email || !data.password) {
      showMessage("Пожалуйста, заполните все поля!");
      return;
    }

    try {
      const response = await fetch("/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      const result = await response.json();

      if (result.success) {
        showMessage("Добро пожаловать!", "success");
        setTimeout(() => {
          window.location.href = "/admin";
        }, 500);
      } else {
        showMessage(
          `Ошибка: ${result.error || "Неверное имя или пароль"}`,
          "error"
        );
      }
    } catch (err) {
      showMessage("Ошибка соединения с сервером", "error");
      console.error(err);
    }
  });
});
