/**
 * One heartbeat for the whole site. Every drawing reads the same clock, so the R wave
 * lands at the same instant in the halo, in the covers and in the smallest diagram.
 */
import { paused, motionEvent } from "./preference";

export const BEAT_MS = 800;

/** Milliseconds since the page's first beat. */
export type Draw = (ms: number) => void;

interface Drawing {
  draw: Draw;
  /** The moment to show when nothing may move. */
  rest: number;
  visible: boolean;
}

const drawings = new Map<Element, Drawing>();
let observer: IntersectionObserver | undefined;
let calm: MediaQueryList | undefined;
let first = 0;
let frame = 0;
let skip = false;
let ready = false;

function tick(now: number) {
  frame = 0;
  // A phone that needs long for one frame gets every second one off.
  if (skip) {
    skip = false;
  } else {
    first ||= now;
    for (const drawing of drawings.values()) if (drawing.visible) drawing.draw(now - first);
    skip = performance.now() - now > 7;
  }
  wake();
}

function wake() {
  if (!ready || frame || calm?.matches || paused()) return;
  for (const drawing of drawings.values()) {
    if (drawing.visible) {
      frame = requestAnimationFrame(tick);
      return;
    }
  }
}

function settle() {
  cancelAnimationFrame(frame);
  frame = 0;
  if (calm?.matches || paused()) for (const drawing of drawings.values()) drawing.draw(drawing.rest);
  else wake();
}

/** The first beat waits until the page has loaded and the browser has a free moment. */
function awaitQuiet() {
  const begin = () => {
    ready = true;
    wake();
  };
  const idle = () =>
    "requestIdleCallback" in window ? requestIdleCallback(begin, { timeout: 1500 }) : setTimeout(begin, 200);
  if (document.readyState === "complete") idle();
  else window.addEventListener("load", idle, { once: true });
}

/** Draws while the element is on screen, and holds still for visitors who ask for less motion. */
export function beatWith(element: Element, draw: Draw, rest = 0): () => void {
  if (!observer) {
    observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const drawing = drawings.get(entry.target);
          if (drawing) drawing.visible = entry.isIntersecting;
        }
        wake();
      },
      { rootMargin: "10%" },
    );
    calm = window.matchMedia("(prefers-reduced-motion: reduce)");
    calm.addEventListener("change", settle);
    window.addEventListener(motionEvent, settle);
    awaitQuiet();
  }

  drawings.set(element, { draw, rest, visible: false });
  observer.observe(element);
  if (calm?.matches || paused()) draw(rest);

  return () => {
    observer?.unobserve(element);
    drawings.delete(element);
  };
}
