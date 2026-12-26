(function () {
  "use strict";

  document.addEventListener("DOMContentLoaded", function () {
    var app = window.SVPortfolio || {};
    if (typeof app.initSplash === "function") app.initSplash();
    if (typeof app.initNavbar === "function") app.initNavbar();
    if (typeof app.initCanvas === "function") app.initCanvas();
    if (typeof app.initHero === "function") app.initHero();
  });
})();
