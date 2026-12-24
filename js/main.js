/* ==========================================================================
   Main Entry Point — Boots All Portfolio Modules
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  const app = window.Portfolio || {};

  if (typeof app.initNavigation === "function") app.initNavigation();
  if (typeof app.initMotion === "function") app.initMotion();
  if (typeof app.initPlayground === "function") app.initPlayground();

  const modal = typeof app.initModal === "function" ? app.initModal() : { open: () => {} };
  if (typeof app.initFilter === "function") {
    app.initFilter((project) => modal.open(project));
  }

  const yearEl = document.getElementById("current-year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
});
