(function () {
  "use strict";

  var GRID_UNIT = 8;
  var OBSTRUCTED_SELECTOR =
    "header, nav, a, button, dialog, h1, h2, h3, p, img, .hero__copy, .hero__media, .section-header";

  function initCanvas() {
    var stage = document.getElementById("canvas-stage");
    if (!stage) return;

    var cell = document.getElementById("canvas-cell");
    var isFinePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    var reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!isFinePointer || reducedMotion || !cell) return;

    stage.addEventListener("pointermove", function (event) {
      /* Hide indicator over text, imagery, buttons, nav, or dialogs so it never obstructs UI */
      if (event.target && typeof event.target.closest === "function" && event.target.closest(OBSTRUCTED_SELECTOR)) {
        cell.style.opacity = "0";
        return;
      }

      var rect = stage.getBoundingClientRect();
      var localX = event.clientX - rect.left;
      var localY = event.clientY - rect.top;

      if (localX < 0 || localY < 0) {
        cell.style.opacity = "0";
        return;
      }

      var snapX = Math.floor(localX / GRID_UNIT) * GRID_UNIT;
      var snapY = Math.floor(localY / GRID_UNIT) * GRID_UNIT;
      cell.style.transform = "translate3d(" + snapX + "px, " + snapY + "px, 0)";
      cell.style.opacity = "1";
    });

    stage.addEventListener("pointerleave", function () {
      cell.style.opacity = "0";
    });
  }

  window.SVPortfolio = window.SVPortfolio || {};
  window.SVPortfolio.initCanvas = initCanvas;
})();
