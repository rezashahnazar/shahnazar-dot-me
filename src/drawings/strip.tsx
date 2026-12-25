"use client";

import { leadTwo } from "@/content/beat";
import { BEAT_MS } from "@/pulse/clock";
import { Lit, Pen, Quiet, ink, line, movePen, setLine } from "@/pulse/ink";
import { usePulse } from "@/pulse/use-pulse";

/* A monitor's sweep, edge to edge and in real time: the last pass stays faint until the pen returns. */
const WIDTH = 390;
const BEAT = 112;
const BASE = 74;
const SWEEP_MS = (WIDTH / BEAT) * BEAT_MS;

const point = (ms: number) => {
  const sample = Math.floor(((ms % BEAT_MS) / BEAT_MS) * leadTwo.length);
  return [(ms / BEAT_MS) * BEAT, BASE - leadTwo[sample] * 46] as const;
};
const trace = (from: number, to: number) => {
  const points = [];
  for (let ms = Math.ceil(from / 4) * 4; ms <= to; ms += 4) points.push(point(ms));
  return points.length > 1 ? line(points) : "";
};

export function Strip() {
  const ref = usePulse<SVGSVGElement>(draw, SWEEP_MS - 1);

  return (
    <svg ref={ref} viewBox={`0 0 ${WIDTH} 96`} className="block w-full overflow-visible" aria-hidden="true">
      <Quiet d={trace(0, SWEEP_MS)} data-line="last" stroke={ink.films} strokeOpacity="0.28" strokeWidth="2.5" />
      <Lit colour={ink.films} name="now" d={trace(0, SWEEP_MS)} />
      <Pen x={WIDTH} y={BASE} />
    </svg>
  );
}

function draw(ms: number, svg: SVGSVGElement) {
  const at = ms % SWEEP_MS;
  setLine(svg, "now", trace(0, at));
  setLine(svg, "last", trace(at + 130, SWEEP_MS));
  movePen(svg, ...point(at));
}
