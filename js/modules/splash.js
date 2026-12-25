(function () {
  "use strict";

  var TOTAL_DURATION_MS = 10000;
  var TUNNEL_DURATION_MS = 5800;
  var MARK_ENTER_DURATION_MS = 900;
  var FILL_START_DELAY_MS = 450;
  var FILL_DURATION_MS = 2800;
  var SOLID_DURATION_MS = 350;
  var EXIT_HOLD_MS = 100;
  var EXIT_DURATION_MS = 500;

  var TRAVEL_Z = 1000;
  var CARD_COUNT = 26;
  var WAYPOINTS = [
    { at: 0, x: 0, y: 0, roll: 0 },
    { at: 0.38, x: -28, y: 3, roll: -5 },
    { at: 0.72, x: 14, y: -3, roll: 5 },
    { at: 1, x: 0, y: 0, roll: 0 }
  ];

  /* Original minimalist UI card themes matching the design system */
  var CARD_THEMES = [
    { bg: "#141225", panel: "#1d1a34", bar: "#2a264b", accent: "#5c4ae1", soft: "#d1ccfa", muted: "#7c77a3", type: "ai-chat" },
    { bg: "#f8f4ec", panel: "#ffffff", bar: "#efe8db", accent: "#5c4ae1", soft: "#dad5f7", muted: "#9a9387", type: "design-canvas" },
    { bg: "#111018", panel: "#1a1826", bar: "#242136", accent: "#ff9d5c", soft: "#f6d77c", muted: "#8c86a8", type: "motion-curve" },
    { bg: "#fcfaf5", panel: "#ffffff", bar: "#e8e2d6", accent: "#5c4ae1", soft: "#f6a493", muted: "#8e8980", type: "kanban" },
    { bg: "#16141f", panel: "#201d2d", bar: "#2b2740", accent: "#a091ff", soft: "#4ade80", muted: "#8a85a6", type: "code-editor" },
    { bg: "#f4f1fb", panel: "#ffffff", bar: "#e4def8", accent: "#5c4ae1", soft: "#ff9d5c", muted: "#87829d", type: "analytics" },
    { bg: "#0e0b09", panel: "#1a1512", bar: "#28201b", accent: "#ff9d5c", soft: "#d1ccfa", muted: "#a89c90", type: "tokens" },
    { bg: "#faf7f0", panel: "#ffffff", bar: "#ede7da", accent: "#5c4ae1", soft: "#f6d77c", muted: "#918a7e", type: "wireframe" }
  ];

  function lerp(a, b, t) {
    return a + (b - a) * t;
  }

  function clamp01(v) {
    return Math.min(1, Math.max(0, v));
  }

  function round2(v) {
    return Math.round(v * 100) / 100;
  }

  function sampleWaypoint(progress, prop) {
    var idx = WAYPOINTS.findIndex(function (w) {
      return w.at >= progress;
    });
    var prevIndex = Math.max(0, idx - 1);
    var a = WAYPOINTS[prevIndex];
    var b = WAYPOINTS[Math.min(WAYPOINTS.length - 1, prevIndex + 1)];
    if (a === b) return a[prop];
    var local = (progress - a.at) / (b.at - a.at);
    var smooth = local * local * (3 - 2 * local);
    return lerp(a[prop], b[prop], smooth);
  }

  function sampleCamera(progress) {
    var t = clamp01(progress);
    if (t === 0) return { x: 0, y: 0, z: 0, roll: 0 };
    if (t === 1) return { x: 0, y: 0, z: TRAVEL_Z, roll: 0 };
    return {
      x: sampleWaypoint(t, "x"),
      y: sampleWaypoint(t, "y"),
      z: TRAVEL_Z * lerp(t, Math.pow(t, 4), 0.8),
      roll: sampleWaypoint(t, "roll")
    };
  }

  function cardVisibility(cardZ, camZ) {
    var depth = cardZ + camZ;
    return clamp01((depth + 380) / 140) * clamp01((70 - depth) / 30);
  }

  function opacityFrame(alpha) {
    var a = round2(alpha);
    return {
      opacity: a,
      visibility: a > 0 ? "visible" : "hidden"
    };
  }

  function worldTransform(cam) {
    return (
      "rotate(" +
      round2(cam.roll) +
      "deg) translate3d(" +
      round2(-cam.x) +
      "em, " +
      round2(-cam.y) +
      "em, " +
      round2(cam.z) +
      "em)"
    );
  }

  function buildCardMarkup(theme) {
    var body = "";

    if (theme.type === "ai-chat") {
      body =
        '<rect x="26" y="42" width="110" height="176" rx="10" fill="' + theme.panel + '"/>' +
        '<rect x="40" y="58" width="64" height="8" rx="4" fill="' + theme.accent + '"/>' +
        '<rect x="40" y="76" width="80" height="6" rx="3" fill="' + theme.muted + '" opacity="0.5"/>' +
        '<rect x="40" y="90" width="70" height="6" rx="3" fill="' + theme.muted + '" opacity="0.35"/>' +
        '<rect x="40" y="104" width="76" height="6" rx="3" fill="' + theme.muted + '" opacity="0.35"/>' +
        '<rect x="154" y="42" width="260" height="118" rx="12" fill="' + theme.panel + '"/>' +
        '<rect x="172" y="60" width="142" height="10" rx="5" fill="' + theme.soft + '"/>' +
        '<rect x="172" y="80" width="214" height="7" rx="3.5" fill="' + theme.muted + '" opacity="0.55"/>' +
        '<rect x="172" y="95" width="188" height="7" rx="3.5" fill="' + theme.muted + '" opacity="0.4"/>' +
        '<rect x="172" y="116" width="84" height="24" rx="12" fill="' + theme.accent + '"/>' +
        '<rect x="266" y="116" width="74" height="24" rx="12" fill="' + theme.bar + '"/>' +
        '<rect x="154" y="172" width="260" height="46" rx="23" fill="' + theme.bar + '"/>' +
        '<circle cx="390" cy="195" r="14" fill="' + theme.accent + '"/>';
    } else if (theme.type === "motion-curve") {
      body =
        '<rect x="26" y="42" width="246" height="176" rx="12" fill="' + theme.panel + '"/>' +
        '<path d="M50 186 C110 186, 128 66, 246 66" fill="none" stroke="' + theme.accent + '" stroke-width="4" stroke-linecap="round"/>' +
        '<line x1="50" y1="186" x2="112" y2="186" stroke="' + theme.soft + '" stroke-width="2" stroke-dasharray="4 4"/>' +
        '<line x1="246" y1="66" x2="160" y2="66" stroke="' + theme.soft + '" stroke-width="2" stroke-dasharray="4 4"/>' +
        '<circle cx="50" cy="186" r="6" fill="' + theme.soft + '"/>' +
        '<circle cx="246" cy="66" r="6" fill="' + theme.soft + '"/>' +
        '<circle cx="112" cy="186" r="5" fill="' + theme.accent + '"/>' +
        '<circle cx="160" cy="66" r="5" fill="' + theme.accent + '"/>' +
        '<rect x="288" y="42" width="126" height="82" rx="12" fill="' + theme.panel + '"/>' +
        '<rect x="304" y="60" width="72" height="8" rx="4" fill="' + theme.soft + '"/>' +
        '<rect x="304" y="80" width="94" height="6" rx="3" fill="' + theme.bar + '"/>' +
        '<rect x="304" y="80" width="62" height="6" rx="3" fill="' + theme.accent + '"/>' +
        '<rect x="288" y="136" width="126" height="82" rx="12" fill="' + theme.panel + '"/>' +
        '<rect x="304" y="156" width="90" height="10" rx="5" fill="' + theme.muted + '" opacity="0.5"/>' +
        '<rect x="304" y="176" width="58" height="24" rx="12" fill="' + theme.accent + '"/>';
    } else if (theme.type === "design-canvas") {
      body =
        '<rect x="26" y="42" width="76" height="176" rx="10" fill="' + theme.panel + '"/>' +
        '<rect x="40" y="58" width="48" height="10" rx="5" fill="' + theme.bar + '"/>' +
        '<rect x="40" y="78" width="48" height="10" rx="5" fill="' + theme.soft + '"/>' +
        '<rect x="40" y="98" width="48" height="10" rx="5" fill="' + theme.bar + '"/>' +
        '<rect x="118" y="42" width="212" height="176" rx="12" fill="' + theme.panel + '"/>' +
        '<rect x="138" y="62" width="172" height="72" rx="10" fill="' + theme.soft + '"/>' +
        '<circle cx="176" cy="98" r="20" fill="' + theme.accent + '"/>' +
        '<rect x="210" y="84" width="80" height="10" rx="5" fill="' + theme.accent + '" opacity="0.8"/>' +
        '<rect x="210" y="102" width="56" height="7" rx="3.5" fill="' + theme.muted + '"/>' +
        '<rect x="138" y="150" width="80" height="48" rx="8" fill="' + theme.bar + '"/>' +
        '<rect x="230" y="150" width="80" height="48" rx="8" fill="' + theme.bar + '"/>' +
        '<rect x="346" y="42" width="68" height="176" rx="10" fill="' + theme.panel + '"/>' +
        '<circle cx="380" cy="76" r="14" fill="' + theme.accent + '"/>' +
        '<circle cx="380" cy="114" r="14" fill="' + theme.soft + '"/>';
    } else if (theme.type === "analytics") {
      body =
        '<rect x="26" y="42" width="118" height="72" rx="10" fill="' + theme.panel + '"/>' +
        '<rect x="42" y="58" width="48" height="7" rx="3.5" fill="' + theme.muted + '"/>' +
        '<rect x="42" y="76" width="76" height="18" rx="6" fill="' + theme.accent + '"/>' +
        '<rect x="158" y="42" width="118" height="72" rx="10" fill="' + theme.panel + '"/>' +
        '<rect x="174" y="58" width="56" height="7" rx="3.5" fill="' + theme.muted + '"/>' +
        '<rect x="174" y="76" width="68" height="18" rx="6" fill="' + theme.soft + '"/>' +
        '<rect x="290" y="42" width="124" height="72" rx="10" fill="' + theme.panel + '"/>' +
        '<rect x="306" y="58" width="52" height="7" rx="3.5" fill="' + theme.muted + '"/>' +
        '<rect x="306" y="76" width="82" height="18" rx="6" fill="' + theme.bar + '"/>' +
        '<rect x="26" y="128" width="388" height="90" rx="12" fill="' + theme.panel + '"/>' +
        '<rect x="52" y="176" width="26" height="28" rx="5" fill="' + theme.bar + '"/>' +
        '<rect x="92" y="160" width="26" height="44" rx="5" fill="' + theme.accent + '" opacity="0.55"/>' +
        '<rect x="132" y="148" width="26" height="56" rx="5" fill="' + theme.accent + '"/>' +
        '<rect x="172" y="166" width="26" height="38" rx="5" fill="' + theme.soft + '"/>' +
        '<rect x="212" y="142" width="26" height="62" rx="5" fill="' + theme.accent + '"/>' +
        '<rect x="252" y="156" width="26" height="48" rx="5" fill="' + theme.accent + '" opacity="0.7"/>' +
        '<rect x="292" y="138" width="26" height="66" rx="5" fill="' + theme.accent + '"/>' +
        '<rect x="332" y="152" width="26" height="52" rx="5" fill="' + theme.soft + '"/>';
    } else if (theme.type === "kanban") {
      body =
        '<rect x="26" y="42" width="120" height="176" rx="10" fill="' + theme.panel + '"/>' +
        '<rect x="38" y="56" width="96" height="42" rx="8" fill="#f6d77c"/>' +
        '<rect x="38" y="108" width="96" height="42" rx="8" fill="' + theme.bar + '"/>' +
        '<rect x="38" y="160" width="96" height="42" rx="8" fill="' + theme.soft + '"/>' +
        '<rect x="160" y="42" width="120" height="176" rx="10" fill="' + theme.panel + '"/>' +
        '<rect x="172" y="56" width="96" height="54" rx="8" fill="' + theme.accent + '" opacity="0.16"/>' +
        '<rect x="182" y="68" width="54" height="7" rx="3.5" fill="' + theme.accent + '"/>' +
        '<rect x="172" y="120" width="96" height="48" rx="8" fill="#efe3c8"/>' +
        '<rect x="294" y="42" width="120" height="176" rx="10" fill="' + theme.panel + '"/>' +
        '<rect x="306" y="56" width="96" height="42" rx="8" fill="' + theme.bar + '"/>' +
        '<rect x="306" y="108" width="96" height="68" rx="8" fill="' + theme.accent + '"/>';
    } else if (theme.type === "code-editor") {
      body =
        '<rect x="26" y="42" width="92" height="176" rx="10" fill="' + theme.panel + '"/>' +
        '<rect x="132" y="42" width="282" height="176" rx="10" fill="' + theme.panel + '"/>' +
        '<rect x="150" y="60" width="92" height="7" rx="3.5" fill="' + theme.accent + '"/>' +
        '<rect x="166" y="78" width="164" height="7" rx="3.5" fill="' + theme.soft + '"/>' +
        '<rect x="166" y="96" width="128" height="7" rx="3.5" fill="' + theme.muted + '"/>' +
        '<rect x="182" y="114" width="196" height="7" rx="3.5" fill="' + theme.accent + '" opacity="0.7"/>' +
        '<rect x="182" y="132" width="144" height="7" rx="3.5" fill="' + theme.muted + '" opacity="0.6"/>' +
        '<rect x="166" y="150" width="176" height="7" rx="3.5" fill="' + theme.soft + '" opacity="0.8"/>' +
        '<rect x="150" y="168" width="82" height="7" rx="3.5" fill="' + theme.accent + '"/>' +
        '<rect x="150" y="188" width="114" height="16" rx="8" fill="' + theme.bar + '"/>';
    } else if (theme.type === "tokens") {
      body =
        '<rect x="26" y="42" width="388" height="82" rx="12" fill="' + theme.panel + '"/>' +
        '<circle cx="72" cy="83" r="22" fill="#5c4ae1"/>' +
        '<circle cx="132" cy="83" r="22" fill="#d1ccfa"/>' +
        '<circle cx="192" cy="83" r="22" fill="#ff9d5c"/>' +
        '<circle cx="252" cy="83" r="22" fill="#f8f4ec"/>' +
        '<circle cx="312" cy="83" r="22" fill="#f6d77c"/>' +
        '<circle cx="372" cy="83" r="22" fill="#4ade80"/>' +
        '<rect x="26" y="138" width="186" height="80" rx="12" fill="' + theme.panel + '"/>' +
        '<rect x="44" y="156" width="110" height="16" rx="5" fill="' + theme.soft + '"/>' +
        '<rect x="44" y="182" width="144" height="8" rx="4" fill="' + theme.muted + '" opacity="0.6"/>' +
        '<rect x="228" y="138" width="186" height="80" rx="12" fill="' + theme.panel + '"/>' +
        '<rect x="246" y="158" width="150" height="38" rx="19" fill="' + theme.accent + '"/>';
    } else {
      body =
        '<rect x="26" y="42" width="180" height="176" rx="12" fill="' + theme.panel + '"/>' +
        '<rect x="44" y="60" width="144" height="78" rx="8" fill="' + theme.bar + '"/>' +
        '<rect x="44" y="152" width="108" height="10" rx="5" fill="' + theme.accent + '"/>' +
        '<rect x="44" y="172" width="140" height="7" rx="3.5" fill="' + theme.muted + '" opacity="0.5"/>' +
        '<rect x="44" y="188" width="116" height="7" rx="3.5" fill="' + theme.muted + '" opacity="0.35"/>' +
        '<rect x="222" y="42" width="192" height="82" rx="12" fill="' + theme.panel + '"/>' +
        '<rect x="240" y="60" width="84" height="46" rx="8" fill="' + theme.soft + '"/>' +
        '<rect x="336" y="64" width="60" height="8" rx="4" fill="' + theme.muted + '"/>' +
        '<rect x="336" y="80" width="44" height="8" rx="4" fill="' + theme.accent + '"/>' +
        '<rect x="222" y="136" width="192" height="82" rx="12" fill="' + theme.panel + '"/>' +
        '<rect x="240" y="156" width="156" height="12" rx="6" fill="' + theme.bar + '"/>' +
        '<rect x="240" y="180" width="104" height="18" rx="9" fill="' + theme.accent + '"/>';
    }

    return (
      '<svg viewBox="0 0 440 236" preserveAspectRatio="xMidYMid slice" aria-hidden="true">' +
      '<rect width="440" height="236" fill="' + theme.bg + '"/>' +
      '<rect x="0" y="0" width="440" height="28" fill="' + theme.bar + '"/>' +
      '<circle cx="18" cy="14" r="4" fill="' + theme.muted + '" opacity="0.65"/>' +
      '<circle cx="32" cy="14" r="4" fill="' + theme.muted + '" opacity="0.45"/>' +
      '<circle cx="46" cy="14" r="4" fill="' + theme.muted + '" opacity="0.3"/>' +
      '<rect x="160" y="9" width="120" height="10" rx="5" fill="' + theme.bg + '" opacity="0.45"/>' +
      body +
      "</svg>"
    );
  }

  function createCards(worldEl) {
    var specs = [];
    var frag = document.createDocumentFragment();

    for (var i = 0; i < CARD_COUNT; i++) {
      var angle = i * 2.39996 + 0.6;
      var across = Math.cos(angle);
      var up = Math.sin(angle);
      var spec = {
        across: across,
        up: up,
        z: 18 - i * 36,
        rotateX: Math.round(up * 20),
        rotateY: Math.round(-across * 38),
        rotateZ: ((i * 37) % 7) - 3
      };
      specs.push(spec);

      var card = document.createElement("div");
      card.className = "ui-card";
      var vis = opacityFrame(cardVisibility(spec.z, 0));
      card.style.transform =
        "translate(-50%, -50%) translate3d(calc(var(--across) * " +
        spec.across.toFixed(3) +
        "), calc(var(--up) * " +
        spec.up.toFixed(3) +
        "), " +
        spec.z +
        "vmin) rotateY(" +
        spec.rotateY +
        "deg) rotateX(" +
        spec.rotateX +
        "deg) rotateZ(" +
        spec.rotateZ +
        "deg)";
      card.style.opacity = String(vis.opacity);
      card.style.visibility = vis.visibility;

      var face = document.createElement("div");
      face.className = "ui-face";
      face.innerHTML = buildCardMarkup(CARD_THEMES[i % CARD_THEMES.length]);
      card.appendChild(face);
      frag.appendChild(card);
    }

    worldEl.appendChild(frag);
    return specs;
  }

  function buildKeyframes(specs, steps) {
    var cameras = [];
    for (var i = 0; i <= steps; i++) {
      cameras.push(sampleCamera(i / steps));
    }
    return {
      world: cameras.map(function (c) {
        return { transform: worldTransform(c) };
      }),
      cards: specs.map(function (spec) {
        return cameras.map(function (cam) {
          return opacityFrame(cardVisibility(spec.z, cam.z));
        });
      })
    };
  }

  function easeInOutCubic(t) {
    return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  }

  function initSplash() {
    var loader = document.getElementById("splash-loader");
    if (!loader) return;

    if (document.documentElement.classList.contains("loader-skip")) {
      loader.remove();
      return;
    }

    var intro = loader.querySelector(".intro");
    var world = loader.querySelector(".intro__world");
    var bg = loader.querySelector(".intro__bg");
    var glow = loader.querySelector(".intro__glow");
    var flash = loader.querySelector(".intro__flash");
    var mark = loader.querySelector(".loader__mark");
    var tagline = loader.querySelector(".loader__tagline");
    var dashes = Array.prototype.slice.call(loader.querySelectorAll(".loader__dash"));
    var svPath = loader.querySelector(".loader__sv-path");
    var pin = loader.querySelector(".loader__pin");

    if (!intro || !world || !mark || !svPath || !pin) {
      loader.remove();
      return;
    }

    var reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var rootEl = document.documentElement;
    var prevOverflow = rootEl.style.overflow;
    rootEl.style.overflow = "hidden";
    loader.classList.add("loader--live");

    var animations = [];
    var timers = [];
    var rafId = null;
    var finished = false;

    function trackAnim(el, frames, opts) {
      if (!el || typeof el.animate !== "function") return null;
      var anim = el.animate(frames, Object.assign({ fill: "forwards" }, opts));
      animations.push(anim);
      return anim;
    }

    function finishSplash() {
      if (finished) return;
      finished = true;
      timers.forEach(clearTimeout);
      if (rafId) cancelAnimationFrame(rafId);
      animations.forEach(function (a) {
        try {
          a.cancel();
        } catch (e) {}
      });
      document.removeEventListener("keydown", onKeyDown);
      rootEl.style.overflow = prevOverflow;
      loader.remove();
    }

    function fadeOutAndFinish() {
      if (finished) return;
      var fadeAnim = trackAnim(
        loader,
        [{ opacity: 1 }, { opacity: 0 }],
        { duration: EXIT_DURATION_MS, easing: "cubic-bezier(0.4, 0, 0.2, 1)" }
      );
      if (fadeAnim && fadeAnim.finished) {
        fadeAnim.finished.then(finishSplash).catch(finishSplash);
      } else {
        timers.push(setTimeout(finishSplash, EXIT_DURATION_MS));
      }
    }

    function runMarkDraw(durationMs) {
      var start = performance.now();
      var dashCount = dashes.length;
      var dashWindow = 0.2;
      var pathStart = 0.18;
      var pathSpan = 0.82;

      function step(now) {
        if (finished) return;
        var raw = clamp01((now - start) / durationMs);

        /* 1. Sequentially ignite the 3 starting trail dashes */
        dashes.forEach(function (dash, idx) {
          var segStart = (idx / Math.max(1, dashCount)) * dashWindow;
          var segLen = dashWindow / Math.max(1, dashCount);
          var local = clamp01((raw - segStart) / segLen);
          dash.style.opacity = local > 0 ? "1" : "0";
          dash.style.strokeDashoffset = String(round2((1 - easeInOutCubic(local)) * 102));
        });

        /* 2. Draw the continuous SV monogram curve (Red -> Green) */
        var pathProgress = clamp01((raw - pathStart) / pathSpan);
        svPath.style.opacity = pathProgress > 0 ? "1" : "0";
        svPath.style.strokeDashoffset = String(round2((1 - easeInOutCubic(pathProgress)) * 102));

        if (raw < 1) {
          rafId = requestAnimationFrame(step);
        } else {
          /* 3. Pop in the teal destination pin & reveal "Map to Meaning" below */
          if (tagline) {
            trackAnim(
              tagline,
              [
                { opacity: 0, transform: "translateY(14px)" },
                { opacity: 1, transform: "translateY(0)" }
              ],
              { duration: SOLID_DURATION_MS + 180, easing: "cubic-bezier(0.16, 1, 0.3, 1)" }
            );
          }

          var pinAnim = trackAnim(
            pin,
            [
              { opacity: 0, transform: "scale(0.35) translateY(-10px)" },
              { opacity: 1, transform: "scale(1.08) translateY(0)", offset: 0.65 },
              { opacity: 1, transform: "scale(1) translateY(0)" }
            ],
            { duration: SOLID_DURATION_MS + 120, easing: "cubic-bezier(0.16, 1, 0.3, 1)" }
          );
          if (pinAnim && pinAnim.finished) {
            pinAnim.finished
              .then(function () {
                timers.push(setTimeout(fadeOutAndFinish, EXIT_HOLD_MS + 350));
              })
              .catch(fadeOutAndFinish);
          } else {
            timers.push(setTimeout(fadeOutAndFinish, SOLID_DURATION_MS + EXIT_HOLD_MS + 470));
          }
        }
      }
      rafId = requestAnimationFrame(step);
    }

    function onKeyDown(e) {
      if (e.key === "Escape") {
        fadeOutAndFinish();
      }
    }
    document.addEventListener("keydown", onKeyDown);

    /* Strict 10-second ceiling so the splash never runs longer than 10 seconds */
    timers.push(setTimeout(finishSplash, TOTAL_DURATION_MS));

    if (reducedMotion) {
      loader.classList.add("loader--reduced");
      intro.style.display = "none";
      dashes.forEach(function (d) {
        d.style.opacity = "1";
        d.style.strokeDashoffset = "0";
      });
      svPath.style.opacity = "1";
      svPath.style.strokeDashoffset = "0";
      pin.style.opacity = "1";
      pin.style.transform = "scale(1)";
      timers.push(setTimeout(fadeOutAndFinish, 1400));
      return;
    }

    /* Phase 1: 3D UI-card tunnel fly-through */
    world.style.transform = worldTransform(sampleCamera(0));
    var cardSpecs = createCards(world);
    var keyframes = buildKeyframes(cardSpecs, 64);
    var cardNodes = world.querySelectorAll(".ui-card");

    keyframes.cards.forEach(function (frames, idx) {
      trackAnim(cardNodes[idx], frames, { duration: TUNNEL_DURATION_MS });
    });

    trackAnim(
      bg,
      [{ transform: "scale(1)" }, { transform: "scale(1.35)" }],
      { duration: TUNNEL_DURATION_MS, easing: "cubic-bezier(0.5, 0, 0.9, 0.6)" }
    );

    trackAnim(
      glow,
      [
        { transform: "scale(1)", opacity: 0.9 },
        { transform: "scale(1.6)", opacity: 1, offset: 0.68 },
        { transform: "scale(16)", opacity: 1 }
      ],
      { duration: TUNNEL_DURATION_MS }
    );

    trackAnim(
      flash,
      [
        { opacity: 0 },
        { opacity: 0, offset: 0.86 },
        { opacity: 1 }
      ],
      { duration: TUNNEL_DURATION_MS }
    );

    var worldAnim = trackAnim(world, keyframes.world, { duration: TUNNEL_DURATION_MS });

    function startPhaseTwo() {
      if (finished) return;
      intro.style.display = "none";

      trackAnim(
        mark,
        [
          { transform: "scale(6)", opacity: 0 },
          { opacity: 1, offset: 0.2 },
          { transform: "scale(1)", opacity: 1 }
        ],
        { duration: MARK_ENTER_DURATION_MS, easing: "cubic-bezier(0.16, 1, 0.3, 1)" }
      );

      timers.push(
        setTimeout(function () {
          runMarkDraw(FILL_DURATION_MS - 500);
        }, FILL_START_DELAY_MS)
      );
    }

    if (worldAnim && worldAnim.finished) {
      worldAnim.finished.then(startPhaseTwo).catch(function () {});
    } else {
      timers.push(setTimeout(startPhaseTwo, TUNNEL_DURATION_MS));
    }
  }

  window.SVPortfolio = window.SVPortfolio || {};
  window.SVPortfolio.initSplash = initSplash;
})();
