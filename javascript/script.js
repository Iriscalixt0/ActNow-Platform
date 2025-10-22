document.addEventListener("DOMContentLoaded", function () {
  console.log("Script principal carregado com sucesso!");

  const modalOverlay = document.getElementById("modalOverlay");
  const modalTitle = document.getElementById("modalTitle");
  const modalOptions = document.querySelector(".modal-options");
  const modalClose = document.querySelector(".modal-close");

  const modalTriggers = document.querySelectorAll(".modal-trigger");

  const modalConfig = {
    cadastro: {
      title: "Cadastrar como...",
      options: [
        {
          text: "Cadastrar como Doador",
          url: "../pages/donor-registration.html",
          description: "Quero contribuir com doações ou ajuda voluntária",
        },
        {
          text: "Cadastrar como ONG",
          url: "../pages/ong-registration.html",
          description:
            "Sou representante de uma organização sem fins lucrativos",
        },
      ],
    },
    login: {
      title: "Entrar como...",
      options: [
        {
          text: "👤 Entrar como Doador",
          url: "../pages/login-donor.html",
          description: "Acessar minha conta de doador",
        },
        {
          text: "🏢 Entrar como ONG",
          url: "../pages/login-ong.html",
          description: "Acessar minha conta institucional",
        },
      ],
    },
  };

  function openModal(type) {
    if (!modalOverlay || !modalTitle || !modalOptions) {
      console.log("Elementos do modal não encontrados");
      return;
    }

    const config = modalConfig[type];

    if (!config) {
      console.error("Tipo de modal não encontrado:", type);
      return;
    }

    modalTitle.textContent = config.title;
    modalOptions.innerHTML = "";

    config.options.forEach((option) => {
      const optionElement = document.createElement("a");
      optionElement.href = option.url;
      optionElement.className = "modal-option";
      optionElement.innerHTML = `
                <strong>${option.text}</strong>
                <span>${option.description}</span>
            `;
      modalOptions.appendChild(optionElement);
    });

    modalOverlay.style.display = "flex";
    modalOverlay.classList.add("active");
    document.body.style.overflow = "hidden";
  }

  function closeModal() {
    if (!modalOverlay) return;

    modalOverlay.style.display = "none";
    modalOverlay.classList.remove("active");
    document.body.style.overflow = "";
  }

  if (modalTriggers.length > 0) {
    modalTriggers.forEach((trigger) => {
      trigger.addEventListener("click", function (e) {
        e.preventDefault();
        const modalType = this.getAttribute("data-type");
        openModal(modalType);
      });
    });

    if (modalClose) {
      modalClose.addEventListener("click", closeModal);
    }

    if (modalOverlay) {
      modalOverlay.addEventListener("click", function (e) {
        if (e.target === modalOverlay) {
          closeModal();
        }
      });
    }

    document.addEventListener("keydown", function (e) {
      if (
        e.key === "Escape" &&
        modalOverlay &&
        modalOverlay.classList.contains("active")
      ) {
        closeModal();
      }
    });
  }

  const successAlert = document.getElementById("successAlert");
  const alertTitle = document.getElementById("alertTitle");
  const alertMessage = document.getElementById("alertMessage");
  const alertLogin = document.getElementById("alertLogin");
  const alertClose = document.getElementById("alertClose");

  const donorForm = document.getElementById("form-cadastro-doador");
  const ongForm = document.getElementById("form-cadastro-ong");

  const alertConfig = {
    doador: {
      title: "Cadastro de Doador Realizado!",
      message:
        "Seu cadastro como doador foi realizado com sucesso! Agora você pode explorar causas e fazer a diferença.",
      loginUrl: "../pages/login-donor.html",
    },
    ong: {
      title: "Cadastro de ONG Realizado!",
      message:
        "Sua organização foi cadastrada com sucesso! Em até 48h úteis nossa equipe entrará em contato para validar as informações.",
      loginUrl: "../pages/login-ong.html",
    },
  };

  function showSuccessAlert(type) {
    if (!successAlert || !alertTitle || !alertMessage) {
      console.log("Elementos do alert não encontrados");
      return;
    }

    const config = alertConfig[type];

    if (!config) {
      console.error("Tipo de alert não encontrado:", type);
      return;
    }

    alertTitle.textContent = config.title;
    alertMessage.textContent = config.message;

    if (alertLogin && config.loginUrl) {
      alertLogin.onclick = function () {
        window.location.href = config.loginUrl;
      };
    }

    successAlert.classList.add("active");
    document.body.style.overflow = "hidden";
  }

  function closeSuccessAlert() {
    if (!successAlert) return;

    successAlert.classList.remove("active");
    document.body.style.overflow = "";
  }

  if (alertClose) {
    alertClose.addEventListener("click", closeSuccessAlert);
  }

  if (successAlert) {
    successAlert.addEventListener("click", function (e) {
      if (e.target === successAlert) {
        closeSuccessAlert();
      }
    });
  }

  document.addEventListener("keydown", function (e) {
    if (
      e.key === "Escape" &&
      successAlert &&
      successAlert.classList.contains("active")
    ) {
      closeSuccessAlert();
    }
  });

  function validateForm(form, type) {
    const inputs = form.querySelectorAll(
      "input[required], select[required], textarea[required]"
    );
    let isValid = true;

    form.querySelectorAll(".error-message").forEach((error) => {
      error.textContent = "";
    });

    inputs.forEach((input) => {
      if (!input.value.trim()) {
        isValid = false;
        showFieldError(input, "Este campo é obrigatório");
      } else {
        clearFieldError(input);
      }
    });

    if (type === "ong") {
      const cnpjInput = document.getElementById("input-cnpj");
      if (cnpjInput && !validateCNPJ(cnpjInput.value)) {
        isValid = false;
        showFieldError(cnpjInput, "CNPJ inválido");
      }
    }

    if (type === "doador") {
      const documentInput = document.getElementById("input-document");
      if (documentInput) {
        const documentValue = documentInput.value.replace(/\D/g, "");
        if (documentValue.length === 11 && !validateCPF(documentValue)) {
          isValid = false;
          showFieldError(documentInput, "CPF inválido");
        } else if (
          documentValue.length === 14 &&
          !validateCNPJ(documentValue)
        ) {
          isValid = false;
          showFieldError(documentInput, "CNPJ inválido");
        }
      }
    }

    return isValid;
  }

  function showFieldError(input, message) {
    input.style.borderColor = "#dc3545";
    const errorElement =
      document.getElementById(input.id + "-error") || input.nextElementSibling;

    if (errorElement && errorElement.classList.contains("error-message")) {
      errorElement.textContent = message;
    }
  }

  function clearFieldError(input) {
    input.style.borderColor = "";
    const errorElement =
      document.getElementById(input.id + "-error") || input.nextElementSibling;

    if (errorElement && errorElement.classList.contains("error-message")) {
      errorElement.textContent = "";
    }
  }

  function validateCPF(cpf) {
    cpf = cpf.replace(/\D/g, "");
    return cpf.length === 11 && /^\d{11}$/.test(cpf);
  }

  function validateCNPJ(cnpj) {
    cnpj = cnpj.replace(/\D/g, "");
    return cnpj.length === 14 && /^\d{14}$/.test(cnpj);
  }

  if (donorForm) {
    donorForm.addEventListener("submit", function (e) {
      e.preventDefault();

      if (validateForm(this, "doador")) {
        setTimeout(() => {
          showSuccessAlert("doador");
          this.reset();
        }, 500);
      }
    });
  }

  if (ongForm) {
    ongForm.addEventListener("submit", function (e) {
      e.preventDefault();

      if (validateForm(this, "ong")) {
        setTimeout(() => {
          showSuccessAlert("ong");
          this.reset();
        }, 500);
      }
    });
  }

  const allForms = document.querySelectorAll(".cadastro-form");
  allForms.forEach((form) => {
    const inputs = form.querySelectorAll(
      "input[required], select[required], textarea[required]"
    );

    inputs.forEach((input) => {
      input.addEventListener("blur", function () {
        if (this.hasAttribute("required") && !this.value.trim()) {
          showFieldError(this, "Este campo é obrigatório");
        } else {
          clearFieldError(this);
        }
      });

      input.addEventListener("input", function () {
        if (this.value.trim()) {
          clearFieldError(this);
        }
      });
    });
  });

  console.log("Script carregado - Elementos encontrados:");
  console.log("- Modal Overlay:", !!modalOverlay);
  console.log("- Success Alert:", !!successAlert);
  console.log("- Donor Form:", !!donorForm);
  console.log("- ONG Form:", !!ongForm);
});
