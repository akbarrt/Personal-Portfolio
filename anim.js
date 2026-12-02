/* Page animations: hero typing, scroll reveal, card tilt,
   page transitions, konami easter egg. All vanilla. */
(function () {
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Hero typing effect ---------- */
  function typing() {
    var title = document.querySelector(".hero-title");
    if (!title || reduced) return;
    var text = (title.textContent || "").trim();
    if (!text) return;

    document.documentElement.classList.add("js-typing");
    title.textContent = "";

    var caret = document.createElement("span");
    caret.className = "type-caret";
    title.appendChild(caret);

    var i = 0;
    function step() {
      if (i < text.length) {
        var ch = text.charAt(i);
        caret.insertAdjacentText("beforebegin", ch);
        i++;
        setTimeout(step, ch === " " ? 90 : 42);
      } else {
        caret.remove();
        var sub = document.querySelector(".hero-subtitle");
        if (sub) sub.classList.add("is-typed");
      }
    }
    step();

    // safety net: never leave the hero half-typed
    setTimeout(function () {
      if ((title.textContent || "").indexOf(text) === -1) {
        title.textContent = text;
      }
      var sub = document.querySelector(".hero-subtitle");
      if (sub) sub.classList.add("is-typed");
    }, text.length * 70 + 2500);
  }

  /* ---------- Scroll reveal ---------- */
  function reveal() {
    if (reduced || !("IntersectionObserver" in window)) return;
    var targets = document.querySelectorAll(
      ".content-grid .column, .project-card, .language-card, .timeline-item, .blogs-waiting, .now-playing-section, .spotify-section"
    );
    if (!targets.length) return;

    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) {
            en.target.classList.add("is-visible");
            io.unobserve(en.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -40px 0px" }
    );

    Array.prototype.forEach.call(targets, function (el, i) {
      el.classList.add("reveal-init");
      el.style.transitionDelay = (i % 6) * 70 + "ms";
      io.observe(el);
    });
  }

  /* ---------- 3D tilt on project cards ---------- */
  function tilt() {
    if (reduced || window.matchMedia("(hover: none)").matches) return;
    Array.prototype.forEach.call(document.querySelectorAll(".project-card"), function (card) {
      card.addEventListener("mousemove", function (e) {
        if (card.classList.contains("reveal-init") && !card.classList.contains("is-visible")) {
          return;
        }
        var r = card.getBoundingClientRect();
        var px = (e.clientX - r.left) / r.width - 0.5;
        var py = (e.clientY - r.top) / r.height - 0.5;
        card.style.transform =
          "perspective(750px) translateY(-6px) rotateX(" +
          (-py * 7).toFixed(2) +
          "deg) rotateY(" +
          (px * 7).toFixed(2) +
          "deg)";
      });
      card.addEventListener("mouseleave", function () {
        card.style.transform = "";
      });
    });
  }

  /* ---------- Page transition (paw wipe) ---------- */
  function transitions() {
    // arriving via a nav click? cover the page first, then fade it away
    var entering = false;
    try {
      entering = sessionStorage.getItem("nav-enter") === "1";
      sessionStorage.removeItem("nav-enter");
    } catch (e) {}
    entering = entering && !reduced;

    var overlay = document.createElement("div");
    overlay.className = "page-transition" + (entering ? " is-active" : "");
    overlay.innerHTML = "<span>\uD83D\uDC3E</span>";
    document.body.appendChild(overlay);

    if (entering) {
      requestAnimationFrame(function () {
        requestAnimationFrame(function () {
          overlay.classList.remove("is-active");
        });
      });
    }

    document.addEventListener("click", function (e) {
      if (reduced) return;
      var a = e.target.closest ? e.target.closest("a") : null;
      if (!a) return;
      var href = a.getAttribute("href") || "";
      if (!/^[^#:?]+\.html/.test(href)) return; // external/hash/mailto: let it be
      if (a.host && a.host !== location.host) return;
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || a.target === "_blank") return;

      e.preventDefault();
      overlay.classList.add("is-active");
      try {
        sessionStorage.setItem("nav-enter", "1");
      } catch (err) {}
      setTimeout(function () {
        window.location.href = a.href;
      }, 300);
    });
  }

  /* ---------- Toast ---------- */
  function toast(msg) {
    var t = document.createElement("div");
    t.className = "toast";
    t.textContent = msg;
    document.body.appendChild(t);
    requestAnimationFrame(function () {
      t.classList.add("is-show");
    });
    setTimeout(function () {
      t.classList.remove("is-show");
      setTimeout(function () {
        t.remove();
      }, 450);
    }, 3400);
  }
  window.__toast = toast;

  /* ---------- Konami code -> confetti ---------- */
  function party() {
    toast("\uD83D\uDC31 Neko says: please hire me");
    if (reduced) return;
    var colors = ["#d64545", "#ffd93d", "#2f6df6", "#2f9e5e", "#fffdf7"];
    for (var i = 0; i < 90; i++) {
      (function (i) {
        var p = document.createElement("span");
        p.className = "confetti";
        p.style.left = 5 + Math.random() * 90 + "vw";
        p.style.background = colors[i % colors.length];
        p.style.animationDelay = (Math.random() * 0.5).toFixed(2) + "s";
        p.style.animationDuration = (1.6 + Math.random() * 1.4).toFixed(2) + "s";
        document.body.appendChild(p);
        setTimeout(function () {
          p.remove();
        }, 3600);
      })(i);
    }
  }

  function konami() {
    var seq = [
      "ArrowUp", "ArrowUp", "ArrowDown", "ArrowDown",
      "ArrowLeft", "ArrowRight", "ArrowLeft", "ArrowRight",
      "b", "a",
    ];
    var pos = 0;
    document.addEventListener("keydown", function (e) {
      var k = e.key.length === 1 ? e.key.toLowerCase() : e.key;
      if (k === seq[pos]) {
        pos++;
        if (pos === seq.length) {
          pos = 0;
          party();
        }
      } else {
        pos = k === seq[0] ? 1 : 0;
      }
    });
  }

  /* ---------- init (scripts sit at end of body, DOM is ready) ---------- */
  function init() {
    typing();
    reveal();
    tilt();
    transitions();
    konami();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
