/* ==========================================================================
   Project Filter, Grid Renderer & Grid ↔ Studio Canvas Switcher
   ========================================================================== */

window.Portfolio = window.Portfolio || {};

window.Portfolio.initFilter = function initFilter(onSelectProject, canvasController) {
  const filterBar = document.getElementById("filter-bar");
  const grid = document.getElementById("projects-grid");
  const canvasShell = document.getElementById("studio-canvas-shell");
  const countLabel = document.getElementById("projects-count");
  const gridModeBtn = document.getElementById("view-grid-btn");
  const canvasModeBtn = document.getElementById("view-canvas-btn");

  if (!filterBar || !grid) {
    return { setCategory: () => {}, setViewMode: () => {} };
  }

  const runTransition = window.Portfolio.runTransition || ((fn) => fn());
  const createPreview = window.Portfolio.createCardPreview;
  const bindHoverVideos = window.Portfolio.bindHoverVideos;

  const categories = window.Portfolio.CATEGORIES || [];
  const projects = window.Portfolio.PROJECTS || [];
  let activeCategory = "all";
  let viewMode = "grid";

  function renderFilters() {
    filterBar.innerHTML = "";
    categories.forEach((cat) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "filter-btn";
      btn.dataset.category = cat.id;
      btn.setAttribute("aria-pressed", String(cat.id === activeCategory));
      btn.textContent = cat.label;

      btn.addEventListener("click", () => setCategory(cat.id));
      filterBar.appendChild(btn);
    });
  }

  function renderProjects() {
    const filtered =
      activeCategory === "all"
        ? projects
        : projects.filter((item) => item.category === activeCategory);

    if (countLabel) {
      countLabel.textContent = `${filtered.length} ${filtered.length === 1 ? "project" : "projects"}`;
    }

    grid.innerHTML = "";

    filtered.forEach((project) => {
      const card = document.createElement("article");
      card.className = "project-card";

      const thumb = document.createElement("div");
      thumb.className = "project-thumb";
      thumb.style.setProperty("--thumb-gradient", project.gradient);

      if (typeof createPreview === "function") {
        thumb.appendChild(createPreview(project));
      }

      const thumbTop = document.createElement("div");
      thumbTop.className = "project-thumb-top";

      const badge = document.createElement("span");
      badge.className = "project-thumb-badge";
      badge.textContent = project.categoryLabel;
      thumbTop.appendChild(badge);

      if (project.prototypeUrl) {
        const playable = document.createElement("span");
        playable.className = "playable-badge";
        playable.textContent = "▶ Playable";
        thumbTop.appendChild(playable);
      }

      const glyph = document.createElement("span");
      glyph.className = "project-thumb-glyph";
      glyph.setAttribute("aria-hidden", "true");
      glyph.textContent = project.glyph;

      thumb.append(thumbTop, glyph);

      const body = document.createElement("div");
      body.className = "project-body";

      const meta = document.createElement("div");
      meta.className = "project-meta";
      meta.innerHTML = `<span>${project.domain}</span><span>${project.year}</span>`;

      const title = document.createElement("h3");
      title.className = "project-title";
      title.textContent = project.title;

      const summary = document.createElement("p");
      summary.className = "project-summary";
      summary.textContent = project.summary;

      const tags = document.createElement("div");
      tags.className = "project-tags";
      project.tools.slice(0, 3).forEach((tool) => {
        const tag = document.createElement("span");
        tag.className = "tag";
        tag.textContent = tool;
        tags.appendChild(tag);
      });

      const actions = document.createElement("div");
      actions.className = "project-card-actions";

      const trigger = document.createElement("button");
      trigger.type = "button";
      trigger.className = "project-trigger";
      trigger.textContent = "Inspect Case Study →";
      trigger.addEventListener("click", () => {
        if (typeof onSelectProject === "function") {
          onSelectProject(project, "overview");
        }
      });
      actions.appendChild(trigger);

      if (project.prototypeUrl) {
        const playBtn = document.createElement("button");
        playBtn.type = "button";
        playBtn.className = "project-play-btn";
        playBtn.textContent = "▶ Play Prototype";
        playBtn.addEventListener("click", () => {
          if (typeof onSelectProject === "function") {
            onSelectProject(project, "prototype");
          }
        });
        actions.appendChild(playBtn);
      }

      body.append(meta, title, summary, tags, actions);
      card.append(thumb, body);
      grid.appendChild(card);
    });

    if (typeof bindHoverVideos === "function") {
      bindHoverVideos(grid);
    }
  }

  function setCategory(category) {
    activeCategory = category;
    runTransition(() => {
      renderFilters();
      renderProjects();
      if (canvasController && typeof canvasController.setFilter === "function") {
        canvasController.setFilter(category);
      }
    });
  }

  function setViewMode(nextMode) {
    if (!canvasShell) return;
    viewMode = nextMode === "canvas" ? "canvas" : "grid";
    runTransition(() => {
      const isCanvas = viewMode === "canvas";
      grid.hidden = isCanvas;
      canvasShell.hidden = !isCanvas;
      if (gridModeBtn) gridModeBtn.setAttribute("aria-pressed", String(!isCanvas));
      if (canvasModeBtn) canvasModeBtn.setAttribute("aria-pressed", String(isCanvas));
    });

    if (viewMode === "canvas" && canvasController && typeof canvasController.fitAll === "function") {
      window.requestAnimationFrame(() => canvasController.fitAll(true));
    }
  }

  if (gridModeBtn) gridModeBtn.addEventListener("click", () => setViewMode("grid"));
  if (canvasModeBtn) canvasModeBtn.addEventListener("click", () => setViewMode("canvas"));

  renderFilters();
  renderProjects();

  return { setCategory, setViewMode };
};
