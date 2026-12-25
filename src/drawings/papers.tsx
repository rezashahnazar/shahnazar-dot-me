"use client";

import { Pen, Quiet, ink, movePen } from "@/pulse/ink";
import { BEAT_MS } from "@/pulse/clock";
import { eject, phase, round } from "@/pulse/motion";
import { usePulse } from "@/pulse/use-pulse";

/* One small drawing for the subject of each paper. They show the idea, never results. */

const BOX = { viewBox: "0 0 96 96", className: "size-full overflow-visible", "aria-hidden": true } as const;
const GREEN = { fill: "none", stroke: ink.medicine, strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round", vectorEffect: "non-scaling-stroke" } as const;

type Point = readonly [number, number];
const between = (points: Point[], share: number): Point => {
  const at = Math.min(points.length - 1.001, share * (points.length - 1));
  const i = Math.floor(at);
  return [
    points[i][0] + (points[i + 1][0] - points[i][0]) * (at - i),
    points[i][1] + (points[i + 1][1] - points[i][1]) * (at - i),
  ];
};
const bezier = (a: Point, b: Point, c: Point, d: Point): Point[] =>
  Array.from({ length: 21 }, (_, k) => {
    const t = k / 20;
    const f = (i: 0 | 1) =>
      (1 - t) ** 3 * a[i] + 3 * (1 - t) ** 2 * t * b[i] + 3 * (1 - t) * t * t * c[i] + t ** 3 * d[i];
    return [round(f(0)), round(f(1))];
  });
const path = (points: Point[]) => points.map(([x, y], i) => `${i ? "L" : "M"}${x} ${y}`).join("");

// The facial nerve leaves the skull below the ear and divides into five branches. One is silent.
const STEM: Point = [30, 56];
const TRUNK = bezier([8, 66], [16, 66], [24, 60], STEM);
const TIPS: Point[] = [[74, 12], [86, 32], [88, 52], [82, 72], [58, 88]];
const NERVES = TIPS.map((end) => bezier(STEM, [44, 50], [end[0] - 18, end[1]], end));
const SILENT = 2;

export function Nerve() {
  const ref = usePulse<SVGSVGElement>(drawNerve, -1);
  return (
    <svg ref={ref} {...BOX}>
      <path d={path(TRUNK)} {...GREEN} />
      {NERVES.map((nerve, i) =>
        i === SILENT ? (
          <Quiet key={i} d={path(nerve)} strokeOpacity="0.45" strokeDasharray="1 4.5" strokeWidth="2" />
        ) : (
          <path key={i} d={path(nerve)} {...GREEN} />
        ),
      )}
      <Pen x={STEM[0]} y={STEM[1]} />
    </svg>
  );
}

function drawNerve(ms: number, svg: SVGSVGElement) {
  const { beat, share } = phase(Math.max(0, ms), 10, 1.5);
  const target = beat >> 1;
  // The signal for the silent branch reaches the division and stops there.
  const at =
    ms < 0
      ? STEM
      : beat % 2 === 0
        ? between(TRUNK, eject(share))
        : target === SILENT
          ? STEM
          : between(NERVES[target], eject(share));
  movePen(svg, at[0], at[1]);
}

// Blood through a narrowed artery: the same flow has to pass faster where there is less room.
const room = (x: number) => 20 - 13.5 * Math.exp(-Math.pow((x - 50) / 13, 2));
const WALL = Array.from({ length: 25 }, (_, i) => i * 4);
const FLOW = (() => {
  const times = [0];
  for (let x = 1; x <= 96; x++) times.push(times[x - 1] + room(x) ** 2);
  return times.map((time) => time / times[96]);
})();

export function Artery() {
  const ref = usePulse<SVGSVGElement>(drawArtery, -1);
  const plaque = (side: 1 | -1) =>
    `${path(WALL.map((x) => [x, round(48 + side * room(x))]))}L96 ${48 + side * 20}L0 ${48 + side * 20}Z`;
  return (
    <svg ref={ref} {...BOX}>
      <path d={plaque(-1)} fill={ink.medicine} fillOpacity="0.22" />
      <path d={plaque(1)} fill={ink.medicine} fillOpacity="0.22" />
      <Quiet d="M0 28H96M0 68H96" strokeOpacity="0.4" />
      <path d={path(WALL.map((x) => [x, round(48 - room(x))]))} {...GREEN} />
      <path d={path(WALL.map((x) => [x, round(48 + room(x))]))} {...GREEN} />
      <Pen x={50} y={48} />
    </svg>
  );
}

function drawArtery(ms: number, svg: SVGSVGElement) {
  const share = ms < 0 ? 0.62 : (ms / (BEAT_MS * 3)) % 1;
  const x = ms < 0 ? 50 : Math.max(0, FLOW.findIndex((time) => time >= share));
  movePen(svg, x, 48);
}

// A splice variant: the messenger joins its three parts, or skips the middle one.
const arc = (from: number, to: number, rise: number): Point[] =>
  bezier([from, 50], [from + 4, 50 - rise], [to - 4, 50 - rise], [to, 50]);
const JOINED = [arc(24, 38, 26), arc(58, 72, 26)];
const SKIPPED = arc(24, 72, -44);

export function Splice({ skip = false }: { skip?: boolean }) {
  const ref = usePulse<SVGSVGElement>(skip ? drawSkipped : drawJoined, -1);
  return (
    <svg ref={ref} {...BOX}>
      <Quiet d="M0 58H96" strokeOpacity="0.3" />
      {[4, 38, 72].map((x, i) => (
        <rect
          key={x}
          x={x}
          y="50"
          width="20"
          height="16"
          rx="2"
          fill={ink.medicine}
          fillOpacity={skip && i === 1 ? 0 : 0.28}
          stroke={ink.medicine}
          strokeOpacity={skip && i === 1 ? 0.35 : 1}
          strokeWidth="1.75"
          vectorEffect="non-scaling-stroke"
        />
      ))}
      {skip ? (
        <path d={path(SKIPPED.map(([x, y]) => [x, y + 16]))} {...GREEN} />
      ) : (
        JOINED.map((points) => <path key={points[0][0]} d={path(points)} {...GREEN} />)
      )}
      <Pen x={skip ? 48 : 24} y={skip ? 99 : 50} />
    </svg>
  );
}

function drawJoined(ms: number, svg: SVGSVGElement) {
  const { beat, share } = phase(Math.max(0, ms), 4, 1.25);
  const u = eject(share);
  const at: Point =
    ms < 0 || beat === 3
      ? [82, 58]
      : beat === 1
        ? [38 + 20 * u, 50]
        : between(JOINED[beat === 0 ? 0 : 1], u);
  movePen(svg, at[0], at[1]);
}

function drawSkipped(ms: number, svg: SVGSVGElement) {
  const { beat, share } = phase(Math.max(0, ms), 4, 1.25);
  if (ms < 0 || beat === 3) return movePen(svg, 82, 58);
  const [x, y] = between(SKIPPED, eject((beat + share) / 3));
  movePen(svg, x, y + 16);
}

