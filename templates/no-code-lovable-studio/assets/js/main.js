const navTrigger = document.querySelector(".nav-trigger");
const studioNav = document.querySelector(".studio-nav");
const navMenuButtons = document.querySelectorAll(".nav-menu > button");
const composerTabs = document.querySelectorAll(".composer-tabs button");
const tokenButtons = document.querySelectorAll(".token-row button");
const promptTextarea = document.querySelector(".prompt-box textarea");

if (navTrigger && studioNav) {
  navTrigger.addEventListener("click", () => {
    const isOpen = studioNav.classList.toggle("open");
    navTrigger.setAttribute("aria-expanded", String(isOpen));
  });
}

navMenuButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const parent = button.closest(".nav-menu");
    const isOpen = parent.classList.toggle("open");
    button.setAttribute("aria-expanded", String(isOpen));
  });
});

composerTabs.forEach((button) => {
  button.addEventListener("click", () => {
    composerTabs.forEach((tab) => tab.classList.remove("active"));
    button.classList.add("active");
  });
});

tokenButtons.forEach((button) => {
  button.addEventListener("click", () => {
    if (!promptTextarea) {
      return;
    }

    const token = button.textContent.trim().toLowerCase();
    const suffix = ` Include ${token} patterns.`;
    if (!promptTextarea.value.toLowerCase().includes(token)) {
      promptTextarea.value = `${promptTextarea.value.trim()}${suffix}`;
    }
    promptTextarea.focus();
  });
});
