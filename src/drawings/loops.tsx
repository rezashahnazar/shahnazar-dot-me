"use client";

import { pressureVolume } from "@/content/beat";
import { BEAT_MS } from "@/pulse/clock";
import { Dot, Pen, Quiet, ink, line, movePen, setLine } from "@/pulse/ink";
import { usePulse } from "@/pulse/use-pulse";

/*
 * The course drawn as the films draw a heartbeat: a pressure-volume loop. The pen goes
 * round with a real beat's timing, slow while it fills and fast while it ejects. The
 * first time round it draws a small, dashed loop: the first report. The second time it
 * goes wider: the report that learned from the first.
 */

/** The films' pressure ramp: violet at rest, gold at full pressure. */
const RAMP: [number, string][] = [
  [0, "#6444c0"],
  [0.2, "#7a4ad0"],
  [0.32, "#9248c4"],
  [0.48, "#cc4696"],
  [0.64, "#ec5a54"],
  [0.8, "#f89638"],
  [0.92, "#fccc5c"],
  [1, "#ffecaa"],
];
const BOX = { left: 150, right: 450, top: 70, bottom: 410 };
type Point = readonly [number, number];

/** Averages each point with its neighbours, so the sampled loop draws as one stroke. */
const soften = (loop: Point[]): Point[] =>
  loop.map(([px, py], i) => {
    const [ax, ay] = loop[(i + loop.length - 1) % loop.length];
    const [bx, by] = loop[(i + 1) % loop.length];
    return [(ax + 2 * px + bx) / 4, (ay + 2 * py + by) / 4];
  });

const wide = soften(
  soften(
    soften(
      pressureVolume.map(
        ([volume, pressure]) =>
          [
            BOX.left + ((volume - 48.6) / (117.9 - 48.6)) * (BOX.right - BOX.left),
            BOX.bottom - (pressure / 127.3) * (BOX.bottom - BOX.top),
          ] as const,
      ),
    ),
  ),
);
const SMALL = 0.62;
const small = wide.map(
  ([x, y]) => [BOX.left + 40 + (x - BOX.left) * SMALL, BOX.bottom - 26 - (BOX.bottom - y) * SMALL] as const,
);
const whole = (loop: Point[]) => `${line(loop)}Z`;

/** The moment of the beat nearest to a place on the loop. */
const nearest = (x: number, y: number) =>
  wide.reduce((best, [px, py], i) => {
    const [bx, by] = wide[best];
    return Math.hypot(px - x, py - y) < Math.hypot(bx - x, by - y) ? i : best;
  }, 0);

const STAGES = [
  { name: "Search", at: nearest(210, 405), shift: [0, 38], anchor: "middle" },
  { name: "Sources", at: nearest(388, 400), shift: [0, 42], anchor: "middle" },
  { name: "Reasoning", at: nearest(450, 292), shift: [20, 6], anchor: "start" },
  { name: "Synthesis", at: nearest(392, 130), shift: [18, -10], anchor: "start" },
  { name: "Report", at: nearest(214, 70), shift: [0, -24], anchor: "middle" },
  { name: "Improve", at: nearest(150, 240), shift: [-20, 6], anchor: "end" },
] as const;
/** The work starts with a search, so the pen does too. */
const START = STAGES[0].at;
const COUNT = wide.length;
const step = (i: number) => (START + i) % COUNT;

const SLOW = 6;
const HOLD = 0.45;
const CYCLE = 2 + HOLD;

function Ramp({ id }: { id: string }) {
  return (
    <linearGradient id={id} gradientUnits="userSpaceOnUse" x1="0" x2="0" y1={BOX.bottom} y2={BOX.top}>
      {RAMP.map(([offset, color]) => (
        <stop key={offset} offset={offset} stopColor={color} />
      ))}
    </linearGradient>
  );
}

const ramped = (id: string, name: string, d: string) => (
  <g fill="none" stroke={`url(#${id})`} strokeLinejoin="round" strokeLinecap="round">
    <path data-line={name} d={d} strokeWidth="16" strokeOpacity="0.16" vectorEffect="non-scaling-stroke" />
    <path data-line={name} d={d} strokeWidth="4" vectorEffect="non-scaling-stroke" />
  </g>
);

export function CourseLoop({ label }: { label: string }) {
  const ref = usePulse<SVGSVGElement>(drawCourse, -1);

  return (
    <svg ref={ref} viewBox="20 16 560 452" direction="ltr" role="img" aria-label={label} className="w-full overflow-visible">
      <Ramp id="ramp" />
      <Quiet d={whole(wide)} strokeOpacity="0.12" />
      <Quiet data-line="first" d={whole(small)} strokeOpacity="0.5" strokeDasharray="4 7" strokeWidth="2" />
      {ramped("ramp", "second", whole(wide))}
      <g className="text-[22px] lg:text-[17px]" fontWeight="800" fill={ink.paper}>
        {STAGES.map((stage) => {
          const [x, y] = wide[stage.at];
          return (
            <g key={stage.name} data-stage={(stage.at - START + COUNT) % COUNT}>
              <Dot x={x} y={y} size={14} stroke={ink.paper} />
              <Dot x={x} y={y} size={9} stroke="#0d0a10" />
              <text x={x + stage.shift[0]} y={y + stage.shift[1]} textAnchor={stage.anchor}>
                {stage.name}
              </text>
            </g>
          );
        })}
      </g>
      <g textAnchor="middle" className="text-[21px] lg:text-[17px]">
        <text x="284" y="338" fill="var(--quiet)" data-report="first">
          First report
        </text>
        <text x="288" y="142" fontWeight="800" fill={ink.films} data-report="second">
          Second report
        </text>
      </g>
      <Pen x={wide[START][0]} y={wide[START][1]} />
    </svg>
  );
}

function drawCourse(ms: number, svg: SVGSVGElement) {
  const still = ms < 0;
  const at = still ? CYCLE : (ms / (BEAT_MS * SLOW)) % CYCLE;
  const round = Math.min(1, Math.floor(at));
  const i = Math.min(COUNT - 1, Math.floor((at - round) * COUNT));
  const loop = round === 0 ? small : wide;
  const drawn = Array.from({ length: i + 1 }, (_, k) => loop[step(k)]);
  const closed = i === COUNT - 1 ? "Z" : "";

  setLine(svg, "first", round === 0 ? line(drawn) + closed : whole(small));
  setLine(svg, "second", round === 0 ? "" : line(drawn) + closed);
  const [x, y] = loop[step(i)];
  movePen(svg, x, y);

  // A stage is bright once the pen has passed it in this round.
  svg.querySelectorAll<SVGGElement>("[data-stage]").forEach((stage) => {
    stage.style.opacity = still || i >= Number(stage.dataset.stage) ? "1" : "0.4";
  });
  svg.querySelectorAll<SVGElement>("[data-report]").forEach((text) => {
    const second = text.dataset.report === "second";
    const done = second ? round === 1 && i > COUNT * 0.6 : round === 1 || i > COUNT * 0.6;
    text.style.opacity = still || done ? "1" : "0";
  });
}

/** The same two loops, small, beside the dates: one agent alone, then a team that improves. */
export function SessionLoop({ session }: { session: 1 | 2 }) {
  const ref = usePulse<SVGSVGElement>(session === 1 ? drawFirst : drawSecond, -1);
  const id = `ramp-${session}`;

  return (
    <svg ref={ref} viewBox="134 54 332 372" className="size-full overflow-visible" aria-hidden="true">
      <Ramp id={id} />
      <Quiet d={whole(small)} strokeOpacity={session === 1 ? 0.7 : 0.35} strokeDasharray="3 5" />
      {session === 2 && ramped(id, "team", whole(wide))}
      <Pen x={small[START][0]} y={small[START][1]} />
    </svg>
  );
}

const moment = (ms: number) => step(ms < 0 ? 0 : Math.floor(((ms / (BEAT_MS * SLOW)) % 1) * COUNT));

function drawFirst(ms: number, svg: SVGSVGElement) {
  const [x, y] = small[moment(ms)];
  movePen(svg, x, y);
}

function drawSecond(ms: number, svg: SVGSVGElement) {
  const [x, y] = wide[moment(ms)];
  movePen(svg, x, y);
}
