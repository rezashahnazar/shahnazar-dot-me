import { pressureVolume } from "@/content/beat";

/** The films' pressure ramp: violet at rest, gold at full pressure. */
const RAMP: [number, string][] = [
  [0, "#6444c0"],
  [0.2, "#7a4ad0"],
  [0.32, "#9248c4"],
  [0.48, "#cc4696"],
  [0.64, "#ec5a54"],
  [0.8, "#f89638"],
  [0.92, "#fccc5c"],
  [1, "#ffecaa"],
];

const BOX = { left: 150, right: 450, top: 70, bottom: 410 };
const x = (volume: number) => BOX.left + ((volume - 48.6) / (117.9 - 48.6)) * (BOX.right - BOX.left);
const y = (pressure: number) => BOX.bottom - (pressure / 127.3) * (BOX.bottom - BOX.top);

type Point = readonly [number, number];

/** Averages each point with its neighbours, so the sampled loop draws as one stroke. */
const soften = (loop: Point[]): Point[] =>
  loop.map(([px, py], i) => {
    const [ax, ay] = loop[(i + loop.length - 1) % loop.length];
    const [bx, by] = loop[(i + 1) % loop.length];
    return [(ax + 2 * px + bx) / 4, (ay + 2 * py + by) / 4];
  });

/** Cuts every corner once, which rounds the four turns of the loop. */
const round = (loop: Point[]): Point[] =>
  loop.flatMap(([ax, ay], i) => {
    const [bx, by] = loop[(i + 1) % loop.length];
    return [
      [0.75 * ax + 0.25 * bx, 0.75 * ay + 0.25 * by],
      [0.25 * ax + 0.75 * bx, 0.25 * ay + 0.75 * by],
    ] as Point[];
  });

const points = round(
  soften(soften(soften(pressureVolume.map(([volume, pressure]) => [x(volume), y(pressure)] as const)))),
);
const path = (scale = 1) =>
  points
    .map(([px, py], i) => {
      const sx = BOX.left + 34 * (1 - scale) + (px - BOX.left) * scale;
      const sy = BOX.bottom - 26 * (1 - scale) - (BOX.bottom - py) * scale;
      return `${i ? "L" : "M"}${sx.toFixed(1)} ${sy.toFixed(1)}`;
    })
    .join("") + "Z";

/** The point of the loop nearest to a target, so every marker sits exactly on the line. */
function onLoop(tx: number, ty: number) {
  let best = points[0];
  let shortest = Infinity;
  points.forEach(([ax, ay], i) => {
    const [bx, by] = points[(i + 1) % points.length];
    const length = (bx - ax) ** 2 + (by - ay) ** 2 || 1;
    const t = Math.min(1, Math.max(0, ((tx - ax) * (bx - ax) + (ty - ay) * (by - ay)) / length));
    const near = [ax + t * (bx - ax), ay + t * (by - ay)] as const;
    const distance = (near[0] - tx) ** 2 + (near[1] - ty) ** 2;
    if (distance < shortest) [best, shortest] = [near, distance];
  });
  return best;
}

/** The six stages, counter-clockwise like the heart's own loop: fill, build, give, reset. */
const STAGES = [
  { name: "Search", at: onLoop(210, 405), shift: [0, 38], anchor: "middle" },
  { name: "Sources", at: onLoop(388, 400), shift: [0, 42], anchor: "middle" },
  { name: "Reasoning", at: onLoop(450, 292), shift: [20, 6], anchor: "start" },
  { name: "Synthesis", at: onLoop(392, 130), shift: [18, -10], anchor: "start" },
  { name: "Report", at: onLoop(214, 70), shift: [0, -24], anchor: "middle" },
  { name: "Improve", at: onLoop(150, 240), shift: [-20, 6], anchor: "end" },
] as const;

/**
 * The course's idea drawn as the films draw a heartbeat: a pressure-volume loop.
 * The dashed loop is the first run. The bright one is the run that learned from it.
 */
export function AgentLoop({ label }: { label: string }) {
  return (
    <svg
      viewBox="20 16 560 452"
      direction="ltr"
      role="img"
      aria-label={label}
      className="w-full overflow-visible"
    >
      <defs>
        <linearGradient id="ramp" gradientUnits="userSpaceOnUse" x1="0" x2="0" y1={BOX.bottom} y2={BOX.top}>
          {RAMP.map(([offset, color]) => (
            <stop key={offset} offset={offset} stopColor={color} />
          ))}
        </linearGradient>
        <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="9" />
        </filter>
      </defs>
      <path d={path(0.64)} fill="none" stroke="#fff" strokeOpacity="0.32" strokeWidth="2" strokeDasharray="5 7" />
      <path d={path()} fill="none" stroke="url(#ramp)" strokeOpacity="0.75" strokeWidth="9" filter="url(#glow)" />
      <path d={path()} fill="none" stroke="url(#ramp)" strokeWidth="5" strokeLinejoin="round" />
      <g className="text-[22px] lg:text-[17px]" fontWeight="800" fill="#f5f3ee">
        {STAGES.map((stage) => (
          <g key={stage.name}>
            <circle cx={stage.at[0]} cy={stage.at[1]} r="6" fill="#07080b" stroke="#f5f3ee" strokeWidth="2.5" />
            <text x={stage.at[0] + stage.shift[0]} y={stage.at[1] + stage.shift[1]} textAnchor={stage.anchor}>
              {stage.name}
            </text>
          </g>
        ))}
      </g>
      <g textAnchor="middle" className="text-[21px] lg:text-[17px]">
        <text x="278" y="336" fill="#8f8c98">
          First report
        </text>
        <text x="282" y="138" fontWeight="800" fill="#ffc857">
          Second report
        </text>
      </g>
      <circle r="8" fill="#fff" className="loop-runner" style={{ offsetPath: `path("${path()}")` }} />
    </svg>
  );
}
