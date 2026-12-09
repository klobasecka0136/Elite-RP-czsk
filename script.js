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
// =================================
// ELITE RP MUSIC PLAYER
// =================================

let musicPlayer = null;
let musicReady = false;

const musicToggle = document.getElementById("music-toggle");
const volumeSlider = document.getElementById("volume-slider");
const volumeValue = document.getElementById("volume-value");

// YouTube přehrávač
window.onYouTubeIframeAPIReady = function () {

    musicPlayer = new YT.Player("music-player", {
        videoId: "hrVZ4MMT2zs",

        playerVars: {
            autoplay: 0,
            controls: 0,
            rel: 0,
            playsinline: 1
        },

        events: {
            onReady: function () {
                musicReady = true;

                const volume = Number(volumeSlider.value);

                musicPlayer.setVolume(volume);

                if (volume === 0) {
                    musicPlayer.mute();
                }
            },

            onStateChange: function (event) {
                if (!musicToggle) return;

                if (event.data === YT.PlayerState.PLAYING) {
                    musicToggle.textContent = "⏹ Zastavit hudbu";
                } else {
                    musicToggle.textContent = "▶ Přehrát hudbu";
                }
            }
        }
    });
};

// PŘEHRÁT / ZASTAVIT
if (musicToggle) {

    musicToggle.addEventListener("click", function () {

        if (!musicReady) return;

        const state = musicPlayer.getPlayerState();

        if (state === YT.PlayerState.PLAYING) {

            musicPlayer.stopVideo();

        } else {

            musicPlayer.seekTo(0, true);
            musicPlayer.playVideo();

        }

    });

}

// OVLÁDÁNÍ HLASITOSTI
if (volumeSlider) {

    volumeSlider.addEventListener("input", function () {

        const volume = Number(this.value);

        volumeValue.textContent = volume + " %";

        if (!musicReady) return;

        musicPlayer.setVolume(volume);

        if (volume === 0) {

            musicPlayer.mute();

        } else {

            musicPlayer.unMute();

        }

    });

}
