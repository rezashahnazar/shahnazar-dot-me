"use client";

import { Dot, Lit, Pen, Quiet, ink, line, movePen, setLine } from "@/pulse/ink";
import { eject, phase, round } from "@/pulse/motion";
import { usePulse } from "@/pulse/use-pulse";

/*
 * Workshops: one person teaches a table of ten. On every beat one of them gets it, and
 * from then on works with an agent of their own, the small dot that keeps circling them.
 */
const PEOPLE = 10;
const BEATS = PEOPLE + 4;
const [CX, CY] = [200, 150];
const seat = (i: number) => {
  const angle = (i / PEOPLE) * 2 * Math.PI - Math.PI / 2;
  return [round(CX + 138 * Math.cos(angle)), round(CY + 104 * Math.sin(angle))] as const;
};
const SEATS = Array.from({ length: PEOPLE }, (_, i) => seat(i));
/** The order skips around the table, so the eye never just follows a clock hand. */
const ORDER = [0, 3, 6, 9, 2, 5, 8, 1, 4, 7];

export function Workshop() {
  const ref = usePulse<SVGSVGElement>(draw, -1);

  return (
    <svg ref={ref} viewBox="0 0 400 300" className="size-full overflow-visible" aria-hidden="true">
      <ellipse
        cx={CX}
        cy={CY}
        rx="138"
        ry="104"
        fill="none"
        stroke={ink.paper}
        strokeOpacity="0.16"
        strokeWidth="1.5"
        vectorEffect="non-scaling-stroke"
      />
      <Lit colour={ink.teaching} name="hand" d="" />
      {SEATS.map(([x, y], i) => (
        <g key={i} data-seat={i}>
          <Quiet d={`M${x - 15} ${y}a15 15 0 1 0 30 0a15 15 0 1 0 -30 0`} data-orbit="" stroke={ink.teaching} strokeOpacity="0.45" />
          <Dot x={x} y={y} size={13} stroke="var(--night)" />
          <Dot x={x} y={y} size={11} stroke={ink.teaching} data-person="" />
          <Dot x={x + 15} y={y} size={5} stroke={ink.paper} data-agent="" />
        </g>
      ))}
      <Dot x={CX} y={CY} size={16} stroke={ink.teaching} />
      <Pen x={CX} y={CY} />
    </svg>
  );
}

function draw(ms: number, svg: SVGSVGElement) {
  const still = ms < 0;
  const { beat, share } = still ? { beat: PEOPLE, share: 0 } : phase(ms, BEATS);
  const reach = eject(share / 0.55);

  if (beat < PEOPLE) {
    const [x, y] = SEATS[ORDER[beat]];
    const at = [CX + (x - CX) * reach, CY + (y - CY) * reach] as const;
    setLine(svg, "hand", line([[CX, CY], at]));
    movePen(svg, at[0], at[1]);
  } else {
    setLine(svg, "hand", "");
    movePen(svg, CX, CY);
  }

  svg.querySelectorAll<SVGGElement>("[data-seat]").forEach((group) => {
    const i = Number(group.dataset.seat);
    const turn = ORDER.indexOf(i);
    const knows = turn < beat || (turn === beat && reach > 0.98);
    const [x, y] = SEATS[i];
    group.querySelector<SVGElement>("[data-person]")!.style.stroke = knows ? ink.teaching : "var(--rest)";
    group.querySelector<SVGElement>("[data-orbit]")!.style.opacity = knows ? "1" : "0";
    const agent = group.querySelector<SVGElement>("[data-agent]")!;
    agent.style.opacity = knows ? "1" : "0";
    const angle = (still ? 0 : ms / 1600) * 2 * Math.PI + i;
    agent.setAttribute("d", `M${round(x + 15 * Math.cos(angle))} ${round(y + 15 * Math.sin(angle))}h0`);
  });
}
