"use client";

import stills from "@/assets/clips/stills.webp";
import { Pen, Quiet, ink, movePen } from "@/pulse/ink";
import { fill, mix, phase, round } from "@/pulse/motion";
import { usePulse } from "@/pulse/use-pulse";

/*
 * Medical films: six frames from his own films pass the gate of a projector. The frame in
 * the gate is large and lit; the strip moves on every second beat, pulled like film.
 */
const COUNT = 6;
const [W, H] = [92, 164];
const GAP = 14;
const SMALL = 0.72;
const Y = 134;

export function Filmstrip() {
  const ref = usePulse<SVGSVGElement>(draw, 0);

  return (
    <svg ref={ref} viewBox="0 0 400 300" className="size-full" aria-hidden="true">
      {Array.from({ length: COUNT }, (_, i) => (
        <g key={i} data-frame={i} transform={at(i)} opacity={i === 0 ? 1 : 0.4}>
          <svg x={-W / 2} y={-H / 2} width={W} height={H} viewBox={`${i * 216} 0 216 384`}>
            <image href={stills.src} width={216 * COUNT} height="384" />
          </svg>
        </g>
      ))}
      <Quiet d="M40 262H360" strokeOpacity="0.2" />
      <path
        data-played=""
        d="M40 262H40"
        stroke={ink.films}
        strokeWidth="2.5"
        strokeLinecap="round"
        vectorEffect="non-scaling-stroke"
      />
      <Pen x={40} y={262} />
    </svg>
  );
}

/** Where a frame stands: `offset` frames away from the gate, 0 being in it. */
function stand(offset: number) {
  const near = Math.max(0, 1 - Math.abs(offset));
  const size = mix(SMALL, 1.16, near);
  const far = Math.sign(offset) * Math.min(1, Math.abs(offset)) * (W * (SMALL + 1.16)) * 0.5;
  const rest = Math.sign(offset) * Math.max(0, Math.abs(offset) - 1) * W * SMALL;
  return { x: 200 + far + rest + offset * GAP, size, near };
}

const wrap = (offset: number) => ((((offset + COUNT / 2) % COUNT) + COUNT) % COUNT) - COUNT / 2;

function at(i: number, moved = 0) {
  const { x, size } = stand(wrap(i - moved));
  return `translate(${round(x)} ${Y}) scale(${size.toFixed(3)})`;
}

function draw(ms: number, svg: SVGSVGElement) {
  const { beat, share } = phase(ms, COUNT * 2);
  const moved = Math.floor(beat / 2) + (beat % 2 ? fill(share) : 0);

  svg.querySelectorAll<SVGGElement>("[data-frame]").forEach((frame) => {
    const i = Number(frame.dataset.frame);
    frame.setAttribute("transform", at(i, moved));
    frame.setAttribute("opacity", mix(0.32, 1, stand(wrap(i - moved)).near).toFixed(3));
  });
  const x = 40 + ((beat + share) / (COUNT * 2)) * 320;
  svg.querySelector("[data-played]")!.setAttribute("d", `M40 262H${round(x)}`);
  movePen(svg, x, 262);
}
