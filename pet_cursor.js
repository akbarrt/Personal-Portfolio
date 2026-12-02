/*
 ____   ___ ______         __  __ __  ____    _____  ___   ____  
|    \ /  _]      |       /  ]|  |  ||    \  / ___/ /   \ |    \ 
|  o  )  [_|      |      /  / |  |  ||  D  )(   \_ |     ||  D  )
|   _/    _]_|  |_|     /  /  |  |  ||    /  \__  ||  O  ||    / 
|  | |   [_  |  |      /   \_ |  :  ||    \  /  \ ||     ||    \ 
|  | |     | |  |      \     ||     ||  .  \ \    ||     ||  .  \
|__| |_____| |__|       \____| \__,_||__|\_|  \___| \___/ |__|\_|                                                  
     ~ a cute pet cursor for your website by alienmelon! ~

...using CSS's cursor:url() & javascript to animate a tiny website cursor
visitors can play as a cute creature as they browse your site!

the pet comes with a few states, and will change animation when hovering over links (a) or button elements
since this uses cursor:url() it will work over any website, and elements can be added or changed
pet cursor will face the direction that the mouse is going and will have a special reaction animation based on mouse direction too

the pet character is easy to change to your own desired graphic
this one is based on Neko desktop pet: https://en.wikipedia.org/wiki/Neko_(software)
see also Web Neko: https://webneko.net/

note that if you want to change to your own animations:
each array must be the same length, and each animation must have the same amount of frames
the cursor cannot be larger than 32x32 because that's the maximum supported by most browsers
*/

//arrays of each animated state
//each animation must have the same number of frames, each array must be the same length
//
//running down
var arr_petCursor_down = ["CUR_DOWN_FRAME01.png", "CUR_DOWN_FRAME02.png"];
var arr_petCursor_down_left = ["CUR_DOWN_LEFT_FRAME01.png", "CUR_DOWN_LEFT_FRAME02.png"];
var arr_petCursor_down_right = ["CUR_DOWN_RIGHT_FRAME01.png", "CUR_DOWN_RIGHT_FRAME02.png"];
//running left & right
var arr_petCursor_left = ["CUR_LEFT_FRAME01.png", "CUR_LEFT_FRAME02.png"];
var arr_petCursor_right = ["CUR_RIGHT_FRAME01.png", "CUR_RIGHT_FRAME02.png"];
//running up
var arr_petCursor_up = ["CUR_UP_FRAME01.png", "CUR_UP_FRAME02.png"];
var arr_petCursor_up_left = ["CUR_UP_LEFT_FRAME01.png", "CUR_UP_LEFT_FRAME02.png"];
var arr_petCursor_up_right = ["CUR_UP_RIGHT_FRAME01.png", "CUR_UP_RIGHT_FRAME02.png"];
//surprised
var arr_petCursor_surprised = ["CUR_SURPRISE_FRAME01.png", "CUR_SURPRISE_FRAME02.png"];
//idle (start)
var arr_petCursor_idle = ["CUR_IDLE_FRAME01.png", "CUR_IDLE_FRAME02.png"];
//idling
var arr_petCursor_idling = ["CUR_IDLING_FRAME01.png", "CUR_IDLING_FRAME02.png"];
//starting to sleep
var arr_petCursor_sleep_start = ["CUR_SLEEPSTART_FRAME01.png", "CUR_SLEEPSTART_FRAME02.png"];
//sleeping
var arr_petCursor_sleeping = ["CUR_SLEEP_FRAME01.png", "CUR_SLEEP_FRAME02.png"];
//scratching (all directions)
var arr_petCursor_scratch_down = ["CUR_SCRATCH_DOWN_FRAME01.png", "CUR_SCRATCH_DOWN_FRAME02.png"];
var arr_petCursor_scratch_left = ["CUR_SCRATCH_LEFT_FRAME01.png", "CUR_SCRATCH_LEFT_FRAME02.png"];
var arr_petCursor_scratch_right = ["CUR_SCRATCH_RIGHT_FRAME01.png", "CUR_SCRATCH_RIGHT_FRAME02.png"];
var arr_petCursor_scratch_up = ["CUR_SCRATCH_UP_FRAME01.png", "CUR_SCRATCH_UP_FRAME02.png"];
//paths
var str_petCursor_directory = "pet_cursor/";//directory path to images
//directions
var str_petCursor_direction = "DOWN";
var num_petCursor_prevX = 0;
var num_petCursor_prevY = 0;
var num_petCursor_distance = 0;
//state countdown (change animation state when idle)
var num_petCursor_stateCnt = 0; //0 = moving
//animation
var int_petCursorAnimation;//interval id
//array handling
var num_petCursor_frameAcc = 0; // Use Bresenham-like error accumulator for 
var num_petCursor_frameDivisor = 2;
var num_petCursor_currFrame = 0;//current frame of the animation (control "playhead")
var arr_petCursorCurrentState = arr_petCursor_idle;//current movement array (sets current direction animation)
var arr_petCursorInteract = arr_petCursor_scratch_down;//current interaction array (sets current interact with an element on the page animation)
//

//---------- extras: paw trail, meow, dance, toggles ----------
var PET_SETTINGS = { trail: true, sound: true };
try {
	if (localStorage.getItem("pet-trail") !== null) PET_SETTINGS.trail = localStorage.getItem("pet-trail") === "1";
	if (localStorage.getItem("pet-sound") !== null) PET_SETTINGS.sound = localStorage.getItem("pet-sound") === "1";
} catch (e) {}
if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
	PET_SETTINGS.trail = false;
}
var PET_reducedMotion = window.matchMedia ? window.matchMedia("(prefers-reduced-motion: reduce)") : { matches: false };

//--- paw print trail ---
var num_pawLastX = -9999, num_pawLastY = -9999, num_pawSide = 0;
function petTrail_onMove(event){
	if (!PET_SETTINGS.trail || PET_reducedMotion.matches) return;
	var x = event.clientX, y = event.clientY;
	if (typeof x === "undefined") return;
	var dx = x - num_pawLastX, dy = y - num_pawLastY;
	if (dx * dx + dy * dy < 900) return; //~30px between paws
	var angle = Math.atan2(dy, dx);
	num_pawSide = 1 - num_pawSide;
	var side = num_pawSide ? 9 : -9; //alternate left/right paw
	var paw = document.createElement("span");
	paw.className = "paw-print";
	paw.style.left = (x + Math.cos(angle + Math.PI / 2) * side - 7.5) + "px";
	paw.style.top = (y + Math.sin(angle + Math.PI / 2) * side - 7.5) + "px";
	paw.style.rotate = (angle * 180 / Math.PI + 90) + "deg"; //toes point where the cat walks
	document.body.appendChild(paw);
	setTimeout(function () { if (paw.parentNode) paw.parentNode.removeChild(paw); }, 1700);
	num_pawLastX = x; num_pawLastY = y;
}

//--- meow, synthesized with Web Audio (no audio files needed) ---
var AUD_ctx = null;
function petSound_meow(){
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
		osc.start(t0); lfo.start(t0);
		osc.stop(t0 + 0.65); lfo.stop(t0 + 0.65);
	} catch (e) {}
}
window.__meow = petSound_meow;

//--- toggles in the sidebar ---
function petTools_sync(){
	var tb = document.getElementById("pet-toggle");
	var sb = document.getElementById("sound-toggle");
	if (tb) tb.setAttribute("aria-pressed", PET_SETTINGS.trail ? "true" : "false");
	if (sb) {
		sb.setAttribute("aria-pressed", PET_SETTINGS.sound ? "true" : "false");
		sb.textContent = PET_SETTINGS.sound ? "\uD83D\uDD0A" : "\uD83D\uDD07";
	}
}
function petTools_init(){
	petTools_sync();
	var tb = document.getElementById("pet-toggle");
	var sb = document.getElementById("sound-toggle");
	if (tb) tb.addEventListener("click", function () {
		PET_SETTINGS.trail = !PET_SETTINGS.trail;
		try { localStorage.setItem("pet-trail", PET_SETTINGS.trail ? "1" : "0"); } catch (e) {}
		petTools_sync();
	});
	if (sb) sb.addEventListener("click", function () {
		PET_SETTINGS.sound = !PET_SETTINGS.sound;
		try { localStorage.setItem("pet-sound", PET_SETTINGS.sound ? "1" : "0"); } catch (e) {}
		petTools_sync();
		if (PET_SETTINGS.sound) petSound_meow(); //preview
	});
	//psst: clicking the logo makes the cat meow
	var logo = document.querySelector(".logo");
	if (logo) logo.addEventListener("click", function () { petSound_meow(); });
}

function petCursor_getDirection(numX, numY){
	//
	//set diagonals first (based on previous direction)
	if(numX > num_petCursor_prevX && str_petCursor_direction == "UP"){
		//UP DIAGONAL RIGHT
		arr_petCursorCurrentState = arr_petCursor_up_right;
	}else if(numX < num_petCursor_prevX && str_petCursor_direction == "UP"){
		//UP DIAGONAL LEFT
		arr_petCursorCurrentState = arr_petCursor_up_left;
	}else if(numX > num_petCursor_prevX && str_petCursor_direction == "DOWN"){
		//DOWN DIAGONAL RIGHT
		arr_petCursorCurrentState = arr_petCursor_down_right;
	}else if(numX < num_petCursor_prevX && str_petCursor_direction == "DOWN"){
		//DOWN DIAGONAL LEFT
		arr_petCursorCurrentState = arr_petCursor_down_left;
	}
	//set movement values
	if(numX > num_petCursor_prevX && numY == num_petCursor_prevY){
		str_petCursor_direction = "RIGHT";
		arr_petCursorCurrentState = arr_petCursor_right;
		arr_petCursorInteract = arr_petCursor_scratch_right;
	}else if(numX < num_petCursor_prevX && numY == num_petCursor_prevY){
		str_petCursor_direction = "LEFT";
		arr_petCursorCurrentState = arr_petCursor_left;
		arr_petCursorInteract = arr_petCursor_scratch_left;
	}else if(numY > num_petCursor_prevY && numX == num_petCursor_prevX){
		str_petCursor_direction = "DOWN";
		arr_petCursorCurrentState = arr_petCursor_down;
		arr_petCursorInteract = arr_petCursor_scratch_down;
	}else if(numY < num_petCursor_prevY && numX == num_petCursor_prevX){
		str_petCursor_direction = "UP";
		arr_petCursorCurrentState = arr_petCursor_up;
		arr_petCursorInteract = arr_petCursor_scratch_up;
	}
	// calculate distance moved
	var dx = numX - num_petCursor_prevX;
	var dy = numY - num_petCursor_prevY;
	num_petCursor_distance = Math.sqrt(dx * dx + dy * dy);
	//set previous values
	num_petCursor_prevX = numX;
	num_petCursor_prevY = numY;
}

//special element (a, button, input...)
function petCursor_setForElement(str_tagName, arr){
	var _element = document.getElementsByTagName(str_tagName);
	for (var i=0; i<_element.length; ++i){
		_element[i].style.cursor = 'url(' + str_petCursor_directory + arr[num_petCursor_currFrame] + '), auto';
	}
}

//called with an interval
function petCursor_animateCursor(){
	//set and countdown animation states
	//if idle, play idle animation & fall asleep
	//if scratching
	//if running
	//when changing a state, reset num_petCursor_currFrame
	//...
	
	//special animation states that happen when over certain elements
	//see https://www.w3schools.com/tags/ for more tags
	petCursor_setForElement('a', arr_petCursorInteract);
	petCursor_setForElement('button', arr_petCursorInteract);
	petCursor_setForElement('input', arr_petCursorInteract);
	petCursor_setForElement('h1', arr_petCursorInteract);
	petCursor_setForElement('h2', arr_petCursorInteract);
	petCursor_setForElement('h3', arr_petCursorInteract);
	petCursor_setForElement('h4', arr_petCursorInteract);
	petCursor_setForElement('h5', arr_petCursorInteract);
	petCursor_setForElement('h6', arr_petCursorInteract);
	
	//clicked (surprise animation)
	if(num_petCursor_stateCnt == -5){
		//suprised (mouse has been clicked!)
		arr_petCursorCurrentState = arr_petCursor_surprised;
	}
	
	//when mouse moves this is set to 0
	//when suprise (click) set to -5
	//increments when not moving, above a certain point indicates a state (sleeping, idle, shocked...)
	num_petCursor_stateCnt += 1;
	
	//set cursor for main body
	if(num_petCursor_stateCnt == 5){
		//idle (start)
		arr_petCursorCurrentState = arr_petCursor_idle;
		//
	}else if(num_petCursor_stateCnt == 30){
		//started grooming
		arr_petCursorCurrentState = arr_petCursor_idling;
	}else if(num_petCursor_stateCnt == 70){
		//falling asleep
		arr_petCursorCurrentState = arr_petCursor_sleep_start;
	}else if(num_petCursor_stateCnt == 90){
		//sleeping
		arr_petCursorCurrentState = arr_petCursor_sleeping;
	}

	//dance mode (player.js sets window.__petDance while music plays):
	//instead of grooming/falling asleep, the cat bops to the beat
	if(window.__petDance && num_petCursor_stateCnt >= 5){
		window.__petDanceTick = ((window.__petDanceTick || 0) + 1) % 4;
		if(window.__petDanceTick < 2){
			arr_petCursorCurrentState = arr_petCursor_up;
		}else{
			arr_petCursorCurrentState = arr_petCursor_down;
		}
	}

	//set to current animation for overall document...
	document.body.style.cursor = 'url(' + str_petCursor_directory + arr_petCursorCurrentState[num_petCursor_currFrame] + '), auto';
	
	//control "playhead", step through current array
	// default to one frame per loop
	var inc = 1;

	// when moving, base animation speed on mouse speed instead
	num_petCursor_frameAcc += num_petCursor_distance;
	if (num_petCursor_stateCnt >= 0 && num_petCursor_stateCnt < 5) {
		if (num_petCursor_frameAcc > num_petCursor_frameDivisor) {
			num_petCursor_frameAcc = 0;
		} else {
			inc = 0;
		}	
	}
	//increment
	num_petCursor_currFrame += inc;
	//reached end of movement array, loop
	if(num_petCursor_currFrame > arr_petCursorCurrentState.length-1){
		num_petCursor_currFrame = 0;
	}
}

//gets the direction, and manages state
function petCursor_mouseMove(event){
	num_petCursor_stateCnt = 0; //reset state (cursor is moving - send to shocked and then move)
	petCursor_getDirection(event.pageX, event.pageY);
}

//clicked -- when cursor is still and you click, pet gets surpised
function petCursor_mouseDown(event){
	num_petCursor_stateCnt = -5; //set to negative value to count up then reset...
}

function startPetCursor(){
	//console.log("starting cursor...");
	//control movement and clicks
	document.addEventListener('mousemove', petCursor_mouseMove);
	document.addEventListener('mousemove', petTrail_onMove);
	document.addEventListener('mousedown', petCursor_mouseDown);
	//interval controlling the "playhead"
	int_petCursorAnimation = setInterval(petCursor_animateCursor, 100); //change milliseconds to control animation speed (lower = faster, higher = slower)
	//sidebar toggles + logo meow
	if (document.readyState === "loading") {
		document.addEventListener('DOMContentLoaded', petTools_init);
	} else {
		petTools_init();
	}
	//
}


