(function () {
  "use strict";

  var SWAP_INTERVAL_MS = 2800;

  function formatDuration(seconds) {
    if (!Number.isFinite(seconds) || seconds <= 0) return "";
    var total = Math.round(seconds);
    if (total < 60) return total + "s";
    var mins = Math.floor(total / 60);
    var secs = total % 60;
    return mins + ":" + (secs < 10 ? "0" + secs : secs);
  }

  function initIntroVideo() {
    var trigger = document.getElementById("hero-video-trigger");
    var dialog = document.getElementById("intro-video-dialog");
    var closeBtn = document.getElementById("video-dialog-close");
    var playToggle = document.getElementById("video-play-toggle");
    var playLabel = document.getElementById("video-play-label");
    var ccToggle = document.getElementById("video-cc-toggle");
    var video = document.getElementById("intro-video");
    var fallback = document.getElementById("video-dialog-fallback");
    var pillDuration = document.querySelector(".hero__play-duration");
    var dialogMeta = document.querySelector(".video-dialog__meta");

    if (!trigger || !dialog || !video) return;

    var iconPlay = playToggle ? playToggle.querySelector(".video-dialog__icon-play") : null;
    var iconPause = playToggle ? playToggle.querySelector(".video-dialog__icon-pause") : null;
    var sources = Array.prototype.slice.call(video.querySelectorAll("source"));
    var failedCount = 0;
    var captionsEnabled = true;

    function syncPlayState() {
      var isPlaying = !video.paused && !video.ended;
      if (playToggle) {
        playToggle.setAttribute("aria-pressed", String(isPlaying));
        playToggle.setAttribute("aria-label", isPlaying ? "Pause intro video" : "Play intro video");
      }
      if (playLabel) playLabel.textContent = isPlaying ? "Pause" : "Play";
      if (iconPlay) iconPlay.hidden = isPlaying;
      if (iconPause) iconPause.hidden = !isPlaying;
    }

    function syncCaptions() {
      var tracks = video.textTracks;
      if (tracks) {
        for (var i = 0; i < tracks.length; i++) {
          tracks[i].mode = captionsEnabled ? "showing" : "hidden";
        }
      }
      if (ccToggle) {
        ccToggle.setAttribute("aria-pressed", String(captionsEnabled));
        ccToggle.setAttribute("aria-label", captionsEnabled ? "Disable captions" : "Enable captions");
      }
    }

    function syncActualDuration() {
      var label = formatDuration(video.duration);
      if (!label) return;
      if (pillDuration) pillDuration.textContent = label;
      if (dialogMeta) dialogMeta.textContent = "(" + label + ")";
      trigger.setAttribute("aria-label", "Watch " + label + " intro video of Supreeth Vijay");
    }

    function showFallback() {
      if (fallback) fallback.hidden = false;
      video.hidden = true;
      if (playToggle) playToggle.disabled = true;
      if (ccToggle) ccToggle.disabled = true;
      if (closeBtn && dialog.open) {
        closeBtn.focus();
      }
    }

    function showPlayer() {
      if (fallback) fallback.hidden = true;
      video.hidden = false;
      if (playToggle) playToggle.disabled = false;
      if (ccToggle) ccToggle.disabled = false;
    }

    function togglePlayback() {
      if (video.hidden) return;
      if (video.paused || video.ended) {
        var playPromise = video.play();
        if (playPromise && typeof playPromise.catch === "function") {
          playPromise.catch(function () {
            if (video.error || failedCount >= sources.length) {
              showFallback();
            }
          });
        }
      } else {
        video.pause();
      }
    }

    sources.forEach(function (src) {
      src.addEventListener("error", function () {
        failedCount += 1;
        if (failedCount >= sources.length) {
          showFallback();
        }
      });
    });

    video.addEventListener("loadedmetadata", function () {
      showPlayer();
      syncActualDuration();
      syncCaptions();
    });
    video.addEventListener("play", syncPlayState);
    video.addEventListener("pause", syncPlayState);
    video.addEventListener("ended", syncPlayState);

    function openDialog() {
      failedCount = 0;
      showPlayer();
      syncPlayState();

      if (typeof dialog.showModal === "function") {
        dialog.showModal();
      } else {
        dialog.setAttribute("open", "");
      }

      /* Load metadata only — never auto-play audio without explicit user action */
      video.load();
      syncCaptions();
      if (playToggle && !playToggle.disabled) {
        playToggle.focus();
      }
    }

    function closeDialog() {
      video.pause();
      try {
        video.currentTime = 0;
      } catch (e) {}
      syncPlayState();
      if (typeof dialog.close === "function" && dialog.open) {
        dialog.close();
      } else {
        dialog.removeAttribute("open");
      }
      trigger.focus();
    }

    trigger.addEventListener("click", openDialog);
    if (closeBtn) closeBtn.addEventListener("click", closeDialog);
    if (playToggle) playToggle.addEventListener("click", togglePlayback);
    if (ccToggle) {
      ccToggle.addEventListener("click", function () {
        captionsEnabled = !captionsEnabled;
        syncCaptions();
      });
    }

    /* Close when clicking the backdrop outside the dialog frame */
    dialog.addEventListener("click", function (event) {
      if (event.target === dialog) {
        closeDialog();
      }
    });

    /* Keyboard shortcuts inside the dialog: Space/K to play/pause, C for captions */
    dialog.addEventListener("keydown", function (event) {
      var tag = event.target && event.target.tagName;
      if ((event.key === " " || event.key === "k" || event.key === "K") && tag !== "BUTTON") {
        event.preventDefault();
        togglePlayback();
      } else if (event.key === "c" || event.key === "C") {
        event.preventDefault();
        captionsEnabled = !captionsEnabled;
        syncCaptions();
      }
    });

    dialog.addEventListener("cancel", function () {
      video.pause();
      try {
        video.currentTime = 0;
      } catch (e) {}
      syncPlayState();
      window.setTimeout(function () {
        trigger.focus();
      }, 0);
    });
  }

  function initHero() {
    initIntroVideo();

    var reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var swapContainer = document.querySelector(".hero__swap");
    var pauseToggle = document.getElementById("hero-swap-pause");

    if (!swapContainer || reducedMotion) {
      if (pauseToggle) pauseToggle.hidden = true;
      return;
    }

    var items = Array.prototype.slice.call(
      swapContainer.querySelectorAll(".hero__swap-item")
    );
    if (items.length < 2) return;

    var currentIndex = 0;
    var timerId = null;
    var userPaused = false;
    var hoverPaused = false;

    function advance() {
      var prev = items[currentIndex];
      var nextIndex = (currentIndex + 1) % items.length;
      var next = items[nextIndex];

      items.forEach(function (item) {
        if (item !== prev && item !== next) {
          item.classList.remove("is-current", "is-leaving");
        }
      });

      prev.classList.remove("is-current");
      prev.classList.add("is-leaving");

      next.classList.remove("is-leaving");
      next.classList.add("is-current");

      currentIndex = nextIndex;
    }

    function start() {
      if (timerId !== null || userPaused || hoverPaused || document.hidden) return;
      timerId = window.setInterval(advance, SWAP_INTERVAL_MS);
    }

    function stop() {
      if (timerId === null) return;
      window.clearInterval(timerId);
      timerId = null;
    }

    function setUserPaused(paused) {
      userPaused = paused;
      if (userPaused) {
        stop();
      } else {
        start();
      }
      if (pauseToggle) {
        pauseToggle.setAttribute("aria-pressed", String(userPaused));
        pauseToggle.textContent = userPaused
          ? "Resume headline animation"
          : "Pause headline animation";
      }
      swapContainer.title = userPaused ? "Click to resume" : "Click to pause";
    }

    swapContainer.addEventListener("pointerenter", function () {
      hoverPaused = true;
      stop();
    });

    swapContainer.addEventListener("pointerleave", function () {
      hoverPaused = false;
      start();
    });

    swapContainer.addEventListener("click", function () {
      setUserPaused(!userPaused);
    });

    if (pauseToggle) {
      pauseToggle.addEventListener("click", function () {
        setUserPaused(!userPaused);
      });
    }

    document.addEventListener("visibilitychange", function () {
      if (document.hidden) {
        stop();
      } else {
        start();
      }
    });

    start();
  }

  window.SVPortfolio = window.SVPortfolio || {};
  window.SVPortfolio.initHero = initHero;
})();
