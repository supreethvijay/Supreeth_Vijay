(function () {
  "use strict";

  var DESKTOP_BREAKPOINT = 960;

  function initNavbar() {
    var header = document.getElementById("site-header");
    var nav = document.querySelector(".site-nav");
    var toggle = document.getElementById("nav-toggle");
    var drawer = document.getElementById("nav-drawer");
    var allLinks = document.querySelectorAll("[data-nav-item]");

    function setOpen(open) {
      if (!toggle || !drawer) return;
      toggle.setAttribute("aria-expanded", String(open));
      drawer.classList.toggle("is-open", open);
      drawer.setAttribute("aria-hidden", String(!open));
      drawer.inert = !open;
    }

    if (toggle && drawer) {
      toggle.addEventListener("click", function () {
        var isOpen = toggle.getAttribute("aria-expanded") === "true";
        setOpen(!isOpen);
      });

      document.addEventListener("click", function (event) {
        if (toggle.getAttribute("aria-expanded") !== "true") return;
        if (!nav.contains(event.target) && !drawer.contains(event.target)) {
          setOpen(false);
        }
      });

      document.addEventListener("keydown", function (event) {
        if (event.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
          setOpen(false);
          toggle.focus();
        }
      });

      window.addEventListener("resize", function () {
        if (window.innerWidth > DESKTOP_BREAKPOINT && toggle.getAttribute("aria-expanded") === "true") {
          setOpen(false);
        }
      });

      window.addEventListener("orientationchange", function () {
        if (toggle.getAttribute("aria-expanded") === "true") {
          setOpen(false);
        }
      });
    }

    /* Sticky scroll elevation state */
    if (header) {
      var updateScrollState = function () {
        header.classList.toggle("is-scrolled", window.scrollY > 8);
      };
      updateScrollState();
      window.addEventListener("scroll", updateScrollState, { passive: true });
    }

    /* Update active pill indicator when selecting a nav link */
    allLinks.forEach(function (link) {
      link.addEventListener("click", function () {
        var target = link.getAttribute("href");
        allLinks.forEach(function (item) {
          var matches = item.getAttribute("href") === target && target !== "#connect";
          item.classList.toggle("is-active", matches);
          if (matches) {
            item.setAttribute("aria-current", "page");
          } else {
            item.removeAttribute("aria-current");
          }
        });
        setOpen(false);
      });
    });
  }

  window.SVPortfolio = window.SVPortfolio || {};
  window.SVPortfolio.initNavbar = initNavbar;
})();
