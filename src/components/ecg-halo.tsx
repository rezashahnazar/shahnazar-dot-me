"use client";

import { useCallback, useEffect, useRef, type ReactNode } from "react";
import rimPicture from "@/assets/portrait-rim.webp";
import { leadTwo } from "@/content/beat";
import { BEAT_MS } from "@/pulse/clock";
import { usePulse } from "@/pulse/use-pulse";

const BEATS = 10;
const TURN_MS = BEAT_MS * BEATS;
/** Paper scale kept on the circle: 1 mV is as tall as 400 ms is long. */
const MS_PER_MV = 400;
/** The large boxes of ECG paper, 200 ms each. Four to a beat is 75 beats a minute. */
const BOX_MS = 200;
const TURN = 2 * Math.PI;
/**
 * Turns the ring to keep its beats clear of the header. Wide screens have two of them either
 * side of the top. A phone has one in the gap between the name and the language.
 */
const startOf = (wide: boolean) => (wide ? -0.87 : -0.77) * Math.PI;
/** The middle of the ring, as a share of the portrait's width and height. */
const CENTRE = { x: 0.432, y: 0.36 };

type Point = (ms: number) => [number, number];

const radiusOf = (size: number) => size * 0.355;

function ring(size: number, start: number): Point {
  const radius = radiusOf(size);
  const perMs = (TURN * radius) / TURN_MS;
  return (ms) => {
    const sample = Math.floor(((ms % BEAT_MS) / BEAT_MS) * leadTwo.length);
    const reach = radius + leadTwo[sample] * MS_PER_MV * perMs;
    const angle = (ms / TURN_MS) * TURN + start;
    return [size / 2 + reach * Math.cos(angle), size / 2 + reach * Math.sin(angle)];
  };
}

/** A soft copy in the colour of the lamp. The shadow does the blur, so every browser can do it. */
function blurred(source: HTMLCanvasElement, radius: number) {
  const copy = document.createElement("canvas");
  copy.width = copy.height = source.width;
  const context = copy.getContext("2d");
  if (context) {
    context.shadowColor = "#ffb52e";
    context.shadowBlur = radius * 2;
    context.shadowOffsetX = source.width;
    context.drawImage(source, -source.width, 0);
  }
  return copy;
}

/** The whole trace once, with its light and its scale. Every frame reuses this picture. */
function drawTrace(size: number, start: number, ratio: number) {
  const picture = document.createElement("canvas");
  picture.width = picture.height = Math.round(size * ratio);
  const context = picture.getContext("2d");
  if (!context) return picture;

  const point = ring(size, start);
  const scale = size / 760;
  context.scale(ratio, ratio);

  context.strokeStyle = "#ffe2a0";
  context.lineCap = "round";
  for (let ms = 0; ms < TURN_MS; ms += BOX_MS) {
    const beat = ms % BEAT_MS === 0;
    const angle = (ms / TURN_MS) * TURN + start;
    const from = radiusOf(size) * 0.93;
    const to = from - (beat ? 13 : 7) * scale;
    context.globalAlpha = beat ? 0.7 : 0.38;
    context.lineWidth = 1.25;
    context.beginPath();
    context.moveTo(size / 2 + from * Math.cos(angle), size / 2 + from * Math.sin(angle));
    context.lineTo(size / 2 + to * Math.cos(angle), size / 2 + to * Math.sin(angle));
    context.stroke();
  }

  context.globalAlpha = 1;
  context.beginPath();
  for (let ms = 0; ms < TURN_MS; ms += BEAT_MS / leadTwo.length) context.lineTo(...point(ms));
  context.closePath();
  context.lineJoin = "round";
  context.strokeStyle = "#ffd878";
  context.lineWidth = Math.max(2, 3 * scale);
  context.stroke();

  // The light around the line, blurred at a quarter of the size: the same look for a sixteenth of the work.
  const glow = document.createElement("canvas");
  glow.width = glow.height = Math.ceil(picture.width / 4);
  const soft = glow.getContext("2d");
  if (!soft) return picture;
  soft.drawImage(picture, 0, 0, glow.width, glow.height);
  context.setTransform(1, 0, 0, 1, 0, 0);
  context.globalCompositeOperation = "destination-over";
  for (const [blur, strength] of [
    [18, 0.9],
    [5, 0.75],
  ]) {
    context.globalAlpha = strength;
    context.drawImage(blurred(glow, (blur * scale * ratio) / 4), 0, 0, picture.width, picture.height);
  }
  return picture;
}

/** A light that is strongest at the pen and falls off around the circle. */
function age(context: CanvasRenderingContext2D, angle: number, x: number, y: number, stops: [number, number][]) {
  const gradient = context.createConicGradient(angle, x, y);
  for (const [at, alpha] of stops) gradient.addColorStop(at, `rgb(0 0 0 / ${alpha})`);
  return gradient;
}

/**
 * Lead II bent into the halo of the "Would you send her home?" cover. Her rhythm races;
 * this one is a normal 75 beats a minute, drawn in real time. The pen is a lamp as well:
 * the edge of his hair and shoulders catches it where it passes.
 */
export function EcgHalo({ children }: { children: ReactNode }) {
  const lamp = useRef<HTMLCanvasElement>(null);
  const store = useRef<{ trace?: HTMLCanvasElement; size: number; start: number; drawn: number; rim?: HTMLImageElement }>({
    size: 0,
    start: 0,
    drawn: 0,
  });

  useEffect(() => {
    const image = new Image();
    image.src = rimPicture.src;
    image.decode().then(() => (store.current.rim = image), () => {});
  }, []);

  const draw = useCallback((ms: number, canvas: HTMLCanvasElement) => {
    const context = canvas.getContext("2d");
    if (!context) return;
    const still = ms < 0;
    // The pen is slow. On a phone, every second frame is enough for it.
    if (!still && ms > 0 && window.innerWidth < 640 && ms - store.current.drawn < 30) return;
    store.current.drawn = ms;
    const ratio = Math.min(window.devicePixelRatio, 2);
    const kept = store.current;
    if (!kept.trace || kept.size !== canvas.clientWidth) {
      kept.size = canvas.clientWidth;
      kept.start = startOf(window.innerWidth >= 640);
      kept.trace = drawTrace(kept.size, kept.start, ratio);
      canvas.width = canvas.height = kept.trace.width;
    }
    const { size, start, trace } = kept;
    const turned = still ? 0.86 : (ms / TURN_MS + 0.86) % 1;
    const angle = turned * TURN + start;

    context.setTransform(1, 0, 0, 1, 0, 0);
    context.globalCompositeOperation = "copy";
    context.drawImage(trace, 0, 0);
    if (!still) {
      const middle = canvas.width / 2;
      context.globalCompositeOperation = "destination-in";
      context.fillStyle = age(context, angle, middle, middle, [
        [0, 0],
        [0.035, 0],
        [0.07, 0.3],
        [0.55, 0.48],
        [1, 1],
      ]);
      context.fillRect(0, 0, canvas.width, canvas.height);

      const [x, y] = ring(size, start)(turned * TURN_MS);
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
    }

    const front = lamp.current;
    const light = front?.getContext("2d");
    if (!front || !light || !kept.rim) return;
    const width = Math.min(kept.rim.width, Math.round(front.clientWidth * ratio));
    if (front.width !== width) {
      front.width = width;
      front.height = Math.round((width * kept.rim.height) / kept.rim.width);
    }
    light.globalCompositeOperation = "copy";
    light.drawImage(kept.rim, 0, 0, front.width, front.height);
    light.globalCompositeOperation = "destination-in";
    light.fillStyle = age(light, angle, front.width * CENTRE.x, front.height * CENTRE.y, [
      [0, 1],
      [0.13, 0.42],
      [0.3, 0.16],
      [0.68, 0.16],
      [0.86, 0.5],
      [1, 1],
    ]);
    light.fillRect(0, 0, front.width, front.height);
  }, []);
  const ref = usePulse<HTMLCanvasElement>(draw, -1);

  // The first frame at once; the clock starts when the page has finished its own work.
  useEffect(() => {
    if (ref.current && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) draw(0, ref.current);
  }, [draw, ref]);

  return (
    <>
      <canvas
        ref={ref}
        aria-hidden="true"
        className="hero-halo absolute left-[43.2%] top-[36%] aspect-square w-[98%]"
      />
      <div className="hero-person relative">
        {children}
        <canvas ref={lamp} aria-hidden="true" className="absolute inset-0 size-full" />
      </div>
    </>
  );
}
