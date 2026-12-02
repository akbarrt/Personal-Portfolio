/* Floating music player — massosa-beats.mp3
   No autoplay, position persisted, tells the cat to dance while playing. */
(function () {
  var audio = new Audio();
  audio.src = "massosa-beats.mp3";
  audio.preload = "metadata";

  var el, btn, fill, timeEl, prog;
  var saveTick = 0;

  function fmt(s) {
    if (!isFinite(s) || s < 0) s = 0;
    var m = Math.floor(s / 60);
    var sec = Math.floor(s % 60);
    return m + ":" + (sec < 10 ? "0" : "") + sec;
  }

  function save() {
    try {
      localStorage.setItem("music-pos", String(audio.currentTime));
    } catch (e) {}
  }

  function render() {
    if (!el) return;
    var d = audio.duration || 0;
    var pct = d ? (audio.currentTime / d) * 100 : 0;
    fill.style.width = pct + "%";
    timeEl.textContent = fmt(audio.currentTime) + " / " + fmt(d);
    prog.setAttribute("aria-valuenow", String(Math.round(pct)));
  }

  function setState(playing) {
    if (!el) return;
    el.classList.toggle("is-playing", playing);
    btn.textContent = playing ? "\u275A\u275A" : "\u25B6";
    btn.setAttribute("aria-label", playing ? "Pause music" : "Play music");
    window.__petDance = playing; // pet_cursor.js reads this
  }

  function toggle() {
    if (audio.paused) {
      var p = audio.play();
      if (p && p.catch) p.catch(function () {});
    } else {
      audio.pause();
    }
  }

  function build() {
    el = document.createElement("div");
    el.className = "music-player";
    el.innerHTML =
      '<div class="mp-vinyl" aria-hidden="true"></div>' +
      '<button class="mp-btn" type="button" aria-label="Play music">\u25B6</button>' +
      '<div class="mp-meta">' +
      '<span class="mp-title">massosa \u2014 beats</span>' +
      '<span class="mp-sub">0:00 / 0:00</span>' +
      '<div class="mp-progress" role="slider" tabindex="0" aria-label="Seek music" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0">' +
      '<div class="mp-progress-fill"></div></div>' +
      "</div>" +
      '<div class="mp-eq" aria-hidden="true"><span></span><span></span><span></span><span></span></div>';

    document.body.appendChild(el);
    btn = el.querySelector(".mp-btn");
    fill = el.querySelector(".mp-progress-fill");
    timeEl = el.querySelector(".mp-sub");
    prog = el.querySelector(".mp-progress");

    btn.addEventListener("click", toggle);

    prog.addEventListener("click", function (e) {
      if (!audio.duration) return;
      var r = prog.getBoundingClientRect();
      var ratio = (e.clientX - r.left) / r.width;
      audio.currentTime = Math.max(0, Math.min(1, ratio)) * audio.duration;
      render();
    });

    prog.addEventListener("keydown", function (e) {
      if (e.key === "ArrowRight") {
        audio.currentTime = Math.min(audio.duration || 0, audio.currentTime + 5);
        e.preventDefault();
      } else if (e.key === "ArrowLeft") {
        audio.currentTime = Math.max(0, audio.currentTime - 5);
        e.preventDefault();
      }
    });

    // restore last position (never autoplay)
    try {
      var saved = parseFloat(localStorage.getItem("music-pos"));
      if (saved > 0) {
        audio.addEventListener("loadedmetadata", function once() {
          audio.removeEventListener("loadedmetadata", once);
          if (audio.duration && saved < audio.duration - 1) {
            audio.currentTime = saved;
          }
          render();
        });
      }
    } catch (e) {}

    render();
  }

  audio.addEventListener("play", function () {
    setState(true);
  });
  audio.addEventListener("pause", function () {
    setState(false);
    save();
  });
  audio.addEventListener("ended", function () {
    audio.currentTime = 0;
    setState(false);
    render();
  });
  audio.addEventListener("timeupdate", function () {
    render();
    if (++saveTick % 4 === 0) save();
  });
  audio.addEventListener("error", function () {
    if (el) el.title = "Could not load massosa-beats.mp3";
  });
  window.addEventListener("pagehide", save);

  window.__music = {
    toggle: toggle,
    play: function () {
      var p = audio.play();
      if (p && p.catch) p.catch(function () {});
    },
    pause: function () {
      audio.pause();
    },
    isPlaying: function () {
      return !audio.paused;
    },
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", build);
  } else {
    build();
  }
})();
