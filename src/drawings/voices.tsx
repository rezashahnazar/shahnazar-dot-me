"use client";

import { Pen, Quiet, ink, movePen } from "@/pulse/ink";
import { pick, round } from "@/pulse/motion";
import { usePulse } from "@/pulse/use-pulse";

/*
 * A conversation: two voices on one line. The host speaks below it, he speaks above it,
 * and the pen stands still while the talk moves past.
 */
const STEP = 9;
const BARS = 46;
const SPEED = 0.028;

/** One exchange: a short question, a breath, a long answer. */
const TURN = 38;
const QUESTION = 9;

/** Loudness of a bar: who is talking, words inside the turn, and the breath around it. */
function voice(i: number) {
  const at = ((i % TURN) + TURN) % TURN;
  const his = at >= QUESTION;
  const [from, length] = his ? [QUESTION, TURN - QUESTION] : [0, QUESTION];
  const inTurn = (at - from + 0.5) / length;
  const breath = Math.min(1, inTurn * length * 0.45, (1 - inTurn) * length * 0.35);
  const words = 0.35 + 0.65 * Math.abs(Math.sin(i * 0.9 + from));
  const size = breath * words * (0.45 + 0.55 * pick(i + 40));
  return { his, size: Math.max(0.04, his ? size : size * 0.72) };
}

interface Props {
  /** Room above and below the line. */
  height?: number;
  offset?: number;
  colour?: string;
}

export function Voices({ height = 300, offset = 0, colour = ink.teaching }: Props) {
  const ref = usePulse<SVGSVGElement>(draw, 0);
  const middle = height * 0.6;

  return (
    <svg
      ref={ref}
      viewBox={`0 0 400 ${height}`}
      className="size-full"
      aria-hidden="true"
      data-height={height}
      data-offset={offset}
      data-colour={colour}
    >
      <g data-bars="">
        {Array.from({ length: BARS }, (_, i) => (
          <path
            key={i}
            d={bar(i + offset, i * STEP, middle, height)}
            stroke={voice(i + offset).his ? colour : ink.paper}
            strokeOpacity={voice(i + offset).his ? 1 : 0.38}
            strokeWidth="3"
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
          />
        ))}
      </g>
      <Quiet d={`M0 ${middle}H400`} strokeOpacity="0.12" />
      <Pen x={262} y={middle} />
    </svg>
  );
}

function bar(i: number, x: number, middle: number, height: number) {
  const { his, size } = voice(i);
  const reach = size * height * (his ? 0.52 : 0.4);
  return his
    ? `M${round(x)} ${round(middle - 6)}v${round(-reach)}`
    : `M${round(x)} ${round(middle + 6)}v${round(reach)}`;
}

function draw(ms: number, svg: SVGSVGElement) {
  const height = Number(svg.dataset.height);
  const offset = Number(svg.dataset.offset);
  const middle = height * 0.6;
  const travelled = ms * SPEED;
  const start = Math.floor(travelled / STEP);
  const slide = travelled % STEP;

  svg.querySelectorAll("[data-bars] path").forEach((path, k) => {
    const i = k + start + offset;
    const x = k * STEP - slide;
    const { his } = voice(i);
    path.setAttribute("d", bar(i, x, middle, height));
    path.setAttribute("stroke", his ? svg.dataset.colour! : ink.paper);
    // What has been said is bright. What comes next is still quiet.
    path.setAttribute("stroke-opacity", x < 262 ? (his ? "1" : "0.42") : "0.16");
  });
  movePen(svg, 262, middle);
}
