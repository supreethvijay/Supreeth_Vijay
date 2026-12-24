/* ==========================================================================
   Accessible Native <dialog> Case Study Modal with Live Playable Prototype Tab
   ========================================================================== */

window.Portfolio = window.Portfolio || {};

window.Portfolio.initModal = function initModal() {
  const dialog = document.getElementById("project-dialog");
  if (!dialog) return { open: () => {} };

  const titleEl = document.getElementById("dialog-title");
  const categoryEl = document.getElementById("dialog-category");
  const roleEl = document.getElementById("dialog-role");
  const overviewEl = document.getElementById("dialog-overview");
  const metricsEl = document.getElementById("dialog-metrics");
  const tagsEl = document.getElementById("dialog-tags");
  const caseLinkEl = document.getElementById("dialog-case-link");
  const overviewPanel = document.getElementById("dialog-panel-overview");
  const protoPanel = document.getElementById("dialog-panel-prototype");
  const protoFrame = document.getElementById("dialog-prototype-frame");
  const tabOverview = document.getElementById("tab-overview");
  const tabPrototype = document.getElementById("tab-prototype");
  const closeButtons = dialog.querySelectorAll("[data-dialog-close]");

  let currentProject = null;

  function switchTab(tabName) {
    const showProto = tabName === "prototype" && currentProject && currentProject.prototypeUrl;
    if (tabOverview) tabOverview.setAttribute("aria-selected", String(!showProto));
    if (tabPrototype) {
      tabPrototype.setAttribute("aria-selected", String(Boolean(showProto)));
      tabPrototype.hidden = !(currentProject && currentProject.prototypeUrl);
    }
    if (overviewPanel) overviewPanel.hidden = Boolean(showProto);
    if (protoPanel) protoPanel.hidden = !showProto;

    if (showProto && protoFrame && protoFrame.getAttribute("src") !== currentProject.prototypeUrl) {
      protoFrame.setAttribute("src", currentProject.prototypeUrl);
    }
  }

  function closeDialog() {
    dialog.close();
  }

  dialog.addEventListener("close", () => {
    if (protoFrame) protoFrame.setAttribute("src", "about:blank");
  });

  closeButtons.forEach((btn) => btn.addEventListener("click", closeDialog));

  if (tabOverview) tabOverview.addEventListener("click", () => switchTab("overview"));
  if (tabPrototype) tabPrototype.addEventListener("click", () => switchTab("prototype"));

  // Light dismiss when clicking outside modal surface
  dialog.addEventListener("click", (event) => {
    const rect = dialog.getBoundingClientRect();
    const clickedOutside =
      event.clientX < rect.left ||
      event.clientX > rect.right ||
      event.clientY < rect.top ||
      event.clientY > rect.bottom;
    if (clickedOutside) closeDialog();
  });

  function open(project, initialTab = "overview") {
    if (!project) return;
    currentProject = project;

    titleEl.textContent = project.title;
    categoryEl.textContent = `${project.categoryLabel} · ${project.year}`;
    roleEl.textContent = `${project.role} — ${project.domain}`;
    overviewEl.textContent = project.overview;

    metricsEl.innerHTML = "";
    (project.metrics || []).forEach((metric) => {
      const box = document.createElement("div");
      box.className = "metric-box";
      box.innerHTML = `
        <div class="metric-value">${metric.value}</div>
        <div class="metric-label">${metric.label}</div>
      `;
      metricsEl.appendChild(box);
    });

    tagsEl.innerHTML = "";
    (project.tools || []).forEach((tool) => {
      const span = document.createElement("span");
      span.className = "tag";
      span.textContent = tool;
      tagsEl.appendChild(span);
    });

    if (caseLinkEl) {
      caseLinkEl.href = `pages/case-study-template.html?project=${encodeURIComponent(project.id)}`;
    }

    switchTab(initialTab);

    if (typeof dialog.showModal === "function") {
      dialog.showModal();
    } else {
      dialog.setAttribute("open", "");
    }
  }

  return { open };
};
