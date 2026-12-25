"use client";

import { Lit, Pen, Quiet, ink, line, movePen, setLine } from "@/pulse/ink";
import { fill, phase } from "@/pulse/motion";
import { usePulse } from "@/pulse/use-pulse";

/*
 * What a visit for your work does: the same problem, seen from another side. One curve in space.
 * From where a person stands it is a tangle. Turned a quarter, it is a line with a rhythm.
 * Nothing about the curve changes, only the side it is looked at from.
 */
const POINTS = 200;
const [CX, CY] = [200, 150];
const BEATS = 8;

const CURVE = Array.from({ length: POINTS }, (_, i) => {
  const t = i / (POINTS - 1);
  const swell = 0.3 + 0.7 * Math.sin(Math.PI * t);
  const wander =
    0.62 * Math.sin(2 * Math.PI * 1.7 * t + 1) + 0.46 * Math.sin(2 * Math.PI * 3.1 * t + 4) + 0.3 * Math.sin(2 * Math.PI * 5.3 * t + 2);
  return {
    clear: (t - 0.5) * 340,
    tangled: wander * 118,
    y: CY - 78 * swell * Math.sin(2 * Math.PI * 4 * t),
  };
});

/** The curve from an angle: 0 shows the line, a quarter turn either way shows the tangle. */
const seen = (angle: number) =>
  CURVE.map(({ clear, tangled, y }) => [CX + clear * Math.cos(angle) + tangled * Math.sin(angle), y] as const);

const CLEAR = line(seen(0));

export function Turn() {
  const ref = usePulse<SVGSVGElement>(draw, -1);
  const [x, y] = seen(0)[POINTS - 1];

  return (
    <svg ref={ref} viewBox="0 0 400 300" className="size-full overflow-visible" aria-hidden="true">
      <Quiet d={CLEAR} data-line="curve" strokeOpacity="0.32" strokeLinejoin="round" />
      <g data-lit="">
        <Lit d={CLEAR} colour={ink.software} name="curve" width={3} />
      </g>
      <Pen x={x} y={y} />
    </svg>
  );
}

function draw(ms: number, svg: SVGSVGElement) {
  const { at } = phase(ms, BEATS);
  // Every second time it is turned the other way, so the movement never has to jump back.
  const way = Math.floor(ms / (BEATS * 800)) % 2 ? -1 : 1;
  const quarter = Math.PI / 2;
  const angle = ms < 0 ? 0 : at < 1 ? quarter : at < 4 ? quarter * (1 - fill((at - 1) / 3)) : at < 7 ? 0 : -quarter * fill(at - 7);
  const points = seen(angle * way);
  setLine(svg, "curve", line(points));
  svg.querySelector("[data-lit]")?.setAttribute("opacity", Math.cos(angle).toFixed(2));
  movePen(svg, ...points[POINTS - 1]);
}
