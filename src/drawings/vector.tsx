"use client";

import { leadOne, leadTwo } from "@/content/beat";
import { BEAT_MS } from "@/pulse/clock";
import { Dot, Lit, Pen, Quiet, ink, line, movePen, setLine } from "@/pulse/ink";
import { round } from "@/pulse/motion";
import { usePulse } from "@/pulse/use-pulse";

/*
 * ECG teaching: one arrow, and the shadow it casts on lead II. The arrow is the heart's
 * vector in the frontal plane, worked out from leads I and II of the films' own beat by
 * Einthoven's triangle. Its shadow on lead II is, at every moment, the trace below it.
 */
const SLOW = 5;
const [CX, CY, R] = [200, 108, 98];
const SCALE = 78;
const COS = 0.5;
const SIN = Math.sqrt(3) / 2;

/** A lead between two of its samples, on a smooth curve through its neighbours. */
function at(lead: readonly number[], i: number) {
  const k = Math.floor(i);
  const t = i - k;
  const [a, b, c, d] = [-1, 0, 1, 2].map((step) => lead[Math.min(lead.length - 1, Math.max(0, k + step))]);
  return b + 0.5 * t * (c - a + t * (2 * a - 5 * b + 4 * c - d + t * (3 * (b - c) + d - a)));
}
const tip = (i: number) => {
  const x = at(leadOne, i);
  return [CX + x * SCALE, CY + ((at(leadTwo, i) - x * COS) / SIN) * SCALE] as const;
};
const shadow = (i: number) => {
  const two = at(leadTwo, i) * SCALE;
  return [CX + two * COS, CY + two * SIN] as const;
};

const AXES = [
  ["I", 0],
  ["II", 60],
  ["aVF", 90],
  ["III", 120],
  ["aVR", 210],
  ["aVL", 330],
] as const;
const end = (degrees: number, radius: number) => {
  const angle = (degrees * Math.PI) / 180;
  return [round(CX + radius * Math.cos(angle)), round(CY + radius * Math.sin(angle))] as const;
};

const BASE = 288;
const strip = (i: number) => [20 + (i / 199) * 360, BASE - at(leadTwo, i) * 34] as const;
const STRIP = line(leadTwo.map((_, i) => strip(i)));
const LOOP = line(Array.from({ length: 796 }, (_, k) => tip(k / 4)));
/** At rest: the peak of the R wave, the longest arrow of the beat. */
const REST = 70 * 4 * SLOW;

export function Vector() {
  const ref = usePulse<SVGSVGElement>(draw, REST);

  return (
    <svg ref={ref} viewBox="0 0 400 300" className="size-full overflow-visible" aria-hidden="true">
      {AXES.map(([name, degrees]) => {
        const [ax, ay] = end(degrees, R);
        const [bx, by] = end(degrees + 180, R);
        const [tx, ty] = end(degrees, R + 15);
        const main = name === "II";
        return (
          <g key={name}>
            <Quiet d={`M${bx} ${by}L${ax} ${ay}`} strokeOpacity={main ? 0.6 : 0.14} />
            <text
              x={tx}
              y={ty + 4}
              textAnchor="middle"
              fontSize="13"
              fontWeight={main ? 800 : 400}
              fill={main ? ink.paper : "var(--quiet)"}
            >
              {name}
            </text>
          </g>
        );
      })}
      <Quiet d={LOOP} stroke={ink.teaching} strokeOpacity="0.35" />
      <Quiet d="" data-line="drop" strokeDasharray="3 5" strokeOpacity="0.5" />
      <Lit colour={ink.teaching} name="shadow" width={4} />
      <Lit colour={ink.paper} name="arrow" />
      <Dot x={CX} y={CY} size={7} stroke={ink.paper} />
      <Quiet d={STRIP} strokeOpacity="0.16" />
      <Lit colour={ink.teaching} name="strip" d={STRIP} />
      <Pen x={strip(70)[0]} y={strip(70)[1]} />
    </svg>
  );
}

function draw(ms: number, svg: SVGSVGElement) {
  const i = Math.min(199, ((ms / SLOW) % BEAT_MS) / 4);
  const [x, y] = tip(i);
  const [sx, sy] = shadow(i);
  const length = Math.hypot(x - CX, y - CY);

  let arrow = "";
  if (length > 3) {
    arrow = `M${CX} ${CY}L${x.toFixed(1)} ${y.toFixed(1)}`;
    if (length > 14) {
      const [ux, uy] = [(x - CX) / length, (y - CY) / length];
      const head = (side: number) =>
        `L${(x - ux * 10 + side * uy * 6).toFixed(1)} ${(y - uy * 10 - side * ux * 6).toFixed(1)}`;
      arrow += `${head(1)}M${x.toFixed(1)} ${y.toFixed(1)}${head(-1)}`;
    }
  }
  setLine(svg, "arrow", arrow);
  setLine(svg, "shadow", line([[CX, CY], [sx, sy]]));
  setLine(svg, "drop", length > 6 ? line([[x, y], [sx, sy]]) : "");
  setLine(svg, "strip", line([...Array.from({ length: Math.ceil(i) }, (_, k) => strip(k)), strip(i)]));
  movePen(svg, strip(i)[0], strip(i)[1]);
}
