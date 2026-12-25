"use client";

import { useCallback } from "react";
import { BEAT_MS } from "@/pulse/clock";
import { Dot, Pen, Quiet, ink, movePen, still } from "@/pulse/ink";
import { pick, round } from "@/pulse/motion";
import { usePulse } from "@/pulse/use-pulse";

/*
 * How a song is made, as one drawing. A single tune is written note by note, the arrangement
 * splits it into five parts, the voice comes to the front, the mix folds the parts into one
 * again, and the master is a full waveform that never passes its ceiling.
 */
const STAGES = [0, 0.21, 0.42, 0.62, 0.8, 1];
const PARTS = [-2, -1, 0, 1, 2];
/** The tune: scale steps, two notes to a beat. */
const TUNE = [0, 2, 3, 1, 4, 3, 5, 2];
/** Ten beats of music, then two in which the finished song stands. */
const SWEEP = 10;
const HOLD = 2;

const smooth = (from: number, to: number, u: number) => {
  const t = Math.min(1, Math.max(0, (u - from) / (to - from)));
  return t * t * (3 - 2 * t);
};

interface Size {
  width: number;
  height: number;
  /** Waveform bars in the master. */
  bars: number;
}
const WIDE: Size = { width: 1184, height: 230, bars: 34 };
const TALL: Size = { width: 350, height: 170, bars: 13 };

function compose({ width, height, bars }: Size) {
  const middle = height / 2;
  const unit = height / 230;

  /** The height of one part above the middle, at `u` of the way through. */
  const above = (part: number, u: number) => {
    // The tune is a curve through its notes.
    const at = Math.min(TUNE.length - 1.001, (u / STAGES[1]) * (TUNE.length - 1));
    const i = Math.floor(at);
    const tune = (TUNE[i] + (TUNE[i + 1] - TUNE[i]) * smooth(0, 1, at - i) - 2.5) * 17;
    const open = smooth(0.19, 0.31, u) * (1 - smooth(0.62, 0.79, u));
    const front = smooth(0.4, 0.47, u) * (1 - smooth(0.6, 0.68, u));
    const turns = width / 1184;
    const own = Math.sin(u * (46 + part * 9) * (0.55 + 0.45 * turns) + part * 1.7) * (part === 0 ? 9 : 7);
    const vibrato = part === 0 ? Math.sin(u * 230 * (0.4 + 0.6 * turns)) * 24 * front : 0;
    const settle = Math.sin(u * 60) * 7 * smooth(0.6, 0.7, u) * (1 - smooth(0.74, 0.8, u));
    return (tune * (1 - smooth(0.19, 0.27, u)) + open * (part * 42 + own * (1 - front * 0.6)) + vibrato + settle) * unit;
  };

  const point = (part: number, u: number) => [u * width, middle - above(part, u)] as const;
  const path = (part: number, from: number) => {
    const steps = Math.ceil(((STAGES[4] - from) * width) / 2);
    return still(Array.from({ length: steps + 1 }, (_, i) => point(part, from + ((STAGES[4] - from) * i) / steps)));
  };

  const span = STAGES[5] - STAGES[4];
  const bar = (i: number) => {
    const u = STAGES[4] + (span * (i + 0.7)) / bars;
    const reach = Math.min(82, 46 + 62 * pick(i + 5) * smooth(-2, 4, i)) * unit * smooth(-3, 3, i);
    return `M${round(u * width)} ${round(middle - reach)}V${round(middle + reach)}`;
  };
  const ceiling = [-1, 1]
    .map((side) => `M${round(STAGES[4] * width)} ${round(middle + side * 88 * unit)}H${width}`)
    .join("");

  return {
    point,
    middle,
    ceiling,
    lead: path(0, 0),
    parts: PARTS.filter(Boolean)
      .map((part) => path(part, 0.19))
      .join(""),
    wave: Array.from({ length: bars }, (_, i) => bar(i)).join(""),
    notes: TUNE.map((_, i) => point(0, (i / (TUNE.length - 1)) * STAGES[1])),
  };
}

const SONGS = { wide: compose(WIDE), tall: compose(TALL) };

function Line({ wide, stages }: { wide: boolean; stages: string[] }) {
  const size = wide ? WIDE : TALL;
  const song = wide ? SONGS.wide : SONGS.tall;
  const clip = `sung-${wide ? "wide" : "tall"}`;

  const draw = useCallback(
    (ms: number, box: HTMLDivElement) => {
      const beat = ms < 0 ? SWEEP : (ms / BEAT_MS) % (SWEEP + HOLD);
      const u = Math.min(1, beat / SWEEP);
      const svg = box.firstElementChild!;
      svg.querySelector("[data-sung]")!.setAttribute("width", (u * size.width + 6).toFixed(1));
      movePen(svg, u * size.width, u > STAGES[4] ? song.middle : song.point(0, u)[1]);
      box.querySelectorAll<HTMLElement>("[data-stage]").forEach((label, i) => {
        label.dataset.on = String(u >= STAGES[i] && (u < STAGES[i + 1] || u === 1));
      });
    },
    [size, song],
  );
  const ref = usePulse<HTMLDivElement>(draw, -1);

  return (
    <div ref={ref} className={wide ? "hidden lg:block" : "lg:hidden"}>
      <svg
        viewBox={`0 0 ${size.width} ${size.height}`}
        className="block w-full overflow-visible rtl:-scale-x-100"
        aria-hidden="true"
      >
        <defs>
          <clipPath id={clip}>
            <rect data-sung="" x="-6" y="-20" width={size.width + 12} height={size.height + 40} />
          </clipPath>
        </defs>
        <Quiet d={song.ceiling} strokeOpacity="0.16" strokeDasharray="3 6" />
        <Quiet d={song.lead + song.parts} strokeOpacity="0.1" />
        <Quiet d={song.wave} strokeOpacity="0.1" strokeWidth="4" />
        <g clipPath={`url(#${clip})`} stroke={ink.music}>
          <Quiet d={song.parts} stroke="inherit" strokeOpacity="0.55" strokeWidth="2" />
          <Quiet d={song.lead} stroke="inherit" strokeOpacity="0.14" strokeWidth="12" />
          <Quiet d={song.lead} stroke="inherit" strokeOpacity="1" strokeWidth="3" strokeLinejoin="round" />
          <Quiet d={song.wave} stroke="inherit" strokeOpacity="1" strokeWidth="4" />
          {song.notes.map(([x, y]) => (
            <Dot key={x} x={round(x)} y={round(y)} size={10} />
          ))}
        </g>
        <Pen x={size.width} y={song.middle} />
      </svg>
      <ol
        className="mt-5 grid text-xs sm:text-sm lg:mt-6 lg:text-base"
        style={{ gridTemplateColumns: STAGES.slice(1).map((end, i) => `${round((end - STAGES[i]) * 100)}fr`).join(" ") }}
      >
        {stages.map((stage) => (
          <li key={stage} data-stage="" data-on="true" className="stage">
            {stage}
          </li>
        ))}
      </ol>
    </div>
  );
}

export function SongDrawing({ stages }: { stages: string[] }) {
  return (
    <>
      <Line wide stages={stages} />
      <Line wide={false} stages={stages} />
    </>
  );
}
