(function () {
  "use strict";

  /* ==========================================================================
     Splash Screen Voiceover Engine (Zero-Dependency Web Speech API)
     Attempts immediate autoplay on splash load, queues all 3 lines natively
     so browsers never drop later sentences, and notifies when the full
     voiceover completes before transitioning to the home screen.
     To use a custom recorded voiceover instead, set CUSTOM_AUDIO_SRC to e.g.
     "assets/audio/splash-voiceover.mp3".
     ========================================================================== */

  var CUSTOM_AUDIO_SRC = "";

  var VOICEOVER_LINES = [
    "Behind every design is a story.",
    "Behind every decision is a purpose.",
    "Welcome to my world of design."
  ];

  /* Preferred natural English voices across Chrome, Safari, Edge & macOS */
  var PREFERRED_VOICES = [
    "Google UK English Male",
    "Microsoft Ryan Online (Natural)",
    "Microsoft Guy Online (Natural)",
    "Rishi (Enhanced)",
    "Daniel (Enhanced)",
    "Alex",
    "Google US English",
    "Rishi",
    "Daniel",
    "Samantha (Enhanced)",
    "Samantha",
    "Aaron",
    "Oliver"
  ];

  function pickBestVoice(synth) {
    var voices = [];
    try {
      voices = synth.getVoices() || [];
    } catch (e) {
      return null;
    }
    if (!voices.length) return null;

    for (var i = 0; i < PREFERRED_VOICES.length; i++) {
      var target = PREFERRED_VOICES[i].toLowerCase();
      for (var j = 0; j < voices.length; j++) {
        if ((voices[j].name || "").toLowerCase().indexOf(target) !== -1) {
          return voices[j];
        }
      }
    }

    var enVoices = voices.filter(function (v) {
      return /^en(-|_)/i.test(v.lang || "");
    });
    if (enVoices.length) {
      var defaultEn = enVoices.find(function (v) { return v.default; });
      return defaultEn || enVoices[0];
    }

    return voices[0] || null;
  }

  function createSplashVoiceover(callbacks) {
    var opts = callbacks || {};
    var onStart = typeof opts.onStart === "function" ? opts.onStart : function () {};
    var onComplete = typeof opts.onComplete === "function" ? opts.onComplete : function () {};
    var onBlocked = typeof opts.onBlocked === "function" ? opts.onBlocked : function () {};

    var synth = "speechSynthesis" in window ? window.speechSynthesis : null;
    var hasUtterance = typeof window.SpeechSynthesisUtterance === "function";
    var supported = Boolean(CUSTOM_AUDIO_SRC || (synth && hasUtterance));

    if (!supported) {
      return {
        isSupported: false,
        hasStarted: function () { return false; },
        isPlaying: function () { return false; },
        isCompleted: function () { return true; },
        start: function () { return false; },
        stop: function () {}
      };
    }

    var started = false;
    var playing = false;
    var completed = false;
    var stopped = false;
    var customAudio = null;
    var activeUtterances = [];
    var voicesListenerBound = false;

    function markStarted() {
      if (stopped || started) return;
      started = true;
      playing = true;
      try { onStart(); } catch (e) {}
    }

    function markCompleted() {
      if (stopped || completed) return;
      completed = true;
      playing = false;
      activeUtterances = [];
      try { onComplete(); } catch (e) {}
    }

    function markBlocked() {
      if (stopped || started) return;
      playing = false;
      try { onBlocked(); } catch (e) {}
    }

    function startCustomAudio() {
      if (stopped || started) return true;
      try {
        if (!customAudio) {
          customAudio = new Audio(CUSTOM_AUDIO_SRC);
          customAudio.preload = "auto";
          customAudio.volume = 1;
          customAudio.addEventListener("playing", markStarted);
          customAudio.addEventListener("ended", markCompleted);
        }
        var p = customAudio.play();
        if (p && typeof p.then === "function") {
          p.then(markStarted).catch(markBlocked);
        }
      } catch (e) {
        markBlocked();
      }
      return started;
    }

    function queueSpeech() {
      if (stopped || !synth) return;

      /* Only cancel if stale speech is already queued (avoids Chromium self-cancel race on cold load) */
      try {
        if (synth.speaking || synth.pending) {
          synth.cancel();
        }
        if (synth.paused) {
          synth.resume();
        }
      } catch (e) {}

      var voice = pickBestVoice(synth);
      activeUtterances = [];

      /* Queue all 3 sentences synchronously inside the same activation window
         so Safari & Chrome play the entire voiceover reliably without dropping lines */
      VOICEOVER_LINES.forEach(function (line, idx) {
        var utter = new window.SpeechSynthesisUtterance(line);
        if (voice) {
          utter.voice = voice;
          utter.lang = voice.lang || "en-US";
        } else {
          utter.lang = "en-US";
        }
        utter.rate = 0.94;
        utter.pitch = 0.98;
        utter.volume = 1;

        utter.onstart = function () {
          if (stopped) {
            try { synth.cancel(); } catch (e) {}
            return;
          }
          markStarted();
        };

        if (idx === VOICEOVER_LINES.length - 1) {
          utter.onend = function () {
            markCompleted();
          };
        }

        utter.onerror = function (event) {
          if (stopped) return;
          var err = event && event.error;
          if (err === "not-allowed") {
            started = false;
            markBlocked();
          } else if (idx === VOICEOVER_LINES.length - 1 && started) {
            markCompleted();
          }
        };

        activeUtterances.push(utter);
        try {
          synth.speak(utter);
        } catch (e) {
          markBlocked();
        }
      });
    }

    function start(fromGesture) {
      if (stopped || completed) return false;
      if (started && playing) return true;

      if (CUSTOM_AUDIO_SRC) {
        return startCustomAudio();
      }

      if (!synth) return false;

      /* On cold load, if Chrome hasn't populated voices yet, retry once voices load */
      if (!fromGesture && !voicesListenerBound && synth.getVoices().length === 0) {
        voicesListenerBound = true;
        var onVoicesReady = function () {
          synth.removeEventListener("voiceschanged", onVoicesReady);
          if (!stopped && !started && !completed) {
            queueSpeech();
          }
        };
        if (typeof synth.addEventListener === "function") {
          synth.addEventListener("voiceschanged", onVoicesReady);
        }
      }

      queueSpeech();
      return started;
    }

    function stop() {
      if (stopped) return;
      stopped = true;
      playing = false;

      if (customAudio) {
        try {
          customAudio.pause();
          customAudio.currentTime = 0;
        } catch (e) {}
        customAudio = null;
      }

      if (synth) {
        try {
          synth.cancel();
        } catch (e) {}
      }
      activeUtterances = [];
    }

    return {
      isSupported: true,
      hasStarted: function () { return started; },
      isPlaying: function () { return playing; },
      isCompleted: function () { return completed; },
      start: start,
      stop: stop
    };
  }

  window.SVPortfolio = window.SVPortfolio || {};
  window.SVPortfolio.createSplashVoiceover = createSplashVoiceover;
})();
