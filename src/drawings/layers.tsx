"use client";

import { Dot, Lit, Pen, Quiet, ink, line, movePen, setLine } from "@/pulse/ink";
import { fill, mix, phase, round } from "@/pulse/motion";
import { usePulse } from "@/pulse/use-pulse";

/*
 * AI and software products: one request goes down through a product. It enters at the
 * screen, crosses the agent, stops at a gate where a person approves, reaches the data,
 * and comes back up as an answer.
 */
const LAYERS = ["Product", "Agent", "Data"];
const TOP = 62;
const GAP = 84;

/** From a place on a layer (0 to 1 each way) to the drawing. */
const place = (u: number, v: number, layer: number) =>
  [round(176 + (u - v) * 132), round(TOP + layer * GAP + (u + v - 1) * 40)] as const;

const plane = (layer: number) =>
  `${line([place(0, 0, layer), place(1, 0, layer), place(1, 1, layer), place(0, 1, layer)])}Z`;
const grid = (layer: number) =>
  [0.2, 0.4, 0.6, 0.8]
    .flatMap((u) => [0.2, 0.4, 0.6, 0.8].map((v) => place(u, v, layer)))
    .map(([x, y]) => `M${x} ${y}h0`)
    .join("");

/** One leg a beat. */
const ROUTE = [
  place(0.2, 0.4, 0),
  place(0.6, 0.4, 0),
  place(0.6, 0.4, 1),
  place(0.6, 0.8, 1),
  place(0.6, 0.8, 1), // The gate holds it for one beat.
  place(0.6, 0.8, 2),
  place(0.8, 0.6, 2),
  place(0.8, 0.6, 1),
  place(0.8, 0.6, 0),
];
const LAYER_OF = [0, 0, 1, 1, 1, 2, 2, 1, 0];
const GATE = ROUTE[3];
const BEATS = ROUTE.length + 1;

export function Layers() {
  const ref = usePulse<SVGSVGElement>(draw, -1);

  return (
    <svg ref={ref} viewBox="0 0 400 300" className="size-full overflow-visible" aria-hidden="true">
      {LAYERS.map((name, layer) => (
        <g key={name} data-layer={layer}>
          <path d={plane(layer)} fill={ink.software} fillOpacity="0.07" />
          <Quiet d={plane(layer)} stroke={ink.software} strokeOpacity="0.5" />
          <Quiet d={grid(layer)} strokeWidth="2.5" strokeOpacity="0.35" />
          <text x="330" y={TOP + layer * GAP + 5} fontSize="15" fontWeight="800" fill={ink.paper}>
            {name}
          </text>
        </g>
      ))}
      <Lit colour={ink.software} name="route" d={line(ROUTE)} />
      <g data-gate="">
        <Dot x={GATE[0]} y={GATE[1]} size={26} stroke={ink.films} strokeOpacity="0.28" />
        <Dot x={GATE[0]} y={GATE[1]} size={10} stroke={ink.films} />
      </g>
      <Pen x={ROUTE[8][0]} y={ROUTE[8][1]} />
    </svg>
  );
}

function draw(ms: number, svg: SVGSVGElement) {
  const still = ms < 0;
  const { beat, share } = still ? { beat: BEATS - 1, share: 1 } : phase(ms, BEATS);
  const leg = Math.min(beat, ROUTE.length - 2);
  const done = beat > ROUTE.length - 2 ? 1 : fill(share / 0.8);
  const [from, to] = [ROUTE[leg], ROUTE[leg + 1]];
  const at = [mix(from[0], to[0], done), mix(from[1], to[1], done)] as const;

  setLine(svg, "route", line([...ROUTE.slice(0, leg + 1), at]));
  movePen(svg, at[0], at[1]);
  svg.querySelector<SVGElement>("[data-gate]")!.style.opacity = leg === 3 || (leg === 2 && done > 0.98) ? "1" : "0.35";

  const active = LAYER_OF[done > 0.5 ? leg + 1 : leg];
  svg.querySelectorAll<SVGGElement>("[data-layer]").forEach((layer) => {
    layer.style.opacity = still || Number(layer.dataset.layer) === active ? "1" : "0.45";
  });
}
