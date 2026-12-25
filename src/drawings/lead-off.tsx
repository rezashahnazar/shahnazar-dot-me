"use client";

import { leadTwo } from "@/content/beat";
import { BEAT_MS } from "@/pulse/clock";
import { Lit, Pen, Quiet, ink, line, movePen, setLine } from "@/pulse/ink";
import { usePulse } from "@/pulse/use-pulse";

/*
 * The missing page. A monitor that loses an electrode does not draw a flat line, it draws a
 * dashed one: nothing is wrong with the heart, only with the connection. The same goes for
 * this address.
 */
const BEAT = 170;
const BASE = 110;
const BEATS = 2;
/** The whole sweep: two beats, then the lead comes off. */
const SWEEP = 6;
const END = BEATS * BEAT;

const point = (ms: number) => {
  const sample = Math.floor(((ms % BEAT_MS) / BEAT_MS) * leadTwo.length);
  return [(ms / BEAT_MS) * BEAT, BASE - leadTwo[sample] * 68] as const;
};
const trace = (until: number) =>
  line(Array.from({ length: Math.floor(until / 4) + 1 }, (_, i) => point(Math.min(i * 4, BEATS * BEAT_MS - 1))));

export function LeadOff() {
  const ref = usePulse<SVGSVGElement>(draw, SWEEP * BEAT_MS - 1);
  const right = SWEEP * BEAT;

  return (
    <svg ref={ref} viewBox="0 0 1020 150" className="w-full overflow-visible rtl:-scale-x-100" aria-hidden="true">
      <Lit colour={ink.medicine} name="trace" d={trace(BEATS * BEAT_MS)} />
      <Quiet d={`M${END} ${BASE}H${right}`} data-line="off" stroke={ink.medicine} strokeOpacity="0.6" strokeWidth="2.5" strokeDasharray="14 12" />
      <Pen x={right} y={BASE} />
    </svg>
  );
}

function draw(ms: number, svg: SVGSVGElement) {
  const at = ms % (SWEEP * BEAT_MS);
  const live = Math.min(at, BEATS * BEAT_MS - 1);
  setLine(svg, "trace", trace(live));
  const x = (at / BEAT_MS) * BEAT;
  setLine(svg, "off", x > END ? `M${END} ${BASE}H${x.toFixed(1)}` : "");
  movePen(svg, x, at < BEATS * BEAT_MS ? point(at)[1] : BASE);
}
