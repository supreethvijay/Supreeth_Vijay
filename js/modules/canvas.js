(function () {
  "use strict";

  var GRID_UNIT = 8;
  var GRID_MAJOR = 80;

  function renderRulerLabels(container, totalLength, axis) {
    if (!container) return;
    var frag = document.createDocumentFragment();
    var count = Math.ceil(totalLength / GRID_MAJOR) + 1;

    for (var i = 0; i <= count; i++) {
      var pos = i * GRID_MAJOR;
      var label = document.createElement("span");
      label.className = "figma-ruler__label";
      label.textContent = String(pos);
      if (axis === "x") {
        label.style.left = pos + "px";
      } else {
        label.style.top = pos + "px";
      }
      frag.appendChild(label);
    }

    container.textContent = "";
    container.appendChild(frag);
  }

  function initCanvas() {
    var stage = document.getElementById("canvas-stage");
    if (!stage) return;

    var labelsX = document.getElementById("ruler-labels-x");
    var labelsY = document.getElementById("ruler-labels-y");
    var needleX = document.getElementById("ruler-needle-x");
    var needleY = document.getElementById("ruler-needle-y");
    var guideX = document.getElementById("figma-guide-x");
    var guideY = document.getElementById("figma-guide-y");
    var cell = document.getElementById("canvas-cell");
    var coords = document.getElementById("figma-coords");

    function getRulerSize() {
      var raw = getComputedStyle(document.documentElement)
        .getPropertyValue("--ruler-size")
        .trim();
      var parsed = parseFloat(raw);
      return Number.isFinite(parsed) ? parsed : 24;
    }

    function updateRulers() {
      var rulerSize = getRulerSize();
      renderRulerLabels(labelsX, window.innerWidth - rulerSize, "x");
      renderRulerLabels(labelsY, Math.max(window.innerHeight, stage.scrollHeight) - rulerSize, "y");
    }

    updateRulers();
    window.addEventListener("resize", updateRulers);
    window.addEventListener("orientationchange", updateRulers);

    var isFinePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (!isFinePointer) return;

    function setGuidesVisible(visible) {
      var opacity = visible ? "1" : "0";
      if (cell) cell.style.opacity = opacity;
      if (guideX) guideX.style.opacity = opacity;
      if (guideY) guideY.style.opacity = opacity;
      if (needleX) needleX.style.opacity = opacity;
      if (needleY) needleY.style.opacity = opacity;
    }

    stage.addEventListener("pointermove", function (event) {
      var rulerSize = getRulerSize();
      var rect = stage.getBoundingClientRect();
      var localX = event.clientX - rect.left - rulerSize;
      var localY = event.clientY - rect.top - rulerSize;

      if (localX < 0 || localY < 0) {
        setGuidesVisible(false);
        return;
      }

      var snapX = Math.floor(localX / GRID_UNIT) * GRID_UNIT;
      var snapY = Math.floor(localY / GRID_UNIT) * GRID_UNIT;
      var viewSnapY = Math.floor((event.clientY - rulerSize) / GRID_UNIT) * GRID_UNIT;

      if (cell) {
        cell.style.transform = "translate3d(" + snapX + "px, " + snapY + "px, 0)";
      }
      if (guideX) {
        guideX.style.transform = "translate3d(0, " + snapY + "px, 0)";
      }
      if (guideY) {
        guideY.style.transform = "translate3d(" + snapX + "px, 0, 0)";
      }
      if (needleX) {
        needleX.style.transform = "translate3d(" + snapX + "px, 0, 0)";
      }
      if (needleY) {
        needleY.style.transform = "translate3d(0, " + viewSnapY + "px, 0)";
      }
      if (coords) {
        coords.textContent = "X " + snapX + "  Y " + snapY;
      }

      setGuidesVisible(true);
    });

    stage.addEventListener("pointerleave", function () {
      setGuidesVisible(false);
      if (coords) {
        coords.textContent = "X 0  Y 0";
      }
    });
  }

  window.SVPortfolio = window.SVPortfolio || {};
  window.SVPortfolio.initCanvas = initCanvas;
})();
