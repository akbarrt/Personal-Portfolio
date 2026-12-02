/* Mini terminal for the home page — type "help" and poke around. 🐱 */
(function () {
  var screen, form, input;
  var history = [];
  var histIdx = -1;

  function line(text, cls) {
    var span = document.createElement("span");
    span.className = "terminal-line" + (cls ? " " + cls : "");
    span.textContent = text;
    screen.appendChild(span);
  }

  function html(str) {
    var span = document.createElement("span");
    span.className = "terminal-line";
    span.innerHTML = str;
    screen.appendChild(span);
  }

  function blank() {
    screen.appendChild(document.createElement("span")).className = "terminal-line";
  }

  function scrollDown() {
    screen.scrollTop = screen.scrollHeight;
  }

  var COMMANDS = {
    help: function () {
      html(
        [
          "Available commands:",
          "  ls               list site sections",
          "  open <page>      go to a page (about, projects, blogs, spotify)",
          "  projects         show my projects",
          "  about            who am I",
          "  contact          how to reach me",
          "  neofetch         system info",
          "  music on|off     control the beats",
          "  theme dark|light switch the desk lamp",
          "  meow             important research",
          "  clear            clear this screen",
        ].join("\n")
      );
      line("...and yes: `sudo rm -rf *` is a trap.", "is-dim");
    },

    ls: function () {
      html(
        '<span class="is-ok">index.html</span>  <span class="is-ok">about.html</span>  ' +
          '<span class="is-ok">blogs.html</span>  <span class="is-ok">projects.html</span>  ' +
          '<span class="is-ok">spotify.html</span>\n' +
          'pet_cursor/  massosa-beats.mp3  <span class="is-dim">your_unused_time</span>'
      );
      line('try: open projects', "is-dim");
    },

    open: function (arg) {
      var page = (arg || "").trim().toLowerCase().replace(/\.html$/, "");
      var map = {
        home: "index.html",
        index: "index.html",
        about: "about.html",
        blogs: "blogs.html",
        blog: "blogs.html",
        projects: "projects.html",
        project: "projects.html",
        spotify: "spotify.html",
      };
      if (!page) {
        line("open what? try: open projects", "is-out");
        return;
      }
      if (!map[page]) {
        line("open: no such page: " + page, "is-out");
        return;
      }
      line("Opening " + map[page] + " ...", "is-ok");
      try {
        sessionStorage.setItem("nav-enter", "1");
      } catch (e) {}
      setTimeout(function () {
        window.location.href = map[page];
      }, 350);
    },

    projects: function () {
      html(
        "Projects I've actually shipped:\n" +
          '  1. SIMORG   - inventory mgmt (Java/Swing)  <a href="https://github.com/akbarrt/simorg-java-inventory" target="_blank" rel="noopener">repo</a>\n' +
          '  2. SiLupa   - harvest dashboard (React/TS) <a href="https://github.com/akbarrt/SiLupa-Frontend" target="_blank" rel="noopener">repo</a>\n' +
          '  3. Library  - library system (Java/OOP)    <a href="https://github.com/akbarrt/LibrarySystem" target="_blank" rel="noopener">repo</a>\n' +
          'full versions with pretty cards: <a href="projects.html">projects.html</a>'
      );
    },

    about: function () {
      html(
        "Akbar Noviandi \u2014 20, born in Kediri (10 Nov 2005).\n" +
          "Undergraduate Informatics student at UMM.\n" +
          'Junior developer & AI enthusiast. Full story: <a href="about.html">about.html</a>'
      );
    },

    contact: function () {
      html(
        'email:     <a href="mailto:albarnv10@gmail.com">albarnv10@gmail.com</a>\n' +
          'linkedin:  <a href="https://www.linkedin.com/in/akbarnoviandi/" target="_blank" rel="noopener">in/akbarnoviandi</a>\n' +
          'github:    <a href="https://github.com/akbarrt" target="_blank" rel="noopener">github.com/akbarrt</a>'
      );
      line('or just say "hire me" out loud. the cat will hear you.', "is-dim");
    },

    neofetch: function () {
      html(
        '<span class="is-ok">   /\\_/\\  </span>akbarrt@portfolio\n' +
          '<span class="is-ok">  ( o.o ) </span>-----------------\n' +
          '<span class="is-ok">   > ^ <  </span>OS:     Neko OS 1.0 (scrapbook edition)\n' +
          '<span class="is-ok">  /|   |\\ </span>Shell:  nekosh 1.0\n' +
          '<span class="is-ok"> (_|   |_)</span>DE:     sticky notes + washi tape\n' +
          "           Music:  massosa (certified banger)\n" +
          "           Cat:    1 (currently in your cursor)\n" +
          "           Coffee: \u221E"
      );
    },

    music: function (arg) {
      if (!window.__music) {
        line("music: player not loaded", "is-out");
        return;
      }
      var a = (arg || "").trim().toLowerCase();
      if (a === "on" || a === "play") {
        window.__music.play();
        line("massosa - beats: ON \uD83C\uDFB5 the cat is dancing", "is-ok");
      } else if (a === "off" || a === "pause") {
        window.__music.pause();
        line("massosa - beats: OFF", "is-dim");
      } else if (a === "toggle" || a === "") {
        window.__music.toggle();
        line(window.__music.isPlaying() ? "playing \uD83C\uDFB5" : "paused", "is-ok");
      } else {
        line("music: unknown option '" + a + "' (on|off|toggle)", "is-out");
      }
    },

    theme: function (arg) {
      if (!window.__themeApply) {
        line("theme: not available", "is-out");
        return;
      }
      var a = (arg || "").trim().toLowerCase();
      if (a === "dark" || a === "light") {
        window.__themeApply(a);
        line("desk lamp switched to " + a, "is-ok");
      } else if (a === "toggle" || a === "") {
        var cur = document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
        window.__themeApply(cur === "dark" ? "light" : "dark");
        line("toggled", "is-ok");
      } else {
        line("theme: unknown option '" + a + "' (dark|light|toggle)", "is-out");
      }
    },

    meow: function () {
      if (window.__meow) window.__meow();
      line("meow. (you asked for it)", "is-dim");
    },

    whoami: function () {
      line("akbarrt \u2014 junior developer, AI enthusiast, professional cat herder", "is-ok");
    },

    sudo: function (arg) {
      if (/rm\s+-rf/.test(arg || "")) {
        html(
          '<span class="is-out">rm: it is dangerous to operate recursively on \'/\'</span>\n' +
            '<span class="is-out">rm: cannot remove \'<span class="is-ok">*</span>\': Cat is sitting on it (permission: meow)</span>'
        );
        line("nice try though. the portfolio lives another day.", "is-dim");
      } else {
        line("akbarrt is not in the sudoers file. This incident has been reported. \uD83D\uDC40", "is-out");
      }
    },

    cat: function (arg) {
      var f = (arg || "").trim();
      if (!f) {
        line("cat: missing file operand. try `cat about`", "is-out");
      } else if (/^about/.test(f)) {
        COMMANDS.about();
      } else if (/^readme/.test(f)) {
        line('README: "Keep the cat. KUCING ADALAH NYAWA PROJECT INI."', "is-dim");
      } else if (f === "/dev/null") {
        blank();
        line("(nothing. beautiful.)", "is-dim");
      } else {
        line("cat: " + f + ": No such file or directory", "is-out");
      }
    },

    rm: function () {
      line("rm: permission denied \u2014 the cat guards this directory \uD83D\uDC31", "is-out");
    },

    pwd: function () {
      line("/home/akbarrt/portfolio", "is-ok");
    },

    date: function () {
      line(new Date().toString(), "is-dim");
    },

    clear: function () {
      screen.innerHTML = "";
    },
  };

  function run(raw) {
    var cmd = raw.trim();
    if (!cmd) return;

    // echo
    var echo = document.createElement("span");
    echo.className = "terminal-line";
    echo.innerHTML = '<span class="is-ok">\u276F</span> ';
    echo.appendChild(document.createTextNode(cmd));
    screen.appendChild(echo);

    history.push(cmd);
    histIdx = history.length;

    var parts = cmd.split(/\s+/);
    var name = parts[0].toLowerCase();
    var arg = parts.slice(1).join(" ");

    if (COMMANDS[name]) {
      COMMANDS[name](arg);
    } else if (name === "ls" && arg) {
      line("ls: cannot access '" + arg + "': only this directory exists", "is-out");
    } else {
      line("nekosh: command not found: " + name + ' \u2014 type "help"', "is-out");
    }
    blank();
    scrollDown();
  }

  function init() {
    var term = document.getElementById("terminal");
    if (!term) return;
    screen = document.getElementById("terminal-screen");
    form = document.getElementById("terminal-form");
    input = document.getElementById("terminal-input");

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      run(input.value);
      input.value = "";
    });

    input.addEventListener("keydown", function (e) {
      if (e.key === "ArrowUp") {
        e.preventDefault();
        if (histIdx > 0) {
          histIdx--;
          input.value = history[histIdx] || "";
        }
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        if (histIdx < history.length - 1) {
          histIdx++;
          input.value = history[histIdx] || "";
        } else {
          histIdx = history.length;
          input.value = "";
        }
      }
    });

    // quick-command chips
    Array.prototype.forEach.call(document.querySelectorAll(".terminal-chip"), function (chip) {
      chip.addEventListener("click", function () {
        run(chip.getAttribute("data-cmd") || chip.textContent);
        input.focus();
      });
    });

    // click anywhere in the terminal focuses the input
    term.addEventListener("click", function (e) {
      if (window.getSelection && String(window.getSelection()).length === 0) {
        input.focus();
      }
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
