/* ==========================================================================
   View Transitions API Helper & Adaptive Toast Feedback
   Provides smooth cross-state morphing with graceful fallback.
   ========================================================================== */

window.Portfolio = window.Portfolio || {};

window.Portfolio.runTransition = function runTransition(updateDomFn) {
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!prefersReduced && typeof document.startViewTransition === "function") {
    return document.startViewTransition(() => {
      updateDomFn();
    });
  }
  updateDomFn();
  return null;
};

window.Portfolio.showToast = function showToast(message) {
  const toast = document.getElementById("portfolio-toast");
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("is-visible");
  window.clearTimeout(window.Portfolio._toastTimer);
  window.Portfolio._toastTimer = window.setTimeout(() => {
    toast.classList.remove("is-visible");
  }, 2400);
};
