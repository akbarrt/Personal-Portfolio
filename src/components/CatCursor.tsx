import { useEffect } from "react";
import { useCatCursor } from "@/hooks/useCatCursor";

const FRAMES = {
  down: ["CUR_DOWN_FRAME01.png", "CUR_DOWN_FRAME02.png"],
  downLeft: ["CUR_DOWN_LEFT_FRAME01.png", "CUR_DOWN_LEFT_FRAME02.png"],
  downRight: ["CUR_DOWN_RIGHT_FRAME01.png", "CUR_DOWN_RIGHT_FRAME02.png"],
  left: ["CUR_LEFT_FRAME01.png", "CUR_LEFT_FRAME02.png"],
  right: ["CUR_RIGHT_FRAME01.png", "CUR_RIGHT_FRAME02.png"],
  up: ["CUR_UP_FRAME01.png", "CUR_UP_FRAME02.png"],
  upLeft: ["CUR_UP_LEFT_FRAME01.png", "CUR_UP_LEFT_FRAME02.png"],
  upRight: ["CUR_UP_RIGHT_FRAME01.png", "CUR_UP_RIGHT_FRAME02.png"],
  surprised: ["CUR_SURPRISE_FRAME01.png", "CUR_SURPRISE_FRAME02.png"],
  idle: ["CUR_IDLE_FRAME01.png", "CUR_IDLE_FRAME02.png"],
  idling: ["CUR_IDLING_FRAME01.png", "CUR_IDLING_FRAME02.png"],
  sleepStart: ["CUR_SLEEPSTART_FRAME01.png", "CUR_SLEEPSTART_FRAME02.png"],
  sleeping: ["CUR_SLEEP_FRAME01.png", "CUR_SLEEP_FRAME02.png"],
  scratchDown: ["CUR_SCRATCH_DOWN_FRAME01.png", "CUR_SCRATCH_DOWN_FRAME02.png"],
  scratchLeft: ["CUR_SCRATCH_LEFT_FRAME01.png", "CUR_SCRATCH_LEFT_FRAME02.png"],
  scratchRight: ["CUR_SCRATCH_RIGHT_FRAME01.png", "CUR_SCRATCH_RIGHT_FRAME02.png"],
  scratchUp: ["CUR_SCRATCH_UP_FRAME01.png", "CUR_SCRATCH_UP_FRAME02.png"],
} as const;

type FramePair = readonly [string, string];

const INTERACTIVE_SELECTOR = "a, button, input, h1, h2, h3, h4, h5, h6";

function cursorUrl(base: string, frame: string) {
  return `url("${base}${frame}"), auto`;
}

function isFinePointer() {
  return window.matchMedia("(hover: hover) and (pointer: fine)").matches;
}

function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function CatCursor() {
  const { enabled } = useCatCursor();

  useEffect(() => {
    if (!enabled || !isFinePointer()) return;

    const base = `${import.meta.env.BASE_URL}pet_cursor/`;
    const interactive = () =>
      Array.from(document.querySelectorAll<HTMLElement>(INTERACTIVE_SELECTOR));

    const resetInteractiveCursors = () => {
      for (const element of interactive()) {
        element.style.cursor = "";
      }
    };

    if (prefersReducedMotion()) {
      const idleFrame = cursorUrl(base, FRAMES.idle[0]);
      const applyStatic = () => {
        document.body.style.cursor = idleFrame;
        for (const element of interactive()) {
          element.style.cursor = idleFrame;
        }
      };
      applyStatic();
      const intervalId = window.setInterval(applyStatic, 500);
      return () => {
        window.clearInterval(intervalId);
        document.body.style.cursor = "";
        resetInteractiveCursors();
      };
    }

    let direction = "DOWN";
    let prevX = 0;
    let prevY = 0;
    let distance = 0;
    let stateCount = 0;
    let frameAcc = 0;
    let frame = 0;
    let current: FramePair = FRAMES.idle;
    let interact: FramePair = FRAMES.scratchDown;

    const setDirection = (x: number, y: number) => {
      if (x > prevX && direction === "UP") current = FRAMES.upRight;
      else if (x < prevX && direction === "UP") current = FRAMES.upLeft;
      else if (x > prevX && direction === "DOWN") current = FRAMES.downRight;
      else if (x < prevX && direction === "DOWN") current = FRAMES.downLeft;

      if (x > prevX && y === prevY) {
        direction = "RIGHT";
        current = FRAMES.right;
        interact = FRAMES.scratchRight;
      } else if (x < prevX && y === prevY) {
        direction = "LEFT";
        current = FRAMES.left;
        interact = FRAMES.scratchLeft;
      } else if (y > prevY && x === prevX) {
        direction = "DOWN";
        current = FRAMES.down;
        interact = FRAMES.scratchDown;
      } else if (y < prevY && x === prevX) {
        direction = "UP";
        current = FRAMES.up;
        interact = FRAMES.scratchUp;
      }

      const dx = x - prevX;
      const dy = y - prevY;
      distance = Math.sqrt(dx * dx + dy * dy);
      prevX = x;
      prevY = y;
    };

    const onMouseMove = (event: MouseEvent) => {
      stateCount = 0;
      setDirection(event.pageX, event.pageY);
    };

    const onMouseDown = () => {
      stateCount = -5;
    };

    const animate = () => {
      const scratchCursor = cursorUrl(base, interact[frame % interact.length]);
      for (const element of interactive()) {
        element.style.cursor = scratchCursor;
      }

      if (stateCount === -5) {
        current = FRAMES.surprised;
      }

      stateCount += 1;

      if (stateCount === 5) {
        current = FRAMES.idle;
      } else if (stateCount === 30) {
        current = FRAMES.idling;
      } else if (stateCount === 70) {
        current = FRAMES.sleepStart;
      } else if (stateCount === 90) {
        current = FRAMES.sleeping;
      }

      document.body.style.cursor = cursorUrl(base, current[frame % current.length]);

      let increment = 1;
      frameAcc += distance;
      if (stateCount >= 0 && stateCount < 5) {
        if (frameAcc > 2) {
          frameAcc = 0;
        } else {
          increment = 0;
        }
      }

      frame += increment;
      if (frame > current.length - 1) {
        frame = 0;
      }
    };

    document.addEventListener("mousemove", onMouseMove);
    document.addEventListener("mousedown", onMouseDown);
    const intervalId = window.setInterval(animate, 100);

    return () => {
      document.removeEventListener("mousemove", onMouseMove);
      document.removeEventListener("mousedown", onMouseDown);
      window.clearInterval(intervalId);
      document.body.style.cursor = "";
      resetInteractiveCursors();
    };
  }, [enabled]);

  return null;
}
