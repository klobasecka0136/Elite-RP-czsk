(() => {
    "use strict";

    // HORNÍ NAVIGACE
    const topbar = document.getElementById("topbar");

    function updateHeader() {
        if (topbar) {
            topbar.classList.toggle("scrolled", window.scrollY > 25);
        }
    }

    window.addEventListener("scroll", updateHeader, { passive: true });
    updateHeader();

    // MOBILNÍ MENU
    const menuToggle = document.getElementById("menuToggle");
    const navLinks = document.getElementById("navLinks");

    if (menuToggle && navLinks) {
        menuToggle.addEventListener("click", () => {
            const isOpen = navLinks.classList.toggle("open");

            menuToggle.setAttribute("aria-expanded", String(isOpen));
            menuToggle.textContent = isOpen ? "×" : "☰";
        });

        navLinks.querySelectorAll("a").forEach(link => {
            link.addEventListener("click", () => {
                navLinks.classList.remove("open");
                menuToggle.setAttribute("aria-expanded", "false");
                menuToggle.textContent = "☰";
            });
        });
    }

    // FAQ
    document.querySelectorAll(".faq-question").forEach(button => {
        button.addEventListener("click", () => {
            const item = button.closest(".faq-item");

            if (!item) return;

            const wasOpen = item.classList.contains("active");

            document.querySelectorAll(".faq-item").forEach(row => {
                row.classList.remove("active");

                const question = row.querySelector(".faq-question");

                if (question) {
                    question.setAttribute("aria-expanded", "false");
                }
            });

            if (!wasOpen) {
                item.classList.add("active");
                button.setAttribute("aria-expanded", "true");
            }
        });
    });

    // SNĚŽENÍ
    const snowContainer = document.getElementById("snowContainer");

    if (
        snowContainer &&
        !window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
        const snowCount = window.innerWidth < 600 ? 30 : 65;

        for (let i = 0; i < snowCount; i++) {
            const snow = document.createElement("span");

            snow.className = "snowflake";
            snow.textContent = Math.random() > 0.5 ? "❄" : "•";
            snow.style.left = Math.random() * 100 + "%";
            snow.style.fontSize = (Math.random() * 10 + 7) + "px";
            snow.style.animationDuration = (Math.random() * 10 + 8) + "s";
            snow.style.animationDelay = (Math.random() * -15) + "s";

            snowContainer.appendChild(snow);
        }
    }

    // ODKAZY, KTERÉ JEŠTĚ NEMAJÍ SKUTEČNOU URL
    document.querySelectorAll("[data-placeholder-link]").forEach(link => {
        link.addEventListener("click", event => {
            if (link.getAttribute("href") === "#") {
                event.preventDefault();

                const type =
                    link.dataset.placeholderLink === "discord"
                        ? "Discord pozvánku"
                        : "FiveM connect odkaz";

                alert(
                    `Nejdříve v index.html doplň skutečný odkaz: ${type}.`
                );
            }
        });
    });

})();
```
