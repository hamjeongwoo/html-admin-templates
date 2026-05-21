(function () {
  const nav = document.querySelector(".compact-nav");
  const navButton = document.querySelector(".nav-menu-button");

  if (nav && navButton) {
    navButton.addEventListener("click", () => {
      const isOpen = nav.classList.toggle("is-open");
      navButton.setAttribute("aria-expanded", String(isOpen));
    });
  }

  document.querySelectorAll(".menu-stack > button").forEach((button) => {
    button.addEventListener("click", () => {
      const item = button.closest(".menu-stack");
      if (!item) return;
      item.classList.toggle("is-open");
    });
  });

  document.querySelectorAll(".file-pill").forEach((button) => {
    button.addEventListener("click", () => {
      document.querySelectorAll(".file-pill").forEach((item) => item.classList.remove("active"));
      button.classList.add("active");
    });
  });

  const loginForm = document.querySelector(".login-panel form");
  if (loginForm) {
    loginForm.addEventListener("submit", (event) => {
      event.preventDefault();
      window.location.href = "index.html";
    });
  }
})();
