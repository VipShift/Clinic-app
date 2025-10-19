document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("applicationForm");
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
      fullname: form.fullname.value.trim(),
      phone: form.phone.value.trim(),
      problem: form.problem.value.trim(),
    };

    try {
      const response = await fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      const result = await response.json();

      if (result.success) {
        showMessage("Заявка успешно отправлена!", "success");
        form.reset();
      } else {
        showMessage(
          `Ошибка: ${result.error || "Не удалось отправить заявку"}`,
          "error"
        );
      }
    } catch (err) {
      showMessage("Ошибка при отправке заявки", "error");
      console.error(err);
    }
  });
});
