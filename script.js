(function () {
  "use strict";

  // Mobile navigation toggle
  const navToggle = document.querySelector("[data-nav-toggle]");
  const siteNav = document.querySelector("[data-site-nav]");

  if (navToggle && siteNav) {
    const closeNav = () => {
      siteNav.classList.remove("is-open");
      navToggle.setAttribute("aria-expanded", "false");
    };

    navToggle.addEventListener("click", () => {
      const expanded = navToggle.getAttribute("aria-expanded") === "true";
      navToggle.setAttribute("aria-expanded", String(!expanded));
      siteNav.classList.toggle("is-open", !expanded);
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && siteNav.classList.contains("is-open")) {
        closeNav();
        navToggle.focus();
      }
    });

    document.addEventListener("click", (event) => {
      if (
        siteNav.classList.contains("is-open") &&
        !siteNav.contains(event.target) &&
        !navToggle.contains(event.target)
      ) {
        closeNav();
      }
    });
  }

  // Interactive PDF preview switcher on clenske_schuze.html
  const previewButtons = document.querySelectorAll("[data-pdf-preview]");
  const pdfFrame = document.querySelector("[data-pdf-frame]");
  const pdfTitle = document.querySelector("[data-pdf-title]");
  const pdfSubtitle = document.querySelector("[data-pdf-subtitle]");
  const pdfOpenLinks = document.querySelectorAll("[data-pdf-open]");

  if (previewButtons.length > 0 && pdfFrame) {
    previewButtons.forEach((button) => {
      button.addEventListener("click", () => {
        const src = button.getAttribute("data-pdf-src");
        const title = button.getAttribute("data-pdf-label");
        const subtitle = button.getAttribute("data-pdf-meta");

        if (!src) return;

        pdfFrame.setAttribute("src", src);
        if (pdfTitle && title) pdfTitle.textContent = title;
        if (pdfSubtitle && subtitle) pdfSubtitle.textContent = subtitle;

        pdfOpenLinks.forEach((link) => {
          link.setAttribute("href", src);
        });

        document.querySelectorAll(".archive-item.is-selected").forEach((item) => {
          item.classList.remove("is-selected");
        });

        const parentItem = button.closest(".archive-item");
        if (parentItem) {
          parentItem.classList.add("is-selected");
        }

        // Scroll viewer into view on narrower screens
        if (window.innerWidth < 980) {
          const viewer = document.querySelector(".pdf-viewer-card");
          if (viewer) {
            viewer.scrollIntoView({ behavior: "smooth", block: "start" });
          }
        }
      });
    });
  }
})();
