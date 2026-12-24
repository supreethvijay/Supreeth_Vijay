/* ==========================================================================
   Interactive Motion & AI Prototyping Playground
   Lets visitors test motion curves, durations, and AI intent presets live.
   ========================================================================== */

window.Portfolio = window.Portfolio || {};

window.Portfolio.initPlayground = function initPlayground() {
  const presetGroup = document.getElementById("preset-group");
  const durationSlider = document.getElementById("duration-slider");
  const durationValue = document.getElementById("duration-value");
  const scaleSlider = document.getElementById("scale-slider");
  const scaleValue = document.getElementById("scale-value");
  const tokenReadout = document.getElementById("token-readout");
  const demoCard = document.getElementById("demo-card");
  const triggerBtn = document.getElementById("trigger-motion-btn");
  const copyBtn = document.getElementById("copy-token-btn");

  if (!presetGroup || !demoCard) return;

  const PRESETS = [
    {
      id: "tactile",
      label: "Tactile Spring",
      curve: "cubic-bezier(0.34, 1.56, 0.64, 1)",
      duration: 420,
      scale: 1.07,
      rot: -2
    },
    {
      id: "spatial",
      label: "Spatial Glide",
      curve: "cubic-bezier(0.16, 1, 0.3, 1)",
      duration: 580,
      scale: 1.04,
      rot: 0
    },
    {
      id: "snappy",
      label: "AI Quick-Snap",
      curve: "cubic-bezier(0.2, 0.9, 0.2, 1)",
      duration: 240,
      scale: 1.03,
      rot: 1.5
    },
    {
      id: "editorial",
      label: "Editorial Ease",
      curve: "cubic-bezier(0.4, 0, 0.2, 1)",
      duration: 720,
      scale: 1.02,
      rot: -1
    }
  ];

  let state = { ...PRESETS[0] };
  let pulseTimer = null;

  function updateReadout() {
    const cssSnippet = `transition: transform ${state.duration}ms ${state.curve}; /* scale(${state.scale}) */`;
    if (tokenReadout) tokenReadout.textContent = cssSnippet;
    if (durationValue) durationValue.textContent = `${state.duration}ms`;
    if (scaleValue) scaleValue.textContent = `${state.scale}×`;
    if (durationSlider) durationSlider.value = String(state.duration);
    if (scaleSlider) scaleSlider.value = String(state.scale);
  }

  function playMotion() {
    window.clearTimeout(pulseTimer);
    demoCard.style.transition = `transform ${state.duration}ms ${state.curve}, box-shadow ${state.duration}ms ease, border-color ${state.duration}ms ease`;
    demoCard.style.setProperty("--demo-scale", String(state.scale));
    demoCard.style.setProperty("--demo-rot", `${state.rot}deg`);

    demoCard.classList.remove("is-triggered");
    void demoCard.offsetWidth; // restart transition cleanly
    demoCard.classList.add("is-triggered");

    pulseTimer = window.setTimeout(() => {
      demoCard.classList.remove("is-triggered");
    }, Math.max(state.duration + 380, 750));
  }

  function renderPresets() {
    presetGroup.innerHTML = "";
    PRESETS.forEach((preset) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `preset-btn${preset.id === state.id ? " is-active" : ""}`;
      btn.textContent = preset.label;
      btn.addEventListener("click", () => {
        state = { ...preset };
        renderPresets();
        updateReadout();
        playMotion();
      });
      presetGroup.appendChild(btn);
    });
  }

  if (durationSlider) {
    durationSlider.addEventListener("input", () => {
      state.duration = Number(durationSlider.value);
      updateReadout();
    });
    durationSlider.addEventListener("change", playMotion);
  }

  if (scaleSlider) {
    scaleSlider.addEventListener("input", () => {
      state.scale = Number(scaleSlider.value);
      updateReadout();
    });
    scaleSlider.addEventListener("change", playMotion);
  }

  if (triggerBtn) {
    triggerBtn.addEventListener("click", playMotion);
  }

  demoCard.addEventListener("click", playMotion);
  demoCard.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      playMotion();
    }
  });

  if (copyBtn && tokenReadout) {
    copyBtn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(tokenReadout.textContent);
        const original = copyBtn.textContent;
        copyBtn.textContent = "Copied CSS ✓";
        window.setTimeout(() => {
          copyBtn.textContent = original;
        }, 1600);
      } catch {
        copyBtn.textContent = "Select & Copy Above";
      }
    });
  }

  renderPresets();
  updateReadout();
};
