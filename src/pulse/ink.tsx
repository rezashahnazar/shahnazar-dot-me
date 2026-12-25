import type { SVGProps } from "react";

/** One colour, one meaning, on every page. The ground gives each its light or its dark tone. */
export const ink = {
  medicine: "var(--medicine)",
  software: "var(--software)",
  teaching: "var(--teaching)",
  films: "var(--films)",
  music: "var(--music)",
  /** Words and quiet lines. */
  paper: "var(--ink)",
} as const;

export type Subject = keyof typeof ink;

type PathProps = SVGProps<SVGPathElement>;

/** Context: always there, never first. */
export const Quiet = (props: PathProps) => (
  <path
    fill="none"
    stroke={ink.paper}
    strokeOpacity="0.2"
    strokeWidth="1.5"
    strokeLinecap="round"
    vectorEffect="non-scaling-stroke"
    {...props}
  />
);

/** The one line a drawing is about. Its light is a second, wide stroke of the same path. */
export function Lit({ d, colour, name, width = 2.5 }: { d?: string; colour: string; name?: string; width?: number }) {
  const shared = {
    d,
    fill: "none",
    stroke: colour,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    vectorEffect: "non-scaling-stroke",
  } as const;
  return (
    <>
      <path {...shared} strokeWidth={width * 4} strokeOpacity="0.14" data-line={name} />
      <path {...shared} strokeWidth={width} data-line={name} />
    </>
  );
}

/** A dot of constant size at any scale: a line with no length and round ends. */
export const Dot = ({ x = 0, y = 0, size = 8, ...props }: PathProps & { x?: number; y?: number; size?: number }) => (
  <path
    d={`M${x} ${y}h0`}
    fill="none"
    strokeWidth={size}
    strokeLinecap="round"
    vectorEffect="non-scaling-stroke"
    {...props}
  />
);

/** The pen that writes everything on this site: white on night, black on paper. */
export const Pen = ({ x = 0, y = 0 }: { x?: number; y?: number }) => (
  <g data-pen="" transform={`translate(${x} ${y})`}>
    <Dot size={22} stroke="var(--pen)" strokeOpacity="0.14" />
    <Dot size={8} stroke="var(--pen)" />
  </g>
);

export const movePen = (svg: Element, x: number, y: number) =>
  svg.querySelector("[data-pen]")?.setAttribute("transform", `translate(${x.toFixed(2)} ${y.toFixed(2)})`);

export const setLine = (svg: Element, name: string, d: string) =>
  svg.querySelectorAll(`[data-line="${name}"]`).forEach((path) => path.setAttribute("d", d));

export const line = (points: readonly (readonly [number, number])[]) =>
  points.map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`).join("");

/** Drops every point that lies within a hair of the straight line between its neighbours. */
function thin(points: readonly (readonly [number, number])[], hair = 0.12): (readonly [number, number])[] {
  if (points.length < 3) return [...points];
  const [first, last] = [points[0], points[points.length - 1]];
  const [dx, dy] = [last[0] - first[0], last[1] - first[1]];
  const length = Math.hypot(dx, dy) || 1;
  let [far, at] = [0, 0];
  for (let i = 1; i < points.length - 1; i++) {
    const off = Math.abs(dy * (points[i][0] - first[0]) - dx * (points[i][1] - first[1])) / length;
    if (off > far) [far, at] = [off, i];
  }
  if (far <= hair) return [first, last];
  return [...thin(points.slice(0, at + 1), hair).slice(0, -1), ...thin(points.slice(at), hair)];
}

/** A line that never changes, in as few points as the eye needs. It travels with the page. */
export const still = (points: readonly (readonly [number, number])[]) => line(thin(points));
