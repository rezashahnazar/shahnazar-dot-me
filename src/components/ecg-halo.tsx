"use client";

import { useEffect, useRef } from "react";
import { leadTwo } from "@/content/beat";

const BEAT_MS = 800;
const BEATS = 10;
const TURN_MS = BEAT_MS * BEATS;
/** Paper scale kept on the circle: 1 mV is as tall as 400 ms is long. */
const MS_PER_MV = 400;
const TURN = 2 * Math.PI;
/** Turns the ring so that two beats stand either side of the top, clear of the header. */
const START = -0.870 * Math.PI;

type Point = (ms: number) => [number, number];

function ring(size: number): Point {
  const radius = size * 0.355;
  const perMs = (TURN * radius) / TURN_MS;
  return (ms) => {
    const sample = Math.floor(((ms % BEAT_MS) / BEAT_MS) * leadTwo.length);
    const reach = radius + leadTwo[sample] * MS_PER_MV * perMs;
    const angle = (ms / TURN_MS) * TURN + START;
    return [size / 2 + reach * Math.cos(angle), size / 2 + reach * Math.sin(angle)];
  };
}

/** The whole trace once, with its glow. Every frame reuses this picture. */
function drawTrace(size: number, ratio: number) {
  const picture = document.createElement("canvas");
  picture.width = picture.height = Math.round(size * ratio);
  const context = picture.getContext("2d");
  if (!context) return picture;

  const point = ring(size);
  const scale = size / 760;
  context.scale(ratio, ratio);
  context.beginPath();
  for (let ms = 0; ms < TURN_MS; ms += BEAT_MS / leadTwo.length) context.lineTo(...point(ms));
  context.closePath();
  context.lineJoin = "round";
  context.strokeStyle = "#ffd878";
  context.lineWidth = 3 * scale;
  context.shadowColor = "#ffb52e";
  for (const blur of [46, 20, 7]) {
    context.shadowBlur = blur * scale * ratio;
    context.stroke();
  }
  return picture;
}

/**
 * Lead II bent into the halo of the "Would you send her home?" cover. Her rhythm
 * races; this one is a normal 75 beats a minute, drawn in real time.
 */
export function EcgHalo({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;

    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const started = performance.now();
    let trace: HTMLCanvasElement | undefined;
    let size = 0;
    let frame = 0;
    let visible = true;
    let drawn = 0;

    const draw = (now: number) => {
      // Thirty frames a second look the same here and leave a phone twice the time to rest.
      if (now - drawn < 30) {
        frame = requestAnimationFrame(draw);
        return;
      }
      drawn = now;

      const ratio = Math.min(window.devicePixelRatio, 2);
      if (!trace || size !== canvas.clientWidth) {
        size = canvas.clientWidth;
        trace = drawTrace(size, ratio);
        canvas.width = canvas.height = trace.width;
      }

      context.setTransform(1, 0, 0, 1, 0, 0);
      context.globalCompositeOperation = "copy";
      context.drawImage(trace, 0, 0);
      if (still) return;

      // Brightest where the pen has just been, fading back around the circle.
      const turned = ((now - started) / TURN_MS + 0.86) % 1;
      const middle = canvas.width / 2;
      const age = context.createConicGradient(turned * TURN + START, middle, middle);
      age.addColorStop(0, "rgb(0 0 0 / 0)");
      age.addColorStop(0.035, "rgb(0 0 0 / 0)");
      age.addColorStop(0.07, "rgb(0 0 0 / 0.32)");
      age.addColorStop(0.55, "rgb(0 0 0 / 0.5)");
      age.addColorStop(1, "#000");
      context.globalCompositeOperation = "destination-in";
      context.fillStyle = age;
      context.fillRect(0, 0, canvas.width, canvas.height);

      const [x, y] = ring(size)(turned * TURN_MS);
      const reach = (22 * size) / 760;
      context.globalCompositeOperation = "source-over";
      context.scale(ratio, ratio);
      const spark = context.createRadialGradient(x, y, 0, x, y, reach);
      spark.addColorStop(0, "#fff");
      spark.addColorStop(0.16, "#fff3d0");
      spark.addColorStop(0.3, "rgb(255 210 110 / 0.4)");
      spark.addColorStop(1, "rgb(255 181 46 / 0)");
      context.fillStyle = spark;
      context.fillRect(x - reach, y - reach, reach * 2, reach * 2);

      if (visible) frame = requestAnimationFrame(draw);
    };

    const redraw = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(draw);
    };
    const inView = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) redraw();
    });
    const resized = new ResizeObserver(redraw);
    // The words and the photo come first; the trace starts when the page is idle.
    const begin = () => {
      inView.observe(canvas);
      resized.observe(canvas);
    };
    const idle = window.requestIdleCallback?.(begin, { timeout: 1500 });
    const timer = idle === undefined ? window.setTimeout(begin, 300) : undefined;

    return () => {
      if (idle !== undefined) window.cancelIdleCallback(idle);
      window.clearTimeout(timer);
      cancelAnimationFrame(frame);
      inView.disconnect();
      resized.disconnect();
    };
  }, []);

  return <canvas ref={ref} aria-hidden="true" className={className} />;
}
