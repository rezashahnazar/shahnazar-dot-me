"use client";

import { leadTwo } from "@/content/beat";
import { BEAT_MS } from "@/pulse/clock";
import { Dot, Lit, Pen, Quiet, ink, line, movePen, setLine } from "@/pulse/ink";
import { fill, mix, phase, pick, round } from "@/pulse/motion";
import { usePulse } from "@/pulse/use-pulse";

/* The drawings on the covers "cardiologist", "software team" and "teacher". */

const COVER = "absolute inset-0 size-full";

// One beat of lead II across the cover, in slow motion.
const SLOW = 4;
const wave = (i: number) => [-10 + (i / 199) * 320, 205 - leadTwo[i] * 128] as const;
const WAVE = line(leadTwo.map((_, i) => wave(i)));

export function CoverBeat() {
  const ref = usePulse<SVGSVGElement>(drawBeat, -1);
  return (
    <svg ref={ref} viewBox="0 0 300 400" className={COVER} aria-hidden="true">
      <Quiet d={WAVE} stroke={ink.medicine} strokeOpacity="0.3" strokeWidth="3" />
      <Lit colour={ink.medicine} name="beat" d={WAVE} width={3.5} />
      <Pen x={310} y={205} />
    </svg>
  );
}

function drawBeat(ms: number, svg: SVGSVGElement) {
  const i = ms < 0 ? 199 : Math.min(199, Math.floor(((ms / SLOW) % BEAT_MS) / 4));
  setLine(svg, "beat", line(Array.from({ length: i + 1 }, (_, k) => wave(k))));
  movePen(svg, wave(i)[0], wave(i)[1]);
}

// A decision goes down a branching team, one level a beat, by a new route each time.
const LEVELS = [1, 2, 4, 8].map((count, level) =>
  Array.from({ length: count }, (_, i) => [((i + 0.5) * 300) / count, 44 + level * 62] as const),
);
const branch = (level: number, i: number) => {
  const [x, y] = LEVELS[level][i];
  const [px, py] = LEVELS[level - 1][i >> 1];
  return { from: [px, py] as const, to: [x, y] as const, d: `M${round(px)} ${py}C${round(px)} ${py + 34} ${round(x)} ${y - 34} ${round(x)} ${y}` };
};
const BRANCHES = [1, 2, 3].flatMap((level) => LEVELS[level].map((_, i) => branch(level, i).d));
const NETWORK_BEATS = 5;
const routeTo = (leaf: number) => [leaf >> 2, leaf >> 1, leaf];

export function CoverNetwork() {
  const ref = usePulse<SVGSVGElement>(drawNetwork, -1);
  return (
    <svg ref={ref} viewBox="0 0 300 400" className={COVER} aria-hidden="true">
      <Quiet d={BRANCHES.join("")} strokeWidth="2" />
      <Lit colour={ink.software} name="route" d={routeTo(5).map((i, k) => branch(k + 1, i).d).join("")} width={3.5} />
      {LEVELS.flatMap((nodes, level) =>
        nodes.map(([x, y], i) => (
          <g key={`${level}-${i}`}>
            <Dot x={round(x)} y={y} size={12} stroke="#8a8794" />
            <Dot x={round(x)} y={y} size={8} stroke="#0b0912" data-node={`${level}-${i}`} />
          </g>
        )),
      )}
      <Pen x={LEVELS[3][5][0]} y={LEVELS[3][5][1]} />
    </svg>
  );
}

function drawNetwork(ms: number, svg: SVGSVGElement) {
  const still = ms < 0;
  const { beat, share } = still ? { beat: 3, share: 0 } : phase(ms, NETWORK_BEATS);
  const leaf = still ? 5 : Math.floor(pick(Math.floor(ms / (BEAT_MS * NETWORK_BEATS))) * 8);
  const route = routeTo(leaf);
  const level = Math.min(3, beat + 1);
  const done = beat >= 3 ? 1 : fill(share / 0.85);
  const { from, to } = branch(level, route[level - 1]);
  const mid = (from[1] + to[1]) / 2;

  // The part of the current branch already travelled, on the same curve as the branch.
  const u = done;
  const bez = (a: number, b: number, c: number, d: number, t: number) =>
    (1 - t) ** 3 * a + 3 * (1 - t) ** 2 * t * b + 3 * (1 - t) * t * t * c + t ** 3 * d;
  const at = (t: number) =>
    [bez(from[0], from[0], to[0], to[0], t), bez(from[1], mid + 3, mid - 3, to[1], t)] as const;
  const travelled = line(Array.from({ length: 13 }, (_, k) => at((k / 12) * u)));
  const before = route.slice(0, level - 1).map((i, k) => branch(k + 1, i).d);

  setLine(svg, "route", `${before.join("")}${travelled}`);
  movePen(svg, at(u)[0], at(u)[1]);

  const reached = new Set(["0-0", ...route.slice(0, done > 0.97 ? level : level - 1).map((i, k) => `${k + 1}-${i}`)]);
  svg.querySelectorAll<SVGElement>("[data-node]").forEach((node) => {
    node.style.stroke = reached.has(node.dataset.node!) ? ink.paper : "#0b0912";
  });
}

// The subject he taught longest. The helix turns once every sixteen beats.
const [WIDTH, TURN] = [62, 150];
const RUNGS = Array.from({ length: 23 }, (_, i) => -70 + i * 19);
const strand = (spin: number, offset: number) =>
  line(
    Array.from({ length: 73 }, (_, i) => {
      const y = -70 + i * 6;
      return [150 + WIDTH * Math.sin((y / TURN) * 2 * Math.PI + spin + offset), y] as const;
    }),
  );

export function CoverHelix() {
  const ref = usePulse<SVGSVGElement>(drawHelix, 0);
  return (
    <svg ref={ref} viewBox="0 0 300 400" className={COVER} aria-hidden="true">
      <g transform="rotate(24 150 140)">
        {RUNGS.map((y) => (
          <path key={y} data-rung={y} stroke={ink.paper} strokeWidth="2" vectorEffect="non-scaling-stroke" {...rung(y, 0)} />
        ))}
        <Quiet data-line="back" d={strand(0, Math.PI)} stroke={ink.paper} strokeOpacity="0.55" strokeWidth="3" />
        <Lit colour={ink.teaching} name="front" d={strand(0, 0)} width={3.5} />
      </g>
    </svg>
  );
}

/** A pair seen edge-on is short and dim; seen from the side it is long and clear. */
function rung(y: number, spin: number) {
  const angle = (y / TURN) * 2 * Math.PI + spin;
  const reach = WIDTH * Math.sin(angle);
  return {
    d: `M${round(150 + reach)} ${y}H${round(150 - reach)}`,
    strokeOpacity: mix(0.12, 0.42, Math.abs(Math.sin(angle))).toFixed(2),
  };
}

function drawHelix(ms: number, svg: SVGSVGElement) {
  const spin = (ms / (BEAT_MS * 16)) * 2 * Math.PI;
  setLine(svg, "front", strand(spin, 0));
  setLine(svg, "back", strand(spin, Math.PI));
  svg.querySelectorAll<SVGElement>("[data-rung]").forEach((path) => {
    const next = rung(Number(path.dataset.rung), spin);
    path.setAttribute("d", next.d);
    path.setAttribute("stroke-opacity", next.strokeOpacity);
  });
}
