/* ==========================================================================
   Spatial Infinite Studio Canvas Module
   Pan, zoom, cluster jumps, sticky notes, project nodes & live minimap.
   ========================================================================== */

window.Portfolio = window.Portfolio || {};

window.Portfolio.initStudioCanvas = function initStudioCanvas(onSelectProject) {
  const shell = document.getElementById("studio-canvas-shell");
  const world = document.getElementById("canvas-world");
  const zoomReadout = document.getElementById("canvas-zoom-readout");
  const minimap = document.getElementById("canvas-minimap");
  const minimapViewport = document.getElementById("minimap-viewport");
  const jumpContainer = document.getElementById("canvas-cluster-jumps");

  if (!shell || !world) {
    return { setFilter: () => {}, fitAll: () => {}, focusCluster: () => {} };
  }

  const WORLD_W = 1900;
  const WORLD_H = 1200;
  const MIN_SCALE = 0.42;
  const MAX_SCALE = 1.45;

  const state = {
    x: -20,
    y: -20,
    scale: 0.72,
    activeCategory: "all"
  };

  function clampScale(val) {
    return Math.min(MAX_SCALE, Math.max(MIN_SCALE, val));
  }

  function applyTransform(animate = false) {
    world.style.transition = animate ? "transform 420ms cubic-bezier(0.16, 1, 0.3, 1)" : "none";
    world.style.transform = `translate3d(${state.x}px, ${state.y}px, 0) scale(${state.scale})`;

    // Subtle synchronized dot-grid panning
    shell.style.backgroundPosition = `${state.x}px ${state.y}px`;
    shell.style.backgroundSize = `${Math.max(14, 26 * state.scale)}px ${Math.max(14, 26 * state.scale)}px`;

    if (zoomReadout) {
      zoomReadout.textContent = `${Math.round(state.scale * 100)}%`;
    }
    updateMinimap();
  }

  function updateMinimap() {
    if (!minimap || !minimapViewport) return;
    const mapW = minimap.clientWidth || 158;
    const mapH = minimap.clientHeight || 100;
    const shellW = shell.clientWidth || 900;
    const shellH = shell.clientHeight || 580;

    const vx = (-state.x / state.scale / WORLD_W) * mapW;
    const vy = (-state.y / state.scale / WORLD_H) * mapH;
    const vw = (shellW / state.scale / WORLD_W) * mapW;
    const vh = (shellH / state.scale / WORLD_H) * mapH;

    minimapViewport.style.left = `${Math.max(0, Math.min(mapW - 12, vx))}px`;
    minimapViewport.style.top = `${Math.max(0, Math.min(mapH - 10, vy))}px`;
    minimapViewport.style.width = `${Math.min(mapW, Math.max(16, vw))}px`;
    minimapViewport.style.height = `${Math.min(mapH, Math.max(12, vh))}px`;
  }

  function fitAll(animate = true) {
    const shellW = shell.clientWidth || 1000;
    const shellH = shell.clientHeight || 600;
    const scaleX = (shellW - 48) / 1680;
    const scaleY = (shellH - 48) / 1040;
    state.scale = clampScale(Math.min(scaleX, scaleY, 0.85));
    state.x = (shellW - 1680 * state.scale) * 0.5;
    state.y = (shellH - 1040 * state.scale) * 0.5;
    applyTransform(animate);
  }

  function focusCluster(clusterId) {
    const cluster = (window.Portfolio.CANVAS_CLUSTERS || []).find((c) => c.id === clusterId);
    if (!cluster) {
      fitAll(true);
      return;
    }
    const shellW = shell.clientWidth || 1000;
    const shellH = shell.clientHeight || 600;
    state.scale = clampScale(Math.min((shellW - 90) / cluster.w, (shellH - 90) / cluster.h, 1.0));
    state.x = shellW * 0.5 - (cluster.x + cluster.w * 0.5) * state.scale;
    state.y = shellH * 0.5 - (cluster.y + cluster.h * 0.5) * state.scale;
    applyTransform(true);
  }

  function renderBoard() {
    world.innerHTML = "";
    if (minimap) {
      minimap.querySelectorAll(".minimap-dot").forEach((d) => d.remove());
    }

    // 1. Cluster Frames
    (window.Portfolio.CANVAS_CLUSTERS || []).forEach((cluster) => {
      const box = document.createElement("div");
      box.className = "canvas-cluster";
      box.style.left = `${cluster.x}px`;
      box.style.top = `${cluster.y}px`;
      box.style.width = `${cluster.w}px`;
      box.style.height = `${cluster.h}px`;
      box.innerHTML = `<span class="canvas-cluster-label">${cluster.label}</span>`;
      world.appendChild(box);
    });

    // 2. Sticky Studio Notes
    (window.Portfolio.CANVAS_STICKIES || []).forEach((note) => {
      const sticky = document.createElement("div");
      sticky.className = "canvas-sticky";
      sticky.style.left = `${note.x}px`;
      sticky.style.top = `${note.y}px`;
      sticky.innerHTML = `<strong>${note.title}</strong>${note.text}`;
      world.appendChild(sticky);
    });

    // 3. Project Nodes
    (window.Portfolio.PROJECTS || []).forEach((project) => {
      const node = document.createElement("article");
      node.className = "canvas-node";
      node.dataset.category = project.category;
      node.style.left = `${project.canvasPos ? project.canvasPos.x : 100}px`;
      node.style.top = `${project.canvasPos ? project.canvasPos.y : 100}px`;
      node.tabIndex = 0;
      node.setAttribute("role", "button");
      node.setAttribute("aria-label", `Inspect ${project.title}`);

      node.innerHTML = `
        <div class="canvas-node-head" style="--thumb-gradient: ${project.gradient}">
          <div class="project-thumb-top">
            <span class="project-thumb-badge">${project.categoryLabel}</span>
            ${project.prototypeUrl ? '<span class="playable-badge">▶ Playable</span>' : ""}
          </div>
          <span class="project-thumb-glyph" aria-hidden="true">${project.glyph}</span>
        </div>
        <div class="canvas-node-body">
          <div class="project-meta"><span>${project.domain}</span><span>${project.year}</span></div>
          <h3 class="canvas-node-title">${project.title}</h3>
          <p class="canvas-node-desc">${project.summary}</p>
        </div>
      `;

      let downX = 0;
      let downY = 0;
      node.addEventListener("pointerdown", (e) => {
        downX = e.clientX;
        downY = e.clientY;
      });
      node.addEventListener("click", (e) => {
        const moved = Math.hypot(e.clientX - downX, e.clientY - downY);
        if (moved < 6 && typeof onSelectProject === "function") {
          onSelectProject(project, "prototype");
        }
      });
      node.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          if (typeof onSelectProject === "function") onSelectProject(project, "prototype");
        }
      });

      world.appendChild(node);

      if (minimap) {
        const dot = document.createElement("div");
        dot.className = "minimap-dot";
        dot.style.left = `${((project.canvasPos ? project.canvasPos.x : 100) / WORLD_W) * 100}%`;
        dot.style.top = `${((project.canvasPos ? project.canvasPos.y : 100) / WORLD_H) * 100}%`;
        minimap.appendChild(dot);
      }
    });

    // 4. Cluster Jump Chips in Canvas HUD
    if (jumpContainer) {
      jumpContainer.innerHTML = "";
      (window.Portfolio.CANVAS_CLUSTERS || []).forEach((cluster) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "canvas-jump-btn";
        btn.textContent = cluster.label;
        btn.addEventListener("click", (e) => {
          e.stopPropagation();
          focusCluster(cluster.id);
        });
        jumpContainer.appendChild(btn);
      });
    }
  }

  // Panning via Pointer Events
  let isPanning = false;
  let startX = 0;
  let startY = 0;
  let originX = 0;
  let originY = 0;

  shell.addEventListener("pointerdown", (e) => {
    if (e.target.closest(".canvas-controls, .canvas-minimap, .canvas-hud-top")) return;
    isPanning = true;
    startX = e.clientX;
    startY = e.clientY;
    originX = state.x;
    originY = state.y;
    shell.classList.add("is-dragging");
  });

  window.addEventListener("pointermove", (e) => {
    if (!isPanning) return;
    state.x = originX + (e.clientX - startX);
    state.y = originY + (e.clientY - startY);
    applyTransform(false);
  });

  window.addEventListener("pointerup", () => {
    if (!isPanning) return;
    isPanning = false;
    shell.classList.remove("is-dragging");
  });

  // Wheel Zoom (Ctrl/Cmd + wheel or pinch on trackpad)
  shell.addEventListener(
    "wheel",
    (e) => {
      if (!e.ctrlKey && !e.metaKey) return;
      e.preventDefault();
      const rect = shell.getBoundingClientRect();
      const px = e.clientX - rect.left;
      const py = e.clientY - rect.top;
      const prevScale = state.scale;
      const nextScale = clampScale(prevScale * (e.deltaY < 0 ? 1.1 : 0.91));
      const factor = nextScale / prevScale;
      state.x = px - (px - state.x) * factor;
      state.y = py - (py - state.y) * factor;
      state.scale = nextScale;
      applyTransform(false);
    },
    { passive: false }
  );

  // Zoom Toolbar Buttons
  const zoomInBtn = document.getElementById("canvas-zoom-in");
  const zoomOutBtn = document.getElementById("canvas-zoom-out");
  const fitBtn = document.getElementById("canvas-fit-btn");

  function zoomBy(mult) {
    const cx = (shell.clientWidth || 900) * 0.5;
    const cy = (shell.clientHeight || 580) * 0.5;
    const prev = state.scale;
    const next = clampScale(prev * mult);
    const factor = next / prev;
    state.x = cx - (cx - state.x) * factor;
    state.y = cy - (cy - state.y) * factor;
    state.scale = next;
    applyTransform(true);
  }

  if (zoomInBtn) zoomInBtn.addEventListener("click", () => zoomBy(1.18));
  if (zoomOutBtn) zoomOutBtn.addEventListener("click", () => zoomBy(0.84));
  if (fitBtn) fitBtn.addEventListener("click", () => fitAll(true));

  // Click on Minimap to Jump Viewport
  if (minimap) {
    minimap.addEventListener("click", (e) => {
      e.stopPropagation();
      const rect = minimap.getBoundingClientRect();
      const rx = (e.clientX - rect.left) / rect.width;
      const ry = (e.clientY - rect.top) / rect.height;
      const shellW = shell.clientWidth || 900;
      const shellH = shell.clientHeight || 580;
      state.x = shellW * 0.5 - rx * WORLD_W * state.scale;
      state.y = shellH * 0.5 - ry * WORLD_H * state.scale;
      applyTransform(true);
    });
  }

  function setFilter(category) {
    state.activeCategory = category;
    world.querySelectorAll(".canvas-node").forEach((node) => {
      const matches = category === "all" || node.dataset.category === category;
      node.classList.toggle("is-dimmed", !matches);
    });
    if (category !== "all" && !shell.hidden) {
      focusCluster(category);
    }
  }

  renderBoard();
  fitAll(false);

  return { setFilter, fitAll, focusCluster };
};
