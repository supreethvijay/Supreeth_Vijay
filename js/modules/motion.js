/* ==========================================================================
   Motion & Micro-Interaction Module
   Scroll progress bar, reveal choreography, & pointer-reactive hero stage.
   ========================================================================== */

window.Portfolio = window.Portfolio || {};

window.Portfolio.initMotion = function initMotion() {
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // 1. Scroll Progress Bar
  const progressBar = document.getElementById("scroll-progress");
  if (progressBar) {
    let ticking = false;
    const updateProgress = () => {
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = maxScroll > 0 ? Math.min(window.scrollY / maxScroll, 1) : 0;
      progressBar.style.transform = `scaleX(${ratio})`;
      ticking = false;
    };

    window.addEventListener(
      "scroll",
      () => {
        if (!ticking) {
          window.requestAnimationFrame(updateProgress);
          ticking = true;
        }
      },
      { passive: true }
    );
    updateProgress();
  }

  // 2. Scroll Reveal Elements
  const reveals = document.querySelectorAll(".reveal");
  if (prefersReduced || !("IntersectionObserver" in window)) {
    reveals.forEach((el) => el.classList.add("is-visible"));
  } else {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14 }
    );
    reveals.forEach((el) => revealObserver.observe(el));
  }

  // 3. Hero Pointer-Reactive Motion Stage
  const stage = document.getElementById("hero-stage");
  const node = document.getElementById("stage-node");
  const readout = document.getElementById("stage-coords");

  if (stage && node && !prefersReduced) {
    stage.addEventListener("pointermove", (event) => {
      const rect = stage.getBoundingClientRect();
      const nx = (event.clientX - rect.left) / rect.width - 0.5;
      const ny = (event.clientY - rect.top) / rect.height - 0.5;

      const tx = (nx * 46).toFixed(1);
      const ty = (ny * 36).toFixed(1);
      const rot = (nx * 14).toFixed(1);

      node.style.setProperty("--tx", `${tx}px`);
      node.style.setProperty("--ty", `${ty}px`);
      node.style.setProperty("--rot", `${rot}deg`);

      if (readout) {
        readout.textContent = `x: ${tx}px · y: ${ty}px · rot: ${rot}deg`;
      }
    });

    stage.addEventListener("pointerleave", () => {
      node.style.setProperty("--tx", "0px");
      node.style.setProperty("--ty", "0px");
      node.style.setProperty("--rot", "0deg");
      if (readout) {
        readout.textContent = "x: 0.0px · y: 0.0px · rot: 0.0deg";
      }
    });
  }
};
