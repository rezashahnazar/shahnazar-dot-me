"use client";

import { leadTwo } from "@/content/beat";
import { Dot, Lit, Pen, Quiet, ink, line, movePen, setLine } from "@/pulse/ink";
import { BEAT_MS } from "@/pulse/clock";
import { usePulse } from "@/pulse/use-pulse";

/*
 * AI in medicine: a model reads a lead II strip beat by beat. It marks the ordinary beats
 * itself. The early, wide one it leaves to the physician, with the films' two dots.
 *
 * True proportions, 1 mV as tall as 400 ms is long. The early beat comes 500 ms after the
 * last R wave, has no P wave, is 150 ms wide with an opposite T, and is followed by a full
 * compensatory pause: the next sinus beat lands exactly two cycles after the last one.
 */
const WINDOW = 3200;
const PX = 400 / WINDOW;
const MV = 400 * PX;
const BASE = 196;
const SINUS = [0, 800, 2400];
const EARLY = 1542;

function ectopic(ms: number) {
  if (ms <= 0) return 0;
  const qrs =
    ms < 65 ? 1.5 * Math.pow(ms / 65, 1.5) : ms < 150 ? 1.5 * Math.pow(1 - (ms - 65) / 85, 1.3) : 0;
  const side = ms < 372 ? 86 : 60;
  return qrs - 0.4 * Math.exp(-0.5 * Math.pow((ms - 372) / side, 2));
}

function strip(ms: number) {
  let mv = ms > EARLY && ms < 2380 ? ectopic(ms - EARLY) : 0;
  for (const start of SINUS) {
    const at = ms - start;
    if (at >= 0 && at < BEAT_MS) mv += leadTwo[Math.floor(at / 4)];
  }
  return mv;
}

const point = (ms: number) => [ms * PX, BASE - strip(ms) * MV] as const;
const trace = (from: number, to: number) => {
  const points = [];
  for (let ms = from; ms < to; ms += 8) points.push(point(ms));
  points.push(point(to));
  return line(points);
};

/** What the model has read, and when: from onset to the end of the T wave. */
const READS = [
  [130, 640],
  [930, 1440],
  [2530, 3040],
] as const;
const ALL = trace(0, WINDOW);
const HOLD = 1600;

export function Reader() {
  const ref = usePulse<SVGSVGElement>(draw, -1);

  return (
    <svg ref={ref} viewBox="0 0 400 300" className="size-full overflow-visible" aria-hidden="true">
      <Quiet d={ALL} strokeOpacity="0.16" />
      <Lit colour={ink.medicine} name="read" d={ALL} />
      <Lit colour={ink.films} name="early" d={trace(EARLY, 2120)} />
      {READS.map(([from, to]) => (
        <g key={from} data-read={to}>
          <Quiet d={`M${from * PX} 232v6H${to * PX}v-6`} strokeOpacity="0.55" />
          <Dot x={((from + to) / 2) * PX} y={238} size={7} stroke={ink.medicine} />
        </g>
      ))}
      <g transform={`translate(${(EARLY + 65) * PX} 92)`}>
        <Dot x={-9} y={5} size={9} stroke={ink.paper} data-stamp="1" />
        <Dot x={9} y={-4} size={12} stroke={ink.paper} data-stamp="2" />
        <Dot x={27} y={5} size={9} stroke={ink.films} data-stamp="3" />
      </g>
      <Pen x={400} y={BASE} />
    </svg>
  );
}

function draw(time: number, svg: SVGSVGElement) {
  const at = time < 0 ? WINDOW + HOLD : time % (WINDOW + HOLD);
  const ms = Math.min(WINDOW, at);
  const over = at - WINDOW;

  setLine(svg, "read", ms <= EARLY ? trace(0, ms) : `${trace(0, EARLY)}${ms > 2120 ? trace(2120, ms) : ""}`);
  setLine(svg, "early", ms > EARLY ? trace(EARLY, Math.min(ms, 2120)) : "");
  const [x, y] = point(ms);
  movePen(svg, x, y);

  svg.querySelectorAll<SVGGElement>("[data-read]").forEach((mark) => {
    mark.style.opacity = ms >= Number(mark.dataset.read) ? "1" : "0";
  });
  // Two dots ask. The third, level again, is the physician's answer.
  const asked = [EARLY + 300, EARLY + 420, Infinity];
  svg.querySelectorAll<SVGPathElement>("[data-stamp]").forEach((dot, i) => {
    dot.style.opacity = ms >= asked[i] || (i === 2 && over > 400) ? "1" : "0";
  });
}
