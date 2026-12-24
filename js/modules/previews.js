/* ==========================================================================
   Interactive Motion State-Machine Previews & Hover-Play Video Support
   Renders lightweight procedural previews per discipline + optional <video>.
   ========================================================================== */

window.Portfolio = window.Portfolio || {};

window.Portfolio.createCardPreview = function createCardPreview(project) {
  const layer = document.createElement("div");
  layer.className = "project-preview-layer";
  layer.setAttribute("aria-hidden", "true");

  const svgMap = {
    "ai-neural": `
      <svg class="sm-svg" viewBox="0 0 320 200" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle class="sm-node-ring" cx="160" cy="100" r="46" stroke="rgba(56,232,198,0.4)" stroke-width="1.5" stroke-dasharray="6 6"/>
        <circle class="sm-node-ring" cx="160" cy="100" r="76" stroke="rgba(124,92,255,0.3)" stroke-width="1.2"/>
        <g class="sm-orbit">
          <line x1="90" y1="68" x2="160" y2="100" stroke="rgba(255,255,255,0.22)" stroke-width="1.2"/>
          <line x1="230" y1="74" x2="160" y2="100" stroke="rgba(255,255,255,0.22)" stroke-width="1.2"/>
          <line x1="210" y1="146" x2="160" y2="100" stroke="rgba(255,255,255,0.22)" stroke-width="1.2"/>
          <circle cx="90" cy="68" r="5" fill="#38E8C6"/>
          <circle cx="230" cy="74" r="5" fill="#7C5CFF"/>
          <circle cx="210" cy="146" r="4.5" fill="#FF6B9D"/>
        </g>
        <circle cx="160" cy="100" r="14" fill="rgba(56,232,198,0.25)" stroke="#38E8C6" stroke-width="2"/>
      </svg>
    `,
    "gesture-orbit": `
      <svg class="sm-svg" viewBox="0 0 320 200" fill="none" xmlns="http://www.w3.org/2000/svg">
        <g class="sm-orbit">
          <rect x="112" y="54" width="96" height="92" rx="22" stroke="rgba(255,255,255,0.35)" stroke-width="1.8"/>
          <rect x="128" y="70" width="64" height="60" rx="16" fill="rgba(124,92,255,0.28)" stroke="#38E8C6" stroke-width="1.5"/>
          <circle cx="112" cy="100" r="5" fill="#FF6B9D"/>
          <circle cx="208" cy="100" r="5" fill="#38E8C6"/>
        </g>
      </svg>
    `,
    "kinetic-wave": `
      <svg class="sm-svg" viewBox="0 0 320 200" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path class="sm-wave" d="M20 120 C 80 35, 130 165, 190 92 C 235 38, 270 140, 305 80" stroke="#38E8C6" stroke-width="2.5" stroke-linecap="round"/>
        <path class="sm-wave" d="M20 142 C 90 70, 140 175, 200 112 C 245 65, 275 152, 305 104" stroke="rgba(124,92,255,0.75)" stroke-width="2" stroke-linecap="round"/>
      </svg>
    `,
    "motion-bars": `
      <svg class="sm-svg" viewBox="0 0 320 200" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect class="sm-bar sm-bar-1" x="96" y="88" width="22" height="58" rx="8" fill="rgba(124,92,255,0.75)"/>
        <rect class="sm-bar sm-bar-2" x="132" y="64" width="22" height="82" rx="8" fill="rgba(56,232,198,0.8)"/>
        <rect class="sm-bar sm-bar-3" x="168" y="96" width="22" height="50" rx="8" fill="rgba(255,107,157,0.75)"/>
        <rect class="sm-bar sm-bar-4" x="204" y="72" width="22" height="74" rx="8" fill="rgba(255,255,255,0.45)"/>
      </svg>
    `
  };

  layer.innerHTML = svgMap[project.previewType] || svgMap["kinetic-wave"];

  // Optional hover-to-play WebM/MP4 loop if project.video is provided
  if (project.video) {
    const video = document.createElement("video");
    video.className = "project-preview-video";
    video.src = project.video;
    video.muted = true;
    video.loop = true;
    video.playsInline = true;
    video.preload = "metadata";
    layer.appendChild(video);
  }

  return layer;
};

window.Portfolio.bindHoverVideos = function bindHoverVideos(container) {
  if (!container) return;
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (prefersReduced) return;

  container.querySelectorAll(".project-card").forEach((card) => {
    const video = card.querySelector(".project-preview-video");
    if (!video) return;
    card.addEventListener("pointerenter", () => video.play().catch(() => {}));
    card.addEventListener("pointerleave", () => {
      video.pause();
      video.currentTime = 0;
    });
  });
};
