document.addEventListener("DOMContentLoaded", function () {
  console.log("Dashboard do doador carregado!");

  const donateButton = document.querySelector(".donate-button");
  const cardButtons = document.querySelectorAll(".card-button");
  const viewAllButtons = document.querySelectorAll(".view-all-button");
  const causeButtons = document.querySelectorAll(".cause-button");
  const navItems = document.querySelectorAll(".nav-item");
  const logoutButton = document.querySelector(".logout-button");

  if (donateButton) {
    donateButton.addEventListener("click", function () {
      alert("Funcionalidade de doação - Em demonstração");
      showLoading(this);
    });
  }

  cardButtons.forEach((button) => {
    button.addEventListener("click", function () {
      const cardType = this.closest(".card").classList[1];
      alert(`Navegando para ${cardType} - Página em demonstração`);
      showLoading(this);
    });
  });

  viewAllButtons.forEach((button) => {
    button.addEventListener("click", function () {
      const section = this.closest("section").classList[0];
      alert(`Expandindo ${section} - Em demonstração`);
      showLoading(this);
    });
  });

  causeButtons.forEach((button) => {
    button.addEventListener("click", function () {
      const causeName =
        this.closest(".cause-card").querySelector("h3").textContent;
      alert(`Apoiando causa: ${causeName} - Em demonstração`);
      showLoading(this);
    });
  });

  navItems.forEach((item) => {
    item.addEventListener("click", function (e) {
      if (this.getAttribute("href") === "#") {
        e.preventDefault();
      }

      navItems.forEach((nav) => nav.classList.remove("active"));
      this.classList.add("active");

      const pageName = this.querySelector("span").textContent;
      console.log(`Navegando para: ${pageName}`);
    });
  });

  if (logoutButton) {
    logoutButton.addEventListener("click", function (e) {
      e.preventDefault();
      if (confirm("Deseja sair da conta?")) {
        alert("Redirecionando para página inicial...");
        window.location.href = this.getAttribute("href");
      }
    });
  }

  const causeCards = document.querySelectorAll(".cause-card");
  causeCards.forEach((card) => {
    card.addEventListener("mouseenter", function () {
      this.style.transform = "translateY(-5px)";
    });

    card.addEventListener("mouseleave", function () {
      this.style.transform = "translateY(0)";
    });
  });

  function showLoading(button) {
    const originalText = button.innerHTML;
    button.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Carregando...';
    button.disabled = true;

    setTimeout(() => {
      button.innerHTML = originalText;
      button.disabled = false;
    }, 1500);
  }

  function animateProgressBars() {
    const progressBars = document.querySelectorAll(".progress-fill");
    progressBars.forEach((bar) => {
      const currentWidth = bar.style.width;
      bar.style.width = "0%";

      setTimeout(() => {
        bar.style.width = currentWidth;
        bar.style.transition = "width 1s ease-in-out";
      }, 100);
    });
  }

  setTimeout(animateProgressBars, 500);

  console.log("Dashboard do doador inicializado!");
});
