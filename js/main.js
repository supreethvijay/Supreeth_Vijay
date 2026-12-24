/* ==========================================================================
   Main Entry Point — Boots All Portfolio Modules & Cross-Links 4 Directions
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  const app = window.Portfolio || {};

  if (typeof app.initNavigation === "function") app.initNavigation();
  if (typeof app.initMotion === "function") app.initMotion();
  if (typeof app.initPlayground === "function") app.initPlayground();

  const modal = typeof app.initModal === "function" ? app.initModal() : { open: () => {} };

  const canvas =
    typeof app.initStudioCanvas === "function"
      ? app.initStudioCanvas((project, tab) => modal.open(project, tab))
      : { setFilter: () => {}, fitAll: () => {} };

  const filter =
    typeof app.initFilter === "function"
      ? app.initFilter((project, tab) => modal.open(project, tab), canvas)
      : { setCategory: () => {}, setViewMode: () => {} };

  if (typeof app.initCommandPalette === "function") {
    app.initCommandPalette({
      setCategory: filter.setCategory,
      setViewMode: filter.setViewMode,
      openProject: (project, tab) => modal.open(project, tab)
    });
  }

  const yearEl = document.getElementById("current-year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
});
