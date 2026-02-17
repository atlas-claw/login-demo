const form = document.getElementById("loginForm");
const feedback = document.getElementById("feedback");

const VALID_USER = "demo";
const VALID_PASS = "password123";

const renderMessage = (type, message) => {
  feedback.className = "feedback";
  if (type === "error") {
    feedback.classList.add("feedback--error");
  }
  if (type === "success") {
    feedback.classList.add("feedback--success");
  }
  feedback.innerHTML = message;
};

const resetMessage = () => {
  feedback.className = "feedback";
  feedback.textContent = "";
};

const simulateRedirect = () => {
  let remaining = 5;
  renderMessage(
    "success",
    `Bienvenido, redirigiendo en <strong>${remaining}</strong> segundos...`
  );
  const interval = setInterval(() => {
    remaining -= 1;
    if (remaining <= 0) {
      clearInterval(interval);
      renderMessage(
        "success",
        "Sesión iniciada 🎉 Puedes cerrar esta ventana o continuar navegando."
      );
    } else {
      renderMessage(
        "success",
        `Acceso confirmado. Redirigiendo en <strong>${remaining}</strong>...`
      );
    }
  }, 1000);
};

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const formData = new FormData(form);
  const username = formData.get("username")?.trim();
  const password = formData.get("password");

  if (!username || !password) {
    renderMessage("error", "Completa todos los campos.");
    return;
  }

  if (username === VALID_USER && password === VALID_PASS) {
    form.reset();
    simulateRedirect();
  } else {
    renderMessage("error", "Credenciales inválidas. Intenta nuevamente.");
  }
});

form.addEventListener("input", () => {
  if (feedback.classList.contains("feedback--error")) {
    resetMessage();
  }
});
