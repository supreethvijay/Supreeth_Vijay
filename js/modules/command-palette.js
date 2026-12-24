/* ==========================================================================
   ⌘K Prompt-Adaptive Command Palette Module
   Supports fuzzy project/action search, prompt intents, & live mood morphing.
   ========================================================================== */

window.Portfolio = window.Portfolio || {};

window.Portfolio.initCommandPalette = function initCommandPalette(controllers) {
  const dialog = document.getElementById("command-dialog");
  const triggerBtn = document.getElementById("cmd-trigger");
  const input = document.getElementById("cmd-input");
  const resultsEl = document.getElementById("cmd-results");
  const quickChips = document.querySelectorAll("[data-cmd-prompt]");

  if (!dialog || !input || !resultsEl) return { open: () => {} };

  const root = document.documentElement;
  const runTransition = window.Portfolio.runTransition || ((fn) => fn());
  const showToast = window.Portfolio.showToast || (() => {});

  function setMood(mood, label) {
    runTransition(() => {
      if (mood === "studio") {
        root.removeAttribute("data-mood");
      } else {
        root.setAttribute("data-mood", mood);
      }
    });
    localStorage.setItem("portfolio-mood", mood);
    showToast(`Portfolio mood → ${label}`);
  }

  // Restore saved mood on load
  const savedMood = localStorage.getItem("portfolio-mood");
  if (savedMood && savedMood !== "studio") {
    root.setAttribute("data-mood", savedMood);
  }

  function buildActions() {
    const baseActions = [
      {
        title: "Show AI Prototyping Work",
        meta: "Filter · Prompt",
        keywords: "ai prototyping generative prompt llm agent",
        run: () => {
          controllers.setCategory("ai-prototyping");
          document.getElementById("work")?.scrollIntoView({ behavior: "smooth" });
          showToast("Filtered to AI Prototyping");
        }
      },
      {
        title: "Show Interaction Design Work",
        meta: "Filter · Discipline",
        keywords: "interaction design gesture ux ixd",
        run: () => {
          controllers.setCategory("interaction-design");
          document.getElementById("work")?.scrollIntoView({ behavior: "smooth" });
          showToast("Filtered to Interaction Design");
        }
      },
      {
        title: "Show Motion Design & Showreel",
        meta: "Filter · Motion",
        keywords: "motion design reel video animation kinetic",
        run: () => {
          controllers.setCategory("motion");
          document.getElementById("work")?.scrollIntoView({ behavior: "smooth" });
          showToast("Filtered to Motion Systems & Reel");
        }
      },
      {
        title: "Switch to Spatial Studio Canvas",
        meta: "View · Infinite Board",
        keywords: "spatial canvas board figma infinite pan zoom map",
        run: () => {
          controllers.setViewMode("canvas");
          document.getElementById("work")?.scrollIntoView({ behavior: "smooth" });
          showToast("Switched to Spatial Studio Canvas");
        }
      },
      {
        title: "Switch to Classic Grid View",
        meta: "View · Accessible Grid",
        keywords: "grid list cards classic view",
        run: () => {
          controllers.setViewMode("grid");
          document.getElementById("work")?.scrollIntoView({ behavior: "smooth" });
          showToast("Switched to Responsive Grid View");
        }
      },
      {
        title: "Morph Mood → Kinetic High-Energy",
        meta: "Adaptive UI · Mood",
        keywords: "mood kinetic neon cyber fast snappy theme",
        run: () => setMood("kinetic", "Kinetic High-Energy")
      },
      {
        title: "Morph Mood → Calm Editorial",
        meta: "Adaptive UI · Mood",
        keywords: "mood editorial calm warm serif minimal slow theme",
        run: () => setMood("editorial", "Calm Editorial")
      },
      {
        title: "Morph Mood → Default Studio",
        meta: "Adaptive UI · Mood",
        keywords: "mood studio default reset violet theme",
        run: () => setMood("studio", "Default Studio")
      },
      {
        title: "Open Interactive Motion Lab",
        meta: "Jump · Sandbox",
        keywords: "lab playground tokens easing spring bezier inspect",
        run: () => {
          document.getElementById("playground")?.scrollIntoView({ behavior: "smooth" });
          document.getElementById("trigger-motion-btn")?.click();
          showToast("Jumped to Motion Lab");
        }
      },
      {
        title: "Toggle Dark / Light Theme",
        meta: "Appearance",
        keywords: "theme dark light mode switch color",
        run: () => {
          document.getElementById("theme-toggle")?.click();
          showToast("Toggled Dark / Light theme");
        }
      }
    ];

    const projectActions = (window.Portfolio.PROJECTS || []).map((project) => ({
      title: `Play: ${project.title}`,
      meta: `${project.categoryLabel} · Live Prototype`,
      keywords: `${project.title} ${project.categoryLabel} ${project.domain} ${project.tools.join(" ")}`.toLowerCase(),
      run: () => {
        controllers.openProject(project, "prototype");
      }
    }));

    return [...baseActions, ...projectActions];
  }

  const allActions = buildActions();
  let filtered = [...allActions];
  let selectedIdx = 0;

  function renderResults() {
    resultsEl.innerHTML = "";
    if (!filtered.length) {
      const empty = document.createElement("div");
      empty.className = "cmd-item";
      empty.innerHTML = `<span class="cmd-item-title">No direct match — press Enter to filter all projects</span><span class="cmd-item-meta">Reset</span>`;
      resultsEl.appendChild(empty);
      return;
    }

    filtered.forEach((item, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `cmd-item${idx === selectedIdx ? " is-selected" : ""}`;
      btn.innerHTML = `
        <span class="cmd-item-title">${item.title}</span>
        <span class="cmd-item-meta">${item.meta}</span>
      `;
      btn.addEventListener("click", () => executeItem(item));
      resultsEl.appendChild(btn);
    });
  }

  function executeItem(item) {
    dialog.close();
    if (item && typeof item.run === "function") {
      item.run();
    } else {
      controllers.setCategory("all");
      showToast("Showing all projects");
    }
  }

  function filterActions(query) {
    const q = query.trim().toLowerCase();
    if (!q) {
      filtered = [...allActions];
    } else {
      const tokens = q.split(/\s+/);
      filtered = allActions.filter((item) => {
        const hay = `${item.title} ${item.meta} ${item.keywords}`.toLowerCase();
        return tokens.every((t) => hay.includes(t));
      });
    }
    selectedIdx = 0;
    renderResults();
  }

  function open(prefill = "") {
    input.value = prefill;
    filterActions(prefill);
    if (typeof dialog.showModal === "function") {
      dialog.showModal();
    } else {
      dialog.setAttribute("open", "");
    }
    input.focus();
  }

  // Trigger button & global ⌘K / Ctrl+K shortcut
  if (triggerBtn) {
    triggerBtn.addEventListener("click", () => open());
  }

  document.addEventListener("keydown", (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      if (dialog.open) {
        dialog.close();
      } else {
        open();
      }
    }
  });

  // Light dismiss backdrop
  dialog.addEventListener("click", (e) => {
    const rect = dialog.getBoundingClientRect();
    const outside =
      e.clientX < rect.left || e.clientX > rect.right || e.clientY < rect.top || e.clientY > rect.bottom;
    if (outside) dialog.close();
  });

  input.addEventListener("input", () => filterActions(input.value));

  input.addEventListener("keydown", (e) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      selectedIdx = Math.min(filtered.length - 1, selectedIdx + 1);
      renderResults();
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      selectedIdx = Math.max(0, selectedIdx - 1);
      renderResults();
    } else if (e.key === "Enter") {
      e.preventDefault();
      executeItem(filtered[selectedIdx]);
    }
  });

  quickChips.forEach((chip) => {
    chip.addEventListener("click", () => {
      const prompt = chip.dataset.cmdPrompt || "";
      input.value = prompt;
      filterActions(prompt);
      if (filtered.length) executeItem(filtered[0]);
    });
  });

  return { open };
};
