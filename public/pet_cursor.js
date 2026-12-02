/*
 ____   ___ ______         __  __ __  ____    _____  ___   ____  
|    \ /  _]      |       /  ]|  |  ||    \  / ___/ /   \ |    \
|  o  )  [_|      |      /  / |  |  ||  D  )(   \_ |     ||  D  )
|   _/    _]_|  |_|     /  /  |  |  ||    /  \__  ||  O  ||    /
|  | |   [_  |  |      /   \_ |  :  ||    \  /  \ ||     ||    \
|  | |     | |  |      \     ||  .  \ \    ||     ||  .  \
|__| |_____| |__|       \____| \__,_||__|\_|  \___| |__|\_|
     ~ a cute pet cursor for your website by alienmelon! ~

Adapted for React integration: start/stop control, no auto sidebar toggles,
paw trail and dance enabled, reduced-motion static idle.
*/

(function () {
  var arr_petCursor_down = ["CUR_DOWN_FRAME01.png", "CUR_DOWN_FRAME02.png"];
  var arr_petCursor_down_left = ["CUR_DOWN_LEFT_FRAME01.png", "CUR_DOWN_LEFT_FRAME02.png"];
  var arr_petCursor_down_right = ["CUR_DOWN_RIGHT_FRAME01.png", "CUR_DOWN_RIGHT_FRAME02.png"];
  var arr_petCursor_left = ["CUR_LEFT_FRAME01.png", "CUR_LEFT_FRAME02.png"];
  var arr_petCursor_right = ["CUR_RIGHT_FRAME01.png", "CUR_RIGHT_FRAME02.png"];
  var arr_petCursor_up = ["CUR_UP_FRAME01.png", "CUR_UP_FRAME02.png"];
  var arr_petCursor_up_left = ["CUR_UP_LEFT_FRAME01.png", "CUR_UP_LEFT_FRAME02.png"];
  var arr_petCursor_up_right = ["CUR_UP_RIGHT_FRAME01.png", "CUR_UP_RIGHT_FRAME02.png"];
  var arr_petCursor_surprised = ["CUR_SURPRISE_FRAME01.png", "CUR_SURPRISE_FRAME02.png"];
  var arr_petCursor_idle = ["CUR_IDLE_FRAME01.png", "CUR_IDLE_FRAME02.png"];
  var arr_petCursor_idling = ["CUR_IDLING_FRAME01.png", "CUR_IDLING_FRAME02.png"];
  var arr_petCursor_sleep_start = ["CUR_SLEEPSTART_FRAME01.png", "CUR_SLEEPSTART_FRAME02.png"];
  var arr_petCursor_sleeping = ["CUR_SLEEP_FRAME01.png", "CUR_SLEEP_FRAME02.png"];
  var arr_petCursor_scratch_down = ["CUR_SCRATCH_DOWN_FRAME01.png", "CUR_SCRATCH_DOWN_FRAME02.png"];
  var arr_petCursor_scratch_left = ["CUR_SCRATCH_LEFT_FRAME01.png", "CUR_SCRATCH_LEFT_FRAME02.png"];
  var arr_petCursor_scratch_right = ["CUR_SCRATCH_RIGHT_FRAME01.png", "CUR_SCRATCH_RIGHT_FRAME02.png"];
  var arr_petCursor_scratch_up = ["CUR_SCRATCH_UP_FRAME01.png", "CUR_SCRATCH_UP_FRAME02.png"];

  var str_petCursor_directory = "pet_cursor/";
  var str_petCursor_direction = "DOWN";
  var num_petCursor_prevX = 0;
  var num_petCursor_prevY = 0;
  var num_petCursor_distance = 0;
  var num_petCursor_stateCnt = 0;
  var int_petCursorAnimation = null;
  var num_petCursor_frameAcc = 0;
  var num_petCursor_frameDivisor = 2;
  var num_petCursor_currFrame = 0;
  var arr_petCursorCurrentState = arr_petCursor_idle;
  var arr_petCursorInteract = arr_petCursor_scratch_down;
  var bool_petCursorRunning = false;

  var PET_SETTINGS = { trail: true, sound: true };
  var PET_reducedMotion = window.matchMedia
    ? window.matchMedia("(prefers-reduced-motion: reduce)") 
    : { matches: false };

  var num_pawLastX = -9999;
  var num_pawLastY = -9999;
  var num_pawSide = 0;
  var arr_pawTimeouts = [];

  function petTrail_onMove(event) {
    if (!PET_SETTINGS.trail || PET_reducedMotion.matches) return;
    var x = event.clientX;
    var y = event.clientY;
    if (typeof x === "undefined") return;
    var dx = x - num_pawLastX;
    var dy = y - num_pawLastY;
    if (dx * dx + dy * dy < 900) return;
    var angle = Math.atan2(dy, dx);
    num_pawSide = 1 - num_pawSide;
    var side = num_pawSide ? 9 : -9;
    var paw = document.createElement("span");
    paw.className = "paw-print";
    paw.style.left = x + Math.cos(angle + Math.PI / 2) * side - 7.5 + "px";
    paw.style.top = y + Math.sin(angle + Math.PI / 2) * side - 7.5 + "px";
    paw.style.rotate = (angle * 180) / Math.PI + 90 + "deg";
    document.body.appendChild(paw);
    var timeoutId = setTimeout(function () {
      if (paw.parentNode) paw.parentNode.removeChild(paw);
    }, 1700);
    arr_pawTimeouts.push(timeoutId);
    num_pawLastX = x;
    num_pawLastY = y;
  }

  var AUD_ctx = null;
  function petSound_meow() {
    if (!PET_SETTINGS.sound) return;
    try {
      AUD_ctx = AUD_ctx || new (window.AudioContext || window.webkitAudioContext)();
      if (AUD_ctx.state === "suspended") AUD_ctx.resume();
      var t0 = AUD_ctx.currentTime;
      var osc = AUD_ctx.createOscillator();
      var gain = AUD_ctx.createGain();
      var filt = AUD_ctx.createBiquadFilter();
      var lfo = AUD_ctx.createOscillator();
      var lfoGain = AUD_ctx.createGain();
      osc.type = "sawtooth";
      osc.frequency.setValueAtTime(430, t0);
      osc.frequency.exponentialRampToValueAtTime(720, t0 + 0.12);
      osc.frequency.exponentialRampToValueAtTime(500, t0 + 0.32);
      osc.frequency.exponentialRampToValueAtTime(330, t0 + 0.58);
      filt.type = "lowpass";
      filt.frequency.value = 1500;
      filt.Q.value = 2;
      lfo.frequency.value = 6;
      lfoGain.gain.value = 20;
      lfo.connect(lfoGain);
      lfoGain.connect(osc.frequency);
      gain.gain.setValueAtTime(0.0001, t0);
      gain.gain.exponentialRampToValueAtTime(0.22, t0 + 0.06);
      gain.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.62);
      osc.connect(filt);
      filt.connect(gain);
      gain.connect(AUD_ctx.destination);
      osc.start(t0);
      lfo.start(t0);
      osc.stop(t0 + 0.65);
      lfo.stop(t0 + 0.65);
    } catch (e) {}
  }
  window.__meow = petSound_meow;

  function petCursor_getDirection(numX, numY) {
    if (numX > num_petCursor_prevX && str_petCursor_direction == "UP") {
      arr_petCursorCurrentState = arr_petCursor_up_right;
    } else if (numX < num_petCursor_prevX && str_petCursor_direction == "UP") {
      arr_petCursorCurrentState = arr_petCursor_up_left;
    } else if (numX > num_petCursor_prevX && str_petCursor_direction == "DOWN") {
      arr_petCursorCurrentState = arr_petCursor_down_right;
    } else if (numX < num_petCursor_prevX && str_petCursor_direction == "DOWN") {
      arr_petCursorCurrentState = arr_petCursor_down_left;
    }

    if (numX > num_petCursor_prevX && numY == num_petCursor_prevY) {
      str_petCursor_direction = "RIGHT";
      arr_petCursorCurrentState = arr_petCursor_right;
      arr_petCursorInteract = arr_petCursor_scratch_right;
    } else if (numX < num_petCursor_prevX && numY == num_petCursor_prevY) {
      str_petCursor_direction = "LEFT";
      arr_petCursorCurrentState = arr_petCursor_left;
      arr_petCursorInteract = arr_petCursor_scratch_left;
    } else if (numY > num_petCursor_prevY && numX == num_petCursor_prevX) {
      str_petCursor_direction = "DOWN";
      arr_petCursorCurrentState = arr_petCursor_down;
      arr_petCursorInteract = arr_petCursor_scratch_down;
    } else if (numY < num_petCursor_prevY && numX == num_petCursor_prevX) {
      str_petCursor_direction = "UP";
      arr_petCursorCurrentState = arr_petCursor_up;
      arr_petCursorInteract = arr_petCursor_scratch_up;
    }

    var dx = numX - num_petCursor_prevX;
    var dy = numY - num_petCursor_prevY;
    num_petCursor_distance = Math.sqrt(dx * dx + dy * dy);
    num_petCursor_prevX = numX;
    num_petCursor_prevY = numY;
  }

  function petCursor_setForElement(str_tagName, arr) {
    var elements = document.getElementsByTagName(str_tagName);
    for (var i = 0; i < elements.length; ++i) {
      elements[i].style.cursor =
        "url(" + str_petCursor_directory + arr[num_petCursor_currFrame] + "), auto";
    }
  }

  function petCursor_clearInteractiveCursors() {
    var tags = ["a", "button", "input", "h1", "h2", "h3", "h4", "h5", "h6"];
    for (var t = 0; t < tags.length; t++) {
      var elements = document.getElementsByTagName(tags[t]);
      for (var i = 0; i < elements.length; ++i) {
        elements[i].style.cursor = "";
      }
    }
  }

  function petCursor_animateCursor() {
    petCursor_setForElement("a", arr_petCursorInteract);
    petCursor_setForElement("button", arr_petCursorInteract);
    petCursor_setForElement("input", arr_petCursorInteract);
    petCursor_setForElement("h1", arr_petCursorInteract);
    petCursor_setForElement("h2", arr_petCursorInteract);
    petCursor_setForElement("h3", arr_petCursorInteract);
    petCursor_setForElement("h4", arr_petCursorInteract);
    petCursor_setForElement("h5", arr_petCursorInteract);
    petCursor_setForElement("h6", arr_petCursorInteract);

    if (num_petCursor_stateCnt == -5) {
      arr_petCursorCurrentState = arr_petCursor_surprised;
    }

    num_petCursor_stateCnt += 1;

    if (num_petCursor_stateCnt == 5) {
      arr_petCursorCurrentState = arr_petCursor_idle;
    } else if (num_petCursor_stateCnt == 30) {
      arr_petCursorCurrentState = arr_petCursor_idling;
    } else if (num_petCursor_stateCnt == 70) {
      arr_petCursorCurrentState = arr_petCursor_sleep_start;
    } else if (num_petCursor_stateCnt == 90) {
      arr_petCursorCurrentState = arr_petCursor_sleeping;
    }

    if (window.__petDance && num_petCursor_stateCnt >= 5) {
      window.__petDanceTick = ((window.__petDanceTick || 0) + 1) % 4;
      arr_petCursorCurrentState =
        window.__petDanceTick < 2 ? arr_petCursor_up : arr_petCursor_down;
    }

    document.body.style.cursor =
      "url(" +
      str_petCursor_directory +
      arr_petCursorCurrentState[num_petCursor_currFrame] +
      "), auto";

    var increment = 1;
    num_petCursor_frameAcc += num_petCursor_distance;
    if (num_petCursor_stateCnt >= 0 && num_petCursor_stateCnt < 5) {
      if (num_petCursor_frameAcc > num_petCursor_frameDivisor) {
        num_petCursor_frameAcc = 0;
      } else {
        increment = 0;
      }
    }
    num_petCursor_currFrame += increment;
    if (num_petCursor_currFrame > arr_petCursorCurrentState.length - 1) {
      num_petCursor_currFrame = 0;
    }
  }

  function petCursor_mouseMove(event) {
    num_petCursor_stateCnt = 0;
    petCursor_getDirection(event.pageX, event.pageY);
  }

  function petCursor_mouseDown() {
    num_petCursor_stateCnt = -5;
  }

  function startPetCursor() {
    if (bool_petCursorRunning) return;
    bool_petCursorRunning = true;
    num_petCursor_stateCnt = 0;
    num_petCursor_currFrame = 0;
    num_petCursor_frameAcc = 0;
    arr_petCursorCurrentState = arr_petCursor_idle;
    arr_petCursorInteract = arr_petCursor_scratch_down;

    document.addEventListener("mousemove", petCursor_mouseMove);
    document.addEventListener("mousemove", petTrail_onMove);
    document.addEventListener("mousedown", petCursor_mouseDown);

    int_petCursorAnimation = setInterval(petCursor_animateCursor, 100);
  }

  function stopPetCursor() {
    if (!bool_petCursorRunning) return;
    bool_petCursorRunning = false;

    document.removeEventListener("mousemove", petCursor_mouseMove);
    document.removeEventListener("mousemove", petTrail_onMove);
    document.removeEventListener("mousedown", petCursor_mouseDown);

    if (int_petCursorAnimation) {
      clearInterval(int_petCursorAnimation);
      int_petCursorAnimation = null;
    }
    for (var i = 0; i < arr_pawTimeouts.length; i++) {
      clearTimeout(arr_pawTimeouts[i]);
    }
    arr_pawTimeouts = [];

    var paws = document.querySelectorAll(".paw-print");
    for (var p = 0; p < paws.length; p++) {
      if (paws[p].parentNode) paws[p].parentNode.removeChild(paws[p]);
    }

    document.body.style.cursor = "";
    petCursor_clearInteractiveCursors();
  }

  window.startPetCursor = startPetCursor;
  window.stopPetCursor = stopPetCursor;
})();
