document.addEventListener("DOMContentLoaded", () => {
  const form = document.querySelector(".contact__container form");
  if (!form) return;

  const nameInput = document.getElementById("name");
  const emailInput = document.getElementById("email");
  const messageInput = document.getElementById("message");

  const inputs = [nameInput, emailInput, messageInput];

  const validators = {
    name(value) {
      if (!value) return "El nombre es obligatorio.";
      if (value.length < 3)
        return "El nombre debe tener al menos 3 caracteres.";
      return "";
    },
    email(value) {
      if (!value) return "El email es obligatorio.";

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(value)) return "Ingresá un email válido.";
      return "";
    },
    message(value) {
      if (!value) return "El comentario es obligatorio.";
      if (value.length < 10)
        return "El comentario debe tener al menos 10 caracteres.";
      return "";
    },
  };

  function showError(input, message) {
    const group = input.closest(".form__group");
    if (!group) return;

    let errorEl = group.querySelector(".form__error");

    if (!errorEl) {
      errorEl = document.createElement("p");
      errorEl.classList.add("form__error");
      group.appendChild(errorEl);
    }

    errorEl.textContent = message;
    input.classList.add("error");
  }

  function clearError(input) {
    const group = input.closest(".form__group");
    if (!group) return;

    const errorEl = group.querySelector(".form__error");
    if (errorEl) {
      errorEl.textContent = "";
    }

    input.classList.remove("error");
  }

  function validateField(input) {
    const id = input.id;
    const value = input.value.trim();

    let errorMessage = "";

    if (id === "name") errorMessage = validators.name(value);
    if (id === "email") errorMessage = validators.email(value);
    if (id === "message") errorMessage = validators.message(value);

    if (errorMessage) {
      showError(input, errorMessage);
      return false;
    } else {
      clearError(input);
      return true;
    }
  }

  inputs.forEach((input) => {
    input.addEventListener("blur", () => validateField(input));
    input.addEventListener("input", () => validateField(input));
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    let formIsValid = true;

    inputs.forEach((input) => {
      const isValid = validateField(input);
      if (!isValid) formIsValid = false;
    });

    if (formIsValid) {
      alert("¡Mensaje enviado exitosamente!");
      form.reset();
      inputs.forEach((input) => clearError(input));
    }
  });
});
