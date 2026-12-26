(function () {
  "use strict";

  var MAX_VISUAL_FALLBACK_MS = 10000;
  var MAX_WITH_VOICEOVER_MS = 18000;
  var SOLAR_DURATION_MS = 5600;
  var MARK_ENTER_DURATION_MS = 850;
  var FILL_START_DELAY_MS = 400;
  var FILL_DURATION_MS = 2500;
  var SOLID_DURATION_MS = 350;
  var EXIT_HOLD_MS = 250;
  var EXIT_DURATION_MS = 500;

  /* 3 Concentric Orbital Rings of 3D UI Cards */
  var ORBITS = [
    { count: 4, radiusVmin: 18, speed: 0.82, dir: 1, tiltZ: 0.08, cardScale: 0.82, phaseOffset: 0.25 },
    { count: 6, radiusVmin: 32, speed: 0.56, dir: -1, tiltZ: -0.06, cardScale: 0.94, phaseOffset: 0.62 },
    { count: 8, radiusVmin: 46, speed: 0.38, dir: 1, tiltZ: 0.05, cardScale: 1.04, phaseOffset: 0.1 }
  ];

  /* Original minimalist UI card themes matching Supreeth's Design System */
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

  function clamp01(v) {
    return Math.min(1, Math.max(0, v));
  }

  function round2(v) {
    return Math.round(v * 100) / 100;
  }

  function easeInOutCubic(t) {
    return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  }

  function easeOutCubic(t) {
    return 1 - Math.pow(1 - t, 3);
  }

  function easeInQuad(t) {
    return t * t;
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

  function createSolarCards(containerEl) {
    var planets = [];
    var frag = document.createDocumentFragment();
    var themeIdx = 0;

    ORBITS.forEach(function (orbit, ringIdx) {
      for (var i = 0; i < orbit.count; i++) {
        var baseAngle = (i / orbit.count) * Math.PI * 2 + orbit.phaseOffset;
        var card = document.createElement("div");
        card.className = "ui-card";
        var face = document.createElement("div");
        face.className = "ui-face";
        face.innerHTML = buildCardMarkup(CARD_THEMES[themeIdx % CARD_THEMES.length]);
        card.appendChild(face);
        frag.appendChild(card);

        planets.push({
          el: card,
          ringIdx: ringIdx,
          radiusVmin: orbit.radiusVmin,
          baseAngle: baseAngle,
          speed: orbit.speed,
          dir: orbit.dir,
          tiltZ: orbit.tiltZ,
          cardScale: orbit.cardScale,
          bobPhase: themeIdx * 1.15
        });
        themeIdx += 1;
      }
    });

    containerEl.appendChild(frag);
    return planets;
  }

  function initSplash() {
    var loader = document.getElementById("splash-loader");
    if (!loader) return;

    if (document.documentElement.classList.contains("loader-skip")) {
      loader.remove();
      return;
    }

    var intro = loader.querySelector(".intro");
    var bg = loader.querySelector(".intro__bg");
    var solarStage = loader.querySelector(".solar-stage");
    var solarSystem = loader.querySelector(".solar__system");
    var solarCore = loader.querySelector(".solar__core");
    var solarCards = loader.querySelector(".solar__cards");
    var flash = loader.querySelector(".intro__flash");
    var mark = loader.querySelector(".loader__mark");
    var tagline = loader.querySelector(".loader__tagline");
    var dashes = Array.prototype.slice.call(loader.querySelectorAll(".loader__dash"));
    var svPath = loader.querySelector(".loader__sv-path");
    var pin = loader.querySelector(".loader__pin");

    if (!intro || !solarStage || !solarCards || !mark || !svPath || !pin) {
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
    var solarRafId = null;
    var drawRafId = null;
    var phaseTwoStarted = false;
    var visualsDone = false;
    var ceilingTimer = null;
    var exiting = false;
    var finished = false;

    /* Splash Voiceover — autoplays on load and lets the full voiceover finish
       before transitioning to the home screen (strictly splash-only) */
    var createVoiceover = window.SVPortfolio && window.SVPortfolio.createSplashVoiceover;
    var soundHint = document.getElementById("splash-audio-hint");
    var unlockEvents = ["pointerdown", "touchstart", "mousedown", "keydown", "click"];

    function removeVoiceoverUnlockListeners() {
      unlockEvents.forEach(function (evt) {
        window.removeEventListener(evt, unlockVoiceoverOnGesture, true);
      });
    }

    function syncHint(isHidden) {
      if (!soundHint) return;
      soundHint.hidden = Boolean(isHidden || finished);
    }

    function tryFinishIfReady() {
      if (finished || !visualsDone) return;
      /* If voiceover is actively speaking, wait for its final word before leaving splash */
      if (voiceover && voiceover.hasStarted() && !voiceover.isCompleted()) {
        return;
      }
      timers.push(setTimeout(fadeOutAndFinish, EXIT_HOLD_MS));
    }

    var voiceover = typeof createVoiceover === "function"
      ? createVoiceover({
          onStart: function () {
            removeVoiceoverUnlockListeners();
            syncHint(true);
            /* Extend safety ceiling so active voiceover is never cut off mid-sentence */
            if (ceilingTimer) {
              clearTimeout(ceilingTimer);
              ceilingTimer = setTimeout(fadeOutAndFinish, MAX_WITH_VOICEOVER_MS);
              timers.push(ceilingTimer);
            }
          },
          onComplete: function () {
            if (visualsDone) {
              timers.push(setTimeout(fadeOutAndFinish, 300));
            }
          },
          onBlocked: function () {
            if (!finished) syncHint(false);
          }
        })
      : null;

    function unlockVoiceoverOnGesture(event) {
      if (event && event.key === "Escape") return;
      if (!voiceover || finished) {
        removeVoiceoverUnlockListeners();
        return;
      }
      if (voiceover.hasStarted()) {
        removeVoiceoverUnlockListeners();
        syncHint(true);
        return;
      }
      voiceover.start(true);
      syncHint(true);
      removeVoiceoverUnlockListeners();
    }

    if (voiceover && voiceover.isSupported) {
      /* Autoplay immediately on splash load */
      voiceover.start(false);
      unlockEvents.forEach(function (evt) {
        window.addEventListener(evt, unlockVoiceoverOnGesture, { capture: true, passive: true });
      });

      /* Show subtle hint only if the browser blocked autoplay after 450ms */
      timers.push(setTimeout(function () {
        if (!finished && voiceover && !voiceover.hasStarted() && !voiceover.isCompleted()) {
          syncHint(false);
        }
      }, 450));
    }

    function onVisibilityChange() {
      if (!voiceover || finished) return;
      if (document.hidden) {
        voiceover.stop();
        removeVoiceoverUnlockListeners();
        syncHint(true);
      }
    }
    document.addEventListener("visibilitychange", onVisibilityChange);
    window.addEventListener("pagehide", function () {
      if (voiceover) voiceover.stop();
    });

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
      if (solarRafId) cancelAnimationFrame(solarRafId);
      if (drawRafId) cancelAnimationFrame(drawRafId);
      animations.forEach(function (a) {
        try {
          a.cancel();
        } catch (e) {}
      });
      if (voiceover) voiceover.stop();
      removeVoiceoverUnlockListeners();
      document.removeEventListener("visibilitychange", onVisibilityChange);
      document.removeEventListener("keydown", onKeyDown);
      rootEl.style.overflow = prevOverflow;
      loader.remove();
    }

    function fadeOutAndFinish() {
      if (finished || exiting) return;
      exiting = true;
      removeVoiceoverUnlockListeners();
      if (voiceover) voiceover.stop();
      var fadeAnim = trackAnim(
        loader,
        [{ opacity: 1 }, { opacity: 0 }],
        { duration: EXIT_DURATION_MS, easing: "cubic-bezier(0.4, 0, 0.2, 1)" }
      );
      if (fadeAnim && fadeAnim.finished) {
        fadeAnim.finished.then(finishSplash).catch(finishSplash);
      }
      /* Always back up WAAPI .finished with a timer so backgrounded tabs never stall */
      timers.push(setTimeout(finishSplash, EXIT_DURATION_MS + 100));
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

        /* 1. Sequentially ignite the 3 starting trail dashes (Red — Ambiguity) */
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
          drawRafId = requestAnimationFrame(step);
        } else {
          /* 3. Pop in the green destination pin & reveal "Ambiguity To Solution" */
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
          var onVisualsComplete = function () {
            visualsDone = true;
            tryFinishIfReady();
          };
          if (pinAnim && pinAnim.finished) {
            pinAnim.finished
              .then(onVisualsComplete)
              .catch(onVisualsComplete);
          } else {
            timers.push(setTimeout(onVisualsComplete, SOLID_DURATION_MS + 140));
          }
        }
      }
      drawRafId = requestAnimationFrame(step);
    }

    function startPhaseTwo() {
      if (finished || phaseTwoStarted) return;
      phaseTwoStarted = true;
      if (solarRafId) {
        cancelAnimationFrame(solarRafId);
        solarRafId = null;
      }
      intro.style.display = "none";
      loader.classList.add("loader--light");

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
          runMarkDraw(FILL_DURATION_MS);
        }, FILL_START_DELAY_MS)
      );
    }

    function onKeyDown(e) {
      if (e.key === "Escape") {
        fadeOutAndFinish();
      }
    }
    document.addEventListener("keydown", onKeyDown);

    /* Safety ceiling: 10s if silent/blocked, automatically extended to 18s when voiceover is speaking */
    ceilingTimer = setTimeout(function () {
      if (!voiceover || !voiceover.hasStarted() || voiceover.isCompleted()) {
        fadeOutAndFinish();
      }
    }, MAX_VISUAL_FALLBACK_MS);
    timers.push(ceilingTimer);

    if (reducedMotion) {
      loader.classList.add("loader--reduced", "loader--light");
      intro.style.display = "none";
      dashes.forEach(function (d) {
        d.style.opacity = "1";
        d.style.strokeDashoffset = "0";
      });
      svPath.style.opacity = "1";
      svPath.style.strokeDashoffset = "0";
      pin.style.opacity = "1";
      pin.style.transform = "scale(1)";
      timers.push(setTimeout(function () {
        visualsDone = true;
        tryFinishIfReady();
      }, 1400));
      return;
    }

    /* ----------------------------------------------------------------------
       Phase 1: 3D Solar System of Rotating UI Cards -> Core Convergence
       ---------------------------------------------------------------------- */
    var planets = createSolarCards(solarCards);
    var startTime = performance.now();

    /* Timer failsafe guarantees Phase 2 starts on schedule even if rAF is throttled */
    timers.push(setTimeout(startPhaseTwo, SOLAR_DURATION_MS + 60));

    function renderSolarFrame(now) {
      if (finished || phaseTwoStarted) return;
      var elapsed = now - startTime;
      var progress = clamp01(elapsed / SOLAR_DURATION_MS);

      /* Viewport-responsive orbital unit (vmin) */
      var vw = window.innerWidth;
      var vh = window.innerHeight;
      var vmin = Math.min(vw, vh) / 100;
      var isPortrait = vh > vw;
      var orbitScale = vw <= 480 ? 0.88 : (isPortrait ? 0.92 : (vh <= 500 ? 0.88 : 1));
      var tiltDeg = isPortrait ? 55 : 62;
      var rollDeg = isPortrait ? -7 : -9;
      var tiltRad = tiltDeg * (Math.PI / 180);
      var planeRoll = rollDeg * (Math.PI / 180);
      var cosTilt = Math.cos(tiltRad);
      var sinTilt = Math.sin(tiltRad);
      var cosRoll = Math.cos(planeRoll);
      var sinRoll = Math.sin(planeRoll);

      /* Gentle entry bloom (0 -> 0.14), meditative cruise, and smooth convergence (0.72 -> 1.0) */
      var entryEase = easeOutCubic(clamp01(progress / 0.14));
      var converge = easeInQuad(clamp01((progress - 0.72) / 0.28));
      var radialPull = 1 - converge * 0.78;
      var stageScale = 0.88 + 0.12 * entryEase + converge * 0.55;
      var elapsedSec = elapsed / 1000;
      /* Smoothly accelerate orbit slightly during convergence */
      var orbitTime = elapsedSec + converge * converge * 2.2;

      if (bg) {
        bg.style.transform = "scale(" + round2(1 + progress * 0.22) + ")";
      }

      if (solarSystem) {
        var ringScale = round2(stageScale * radialPull);
        solarSystem.style.transform =
          "scale(" + ringScale + ") rotateX(" + tiltDeg + "deg) rotateZ(" +
          round2(rollDeg + elapsedSec * 5) + "deg)";
        solarSystem.style.opacity = String(round2(entryEase * (1 - converge * 0.85)));
      }

      if (solarCore) {
        var pulse = 1 + Math.sin(elapsedSec * 2.4) * 0.045;
        var coreScale = round2((0.85 + 0.15 * entryEase) * pulse + converge * 6.5);
        solarCore.style.transform = "scale(" + coreScale + ")";
      }

      /* Position all 18 3D cards on their tilted elliptical orbits with depth sorting */
      planets.forEach(function (p) {
        var theta = p.baseAngle + orbitTime * p.speed * p.dir * 1.45;
        var r = p.radiusVmin * vmin * orbitScale * radialPull * stageScale;

        /* Position on flat orbital plane */
        var ox = Math.cos(theta) * r;
        var oy = Math.sin(theta) * r;
        var oz = Math.sin(theta + p.bobPhase) * (r * p.tiltZ);

        /* Rotate orbital plane by ecliptic pitch (X) and subtle roll (Z) */
        var yTilted = oy * cosTilt - oz * sinTilt;
        var zDepth = oy * sinTilt + oz * cosTilt;
        var xFinal = ox * cosRoll - yTilted * sinRoll;
        var yFinal = ox * sinRoll + yTilted * cosRoll;

        /* Normalize depth [-1 (far behind sun) .. +1 (front)] */
        var maxR = 46 * vmin * orbitScale + 1;
        var depthNorm = Math.max(-1, Math.min(1, zDepth / maxR));
        var scale = p.cardScale * (0.66 + (depthNorm + 1) * 0.27) * (0.88 + 0.12 * entryEase);
        var cardRotY = Math.cos(theta) * -22;
        var cardRotX = 8 - depthNorm * 8;
        /* Crisp solid foreground cards (up to 1.0), softly receded far-side cards (0.46) */
        var opacity = clamp01((0.46 + (depthNorm + 1) * 0.28) * entryEase * (1 - converge * 0.92));

        p.el.style.transform =
          "translate3d(" + round2(xFinal) + "px, " + round2(yFinal) + "px, " + round2(zDepth) + "px) " +
          "translate(-50%, -50%) " +
          "rotateY(" + round2(cardRotY) + "deg) rotateX(" + round2(cardRotX) + "deg) " +
          "scale(" + round2(scale) + ")";
        p.el.style.opacity = String(round2(opacity));
        /* Core sits at z-index 20; far-side cards pass cleanly behind the sun, near-side in front */
        p.el.style.zIndex = String(Math.round(20 + depthNorm * 16));
      });

      /* Clean luminous white flash leading into Phase 2 */
      if (flash) {
        var flashProgress = clamp01((progress - 0.82) / 0.18);
        flash.style.opacity = String(round2(easeInQuad(flashProgress)));
      }

      if (progress < 1) {
        solarRafId = requestAnimationFrame(renderSolarFrame);
      } else {
        startPhaseTwo();
      }
    }

    solarRafId = requestAnimationFrame(renderSolarFrame);
  }

  window.SVPortfolio = window.SVPortfolio || {};
  window.SVPortfolio.initSplash = initSplash;
})();
