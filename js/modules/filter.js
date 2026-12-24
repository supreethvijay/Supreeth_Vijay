/* ==========================================================================
   Project Filter & Grid Rendering Module
   ========================================================================== */

window.Portfolio = window.Portfolio || {};

window.Portfolio.initFilter = function initFilter(onSelectProject) {
  const filterBar = document.getElementById("filter-bar");
  const grid = document.getElementById("projects-grid");
  const countLabel = document.getElementById("projects-count");

  if (!filterBar || !grid) return;

  const categories = window.Portfolio.CATEGORIES || [];
  const projects = window.Portfolio.PROJECTS || [];
  let activeCategory = "all";

  function renderFilters() {
    filterBar.innerHTML = "";
    categories.forEach((cat) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "filter-btn";
      btn.dataset.category = cat.id;
      btn.setAttribute("aria-pressed", String(cat.id === activeCategory));
      btn.textContent = cat.label;

      btn.addEventListener("click", () => {
        activeCategory = cat.id;
        renderFilters();
        renderProjects();
      });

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

      const badge = document.createElement("span");
      badge.className = "project-thumb-badge";
      badge.textContent = project.categoryLabel;

      const glyph = document.createElement("span");
      glyph.className = "project-thumb-glyph";
      glyph.setAttribute("aria-hidden", "true");
      glyph.textContent = project.glyph;

      thumb.append(badge, glyph);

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

      const trigger = document.createElement("button");
      trigger.type = "button";
      trigger.className = "project-trigger";
      trigger.textContent = "Inspect Case Study →";
      trigger.addEventListener("click", () => {
        if (typeof onSelectProject === "function") {
          onSelectProject(project);
        }
      });

      body.append(meta, title, summary, tags, trigger);
      card.append(thumb, body);
      grid.appendChild(card);
    });
  }

  renderFilters();
  renderProjects();
};
