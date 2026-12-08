(() => {
  "use strict";

  // Navigace při posouvání stránky
  const topbar = document.getElementById("topbar");
  const updateHeader = () => {
    if (topbar) topbar.classList.toggle("scrolled", window.scrollY > 25);
  };
  window.addEventListener("scroll", updateHeader, { passive: true });
  updateHeader();

  // Mobilní menu
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");

  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
      menuToggle.textContent = isOpen ? "×" : "☰";
    });

    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.textContent = "☰";
      });
    });
  }

  // Rozbalovací FAQ
  document.querySelectorAll(".faq-question").forEach((button) => {
    button.addEventListener("click", () => {
      const item = button.closest(".faq-item");
      if (!item) return;

      const wasOpen = item.classList.contains("active");
      document.querySelectorAll(".faq-item").forEach((row) => {
        row.classList.remove("active");
        const question = row.querySelector(".faq-question");
        if (question) question.setAttribute("aria-expanded", "false");
      });

      if (!wasOpen) {
        item.classList.add("active");
        button.setAttribute("aria-expanded", "true");
      }
    });
  });

  // Animace prvků při zobrazení na obrazovce
  const revealItems = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries, currentObserver) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          currentObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });

    revealItems.forEach((element) => observer.observe(element));
  } else {
    revealItems.forEach((element) => element.classList.add("visible"));
  }

  // Upozornění na odkazy, které je potřeba doplnit
  document.querySelectorAll("[data-placeholder-link]").forEach((link) => {
    link.addEventListener("click", (event) => {
      if (link.getAttribute("href") === "#") {
        event.preventDefault();
        const type = link.dataset.placeholderLink === "discord"
          ? "Discord pozvánku"
          : "FiveM connect odkaz";
        window.alert(`Nejdříve v index.html doplň skutečný odkaz: ${type}.`);
      }
    });
  });
})();

