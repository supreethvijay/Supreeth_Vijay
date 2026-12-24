/* ==========================================================================
   Accessible Native <dialog> Modal Module
   Supports Escape key, backdrop light-dismiss, and focus restoration.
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
  const closeButtons = dialog.querySelectorAll("[data-dialog-close]");

  closeButtons.forEach((btn) => {
    btn.addEventListener("click", () => dialog.close());
  });

  // Light dismiss when clicking outside the modal surface
  dialog.addEventListener("click", (event) => {
    const rect = dialog.getBoundingClientRect();
    const clickedOutside =
      event.clientX < rect.left ||
      event.clientX > rect.right ||
      event.clientY < rect.top ||
      event.clientY > rect.bottom;
    if (clickedOutside) {
      dialog.close();
    }
  });

  function open(project) {
    if (!project) return;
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
      caseLinkEl.href = project.caseStudyUrl || "pages/case-study-template.html";
    }

    if (typeof dialog.showModal === "function") {
      dialog.showModal();
    } else {
      dialog.setAttribute("open", "");
    }
  }

  return { open };
};
