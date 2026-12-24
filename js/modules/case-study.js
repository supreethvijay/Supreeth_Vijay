/* ==========================================================================
   Dynamic Playable Case Study Hydrator
   Reads ?project=<id> and populates pages/case-study-template.html automatically.
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  const projects = (window.Portfolio && window.Portfolio.PROJECTS) || [];
  if (!projects.length) return;

  const params = new URLSearchParams(window.location.search);
  const projectId = params.get("project");
  const project = projects.find((p) => p.id === projectId) || projects[0];

  document.title = `${project.title} — Supreeth Vijay`;

  const setText = (id, text) => {
    const el = document.getElementById(id);
    if (el) el.textContent = text;
  };

  setText("cs-eyebrow", `${project.categoryLabel} · ${project.year} · ${project.domain}`);
  setText("cs-title", project.title);
  setText("cs-summary", project.overview);
  setText("cs-role", project.role);
  setText("cs-challenge", project.challenge || project.summary);
  setText("cs-solution", project.solution || project.overview);
  setText("cs-motion-spec", project.motionSpec || "60fps responsive motion tokens");

  const metricsEl = document.getElementById("cs-metrics");
  if (metricsEl) {
    metricsEl.innerHTML = "";
    (project.metrics || []).forEach((m) => {
      const box = document.createElement("div");
      box.className = "metric-box";
      box.innerHTML = `<div class="metric-value">${m.value}</div><div class="metric-label">${m.label}</div>`;
      metricsEl.appendChild(box);
    });
  }

  const tagsEl = document.getElementById("cs-tags");
  if (tagsEl) {
    tagsEl.innerHTML = "";
    (project.tools || []).forEach((t) => {
      const span = document.createElement("span");
      span.className = "tag";
      span.textContent = t;
      tagsEl.appendChild(span);
    });
  }

  const protoFrame = document.getElementById("cs-prototype-frame");
  if (protoFrame && project.prototypeUrl) {
    protoFrame.src = `../${project.prototypeUrl}`;
  }
});
