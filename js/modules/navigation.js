/* ==========================================================================
   Navigation & Theme Module
   Handles responsive mobile menu, dark/light theme persistence, & active links.
   ========================================================================== */

window.Portfolio = window.Portfolio || {};

window.Portfolio.initNavigation = function initNavigation() {
  const menuToggle = document.getElementById("menu-toggle");
  const navLinks = document.getElementById("nav-links");
  const themeToggle = document.getElementById("theme-toggle");

  // 1. Theme Persistence (honors saved choice or OS preference)
  const root = document.documentElement;
  const savedTheme = localStorage.getItem("portfolio-theme");
  const prefersLight = window.matchMedia("(prefers-color-scheme: light)").matches;
  const initialTheme = savedTheme || (prefersLight ? "light" : "dark");

  function applyTheme(theme) {
    root.setAttribute("data-theme", theme);
    if (themeToggle) {
      const isLight = theme === "light";
      themeToggle.setAttribute("aria-label", isLight ? "Switch to dark theme" : "Switch to light theme");
      themeToggle.textContent = isLight ? "☾" : "☀";
    }
  }

  applyTheme(initialTheme);

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const next = root.getAttribute("data-theme") === "light" ? "dark" : "light";
      localStorage.setItem("portfolio-theme", next);
      applyTheme(next);
    });
  }

  // 2. Mobile Navigation Drawer
  if (menuToggle && navLinks) {
    function setMenuOpen(open) {
      navLinks.classList.toggle("is-open", open);
      menuToggle.setAttribute("aria-expanded", String(open));
      menuToggle.textContent = open ? "✕" : "☰";
    }

    menuToggle.addEventListener("click", () => {
      const isOpen = navLinks.classList.contains("is-open");
      setMenuOpen(!isOpen);
    });

    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => setMenuOpen(false));
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && navLinks.classList.contains("is-open")) {
        setMenuOpen(false);
        menuToggle.focus();
      }
    });
  }

  // 3. Active Section Highlighting
  const sections = document.querySelectorAll("main section[id]");
  const anchors = document.querySelectorAll(".nav-link[href^='#']");

  if (sections.length && anchors.length && "IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.getAttribute("id");
          anchors.forEach((a) => {
            a.classList.toggle("is-active", a.getAttribute("href") === `#${id}`);
          });
        });
      },
      { rootMargin: "-40% 0px -50% 0px" }
    );

    sections.forEach((sec) => observer.observe(sec));
  }
};
